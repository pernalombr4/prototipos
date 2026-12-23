<script setup lang="ts">
/**
 * Os nós de documento do Spaceflow, o mapa de variáveis e os arquivos na Aprovação.
 *
 * Rodada 13 (2026-12-22): o nó único "Gerar documento" deixa de existir. No lugar dele, 5 nós, cada um com 1 função:
 * Gerar PDF, Gerar DOCX, Gerar planilha, Carimbar documento e Juntar documentos. A decisão de uma pessoa sai do nó de
 * documento e fica no nó Aprovação, que já existe e ganha os arquivos.
 *
 * As 3 telas da jornada:
 *  1. Configurações › Estrutura › Spaceflow › fluxo: o canvas, a paleta e o modal de cada nó;
 *  2. Tarefas › Rápidas: a tarefa que a Aprovação cria, com os arquivos, Aprovado e Rejeitado;
 *  3. Configurações › Chancelas: o cadastro das imagens que o Carimbar documento usa (rodadas 9 e 10).
 *
 * Tudo em memória. Recarregar volta ao começo.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import EditorDoSpaceflow from './_EditorDoSpaceflow.vue'
import AvisoDoMvp from './_AvisoDoMvp.vue'
import ModalDoNo from './_ModalDoNo.vue'
import TarefaDeAprovacao from './_TarefaDeAprovacao.vue'
import ChancelasDoWorkspace from './_ChancelasDoWorkspace.vue'
import { arquivosDaTarefa, carimboPersonalizado, fluxo as identificacao, workspace } from './mocks'
import type { Aprovacao, Configuracao, Fluxo, TipoConfiguravel } from './nos'
import { configuracaoNova, ehGerador, fluxoComTodosOsNos, fluxoDeDuasCategorias, fluxoDeOutraCategoria, fluxoDoAditivo, fluxoDoFormulario, fluxoDoRelatorio, fluxoDosItens, fluxoIncompleto, fluxoMontadoNoNo, fluxoSemModelo, fluxoVazio } from './nos'
import { ligarPeloNome } from './documento'
import { nomeDoNo, variaveisAntesDe } from './variaveis'
import { textos } from './textos'

definePageMeta({
  titulo: 'Nós de documento do Spaceflow',
  descricao: 'Gerar PDF, Gerar DOCX, Gerar planilha, Carimbar documento e Juntar documentos, com o mapa que liga as variáveis do modelo às do fluxo, e a Aprovação com os arquivos para conferir.',
  status: 'em-revisao',
  atualizado: '2026-12-23',
  tela: 'Spaceflow › nós de documento e Aprovação, e Tarefas Rápidas',
})

const t = useTextos(textos)

/* ------------------------------------------------------------------ *
 * ANDAIME: tela, versão e cenário. Não é proposta.                    *
 * ------------------------------------------------------------------ */
type Tela = 'editor' | 'tarefa' | 'chancelas'
type Versao = 'hoje' | 'proposta'
/** `foraDoMvp`: o cenário mostra um nó que o MVP não leva. */
interface Cenario { rotulo: string, fluxo: (mvp: boolean) => Fluxo, no?: string, foraDoMvp?: true }

const cenarios = {
  completo: { rotulo: 'Todos os nós em 1 fluxo', fluxo: fluxoComTodosOsNos },
  outraCategoria: { rotulo: 'Mapa: fluxo com outros nomes', fluxo: fluxoDeOutraCategoria, no: 'pdf' },
  modeloComLista: { rotulo: 'Mapa: modelo com lista', fluxo: fluxoDoAditivo, no: 'pdf' },
  pdfNoNo: { rotulo: 'PDF montado no nó', fluxo: () => fluxoMontadoNoNo('pdf'), no: 'pdf' },
  docxNoNo: { rotulo: 'DOCX montado no nó', fluxo: () => fluxoMontadoNoNo('docx'), no: 'docx', foraDoMvp: true },
  planilhaDoRelatorio: { rotulo: 'Planilha: relatório da categoria', fluxo: fluxoDoRelatorio, no: 'planilha', foraDoMvp: true },
  planilhaDoFormulario: { rotulo: 'Planilha: dados de um formulário', fluxo: fluxoDoFormulario, no: 'planilha', foraDoMvp: true },
  planilhaCruzada: { rotulo: 'Planilha: 2 categorias cruzadas', fluxo: fluxoDeDuasCategorias, no: 'planilha', foraDoMvp: true },
  planilhaDosItens: { rotulo: 'Planilha: itens e dados do fluxo', fluxo: fluxoDosItens, no: 'planilha', foraDoMvp: true },
  novo: { rotulo: 'Fluxo vazio (adicionar nós)', fluxo: fluxoVazio },
  semModelo: { rotulo: 'Categoria sem modelo', fluxo: fluxoSemModelo, no: 'pdf' },
  erro: { rotulo: 'Salvar incompleto', fluxo: fluxoIncompleto, no: 'pdf' },
} satisfies Record<string, Cenario>
type NomeDoCenario = keyof typeof cenarios

