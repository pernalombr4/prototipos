<script setup lang="ts">
/**
 * Tarefas › Rápidas.
 *
 * CÓPIA do develop (2026-12-07, print develop-01): a aba "Tarefas Rápidas" com "+ Visualizar", a barra (busca,
 * Criado em, Todo o período, Exportar, Colunas, Arquivadas, Lixeira, Nova tarefa), "Filtros por campo", o
 * quadro por status e o rodapé com a paginação. A aba "Tabela" é uma visualização em tabela criada pelo
 * "+ Visualizar", com a seleção de linhas e o "Excluir selecionados" que o produto já tem.
 *
 * PROPOSTA (caso 1, pelo botão):
 *  - o atalho "N sem responsável" na barra, no mesmo lugar e no mesmo desenho do atalho de prazo final que o
 *    produto já mostra ali: filtra as tarefas pendentes sem responsável, no quadro e na tabela;
 *  - com o atalho ligado, "Distribuir N tarefas" ao lado dele;
 *  - na tabela, com linhas selecionadas, "Distribuir" antes de "Excluir selecionados";
 *  - os 2 abrem a janela Distribuir (`_ModalDistribuir.vue`).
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
const soSemDono = useState('dist-so-sem-dono', () => false)
const busca = ref('')
const recarregando = ref(false)
const selecionadas = ref<Tarefa[]>([])
const realce = ref(new Set<number>())

const base = computed(() => estadoDaLista.value === 'vazio' ? [] : tarefas.value)
const quantasSemDono = computed(() => base.value.filter(semDono).length)
const filtradas = computed(() => base.value
  .filter(x => !soSemDono.value || semDono(x))
  .filter(x => !busca.value || x.name.toLowerCase().includes(busca.value.toLowerCase())))

/* A seleção acompanha a lista: o que saiu do filtro sai da seleção. */
watch(filtradas, (lista) => {
  const ids = new Set(lista.map(x => x.id))
  selecionadas.value = selecionadas.value.filter(x => ids.has(x.id)).map(x => lista.find(y => y.id === x.id)!)
})
watch(visao, () => { selecionadas.value = [] })

/* O que a janela distribui: as linhas selecionadas na tabela ou, sem seleção, o que o atalho mostra. */
const candidatas = computed(() => selecionadas.value.length ? selecionadas.value : filtradas.value.filter(semDono))

function aoDistribuir(ids: number[]) {
  selecionadas.value = []
  /* O atalho desliga para a tela mostrar quem recebeu cada tarefa, com os cartões em destaque. */
  soSemDono.value = false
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

    <!-- Barra (cópia) com o atalho e a seleção (proposta) -->
    <div class="flex flex-wrap items-center gap-2">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.tarefas.pesquisar" variant="ghost" class="w-56" :aria-label="t.tarefas.pesquisar" />
      <UButton :label="t.tarefas.criadoEm" icon="i-lucide-calendar-plus" color="neutral" variant="ghost" size="sm" @click="foraDoPrototipo" />
      <UButton :label="t.tarefas.todoOPeriodo" icon="i-lucide-arrow-left-right" color="neutral" variant="ghost" size="sm" @click="foraDoPrototipo" />

      <!-- PROPOSTA: atalho das tarefas sem responsável -->
      <UTooltip v-if="quantasSemDono || soSemDono" :text="t.tarefas.atalhoAjuda">
        <UButton
          :label="t.tarefas.atalhoSemResponsavel(quantasSemDono)"
          icon="i-lucide-user-round-x"
          color="warning"
          :variant="soSemDono ? 'subtle' : 'outline'"
          :ui="{ label: 'text-highlighted' }"
          size="sm"
          :aria-pressed="soSemDono"
          class="transition-transform hover:-translate-y-0.5"
          @click="soSemDono = !soSemDono"
        />
      </UTooltip>
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-x-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <UButton
          v-if="soSemDono && !selecionadas.length && quantasSemDono"
          :label="t.tarefas.distribuirFiltradas(quantasSemDono)"
          icon="i-lucide-shuffle"
          variant="outline"
          size="sm"
          @click="distribuirAberto = true"
        />
      </Transition>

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
          <UButton :label="t.tarefas.distribuir" icon="i-lucide-shuffle" color="primary" variant="soft" size="sm" class="mx-1" @click="distribuirAberto = true" />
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
      :actions="[{ label: t.tarefas.estados.limpar, color: 'neutral', variant: 'outline', onClick: () => { busca = ''; soSemDono = false } }]"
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

    <ModalDistribuir v-model:open="distribuirAberto" :t="t" :candidatas="candidatas" @distribuido="aoDistribuir" />
  </div>
</template>
