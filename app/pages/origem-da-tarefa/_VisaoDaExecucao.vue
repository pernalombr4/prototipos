<script setup lang="ts">
/**
 * A tela de uma execução do fluxo, aberta pelo "Ver execução" da tarefa.
 *
 * Moldura copiada do develop em 03/12/2026 (abas Fluxo de Execução, Detalhes,
 * Comentários e Logs; linha de status; desenho do fluxo; painel do nó à
 * direita com Conexões, Configuração e o JSON bruto). Não é proposta.
 *
 * Proposta, em 2 lugares:
 *  1. a trilha diz o nome do fluxo e a data da execução, no lugar dos ids
 *     (hoje: "Spaceflows > 2014 > Execuções > 30546");
 *  2. o painel do nó Tarefa ganha o bloco "Tarefa criada", com o link de volta
 *     para a tarefa: o caminho inverso.
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'
import type { Textos } from './textos'
import { preencher } from './textos'
import type { OrigemPorFluxo } from './origem'
import { dataHora } from './origem'
import { pessoas } from './mocks'

const props = defineProps<{
  t: Textos
  idioma: string
  origem: OrigemPorFluxo
  tarefa: Task
  comoEHoje: boolean
}>()

const emit = defineEmits<{ abrirTarefa: [id: number], voltar: [] }>()

type EstadoDoNo = 'completed' | 'working' | 'pending' | 'error'

interface No {
  id: string
  rotulo: string
  icone: string
  estado: EstadoDoNo
}

/** Desenho simplificado: Início, a etapa que criou a tarefa, o que vem depois e o Fim. */
const nos = computed<No[]>(() => {
  const o = props.origem
  const terminou = o.execucaoEstado === 'completed'
  const erro = o.execucaoEstado === 'error'
  const tarefaFeita = props.tarefa.status === 'completed'
  const lista: No[] = [
    { id: 'start', rotulo: 'Start', icone: 'i-lucide-zap', estado: 'completed' },
    { id: 'task', rotulo: o.no.etapa, icone: o.no.tipo === 'approval' ? 'i-lucide-stamp' : o.no.tipo === 'form' ? 'i-lucide-clipboard-list' : 'i-lucide-square-check-big', estado: tarefaFeita ? 'completed' : 'working' },
  ]
  if (erro) lista.push({ id: 'email', rotulo: 'E-mail', icone: 'i-lucide-mail', estado: 'error' })
  lista.push({ id: 'end', rotulo: 'End', icone: 'i-lucide-flag', estado: terminou ? 'completed' : 'pending' })
  return lista
})

const executados = computed(() => nos.value.filter(n => n.estado !== 'pending').length)

const selecionado = ref('task')

const cores: Record<EstadoDoNo, string> = {
  completed: 'border-success bg-success/10 text-success',
  working: 'border-warning bg-warning/10 text-warning',
  pending: 'border-default bg-default text-dimmed',
  error: 'border-error bg-error/10 text-error',
}

const corDoStatusDaTarefa = { pending: 'info', working: 'warning', blocked: 'error', completed: 'success' } as const
const statusDaTarefa = computed(() => props.tarefa.status as 'pending' | 'working' | 'blocked' | 'completed')

const abas = computed(() => [
  { value: 'fluxo', label: props.t.execucao.abaFluxo, icon: 'i-lucide-git-fork' },
  { value: 'detalhes', label: props.t.execucao.abaDetalhes, icon: 'i-lucide-info' },
  { value: 'comentarios', label: props.t.execucao.abaComentarios, icon: 'i-lucide-message-circle' },
  { value: 'logs', label: props.t.execucao.abaLogs, icon: 'i-lucide-scroll-text' },
])
const aba = ref('fluxo')

