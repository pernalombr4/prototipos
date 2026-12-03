<script setup lang="ts">
/**
 * O detalhe da tarefa, aberto por cima do quadro.
 *
 * A moldura (abas Tarefa, Comentários e Logs de Auditoria; nome; Vencimento;
 * Reference; botões do rodapé) é cópia do develop em 03/12/2026 e não é
 * proposta. A proposta mexe em 3 lugares:
 *  1. a linha "Origem" no cabeçalho, visível em todas as abas;
 *  2. o bloco Origem no topo da aba Tarefa;
 *  3. o primeiro evento do Logs de Auditoria, com o fluxo como autor.
 * No modo "Como é hoje" os 3 somem e o log volta a "<pessoa> criou uma Tarefa via Workflow".
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'
import BlocoDeOrigem from './_BlocoDeOrigem.vue'
import type { Textos } from './textos'
import { preencher } from './textos'
import type { Origem } from './origem'
import { dataHora } from './origem'
import { hoje as agora, pessoas } from './mocks'

const props = defineProps<{
  t: Textos
  idioma: string
  tarefa: Task
  origem: Origem | null
  /** Modo "Como é hoje": a tela de develop, sem a proposta. */
  comoEHoje: boolean
}>()

const aberto = defineModel<boolean>('open', { required: true })

const emit = defineEmits<{
  abrirFluxo: [id: number]
  verExecucao: [id: number]
  abrirItem: [reference: string]
}>()

const aba = ref('tarefa')
watch(() => props.tarefa.id, () => { aba.value = 'tarefa' })

const abas = computed(() => [
  { value: 'tarefa', label: props.t.painel.abaTarefa, icon: 'i-lucide-layers' },
  { value: 'comentarios', label: props.t.painel.abaComentarios, icon: 'i-lucide-message-circle' },
  { value: 'logs', label: props.t.painel.abaLogs, icon: 'i-lucide-shield-check' },
])

const status = computed(() => props.tarefa.status as 'pending' | 'working' | 'blocked' | 'completed')
const concluida = computed(() => status.value === 'completed')
const atrasada = computed(() => !concluida.value && !!props.tarefa.due_date && (props.tarefa.due_date as Date) < agora)

const corDoStatus = { pending: 'info', working: 'warning', blocked: 'error', completed: 'success' } as const

const origemFluxo = computed(() => props.origem?.tipo === 'fluxo' ? props.origem : null)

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

