<script setup lang="ts">
/**
 * O detalhe da tarefa: a gaveta que abre à direita, por cima do quadro.
 *
 * Cópia do develop em 03/12/2026:
 *  - 2 colunas: a sidebar de entidade (320 px aberta, 56 px recolhida, botão » e «)
 *    e as abas Tarefa, Item (quando a tarefa tem item), Comentários e Logs de Auditoria;
 *  - o cabeçalho da aba Tarefa (nome, Vencimento, Prazo final, Reference e selos)
 *    só aparece com a sidebar recolhida, porque a sidebar aberta já diz tudo isso;
 *  - "Detalhes da tarefa": Nome, Descrição, Responsável, Colaboradores, Prioridade e DATAS;
 *  - o rodapé: Salvar alterações, Guardar progresso, Concluir tarefa.
 *
 * Proposta:
 *  1. os itens Fluxo, Execução e Etapa do Fluxo na sidebar (`_SidebarDaTarefa.vue`);
 *  2. a linha "Fluxo" no cabeçalho da aba Tarefa, quando a sidebar está recolhida;
 *  3. o 1º evento do Logs de Auditoria nomeia o fluxo e a execução.
 * No modo "Como é hoje" os 3 somem.
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'
import SidebarDaTarefa from './_SidebarDaTarefa.vue'
import type { Textos } from './textos'
import { preencher } from './textos'
import type { Origem } from './origem'
import { dataHora } from './origem'
import { hoje as agora, itens, pessoas } from './mocks'

const props = defineProps<{
  t: Textos
  idioma: string
  tarefa: Task
  origem: Origem | null
  /** Modo "Como é hoje": a tela de develop, sem a proposta. */
  comoEHoje: boolean
}>()

const aberto = defineModel<boolean>('open', { required: true })
/** A sidebar recolhida. O develop guarda a escolha no navegador; aqui vale enquanto a página está aberta. */
const recolhida = defineModel<boolean>('recolhida', { default: false })

const emit = defineEmits<{
  abrirFluxo: [id: number]
  verExecucao: [id: number]
  abrirItem: [reference: string]
}>()

const aba = ref('tarefa')
watch([() => props.tarefa.id, aberto], () => { if (aberto.value) aba.value = 'tarefa' })

const item = computed(() => props.tarefa.item ? itens[props.tarefa.item as number] ?? null : null)

const abas = computed(() => {
  const lista = [
    { value: 'tarefa', label: props.t.painel.abaTarefa, icon: 'i-lucide-layers' },
    { value: 'comentarios', label: props.t.painel.abaComentarios, icon: 'i-lucide-message-circle' },
    { value: 'logs', label: props.t.painel.abaLogs, icon: 'i-lucide-shield-check' },
  ]
  if (item.value) lista.splice(1, 0, { value: 'item', label: props.t.form.abaItem, icon: 'i-lucide-file-text' })
  return lista
})

const status = computed(() => props.tarefa.status as 'pending' | 'working' | 'blocked' | 'completed')
const concluida = computed(() => status.value === 'completed')
const atrasada = computed(() => !concluida.value && !!props.tarefa.due_date && (props.tarefa.due_date as Date) < agora)

const origemFluxo = computed(() => !props.comoEHoje && props.origem?.tipo === 'fluxo' ? props.origem : null)

