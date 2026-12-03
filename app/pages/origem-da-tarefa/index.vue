<script setup lang="ts">
/**
 * Origem da tarefa: de qual fluxo e de qual execução a tarefa veio.
 *
 * A proposta mexe em 5 lugares, todos para quem recebe a tarefa:
 *  1. o selo do fluxo no cartão do quadro;
 *  2. o filtro "Origem" na barra do quadro;
 *  3. a linha e o bloco Origem no detalhe da tarefa;
 *  4. o Logs de Auditoria com o fluxo como autor;
 *  5. o caminho inverso: na execução, o nó Tarefa leva à tarefa criada.
 * O resto é a tela de develop copiada. Dado: `mocks.ts`, tipado pelo schema real.
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'
import type { SelectMenuItem } from '@nuxt/ui'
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
const casos: { rotulo: string, tarefa: number, perfil?: Perfil }[] = [
  { rotulo: 'A do develop', tarefa: 16422 },
  { rotulo: 'Com item de origem', tarefa: 16430 },
  { rotulo: 'Sem acesso ao fluxo', tarefa: 16418, perfil: 'membro' },
  { rotulo: 'Fluxo apagado', tarefa: 16201 },
  { rotulo: 'Fora do histórico', tarefa: 15002 },
  { rotulo: 'Execução com erro', tarefa: 16399 },
  { rotulo: 'Criada à mão', tarefa: 16425 },
]

function abrirCaso(c: typeof casos[number]) {
  estado.value = 'cheio'
  tela.value = 'quadro'
  filtro.value = 'todas'
  if (c.perfil) perfil.value = c.perfil
  abrirTarefa(c.tarefa)
}

/* ----------------------------- estado da tela ----------------------------- */
const tela = ref<'quadro' | 'execucao'>('quadro')
const busca = ref('')
const filtro = ref<string>('todas')

const lista = computed<Task[]>(() => estado.value === 'vazio' ? [] : tarefasMock)

const origens = computed(() => new Map(lista.value.map(x => [x.id as number, origemDaTarefa(x, perfil.value)])))

/** Itens do filtro: todas, à mão e 1 por fluxo que tem tarefa sua. */
const opcoesDoFiltro = computed<SelectMenuItem[][]>(() => {
  const ids = [...new Set(tarefasMock.map(x => origemDaTarefa(x, perfil.value)).filter(o => o?.tipo === 'fluxo').map(o => (o as OrigemPorFluxo).fluxoId))]
  return [
    [
      { label: t.value.quadro.todas, value: 'todas', icon: 'i-lucide-layers' },
      { label: t.value.quadro.manuais, value: 'manual', icon: 'i-lucide-pen-line' },
    ],
    [
      { type: 'label', label: t.value.quadro.grupoFluxos },
      ...ids.map(id => ({ label: fluxos[id]!.name, value: String(id), icon: 'i-lucide-workflow' })),
    ],
  ]
})

const rotuloDoFiltro = computed(() => {
  if (filtro.value === 'todas') return t.value.quadro.todas
  if (filtro.value === 'manual') return t.value.quadro.manuais
  return fluxos[Number(filtro.value)]?.name ?? ''
})

const filtradas = computed(() => lista.value.filter((x) => {
  if (busca.value && !x.name.toLowerCase().includes(busca.value.toLowerCase())) return false
  if (filtro.value === 'todas' || comoEHoje.value) return true
  const o = origens.value.get(x.id as number)
  if (filtro.value === 'manual') return o?.tipo === 'manual'
  return o?.tipo === 'fluxo' && String(o.fluxoId) === filtro.value
}))

const colunas = ['pending', 'working', 'blocked', 'completed'] as const
const corDaColuna = { pending: 'bg-info', working: 'bg-warning', blocked: 'bg-error', completed: 'bg-success' } as const
const iconeDaColuna = { pending: 'i-lucide-circle-ellipsis', working: 'i-lucide-circle-dashed', blocked: 'i-lucide-circle-pause', completed: 'i-lucide-circle-check' } as const

function daColuna(c: typeof colunas[number]) {
  return filtradas.value.filter(x => x.status === c)
}

/* ------------------------------ painel e navegação ------------------------------ */
const painelAberto = ref(false)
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

        <!-- Barra: busca (cópia) e o filtro Origem (proposta) -->
        <div class="flex flex-wrap items-center gap-2 border-b border-default px-4 py-2">
          <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.quadro.buscar" size="sm" variant="ghost" class="w-64" />
          <USelectMenu
            v-if="!comoEHoje"
            v-model="filtro"
            :items="opcoesDoFiltro"
            value-key="value"
            :search-input="false"
            size="sm"
            icon="i-lucide-git-fork"
            class="w-72"
            :aria-label="t.quadro.origem"
            :ui="{ content: 'min-w-80' }"
          >
            <template #default>
              <span class="truncate">
                <span class="text-muted">{{ t.quadro.origem }}:</span>
                {{ rotuloDoFiltro }}
              </span>
            </template>
          </USelectMenu>
        </div>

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

        <!-- Colunas -->
        <div v-else class="flex min-h-0 flex-1 gap-3 overflow-x-auto p-4">
          <section
            v-for="(c, ci) in colunas"
            :key="c"
            class="flex min-h-0 w-72 shrink-0 flex-col rounded-lg border border-default bg-elevated/40"
            :aria-label="t.quadro.colunas[c]"
          >
            <header class="flex items-center gap-2 px-3 py-2.5 text-sm">
              <UIcon :name="iconeDaColuna[c]" class="size-4 text-muted" />
              <span class="font-medium text-highlighted">{{ estado === 'carregando' ? '' : daColuna(c).length }} {{ t.quadro.colunas[c] }}</span>
              <span class="ml-auto size-2 rounded-full" :class="corDaColuna[c]" />
            </header>

            <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
              <template v-if="estado === 'carregando'">
                <USkeleton v-for="n in 2" :key="n" class="h-24 w-full rounded-lg" />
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
              <p v-else class="m-auto text-xs text-dimmed">
                {{ t.quadro.nenhumResultado }}
              </p>
            </div>
          </section>
        </div>

        <!-- Vazio com filtro: diz por quê e como sair -->
        <div v-if="estado !== 'erro' && estado !== 'carregando' && !filtradas.length" class="px-4 pb-4">
          <UAlert
            icon="i-lucide-filter"
            color="neutral"
            variant="subtle"
            :title="t.vazio.titulo"
            :description="t.vazio.descricao"
            :actions="filtro !== 'todas' ? [{ label: t.vazio.limpar, color: 'neutral', variant: 'outline', onClick: () => { filtro = 'todas' } }] : []"
          />
        </div>

        <p class="border-t border-default px-4 py-2 text-xs text-muted">
          {{ preencher(t.quadro.mostrando, { n: filtradas.length }) }}
        </p>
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
          :key="c.tarefa"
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
