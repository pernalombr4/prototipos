<script setup lang="ts">
/**
 * Tarefas › Rápidas: a tela onde as 2 demandas do protótipo se encontram.
 *
 * CÓPIA do develop (05/12/2026), vinda do protótipo Pontuação de tarefas: as abas de visualização, a barra
 * (busca, Criado em, Todo o período, os ícones, Nova tarefa), Filtros por campo, o quadro por status e o
 * rodapé com a paginação. A lista é a mesma que a regra de bloqueio lê: concluir uma tarefa aqui libera o item
 * no quadro de Demandas.
 *
 * PROPOSTA:
 *  - pontuação (épico 1): o selo de pontos no cartão, a coluna Pontos na tabela, o totalizador no pé de cada
 *    raia, o campo na criação e no painel da tarefa, a visualização "Por pontos";
 *  - o botão "Regras" da barra, que abre o painel "Regras das Tarefas Rápidas" com as abas Bloqueio por tarefas
 *    e Pontuação (épico 2);
 *  - a referência do item no cartão, que abre o item.
 */
import type { Textos } from './textos'
import type { Situacao, TarefaRapida } from './mocksPontos'
import { chamados } from './mocksPontos'
import type { ConfigDoTotalizador } from './quadro'
import { totalizadorPadrao } from './quadro'
import { textos } from './textosPontos'
import { useTarefasPorOpcao } from './estado'
import QuadroDeTarefas from './_QuadroDeTarefas.vue'
import TabelaDeTarefas from './_TabelaDeTarefas.vue'
import PainelDaTarefa from './_PainelDaTarefa.vue'
import ModalNovaTarefa from './_ModalNovaTarefa.vue'
import NovaVisualizacao from './_NovaVisualizacao.vue'
import PainelRegras from './_PainelRegras.vue'

const props = defineProps<{ t: Textos }>()
const tp = useTextos(textos)
const idioma = useIdioma()
const toast = useToast()
const { tarefas, demanda, abrirItem, regrasAbertas, regrasDePontos, administra, totalizadorNoQuadro, comPontos, estadoDaLista } = useTarefasPorOpcao()

/* A lista que a tela mostra: as Tarefas Rápidas fora das arquivadas e da lixeira. */
const rapidas = computed(() => tarefas.value.filter((x): x is TarefaRapida => x.familia === 'rapida' && !x.archived && !x.deleted))

const novosTotalizadores = (): Record<Situacao, ConfigDoTotalizador> => ({
  pending: totalizadorPadrao(), working: totalizadorPadrao(), blocked: totalizadorPadrao(), completed: totalizadorPadrao(),
})
const totalizadores = ref(novosTotalizadores())

type Visao = 'rapidas' | 'porPontos'
const visao = ref<Visao>('rapidas')
/* A visualização "Por pontos" é do épico dos pontos: some quando o andaime mostra só o bloqueio por tarefas. */
const visoes = computed<Visao[]>(() => comPontos.value ? ['rapidas', 'porPontos'] : ['rapidas'])
watch(comPontos, (v) => { if (!v) visao.value = 'rapidas' })
const busca = ref('')
const recarregando = ref(false)

const base = computed(() => estadoDaLista.value === 'vazio' ? [] : rapidas.value)
const filtradas = computed(() => base.value.filter(x => !busca.value || x.name.toLowerCase().includes(busca.value.toLowerCase())))

function tentarDeNovo() {
  recarregando.value = true
  setTimeout(() => {
    recarregando.value = false
    estadoDaLista.value = 'normal'
  }, 700)
}

/* A referência do item ligado: Demandas abre a tela do item; Chamados fica fora do protótipo. */
function referencia(item: number | null) {
  if (item === null) return null
  return demanda(item)?.reference ?? chamados.find(c => c.id === item)?.referencia ?? null
}
function irParaItem(item: number) {
  if (demanda(item)) abrirItem(item, 'tarefas')
  else toast.add({ title: props.t.casca.foraDoPrototipo, icon: 'i-lucide-info', color: 'neutral' })
}

/* Painel, criação e visualização */
const idAberto = ref<number | null>(null)
const painelAberto = ref(false)
const tarefaAberta = computed(() => rapidas.value.find(x => x.id === idAberto.value) ?? null)
function abrir(x: TarefaRapida) {
  idAberto.value = x.id
  painelAberto.value = true
}
function gravarPontos(id: number, pontos: number) {
  tarefas.value = tarefas.value.map(x => x.id === id && x.familia === 'rapida'
    ? { ...x, points: pontos, pontuacao: { origem: 'manual' as const, base: 0, parcelas: [] } }
    : x)
}

