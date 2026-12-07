<script setup lang="ts">
/**
 * Nó "Gerar documento" no Spaceflow, com a chancela dentro dele.
 *
 * A demanda: o nó do grupo Documentação está "Em Breve". Ele precisa gerar PDF, DOCX e XLSX a partir de modelo
 * e dados, e trazer a chancela do fluxo antigo (tarefa Gerar PDF + Inserir Chancela) como mínimo viável.
 *
 * As 2 telas da jornada:
 *  1. Configurações › Estrutura › Spaceflow › fluxo › paleta › Gerar documento: o modal do nó;
 *  2. Tarefas › Rápidas: a tarefa que o modo Manual cria, com o documento, Aprovar (ou Chancelar) e Rejeitar.
 *
 * Modo de execução (Automático ou Manual) e Inserir chancela são 2 chaves independentes (rodada 2).
 *
 * Rodada 9 (2026-12-07): a 3ª tela, Configurações › Chancelas, com o cadastro de chancelas do workspace. O modelo e a
 * chancela do nó são fixos, por variável ou escolhidos por quem revisa, e a chancela pode ir só na última página.
 *
 * Tudo em memória. Recarregar volta ao começo.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import EditorDoSpaceflow from './_EditorDoSpaceflow.vue'
import ModalDoDocumento from './_ModalDoDocumento.vue'
import TarefaDeRevisao from './_TarefaDeRevisao.vue'
import ChancelasDoWorkspace from './_ChancelasDoWorkspace.vue'
import type { ConfiguracaoDoDocumento } from './mocks'
import { configuracaoAutomatica, configuracaoComModelo, configuracaoDaPlanilha, configuracaoDoContrato, configuracaoDoRelatorio, configuracaoEscolhaNaRevisao, configuracaoNova, configuracaoPorVariavel, configuracaoSemChancela, chancelaPorMembro, fluxo, pessoas, variaveisDoGatilho, workspace } from './mocks'
import { errosDe, resumoDe } from './documento'
import { textos } from './textos'

definePageMeta({
  titulo: 'Nó Gerar documento com chancela',
  descricao: 'O nó de documentos do Spaceflow sai do "Em Breve": gera PDF, DOCX ou XLSX de um modelo ou de uma lista de itens e aplica a chancela, no automático ou depois da revisão de uma pessoa.',
  status: 'em-revisao',
  atualizado: '2026-12-07',
  tela: 'Spaceflow › nó Gerar documento e Tarefas Rápidas',
})

const t = useTextos(textos)

/* ------------------------------------------------------------------ *
 * ANDAIME: tela, versão e cenário. Não é proposta.                    *
 * ------------------------------------------------------------------ */
type Tela = 'editor' | 'tarefa' | 'chancelas'
type Versao = 'hoje' | 'proposta'
type Cenario = 'novo' | 'contrato' | 'semChancela' | 'automatico' | 'porVariavel' | 'escolhaNaRevisao' | 'planilha' | 'relatorio' | 'semModelo' | 'erro'
type Revisor = 'comChancela' | 'semChancela'

const tela = ref<Tela>('editor')
const versao = ref<Versao>('proposta')
const cenario = ref<Cenario>('contrato')
const quemRevisa = ref<Revisor>('comChancela')
const cenarios: { valor: Cenario, rotulo: string }[] = [
  { valor: 'novo', rotulo: 'Estado inicial (nó novo)' },
  { valor: 'contrato', rotulo: 'Manual, com chancela' },
  { valor: 'semChancela', rotulo: 'Manual, sem chancela' },
  { valor: 'automatico', rotulo: 'Automático, com chancela' },
  { valor: 'porVariavel', rotulo: 'Automático, modelo e chancela por variável' },
  { valor: 'escolhaNaRevisao', rotulo: 'Manual, quem revisa escolhe modelo e chancela' },
  { valor: 'planilha', rotulo: 'Automático, planilha de itens' },
  { valor: 'relatorio', rotulo: 'Automático, relatório de itens em PDF' },
  { valor: 'semModelo', rotulo: 'Categoria sem modelo' },
  { valor: 'erro', rotulo: 'Salvar incompleto' },
]

