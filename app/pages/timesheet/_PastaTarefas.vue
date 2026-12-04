<script setup lang="ts">
/**
 * A pasta Tarefas do item.
 *
 * ⚠️ A estrutura NÃO É PROPOSTA. Copiada de pasta-de-apontamentos
 * (`_PastaTarefas.vue`, variante "pasta"), que copiou o develop em 11/11/2026
 * (`?folder=tarefas`): chip Tarefas Rápidas, Visualizar, Nova tarefa, busca,
 * Criado em, Todo o período, Filtros por campo, 4 colunas por status e
 * "Mostrando". O cartão: nome, menu, descrição, avatar, prioridade e data. As
 * propostas daquele protótipo (checklist, subtarefas, apontamentos) não entram.
 *
 * PROPOSTA (rodada 12, RF924 e RF925):
 * - no topo, o "Tempo registrado no item" com o "?" e o botão "Ver no
 *   timesheet", que abre Tarefas › Timesheet com o filtro neste item;
 * - em cada cartão, o tempo da tarefa neste item, na mesma tag de tempo do
 *   cartão do quadro (MVP);
 * - quando o total tem lançamentos travados de tarefas que já mudaram de item
 *   (RN991), uma linha diz quanto.
 */
import type { TarefaRapida } from './mocks'
import type { Textos } from './textos'
import { iniciais, pessoaPorId } from './mocks'
import { useItens } from './itens'
import { duracao } from './tempo'

const props = defineProps<{ t: Textos, item: number }>()
const it = useItens()
const abrirTarefa = inject<((id: number) => void) | null>('abrirTarefa', null)

const colunas: { valor: TarefaRapida['status'], icone: string, ponto: string, fundo: string }[] = [
  { valor: 'pending', icone: 'i-lucide-circle-ellipsis', ponto: 'bg-info', fundo: 'from-info/5' },
  { valor: 'working', icone: 'i-lucide-circle-dashed', ponto: 'bg-warning', fundo: 'from-warning/5' },
  { valor: 'blocked', icone: 'i-lucide-circle-pause', ponto: 'bg-error', fundo: 'from-error/5' },
  { valor: 'completed', icone: 'i-lucide-circle-check', ponto: 'bg-success', fundo: 'from-success/5' },
]
const corDaPrioridade: Record<string, 'neutral' | 'info' | 'warning' | 'error'> = { low: 'neutral', normal: 'info', high: 'warning', urgent: 'error' }

const tarefas = computed(() => it.tarefasDoItem(props.item))
const porColuna = computed(() => Object.fromEntries(colunas.map(c => [c.valor, tarefas.value.filter(x => x.status === c.valor)])) as Record<string, TarefaRapida[]>)
const total = computed(() => it.tempoDoItem(props.item))
const tempoDe = (x: TarefaRapida) => it.tempoDaTarefaNoItem(x.id, props.item)
/** O tempo do item que vem de tarefas que já não estão nele (lançamentos travados na troca). */
const deOutras = computed(() => total.value - tarefas.value.reduce((a, x) => a + tempoDe(x), 0))
const formatoData = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit', year: 'numeric' }))
</script>

