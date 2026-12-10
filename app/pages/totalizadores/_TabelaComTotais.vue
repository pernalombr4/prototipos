<script setup lang="ts">
/**
 * A tabela da lista, de itens ou de tarefas, com a linha de totais.
 *
 * CÓPIA: a aparência do `EnTable` do SDK (as mesmas classes do `UTable` que ele monta), a coluna de seleção,
 * a coluna Ações com ⋮ e a paginação de baixo ("Mostrando 1 a 10 de N resultados").
 * O `EnTable` não tem rodapé; aqui se usa o `UTable` com as classes dele e o rodapé de colunas do Nuxt UI.
 *
 * PROPOSTA: a linha de totais.
 *  - a 1ª coluna de dado mostra quantas linhas passam no filtro e na pesquisa, em todas as páginas;
 *  - cada outra coluna tem 1 cálculo, escolhido na própria célula ("Calcular"), pelo tipo do campo;
 *  - quem só usa a visualização vê os cálculos salvos e não vê "Calcular";
 *  - o número cobre todas as páginas, não só a página aberta.
 */
import type { DropdownMenuItem, TableColumn } from '@nuxt/ui'
import type { Campo, Operacao } from './mocks'
import type { Textos } from './textos'
import { OPERACOES_DE_CONTAGEM, OPERACOES_DE_NUMERO, calcular, formatar, operacoesDo } from './totais'

type Linha = Record<string, unknown> & { id: number }

const props = defineProps<{
  t: Textos
  idioma: string
  campos: Campo[]
  linhas: Linha[]
  modelo: 'itens' | 'tarefas'
  podeEditar: boolean
  rotuloDe: (campo: Campo) => string
}>()
const totais = defineModel<Record<string, Operacao>>('totais', { required: true })
const emit = defineEmits<{ mudou: [campo: Campo, operacao: Operacao | null] }>()

const POR_PAGINA = 10
const pagina = ref(1)
watch(() => props.linhas.length, () => { pagina.value = 1 })
const daPagina = computed(() => props.linhas.slice((pagina.value - 1) * POR_PAGINA, pagina.value * POR_PAGINA))

const selecionadas = ref<number[]>([])

const primeiro = computed(() => props.campos[0]!)
const colunas = computed<TableColumn<Linha>[]>(() => [
  { id: 'select', header: '', footer: '', meta: { class: { th: 'w-10', td: 'w-10' } } },
  { id: 'acoes', header: '', footer: '', meta: { class: { th: 'w-12', td: 'w-12' } } },
  ...props.campos.map(c => ({
    id: c.path,
    accessorKey: c.path,
    header: props.rotuloDe(c),
    footer: '',
    meta: { class: c.tipo === 'numero' ? { th: 'text-right', td: 'text-right' } : {} },
  })),
])

/* Ao mudar o filtro, a pesquisa ou o cálculo, o rodapé mostra que está recalculando: no produto é 1 chamada. */
const calculando = ref(false)
let espera: ReturnType<typeof setTimeout> | undefined
watch(() => [props.linhas.length, props.linhas.map(l => l.id).join()], () => {
  calculando.value = true
  clearTimeout(espera)
  espera = setTimeout(() => { calculando.value = false }, 350)
})

const resultado = (c: Campo) => {
  const op = totais.value[c.path]
  if (!op) return null
  const r = calcular(props.linhas, c, op)
  return { op, r, texto: formatar(r, c, op, props.idioma) }
}
const dica = (c: Campo) => {
  const x = resultado(c)
  if (!x) return ''
  return OPERACOES_DE_CONTAGEM.includes(x.op) ? props.t.totais.baseContagem(x.r.base) : props.t.totais.base(props.t.totais.operacoes[x.op], x.r.base)
}

function escolher(c: Campo, op: Operacao | null) {
  const novo = { ...totais.value }
  if (op) novo[c.path] = op
  else delete novo[c.path]
  totais.value = novo
  emit('mudou', c, op)
}

const menuDe = (c: Campo): DropdownMenuItem[][] => {
  const atual = totais.value[c.path]
  const item = (op: Operacao): DropdownMenuItem => ({
    label: props.t.totais.operacoes[op],
    type: 'checkbox',
    checked: atual === op,
    onSelect: () => escolher(c, op),
  })
  const ops = operacoesDo(c)
  const grupos: DropdownMenuItem[][] = []
  if (atual) grupos.push([{ label: props.t.totais.nenhum, icon: 'i-lucide-circle-off', onSelect: () => escolher(c, null) }])
  const numero = ops.filter(o => OPERACOES_DE_NUMERO.includes(o))
  if (numero.length) grupos.push([{ type: 'label', label: props.t.totais.grupoNumero }, ...numero.map(item)])
  grupos.push([{ type: 'label', label: props.t.totais.grupoContagem }, ...ops.filter(o => OPERACOES_DE_CONTAGEM.includes(o)).map(item)])
  return grupos
}

const calculaveis = computed(() => props.campos.slice(1))
</script>