const descricaoTexto = computed(() => (props.tarefa.description ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
const contagem = computed(() => preencher(props.t.form.palavras, {
  p: descricaoTexto.value ? descricaoTexto.value.split(' ').length : 0,
  c: descricaoTexto.value.length,
}))

const prioridades = ['low', 'normal', 'high', 'urgent'] as const
const corDaPrioridade = { low: 'info', normal: 'neutral', high: 'warning', urgent: 'error' } as const

/** Gatilho em 1 linha, para o log. */
const gatilhoCurto = computed(() => {
  const o = origemFluxo.value
  if (!o?.gatilho) return ''
  const g = props.t.origem.gatilhos
  if (o.gatilho.tipo === 'manual') return preencher(g.manual, { pessoa: pessoas[o.gatilho.pessoa!]?.fullname ?? '' })
  // No meio da frase do log, o gatilho começa em minúscula ("disparada por novo item em Chamados").
  const minuscula = (x: string) => x.charAt(0).toLowerCase() + x.slice(1)
  if (o.gatilho.tipo === 'item-criado') return minuscula(preencher(g.itemCriado, { categoria: o.gatilho.categoria! }))
  if (o.gatilho.tipo === 'item-movido') return minuscula(preencher(g.itemMovido, { categoria: o.gatilho.categoria!, etapa: o.gatilho.etapa! }))
  return minuscula(g.agendado)
})

/** Quem aparece como autor da criação hoje: quem disparou o fluxo, ou quem criou à mão. */
const autorDeHoje = computed(() => {
  const o = props.origem
  const id = o?.tipo === 'fluxo' ? (o.gatilho?.pessoa ?? props.tarefa.creator) : props.tarefa.creator
  return pessoas[id as number]
})

/** Os eventos do log depois da criação, iguais nos 2 modos. */
const eventosSeguintes = computed(() => {
  const lista: { texto: string, quando: Date }[] = []
  const responsavel = pessoas[props.tarefa.assigned_to as number]?.fullname ?? ''
  if (status.value === 'working' || status.value === 'completed') {
    lista.push({
      texto: preencher(props.t.logs.mudouStatus, { pessoa: responsavel, status: props.t.status.working }),
      quando: new Date((props.tarefa.created_at as Date).getTime() + 40 * 60_000),
    })
  }
  if (status.value === 'completed' && props.tarefa.completed_at) {
    lista.push({ texto: preencher(props.t.logs.concluiu, { pessoa: responsavel }), quando: props.tarefa.completed_at as Date })
  }
  return lista
})
</script>

<template>
  <USlideover
    v-model:open="aberto"
    :title="tarefa.name"
    :description="t.sidebar.tarefa"
    :ui="{ content: 'max-w-[44rem]' }"
  >
    <template #content>
      <div class="flex h-full min-h-0">
        <!-- ─────────────── Coluna 1: a sidebar (SharedTwoCols do develop), botão » e « embaixo ─────────────── -->
        <div class="relative flex h-full min-h-0 flex-col bg-muted transition-[width] duration-200" :class="recolhida ? 'w-14' : 'w-80'">
          <div class="flex h-full flex-col overflow-hidden">
            <SidebarDaTarefa
              :t="t"
              :idioma="idioma"
              :tarefa="tarefa"
              :origem="origem"
              :como-e-hoje="comoEHoje"
              :recolhida="recolhida"
              @abrir-fluxo="emit('abrirFluxo', $event)"
              @ver-execucao="emit('verExecucao', $event)"
            />
          </div>
          <div class="absolute -right-1 bottom-11 z-50">
            <UTooltip :text="recolhida ? t.sidebar.expandir : t.sidebar.recolher">
              <UButton
                color="neutral"
                variant="outline"
                class="h-7 w-10 justify-center rounded-l-full rounded-r-none border-y border-l border-default bg-elevated pl-2 pr-1 shadow-sm ring-0 transition hover:scale-105 hover:bg-primary hover:text-inverted"
                :icon="recolhida ? 'i-lucide-chevrons-right' : 'i-lucide-chevrons-left'"
                :aria-label="recolhida ? t.sidebar.expandir : t.sidebar.recolher"
                :aria-expanded="!recolhida"
                @click="recolhida = !recolhida"
              />
            </UTooltip>
          </div>
        </div>
        <div class="w-1 shrink-0 border-r border-default bg-muted" aria-hidden="true" />

        <!-- ─────────────── Coluna 2: as abas (EntityTasksSharedTabs do develop) ─────────────── -->
        <div class="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          <UTabs
            v-model="aba"
            :items="abas"
            variant="link"
            :content="false"
            :ui="{ root: 'w-full min-w-0 shrink-0 gap-0', list: 'w-full shrink-0 bg-muted', trigger: 'min-w-0 shrink', label: 'truncate' }"
          />

          <!-- Aba Tarefa -->
          <div v-if="aba === 'tarefa'" class="flex min-h-0 flex-1 flex-col">
            <!-- Cabeçalho: no develop, só com a sidebar recolhida -->
            <div v-if="recolhida" class="shrink-0 border-b border-default/50 bg-linear-to-br from-primary/10 via-default/40 to-default/20 px-4 py-4">
              <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div class="min-w-0 flex-1 space-y-1.5">
                  <h2 class="text-lg font-semibold leading-snug tracking-tight text-highlighted sm:text-xl">
                    {{ tarefa.name }}
                  </h2>
                  <div v-if="tarefa.due_date" class="mt-2 flex items-center gap-2 text-xs text-muted">
                    <UIcon name="i-lucide-calendar-clock" class="size-3.5 shrink-0 opacity-80" />
                    <span class="font-medium text-default/80">{{ t.painel.vencimento }}</span>
                    <span>{{ dataHora(tarefa.due_date as Date, idioma) }}</span>
                  </div>
                  <div class="mt-2 flex items-center gap-2 text-xs text-muted">
                    <UIcon name="i-lucide-id-card" class="size-3.5 shrink-0 opacity-80" />
                    <span class="font-medium text-default/80">{{ t.painel.referencia }}</span>
                    <span class="truncate select-text">{{ tarefa.reference }}</span>
                  </div>

                  <!-- PROPOSTA: a linha Fluxo, no mesmo padrão -->
                  <div v-if="origemFluxo" class="mt-2 flex min-w-0 items-center gap-2 text-xs text-muted" style="animation: entrada .3s ease-out both">
                    <UIcon name="i-lucide-workflow" class="size-3.5 shrink-0 text-primary" />
                    <span class="font-medium text-default/80">{{ t.sidebar.fluxo }}</span>
                    <ULink
                      v-if="origemFluxo.podeAbrir && !origemFluxo.fluxoApagado"
                      as="button"
                      class="truncate text-left underline decoration-dotted underline-offset-4 hover:text-primary"
                      :aria-label="preencher(t.origem.abrirFluxo, { fluxo: origemFluxo.fluxoNome })"
                      @click="emit('abrirFluxo', origemFluxo.fluxoId)"
                    >
                      {{ origemFluxo.fluxoNome }}
                    </ULink>
                    <span v-else class="truncate">
                      {{ origemFluxo.fluxoNome }}<template v-if="origemFluxo.fluxoApagado"> ({{ t.sidebar.apagado }})</template>
                    </span>
                    <UTooltip v-if="!origemFluxo.podeAbrir && !origemFluxo.fluxoApagado" :text="t.origem.semAcesso" :ui="{ content: 'h-auto max-w-64 whitespace-normal py-1.5' }">
                      <UIcon name="i-lucide-lock" class="size-3.5 shrink-0" :aria-label="t.origem.semAcesso" />
                    </UTooltip>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 sm:justify-end">
                  <!-- O develop mostra o status cru ("pending"): achado lateral, fora da proposta. -->
                  <UBadge :label="status" color="neutral" variant="subtle" size="sm" />
                  <UBadge v-if="atrasada" :label="t.painel.atrasada" color="error" variant="subtle" size="sm" />
                </div>
              </div>
            </div>

            <div class="min-h-0 flex-1 overflow-y-auto">
              <div class="space-y-6 px-4 py-5">
                <section class="space-y-3">
                  <div class="flex items-center gap-2">
                    <span class="inline-flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <UIcon name="i-lucide-file-text" class="size-4" />
                    </span>
                    <h3 class="text-sm font-semibold text-default">
                      {{ t.painel.detalhes }}
                    </h3>
                  </div>

                  <div class="space-y-5 rounded-xl border border-default/40 bg-elevated/30 px-3 py-3 sm:px-4">
                    <UFormField :label="t.painel.nome">
                      <UInput :model-value="tarefa.name" class="w-full" />
                    </UFormField>

                    <UFormField :label="t.painel.descricao">
                      <div class="rounded-md border border-default bg-default">
                        <div class="flex flex-wrap items-center gap-1 border-b border-default px-2 py-1.5 text-muted" aria-hidden="true">
                          <UIcon name="i-lucide-sparkles" class="size-4" />
                          <span class="text-xs">IA</span>
                          <UIcon name="i-lucide-undo-2" class="ml-2 size-4" />
                          <UIcon name="i-lucide-redo-2" class="size-4" />
                          <UIcon name="i-lucide-type" class="ml-2 size-4" />
                          <UIcon name="i-lucide-list" class="ml-2 size-4" />
                          <UIcon name="i-lucide-bold" class="ml-2 size-4" />
                          <UIcon name="i-lucide-italic" class="size-4" />
                          <UIcon name="i-lucide-underline" class="size-4" />
                          <UIcon name="i-lucide-strikethrough" class="size-4" />
                          <UIcon name="i-lucide-code" class="size-4" />
                          <UIcon name="i-lucide-palette" class="ml-2 size-4" />
                          <UIcon name="i-lucide-link" class="size-4" />
                        </div>
                        <!-- eslint-disable-next-line vue/no-v-html -- texto do mock, sem entrada de usuário -->
                        <div class="min-h-20 px-3 py-2 text-sm text-default" v-html="tarefa.description ?? ''" />
                        <p class="px-3 pb-2 text-right text-xs text-muted">
                          {{ contagem }}
                        </p>
                      </div>
                    </UFormField>

                    <UFormField :label="t.painel.responsavel">
                      <div class="flex items-center justify-between gap-2 rounded-md border border-default bg-default px-2.5 py-1.5 text-sm">
                        <span class="truncate">{{ pessoas[tarefa.assigned_to as number]?.fullname }}</span>
                        <UIcon name="i-lucide-chevron-down" class="size-4 text-dimmed" />
                      </div>
                    </UFormField>

                    <UFormField :label="t.form.colaboradores">
                      <div class="flex items-center justify-between gap-2 rounded-md border border-default bg-default px-2.5 py-1.5 text-sm text-dimmed">
                        {{ t.form.porFavorSelecione }}
                        <UIcon name="i-lucide-chevron-down" class="size-4" />
                      </div>
                    </UFormField>

                    <UFormField :label="t.form.prioridade">
                      <div class="flex flex-wrap items-center gap-x-4 gap-y-2" role="radiogroup" :aria-label="t.form.prioridade">
                        <span v-for="p in prioridades" :key="p" class="flex items-center gap-1.5">
                          <span
                            class="flex size-4 items-center justify-center rounded-full border"
                            :class="tarefa.priority === p ? 'border-primary' : 'border-accented'"
                          >
                            <span v-if="tarefa.priority === p" class="size-2 rounded-full bg-primary" />
                          </span>
                          <UBadge :label="t.prioridade[p]" icon="i-lucide-gauge" :color="corDaPrioridade[p]" variant="soft" size="sm" />
                        </span>
                      </div>
                    </UFormField>

                    <div class="border-t border-default/40 pt-4">
                      <p class="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
                        {{ t.form.datas }}
                      </p>
                      <div class="grid grid-cols-2 gap-3">
                        <UFormField :label="t.sidebar.vencimento">
                          <UInput :model-value="tarefa.due_date ? dataHora(tarefa.due_date as Date, idioma) : ''" icon="i-lucide-calendar-clock" class="w-full" />
                        </UFormField>
                        <UFormField :label="t.sidebar.prazoFinal">
                          <UInput model-value="" icon="i-lucide-flag" class="w-full" />
                        </UFormField>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <div class="flex shrink-0 justify-end gap-2 border-t border-default/50 bg-default/35 px-4 py-3">
              <UButton :label="t.painel.salvar" color="neutral" variant="outline" />
              <UButton :label="t.painel.guardar" color="neutral" variant="outline" />
              <UButton :label="t.painel.concluir" :disabled="concluida" />
            </div>
          </div>

          <!-- Aba Item -->
          <div v-else-if="aba === 'item' && item" class="space-y-3 overflow-y-auto px-4 py-5">
            <p class="text-xs text-muted">
              {{ item.categoria }}
            </p>
            <ULink as="button" class="text-left text-base font-semibold text-highlighted hover:text-primary" @click="emit('abrirItem', item.reference)">
              <span class="font-mono text-sm text-muted">{{ item.reference }}</span> {{ item.titulo }}
            </ULink>
          </div>

          <!-- Aba Comentários -->
          <div v-else-if="aba === 'comentarios'" class="py-10 text-center text-sm text-muted">
            {{ t.painel.semComentarios }}
          </div>

          <!-- Aba Logs de Auditoria (formato do develop) -->
          <ol v-else-if="aba === 'logs'" class="space-y-4 overflow-y-auto px-4 py-4">
            <li class="flex gap-3">
              <span class="mt-1.5 size-2.5 shrink-0 rounded-full bg-success" />
              <div class="min-w-0 flex-1">
                <p class="flex flex-wrap items-center gap-1.5">
                  <!-- PROPOSTA: o ícone do fluxo no lugar da pessoa -->
                  <UAvatar
                    v-if="origemFluxo"
                    :icon="origemFluxo.fluxoIcone"
                    size="2xs"
                    :ui="{ root: 'bg-primary/15', icon: 'text-primary' }"
                  />
                  <UAvatar v-else :text="autorDeHoje?.iniciais" size="2xs" />
                  <UBadge :label="t.logs.criou" icon="i-lucide-circle-plus" color="success" variant="subtle" size="sm" />
                  <UBadge v-if="origem?.tipo === 'fluxo'" :label="t.logs.viaWorkflow" icon="i-lucide-workflow" color="neutral" variant="outline" size="sm" />
                </p>
                <template v-if="origemFluxo">
                  <p class="mt-1 text-sm text-default" style="animation: entrada .3s ease-out both">
                    {{ preencher(t.logs.fluxoCriou, { fluxo: origemFluxo.fluxoNome }) }}
                  </p>
                  <p class="text-xs text-muted">
                    {{ preencher(t.logs.execucaoDe, { data: dataHora(origemFluxo.execucaoInicio, idioma), gatilho: gatilhoCurto }) }}
                  </p>
                </template>
                <p v-else class="mt-1 text-sm text-default">
                  {{ preencher(t.logs.criouHoje, { pessoa: autorDeHoje?.fullname ?? '' }) }}
                </p>
              </div>
              <span class="shrink-0 text-right text-xs text-muted">
                {{ dataHora(tarefa.created_at as Date, idioma) }}
              </span>
            </li>

            <li v-for="(e, i) in eventosSeguintes" :key="i" class="flex gap-3">
              <span class="mt-1.5 size-2.5 shrink-0 rounded-full bg-info" />
              <p class="min-w-0 flex-1 text-sm text-default">
                {{ e.texto }}
              </p>
              <span class="shrink-0 text-xs text-muted">{{ dataHora(e.quando, idioma) }}</span>
            </li>
          </ol>
        </div>
      </div>
    </template>
  </USlideover>
</template>
