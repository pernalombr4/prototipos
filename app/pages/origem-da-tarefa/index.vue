<script setup lang="ts">
/**
 * Origem da tarefa: de qual fluxo e de qual execução a tarefa veio.
 *
 * Rodada 2: a tela é a de Tarefas Rápidas do develop, copiada item por item
 * (barra, Filtros por campo, colunas, cartão, gaveta do detalhe com a sidebar).
 * A proposta entra nos lugares que já existem:
 *  1. o selo do fluxo entre os selos do cartão;
 *  2. o item "Fluxo de origem" em Filtros por campo;
 *  3. Fluxo, Execução e Etapa do Fluxo nos DETALHES da sidebar, mais 1 aviso curto;
 *  4. a linha Fluxo no cabeçalho da aba Tarefa (sidebar recolhida);
 *  5. o Logs de Auditoria nomeia o fluxo e a execução;
 *  6. o caminho inverso: na execução, o nó Tarefa leva à tarefa criada.
 * Dado: `mocks.ts`, tipado pelo schema real.
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import CartaoDeTarefa from './_CartaoDeTarefa.vue'
import PainelDaTarefa from './_PainelDaTarefa.vue'
import VisaoDaExecucao from './_VisaoDaExecucao.vue'
import { type Perfil, fluxos, tarefas as tarefasMock } from './mocks'
import { type OrigemPorFluxo, dataHora, origemDaTarefa } from './origem'
import { preencher, textos } from './textos'

import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'

definePageMeta({
  titulo: 'Origem da tarefa',
  descricao: 'A tarefa criada por fluxo diz de qual fluxo e de qual execução veio, e leva até eles quando quem vê pode abrir.',
  status: 'em-revisao',
  atualizado: '2026-12-03',
  tela: 'Tarefas Rápidas e execução do Spaceflow',
})

const t = useTextos(textos)
const idioma = useIdioma()
const toast = useToast()

/* ------------------------------------------------------------------ *
 * ANDAIME: estados, perfil e atalhos não fazem parte da proposta.     *
 * ------------------------------------------------------------------ */
type Estado = 'cheio' | 'vazio' | 'carregando' | 'erro' | 'hoje'
const estado = ref<Estado>('cheio')
const estados: { valor: Estado, rotulo: string }[] = [
  { valor: 'cheio', rotulo: 'Quadro cheio' },
  { valor: 'vazio', rotulo: 'Sem tarefas' },
  { valor: 'carregando', rotulo: 'Carregando' },
  { valor: 'erro', rotulo: 'Erro' },
  { valor: 'hoje', rotulo: 'Como é hoje' },
]
const comoEHoje = computed(() => estado.value === 'hoje')

const perfil = ref<Perfil>('admin')
const perfis: { valor: Perfil, rotulo: string }[] = [
  { valor: 'admin', rotulo: 'Administrador' },
  { valor: 'membro', rotulo: 'Membro do Suporte (sem acesso a alguns fluxos)' },
]

/** Atalhos para abrir direto cada caso do bloco Origem. */
const casos: { rotulo: string, tarefa: number, perfil?: Perfil, recolhida?: boolean }[] = [
  { rotulo: 'A do develop', tarefa: 16422 },
  { rotulo: 'Com item de origem', tarefa: 16430 },
  { rotulo: 'Sem acesso ao fluxo', tarefa: 16418, perfil: 'membro' },
  { rotulo: 'Fluxo apagado', tarefa: 16201 },
  { rotulo: 'Fora do histórico', tarefa: 15002 },
  { rotulo: 'Execução com erro', tarefa: 16399 },
  { rotulo: 'Criada à mão', tarefa: 16425 },
  { rotulo: 'Sidebar recolhida', tarefa: 16430, recolhida: true },
]

function abrirCaso(c: typeof casos[number]) {
  estado.value = 'cheio'
  tela.value = 'quadro'
  filtro.value = []
  if (c.perfil) perfil.value = c.perfil
  sidebarRecolhida.value = !!c.recolhida
  abrirTarefa(c.tarefa)
}

/* ----------------------------- estado da tela ----------------------------- */
const tela = ref<'quadro' | 'execucao'>('quadro')
const busca = ref('')
const filtro = ref<string[]>([])

const lista = computed<Task[]>(() => estado.value === 'vazio' ? [] : tarefasMock)

const origens = computed(() => new Map(lista.value.map(x => [x.id as number, origemDaTarefa(x, perfil.value)])))

