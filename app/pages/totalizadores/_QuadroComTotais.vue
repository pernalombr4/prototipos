<script setup lang="ts">
/**
 * O quadro kanban, de itens ou de tarefas, com os totais no pé de cada coluna.
 *
 * CÓPIA: a coluna do kanban novo (ícone, contagem e nome no topo, ponto de cor, fundo em degradê, cartões
 * que sobem no hover), copiada do develop em 05/12/2026 pelo protótipo regras-de-tarefas. O `EnKanbanBoard`
 * do SDK não tem espaço no pé da coluna; aqui a coluna é montada à mão, com a mesma aparência.
 *
 * PROPOSTA: o pé de cada coluna com até 3 cálculos, próprios da coluna. Quem edita a visualização configura no
 * próprio pé: clicar num cálculo troca a operação, o campo, adiciona outro ou remove; sem cálculo, o pé mostra
 * "Adicionar cálculo". A mudança vale para a coluna; com "Aplicar a todas as colunas" marcado, vale para o quadro.
 * Com os cálculos desligados (engrenagem › Mostrar cálculos), o pé some. A contagem do topo e os cálculos cobrem todos os cartões da coluna que passam no
 * filtro e na pesquisa, e não só os carregados.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { CalculoDoQuadro, CalculosPorColuna, Campo, Operacao } from './mocks'
import type { Textos } from './textos'
import { OPERACOES_DE_CONTAGEM, OPERACOES_DE_NUMERO, calcular, formatar, operacoesDo } from './totais'

type Linha = Record<string, unknown> & { id: number }
export interface ColunaDoQuadro { valor: string, rotulo: string, icone: string, ponto: string, fundo: string }

const props = defineProps<{
  t: Textos
  idioma: string
  colunas: ColunaDoQuadro[]
  grupo: string
  linhas: Linha[]
  campos: Campo[]
  calculos: CalculosPorColuna
  vazio: string
  rotuloDe: (campo: Campo) => string
  podeEditar: boolean
  mostrar: boolean
}>()
const emit = defineEmits<{ salvar: [calculos: CalculosPorColuna, aviso: string] }>()

const LIMITE = 3
const campoDe = (path: string) => props.campos.find(c => c.path === path)!
const iconeDo = (c: Campo) => c.tipo === 'numero' ? 'i-lucide-hash' : 'i-lucide-type'

function gruposDeOperacao(campo: Campo, atual: Operacao | null, escolher: (op: Operacao) => void): DropdownMenuItem[][] {
  const item = (op: Operacao): DropdownMenuItem => ({ label: props.t.totais.operacoes[op], type: 'checkbox', checked: atual === op, onSelect: () => escolher(op) })
  const ops = operacoesDo(campo)
  const grupos: DropdownMenuItem[][] = []
  const numero = ops.filter(o => OPERACOES_DE_NUMERO.includes(o))
  if (numero.length) grupos.push([{ type: 'label', label: props.t.totais.grupoNumero }, ...numero.map(item)])
  grupos.push([{ type: 'label', label: props.t.totais.grupoContagem }, ...ops.filter(o => OPERACOES_DE_CONTAGEM.includes(o)).map(item)])
  return grupos
}

const doQuadro = (coluna: string) => props.calculos[coluna] ?? []
const mesmo = (a: CalculoDoQuadro, b: CalculoDoQuadro) => a.campo === b.campo && a.operacao === b.operacao
const unicos = (lista: CalculoDoQuadro[]) => lista.filter((k, i) => lista.findIndex(x => mesmo(x, k)) === i)
const rotuloDa = (valor: string) => props.colunas.find(c => c.valor === valor)?.rotulo ?? valor

const emTodas = ref(false)
const itemEmTodas = (): DropdownMenuItem => ({
  label: props.t.totais.aplicarEmTodas,
  type: 'checkbox',
  slot: 'todas' as const,
  ui: { itemTrailingIcon: 'hidden' },
  checked: emTodas.value,
  onUpdateChecked: (v: boolean) => { emTodas.value = v },
  onSelect: (e: Event) => e.preventDefault(),
})

function aplicar(coluna: string, mudar: (lista: CalculoDoQuadro[]) => CalculoDoQuadro[], removeu = false) {
  const tt = props.t.totais
  const novo = { ...props.calculos }
  for (const c of emTodas.value ? props.colunas.map(x => x.valor) : [coluna]) novo[c] = unicos(mudar(doQuadro(c))).slice(0, LIMITE)
  const aviso = emTodas.value
    ? (removeu ? tt.removidoDeTodas : tt.salvoEmTodas)
    : (removeu ? tt.removidoDaColuna(rotuloDa(coluna)) : tt.salvoNaColuna(rotuloDa(coluna)))
  emit('salvar', novo, aviso)
}

const camposParaAdicionar = (coluna: string): DropdownMenuItem[] => props.campos.map(c => ({
  label: props.rotuloDe(c),
  icon: iconeDo(c),
  children: gruposDeOperacao(c, null, op => aplicar(coluna, lista => [...lista, { campo: c.path, operacao: op }])),
}))
const cabecalho = (coluna: string): DropdownMenuItem[] => [{ type: 'label', label: props.t.totais.daColuna(rotuloDa(coluna)) }, itemEmTodas()]

const menuDoCalculo = (coluna: string, i: number): DropdownMenuItem[][] => {
  const k = doQuadro(coluna)[i]!
  const campo = campoDe(k.campo)
  const trocar = (novo: CalculoDoQuadro) => aplicar(coluna, lista => lista.some(x => mesmo(x, k)) ? lista.map(x => mesmo(x, k) ? novo : x) : [...lista, novo])
  return [
    cabecalho(coluna),
    ...gruposDeOperacao(campo, k.operacao, op => trocar({ campo: k.campo, operacao: op })),
    [{
      label: props.t.totais.campo,
      icon: 'i-lucide-columns-3',
      children: props.campos.map(c => ({
        label: props.rotuloDe(c),
        icon: iconeDo(c),
        type: 'checkbox' as const,
        checked: c.path === k.campo,
        onSelect: () => trocar({ campo: c.path, operacao: operacoesDo(c).includes(k.operacao) ? k.operacao : operacoesDo(c)[0]! }),
      })),
    }],
    ...(doQuadro(coluna).length < LIMITE ? [[{ label: props.t.totais.adicionar, icon: 'i-lucide-plus', children: camposParaAdicionar(coluna) }]] : []),
    [{ label: props.t.totais.remover, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => aplicar(coluna, lista => lista.filter(x => !mesmo(x, k)), true) }],
  ]
}
const menuDeAdicionar = (coluna: string): DropdownMenuItem[][] => [cabecalho(coluna), camposParaAdicionar(coluna)]

const porColuna = computed(() => Object.fromEntries(props.colunas.map(c => [c.valor, props.linhas.filter(l => l[props.grupo] === c.valor)])) as Record<string, Linha[]>)

const linhasDoPe = (coluna: string) => doQuadro(coluna).map((k) => {
  const campo = props.campos.find(c => c.path === k.campo)!
  const r = calcular(porColuna.value[coluna] ?? [], campo, k.operacao)
  const rotulo = props.t.totais.rotulo(props.t.totais.operacoes[k.operacao], props.rotuloDe(campo))
  const dica = OPERACOES_DE_CONTAGEM.includes(k.operacao) ? props.t.totais.baseContagem(r.base) : props.t.totais.base(props.t.totais.operacoes[k.operacao], r.base)
  return { chave: `${k.campo}-${k.operacao}`, rotulo, texto: formatar(r, campo, k.operacao, props.idioma), dica }
})

const calculando = ref(false)
let espera: ReturnType<typeof setTimeout> | undefined
watch(() => props.linhas.map(l => `${l.id}:${l[props.grupo]}`).join(), () => {
  calculando.value = true
  clearTimeout(espera)
  espera = setTimeout(() => { calculando.value = false }, 350)
})
</script>

<template>
  <div class="flex min-h-0 flex-1 gap-4 overflow-x-auto pb-1">
    <section
      v-for="coluna in colunas"
      :key="coluna.valor"
      class="group/coluna flex max-h-[calc(100dvh-17rem)] w-64 shrink-0 flex-col rounded-xl border border-default bg-gradient-to-br to-transparent shadow-xs"
      :class="coluna.fundo"
      :aria-label="coluna.rotulo"
    >
      <header class="flex items-center gap-2 px-3 py-2.5">
        <UIcon :name="coluna.icone" class="size-4 text-toned" aria-hidden="true" />
        <span class="truncate text-sm text-highlighted"><span class="tabular-nums">{{ porColuna[coluna.valor]?.length ?? 0 }}</span> {{ coluna.rotulo }}</span>
        <span class="ml-auto size-2 shrink-0 rounded-full ring-2 ring-default/60" :class="coluna.ponto" aria-hidden="true" />
      </header>

      <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
        <p v-if="!porColuna[coluna.valor]?.length" class="my-auto py-10 text-center text-sm text-dimmed">{{ vazio }}</p>
        <article
          v-for="(linha, i) in porColuna[coluna.valor]"
          :key="linha.id"
          class="group relative rounded-lg border border-default bg-default p-3 shadow-xs transition duration-150 hover:-translate-y-0.5 hover:border-accented hover:shadow-md [animation:entrada_.3s_ease-out_both]"
          :style="{ animationDelay: `${i * 30}ms` }"
        >
          <slot name="cartao" :linha="linha" />
        </article>
      </div>

      <!-- PROPOSTA: o pé da coluna -->
      <footer v-if="mostrar && (doQuadro(coluna.valor).length || podeEditar)" class="mx-3 space-y-1.5 py-2.5" :class="doQuadro(coluna.valor).length ? 'border-t border-accented' : 'pt-0'">
        <div v-for="(p, i) in linhasDoPe(coluna.valor)" :key="p.chave">
          <UDropdownMenu v-if="podeEditar" :items="menuDoCalculo(coluna.valor, i)" @update:open="(v: boolean) => { if (v) emTodas = false }" :content="{ align: 'start', side: 'top' }" :ui="{ content: 'w-60' }">
            <template #todas-trailing><USwitch :model-value="emTodas" size="xs" tabindex="-1" aria-hidden="true" class="pointer-events-none" /></template>
            <UTooltip :text="p.dica" :content="{ side: 'right' }">
              <button
                type="button"
                class="-mx-1.5 flex w-[calc(100%+0.75rem)] items-baseline gap-2 rounded-md px-1.5 py-0.5 text-left transition-colors hover:bg-elevated focus-visible:outline-2 focus-visible:outline-primary data-[state=open]:bg-elevated"
                :aria-label="t.totais.editarCalculo(t.totais.lido(coluna.rotulo, p.rotulo, p.texto))"
              >
                <span class="min-w-0 flex-1 truncate text-xs text-muted" :title="p.rotulo">{{ p.rotulo }}</span>
                <USkeleton v-if="calculando" class="h-4 w-16" />
                <span v-else class="text-sm font-medium tabular-nums text-highlighted [animation:entrada_.25s_ease-out_both]">{{ p.texto }}</span>
              </button>
            </UTooltip>
          </UDropdownMenu>
          <div v-else class="flex items-baseline gap-2">
            <UTooltip :text="p.rotulo" :content="{ side: 'top' }">
              <span class="min-w-0 flex-1 truncate text-xs text-muted">{{ p.rotulo }}</span>
            </UTooltip>
            <USkeleton v-if="calculando" class="h-4 w-16" />
            <UTooltip v-else :text="p.dica" :content="{ side: 'top' }">
              <span
                class="text-sm font-medium tabular-nums text-highlighted [animation:entrada_.25s_ease-out_both]"
                tabindex="0"
                role="status"
                :aria-label="t.totais.lido(coluna.rotulo, p.rotulo, p.texto)"
              >{{ p.texto }}</span>
            </UTooltip>
          </div>
        </div>
        <UDropdownMenu v-if="podeEditar && !doQuadro(coluna.valor).length" :items="menuDeAdicionar(coluna.valor)" @update:open="(v: boolean) => { if (v) emTodas = false }" :content="{ align: 'start', side: 'top' }" :ui="{ content: 'w-60' }">
          <template #todas-trailing><USwitch :model-value="emTodas" size="xs" tabindex="-1" aria-hidden="true" class="pointer-events-none" /></template>
          <button
            type="button"
            class="flex items-center gap-1 rounded-sm text-xs text-muted transition-colors hover:text-highlighted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary data-[state=open]:text-highlighted motion-reduce:transition-none"
            :aria-label="t.totais.adicionarNaColuna(coluna.rotulo)"
          >
            <UIcon name="i-lucide-plus" class="size-3.5" aria-hidden="true" />{{ t.totais.adicionar }}
          </button>
        </UDropdownMenu>
      </footer>
    </section>
  </div>
</template>
