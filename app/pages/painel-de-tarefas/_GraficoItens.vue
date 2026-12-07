<script setup lang="ts">
/**
 * Tarefas por item (pedido de cliente, 2026-12-07): a fila de cada item, no
 * mesmo desenho de Tarefas por responsável. O cliente tem uma categoria de
 * atividades em que cada item junta tarefas criadas à mão na aba Tarefas,
 * tarefas do Spaceflow e tarefas da etapa do fluxo da categoria, e quer ver a
 * situação dessas tarefas sabendo de qual item é cada uma.
 *
 * - 1 barra por item, com o título e, embaixo, a categoria;
 * - o seletor e as partes da barra são os de Tarefas por responsável;
 * - em "Todos", o item com mais vencidas vem primeiro, depois o com mais
 *   tarefas: o item com problema fica no topo;
 * - só os 10 primeiros: o resto está no "Ver todos" (regra 34: no produto,
 *   um workspace tem centenas de itens com tarefa);
 * - clicar numa barra abre a lista das tarefas daquele item;
 * - a tarefa sem item fica fora das barras: com centenas de tarefas soltas,
 *   a barra dela achataria a dos itens. Ela aparece no rodapé, com o número,
 *   e o clique abre a lista dela.
 */
import type { FiltroDoResponsavel, LinhaDeItem } from './metricas'
import { FILTROS_DO_RESPONSAVEL } from './metricas'
import type { Textos } from './textos'
import BarrasHorizontais from './_BarrasHorizontais.vue'
import type { BarraDoGrafico, ParteDaBarra } from './_BarrasHorizontais.vue'
import { numero } from './formatar'

type Parte = 'vencidas' | 'pendentes' | 'emAndamento' | 'bloqueadas' | 'concluidas'

const props = defineProps<{
  t: Textos
  linhas: LinhaDeItem[]
}>()

const emit = defineEmits<{ abrir: [chave: string, filtro: FiltroDoResponsavel] }>()

const TOP = 10
const filtro = ref<FiltroDoResponsavel>('todos')

const nome = computed<Record<Parte, string>>(() => ({
  vencidas: props.t.situacao.vencida,
  pendentes: props.t.status.nao_iniciada,
  emAndamento: props.t.status.em_andamento,
  bloqueadas: props.t.status.bloqueada,
  concluidas: props.t.status.concluida,
}))
const filtros = computed(() => FILTROS_DO_RESPONSAVEL.map(f => ({ label: f === 'todos' ? props.t.resp.todos : nome.value[f], value: f })))

/** As mesmas cores de Tarefas por responsável. */
const COR: Record<Parte, string> = {
  vencidas: 'error',
  pendentes: 'var(--ui-text-muted)',
  emAndamento: 'info',
  bloqueadas: 'warning',
  concluidas: 'success',
}
const PARTES: Parte[] = ['vencidas', 'pendentes', 'emAndamento', 'bloqueadas', 'concluidas']

const total = (l: LinhaDeItem) => PARTES.reduce((s, p) => s + l[p], 0)

const semItem = computed(() => props.linhas.find(l => l.item === null))
const valorDe = (l: LinhaDeItem) => filtro.value === 'todos' ? total(l) : l[filtro.value]

const barras = computed<BarraDoGrafico[]>(() => {
  const f = filtro.value
  const valor = (l: LinhaDeItem) => f === 'todos' ? total(l) : l[f]
  return [...props.linhas]
    .filter(l => l.item !== null && valor(l) > 0)
    .sort((a, b) => (f === 'todos' ? b.vencidas - a.vencidas : 0) || valor(b) - valor(a) || a.nome.localeCompare(b.nome))
    .slice(0, TOP)
    .map(l => ({
      chave: l.chave,
      rotulo: l.nome,
      apoio: l.categoria,
      icone: l.item === null ? 'i-lucide-file-x' : 'i-lucide-file-text',
      valor: valor(l),
      texto: numero(valor(l), props.t),
      ...(f === 'todos'
        ? { partes: PARTES.map((p): ParteDaBarra => ({ valor: l[p], cor: COR[p], rotulo: nome.value[p], texto: numero(l[p], props.t) })) }
        : { cor: COR[f] }),
    }))
})

const legenda = computed(() => filtro.value === 'todos'
  ? PARTES.filter(p => props.linhas.some(l => l.item !== null && l[p] > 0)).map(p => ({ rotulo: nome.value[p], cor: COR[p] }))
  : [])
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <div class="px-4 pb-2">
      <UTabs
        v-model="filtro"
        :items="filtros"
        :content="false"
        size="xs"
        color="neutral"
        class="w-fit max-w-full"
        :ui="{ list: 'overflow-x-auto' }"
        :aria-label="t.resp.filtro"
      />
    </div>
    <BarrasHorizontais
      :key="filtro"
      :t="t"
      :barras="barras"
      :legenda="legenda"
      :vazio="t.itens.vazio"
      :lote="TOP"
      largura-do-rotulo="18rem"
      :rotulo-do-valor="filtro === 'todos' ? t.total : nome[filtro]"
      @abrir="emit('abrir', $event, filtro)"
    />
    <div v-if="semItem && valorDe(semItem) > 0" class="flex items-center gap-2 border-t border-default px-4 py-1.5">
      <UIcon name="i-lucide-file-x" class="size-3.5 shrink-0 text-muted" />
      <UButton
        :label="t.itens.semItemN(valorDe(semItem))"
        color="neutral"
        variant="outline"
        size="xs"
        trailing-icon="i-lucide-arrow-right"
        @click="emit('abrir', semItem.chave, filtro)"
      />
    </div>
  </div>
</template>