function configDo(c: Cenario): ConfiguracaoDoDocumento {
  if (c === 'contrato') return configuracaoDoContrato()
  if (c === 'automatico') return configuracaoAutomatica()
  if (c === 'porVariavel') return configuracaoPorVariavel()
  if (c === 'escolhaNaRevisao') return configuracaoEscolhaNaRevisao()
  if (c === 'planilha') return configuracaoDaPlanilha()
  if (c === 'relatorio') return configuracaoDoRelatorio()
  if (c === 'semChancela') return configuracaoSemChancela()
  if (c === 'semModelo' || c === 'erro') return configuracaoComModelo()
  return configuracaoNova()
}

const config = ref<ConfiguracaoDoDocumento>(configuracaoDoContrato())
const comNo = ref(true)
const paleta = ref(false)
const modalAberto = ref(false)

function abrirNo() {
  modalAberto.value = false
  nextTick(() => { modalAberto.value = true })
}

function aplicar() {
  modalAberto.value = false
  config.value = configDo(cenario.value)
  if (versao.value === 'hoje' || cenario.value === 'novo') {
    comNo.value = false
    paleta.value = true
    return
  }
  comNo.value = true
  paleta.value = false
  if (tela.value === 'editor') nextTick(() => { modalAberto.value = true })
}
watch([versao, cenario], aplicar)
onMounted(() => setTimeout(() => { modalAberto.value = true }, 500))

function adicionarNo() {
  comNo.value = true
  paleta.value = false
  setTimeout(() => { modalAberto.value = true }, 350)
}

const resumo = computed(() => resumoDe(config.value, t.value))
const estado = computed<'ok' | 'modificado' | 'erro'>(() => errosDe(config.value).length ? 'erro' : 'modificado')

/** A tarefa só existe no modo Manual; fora dele, a tela usa o caso do contrato com chancela. */
const configDaTarefa = computed(() => config.value.mode === 'manual' ? config.value : configuracaoDoContrato())
const revisor = computed(() => quemRevisa.value === 'semChancela'
  ? pessoas.find(p => !p.custom_seal)!
  : pessoas.find(p => p.id === configDaTarefa.value.review.assignee) ?? pessoas[0]!)

const tarefa = ref<InstanceType<typeof TarefaDeRevisao> | null>(null)

/** O menu lateral leva às 3 telas da jornada. */
function irPeloMenu(chave: string) {
  if (chave === 'spaceflow') irPara('editor')
  else if (chave === 'rapidas') irPara('tarefa')
  else if (chave === 'chancelas') irPara('chancelas')
}

function irPara(t: Tela) {
  tela.value = t
  modalAberto.value = false
  if (t === 'editor' && comNo.value) setTimeout(() => { modalAberto.value = true }, 300)
}

function reiniciar() {
  tela.value = 'editor'
  versao.value = 'proposta'
  cenario.value = 'contrato'
  quemRevisa.value = 'comChancela'
  aplicar()
}
</script>

