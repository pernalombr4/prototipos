<script setup lang="ts">
/**
 * O painel lateral da tarefa rápida, copiado do develop (teste-ux, 30/11/2026,
 * print `evidencias/hoje-tarefa-manual-concluida.jpg`): abas Tarefa, Item,
 * Comentários e Logs de Auditoria; título, Reference e a pílula de status crua
 * ("pending", "completed": achado, não proposta); "Detalhes da tarefa" com Nome,
 * Descrição, Responsável, Colaboradores, Prioridade e DATAS; rodapé com Salvar
 * alterações, Guardar progresso e Concluir tarefa.
 *
 * O que muda (PROPOSTA):
 * 1. o campo "Tempo registrado", depois de Prioridade;
 * 2. a tarefa concluída (dependência, card à parte): hoje, as tarefas do
 *    Spaceflow concluídas mostram só "Esta tarefa já foi concluída." e não
 *    deixam ver o que foi preenchido. A proposta abre em modo leitura, com o
 *    aviso "Concluída por X em Y", e o tempo continua aberto para registro.
 *    A tarefa manual (generic) já abre em leitura e fica como está.
 */
import { iniciais, pessoaPorId } from './mocks'
import { useTimesheet } from './estado'
import CampoTempo from './_CampoTempo.vue'

const props = defineProps<{
  tarefaId: number | null
  /** Andaime: a tarefa concluída como é hoje ou como a dependência propõe. */
  concluidaModo: 'hoje' | 'proposta'
}>()
const emit = defineEmits<{ fechar: [] }>()

const ts = useTimesheet()
const { t } = ts

const tarefa = computed(() => ts.tarefaPorId(props.tarefaId))
const aberto = computed({ get: () => !!tarefa.value, set: (v) => { if (!v) emit('fechar') } })
const concluida = computed(() => tarefa.value?.status === 'completed')
const doSpaceflow = computed(() => !!tarefa.value && tarefa.value.type !== 'generic')
/** Hoje: a concluída do Spaceflow perde o conteúdo inteiro. */
const bloqueadaHoje = computed(() => concluida.value && doSpaceflow.value && props.concluidaModo === 'hoje')

const aba = ref('tarefa')
watch(() => props.tarefaId, () => (aba.value = 'tarefa'))
const abas = computed(() => [
  { label: t.value.painel.abas.tarefa, value: 'tarefa' },
  ...(tarefa.value?.item ? [{ label: t.value.painel.abas.item, value: 'item' }] : []),
  { label: t.value.painel.abas.comentarios, value: 'comentarios' },
  { label: t.value.painel.abas.logs, value: 'logs' },
])

const responsavel = computed(() => pessoaPorId(tarefa.value?.assigned_to))
const colaboradores = computed(() => (tarefa.value?.collaborators ?? []).map(id => pessoaPorId(id)).filter(Boolean))
const formatoData = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit', year: 'numeric' }))
const formatoDataHora = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }))
const prioridades = computed(() => (['low', 'normal', 'high', 'urgent'] as const).map(p => ({ value: p, label: t.value.prioridade[p] })))

/** O andaime, o timer do topo e os popovers não fecham o painel. */
function manterAberto(e: Event) {
  const alvo = ((e as CustomEvent).detail?.originalEvent?.target ?? e.target) as Element | null
  if (alvo?.closest?.('[data-andaime], header, [data-reka-popper-content-wrapper], [role="dialog"], [data-sonner-toaster], [role="region"]')) e.preventDefault()
}

const concluindo = ref(false)
async function concluirTarefa() {
  if (!tarefa.value) return
  concluindo.value = true
  await new Promise(r => setTimeout(r, 450))
  ts.concluir(tarefa.value.id)
  concluindo.value = false
}
const palavras = computed(() => {
  const d = tarefa.value?.description ?? ''
  return { p: d.trim() ? d.trim().split(/\s+/).length : 0, c: d.length }
})
</script>

