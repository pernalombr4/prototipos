<script setup lang="ts">
/**
 * Pontuação de tarefas.
 *
 * A tela de Tarefas Rápidas como está no develop (05/12/2026), com a
 * proposta em 2 épicos:
 * - Épico 1, pontos visíveis e totalizador: Pontos no cartão, na tabela, no
 *   painel e na criação; totalizador no pé de cada raia; Pontos na lista de
 *   campos da visualização.
 * - Épico 2, regras de peso: a lista de regras do workspace, o cálculo na
 *   criação com a explicação gravada e os modos de pontuar do nó "Criar
 *   tarefa rápida" no Spaceflow (andaime "Área").
 *
 * O andaime "Regras" desliga o épico 2, para ver o épico 1 sozinho.
 * Tudo em memória. Recarregar volta ao começo.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDasTarefas from './_CascaDasTarefas.vue'
import QuadroDeTarefas from './_QuadroDeTarefas.vue'
import TabelaDeTarefas from './_TabelaDeTarefas.vue'
import PainelDaTarefa from './_PainelDaTarefa.vue'
import ModalNovaTarefa from './_ModalNovaTarefa.vue'
import RegrasDePontuacao from './_RegrasDePontuacao.vue'
import NovaVisualizacao from './_NovaVisualizacao.vue'
import NoCriarTarefa from './_NoCriarTarefa.vue'
import type { ConfiguracaoDePontuacao, Situacao, TarefaRapida } from './mocks'
import { regrasDoWorkspaceIniciais, tarefasIniciais } from './mocks'
import type { ConfigDoTotalizador } from './quadro'
import { totalizadorPadrao } from './quadro'
import { textos } from './textos'

definePageMeta({
  titulo: 'Pontuação de tarefas',
  descricao: 'Pontos nas Tarefas Rápidas em 2 épicos: o campo visível no cartão, na tabela, no painel e na criação, com totalizador por raia; e as regras de peso do workspace e do nó do Spaceflow, com a explicação do cálculo em cada tarefa.',
  status: 'em-revisao',
  atualizado: '2026-12-07',
  tela: 'Tarefas › Rápidas e Spaceflow',
})

const t = useTextos(textos)
const idioma = useIdioma()
const toast = useToast()

/* ------------------------------------------------------------------ *
 * ANDAIME. Não é proposta.                                            *
 * ------------------------------------------------------------------ */
type Area = 'tarefas' | 'spaceflow'
type Estado = 'normal' | 'carregando' | 'erro' | 'vazio'
const area = ref<Area>('tarefas')
const administra = ref(true)
const comRegras = ref(true)
const estado = ref<Estado>('normal')
const estados: { valor: Estado, rotulo: string }[] = [
  { valor: 'normal', rotulo: 'Com tarefas' },
  { valor: 'carregando', rotulo: 'Carregando' },
  { valor: 'erro', rotulo: 'Erro ao carregar' },
  { valor: 'vazio', rotulo: 'Sem tarefas' },
]

/* ------------------------------------------------------------------ *
 * Tela                                                                *
 * ------------------------------------------------------------------ */
const tarefas = ref<TarefaRapida[]>(tarefasIniciais())
const regras = ref<ConfiguracaoDePontuacao>(regrasDoWorkspaceIniciais())
const novosTotalizadores = (): Record<Situacao, ConfigDoTotalizador> => ({
  pending: totalizadorPadrao(), working: totalizadorPadrao(), blocked: totalizadorPadrao(), completed: totalizadorPadrao(),
})
const totalizadores = ref(novosTotalizadores())

type Visao = 'rapidas' | 'porPontos'
const visao = ref<Visao>('rapidas')
const busca = ref('')
const recarregando = ref(false)

const base = computed(() => estado.value === 'vazio' ? [] : tarefas.value)
const filtradas = computed(() => base.value.filter(x => !busca.value || x.name.toLowerCase().includes(busca.value.toLowerCase())))

function tentarDeNovo() {
  recarregando.value = true
  setTimeout(() => {
    recarregando.value = false
    estado.value = 'normal'
  }, 700)
}

/* Painel, criação, regras e visualização */
const idAberto = ref<number | null>(null)
const painelAberto = ref(false)
const tarefaAberta = computed(() => tarefas.value.find(x => x.id === idAberto.value) ?? null)
function abrir(x: TarefaRapida) {
  idAberto.value = x.id
  painelAberto.value = true
}
function gravarPontos(id: number, pontos: number) {
  tarefas.value = tarefas.value.map(x => x.id === id
    ? { ...x, points: pontos, pontuacao: { origem: 'manual' as const, base: 0, parcelas: [] } }
    : x)
}

