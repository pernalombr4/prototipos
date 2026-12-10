<script setup lang="ts">
/**
 * PROPOSTA (épico 1). O pé da raia do kanban de tarefas, com os cálculos da coluna.
 *
 * Igual ao protótipo totalizadores (rodadas 4 e 5): cada coluna tem os seus cálculos sobre Pontos, até 3. Quem
 * configura as Tarefas Rápidas clica num cálculo para trocar a operação, adicionar outro ou remover; sem cálculo, o
 * pé mostra "Adicionar cálculo". A mudança vale para a coluna; com "Aplicar a todas as colunas", para o quadro.
 * Quem só usa vê os cálculos e não vê pé na coluna sem cálculo. O número cobre todas as tarefas da raia que passam
 * no filtro e na pesquisa: no produto, a análise de tarefas devolve o valor.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { TarefaRapida } from './mocksPontos'
import type { CalculoDoQuadro, CalculosPorColuna, Campo, Operacao } from '../totalizadores/mocks'
import { calcular, formatar } from '../totalizadores/totais'
import { textos as textosTotais } from '../totalizadores/textos'

const props = defineProps<{
  calculos: CalculosPorColuna
  coluna: string
  colunas: { valor: string, rotulo: string }[]
  tarefas: TarefaRapida[]
  idioma: string
  rotuloDosPontos: string
  podeEditar: boolean
}>()
const emit = defineEmits<{ salvar: [calculos: CalculosPorColuna, aviso: string] }>()
const tt = useTextos(textosTotais)

const LIMITE = 3
const OPERACOES: Operacao[] = ['soma', 'media', 'minimo', 'maximo']
const PONTOS: Campo = { path: 'points', label: 'pontos', tipo: 'numero', formato: 'decimal', casas: 0 }

const rotuloDa = (valor: string) => props.colunas.find(c => c.valor === valor)?.rotulo ?? valor
const raia = computed(() => rotuloDa(props.coluna))
const daColuna = (c: string) => props.calculos[c] ?? []
const meus = computed(() => daColuna(props.coluna))
const unicos = (lista: CalculoDoQuadro[]) => lista.filter((k, i) => lista.findIndex(x => x.operacao === k.operacao) === i)

const emTodas = ref(false)
const itemEmTodas = (): DropdownMenuItem => ({
  label: tt.value.totais.aplicarEmTodas,
  type: 'checkbox',
  slot: 'todas' as const,
  ui: { itemTrailingIcon: 'hidden' },
  checked: emTodas.value,
  onUpdateChecked: (v: boolean) => { emTodas.value = v },
  onSelect: (e: Event) => e.preventDefault(),
})
const cabecalho = (): DropdownMenuItem[] => [{ type: 'label', label: tt.value.totais.daColuna(raia.value) }, itemEmTodas()]

function aplicar(mudar: (lista: CalculoDoQuadro[]) => CalculoDoQuadro[], removeu = false) {
  const t = tt.value.totais
  const novo = { ...props.calculos }
  for (const c of emTodas.value ? props.colunas.map(x => x.valor) : [props.coluna]) novo[c] = unicos(mudar(daColuna(c))).slice(0, LIMITE)
  const aviso = emTodas.value
    ? (removeu ? t.removidoDeTodas : t.salvoEmTodas)
    : (removeu ? t.removidoDaColuna(raia.value) : t.salvoNaColuna(raia.value))
  emit('salvar', novo, aviso)
}

const operacoesParaAdicionar = (): DropdownMenuItem[] => OPERACOES.map(op => ({
  label: tt.value.totais.operacoes[op],
  onSelect: () => aplicar(lista => [...lista, { campo: 'points', operacao: op }]),
}))

const menuDoCalculo = (k: CalculoDoQuadro): DropdownMenuItem[][] => {
  const trocar = (op: Operacao) => aplicar(lista => lista.some(x => x.operacao === k.operacao)
    ? lista.map(x => x.operacao === k.operacao ? { campo: 'points', operacao: op } : x)
    : [...lista, { campo: 'points', operacao: op }])
  return [
    cabecalho(),
    [{ type: 'label', label: tt.value.totais.grupoNumero }, ...OPERACOES.map(op => ({ label: tt.value.totais.operacoes[op], type: 'checkbox' as const, checked: k.operacao === op, onSelect: () => trocar(op) }))],
    ...(meus.value.length < LIMITE ? [[{ label: tt.value.totais.adicionar, icon: 'i-lucide-plus', children: operacoesParaAdicionar() }]] : []),
    [{ label: tt.value.totais.remover, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => aplicar(lista => lista.filter(x => x.operacao !== k.operacao), true) }],
  ]
}
const menuDeAdicionar = (): DropdownMenuItem[][] => [cabecalho(), operacoesParaAdicionar()]

const linhas = computed(() => meus.value.map((k) => {
  const r = calcular(props.tarefas as unknown as Record<string, unknown>[], PONTOS, k.operacao)
  const rotulo = tt.value.totais.rotulo(tt.value.totais.operacoes[k.operacao], props.rotuloDosPontos)
  return { k, rotulo, texto: formatar(r, PONTOS, k.operacao, props.idioma), dica: tt.value.totais.base(tt.value.totais.operacoes[k.operacao], r.base) }
}))
</script>

<template>
  <footer v-if="meus.length || podeEditar" class="mx-3 space-y-1.5 py-2.5" :class="meus.length ? 'border-t border-accented' : 'pt-0'">
    <div v-for="p in linhas" :key="p.k.operacao">
      <UDropdownMenu v-if="podeEditar" :items="menuDoCalculo(p.k)" :content="{ align: 'start', side: 'top' }" :ui="{ content: 'w-60' }" @update:open="(v: boolean) => { if (v) emTodas = false }">
        <template #todas-trailing><USwitch :model-value="emTodas" size="xs" tabindex="-1" aria-hidden="true" class="pointer-events-none" /></template>
        <UTooltip :text="p.dica" :content="{ side: 'right' }">
          <button
            type="button"
            class="-mx-1.5 flex w-[calc(100%+0.75rem)] items-baseline gap-2 rounded-md px-1.5 py-0.5 text-left transition-colors hover:bg-elevated focus-visible:outline-2 focus-visible:outline-primary data-[state=open]:bg-elevated"
            :aria-label="tt.totais.editarCalculo(tt.totais.lido(raia, p.rotulo, p.texto))"
          >
            <span class="min-w-0 flex-1 truncate text-xs text-muted" :title="p.rotulo">{{ p.rotulo }}</span>
            <span class="text-sm font-medium tabular-nums text-highlighted [animation:entrada_.25s_ease-out_both]">{{ p.texto }}</span>
          </button>
        </UTooltip>
      </UDropdownMenu>
      <div v-else class="flex items-baseline gap-2">
        <UTooltip :text="p.rotulo" :content="{ side: 'top' }">
          <span class="min-w-0 flex-1 truncate text-xs text-muted">{{ p.rotulo }}</span>
        </UTooltip>
        <UTooltip :text="p.dica" :content="{ side: 'top' }">
          <span
            class="text-sm font-medium tabular-nums text-highlighted [animation:entrada_.25s_ease-out_both]"
            tabindex="0"
            role="status"
            :aria-label="tt.totais.lido(raia, p.rotulo, p.texto)"
          >{{ p.texto }}</span>
        </UTooltip>
      </div>
    </div>
    <UDropdownMenu v-if="podeEditar && !meus.length" :items="menuDeAdicionar()" :content="{ align: 'start', side: 'top' }" :ui="{ content: 'w-60' }" @update:open="(v: boolean) => { if (v) emTodas = false }">
      <template #todas-trailing><USwitch :model-value="emTodas" size="xs" tabindex="-1" aria-hidden="true" class="pointer-events-none" /></template>
      <button
        type="button"
        class="flex items-center gap-1 rounded-sm text-xs text-muted transition-colors hover:text-highlighted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary data-[state=open]:text-highlighted motion-reduce:transition-none"
        :aria-label="tt.totais.adicionarNaColuna(raia)"
      >
        <UIcon name="i-lucide-plus" class="size-3.5" aria-hidden="true" />{{ tt.totais.adicionar }}
      </button>
    </UDropdownMenu>
  </footer>
</template>