<template>
  <USlideover
    v-model:open="aberto"
    :modal="false"
    side="right"
    :ui="{ content: 'w-full max-w-[44rem] top-11', body: 'p-0 sm:p-0', header: 'p-0 sm:p-0 min-h-0', footer: 'p-0 sm:p-0' }"
    :close="false"
    :content="{ onInteractOutside: manterAberto }"
  >
    <template #header>
      <div v-if="tarefa" class="w-full">
        <UTabs v-model="aba" :items="abas" variant="link" size="sm" :content="false" class="border-b border-default px-4" />
        <div class="flex items-start gap-3 px-5 pb-3 pt-4">
          <div class="min-w-0 flex-1">
            <h2 class="text-lg font-semibold text-highlighted">{{ tarefa.name }}</h2>
            <p class="mt-0.5 truncate text-xs text-muted">{{ t.painel.reference }}: {{ tarefa.reference }}</p>
          </div>
          <!-- Pílula crua, como o develop mostra (achado) -->
          <UBadge :label="tarefa.status" :color="concluida ? 'success' : 'neutral'" variant="subtle" size="sm" class="mt-1 font-mono" />
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="t.painel.fecharPainel" @click="emit('fechar')" />
        </div>
      </div>
    </template>

    <template #body>
      <div v-if="tarefa" class="flex min-h-full">
        <!-- Trilho de ícones do develop (cópia) -->
        <div class="flex w-11 shrink-0 flex-col items-center gap-1 border-r border-default py-3">
          <UButton icon="i-lucide-info" color="primary" variant="soft" size="xs" :aria-label="t.painel.detalhes" />
          <UButton icon="i-lucide-message-square" color="neutral" variant="ghost" size="xs" :aria-label="t.painel.abas.comentarios" />
          <UButton icon="i-lucide-history" color="neutral" variant="ghost" size="xs" :aria-label="t.painel.abas.logs" />
        </div>

        <div class="min-w-0 flex-1 px-5 py-4">
          <template v-if="aba === 'tarefa'">
            <!-- HOJE: a concluída do Spaceflow some atrás de uma frase -->
            <div v-if="bloqueadaHoje" class="flex flex-col items-center gap-2 py-16 text-center">
              <UIcon name="i-lucide-circle-check" class="size-8 text-success" />
              <p class="text-sm text-toned">{{ t.painel.concluidaHoje }}</p>
            </div>

            <div v-else class="flex animate-[entrada_.25s_ease-out] flex-col gap-5">
              <!-- PROPOSTA (dependência): quem concluiu e quando -->
              <UAlert
                v-if="concluida && doSpaceflow"
                icon="i-lucide-circle-check"
                color="success"
                variant="subtle"
                :title="t.painel.concluidaPor(pessoaPorId(tarefa.completed_by)?.nome ?? '', tarefa.completed_at ? formatoDataHora.format(tarefa.completed_at) : '')"
                :description="t.painel.concluidaLeitura"
                :ui="{ title: 'text-sm', description: 'text-xs' }"
              />

              <!-- Ação do Spaceflow: formulário ou aprovação -->
              <section v-if="tarefa.type === 'form' && tarefa.formulario" class="flex flex-col gap-3">
                <p class="text-sm font-semibold text-highlighted">{{ t.painel.acao }}</p>
                <UFormField v-for="c in tarefa.formulario" :key="c.rotulo" :label="c.rotulo" size="sm">
                  <div v-if="concluida" class="flex min-h-8 items-center gap-2 rounded-md bg-elevated/60 px-2.5 py-1.5 text-sm text-highlighted">
                    <UIcon v-if="c.tipo === 'arquivo'" name="i-lucide-paperclip" class="size-3.5 text-muted" />
                    {{ c.valor }}
                  </div>
                  <UInput v-else :model-value="c.valor" :type="c.tipo === 'numero' ? 'number' : c.tipo === 'data' ? 'date' : c.tipo === 'arquivo' ? 'file' : 'text'" size="sm" class="w-full" />
                </UFormField>
              </section>
              <section v-else-if="tarefa.type === 'approval'" class="flex flex-col gap-2">
                <p class="text-sm font-semibold text-highlighted">{{ t.painel.acao }}</p>
                <div class="flex gap-2">
                  <UButton :label="t.painel.aprovar" icon="i-lucide-check" color="success" variant="soft" size="sm" :disabled="concluida" />
                  <UButton :label="t.painel.rejeitar" icon="i-lucide-x" color="error" variant="soft" size="sm" :disabled="concluida" />
                </div>
              </section>

              <section class="flex flex-col gap-4">
                <p class="text-sm font-semibold text-highlighted">{{ t.painel.detalhes }}</p>
                <UFormField :label="t.painel.nome" required size="sm">
                  <UInput :model-value="tarefa.name" size="sm" class="w-full" :disabled="concluida" />
                </UFormField>
                <UFormField :label="t.painel.descricao" size="sm">
                  <div class="rounded-md border border-default" :class="concluida ? 'opacity-75' : ''">
                    <div class="flex items-center gap-1 border-b border-default px-2 py-1 text-muted">
                      <UIcon name="i-lucide-bold" class="size-3.5" /><UIcon name="i-lucide-italic" class="size-3.5" /><UIcon name="i-lucide-list" class="size-3.5" />
                      <UIcon name="i-lucide-sparkles" class="ml-auto size-3.5 text-primary" />
                    </div>
                    <p class="min-h-14 px-2.5 py-2 text-sm text-toned">{{ tarefa.description }}</p>
                    <p class="border-t border-default px-2.5 py-1 text-right text-xs text-dimmed">{{ t.painel.palavras(palavras.p, palavras.c) }}</p>
                  </div>
                </UFormField>
                <div class="grid grid-cols-2 gap-4">
                  <UFormField :label="t.painel.responsavel" size="sm">
                    <div class="flex h-8 items-center gap-2 rounded-md border border-default px-2" :class="concluida ? 'opacity-75' : ''">
                      <UAvatar v-if="responsavel" :text="iniciais(responsavel.nome)" size="2xs" />
                      <span class="truncate text-sm">{{ responsavel?.nome ?? t.painel.selecione }}</span>
                    </div>
                  </UFormField>
                  <UFormField :label="t.painel.colaboradores" size="sm">
                    <div class="flex h-8 items-center gap-2 rounded-md border border-default px-2" :class="concluida ? 'opacity-75' : ''">
                      <UAvatarGroup v-if="colaboradores.length" size="2xs" :max="3">
                        <UAvatar v-for="c in colaboradores" :key="c!.id" :text="iniciais(c!.nome)" :alt="c!.nome" />
                      </UAvatarGroup>
                      <span class="truncate text-sm" :class="colaboradores.length ? '' : 'text-dimmed'">{{ colaboradores.length ? colaboradores.map(c => c!.nome.split(' ')[0]).join(', ') : t.painel.selecione }}</span>
                    </div>
                  </UFormField>
                </div>
                <UFormField :label="t.painel.prioridade" size="sm">
                  <USelect :model-value="tarefa.priority" :items="prioridades" size="sm" class="w-60" :disabled="concluida" />
                </UFormField>

                <!-- PROPOSTA: o campo de tempo, aberto também na concluída -->
                <UFormField size="sm" class="animate-[entrada_.3s_ease-out]">
                  <template #label>
                    <span class="flex items-center gap-1.5">
                      {{ t.campo.rotulo }}
                      <UBadge :label="t.campo.novidade" color="primary" variant="subtle" size="xs" />
                    </span>
                  </template>
                  <CampoTempo :tarefa="tarefa" />
                </UFormField>
              </section>

              <section class="flex flex-col gap-4">
                <p class="text-xs font-semibold tracking-wide text-muted">{{ t.painel.datas }}</p>
                <div class="grid grid-cols-2 gap-4">
                  <UFormField :label="t.painel.vencimento" :description="t.painel.vencimentoAjuda" size="sm">
                    <UInput :model-value="tarefa.due_date ? formatoData.format(tarefa.due_date) : ''" icon="i-lucide-calendar" size="sm" class="w-full" :disabled="concluida" />
                  </UFormField>
                  <UFormField :label="t.painel.prazoFinal" :description="t.painel.prazoFinalAjuda" size="sm">
                    <UInput :placeholder="t.painel.semPrazo" icon="i-lucide-calendar" size="sm" class="w-full" :disabled="concluida" />
                  </UFormField>
                </div>
              </section>
            </div>
          </template>

          <div v-else-if="aba === 'item'" class="rounded-lg border border-default p-4">
            <p class="text-xs text-muted">{{ t.painel.itemVinculado }}</p>
            <p class="mt-1 flex items-center gap-2 text-sm font-medium text-highlighted"><UIcon name="i-lucide-file-text" class="size-4 text-muted" />{{ tarefa.itemNome }}</p>
          </div>
          <div v-else class="py-16 text-center text-sm text-muted">
            {{ abas.find(a => a.value === aba)?.label }}
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <div v-if="tarefa && !concluida && aba === 'tarefa'" class="flex w-full items-center justify-end gap-2 border-t border-default px-5 py-3">
        <UButton :label="t.painel.salvarAlteracoes" color="neutral" variant="outline" size="sm" />
        <UButton :label="t.painel.guardarProgresso" color="neutral" variant="outline" size="sm" />
        <UButton :label="t.painel.concluirTarefa" icon="i-lucide-check" size="sm" :loading="concluindo" @click="concluirTarefa" />
      </div>
    </template>
  </USlideover>
</template>
