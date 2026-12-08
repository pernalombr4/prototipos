<script setup lang="ts">
/**
 * Tarefas › Rápidas.
 *
 * CÓPIA do develop (2026-12-07, print develop-01): a aba "Tarefas Rápidas" com "+ Visualizar", a barra (busca,
 * Criado em, Todo o período, Exportar, Colunas, Arquivadas, Lixeira, Nova tarefa), "Filtros por campo", o
 * quadro por status e o rodapé com a paginação. A aba "Tabela" é uma visualização em tabela criada pelo
 * "+ Visualizar", com a seleção de linhas e o "Excluir selecionados" que o produto já tem.
 *
 * PROPOSTA (caso 1, pelo botão), rodada 3:
 *  - "Distribuir", botão de ação logo depois de "Todo o período" (rodada 5; o "?" do botão diz "Distribuir tarefas
 *    sem responsável"). Ele não
 *    filtra nada e não depende do que a tela mostra: a janela pega todas as tarefas pendentes sem responsável do
 *    workspace e explica isso. Saíram o atalho "N sem responsável" e o "Distribuir N tarefas", que pareciam
 *    filtros rápidos;
 *  - na tabela, com linhas selecionadas, "Distribuir" antes de "Excluir selecionados" distribui só as selecionadas;
 *  - os 2 abrem a janela Distribuir (`_ModalDistribuir.vue`), com a origem dita na janela.
 */
import type { Tarefa } from './mocks'
import type { Textos } from './textos'
import { semDono } from './apoio'
import { useDistribuicao } from './estado'
import QuadroDeTarefas from './_QuadroDeTarefas.vue'
import TabelaDeTarefas from './_TabelaDeTarefas.vue'
import ModalDistribuir from './_ModalDistribuir.vue'

const props = defineProps<{ t: Textos }>()
const idioma = useIdioma()
const toast = useToast()
const { tarefas, estadoDaLista, distribuirAberto } = useDistribuicao()

type Visao = 'rapidas' | 'tabela'
const visao = useState<Visao>('dist-visao', () => 'rapidas')
/* De onde a janela Distribuir foi aberta: o botão (todas as sem responsável) ou a seleção da tabela. */
const origem = useState<'semDono' | 'selecao'>('dist-origem', () => 'semDono')
const busca = ref('')
const recarregando = ref(false)
const selecionadas = ref<Tarefa[]>([])
const realce = ref(new Set<number>())

const base = computed(() => estadoDaLista.value === 'vazio' ? [] : tarefas.value)
const filtradas = computed(() => base.value
  .filter(x => !busca.value || x.name.toLowerCase().includes(busca.value.toLowerCase())))

/* A seleção acompanha a lista: o que saiu do filtro sai da seleção. */
watch(filtradas, (lista) => {
  const ids = new Set(lista.map(x => x.id))
  selecionadas.value = selecionadas.value.filter(x => ids.has(x.id)).map(x => lista.find(y => y.id === x.id)!)
})
watch(visao, () => { selecionadas.value = [] })

/* O que a janela distribui: as linhas selecionadas ou todas as pendentes sem responsável, sem olhar busca nem filtro. */
const candidatas = computed(() => origem.value === 'selecao' ? selecionadas.value : base.value.filter(semDono))
function abrirDistribuir(de: 'semDono' | 'selecao') {
  origem.value = de
  distribuirAberto.value = true
}

function aoDistribuir(ids: number[]) {
  selecionadas.value = []
  realce.value = new Set(ids)
  setTimeout(() => { realce.value = new Set() }, 2200)
}

function tentarDeNovo() {
  recarregando.value = true
  setTimeout(() => {
    recarregando.value = false
    estadoDaLista.value = 'normal'
  }, 700)
}

