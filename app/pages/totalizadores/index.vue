<script setup lang="ts">
/**
 * Totalizadores nas tabelas e nos kanbans de itens e de Tarefas Rápidas (pedido de um cliente).
 *
 * Uma porta, 2 telas que se navegam pelo menu lateral e pela barra de visualizações:
 *   1. Categorias › Contratos: a visualização Carteira (tabela) e Funil de contratos (kanban);
 *   2. Tarefas › Rápidas: Tarefas Rápidas (kanban) e Lista (tabela).
 *
 * O que muda: a linha de totais da tabela, o pé da coluna do kanban e "Mostrar cálculos" na engrenagem (Mais opções).
 * O que não muda: a casca, a barra de visualizações, a barra de ferramentas, os cartões e a paginação.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { CalculosPorColuna, Campo, Contrato, Fase, Operacao, Situacao, Tarefa, Visualizacao } from './mocks'
import type { ColunaDoQuadro } from './_QuadroComTotais.vue'
import { CAMPOS_DA_TAREFA, CAMPOS_DO_ITEM, CAMPOS_DO_QUADRO_DE_TAREFAS, CONTRATOS, FASES, HOJE, SITUACOES, TAREFAS, categoria, membro, visualizacoesIniciais, workspace } from './mocks'
import { textos } from './textos'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import TabelaComTotais from './_TabelaComTotais.vue'
import QuadroComTotais from './_QuadroComTotais.vue'

import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'

definePageMeta({
  titulo: 'Totalizadores',
  descricao: 'Soma, média, mínimo, máximo e contagem nas tabelas e nos kanbans de itens e de Tarefas Rápidas. Na tabela, 1 cálculo por coluna numa linha de totais; no kanban, até 3 cálculos no pé de cada coluna, próprios da coluna ou aplicados a todas. O total cobre todas as páginas do filtro e fica salvo na visualização.',
  status: 'em-revisao',
  atualizado: '2026-12-10',
  tela: 'Categoria Contratos (tabela e kanban) e Tarefas Rápidas (kanban e tabela)',
})

const t = useTextos(textos)
const idioma = useIdioma()
const toast = useToast()
useHead({ title: () => t.value.andaime.titulo })

/* ---------- estado ---------- */

type Secao = 'categorias' | 'tarefas'
const secao = ref<Secao>('categorias')
const visualizacoes = ref<Visualizacao[]>(visualizacoesIniciais())
const ativaDosItens = ref('carteira')
const ativaDasTarefas = ref('rapidas')
const podeEditar = ref(true)
const buscaDosItens = ref('')
const buscaDasTarefas = ref('')

const ativa = computed(() => visualizacoes.value.find(v => v.reference === (secao.value === 'categorias' ? ativaDosItens.value : ativaDasTarefas.value))!)
const nomeDa = (v: Visualizacao) => v.modelo === 'tarefas' ? t.value.tarefas.abas[v.name ?? ''] ?? '' : v.name ?? ''

function restaurar() {
  visualizacoes.value = visualizacoesIniciais()
  secao.value = 'categorias'
  ativaDosItens.value = 'carteira'
  ativaDasTarefas.value = 'rapidas'
  podeEditar.value = true
  buscaDosItens.value = ''
  buscaDasTarefas.value = ''
}

/* ---------- dado ---------- */

const contratos = computed(() => {
  const b = buscaDosItens.value.trim().toLowerCase()
  return CONTRATOS.filter(c => !b || c.cliente.toLowerCase().includes(b) || c.reference.toLowerCase().includes(b))
})
const tarefas = computed(() => {
  const b = buscaDasTarefas.value.trim().toLowerCase()
  return TAREFAS.filter(x => !b || x.name.toLowerCase().includes(b))
})

const rotuloDoItem = (c: Campo) => c.label
const rotuloDaTarefa = (c: Campo) => t.value.tarefas.campos[c.label] ?? c.label

