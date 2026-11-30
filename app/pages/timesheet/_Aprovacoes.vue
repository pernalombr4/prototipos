<script setup lang="ts">
/**
 * PROPOSTA (fase 3): a aba Aprovações, cópia da "Approvals" do ClickUp
 * (30/11/2026). A semana tem 4 estados: aberta, enviada, alterações
 * solicitadas e aprovada. Quem aprova vê o registrado contra a jornada e
 * aprova ou pede alterações com motivo obrigatório. Semana enviada ou aprovada
 * trava os lançamentos (só o owner altera).
 * Rodada 6: o status e o motivo ficam guardados por pessoa e por semana.
 */
import type { StatusDaSemana } from './mocks'
import { iniciais, pessoas } from './mocks'
import { aprovadorDe, EU, useTimesheet } from './estado'
import { diasDaSemana, duracao, somarDias } from './tempo'

const props = defineProps<{ segunda: Date }>()
const emit = defineEmits<{ abrir: [quem: number] }>()

const ts = useTimesheet()
const { t } = ts
const toast = useToast()

const filtro = ref<'revisar' | 'alteracoes' | 'aprovadas' | 'todas'>('revisar')
const filtros = computed(() => [
  { value: 'revisar', label: t.value.aprovacoes.revisar },
  { value: 'alteracoes', label: t.value.aprovacoes.alteracoes },
  { value: 'aprovadas', label: t.value.aprovacoes.aprovadas },
  { value: 'todas', label: t.value.aprovacoes.todas },
])
const alvo: Record<string, StatusDaSemana[]> = { revisar: ['enviada'], alteracoes: ['alteracoes'], aprovadas: ['aprovada'], todas: ['aberta', 'enviada', 'alteracoes', 'aprovada'] }

const fim = computed(() => somarDias(props.segunda, 7))
const linhas = computed(() => pessoas
  .filter(p => p.tipo !== 'viewer' && p.id !== EU && (ts.ehOwner.value || aprovadorDe(p.id).aprovador === EU))
  .map((p) => {
    const ls = ts.lancamentos.value.filter(l => l.quem === p.id && l.inicio >= props.segunda && l.inicio < fim.value)
    const registrado = ls.reduce((a, l) => a + ts.minutos(l), 0)
    const faturavel = ls.filter(l => l.faturavel).reduce((a, l) => a + ts.minutos(l), 0)
    const jornada = diasDaSemana(props.segunda).reduce((a, d) => a + ts.jornadaNoDia(p.id, d), 0)
    return { ...p, registrado, faturavel, jornada, status: ts.statusDa(p.id, props.segunda) as StatusDaSemana }
  })
  .filter(x => alvo[filtro.value]!.includes(x.status)))

const cor = { aberta: 'neutral', enviada: 'info', alteracoes: 'warning', aprovada: 'success' } as const

function aprovar(id: number, nome: string) {
  ts.definirStatus(id, props.segunda, 'aprovada')
  toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.semanaAprovada(nome) })
}

const pedindo = ref<{ id: number, nome: string } | null>(null)
const motivo = ref('')
const tentou = ref(false)
const modal = computed({ get: () => !!pedindo.value, set: (v) => { if (!v) pedindo.value = null } })
watch(pedindo, () => { motivo.value = ''; tentou.value = false })
function enviarPedido() {
  tentou.value = true
  if (!motivo.value.trim() || !pedindo.value) return
  ts.definirStatus(pedindo.value.id, props.segunda, 'alteracoes', motivo.value.trim())
  toast.add({ icon: 'i-lucide-message-square-warning', color: 'warning', title: t.value.toasts.alteracoesSolicitadas(pedindo.value.nome) })
  pedindo.value = null
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <UTabs v-model="filtro" :items="filtros" :content="false" variant="pill" size="xs" class="w-fit" />
    <div class="overflow-x-auto rounded-lg border border-default">
      <table class="w-full min-w-[40rem] text-sm">
        <thead class="bg-elevated/50 text-xs text-muted">
          <tr>
            <th class="px-3 py-2 text-left font-medium">{{ t.timesheet.pessoa }}</th>
            <th class="px-3 py-2 text-right font-medium">{{ t.aprovacoes.registrado }}</th>
            <th class="px-3 py-2 text-right font-medium">{{ t.aprovacoes.jornada }}</th>
            <th class="px-3 py-2 text-right font-medium">{{ t.aprovacoes.faturavel }}</th>
            <th class="px-3 py-2 text-left font-medium">{{ t.timesheet.semana }}</th>
            <th class="px-3 py-2" />
          </tr>
        </thead>
        <tbody>
          <tr v-if="!linhas.length"><td colspan="6" class="px-3 py-8 text-center text-sm text-muted">{{ t.aprovacoes.nenhuma }}</td></tr>
          <tr v-for="(x, i) in linhas" :key="x.id" class="animate-[entrada_.2s_ease-out_both] border-t border-default hover:bg-elevated/40" :style="{ animationDelay: `${i * 30}ms` }">
            <td class="px-3 py-2">
              <button type="button" class="flex items-center gap-2 text-left hover:underline" @click="emit('abrir', x.id)">
                <UAvatar :text="iniciais(x.nome)" size="2xs" />
                <span class="text-highlighted">{{ x.nome }}</span>
              </button>
            </td>
            <td class="px-3 py-2 text-right tabular-nums" :class="x.registrado > x.jornada ? 'text-warning' : 'text-highlighted'">
              {{ duracao(x.registrado) }}
              <UBadge v-if="x.registrado > x.jornada" :label="t.aprovacoes.acima" color="warning" variant="subtle" size="xs" class="ml-1" />
            </td>
            <td class="px-3 py-2 text-right tabular-nums text-muted">{{ duracao(x.jornada) }}</td>
            <td class="px-3 py-2 text-right tabular-nums text-muted">{{ duracao(x.faturavel) }}</td>
            <td class="px-3 py-2"><UBadge :label="t.timesheet.statusSemana[x.status]" :color="cor[x.status]" variant="subtle" size="sm" /></td>
            <td class="px-3 py-2">
              <div v-if="x.status === 'enviada'" class="flex justify-end gap-1.5">
                <UButton :label="t.aprovacoes.solicitar" color="neutral" variant="outline" size="xs" @click="pedindo = { id: x.id, nome: x.nome }" />
                <UButton :label="t.aprovacoes.aprovar" icon="i-lucide-check" color="success" size="xs" @click="aprovar(x.id, x.nome)" />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <UModal v-model:open="modal" :title="t.aprovacoes.solicitar" :description="pedindo?.nome" :ui="{ content: 'sm:max-w-md' }">
      <template #body>
        <UFormField :label="t.aprovacoes.motivo" :help="t.aprovacoes.aprovadorAvisa" required :error="tentou && !motivo.trim() ? t.aprovacoes.motivoObrigatorio : undefined">
          <UTextarea v-model="motivo" :placeholder="t.aprovacoes.motivoPlaceholder" :rows="3" class="w-full" autofocus />
        </UFormField>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.geral.cancelar" color="neutral" variant="ghost" @click="pedindo = null" />
          <UButton :label="t.aprovacoes.enviar" color="warning" @click="enviarPedido" />
        </div>
      </template>
    </UModal>
  </div>
</template>
