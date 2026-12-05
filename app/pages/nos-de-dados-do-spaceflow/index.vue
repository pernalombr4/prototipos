<script setup lang="ts">
/**
 * Nós de dados no Spaceflow: buscar vários itens, percorrer a lista, datas com fuso, operações de tarefas, acesso e
 * anexo no Atualizar e uma execução por item de cada vez.
 *
 * A demanda: os fluxos usam nós HTTP para a própria API do ENSPACE e para um serviço de data de fora. A pesquisa
 * (PESQUISA.md) mostrou como o n8n e os outros construtores fazem isso sem HTTP.
 *
 * As 7 telas validadas, todas no editor do fluxo (Configurações › Estrutura › Spaceflow › fluxo):
 *  1. a área de montagem como é hoje ou com a proposta (o andaime alterna);
 *  2. Operações CRUD › Ler vários itens;
 *  3. Iterador;
 *  4. a aba ENTRADA de qualquer nó, com Agora, Hoje e as funções;
 *  5. Operações de tarefas (rodada 4: era "Tarefas do item");
 *  6. Operações CRUD › Atualizar, com Acesso ao item e o anexo;
 *  7. a seção EXECUÇÃO no painel do fluxo;
 *  8. a execução do fluxo (rodada 6), pela aba Execuções: o alerta do nó que não gravou tudo.
 *
 * Tudo em memória. Recarregar volta ao começo.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import EditorDoSpaceflow from './_EditorDoSpaceflow.vue'
import PainelDoNo from './_PainelDoNo.vue'
import NoBuscar from './_NoBuscar.vue'
import NoIterador from './_NoIterador.vue'
import NoTarefas from './_NoTarefas.vue'
import NoAtualizar from './_NoAtualizar.vue'
import ExecucaoDoFluxo from './_ExecucaoDoFluxo.vue'
import type { ChaveDoFluxo, Painel } from './mocks'
import { atualizarDoEncerramento, atualizarDosLembretes, buscaDosLembretes, buscar, desenhos, execucoes, FUSO, iteradorDosLembretes, tarefasDoEncerramento, workspace } from './mocks'
import { textos } from './textos'

definePageMeta({
  titulo: 'Nós de dados no Spaceflow',
  descricao: 'Buscar vários itens, percorrer a lista, Agora e Hoje com fuso, operações de tarefas, acesso, anexo, esvaziar e lista no Atualizar, uma execução por item e alerta na execução: o fluxo de lembretes cai de 20 nós, 3 HTTP, para 8 nós sem HTTP.',
  status: 'em-revisao',
  atualizado: '2026-12-05',
  tela: 'Spaceflow › editor do fluxo, paleta, painéis dos nós e execução',
})

const t = useTextos(textos)

/* ------------------------------------------------------------------ *
 * ANDAIME: fluxo, versão e nó aberto. Não é proposta.                 *
 * ------------------------------------------------------------------ */
type Versao = 'hoje' | 'proposta'
const fluxo = ref<ChaveDoFluxo>('lembretes')
const versao = ref<Versao>('proposta')
const destacarHttp = ref(true)
const paleta = ref(false)

/* Configuração do fluxo (tela 7) */
const fuso = ref(FUSO)
const porItem = ref(true)
const novoDisparo = ref<'esperar' | 'ignorar'>('esperar')

/* Configuração dos nós */
const busca = ref(buscaDosLembretes())
const iterador = ref(iteradorDosLembretes())
const tarefas = ref(tarefasDoEncerramento())
const atualizar = ref(atualizarDoEncerramento())
const atualizarLembrete = ref(atualizarDosLembretes())

/* Aba do editor e execução aberta (tela 8) */
const abaDoEditor = ref<'editor' | 'execucoes'>('editor')
const execucaoAberta = ref<number | null>(null)
const execucao = computed(() => execucaoAberta.value === null ? null : execucoes[fluxo.value].find(e => e.id === execucaoAberta.value) ?? null)
watch([fluxo, versao], () => {
  execucaoAberta.value = null
  if (versao.value === 'hoje') abaDoEditor.value = 'editor'
})
const trilha = computed(() => execucao.value
  ? [t.value.trilha.spaceflows, desenhos[fluxo.value].proposta.id, t.value.trilha.execucoes, execucao.value.id]
  : [t.value.trilha.configuracoes, t.value.trilha.dados, t.value.trilha.spaceflows, desenhos[fluxo.value].proposta.id])

const resultado = computed(() => buscar(busca.value))
const titulosDaBusca = computed(() => resultado.value.itens.map(p => p.data.titulo))