/** "Fluxo de origem" em Filtros por campo: à mão e 1 opção por fluxo que tem tarefa sua. */
const opcoesDeOrigem = computed(() => {
  const ids = [...new Set(tarefasMock.map(x => origemDaTarefa(x, perfil.value)).filter(o => o?.tipo === 'fluxo').map(o => (o as OrigemPorFluxo).fluxoId))]
  return [
    { label: t.value.quadro.manuais, value: 'manual' },
    ...ids.map(id => ({ label: fluxos[id]!.name, value: String(id) })),
  ]
})

const filtrosAbertos = ref(false)
const camposDoFiltro = computed(() => [
  ...t.value.barra.campos.map((c, i) => ({ label: c, value: `campo-${i}`, proposta: false })),
  ...(comoEHoje.value ? [] : [{ label: t.value.barra.fluxoDeOrigem, value: 'origem', proposta: true }]),
])

const filtradas = computed(() => lista.value.filter((x) => {
  if (busca.value && !x.name.toLowerCase().includes(busca.value.toLowerCase())) return false
  if (!filtro.value.length || comoEHoje.value) return true
  const o = origens.value.get(x.id as number)
  if (o?.tipo === 'manual') return filtro.value.includes('manual')
  return o?.tipo === 'fluxo' && filtro.value.includes(String(o.fluxoId))
}))

const colunas = ['pending', 'working', 'blocked', 'completed'] as const
/* Cor e ícone de cada coluna, como no develop. */
const corDaColuna = { pending: 'bg-info/70', working: 'bg-warning/70', blocked: 'bg-error/70', completed: 'bg-success/70' } as const
const fundoDaColuna = { pending: 'to-info/10', working: 'to-warning/10', blocked: 'to-error/10', completed: 'to-success/10' } as const
const iconeDaColuna = { pending: 'i-lucide-circle-ellipsis', working: 'i-lucide-circle-dashed', blocked: 'i-lucide-circle-pause', completed: 'i-lucide-circle-check' } as const

function daColuna(c: typeof colunas[number]) {
  return filtradas.value.filter(x => x.status === c)
}

/* ------------------------------ painel e navegação ------------------------------ */
const painelAberto = ref(false)
/** Como no develop: a gaveta do quadro abre com a sidebar recolhida até a pessoa mexer nela. */
const sidebarRecolhida = ref(true)
const tarefaAberta = ref<Task | null>(null)
const origemAberta = computed(() => tarefaAberta.value ? origemDaTarefa(tarefaAberta.value, perfil.value) : null)

function abrirTarefa(id: number) {
  tarefaAberta.value = tarefasMock.find(x => x.id === id) ?? null
  painelAberto.value = !!tarefaAberta.value
}

function verExecucao() {
  painelAberto.value = false
  tela.value = 'execucao'
}

function voltarParaTarefa(id: number) {
  tela.value = 'quadro'
  abrirTarefa(id)
}

function avisarDestino(destino: string) {
  toast.add({ title: preencher(t.value.origem.abreEm, { destino }), icon: 'i-lucide-external-link', color: 'neutral' })
}

const execucaoAberta = computed(() => origemAberta.value?.tipo === 'fluxo' ? origemAberta.value : null)

const trilha = computed(() => {
  if (tela.value === 'execucao' && execucaoAberta.value) {
    const e = execucaoAberta.value
    // Proposta: nomes no lugar dos ids. Como é hoje: os ids.
    return comoEHoje.value
      ? [t.value.trilhaSpaceflows, String(e.fluxoId), t.value.trilhaExecucoes, String(e.execucaoId)]
      : [t.value.trilhaSpaceflows, e.fluxoNome, t.value.trilhaExecucoes, dataHora(e.execucaoInicio, idioma.value)]
  }
  return [t.value.trilhaTarefas, t.value.trilhaRapidas]
})

/* ------------------------------ carregando e erro ------------------------------ */
function tentarDeNovo() {
  estado.value = 'carregando'
  setTimeout(() => { estado.value = 'cheio' }, 900)
}
</script>