const ferramentas = computed(() => [
  { icone: 'i-lucide-download', rotulo: props.t.tarefas.exportar },
  { icone: 'i-lucide-columns-2', rotulo: props.t.tarefas.colunas },
  { icone: 'i-lucide-archive', rotulo: props.t.tarefas.arquivadas },
  { icone: 'i-lucide-trash-2', rotulo: props.t.tarefas.lixeira },
])
const foraDoPrototipo = () => toast.add({ title: props.t.casca.foraDoPrototipo, icon: 'i-lucide-info', color: 'neutral' })
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-3 p-4">
    <!-- Abas de visualização (cópia) -->
    <div class="flex items-center gap-1 border-b border-default" role="tablist">
      <button
        v-for="v in (['rapidas', 'tabela'] as const)"
        :key="v"
        type="button"
        role="tab"
        :aria-selected="visao === v"
        class="-mb-px flex items-center gap-1.5 rounded-t-md border-b-2 px-3 py-2 text-sm transition-colors"
        :class="visao === v ? 'border-primary bg-primary/5 font-medium text-highlighted' : 'border-transparent text-muted hover:text-highlighted'"
        @click="visao = v"
      >
        <UIcon :name="v === 'rapidas' ? 'i-lucide-clipboard-check' : 'i-lucide-table'" class="size-4" />
        {{ t.tarefas.abas[v] }}
      </button>
      <UButton :label="t.tarefas.abas.visualizar" icon="i-lucide-plus" color="neutral" variant="ghost" size="sm" class="ml-1" @click="foraDoPrototipo" />
    </div>

    <!-- Barra (cópia) com a seleção e o botão Distribuir (proposta) -->
    <div class="flex flex-wrap items-center gap-2">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.tarefas.pesquisar" variant="ghost" class="w-56" :aria-label="t.tarefas.pesquisar" />
      <UButton :label="t.tarefas.criadoEm" icon="i-lucide-calendar-plus" color="neutral" variant="ghost" size="sm" @click="foraDoPrototipo" />
      <UButton :label="t.tarefas.todoOPeriodo" icon="i-lucide-arrow-left-right" color="neutral" variant="ghost" size="sm" @click="foraDoPrototipo" />

      <!-- PROPOSTA: distribuir as tarefas sem responsável -->
      <UTooltip v-if="!selecionadas.length" :text="t.tarefas.distribuirSemDono">
        <UButton :label="t.tarefas.distribuir" icon="i-lucide-shuffle" color="neutral" variant="outline" size="sm" @click="abrirDistribuir('semDono')" />
      </UTooltip>

      <!-- Seleção da tabela (cópia: contador e Excluir; proposta: Distribuir) -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 scale-95"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <div v-if="selecionadas.length" class="flex items-center justify-center rounded-md bg-muted p-1">
          <span class="text-nowrap rounded-md px-1 text-xs font-medium text-success">{{ t.tarefas.selecionadas(selecionadas.length) }}</span>
          <USeparator orientation="vertical" class="h-5 px-2" />
          <UButton :label="t.tarefas.distribuir" icon="i-lucide-shuffle" color="primary" variant="soft" size="sm" class="mx-1" @click="abrirDistribuir('selecao')" />
          <UButton :label="t.tarefas.excluirSelecionadas" icon="i-lucide-trash-2" color="error" variant="soft" size="sm" class="mx-1" @click="foraDoPrototipo" />
        </div>
      </Transition>

      <div class="ml-auto flex items-center gap-1">
        <UTooltip v-for="f in ferramentas" :key="f.icone" :text="f.rotulo">
          <UButton :icon="f.icone" color="neutral" variant="ghost" :aria-label="f.rotulo" @click="foraDoPrototipo" />
        </UTooltip>
        <UButton :label="t.tarefas.novaTarefa" icon="i-lucide-plus" color="primary" variant="subtle" @click="foraDoPrototipo" />
        <UButton icon="i-lucide-chevron-up" color="neutral" variant="ghost" :aria-label="t.tarefas.maisAcoes" />
      </div>
    </div>
    <div class="border-b border-default pb-2">
      <UButton :label="t.tarefas.filtrosPorCampo" icon="i-lucide-sliders-horizontal" color="neutral" variant="ghost" size="sm" @click="foraDoPrototipo" />
    </div>

    <!-- Estados -->
    <div v-if="estadoDaLista === 'carregando'" class="grid flex-1 grid-cols-4 gap-4" aria-busy="true">
      <USkeleton v-for="i in 4" :key="i" class="h-96 w-full" />
    </div>
    <UAlert
      v-else-if="estadoDaLista === 'erro'"
      icon="i-lucide-circle-alert"
      color="error"
      variant="subtle"
      :title="t.tarefas.estados.carregarErro"
      :actions="[{ label: t.tarefas.estados.tentarDeNovo, color: 'neutral', variant: 'outline', loading: recarregando, onClick: tentarDeNovo }]"
    />
    <UEmpty
      v-else-if="!base.length"
      icon="i-lucide-clipboard-list"
      :title="t.tarefas.estados.vazioTitulo"
      :description="t.tarefas.estados.vazioDescricao"
      :actions="[{ label: t.tarefas.novaTarefa, icon: 'i-lucide-plus', onClick: foraDoPrototipo }]"
      class="mt-12"
    />
    <UEmpty
      v-else-if="!filtradas.length"
      icon="i-lucide-search-x"
      :title="t.tarefas.estados.buscaVaziaTitulo"
      :description="t.tarefas.estados.buscaVaziaDescricao"
      :actions="[{ label: t.tarefas.estados.limpar, color: 'neutral', variant: 'outline', onClick: () => { busca = '' } }]"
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
        <QuadroDeTarefas v-if="visao === 'rapidas'" key="quadro" :t="t" :idioma="idioma" :tarefas="filtradas" :realce="realce" />
        <TabelaDeTarefas v-else key="tabela" v-model:selecionadas="selecionadas" :t="t" :idioma="idioma" :tarefas="filtradas" :realce="realce" />
      </Transition>
      <div class="flex items-center justify-between text-sm text-muted">
        <span>{{ t.tarefas.mostrando(filtradas.length) }}</span>
        <USelect model-value="500" :items="[{ label: t.tarefas.porPagina, value: '500' }]" size="sm" class="w-40" :aria-label="t.tarefas.porPagina" />
      </div>
    </template>

    <ModalDistribuir v-model:open="distribuirAberto" :t="t" :candidatas="candidatas" :origem="origem" @distribuido="aoDistribuir" />
  </div>
</template>