/* Painel aberto */
const painel = ref<Painel | null>(null)
const aberto = ref(false)
const painelInicial = ref<'nenhum' | 'entrada' | 'saida'>('nenhum')

function abrir(p: Painel, lado: 'nenhum' | 'entrada' | 'saida' = 'nenhum') {
  aberto.value = false
  execucaoAberta.value = null
  abaDoEditor.value = 'editor'
  nextTick(() => {
    painel.value = p
    painelInicial.value = lado
    if (p === 'tarefas' || p === 'atualizar') fluxo.value = 'encerramento'
    if (p === 'buscar' || p === 'iterador' || p === 'atualizarLembrete') fluxo.value = 'lembretes'
    if (versao.value === 'hoje') versao.value = 'proposta'
    aberto.value = true
  })
}

/* O título do modal é o tipo do nó (como na paleta), não o nome dado a ele: diz de cara que nó é.
 * No CRUD, o tipo leva a ação: "Operações CRUD › Ler vários itens". */
const molduras = computed(() => {
  const s = t.value.nos.saidas
  const crud = (acao: 'lerVarios' | 'atualizar') => `${t.value.paleta.nos.crud!.t} › ${t.value.crud.acoes[acao]}`
  return {
    buscar: {
      titulo: crud('lerVarios'), icone: 'i-lucide-database', fluxo: 'lembretes' as const,
      saidas: [{ nome: s.encontrou, cor: 'success' as const }, { nome: s.naoEncontrou, cor: 'error' as const }],
      variaveis: [
        { nome: t.value.buscar.variaveis.itens, icone: 'i-lucide-list' },
        { nome: t.value.buscar.variaveis.quantidade, icone: 'i-lucide-hash' },
        { nome: t.value.buscar.variaveis.primeiro, icone: 'i-lucide-file' },
      ],
    },
    iterador: {
      titulo: t.value.paleta.nos.iterador!.t, icone: 'i-lucide-list', fluxo: 'lembretes' as const,
      saidas: [{ nome: s.cadaItem, cor: 'success' as const }, { nome: s.terminou, cor: 'info' as const }],
      variaveis: (['item', 'posicao', 'total', 'comErro', 'deFora'] as const).map(k => ({ nome: t.value.iterador.variaveis[k], icone: k === 'item' ? 'i-lucide-file' : k === 'posicao' || k === 'total' ? 'i-lucide-hash' : 'i-lucide-list' })),
    },
    tarefas: (() => {
      /* Como no CRUD de itens: o título leva a operação ("Operações de tarefas › Excluir"). */
      const op = tarefas.value.operacao
      const v = t.value.tarefas.variaveis
      return {
        titulo: `${t.value.paleta.nos.operacoesDeTarefas!.t} › ${t.value.tarefas.operacoes[op].label}`, icone: 'i-lucide-list-checks', fluxo: 'encerramento' as const,
        saidas: op === 'lerVarias' ? [{ nome: s.encontrou, cor: 'success' as const }, { nome: s.naoEncontrou, cor: 'error' as const }] : [],
        variaveis: [
          { nome: v.tarefas, icone: 'i-lucide-list' },
          { nome: v.quantidade, icone: 'i-lucide-hash' },
          op === 'lerVarias' ? { nome: v.primeira, icone: 'i-lucide-square-check' } : { nome: v.recusadas, icone: 'i-lucide-list-x' },
        ],
      }
    })(),
    atualizar: { titulo: crud('atualizar'), icone: 'i-lucide-database', fluxo: 'encerramento' as const, saidas: [], variaveis: [{ nome: t.value.variaveis.item, icone: 'i-lucide-file' }] },
    atualizarLembrete: { titulo: crud('atualizar'), icone: 'i-lucide-database', fluxo: 'lembretes' as const, saidas: [], variaveis: [{ nome: t.value.variaveis.item, icone: 'i-lucide-file' }] },
  } satisfies Record<Painel, unknown>
})
const moldura = computed(() => painel.value ? molduras.value[painel.value] : null)

const opcoesDeNo = computed(() => [
  { value: 'buscar', label: '2. Ler vários itens (Buscar pendências)' },
  { value: 'iterador', label: '3. Iterador (Para cada pendência)' },
  { value: 'variaveis', label: '4. Variáveis: Agora, Hoje e funções' },
  { value: 'tarefas', label: '5. Operações de tarefas' },
  { value: 'atualizar', label: '6. Atualizar com acesso e anexo' },
  { value: 'atualizarLembrete', label: 'Atualizar dentro da volta' },
  { value: 'execucao', label: '8. Execução com alerta (Encerramento)' },
  { value: 'execucaoLembretes', label: 'Execução dos lembretes (Ler vários e Iterador)' },
])
function abrirPeloAndaime(v: string) {
  if (v === 'variaveis') abrir('atualizarLembrete', 'entrada')
  else if (v === 'execucao' || v === 'execucaoLembretes') {
    aberto.value = false
    fluxo.value = v === 'execucao' ? 'encerramento' : 'lembretes'
    versao.value = 'proposta'
    nextTick(() => {
      abaDoEditor.value = 'execucoes'
      execucaoAberta.value = execucoes[fluxo.value][0]!.id
    })
  }
  else abrir(v as Painel)
}