const criacaoAberta = ref(false)
function criar(x: TarefaRapida) {
  tarefas.value = [x, ...tarefas.value]
  if (estado.value === 'vazio') estado.value = 'normal'
  toast.add({ title: t.value.tarefaCriada(x.name), color: 'success', icon: 'i-lucide-check' })
}

const regrasAbertas = ref(false)
function salvarRegras(c: ConfiguracaoDePontuacao) {
  regras.value = c
  toast.add({ title: t.value.regrasSalvas, color: 'success', icon: 'i-lucide-check' })
}

const visualizacaoAberta = ref(false)

const ferramentas = computed(() => [
  { icone: 'i-lucide-download', rotulo: t.value.barra.exportar },
  { icone: 'i-lucide-columns-3', rotulo: t.value.barra.colunas },
  { icone: 'i-lucide-archive', rotulo: t.value.barra.arquivadas },
  { icone: 'i-lucide-trash-2', rotulo: t.value.barra.lixeira },
])

function reiniciar() {
  tarefas.value = tarefasIniciais()
  regras.value = regrasDoWorkspaceIniciais()
  totalizadores.value = novosTotalizadores()
  busca.value = ''
  visao.value = 'rapidas'
  estado.value = 'normal'
  administra.value = true
  comRegras.value = true
  painelAberto.value = false
}
</script>