<template>
  <div>
    <CascaDoEnspace
      :t="t"
      :workspace="t.workspace"
      slug="atendimento"
      :ativo="tela === 'execucao' ? 'spaceflows' : 'rapidas'"
      :trilha="trilha"
    >
      <!-- ───────────────────────── Quadro ───────────────────────── -->
      <template v-if="tela === 'quadro'">
        <!-- Abas de visualização (cópia do develop) -->
        <div class="flex items-center gap-2 border-b border-default px-4 py-2">
          <UButton :label="t.quadro.aba" icon="i-lucide-clipboard-list" color="primary" variant="soft" size="sm" />
          <UButton :label="t.quadro.visualizar" icon="i-lucide-plus" color="neutral" variant="ghost" size="sm" />
        </div>

        <!-- Barra (cópia do develop) -->
        <div class="flex flex-wrap items-center gap-2 border-b border-default px-4 py-2">
          <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.quadro.buscar" size="sm" variant="ghost" class="w-56" />
          <UButton :label="t.barra.criadoEm" icon="i-lucide-calendar-plus" color="neutral" variant="ghost" size="sm" />
          <UButton :label="t.barra.todoPeriodo" icon="i-lucide-arrow-up-down" color="neutral" variant="ghost" size="sm" />
          <span class="ml-auto flex items-center gap-1">
            <UTooltip :text="t.barra.exportar"><UButton icon="i-lucide-file-down" color="neutral" variant="ghost" size="sm" :aria-label="t.barra.exportar" /></UTooltip>
            <UTooltip :text="t.barra.colunas"><UButton icon="i-lucide-columns-2" color="neutral" variant="ghost" size="sm" :aria-label="t.barra.colunas" /></UTooltip>
            <UTooltip :text="t.barra.arquivadas"><UButton icon="i-lucide-archive" color="neutral" variant="ghost" size="sm" :aria-label="t.barra.arquivadas" /></UTooltip>
            <UTooltip :text="t.barra.lixeira"><UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="sm" :aria-label="t.barra.lixeira" /></UTooltip>
            <UButton :label="t.barra.novaTarefa" icon="i-lucide-plus" color="primary" variant="soft" size="sm" />
            <UButton icon="i-lucide-chevron-up" color="neutral" variant="ghost" size="sm" aria-hidden="true" tabindex="-1" />
          </span>
        </div>
        <div class="flex items-center gap-2 border-b border-default px-4 py-2">
          <UChip :show="filtro.length > 0 && !comoEHoje" :text="filtro.length" size="xl">
            <UButton
              :label="t.barra.filtrosPorCampo"
              icon="i-lucide-sliders-horizontal"
              color="neutral"
              variant="ghost"
              size="sm"
              @click="filtrosAbertos = true"
            />
          </UChip>
        </div>

        <!-- Filtros por campo: gaveta à esquerda (cópia do develop, com o item da proposta) -->
        <USlideover
          v-model:open="filtrosAbertos"
          side="left"
          :title="t.barra.filtrosPorCampo"
          :description="t.barra.filtrosDescricao"
          :ui="{ content: 'max-w-sm' }"
        >
          <template #body>
            <UAccordion
              :items="camposDoFiltro"
              type="multiple"
              :default-value="filtro.length ? ['origem'] : []"
              :ui="{ trigger: 'text-sm' }"
            >
              <template #leading="{ item }">
                <UIcon v-if="item.proposta" name="i-lucide-workflow" class="size-4 text-primary" />
              </template>
              <template #body="{ item }">
                <UCheckboxGroup
                  v-if="item.value === 'origem'"
                  v-model="filtro"
                  :items="opcoesDeOrigem"
                  :legend="t.barra.fluxoDeOrigem"
                  :ui="{ legend: 'sr-only' }"
                  class="pb-1"
                />
                <p v-else class="text-xs text-dimmed">
                  {{ t.form.porFavorSelecione }}
                </p>
              </template>
            </UAccordion>
          </template>
          <template #footer>
            <UButton :label="t.barra.limpar" color="neutral" variant="outline" :disabled="!filtro.length" @click="filtro = []" />
          </template>
        </USlideover>

        <!-- Erro -->
        <div v-if="estado === 'erro'" class="flex flex-1 items-start justify-center p-10">
          <UAlert
            icon="i-lucide-cloud-off"
            color="error"
            variant="subtle"
            :title="t.erro.titulo"
            :description="t.erro.descricao"
            class="max-w-lg"
            :actions="[{ label: t.erro.tentar, color: 'error', variant: 'solid', onClick: tentarDeNovo }]"
          />
        </div>

        <!-- Vazio com filtro: diz por quê e como sair -->
        <div v-else-if="estado !== 'carregando' && !filtradas.length" class="px-5 pt-4">
          <UAlert
            icon="i-lucide-filter"
            color="neutral"
            variant="subtle"
            :title="t.vazio.titulo"
            :description="t.vazio.descricao"
            :actions="filtro.length ? [{ label: t.vazio.limpar, color: 'neutral', variant: 'outline', onClick: () => { filtro = [] } }] : []"
          />
        </div>

        <!-- Colunas (cópia do develop) -->
        <div v-if="estado !== 'erro'" class="flex min-h-0 flex-1 gap-6 overflow-x-auto p-3">
          <section
            v-for="(c, ci) in colunas"
            :key="c"
            class="flex h-full min-h-[34rem] w-[19rem] shrink-0 flex-col p-2"
            :aria-label="t.quadro.colunas[c]"
          >
            <UCard
              class="flex h-full min-h-0 flex-1 flex-col bg-linear-to-tr via-default/30 shadow-md"
              :class="fundoDaColuna[c]"
              :ui="{ root: 'flex h-full min-h-0 flex-1 flex-col divide-y-0', header: 'shrink-0 p-1.5 sm:px-1.5', body: 'flex min-h-0 flex-1 flex-col overflow-y-auto p-0 sm:p-1' }"
            >
              <template #header>
                <div class="flex w-full items-center justify-between gap-2 px-1">
                  <span class="flex min-w-0 items-center gap-1.5">
                    <UIcon :name="iconeDaColuna[c]" class="size-5 shrink-0" />
                    <span class="truncate p-0.5">{{ estado === 'carregando' ? '' : daColuna(c).length }} {{ t.quadro.colunas[c] }}</span>
                  </span>
                  <span class="size-2 rounded-full" :class="corDaColuna[c]" />
                </div>
              </template>

              <template v-if="estado === 'carregando'">
                <USkeleton v-for="n in 2" :key="n" class="mx-2 my-1.5 h-48 rounded-lg" />
              </template>
              <template v-else-if="daColuna(c).length">
                <CartaoDeTarefa
                  v-for="(x, i) in daColuna(c)"
                  :key="x.id"
                  :t="t"
                  :idioma="idioma"
                  :tarefa="x"
                  :origem="origens.get(x.id as number) ?? null"
                  :como-e-hoje="comoEHoje"
                  :atraso="ci * 60 + i * 40"
                  @abrir="abrirTarefa(x.id as number)"
                />
              </template>
              <p v-else class="m-auto text-sm text-dimmed">
                {{ t.quadro.nenhumResultado }}
              </p>
            </UCard>
          </section>
        </div>

        <!-- Rodapé (cópia do develop) -->
        <div class="flex items-center justify-between gap-3 border-t border-default px-5 py-2">
          <p class="text-sm text-muted">
            {{ preencher(t.quadro.mostrando, { n: filtradas.length }) }}
          </p>
          <span class="flex items-center gap-2">
            <USelect :model-value="t.barra.porPagina" :items="[t.barra.porPagina]" size="sm" class="w-40" />
            <UPagination :page="1" :total="filtradas.length" :items-per-page="500" show-edges size="sm" />
          </span>
        </div>
      </template>

      <!-- ───────────────────────── Execução ───────────────────────── -->
      <VisaoDaExecucao
        v-else-if="execucaoAberta && tarefaAberta"
        :t="t"
        :idioma="idioma"
        :origem="execucaoAberta"
        :tarefa="tarefaAberta"
        :como-e-hoje="comoEHoje"
        @abrir-tarefa="voltarParaTarefa"
        @voltar="tela = 'quadro'"
      />

      <!-- ANDAIME: espaço para a barra do protótipo não cobrir o fim da tela -->
      <div class="h-24 shrink-0" aria-hidden="true" />
    </CascaDoEnspace>

    <PainelDaTarefa
      v-if="tarefaAberta"
      v-model:open="painelAberto"
      v-model:recolhida="sidebarRecolhida"
      :t="t"
      :idioma="idioma"
      :tarefa="tarefaAberta"
      :origem="origemAberta"
      :como-e-hoje="comoEHoje"
      @abrir-fluxo="avisarDestino(`/workflows/${$event}`)"
      @ver-execucao="verExecucao"
      @abrir-item="avisarDestino(`/types/.../items/${$event}`)"
    />

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 pt-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo · estado</span>
        <UButton
          v-for="e in estados"
          :key="e.valor"
          :label="e.rotulo"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="estado === e.valor ? 'primary' : 'neutral'"
          :variant="estado === e.valor ? 'solid' : 'subtle'"
          @click="estado = e.valor"
        />
        <span class="ml-3 mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Ver como</span>
        <UButton
          v-for="p in perfis"
          :key="p.valor"
          :label="p.rotulo"
          size="xs"
          :color="perfil === p.valor ? 'primary' : 'neutral'"
          :variant="perfil === p.valor ? 'solid' : 'subtle'"
          @click="perfil = p.valor"
        />

        <ControlesDePrototipo class="ml-auto" />

        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/origem-da-tarefa"
          />
        </span>
      </div>
      <div class="flex flex-wrap items-center gap-2 px-4 pb-3 pt-2">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Abrir o caso</span>
        <UButton
          v-for="c in casos"
          :key="c.rotulo"
          :label="c.rotulo"
          size="xs"
          color="neutral"
          variant="outline"
          class="transition-transform hover:-translate-y-0.5"
          @click="abrirCaso(c)"
        />
      </div>
    </div>
  </div>
</template>