function irParaOrigem() {
  aba.value = 'tarefa'
  nextTick(() => document.getElementById('titulo-origem')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
}
</script>

<template>
  <USlideover
    v-model:open="aberto"
    :title="tarefa.name"
    :ui="{ content: 'max-w-2xl' }"
  >
    <template #content>
      <div class="flex h-full flex-col">
        <!-- Abas e fechar (cópia do develop) -->
        <div class="flex items-center gap-2 border-b border-default px-4">
          <UTabs
            v-model="aba"
            :items="abas"
            variant="link"
            :content="false"
            size="sm"
            class="flex-1"
          />
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="t.painel.fechar" @click="aberto = false" />
        </div>

        <!-- Cabeçalho -->
        <div class="space-y-1.5 border-b border-default px-5 py-4">
          <div class="flex items-start justify-between gap-3">
            <h2 class="text-lg font-semibold text-highlighted">
              {{ tarefa.name }}
            </h2>
            <span class="flex shrink-0 items-center gap-1">
              <!-- Hoje o develop mostra o valor cru ("pending"). Na proposta, traduzido. -->
              <UBadge :label="comoEHoje ? status : t.status[status]" :color="corDoStatus[status]" variant="outline" size="sm" />
              <UBadge v-if="atrasada" :label="t.painel.atrasada" color="error" variant="subtle" size="sm" />
            </span>
          </div>
          <p v-if="tarefa.due_date" class="flex items-center gap-1.5 text-xs text-muted">
            <UIcon name="i-lucide-calendar" class="size-3.5" />
            <span class="font-medium text-toned">{{ t.painel.vencimento }}</span>
            {{ dataHora(tarefa.due_date as Date, idioma) }}
          </p>
          <p class="flex items-center gap-1.5 text-xs text-muted">
            <UIcon name="i-lucide-id-card" class="size-3.5" />
            <span class="font-medium text-toned">{{ t.painel.referencia }}</span>
            <span class="truncate font-mono">{{ tarefa.reference }}</span>
          </p>

          <!-- PROPOSTA 1: a origem no cabeçalho, em todas as abas -->
          <p v-if="!comoEHoje && origemFluxo" class="flex items-center gap-1.5 text-xs text-muted">
            <UIcon name="i-lucide-workflow" class="size-3.5" />
            <span class="font-medium text-toned">{{ t.origem.titulo }}</span>
            <ULink
              as="button"
              class="truncate text-left text-default underline-offset-4 hover:text-primary hover:underline"
              @click="irParaOrigem"
            >
              {{ origemFluxo.fluxoNome }} · {{ preencher(t.origem.execucaoDe, { data: dataHora(origemFluxo.execucaoInicio, idioma) }) }}
            </ULink>
          </p>
        </div>

        <!-- Corpo -->
        <div class="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          <!-- Aba Tarefa -->
          <div v-if="aba === 'tarefa'" class="space-y-5">
            <!-- PROPOSTA 2: o bloco Origem -->
            <BlocoDeOrigem
              v-if="!comoEHoje && origem"
              :t="t"
              :idioma="idioma"
              :origem="origem"
              :tarefa-concluida="concluida"
              @abrir-fluxo="emit('abrirFluxo', $event)"
              @ver-execucao="emit('verExecucao', $event)"
              @abrir-item="emit('abrirItem', $event)"
            />

            <div class="flex items-center gap-2">
              <span class="flex size-7 items-center justify-center rounded-md bg-elevated">
                <UIcon name="i-lucide-file-text" class="size-4 text-muted" />
              </span>
              <h3 class="text-sm font-semibold text-highlighted">
                {{ t.painel.detalhes }}
              </h3>
            </div>

            <div class="space-y-4 rounded-lg border border-default p-4">
              <UFormField :label="t.painel.nome">
                <UInput :model-value="tarefa.name" class="w-full" />
              </UFormField>
              <UFormField :label="t.painel.descricao">
                <!-- eslint-disable-next-line vue/no-v-html -- texto do mock, sem entrada de usuário -->
                <div class="min-h-20 rounded-md border border-default px-3 py-2 text-sm text-default" v-html="tarefa.description ?? ''" />
              </UFormField>
              <UFormField :label="t.painel.responsavel">
                <div class="flex items-center gap-2 rounded-md border border-default px-3 py-1.5 text-sm">
                  <UAvatar :text="pessoas[tarefa.assigned_to as number]?.iniciais" size="2xs" />
                  {{ pessoas[tarefa.assigned_to as number]?.fullname }}
                </div>
              </UFormField>
            </div>
          </div>

          <!-- Aba Comentários -->
          <div v-else-if="aba === 'comentarios'" class="py-10 text-center text-sm text-muted">
            {{ t.painel.semComentarios }}
          </div>

          <!-- Aba Logs de Auditoria -->
          <ol v-else class="space-y-4">
            <!-- PROPOSTA 3: o fluxo como autor da criação -->
            <li v-if="!comoEHoje && origemFluxo" class="flex gap-3" style="animation: entrada .25s ease-out both">
              <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <UIcon :name="origemFluxo.fluxoIcone" class="size-4" />
              </span>
              <div class="min-w-0 flex-1">
                <p class="text-sm text-highlighted">
                  {{ preencher(t.logs.fluxoCriou, { fluxo: origemFluxo.fluxoNome }) }}
                </p>
                <p class="text-xs text-muted">
                  {{ preencher(t.logs.execucaoDe, { data: dataHora(origemFluxo.execucaoInicio, idioma), gatilho: gatilhoCurto }) }}
                </p>
              </div>
              <span class="shrink-0 text-xs text-muted">{{ dataHora(tarefa.created_at as Date, idioma) }}</span>
            </li>

            <!-- Como é hoje (develop): quem disparou o fluxo aparece como autor -->
            <li v-else class="flex gap-3">
              <UAvatar :text="pessoas[(origemFluxo?.gatilho?.pessoa ?? tarefa.creator) as number]?.iniciais" size="sm" />
              <div class="min-w-0 flex-1">
                <p class="flex flex-wrap items-center gap-1.5 text-sm text-highlighted">
                  <UBadge :label="t.logs.criou" icon="i-lucide-circle-plus" color="success" variant="subtle" size="sm" />
                  <UBadge v-if="origemFluxo" :label="t.logs.viaWorkflow" icon="i-lucide-workflow" color="neutral" variant="outline" size="sm" />
                </p>
                <p class="mt-1 text-sm text-default">
                  {{ preencher(t.logs.criouHoje, { pessoa: pessoas[(origemFluxo?.gatilho?.pessoa ?? tarefa.creator) as number]?.fullname ?? '' }) }}
                </p>
              </div>
              <span class="shrink-0 text-xs text-muted">{{ dataHora(tarefa.created_at as Date, idioma) }}</span>
            </li>

            <li v-for="(e, i) in eventosSeguintes" :key="i" class="flex gap-3">
              <UAvatar :text="pessoas[tarefa.assigned_to as number]?.iniciais" size="sm" />
              <p class="min-w-0 flex-1 text-sm text-default">
                {{ e.texto }}
              </p>
              <span class="shrink-0 text-xs text-muted">{{ dataHora(e.quando, idioma) }}</span>
            </li>
          </ol>
        </div>

        <!-- Rodapé (cópia do develop) -->
        <div class="flex justify-end gap-2 border-t border-default px-5 py-3">
          <UButton :label="t.painel.salvar" color="neutral" variant="outline" size="sm" />
          <UButton :label="t.painel.guardar" color="neutral" variant="outline" size="sm" />
          <UButton :label="t.painel.concluir" size="sm" :disabled="concluida" />
        </div>
      </div>
    </template>
  </USlideover>
</template>