/** Fundo quadriculado do desenho, como no develop. */
const grade = 'background-image: linear-gradient(var(--ui-border) 1px, transparent 1px), linear-gradient(90deg, var(--ui-border) 1px, transparent 1px); background-size: 32px 32px;'
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col" style="animation: entrada .25s ease-out both">
    <!-- Abas e status (cópia do develop) -->
    <div class="flex items-center gap-3 border-b border-default px-4">
      <UButton
        icon="i-lucide-arrow-left"
        :label="t.execucao.voltarParaTarefas"
        color="neutral"
        variant="ghost"
        size="xs"
        @click="emit('voltar')"
      />
      <USeparator orientation="vertical" class="h-5" />
      <UTabs v-model="aba" :items="abas" variant="link" :content="false" size="sm" />
    </div>

    <div class="flex flex-wrap items-center gap-4 border-b border-default px-4 py-2 text-xs text-muted">
      <UBadge :label="t.origem.estados[origem.execucaoEstado]" :color="origem.execucaoEstado === 'error' ? 'error' : origem.execucaoEstado === 'completed' ? 'success' : 'warning'" variant="subtle" size="sm" />
      <span class="flex items-center gap-1">
        <UIcon name="i-lucide-git-fork" class="size-3.5" />
        {{ preencher(t.execucao.nosExecutados, { n: executados, total: nos.length }) }}
      </span>
      <span class="flex items-center gap-1">
        <UIcon name="i-lucide-calendar" class="size-3.5" />
        {{ dataHora(origem.execucaoInicio, idioma) }}
      </span>
      <code class="font-mono">{{ origem.execucaoReferencia }}</code>
      <span class="ml-auto flex items-center gap-3">
        <span class="flex items-center gap-1"><span class="h-0.5 w-5 bg-success" />{{ t.execucao.caminhoExecutado }}</span>
        <span class="flex items-center gap-1"><span class="h-0.5 w-5 bg-accented" />{{ t.execucao.naoExecutado }}</span>
      </span>
    </div>

    <div class="flex min-h-0 flex-1">
      <!-- O desenho -->
      <div class="relative flex min-w-0 flex-1 items-center justify-center overflow-auto p-8" :style="grade">
        <ol class="flex items-start gap-0">
          <li v-for="(n, i) in nos" :key="n.id" class="flex items-start">
            <button
              type="button"
              class="flex w-28 flex-col items-center gap-2 rounded-lg p-2 transition focus-visible:outline-2 focus-visible:outline-primary"
              :class="selecionado === n.id ? 'bg-default shadow-md ring-1 ring-primary' : 'hover:bg-default/70'"
              :aria-pressed="selecionado === n.id"
              @click="selecionado = n.id"
            >
              <span
                class="flex size-14 items-center justify-center rounded-xl border-2"
                :class="[cores[n.estado], n.estado === 'working' && 'animate-[pulso-suave_2s_ease-in-out_infinite]']"
              >
                <UIcon :name="n.icone" class="size-6" />
              </span>
              <span class="line-clamp-2 text-center text-xs font-medium text-highlighted">{{ n.rotulo }}</span>
            </button>
            <span
              v-if="i < nos.length - 1"
              class="mt-9 h-0.5 w-10"
              :class="nos[i + 1]!.estado === 'pending' ? 'bg-accented' : 'border-t-2 border-dashed border-success'"
              aria-hidden="true"
            />
          </li>
        </ol>
      </div>

      <!-- Painel do nó selecionado -->
      <aside class="w-96 shrink-0 overflow-y-auto border-l border-default bg-default" :aria-label="nos.find(n => n.id === selecionado)?.rotulo">
        <template v-if="selecionado === 'task'">
          <div class="flex items-center gap-2 border-b border-default px-4 py-3">
            <UIcon name="i-lucide-box" class="size-4 text-muted" />
            <h3 class="text-sm font-semibold text-highlighted">
              {{ origem.no.etapa }}
            </h3>
            <code class="ml-auto font-mono text-xs text-muted">{{ origem.no.tipo }}</code>
          </div>

          <div class="space-y-3 border-b border-default px-4 py-3 text-xs">
            <UBadge :label="t.execucao.noEstados[tarefa.status === 'completed' ? 'completed' : 'working']" :color="tarefa.status === 'completed' ? 'success' : 'warning'" variant="subtle" size="sm" />
            <div class="grid grid-cols-2 gap-2">
              <div>
                <p class="text-muted">
                  {{ t.execucao.iniciadoEm }}
                </p>
                <p class="font-mono text-default">
                  {{ dataHora(tarefa.created_at as Date, idioma) }}
                </p>
              </div>
              <div>
                <p class="text-muted">
                  {{ t.execucao.atualizadoEm }}
                </p>
                <p class="font-mono text-default">
                  {{ dataHora((tarefa.completed_at ?? tarefa.created_at) as Date, idioma) }}
                </p>
              </div>
            </div>
          </div>

          <!-- PROPOSTA: a tarefa que esta etapa criou, com o caminho de volta -->
          <div v-if="!comoEHoje" class="border-b border-default p-4" style="animation: entrada .3s ease-out both">
            <p class="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
              <UIcon name="i-lucide-square-check-big" class="size-3.5" />
              {{ t.execucao.tarefaCriada }}
            </p>
            <div class="space-y-2 rounded-lg border border-default bg-elevated/30 p-3">
              <p class="text-sm font-medium text-highlighted">
                {{ tarefa.name }}
              </p>
              <dl class="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
                <dt class="text-muted">
                  {{ t.execucao.responsavel }}
                </dt>
                <dd class="flex items-center gap-1.5 text-default">
                  <UAvatar :text="pessoas[tarefa.assigned_to as number]?.iniciais" size="3xs" />
                  {{ pessoas[tarefa.assigned_to as number]?.fullname }}
                </dd>
                <dt class="text-muted">
                  {{ t.execucao.statusDaTarefa }}
                </dt>
                <dd>
                  <UBadge :label="t.status[statusDaTarefa]" :color="corDoStatusDaTarefa[statusDaTarefa]" variant="subtle" size="sm" />
                </dd>
              </dl>
              <UButton
                :label="t.execucao.abrirTarefa"
                trailing-icon="i-lucide-arrow-right"
                size="sm"
                variant="soft"
                block
                @click="emit('abrirTarefa', tarefa.id as number)"
              />
            </div>
          </div>

          <div class="space-y-2 border-b border-default px-4 py-3 text-xs">
            <p class="font-semibold uppercase tracking-wide text-muted">
              {{ t.execucao.conexoes }}
            </p>
            <p class="rounded-md border border-default px-3 py-1.5 text-default">
              Start → {{ origem.no.etapa }}
            </p>
          </div>

          <div class="space-y-2 border-b border-default px-4 py-3 text-xs">
            <p class="font-semibold uppercase tracking-wide text-muted">
              {{ t.execucao.configuracao }}
            </p>
            <p class="text-muted">
              {{ t.execucao.responsavel }}
            </p>
            <p class="font-mono text-default">
              {{ pessoas[tarefa.assigned_to as number]?.fullname }}
            </p>
          </div>

          <div class="space-y-2 p-4">
            <UButton :label="t.execucao.jsonEntrada" icon="i-lucide-braces" trailing-icon="i-lucide-chevron-down" color="neutral" variant="outline" size="sm" block class="justify-start" />
            <UButton :label="t.execucao.jsonSaida" icon="i-lucide-braces" trailing-icon="i-lucide-chevron-down" color="neutral" variant="outline" size="sm" block class="justify-start" />
          </div>
        </template>

        <div v-else class="px-4 py-3">
          <h3 class="text-sm font-semibold text-highlighted">
            {{ nos.find(n => n.id === selecionado)?.rotulo }}
          </h3>
          <UBadge
            class="mt-2"
            :label="selecionado === 'email' ? t.origem.estados.error : t.execucao.noEstados[(nos.find(n => n.id === selecionado)?.estado ?? 'pending') as 'completed' | 'working' | 'pending']"
            :color="selecionado === 'email' ? 'error' : 'neutral'"
            variant="subtle"
            size="sm"
          />
        </div>
      </aside>
    </div>
  </div>
</template>