const criacaoAberta = ref(false)
function criar(x: TarefaRapida) {
  tarefas.value = [x, ...tarefas.value]
  if (estadoDaLista.value === 'vazio') estadoDaLista.value = 'normal'
  toast.add({ title: tp.value.tarefaCriada(x.name), color: 'success', icon: 'i-lucide-check' })
}

const visualizacaoAberta = ref(false)

/* PROPOSTA (épico 1): o totalizador começa desligado. Quem tem a permissão Configurar das Tarefas Rápidas
   liga no botão "Totalizador" da barra, que só aparece no quadro. Vale para todos que usam a visualização. */
const totalizadorAberto = ref(false)
const rascunhoDoTotalizador = ref(false)
watch(totalizadorAberto, (v) => { if (v) rascunhoDoTotalizador.value = totalizadorNoQuadro.value })
function salvarTotalizador() {
  const mudou = rascunhoDoTotalizador.value !== totalizadorNoQuadro.value
  totalizadorNoQuadro.value = rascunhoDoTotalizador.value
  totalizadorAberto.value = false
  if (mudou) {
    toast.add({
      title: totalizadorNoQuadro.value ? tp.value.totalizador.ligado : tp.value.totalizador.desligado,
      icon: 'i-lucide-check',
      color: 'success',
    })
  }
}