<template>
  <div class="min-h-dvh bg-default">
    <CascaDasTarefas
      :t="t"
      :trilha="area === 'tarefas' ? t.trilhaTarefas : t.trilhaFluxo"
      :ativo="area === 'tarefas' ? 'tarefas' : 'spaceflows'"
    >
      <div v-if="area === 'tarefas'" class="flex min-h-0 flex-1 flex-col gap-3 p-4 pb-24">
        <!-- Abas de visualização (cópia), com a visualização "Por pontos" de exemplo -->
        <div class="flex items-center gap-1 border-b border-default" role="tablist">
          <button
            v-for="v in (['rapidas', 'porPontos'] as const)"
            :key="v"
            type="button"
            role="tab"
            :aria-selected="visao === v"
            class="-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm transition-colors"
            :class="visao === v ? 'border-primary font-medium text-highlighted' : 'border-transparent text-muted hover:text-highlighted'"
            @click="visao = v"
          >
            <UIcon :name="v === 'rapidas' ? 'i-lucide-kanban' : 'i-lucide-table'" class="size-4" />
            {{ t.abas[v] }}
          </button>
          <UButton :label="t.abas.visualizar" icon="i-lucide-plus" color="neutral" variant="ghost" size="sm" class="ml-1" @click="visualizacaoAberta = true" />
        </div>

        <!-- Barra (cópia) com o botão novo de regras -->
        <div class="flex flex-wrap items-center gap-2">
          <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.barra.pesquisar" class="w-64" :aria-label="t.barra.pesquisar" />
          <USelect model-value="criado" :items="[{ label: t.barra.criadoEm, value: 'criado' }]" icon="i-lucide-calendar" class="w-36" :aria-label="t.barra.criadoEm" />
          <USelect model-value="todos" :items="[{ label: t.barra.todoPeriodo, value: 'todos' }]" class="w-40" :aria-label="t.barra.todoPeriodo" />
          <div class="ml-auto flex items-center gap-1">
            <UTooltip v-for="f in ferramentas" :key="f.icone" :text="f.rotulo">
              <UButton :icon="f.icone" color="neutral" variant="ghost" :aria-label="f.rotulo" />
            </UTooltip>
            <!-- PROPOSTA (épico 2) -->
            <UButton
              v-if="comRegras"
              :label="t.barra.regras"
              icon="i-lucide-list-checks"
              color="neutral"
              variant="outline"
              class="ring-primary/40 transition-transform hover:-translate-y-0.5"
              @click="regrasAbertas = true"
            />
            <UFieldGroup>
              <UButton :label="t.barra.novaTarefa" icon="i-lucide-plus" @click="criacaoAberta = true" />
              <UButton icon="i-lucide-chevron-down" :aria-label="t.barra.maisAcoes" />
            </UFieldGroup>
          </div>
        </div>
        <div>
          <UButton :label="t.barra.filtrosPorCampo" icon="i-lucide-list-filter" color="neutral" variant="ghost" size="sm" trailing-icon="i-lucide-chevron-down" />
        </div>

        <!-- Estados -->
        <div v-if="estado === 'carregando'" class="grid flex-1 grid-cols-4 gap-4" aria-busy="true">
          <USkeleton v-for="i in 4" :key="i" class="h-80 w-full" />
        </div>
        <UAlert
          v-else-if="estado === 'erro'"
          icon="i-lucide-circle-alert"
          color="error"
          variant="subtle"
          :title="t.estados.carregarErro"
          :actions="[{ label: t.estados.tentarDeNovo, color: 'neutral', variant: 'outline', loading: recarregando, onClick: tentarDeNovo }]"
        />
        <UEmpty
          v-else-if="!base.length"
          icon="i-lucide-clipboard-list"
          :title="t.estados.vazioTitulo"
          :description="t.estados.vazioDescricao"
          :actions="[{ label: t.barra.novaTarefa, icon: 'i-lucide-plus', onClick: () => { criacaoAberta = true } }]"
          class="mt-12"
        />
        <UEmpty
          v-else-if="!filtradas.length"
          icon="i-lucide-search-x"
          :title="t.estados.buscaVaziaTitulo"
          :description="t.estados.buscaVaziaDescricao"
          :actions="[{ label: t.estados.limparBusca, color: 'neutral', variant: 'outline', onClick: () => { busca = '' } }]"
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
              :t="t"
              :idioma="idioma"
              :tarefas="filtradas"
              :com-regras="comRegras"
              @abrir="abrir"
            />
            <TabelaDeTarefas v-else key="tabela" :t="t" :idioma="idioma" :tarefas="filtradas" :com-regras="comRegras" @abrir="abrir" />
          </Transition>
          <div class="flex items-center justify-between text-sm text-muted">
            <span>{{ t.paginacao.mostrando(1, filtradas.length, filtradas.length) }}</span>
            <USelect model-value="500" :items="[{ label: t.paginacao.porPagina, value: '500' }]" size="sm" class="w-40" :aria-label="t.paginacao.porPagina" />
          </div>
        </template>
      </div>

      <NoCriarTarefa
        v-else
        :t="t"
        :regras-do-workspace="regras"
        :com-regras-do-workspace="comRegras"
        @ver-regras="regrasAbertas = true"
      />
    </CascaDasTarefas>

    <PainelDaTarefa
      v-model:open="painelAberto"
      :t="t"
      :idioma="idioma"
      :tarefa="tarefaAberta"
      :pode-editar="administra"
      :com-regras="comRegras"
      @pontos="gravarPontos"
    />
    <ModalNovaTarefa v-model:open="criacaoAberta" :t="t" :com-regras="comRegras" :regras="regras" @criar="criar" />
    <RegrasDePontuacao v-model:open="regrasAbertas" :t="t" :salvas="regras" :pode-administrar="administra" @salvar="salvarRegras" />
    <NovaVisualizacao v-model:open="visualizacaoAberta" :t="t" />

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo · área</span>
        <UButton label="Tarefas Rápidas" size="xs" :color="area === 'tarefas' ? 'primary' : 'neutral'" :variant="area === 'tarefas' ? 'solid' : 'subtle'" @click="area = 'tarefas'" />
        <UButton label="Spaceflow" size="xs" :color="area === 'spaceflow' ? 'primary' : 'neutral'" :variant="area === 'spaceflow' ? 'solid' : 'subtle'" @click="area = 'spaceflow'" />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">Regras</span>
        <UButton label="Épicos 1 e 2" size="xs" :color="comRegras ? 'primary' : 'neutral'" :variant="comRegras ? 'solid' : 'subtle'" @click="comRegras = true" />
        <UButton label="Só o épico 1" size="xs" :color="!comRegras ? 'primary' : 'neutral'" :variant="!comRegras ? 'solid' : 'subtle'" @click="comRegras = false" />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">Papel</span>
        <UButton label="Administra" size="xs" :color="administra ? 'primary' : 'neutral'" :variant="administra ? 'solid' : 'subtle'" @click="administra = true" />
        <UButton label="Membro" size="xs" :color="!administra ? 'primary' : 'neutral'" :variant="!administra ? 'solid' : 'subtle'" @click="administra = false" />
        <template v-if="area === 'tarefas'">
          <USeparator orientation="vertical" class="mx-1 h-5" />
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Estado</span>
          <UButton
            v-for="e in estados"
            :key="e.valor"
            :label="e.rotulo"
            size="xs"
            :color="estado === e.valor ? 'primary' : 'neutral'"
            :variant="estado === e.valor ? 'solid' : 'subtle'"
            @click="estado = e.valor"
          />
        </template>
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <span class="text-xs text-muted">Hoje no protótipo: 05/12/2026</span>
        <UButton label="Reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/pontuacao-de-tarefas"
          />
        </span>
      </div>
    </div>
  </div>
</template>