function reiniciar() {
  aberto.value = false
  execucaoAberta.value = null
  abaDoEditor.value = 'editor'
  fluxo.value = 'lembretes'
  versao.value = 'proposta'
  destacarHttp.value = true
  paleta.value = false
  fuso.value = FUSO
  porItem.value = true
  novoDisparo.value = 'esperar'
  busca.value = buscaDosLembretes()
  iterador.value = iteradorDosLembretes()
  tarefas.value = tarefasDoEncerramento()
  atualizar.value = atualizarDoEncerramento()
  atualizarLembrete.value = atualizarDosLembretes()
}
</script>

<template>
  <div>
    <CascaDoEnspace
      :t="t"
      :workspace="workspace.nome"
      :slug="workspace.slug"
      ativo="spaceflow"
      :trilha="trilha"
    >
      <div class="flex min-h-0 flex-1 flex-col pb-14">
        <ExecucaoDoFluxo v-if="execucao" :t="t" :fluxo="fluxo" :execucao="execucao" />
        <EditorDoSpaceflow
          v-else
          v-model:aba="abaDoEditor"
          v-model:fuso="fuso"
          v-model:por-item="porItem"
          v-model:novo-disparo="novoDisparo"
          v-model:paleta="paleta"
          :t="t"
          :fluxo="fluxo"
          :versao="versao"
          :destacar-http="destacarHttp"
          @abrir="p => abrir(p)"
          @abrir-execucao="id => (execucaoAberta = id)"
        />
      </div>
    </CascaDoEnspace>

    <PainelDoNo
      v-if="moldura"
      v-model:open="aberto"
      :t="t"
      :titulo="moldura.titulo"
      :icone="moldura.icone"
      :fuso="t.fluxo.fusos[fuso] ?? fuso"
      :fluxo="moldura.fluxo"
      :dentro-do-laco="painel === 'atualizarLembrete'"
      :antes-da-busca="painel === 'buscar'"
      :quantidade="resultado.total"
      :titulos-da-busca="titulosDaBusca"
      :saidas="moldura.saidas"
      :variaveis-de-saida="moldura.variaveis"
      :painel-inicial="painelInicial"
    >
      <NoBuscar v-if="painel === 'buscar'" v-model:config="busca" :t="t" />
      <NoIterador v-else-if="painel === 'iterador'" v-model:config="iterador" :t="t" />
      <NoTarefas v-else-if="painel === 'tarefas'" v-model:config="tarefas" :t="t" />
      <NoAtualizar v-else-if="painel === 'atualizar'" v-model:config="atualizar" :t="t" />
      <NoAtualizar v-else-if="painel === 'atualizarLembrete'" v-model:config="atualizarLembrete" :t="t" />
    </PainelDoNo>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo · fluxo</span>
        <UButton
          v-for="f in ([{ v: 'lembretes', r: 'Lembretes semanais' }, { v: 'encerramento', r: 'Encerramento' }] as const)"
          :key="f.v"
          :label="f.r"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="fluxo === f.v ? 'primary' : 'neutral'"
          :variant="fluxo === f.v ? 'solid' : 'subtle'"
          @click="fluxo = f.v"
        />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <UButton
          v-for="o in ([{ v: 'hoje', r: 'Como é hoje' }, { v: 'proposta', r: 'Proposta' }] as const)"
          :key="o.v"
          :label="o.r"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="versao === o.v ? 'primary' : 'neutral'"
          :variant="versao === o.v ? 'solid' : 'subtle'"
          @click="versao = o.v"
        />
        <USwitch v-model="destacarHttp" size="sm" label="Destacar nós HTTP" class="ml-1" />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <USelect :model-value="undefined" :items="opcoesDeNo" placeholder="Abrir um nó..." size="xs" class="w-64" aria-label="Abrir um nó" @update:model-value="v => abrirPeloAndaime(v as string)" />
        <UButton label="Reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/nos-de-dados-do-spaceflow"
          />
        </span>
      </div>
    </div>
  </div>
</template>
