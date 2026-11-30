<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): o modal "Solicitar alterações e liberar a semana".
 * Do ClickUp (30/11/2026, visto em tela): o título diz que a semana se
 * desbloqueia, o texto explica o efeito e o comentário é opcional.
 * O acréscimo do ENSPACE: as linhas apontadas na grade entram no pedido, cada
 * uma com o seu ajuste. Sem linha apontada, o texto passa a ser obrigatório.
 *
 * Rodada 9: o ajuste da linha também se aponta aqui, sem voltar à grade.
 * "+ Apontar ajuste em uma linha" abre o formulário: a linha (as tarefas da
 * semana que ainda não têm ajuste) e o que ajustar. O lápis de cada linha
 * apontada reabre o mesmo formulário para editar.
 */
import { useTimesheet } from './estado'
import { duracao, somarDias } from './tempo'

const aberto = defineModel<boolean>('open', { default: false })
const props = defineProps<{ nome: string, apontadas: Record<number, string>, quem: number, segunda: Date }>()
const emit = defineEmits<{ confirmar: [motivo: string], remover: [tarefa: number], apontar: [tarefa: number, texto: string] }>()

const ts = useTimesheet()
const { t } = ts

const ids = computed(() => Object.keys(props.apontadas).map(Number))
const nomeDaLinha = (id: number) => ts.nomeDaTarefa(id || null)
const motivo = ref('')
const tentou = ref(false)
const invalido = computed(() => !ids.value.length && !motivo.value.trim())

/* ---------- as linhas da semana, com o tempo de cada uma ---------- */
const linhasDaSemana = computed(() => {
  const fim = somarDias(props.segunda, 7)
  const tempo = new Map<number, number>()
  for (const l of ts.lancamentos.value) {
    if (l.quem !== props.quem || l.inicio < props.segunda || l.inicio >= fim) continue
    const id = l.tarefa ?? 0
    tempo.set(id, (tempo.get(id) ?? 0) + ts.minutos(l))
  }
  return [...tempo.entries()].sort((a, b) => (a[0] === 0 ? 1 : b[0] === 0 ? -1 : b[1] - a[1])).map(([id, min]) => ({ id, nome: nomeDaLinha(id), min }))
})

/* ---------- o formulário de apontar (novo ou edição) ---------- */
const formAberto = ref(false)
const editando = ref<number | null>(null)
const linhaEscolhida = ref<number | undefined>()
const textoDoAjuste = ref('')
const opcoes = computed(() => linhasDaSemana.value
  .filter(l => l.id === editando.value || !ids.value.includes(l.id))
  .map(l => ({ value: l.id, label: l.nome, suffix: duracao(l.min), icon: l.id ? 'i-lucide-square-check-big' : 'i-lucide-circle-help' })))
const podeApontarMais = computed(() => linhasDaSemana.value.some(l => !ids.value.includes(l.id)))
function abrirForm(id?: number) {
  editando.value = id ?? null
  linhaEscolhida.value = id ?? (opcoes.value.length === 1 ? opcoes.value[0]!.value : undefined)
  textoDoAjuste.value = id !== undefined ? props.apontadas[id] ?? '' : ''
  formAberto.value = true
}
function fecharForm() {
  formAberto.value = false
  editando.value = null
}
function salvarAjuste() {
  if (linhaEscolhida.value === undefined || !textoDoAjuste.value.trim()) return
  if (editando.value !== null && editando.value !== linhaEscolhida.value) emit('remover', editando.value)
  emit('apontar', linhaEscolhida.value, textoDoAjuste.value.trim())
  fecharForm()
}

watch(aberto, (v) => { if (v) { motivo.value = ''; tentou.value = false; fecharForm() } })

function confirmar() {
  tentou.value = true
  if (invalido.value) return
  emit('confirmar', motivo.value.trim())
  aberto.value = false
}
</script>