const tela = ref<Tela>('editor')
const versao = ref<Versao>('proposta')
const cenario = ref<NomeDoCenario>('completo')
const mvp = ref(true)
const marcas = ref(true)
const avisoDoMvp = ref(false)
const destacarMvp = ref(false)
onMounted(() => { avisoDoMvp.value = true })
function mostrarOBotao() {
  destacarMvp.value = true
  setTimeout(() => { destacarMvp.value = false }, 5000)
}
const cenariosVisiveis = computed(() => Object.entries(cenarios).filter(([, c]: [string, Cenario]) => !mvp.value || !c.foraDoMvp).map(([value, c]) => ({ value: value as NomeDoCenario, label: c.rotulo })))
const arquivos = ref<keyof typeof arquivosDaTarefa>('um')

/** O mapa abre com as variáveis de mesmo nome já ligadas. */
function preparar(f: Fluxo): Fluxo {
  for (const [id, c] of Object.entries(f.configs)) {
    if (ehGerador(c)) c.map = ligarPeloNome(c, variaveisAntesDe(f, id, t.value))
  }
  return f
}
const fluxo = ref<Fluxo>(preparar(fluxoComTodosOsNos(mvp.value)))
const paleta = ref(false)
const noAberto = ref<string | null>(null)
const modalAberto = ref(false)
/** Cada abertura monta o modal de novo, com o rascunho em dia. */
const abertura = ref(0)
const editor = ref<InstanceType<typeof EditorDoSpaceflow> | null>(null)

function abrirNo(id: string) {
  modalAberto.value = false
  nextTick(() => {
    noAberto.value = id
    abertura.value++
    modalAberto.value = true
    editor.value?.mostrar(id)
  })
}

function aplicar() {
  modalAberto.value = false
  const c: Cenario = cenarios[cenario.value]
  fluxo.value = versao.value === 'hoje' ? fluxoVazio() : preparar(c.fluxo(mvp.value))
  paleta.value = versao.value === 'hoje' || cenario.value === 'novo'
  if (versao.value === 'proposta' && c.no && tela.value === 'editor') setTimeout(() => abrirNo(c.no!), 350)
}
watch([versao, cenario, mvp], aplicar)

function alternarMvp() {
  mvp.value = !mvp.value
  const c: Cenario = cenarios[cenario.value]
  if (mvp.value && c.foraDoMvp) cenario.value = 'completo'
}

/** O nó novo entra antes do End. */
function adicionarNo(tipo: TipoConfiguravel) {
  const f = fluxo.value
  const end = f.nos.find(n => n.tipo === 'end')!
  const id = `${tipo}${f.nos.length}`
  const aresta = f.arestas.find(a => a.para === end.id)!
  f.nos.splice(f.nos.indexOf(end), 0, { id, tipo, x: end.x, y: end.y })
  end.x += 340
  f.configs[id] = configuracaoNova(tipo)
  aresta.para = id
  f.arestas.push({ de: id, para: end.id })
  paleta.value = false
  setTimeout(() => abrirNo(id), 350)
}

function salvarNo(c: Configuracao) {
  fluxo.value.configs[noAberto.value!] = c
}

const nosConfiguraveis = computed(() => fluxo.value.nos.filter(n => fluxo.value.configs[n.id]).map(n => ({ value: n.id, label: nomeDoNo(n, fluxo.value, t.value) })))

/** A tarefa usa a Aprovação do fluxo aberto; sem ela, a do fluxo do contrato. */
const aprovacao = computed(() => {
  const c = Object.values(fluxo.value.configs).find(x => x.tipo === 'aprovacao') ?? fluxoComTodosOsNos().configs.aprovacao!
  return { ...c as Aprovacao, allow_edit: arquivos.value === 'varios' && !mvp.value }
})
const tarefa = ref<InstanceType<typeof TarefaDeAprovacao> | null>(null)

function irPeloMenu(chave: string) {
  if (chave === 'spaceflow') irPara('editor')
  else if (chave === 'rapidas') irPara('tarefa')
  else if (chave === 'chancelas') irPara('chancelas')
}
function irPara(x: Tela) {
  tela.value = x
  modalAberto.value = false
}