const colunasDosContratos: ColunaDoQuadro[] = FASES.map((f: Fase, i) => ({
  valor: f,
  rotulo: f,
  icone: ['i-lucide-messages-square', 'i-lucide-pen-line', 'i-lucide-file-check', 'i-lucide-archive'][i]!,
  ponto: ['bg-info', 'bg-warning', 'bg-success', 'bg-inverted/40'][i]!,
  fundo: ['from-info/5', 'from-warning/10', 'from-success/10', 'from-elevated'][i]!,
}))
const colunasDasTarefas = computed<ColunaDoQuadro[]>(() => SITUACOES.map((s: Situacao, i) => ({
  valor: s,
  rotulo: t.value.tarefas.situacoes[s],
  icone: ['i-lucide-circle-ellipsis', 'i-lucide-circle-dashed', 'i-lucide-circle-pause', 'i-lucide-circle-check'][i]!,
  ponto: ['bg-info', 'bg-warning', 'bg-error', 'bg-success'][i]!,
  fundo: ['from-info/5', 'from-warning/10', 'from-error/10', 'from-success/10'][i]!,
})))

/* ---------- totais ---------- */

const totaisDaTabela = computed({
  get: () => ativa.value.config.totais.tabela,
  set: (v: Record<string, Operacao>) => { ativa.value.config.totais.tabela = v },
})
function aoMudarNaTabela(_c: Campo, op: Operacao | null) {
  toast.add({ title: op ? t.value.totais.salvo(nomeDa(ativa.value)) : t.value.totais.tirado(nomeDa(ativa.value)), icon: 'i-lucide-circle-check', color: 'success', duration: 2500 })
}
function alternarCalculos(mostrar: boolean) {
  ativa.value.config.totais.mostrar = mostrar
  toast.add({ title: mostrar ? t.value.totais.visiveis(nomeDa(ativa.value)) : t.value.totais.ocultos(nomeDa(ativa.value)), icon: 'i-lucide-circle-check', color: 'success', duration: 2500 })
}
const itemDosCalculos = computed<DropdownMenuItem>(() => ({
  label: t.value.totais.mostrarCalculos,
  icon: 'i-lucide-calculator',
  type: 'checkbox',
  checked: ativa.value.config.totais.mostrar,
  onUpdateChecked: (v: boolean) => alternarCalculos(v),
}))
/* CÓPIA: o menu "Mais opções" da engrenagem do produto (Lixeira, Ações em lote). PROPOSTA: o grupo "Mostrar cálculos". */
const maisOpcoesDosItens = computed<DropdownMenuItem[][]>(() => [
  [{ label: t.value.itens.lixeira, icon: 'i-lucide-trash-2' }, { label: t.value.itens.acoesEmLote, icon: 'i-lucide-upload' }],
  ...(podeEditar.value ? [[itemDosCalculos.value]] : []),
])
const engrenagemAberta = ref(false)
const engrenagemDasTarefasAberta = ref(false)

function salvarQuadro(calculos: CalculosPorColuna, aviso: string) {
  ativa.value.config.totais.quadro = calculos
  toast.add({ title: aviso, icon: 'i-lucide-circle-check', color: 'success', duration: 2500 })
}

/* ---------- formato ---------- */

const moeda = (v: number | null) => v === null ? '' : v.toLocaleString(idioma.value, { style: 'currency', currency: 'BRL' })
const percentual = (v: number | null) => v === null ? '' : v.toLocaleString(idioma.value, { style: 'percent', minimumFractionDigits: 1 })
const data = (v: string | null) => v ? new Date(`${v}T12:00:00`).toLocaleDateString(idioma.value) : ''
const corDaFase: Record<Fase, 'info' | 'warning' | 'success' | 'neutral'> = { 'Em negociação': 'info', 'Aguardando assinatura': 'warning', 'Assinado': 'success', 'Encerrado': 'neutral' }
const corDaSituacao = { pending: 'info', working: 'warning', blocked: 'error', completed: 'success' } as const
const corDaPrioridade = { low: 'info', normal: 'neutral', high: 'warning', urgent: 'error' } as const
const atrasada = (x: Tarefa) => x.status !== 'completed' && !!x.due_date && x.due_date < HOJE