<template>
  <UModal v-model:open="aberto" :title="t.revisao.solicitarTitulo" :description="t.revisao.solicitarExplica(nome)" :ui="{ content: 'sm:max-w-xl' }">
    <template #body>
      <div class="flex flex-col gap-5">
        <div class="flex flex-col gap-2">
          <p class="text-sm font-medium text-highlighted">{{ t.revisao.linhasApontadas }}</p>
          <ul v-if="ids.length" class="flex flex-col divide-y divide-default overflow-hidden rounded-md border border-default">
            <li v-for="id in ids" :key="id" class="flex animate-[entrada_.2s_ease-out] items-start gap-2 px-3 py-2.5 text-sm" :class="editando === id ? 'bg-warning/5' : ''">
              <UIcon name="i-lucide-message-square-warning" class="mt-0.5 size-4 shrink-0 text-warning" />
              <div class="min-w-0 flex-1">
                <p class="truncate font-medium" :class="id ? 'text-highlighted' : 'italic text-muted'">{{ nomeDaLinha(id) }}</p>
                <p class="text-xs text-toned">{{ apontadas[id] }}</p>
              </div>
              <UTooltip :text="t.revisao.editarApontamento">
                <UButton icon="i-lucide-pencil" color="neutral" variant="ghost" size="xs" :aria-label="t.revisao.editarApontamento" @click="abrirForm(id)" />
              </UTooltip>
              <UTooltip :text="t.revisao.removerApontamento">
                <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.revisao.removerApontamento" @click="emit('remover', id); if (editando === id) fecharForm()" />
              </UTooltip>
            </li>
          </ul>
          <p v-else-if="!formAberto" class="rounded-md border border-dashed border-default px-3 py-2 text-xs text-muted">{{ t.revisao.nenhumaApontada }}</p>

          <!-- PROPOSTA (rodada 9): apontar o ajuste da linha aqui mesmo -->
          <div v-if="formAberto" class="flex animate-[entrada_.2s_ease-out] flex-col gap-3 rounded-md border border-warning/40 bg-warning/5 p-3">
            <UFormField :label="t.revisao.linha" required size="sm">
              <USelectMenu
                v-model="linhaEscolhida"
                :items="opcoes"
                value-key="value"
                :placeholder="t.revisao.escolhaLinha"
                :search-input="false"
                size="sm"
                class="w-full"
              >
                <template #item-trailing="{ item }">
                  <span class="text-xs tabular-nums text-muted">{{ item.suffix }}</span>
                </template>
              </USelectMenu>
            </UFormField>
            <UFormField :label="t.revisao.ajusteDaLinha" required size="sm">
              <UTextarea v-model="textoDoAjuste" :placeholder="t.revisao.apontarPlaceholder" :rows="2" autoresize class="w-full" @keydown.enter.ctrl="salvarAjuste" />
            </UFormField>
            <div class="flex justify-end gap-2">
              <UButton :label="t.geral.cancelar" color="neutral" variant="ghost" size="sm" @click="fecharForm" />
              <UButton
                :label="editando !== null ? t.revisao.salvarApontamento : t.revisao.adicionarAjuste"
                :icon="editando !== null ? 'i-lucide-check' : 'i-lucide-plus'"
                color="warning"
                variant="soft"
                size="sm"
                :disabled="linhaEscolhida === undefined || !textoDoAjuste.trim()"
                @click="salvarAjuste"
              />
            </div>
          </div>
          <template v-else>
            <UButton
              v-if="podeApontarMais"
              :label="t.revisao.apontarNoModal"
              icon="i-lucide-plus"
              color="neutral"
              variant="outline"
              size="sm"
              class="self-start"
              @click="abrirForm()"
            />
            <p v-else-if="ids.length" class="text-xs text-muted">{{ t.revisao.todasApontadas }}</p>
          </template>
        </div>

        <UFormField
          :label="t.revisao.oQueMudar"
          :help="ids.length ? t.aprovacoes.aprovadorAvisa : t.revisao.oQueMudarAjuda"
          :required="!ids.length"
          :error="tentou && invalido ? t.revisao.obrigatorioSemLinha : undefined"
        >
          <UTextarea v-model="motivo" :placeholder="t.aprovacoes.motivoPlaceholder" :rows="3" autoresize class="w-full" />
        </UFormField>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.geral.cancelar" color="neutral" variant="outline" @click="aberto = false" />
        <UButton
          :label="ids.length ? `${t.aprovacoes.solicitar} (${ids.length})` : t.aprovacoes.solicitar"
          icon="i-lucide-message-square-warning"
          color="warning"
          @click="confirmar"
        />
      </div>
    </template>
  </UModal>
</template>