<template>
  <div class="flex h-full min-h-0 flex-col gap-3 p-4">
    <!-- Barra, copiada -->
    <div class="flex items-center gap-2">
      <UButton :label="t.item.tarefas.tarefasRapidas" icon="i-lucide-clipboard-list" color="primary" variant="soft" size="sm" />
      <UButton :label="t.item.tarefas.visualizar" icon="i-lucide-plus" color="neutral" variant="ghost" size="sm" />
      <UButton :label="t.item.tarefas.novaTarefa" icon="i-lucide-plus" size="sm" class="ml-auto" />
    </div>
    <div class="flex flex-wrap items-center gap-3">
      <UInput icon="i-lucide-search" :placeholder="t.item.tarefas.pesquisar" size="sm" variant="ghost" class="w-56" />
      <UButton :label="t.item.lista.criadoEm" icon="i-lucide-calendar" color="neutral" variant="ghost" size="sm" />
      <UButton :label="t.item.lista.todoPeriodo" icon="i-lucide-arrow-left-right" color="neutral" variant="ghost" size="sm" />
    </div>
    <div class="flex items-center gap-3">
      <UButton :label="t.item.tarefas.filtrosPorCampo" icon="i-lucide-sliders-horizontal" color="neutral" variant="outline" size="sm" />
    </div>

    <!-- PROPOSTA (RF924 e RF925): o total do item e o atalho para o timesheet -->
    <div class="flex animate-[entrada_.25s_ease-out] flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-default bg-elevated/40 px-3 py-2">
      <UIcon name="i-lucide-timer" class="size-4 shrink-0 text-muted" />
      <span class="flex items-center gap-1 text-sm text-toned">
        {{ t.item.tarefas.totalDoItem }}
        <UTooltip :text="t.item.tempo.ajuda" :ui="{ content: 'h-auto max-w-64 py-1.5', text: 'whitespace-normal' }">
          <UButton icon="i-lucide-circle-help" color="neutral" variant="link" size="xs" class="p-0 text-muted" :aria-label="t.item.tempo.ajuda" />
        </UTooltip>
      </span>
      <span class="text-base font-semibold tabular-nums text-highlighted">{{ total ? duracao(total) : '0h' }}</span>
      <UButton :label="t.item.tarefas.verNoTimesheet" icon="i-lucide-sheet" color="neutral" variant="outline" size="sm" class="ml-auto" @click="it.verNoTimesheet(item)" />
      <p v-if="deOutras > 0.5" class="w-full text-xs text-muted">{{ t.item.tarefas.outrasTarefas(duracao(deOutras)) }}</p>
    </div>

    <div class="grid min-h-0 flex-1 grid-cols-[repeat(4,minmax(15rem,1fr))] gap-3 overflow-x-auto">
      <section v-for="c in colunas" :key="c.valor" class="flex min-h-0 flex-col rounded-lg border border-default bg-gradient-to-br to-transparent" :class="c.fundo">
        <header class="flex items-center gap-2 px-3 py-2.5 text-sm text-highlighted">
          <UIcon :name="c.icone" class="size-4" />
          <span>{{ porColuna[c.valor]!.length }} {{ t.status[c.valor] }}</span>
          <span class="ml-auto size-2 rounded-full" :class="c.ponto" aria-hidden="true" />
        </header>
        <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
          <p v-if="!porColuna[c.valor]!.length" class="m-auto py-8 text-xs text-dimmed">{{ t.item.tarefas.nenhumResultado }}</p>
          <article
            v-for="(x, i) in porColuna[c.valor]"
            :key="x.id"
            class="group relative flex flex-col gap-2 rounded-lg border border-default bg-default p-3 shadow-xs transition duration-150 hover:-translate-y-0.5 hover:border-accented hover:shadow-md [animation:entrada_.3s_ease-out_both]"
            :style="{ animationDelay: `${i * 40}ms` }"
          >
            <div class="flex items-start gap-2">
              <h4 class="flex-1 text-sm font-medium text-highlighted">
                <button type="button" class="text-left after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary" @click="abrirTarefa?.(x.id)">
                  {{ x.name }}
                </button>
              </h4>
              <UIcon name="i-lucide-ellipsis-vertical" class="size-4 text-dimmed" :aria-label="t.item.tarefas.maisAcoes" />
            </div>
            <p class="line-clamp-2 text-xs text-muted">{{ x.description || t.item.tarefas.semDescricao }}</p>
            <UAvatar v-if="pessoaPorId(x.assigned_to)" :text="iniciais(pessoaPorId(x.assigned_to)!.nome)" :alt="pessoaPorId(x.assigned_to)!.nome" size="xs" />
            <div class="flex flex-wrap items-center gap-2">
              <UBadge :label="t.prioridade[x.priority as keyof typeof t.prioridade]" icon="i-lucide-gauge" :color="corDaPrioridade[x.priority]" variant="soft" size="sm" />
              <!-- PROPOSTA (RF924): o tempo da tarefa neste item -->
              <UBadge
                :label="tempoDe(x) ? duracao(tempoDe(x)) : '0h'"
                icon="i-lucide-timer"
                :color="tempoDe(x) ? 'primary' : 'neutral'"
                variant="soft"
                size="sm"
                class="tabular-nums"
                :aria-label="t.item.tarefas.tempoDaTarefa(tempoDe(x) ? duracao(tempoDe(x)) : '0h')"
              />
            </div>
            <div class="-mx-3 -mb-3 border-t border-default px-3 py-1.5">
              <UBadge v-if="x.due_date" :label="formatoData.format(x.due_date)" icon="i-lucide-calendar" color="neutral" variant="outline" size="sm" />
            </div>
          </article>
        </div>
      </section>
    </div>

    <p class="text-xs text-muted">{{ t.item.tarefas.mostrando(tarefas.length) }}</p>
  </div>
</template>
