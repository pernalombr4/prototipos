<script setup lang="ts">
/**
 * O kanban das Tarefas Rápidas.
 *
 * Copiado do develop (05/12/2026): 4 raias por status, com ícone, contagem,
 * ponto de cor e fundo em degradê; cartão com título, ⋮, descrição, avatar,
 * selo de prioridade, criação e vencimento com "Atrasada".
 *
 * PROPOSTA: o selo de pontos ao lado da prioridade (só quando a tarefa tem
 * pontos) e os cálculos de cada raia no pé dela (igual ao protótipo totalizadores); a referência do item ligado,
 * que abre o item (regra de bloqueio, rodada 3).
 */
import type { Idioma } from '~/composables/useIdioma'
import type { Situacao, TarefaRapida } from './mocksPontos'
import type { CalculosPorColuna } from '../totalizadores/mocks'
import type { Textos } from './textosPontos'
import { HOJE, membros } from './mocksPontos'
import { formatarData } from './rotulos'
import SeloDePontos from './_SeloDePontos.vue'
import Totalizador from './_Totalizador.vue'

const props = defineProps<{
  t: Textos
  idioma: Idioma
  tarefas: TarefaRapida[]
  comRegras: boolean
  /** Sem pontos: o andaime mostra só o épico do bloqueio por tarefas. Some o selo e o totalizador. */
  semPontos?: boolean
  /** Os cálculos de cada coluna, guardados na visualização. */
  calculos?: CalculosPorColuna
  /** Engrenagem › Mostrar cálculos. */
  mostrar?: boolean
  /** Quem configura as Tarefas Rápidas mexe nos cálculos no pé da coluna. */
  podeEditar?: boolean
  /** A referência do item ligado (DEM-4109, CHA-1042), ou null para tarefa sem item. */
  referencia?: (item: number | null) => string | null
}>()
const emit = defineEmits<{ abrir: [tarefa: TarefaRapida], abrirItem: [item: number], salvarCalculos: [calculos: CalculosPorColuna, aviso: string] }>()

const raias: { valor: Situacao, icone: string, ponto: string, fundo: string }[] = [
  { valor: 'pending', icone: 'i-lucide-circle-ellipsis', ponto: 'bg-info', fundo: 'from-info/5' },
  { valor: 'working', icone: 'i-lucide-circle-dashed', ponto: 'bg-warning', fundo: 'from-warning/10' },
  { valor: 'blocked', icone: 'i-lucide-circle-pause', ponto: 'bg-error', fundo: 'from-error/10' },
  { valor: 'completed', icone: 'i-lucide-circle-check', ponto: 'bg-success', fundo: 'from-success/10' },
]
const colunas = computed(() => raias.map(r => ({ valor: r.valor, rotulo: props.t.situacoes[r.valor] })))
const porRaia = computed(() => Object.fromEntries(raias.map(r => [r.valor, props.tarefas.filter(x => x.status === r.valor)])) as Record<Situacao, TarefaRapida[]>)

const corDaPrioridade = { low: 'info', normal: 'neutral', high: 'warning', urgent: 'error' } as const
const membro = (id: number | null) => membros.find(m => m.id === id)
const atrasada = (x: TarefaRapida) => x.status !== 'completed' && !!x.due_date && x.due_date < HOJE
</script>

<template>
  <div class="flex min-h-0 flex-1 gap-4 overflow-x-auto pb-1">
    <section
      v-for="raia in raias"
      :key="raia.valor"
      class="flex w-60 shrink-0 flex-col rounded-xl border border-default bg-gradient-to-br to-transparent shadow-xs"
      :class="raia.fundo"
      :aria-label="t.situacoes[raia.valor]"
    >
      <header class="flex items-center gap-2 px-3 py-2.5">
        <UIcon :name="raia.icone" class="size-4 text-toned" aria-hidden="true" />
        <span class="text-sm text-highlighted"><span class="tabular-nums">{{ porRaia[raia.valor].length }}</span> {{ t.situacoes[raia.valor] }}</span>
        <span class="ml-auto size-2 rounded-full ring-2 ring-default/60" :class="raia.ponto" aria-hidden="true" />
      </header>

      <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
        <p v-if="!porRaia[raia.valor].length" class="my-auto py-10 text-center text-sm text-dimmed">{{ t.nenhumResultado }}</p>
        <article
          v-for="(x, i) in porRaia[raia.valor]"
          :key="x.id"
          class="group relative rounded-lg border border-default bg-default p-3 shadow-xs transition duration-150 hover:-translate-y-0.5 hover:border-accented hover:shadow-md [animation:entrada_.3s_ease-out_both]"
          :style="{ animationDelay: `${i * 40}ms` }"
        >
          <div class="flex items-start gap-1">
            <h4 class="min-w-0 flex-1 truncate text-sm font-semibold text-highlighted">
              <button
                type="button"
                class="text-left after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary"
                :aria-label="t.abrirTarefa(x.name)"
                @click="emit('abrir', x)"
              >{{ x.name }}</button>
            </h4>
            <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" class="relative z-10 -mr-1 -mt-1" :aria-label="t.acoesDa(x.name)" />
          </div>
          <p v-if="x.description" class="mt-1 line-clamp-2 text-xs text-muted">{{ x.description }}</p>
          <UButton
            v-if="referencia?.(x.item)"
            :label="referencia(x.item)!"
            icon="i-lucide-link"
            color="neutral"
            variant="outline"
            size="xs"
            class="relative z-10 mt-1.5 flex w-fit"
            :aria-label="t.abrirItem(referencia(x.item)!)"
            @click="emit('abrirItem', x.item!)"
          />

          <UAvatar v-if="membro(x.assigned_to)" :text="membro(x.assigned_to)!.iniciais" :alt="membro(x.assigned_to)!.nome" size="2xs" class="mt-2" />

          <div class="mt-2 flex flex-wrap items-center gap-1.5">
            <UBadge :label="t.prioridades[x.priority]" :color="corDaPrioridade[x.priority]" variant="soft" size="sm" icon="i-lucide-gauge" />
            <SeloDePontos v-if="!semPontos && x.points > 0" :t="t" :tarefa="x" :com-regras="comRegras" />
          </div>

          <div class="mt-2 space-y-1 text-[11px]">
            <p class="flex items-center gap-1 text-toned">
              <UIcon name="i-lucide-calendar" class="size-3" aria-hidden="true" />
              <span class="sr-only">{{ t.criadoEm }}</span>{{ formatarData(x.created_at, idioma, true) }}
            </p>
            <p v-if="x.due_date" class="flex items-center gap-1" :class="atrasada(x) ? 'text-error' : 'text-toned'">
              <UIcon name="i-lucide-clock" class="size-3" aria-hidden="true" />
              <span class="sr-only">{{ t.camposDaTarefa.vencimento }}</span>{{ formatarData(x.due_date, idioma) }}
              <UBadge v-if="atrasada(x)" :label="t.atrasada" color="error" variant="soft" size="xs" />
            </p>
          </div>
        </article>
      </div>

      <Totalizador
        v-if="!semPontos && mostrar"
        :calculos="calculos ?? {}"
        :coluna="raia.valor"
        :colunas="colunas"
        :tarefas="porRaia[raia.valor]"
        :rotulo-dos-pontos="t.camposDaTarefa.pontos"
        :idioma="idioma"
        :pode-editar="!!podeEditar"
        @salvar="(c, aviso) => emit('salvarCalculos', c, aviso)"
      />
    </section>
  </div>
</template>