const ferramentasDasTarefas = computed(() => [
  { icone: 'i-lucide-download', rotulo: t.value.tarefas.exportar },
  { icone: 'i-lucide-columns-3', rotulo: t.value.tarefas.colunas },
  { icone: 'i-lucide-archive', rotulo: t.value.tarefas.arquivadas },
  { icone: 'i-lucide-trash-2', rotulo: t.value.tarefas.lixeira },
])

const trilha = computed(() => secao.value === 'categorias'
  ? [workspace.name, t.value.casca.itens.categorias!, categoria.name]
  : [workspace.name, t.value.casca.itens.tarefas!, t.value.casca.rapidas])

/* ---------- andaime ---------- */

type EstadoDosCalculos = 'com' | 'sem' | 'desligados'
const estadoDosCalculos = computed<EstadoDosCalculos>(() => {
  const k = ativa.value.config.totais
  if (!k.mostrar) return 'desligados'
  return Object.keys(k.tabela).length || Object.values(k.quadro).some(l => l.length) ? 'com' : 'sem'
})
function definirCalculos(estado: EstadoDosCalculos) {
  const iniciais = visualizacoesIniciais()
  for (const v of visualizacoes.value) {
    if (estado === 'desligados') {
      v.config.totais.mostrar = false
      continue
    }
    const inicial = iniciais.find(i => i.reference === v.reference)!.config.totais
    v.config.totais = estado === 'com' ? inicial : { mostrar: true, tabela: {}, quadro: {} }
  }
}

const irPara = computed<DropdownMenuItem[][]>(() => {
  const a = t.value.andaime.telas
  const ir = (s: Secao, ref: string) => () => {
    secao.value = s
    if (s === 'categorias') ativaDosItens.value = ref
    else ativaDasTarefas.value = ref
  }
  return [[
    { label: a.itensTabela, icon: 'i-lucide-table', onSelect: ir('categorias', 'carteira') },
    { label: a.itensQuadro, icon: 'i-lucide-square-kanban', onSelect: ir('categorias', 'funil') },
  ], [
    { label: a.tarefasQuadro, icon: 'i-lucide-square-kanban', onSelect: ir('tarefas', 'rapidas') },
    { label: a.tarefasTabela, icon: 'i-lucide-table', onSelect: ir('tarefas', 'lista') },
  ]]
})

const visualizacoesDosItens = computed(() => visualizacoes.value.filter(v => v.modelo === 'itens'))
const visualizacoesDasTarefas = computed(() => visualizacoes.value.filter(v => v.modelo === 'tarefas'))
</script>