<template>
  <div>
    <CascaDoEnspace
      :t="t"
      :workspace="workspace.nome"
      :slug="workspace.slug"
      :ativo="tela === 'editor' ? 'spaceflow' : tela === 'chancelas' ? 'chancelas' : 'rapidas'"
      :trilha="tela === 'editor' ? [t.trilha.configuracoes, t.trilha.dados, t.trilha.spaceflows, fluxo.id] : tela === 'chancelas' ? [t.trilha.configuracoes, t.trilha.chancelas] : [t.trilha.tarefas, t.trilha.rapidas]"
      @ir="irPeloMenu"
    >
      <EditorDoSpaceflow
        v-if="tela === 'editor'"
        v-model:paleta="paleta"
        :t="t"
        :versao="versao"
        :com-no="comNo"
        :config="config"
        :resumo="resumo"
        :estado="estado"
        @abrir-no="abrirNo"
        @adicionar-no="adicionarNo"
      />
      <ChancelasDoWorkspace v-else-if="tela === 'chancelas'" :t="t" />
      <TarefaDeRevisao
        v-else
        ref="tarefa"
        :key="`${cenario}-${quemRevisa}-${configDaTarefa.review.assignee}-${configDaTarefa.seal.enabled}`"
        :t="t"
        :config="configDaTarefa"
        :revisor="revisor"
      />
    </CascaDoEnspace>

    <ModalDoDocumento
      :key="cenario"
      v-model:open="modalAberto"
      v-model:config="config"
      :t="t"
      :variaveis="variaveisDoGatilho"
      :sem-modelo="cenario === 'semModelo'"
      :validar-ao-abrir="cenario === 'erro'"
      @gerenciar-chancelas="irPara('chancelas')"
    />

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo · tela</span>
        <UButton
          v-for="o in ([{ v: 'editor', r: 'Nó no fluxo' }, { v: 'tarefa', r: 'Tarefa de quem revisa' }, { v: 'chancelas', r: 'Cadastro de chancelas' }] as const)"
          :key="o.v"
          :label="o.r"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="tela === o.v ? 'primary' : 'neutral'"
          :variant="tela === o.v ? 'solid' : 'subtle'"
          @click="irPara(o.v)"
        />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <template v-if="tela === 'editor'">
          <UButton
            v-for="v in (['hoje', 'proposta'] as const)"
            :key="v"
            :label="v === 'hoje' ? 'Como é hoje' : 'Proposta'"
            size="xs"
            class="transition-transform hover:-translate-y-0.5"
            :color="versao === v ? 'primary' : 'neutral'"
            :variant="versao === v ? 'solid' : 'subtle'"
            @click="versao = v"
          />
          <template v-if="versao === 'proposta'">
            <USelect
              v-model="cenario"
              :items="cenarios.map(c => ({ value: c.valor, label: c.rotulo }))"
              size="xs"
              class="w-52"
              aria-label="Cenário"
            />
            <UButton label="Abrir o nó" icon="i-lucide-mouse-pointer-click" size="xs" color="neutral" variant="outline" :disabled="!comNo" @click="abrirNo" />
          </template>
        </template>
        <template v-else-if="tela === 'tarefa'">
          <UButton
            v-for="c in ([{ v: 'contrato', l: 'Nó com chancela' }, { v: 'semChancela', l: 'Nó sem chancela' }, { v: 'escolhaNaRevisao', l: 'Quem revisa escolhe' }] as const)"
            :key="c.v"
            :label="c.l"
            size="xs"
            class="transition-transform hover:-translate-y-0.5"
            :color="cenario === c.v ? 'primary' : 'neutral'"
            :variant="cenario === c.v ? 'solid' : 'subtle'"
            @click="cenario = c.v"
          />
          <USeparator v-if="configDaTarefa.seal.enabled && configDaTarefa.seal.type === 'user'" orientation="vertical" class="mx-1 h-5" />
          <UButton
            v-for="r in (configDaTarefa.seal.enabled && configDaTarefa.seal.type === 'user' ? [{ v: 'comChancela', l: 'Revisora com chancela cadastrada' }, { v: 'semChancela', l: 'Revisor sem chancela cadastrada' }] as const : [])"
            :key="r.v"
            :label="r.l"
            size="xs"
            class="transition-transform hover:-translate-y-0.5"
            :color="quemRevisa === r.v ? 'primary' : 'neutral'"
            :variant="quemRevisa === r.v ? 'solid' : 'subtle'"
            @click="quemRevisa = r.v"
          />
          <UButton label="Reabrir a tarefa" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="outline" @click="tarefa?.reiniciar()" />
        </template>
        <template v-else-if="tela === 'chancelas'">
          <!-- Espelha enable_stamp_custom (Configurações gerais): ligada, o cadastro mostra as chancelas dos membros. -->
          <USwitch v-model="chancelaPorMembro" size="xs" label="Chancela por membro ligada no workspace" />
        </template>
        <UButton label="Reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/no-de-documentos"
          />
        </span>
      </div>
    </div>
  </div>
</template>