<template>
  <div class="en-table w-full">
    <UTable
      :data="daPagina"
      :columns="colunas"
      :ui="{
        base: 'w-full table-fixed border-separate border-spacing-0',
        thead: 'bg-elevated/50',
        th: 'relative py-2 px-3 border-y border-default first:border-l first:rounded-l-lg last:border-r last:rounded-r-lg text-sm font-medium text-muted',
        td: 'py-2 px-3 border-b border-default text-sm text-default whitespace-normal',
        tr: 'cursor-pointer',
        tfoot: 'sticky bottom-0 z-1 bg-elevated/80 backdrop-blur-sm',
        separator: 'h-0',
      }"
    >
      <template #select-cell="{ row }">
        <UCheckbox
          :model-value="selecionadas.includes(row.original.id)"
          :aria-label="String(row.original[primeiro.path])"
          @update:model-value="(v: boolean | 'indeterminate') => selecionadas = v ? [...selecionadas, row.original.id] : selecionadas.filter(id => id !== row.original.id)"
        />
      </template>
      <template #acoes-cell>
        <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="modelo === 'itens' ? t.itens.acoes : t.tarefas.acoes" />
      </template>
      <template v-for="c in campos" :key="c.path" #[`${c.path}-cell`]="{ row }">
        <slot :name="`cell-${c.path}`" :row="row.original" />
      </template>

      <!-- PROPOSTA: a linha de totais -->
      <template #[`${primeiro.path}-footer`]>
        <UTooltip :text="t.totais.sobreOFiltro(t.totais.linhas(linhas.length, modelo))" :content="{ side: 'top' }">
          <span class="inline-flex items-center gap-1.5 text-xs font-medium text-toned" tabindex="0">
            <UIcon name="i-lucide-sigma" class="size-3.5 text-muted" aria-hidden="true" />
            <span class="tabular-nums">{{ t.totais.linhas(linhas.length, modelo) }}</span>
          </span>
        </UTooltip>
      </template>
      <template v-for="c in calculaveis" :key="`f-${c.path}`" #[`${c.path}-footer`]>
        <div class="flex min-h-7 items-center" :class="c.tipo === 'numero' ? 'justify-end' : 'justify-start'">
          <USkeleton v-if="calculando && resultado(c)" class="h-4 w-20" />
          <template v-else-if="resultado(c)">
            <UDropdownMenu v-if="podeEditar" :items="menuDe(c)" :content="{ align: c.tipo === 'numero' ? 'end' : 'start', side: 'top' }" :ui="{ content: 'w-48' }">
              <UTooltip :text="dica(c)" :content="{ side: 'top' }">
                <button
                  type="button"
                  class="-mx-1.5 flex items-baseline gap-1.5 rounded-md px-1.5 py-0.5 transition-colors hover:bg-accented/60 focus-visible:outline-2 focus-visible:outline-primary"
                  :aria-label="t.totais.lido(rotuloDe(c), t.totais.operacoes[resultado(c)!.op], resultado(c)!.texto)"
                >
                  <span class="text-[11px] font-normal text-muted">{{ t.totais.operacoes[resultado(c)!.op] }}</span>
                  <span class="text-sm font-semibold tabular-nums text-highlighted [animation:entrada_.25s_ease-out_both]">{{ resultado(c)!.texto }}</span>
                </button>
              </UTooltip>
            </UDropdownMenu>
            <UTooltip v-else :text="dica(c)" :content="{ side: 'top' }">
              <span class="flex items-baseline gap-1.5" tabindex="0" :aria-label="t.totais.lido(rotuloDe(c), t.totais.operacoes[resultado(c)!.op], resultado(c)!.texto)">
                <span class="text-[11px] font-normal text-muted">{{ t.totais.operacoes[resultado(c)!.op] }}</span>
                <span class="text-sm font-semibold tabular-nums text-highlighted">{{ resultado(c)!.texto }}</span>
              </span>
            </UTooltip>
          </template>
          <UDropdownMenu v-else-if="podeEditar" :items="menuDe(c)" :content="{ align: c.tipo === 'numero' ? 'end' : 'start', side: 'top' }" :ui="{ content: 'w-48' }">
            <UButton
              :label="t.totais.calcular"
              trailing-icon="i-lucide-chevron-down"
              color="neutral"
              variant="ghost"
              size="xs"
              class="text-dimmed hover:text-highlighted"
              :aria-label="t.totais.calcularColuna(rotuloDe(c))"
            />
          </UDropdownMenu>
        </div>
      </template>
    </UTable>

    <div class="mt-4 flex items-center justify-between gap-3 border-t border-default pt-4">
      <span class="text-sm text-muted">{{ t.paginacao.mostrando(linhas.length ? (pagina - 1) * 10 + 1 : 0, Math.min(pagina * 10, linhas.length), linhas.length) }}</span>
      <UPagination v-model:page="pagina" :total="linhas.length" :items-per-page="10" size="sm" />
    </div>
  </div>
</template>