const ferramentas = computed(() => [
  { icone: 'i-lucide-download', rotulo: tp.value.barra.exportar },
  { icone: 'i-lucide-columns-3', rotulo: tp.value.barra.colunas },
  { icone: 'i-lucide-archive', rotulo: tp.value.barra.arquivadas },
  { icone: 'i-lucide-trash-2', rotulo: tp.value.barra.lixeira },
])
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-3 p-4 pb-24">
    <!-- Abas de visualização (cópia), com a visualização "Por pontos" de exemplo -->
    <div class="flex items-center gap-1 border-b border-default" role="tablist">
      <button
        v-for="v in visoes"
        :key="v"
        type="button"
        role="tab"
        :aria-selected="visao === v"
        class="-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm transition-colors"
        :class="visao === v ? 'border-primary font-medium text-highlighted' : 'border-transparent text-muted hover:text-highlighted'"
        @click="visao = v"
      >
        <UIcon :name="v === 'rapidas' ? 'i-lucide-kanban' : 'i-lucide-table'" class="size-4" />
        {{ tp.abas[v] }}
      </button>
      <UButton :label="tp.abas.visualizar" icon="i-lucide-plus" color="neutral" variant="ghost" size="sm" class="ml-1" @click="visualizacaoAberta = true" />
    </div>

    <!-- Barra (cópia) com o botão Regras -->
    <div class="flex flex-wrap items-center gap-2">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="tp.barra.pesquisar" class="w-64" :aria-label="tp.barra.pesquisar" />
      <USelect model-value="criado" :items="[{ label: tp.barra.criadoEm, value: 'criado' }]" icon="i-lucide-calendar" class="w-36" :aria-label="tp.barra.criadoEm" />
      <USelect model-value="todos" :items="[{ label: tp.barra.todoPeriodo, value: 'todos' }]" class="w-40" :aria-label="tp.barra.todoPeriodo" />
      <div class="ml-auto flex items-center gap-1">
        <UTooltip v-for="f in ferramentas" :key="f.icone" :text="f.rotulo">
          <UButton :icon="f.icone" color="neutral" variant="ghost" :aria-label="f.rotulo" />
        </UTooltip>
        <!-- PROPOSTA: o totalizador do quadro, para quem configura as Tarefas Rápidas -->
        <UButton
          v-if="comPontos && administra && visao === 'rapidas'"
          :label="tp.totalizador.botao"
          icon="i-lucide-sigma"
          color="neutral"
          variant="outline"
          class="transition-transform hover:-translate-y-0.5"
          @click="totalizadorAberto = true"
        />
        <!-- PROPOSTA: as regras de bloqueio e de pontuação -->
        <UButton
          :label="tp.barra.regras"
          icon="i-lucide-list-checks"
          color="neutral"
          variant="outline"
          class="transition-transform hover:-translate-y-0.5"
          @click="regrasAbertas = true"
        />
        <UFieldGroup>
          <UButton :label="tp.barra.novaTarefa" icon="i-lucide-plus" @click="criacaoAberta = true" />
          <UButton icon="i-lucide-chevron-down" :aria-label="tp.barra.maisAcoes" />
        </UFieldGroup>
      </div>
    </div>
    <div>
      <UButton :label="tp.barra.filtrosPorCampo" icon="i-lucide-list-filter" color="neutral" variant="ghost" size="sm" trailing-icon="i-lucide-chevron-down" />
    </div>

    <!-- Estados -->
    <div v-if="estadoDaLista === 'carregando'" class="grid flex-1 grid-cols-4 gap-4" aria-busy="true">
      <USkeleton v-for="i in 4" :key="i" class="h-80 w-full" />
    </div>
    <UAlert
      v-else-if="estadoDaLista === 'erro'"
      icon="i-lucide-circle-alert"
      color="error"
      variant="subtle"
      :title="tp.estados.carregarErro"
      :actions="[{ label: tp.estados.tentarDeNovo, color: 'neutral', variant: 'outline', loading: recarregando, onClick: tentarDeNovo }]"
    />
    <UEmpty
      v-else-if="!base.length"
      icon="i-lucide-clipboard-list"
      :title="tp.estados.vazioTitulo"
      :description="tp.estados.vazioDescricao"
      :actions="[{ label: tp.barra.novaTarefa, icon: 'i-lucide-plus', onClick: () => { criacaoAberta = true } }]"
      class="mt-12"
    />
    <UEmpty
      v-else-if="!filtradas.length"
      icon="i-lucide-search-x"
      :title="tp.estados.buscaVaziaTitulo"
      :description="tp.estados.buscaVaziaDescricao"
      :actions="[{ label: tp.estados.limparBusca, color: 'neutral', variant: 'outline', onClick: () => { busca = '' } }]"
      class="mt-12"
    />
    <template v-else>
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-1"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0"
      >
        <QuadroDeTarefas
          v-if="visao === 'rapidas'"
          key="kanban"
          v-model:totalizadores="totalizadores"
          :com-totalizador="totalizadorNoQuadro"
          :pode-configurar="administra"
          :t="tp"
          :idioma="idioma"
          :tarefas="filtradas"
          :com-regras="comPontos"
          :sem-pontos="!comPontos"
          :referencia="referencia"
          @abrir="abrir"
          @abrir-item="irParaItem"
        />
        <TabelaDeTarefas v-else key="tabela" :t="tp" :idioma="idioma" :tarefas="filtradas" :com-regras="comPontos" :sem-pontos="!comPontos" @abrir="abrir" />
      </Transition>
      <div class="flex items-center justify-between text-sm text-muted">
        <span>{{ tp.paginacao.mostrando(1, filtradas.length, filtradas.length) }}</span>
        <USelect model-value="500" :items="[{ label: tp.paginacao.porPagina, value: '500' }]" size="sm" class="w-40" :aria-label="tp.paginacao.porPagina" />
      </div>
    </template>

    <PainelDaTarefa
      v-model:open="painelAberto"
      :t="tp"
      :idioma="idioma"
      :tarefa="tarefaAberta"
      :pode-editar="administra"
      :com-regras="comPontos"
      :sem-pontos="!comPontos"
      @pontos="gravarPontos"
    />
    <ModalNovaTarefa v-model:open="criacaoAberta" :t="tp" :com-regras="comPontos" :sem-pontos="!comPontos" :regras="regrasDePontos" @criar="criar" />
    <NovaVisualizacao v-model:open="visualizacaoAberta" :t="tp" :sem-pontos="!comPontos" />
    <UModal v-model:open="totalizadorAberto" :title="tp.totalizador.doQuadro" :description="tp.totalizador.vale" :ui="{ content: 'max-w-md' }">
      <template #body>
        <USwitch v-model="rascunhoDoTotalizador" :label="tp.totalizador.mostrar" :description="tp.totalizador.ajuda" />
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="tp.cancelar" color="neutral" variant="ghost" @click="totalizadorAberto = false" />
          <UButton :label="tp.salvar" @click="salvarTotalizador" />
        </div>
      </template>
    </UModal>
    <PainelRegras :t="t" />
  </div>
</template>