<template>
  <div>
    <CascaDoEnspace :t="t" :trilha="trilha" :secao="secao" @ir="(s: Secao) => (secao = s)">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <!-- ===================== Categorias › Contratos ===================== -->
        <section v-if="secao === 'categorias'" key="itens" class="flex h-[calc(100dvh-4rem)] min-h-0 flex-col bg-default pb-12">
          <!-- Barra de visualizações: CÓPIA da tela nova de itens (develop, 23/10/2026) -->
          <div class="flex items-center gap-1.5 border-b border-default px-3 py-1.5">
            <button
              v-for="v in visualizacoesDosItens"
              :key="v.reference"
              type="button"
              class="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition-colors"
              :class="ativaDosItens === v.reference ? 'bg-primary/10 font-medium text-primary' : 'text-toned hover:bg-elevated'"
              @click="ativaDosItens = v.reference"
            >
              <UIcon :name="v.model_type === 'kanban' ? 'i-lucide-square-kanban' : 'i-lucide-table'" class="size-4" />
              {{ v.name }}
            </button>
            <USeparator orientation="vertical" class="mx-1 h-6 shrink-0" />
            <UTooltip :text="t.itens.novaVisualizacao">
              <UButton :label="t.itens.visualizar" icon="i-lucide-plus" color="neutral" variant="ghost" size="sm" />
            </UTooltip>
          </div>

          <!-- Barra de ferramentas: CÓPIA; dentro da engrenagem, "Mostrar cálculos" é PROPOSTA -->
          <div class="flex flex-wrap items-center gap-2 border-b border-default px-4 py-2">
            <UInput v-model="buscaDosItens" :placeholder="t.itens.buscar" icon="i-lucide-search" size="sm" variant="none" class="w-56" :aria-label="t.itens.buscar" />
            <UButton :label="t.itens.criadoEm" icon="i-lucide-calendar" size="xs" color="neutral" variant="ghost" />
            <UButton :label="t.itens.todoPeriodo" icon="i-lucide-arrow-up-down" size="xs" color="neutral" variant="ghost" />
            <span class="ml-auto flex items-center gap-1">
              <UButton icon="i-lucide-file-down" size="xs" color="neutral" variant="ghost" :aria-label="t.itens.exportar" />
              <UButton icon="i-lucide-columns-2" size="xs" color="neutral" variant="ghost" :aria-label="t.itens.colunas" />
              <UButton icon="i-lucide-sliders-horizontal" size="xs" color="neutral" variant="ghost" :aria-label="t.itens.filtros" />
              <UDropdownMenu v-model:open="engrenagemAberta" :items="maisOpcoesDosItens" :content="{ align: 'end' }" :ui="{ content: 'w-56' }">
                <UTooltip :text="t.itens.configurar">
                  <UButton
                    icon="i-lucide-settings"
                    size="xs"
                    color="neutral"
                    :variant="engrenagemAberta ? 'soft' : 'ghost'"
                    :ui="{ leadingIcon: `transition-transform duration-200 ${engrenagemAberta ? 'rotate-90' : 'rotate-0'}` }"
                    :aria-label="t.itens.configurar"
                  />
                </UTooltip>
              </UDropdownMenu>
              <UButton :label="t.itens.novoRegistro" icon="i-lucide-plus" size="xs" color="primary" variant="outline" />
            </span>
          </div>

          <div class="min-h-0 flex-1 overflow-auto p-4">
            <Transition
              mode="out-in"
              enter-active-class="transition duration-200 ease-out"
              enter-from-class="opacity-0 translate-y-1"
              leave-active-class="transition duration-100 ease-in"
              leave-to-class="opacity-0"
            >
              <QuadroComTotais
                v-if="ativa.model_type === 'kanban'"
                :key="`k-${ativa.reference}`"
                :t="t"
                :idioma="idioma"
                :colunas="colunasDosContratos"
                grupo="status"
                :linhas="(contratos as unknown as (Record<string, unknown> & { id: number })[])"
                :campos="CAMPOS_DO_ITEM"
                :calculos="ativa.config.totais.quadro"
                :pode-editar="podeEditar"
                :mostrar="ativa.config.totais.mostrar"
                @salvar="salvarQuadro"
                :vazio="t.itens.nenhum"
                :rotulo-de="rotuloDoItem"
              >
                <template #cartao="{ linha }">
                  <p class="font-mono text-xs text-info">{{ (linha as unknown as Contrato).reference }}</p>
                  <h4 class="mt-0.5 truncate text-sm font-semibold text-highlighted">{{ (linha as unknown as Contrato).cliente }}</h4>
                  <p v-if="(linha as unknown as Contrato).valor !== null" class="mt-1 text-sm tabular-nums text-toned">{{ moeda((linha as unknown as Contrato).valor) }}</p>
                  <div class="mt-2 flex items-center justify-between">
                    <UAvatar v-if="membro((linha as unknown as Contrato).responsavel)" :text="membro((linha as unknown as Contrato).responsavel)!.iniciais" :alt="membro((linha as unknown as Contrato).responsavel)!.nome" size="2xs" />
                    <span v-else class="text-[11px] text-dimmed">{{ t.itens.semResponsavel }}</span>
                    <span v-if="(linha as unknown as Contrato).vencimento" class="flex items-center gap-1 text-[11px] text-toned">
                      <UIcon name="i-lucide-calendar" class="size-3" aria-hidden="true" />{{ data((linha as unknown as Contrato).vencimento) }}
                    </span>
                  </div>
                </template>
              </QuadroComTotais>

              <TabelaComTotais
                v-else
                :key="`t-${ativa.reference}`"
                v-model:totais="totaisDaTabela"
                :t="t"
                :idioma="idioma"
                :campos="CAMPOS_DO_ITEM"
                :linhas="(contratos as unknown as (Record<string, unknown> & { id: number })[])"
                modelo="itens"
                :pode-editar="podeEditar"
                :mostrar="ativa.config.totais.mostrar"
                @ocultar="alternarCalculos(false)"
                :rotulo-de="rotuloDoItem"
                @mudou="aoMudarNaTabela"
              >
                <template #cell-reference="{ row }"><span class="font-mono text-xs text-info">{{ row.reference }}</span></template>
                <template #cell-cliente="{ row }"><span class="block truncate text-sm text-highlighted">{{ row.cliente }}</span></template>
                <template #cell-status="{ row }"><UBadge :label="String(row.status)" :color="corDaFase[row.status as Fase]" variant="soft" size="sm" /></template>
                <template #cell-responsavel="{ row }">
                  <span v-if="membro(row.responsavel as number | null)" class="flex items-center gap-1.5 text-sm text-toned">
                    <UAvatar :text="membro(row.responsavel as number)!.iniciais" size="2xs" />{{ membro(row.responsavel as number)!.nome }}
                  </span>
                  <span v-else class="text-sm text-dimmed">{{ t.itens.semResponsavel }}</span>
                </template>
                <template #cell-valor="{ row }"><span class="text-sm tabular-nums text-toned">{{ moeda(row.valor as number | null) }}</span></template>
                <template #cell-parcelas="{ row }"><span class="text-sm tabular-nums text-toned">{{ row.parcelas ?? '' }}</span></template>
                <template #cell-desconto="{ row }"><span class="text-sm tabular-nums text-toned">{{ percentual(row.desconto as number | null) }}</span></template>
                <template #cell-vencimento="{ row }"><span class="text-sm tabular-nums text-toned">{{ data(row.vencimento as string | null) }}</span></template>
              </TabelaComTotais>
            </Transition>
          </div>
        </section>

        <!-- ===================== Tarefas › Rápidas ===================== -->
        <section v-else key="tarefas" class="flex h-[calc(100dvh-4rem)] min-h-0 flex-col gap-3 p-4 pb-16">
          <!-- Abas de visualização: CÓPIA (develop, 05/12/2026) -->
          <div class="flex items-center gap-1 border-b border-default" role="tablist">
            <button
              v-for="v in visualizacoesDasTarefas"
              :key="v.reference"
              type="button"
              role="tab"
              :aria-selected="ativaDasTarefas === v.reference"
              class="-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm transition-colors"
              :class="ativaDasTarefas === v.reference ? 'border-primary font-medium text-highlighted' : 'border-transparent text-muted hover:text-highlighted'"
              @click="ativaDasTarefas = v.reference"
            >
              <UIcon :name="v.model_type === 'kanban' ? 'i-lucide-kanban' : 'i-lucide-table'" class="size-4" />
              {{ nomeDa(v) }}
            </button>
            <UButton :label="t.tarefas.abas.visualizar" icon="i-lucide-plus" color="neutral" variant="ghost" size="sm" class="ml-1" />
          </div>

          <!-- Barra: CÓPIA; a engrenagem "Mais opções" com "Mostrar cálculos" é PROPOSTA, para quem configura as Tarefas Rápidas -->
          <div class="flex flex-wrap items-center gap-2">
            <UInput v-model="buscaDasTarefas" icon="i-lucide-search" :placeholder="t.tarefas.pesquisar" class="w-64" :aria-label="t.tarefas.pesquisar" />
            <USelect model-value="criado" :items="[{ label: t.tarefas.criadoEm, value: 'criado' }]" icon="i-lucide-calendar" class="w-36" :aria-label="t.tarefas.criadoEm" />
            <USelect model-value="todos" :items="[{ label: t.tarefas.todoPeriodo, value: 'todos' }]" class="w-40" :aria-label="t.tarefas.todoPeriodo" />
            <div class="ml-auto flex items-center gap-1">
              <UTooltip v-for="f in ferramentasDasTarefas" :key="f.icone" :text="f.rotulo">
                <UButton :icon="f.icone" color="neutral" variant="ghost" :aria-label="f.rotulo" />
              </UTooltip>
              <UDropdownMenu v-if="podeEditar" v-model:open="engrenagemDasTarefasAberta" :items="[[itemDosCalculos]]" :content="{ align: 'end' }" :ui="{ content: 'w-56' }">
                <UTooltip :text="t.itens.configurar">
                  <UButton
                    icon="i-lucide-settings"
                    color="neutral"
                    :variant="engrenagemDasTarefasAberta ? 'soft' : 'ghost'"
                    :ui="{ leadingIcon: `transition-transform duration-200 ${engrenagemDasTarefasAberta ? 'rotate-90' : 'rotate-0'}` }"
                    :aria-label="t.itens.configurar"
                  />
                </UTooltip>
              </UDropdownMenu>
              <UFieldGroup>
                <UButton :label="t.tarefas.novaTarefa" icon="i-lucide-plus" />
                <UButton icon="i-lucide-chevron-down" :aria-label="t.tarefas.maisAcoes" />
              </UFieldGroup>
            </div>
          </div>
          <div>
            <UButton :label="t.tarefas.filtrosPorCampo" icon="i-lucide-list-filter" color="neutral" variant="ghost" size="sm" trailing-icon="i-lucide-chevron-down" />
          </div>

          <Transition
            mode="out-in"
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 translate-y-1"
            leave-active-class="transition duration-100 ease-in"
            leave-to-class="opacity-0"
          >
            <div v-if="ativa.model_type === 'kanban'" :key="`k-${ativa.reference}`" class="flex min-h-0 flex-1 flex-col gap-3">
              <QuadroComTotais
                :t="t"
                :idioma="idioma"
                :colunas="colunasDasTarefas"
                grupo="status"
                :linhas="(tarefas as unknown as (Record<string, unknown> & { id: number })[])"
                :campos="CAMPOS_DO_QUADRO_DE_TAREFAS"
                :calculos="ativa.config.totais.quadro"
                :pode-editar="podeEditar"
                :mostrar="ativa.config.totais.mostrar"
                @salvar="salvarQuadro"
                :vazio="t.tarefas.nenhuma"
                :rotulo-de="rotuloDaTarefa"
              >
                <template #cartao="{ linha }">
                  <div class="flex items-start gap-1">
                    <h4 class="min-w-0 flex-1 truncate text-sm font-semibold text-highlighted">{{ (linha as unknown as Tarefa).name }}</h4>
                    <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" class="-mr-1 -mt-1" :aria-label="t.tarefas.acoes" />
                  </div>
                  <UAvatar v-if="membro((linha as unknown as Tarefa).assigned_to)" :text="membro((linha as unknown as Tarefa).assigned_to)!.iniciais" :alt="membro((linha as unknown as Tarefa).assigned_to)!.nome" size="2xs" class="mt-2" />
                  <div class="mt-2 flex flex-wrap items-center gap-1.5">
                    <UBadge :label="t.tarefas.prioridades[(linha as unknown as Tarefa).priority]" :color="corDaPrioridade[(linha as unknown as Tarefa).priority]" variant="soft" size="sm" icon="i-lucide-gauge" />
                    <UBadge v-if="(linha as unknown as Tarefa).points > 0" :label="String((linha as unknown as Tarefa).points)" color="neutral" variant="outline" size="sm" icon="i-lucide-star" />
                  </div>
                  <p v-if="(linha as unknown as Tarefa).due_date" class="mt-2 flex items-center gap-1 text-[11px]" :class="atrasada(linha as unknown as Tarefa) ? 'text-error' : 'text-toned'">
                    <UIcon name="i-lucide-clock" class="size-3" aria-hidden="true" />{{ data((linha as unknown as Tarefa).due_date) }}
                  </p>
                </template>
              </QuadroComTotais>
              <div class="flex items-center justify-between text-sm text-muted">
                <span>{{ t.paginacao.mostrando(tarefas.length ? 1 : 0, tarefas.length, tarefas.length) }}</span>
              </div>
            </div>

            <TabelaComTotais
              v-else
              :key="`t-${ativa.reference}`"
              v-model:totais="totaisDaTabela"
              :t="t"
              :idioma="idioma"
              :campos="CAMPOS_DA_TAREFA"
              :linhas="(tarefas as unknown as (Record<string, unknown> & { id: number })[])"
              modelo="tarefas"
              :pode-editar="podeEditar"
              :mostrar="ativa.config.totais.mostrar"
              @ocultar="alternarCalculos(false)"
              :rotulo-de="rotuloDaTarefa"
              @mudou="aoMudarNaTabela"
            >
              <template #cell-name="{ row }"><span class="block truncate font-medium text-highlighted">{{ row.name }}</span></template>
              <template #cell-status="{ row }"><UBadge :label="t.tarefas.situacoes[row.status as Situacao]" :color="corDaSituacao[row.status as Situacao]" variant="subtle" size="sm" /></template>
              <template #cell-assigned_to="{ row }">
                <span v-if="membro(row.assigned_to as number | null)" class="flex items-center gap-1.5 text-sm">
                  <UAvatar :text="membro(row.assigned_to as number)!.iniciais" size="2xs" />{{ membro(row.assigned_to as number)!.nome }}
                </span>
                <span v-else class="text-dimmed">-</span>
              </template>
              <template #cell-priority="{ row }"><UBadge :label="t.tarefas.prioridades[row.priority as Tarefa['priority']]" :color="corDaPrioridade[row.priority as Tarefa['priority']]" variant="soft" size="sm" icon="i-lucide-gauge" /></template>
              <template #cell-points="{ row }"><span class="tabular-nums">{{ row.points }}</span></template>
              <template #cell-due_date="{ row }"><span :class="atrasada(row as unknown as Tarefa) ? 'text-error' : ''">{{ data(row.due_date as string | null) || '-' }}</span></template>
            </TabelaComTotais>
          </Transition>
        </section>
      </Transition>
    </CascaDoEnspace>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-[60] border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-2.5">
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.prototipo }}</span>
        <UDropdownMenu :items="irPara" :content="{ side: 'top', align: 'start' }" :ui="{ content: 'w-80 z-[110]' }">
          <UButton :label="t.andaime.irPara" icon="i-lucide-map" trailing-icon="i-lucide-chevron-up" size="xs" color="neutral" variant="subtle" />
        </UDropdownMenu>
        <UButton :label="t.andaime.restaurar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="restaurar" />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.papel }}</span>
        <UButton :label="t.andaime.configura" size="xs" :color="podeEditar ? 'primary' : 'neutral'" :variant="podeEditar ? 'solid' : 'subtle'" @click="podeEditar = true" />
        <UButton :label="t.andaime.membro" size="xs" :color="!podeEditar ? 'primary' : 'neutral'" :variant="!podeEditar ? 'solid' : 'subtle'" @click="podeEditar = false" />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.calculos }}</span>
        <UButton
          v-for="e in (['com', 'sem', 'desligados'] as const)"
          :key="e"
          :label="{ com: t.andaime.comCalculos, sem: t.andaime.semCalculos, desligados: t.andaime.desligados }[e]"
          size="xs"
          :color="estadoDosCalculos === e ? 'primary' : 'neutral'"
          :variant="estadoDosCalculos === e ? 'solid' : 'subtle'"
          @click="definirCalculos(e)"
        />

        <ControlesDePrototipo class="ml-auto" />

        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.porTras }}</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/totalizadores"
          />
        </span>
      </div>
    </div>
  </div>
</template>