function reiniciar() {
  tela.value = 'editor'
  versao.value = 'proposta'
  cenario.value = 'completo'
  arquivos.value = 'um'
  mvp.value = true
  marcas.value = true
  carimboPersonalizado.value = true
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
      :trilha="tela === 'editor' ? [t.trilha.configuracoes, t.trilha.dados, t.trilha.spaceflows, identificacao.id] : tela === 'chancelas' ? [t.trilha.configuracoes, t.trilha.chancelas] : [t.trilha.tarefas, t.trilha.rapidas]"
      @ir="irPeloMenu"
    >
      <EditorDoSpaceflow v-if="tela === 'editor'" ref="editor" v-model:paleta="paleta" :t="t" :versao="versao" :fluxo="fluxo" :mvp="mvp" :marcar="marcas" @abrir-no="abrirNo" @adicionar-no="adicionarNo" />
      <ChancelasDoWorkspace v-else-if="tela === 'chancelas'" :t="t" />
      <TarefaDeAprovacao v-else ref="tarefa" :key="`${arquivos}-${mvp}`" :t="t" :config="aprovacao" :arquivos="arquivosDaTarefa[arquivos]" />
    </CascaDoEnspace>

    <ModalDoNo
      v-if="noAberto && fluxo.configs[noAberto]"
      :key="`${cenario}-${noAberto}-${abertura}`"
      v-model:open="modalAberto"
      :t="t"
      :fluxo="fluxo"
      :no="noAberto"
      :validar-ao-abrir="cenario === 'erro'"
      :mvp="mvp"
      @salvar="salvarNo"
      @gerenciar-chancelas="irPara('chancelas')"
    />

    <AvisoDoMvp v-model:open="avisoDoMvp" :t="t" @ver-tudo="alternarMvp" @continuar="mostrarOBotao" />

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo · tela</span>
        <UButton
          v-for="o in ([{ v: 'editor', r: 'Nós no fluxo' }, { v: 'tarefa', r: 'Tarefa de quem aprova' }, { v: 'chancelas', r: 'Cadastro de chancelas' }] as const)"
          :key="o.v"
          :label="o.r"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="tela === o.v ? 'primary' : 'neutral'"
          :variant="tela === o.v ? 'solid' : 'subtle'"
          :disabled="o.v === 'chancelas' && !carimboPersonalizado"
          @click="irPara(o.v)"
        />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <UTooltip v-if="tela !== 'chancelas' && !(tela === 'editor' && versao === 'hoje')" text="Ligado: somente Gerar PDF, Carimbar documento e Aprovação. Desligado: a proposta completa.">
          <UButton
            label="MVP"
            :icon="mvp ? 'i-lucide-circle-check' : 'i-lucide-circle'"
            size="xs"
            class="transition-transform hover:-translate-y-0.5"
            :class="destacarMvp && 'ring-4 ring-info ring-offset-2 ring-offset-default motion-safe:animate-pulse'"
            :color="mvp ? 'primary' : 'neutral'"
            :variant="mvp ? 'solid' : 'outline'"
            :aria-pressed="mvp"
            @click="alternarMvp"
          />
        </UTooltip>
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
            <UTooltip text="O contorno, a seta e a etiqueta são guia do protótipo. Não fazem parte da tela.">
              <UButton
                label="Marcar os nós propostos"
                :icon="marcas ? 'i-lucide-circle-check' : 'i-lucide-circle'"
                size="xs"
                class="transition-transform hover:-translate-y-0.5"
                :color="marcas ? 'info' : 'neutral'"
                :variant="marcas ? 'solid' : 'outline'"
                :aria-pressed="marcas"
                @click="marcas = !marcas"
              />
            </UTooltip>
            <USelect v-model="cenario" :items="cenariosVisiveis" size="xs" class="w-64" aria-label="Cenário" />
            <UTooltip text="Espelha a opção Habilitar carimbo personalizado em documentos, em Configurações, Sistema.">
              <USwitch v-model="carimboPersonalizado" size="xs" label="Carimbo personalizado ativado" />
            </UTooltip>
            <USelect v-if="nosConfiguraveis.length" :model-value="undefined" :items="nosConfiguraveis" placeholder="Abrir um nó" icon="i-lucide-mouse-pointer-click" size="xs" class="w-48" aria-label="Abrir um nó" @update:model-value="(v: any) => abrirNo(v)" />
          </template>
        </template>
        <template v-else-if="tela === 'tarefa'">
          <UButton
            v-for="c in ([{ v: 'um', l: '1 arquivo' }, { v: 'varios', l: mvp ? '2 arquivos' : '2 arquivos, com edição' }, { v: 'nenhum', l: 'Sem arquivo (como é hoje)' }] as const)"
            :key="c.v"
            :label="c.l"
            size="xs"
            class="transition-transform hover:-translate-y-0.5"
            :color="arquivos === c.v ? 'primary' : 'neutral'"
            :variant="arquivos === c.v ? 'solid' : 'subtle'"
            @click="arquivos = c.v"
          />
          <UButton label="Reabrir a tarefa" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="outline" @click="tarefa?.reiniciar()" />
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
