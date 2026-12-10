/**
 * Estado do protótipo, em memória (o reload volta ao começo).
 *
 * As funções daqui são a "leitura da regra" que a proposta pede: a mesma conta
 * serve à lista de regras, ao cabeçalho da coluna, à janela do quadro, à tela
 * do item e ao nó do Spaceflow. No produto, essa conta mora no servidor (o
 * ponto único de gravação do item) e a tela só mostra o que ele devolve.
 */
import { CAMPOS_CHAMADOS, CAMPOS_INICIAIS, type CampoMock, DEMANDAS_INICIAIS, type Demanda, type Liberacao, REGRAS_INICIAIS, type RegraDeTarefas, type StatusProgramada, type StatusRapida, TAREFAS_INICIAIS, type TarefaMock, type TarefaRapida } from './mocks'
import { type ConfiguracaoDePontuacao, regrasDoWorkspaceIniciais } from './mocksPontos'
import type { CalculosPorColuna } from '../totalizadores/mocks'

/**
 * A regra completa tem Nome, 1 valor em cada condição e 1 status ou ação que libera. A incompleta fica salva
 * (salvamento automático, P501) e não cobra nenhuma gravação, ativa ou não.
 */
export function regraCompleta(r: RegraDeTarefas) {
  return !!r.nome.trim()
    && !!r.categoria
    && r.grupos.every(g => g.condicoes.length && g.condicoes.every(c => c.campo && c.valores.length))
    && r.liberam.length > 0
}
/** A regra cobra quando está ativa e completa. */
export const regraValendo = (r: RegraDeTarefas) => r.ativa && regraCompleta(r)

export type Tela = 'tarefas' | 'quadro' | 'item' | 'spaceflow' | 'spaceflowPontos'
export type AbaDasRegras = 'retencao' | 'pontuacao'
export type Epico = 'pontos' | 'bloqueio' | 'ambos'
export type EstadoDaLista = 'normal' | 'carregando' | 'erro' | 'vazio'
export type AbaDoItem = 'visaoGeral' | 'comentarios' | 'logs' | 'tarefas' | 'anexos' | 'emails' | 'mailbox' | 'notas' | 'campos'
export type VisaoDeTarefas = 'rapidas' | 'programadas'
/** Os campos do item que uma regra pode ler e a tela pode gravar. */
export type MudancaDoItem = Partial<Pick<Demanda, 'status' | 'tipo' | 'prioridade'>>

/** A mudança que a janela segurou, para a pessoa terminar depois de concluir as tarefas. */
export interface MudancaPendente {
  item: number
  mudanca: MudancaDoItem
}

/** O que segura uma gravação: as regras atendidas e as Tarefas Rápidas que nenhuma delas libera. */
export interface Bloqueio {
  regras: RegraDeTarefas[]
  tarefas: TarefaRapida[]
}

export function useTarefasPorOpcao() {
  const tela = useState<Tela>('tco-tela', () => 'tarefas')
  const campos = useState<CampoMock[]>('tco-campos', () => structuredClone(CAMPOS_INICIAIS))
  const demandas = useState<Demanda[]>('tco-demandas', () => structuredClone(DEMANDAS_INICIAIS))
  const tarefas = useState<TarefaMock[]>('tco-tarefas', () => structuredClone(TAREFAS_INICIAIS))
  const regras = useState<RegraDeTarefas[]>('tco-regras', () => structuredClone(REGRAS_INICIAIS))
  /** O painel "Regras das Tarefas Rápidas", aberto pela barra das Tarefas Rápidas. */
  const regrasAbertas = useState<boolean>('tco-regras-abertas', () => false)
  /** Regra aberta no painel: id, 'nova' ou null (a lista). */
  const regraAberta = useState<number | 'nova' | null>('tco-regra-aberta', () => null)
  /** A aba do painel de regras: a retenção do item ou a pontuação. */
  const abaDasRegras = useState<AbaDasRegras>('tco-aba-regras', () => 'pontuacao')
  /** As regras de pontuação do workspace. */
  const regrasDePontos = useState<ConfiguracaoDePontuacao>('tco-regras-pontos', () => regrasDoWorkspaceIniciais())
  /** Andaime: quem usa administra o workspace? E a pontuação mostra os 2 épicos ou só o 1? */
  const administra = useState<boolean>('tco-administra', () => true)
  /** Os cálculos de cada coluna do quadro (até 3 por coluna, sobre Pontos): começam vazios e se configuram no pé da coluna. */
  const totalizadorNoQuadro = useState<CalculosPorColuna>('tco-totalizador', () => ({}))
  /** Engrenagem › Mostrar cálculos: desligado, o pé some em todas as colunas. */
  const mostrarCalculos = useState<boolean>('tco-mostrar-calculos', () => true)
  /** O épico em discussão (andaime): os pontos, o bloqueio por tarefas ou os 2 juntos. */
  const epico = useState<Epico>('tco-epico', () => 'ambos')
  /** A pontuação aparece (selo, coluna, totalizador, campo, aba Pontuação, nó Criar tarefa rápida). */
  const comPontos = computed(() => epico.value !== 'bloqueio')
  /** O bloqueio por tarefas vale (aba, quadro, tela do item, nó Atualizar). */
  const comBloqueio = computed(() => epico.value !== 'pontos')
  /** Andaime: o estado da lista de Tarefas Rápidas (com tarefas, carregando, erro, vazia). */
  const estadoDaLista = useState<EstadoDaLista>('tco-estado-lista', () => 'normal')
  const itemAberto = useState<number>('tco-item', () => 4109)
  const abaDoItem = useState<AbaDoItem>('tco-aba-item', () => 'tarefas')
  const visao = useState<VisaoDeTarefas>('tco-visao', () => 'rapidas')
  const pendente = useState<MudancaPendente | null>('tco-pendente', () => null)

  /** Os campos da categoria; só Demandas tem a lista completa e itens no protótipo. */
  function camposDaCategoria(cat: string) {
    return cat === 'chamados' ? CAMPOS_CHAMADOS : campos.value
  }

  function campo(ref: string | null | undefined, cat = 'demandas') {
    return camposDaCategoria(cat).find(c => c.refId === ref)
  }

  function demanda(id: number) {
    return demandas.value.find(d => d.id === id)
  }

  function rotuloDaOpcao(campoRef: string, valor: string, cat = 'demandas') {
    return campo(campoRef, cat)?.options?.find(o => o.value === valor)?.label
  }

  /** As regras que tratam dos itens de Demandas, a única categoria com itens no protótipo. */
  const deDemandas = (r: RegraDeTarefas) => r.categoria === 'demandas'

  /** Campos que a regra lê. */
  function camposDa(r: RegraDeTarefas) {
    return [...new Set(r.grupos.flatMap(g => g.condicoes.map(c => c.campo)))]
  }

  /** O item (já com a mudança) atende a 1 dos grupos? Dentro do grupo, todas as condições. */
  function atende(r: RegraDeTarefas, item: Record<string, unknown>) {
    return r.grupos.some(g => g.condicoes.length > 0 && g.condicoes.every(c => c.valores.includes(String(item[c.campo]))))
  }

  /** Regras ativas que podem cobrar a opção `valor` do campo `campoRef` (para o ícone da coluna). */
  function regrasDaOpcao(campoRef: string, valor: string) {
    return regras.value.filter(r => regraValendo(r) && deDemandas(r) && r.grupos.some(g => g.condicoes.some(c => c.campo === campoRef && c.valores.includes(valor))))
  }

  /** Tarefas Rápidas do item, como a aba Tarefas lista: sem arquivadas nem as da lixeira. */
  function tarefasDoItem(id: number) {
    return tarefas.value.filter(t => t.item === id && !(t.familia === 'rapida' && (t.archived || t.deleted)))
  }

  /** Todas as Tarefas Rápidas do item, de qualquer origem, inclusive arquivadas e na lixeira. */
  function rapidasDoItem(id: number) {
    return tarefas.value.filter((t): t is TarefaRapida => t.item === id && t.familia === 'rapida')
  }

  function liberada(t: TarefaRapida, liberam: Liberacao[]) {
    if (t.deleted) return liberam.includes('deleted')
    if (t.archived) return liberam.includes('archived')
    return t.status !== 'pending' && liberam.includes(t.status)
  }

  /**
   * O que segura a gravação de `mudanca` no item `id`. A regra cobra quando a gravação muda um campo dela e
   * deixa o item atendendo a regra. Vazio = pode gravar. Item sem Tarefa Rápida grava sempre.
   */
  function seguram(id: number, mudanca: MudancaDoItem): Bloqueio {
    const atual = demanda(id)
    if (!atual || !comBloqueio.value) return { regras: [], tarefas: [] }
    const depois = { ...atual, ...mudanca } as unknown as Record<string, unknown>
    const mudou = (Object.keys(mudanca) as (keyof MudancaDoItem)[]).filter(k => mudanca[k] !== atual[k])
    const cobram = regras.value.filter(r => regraValendo(r) && deDemandas(r) && camposDa(r).some(c => mudou.includes(c as keyof MudancaDoItem)) && atende(r, depois))
    const lista = rapidasDoItem(id).filter(t => cobram.some(r => !liberada(t, r.liberam)))
    return { regras: lista.length ? cobram.filter(r => lista.some(t => !liberada(t, r.liberam))) : [], tarefas: lista }
  }

  /** Itens que hoje já atendem à regra com Tarefa Rápida que ela não libera (o aviso de impacto da gaveta). */
  function itensAfetados(r: RegraDeTarefas) {
    if (!deDemandas(r)) return 0
    return demandas.value.filter(d => atende(r, d as unknown as Record<string, unknown>) && rapidasDoItem(d.id).some(t => !liberada(t, r.liberam))).length
  }

  function salvarRegra(r: RegraDeTarefas) {
    const existe = regras.value.some(x => x.id === r.id)
    regras.value = existe ? regras.value.map(x => x.id === r.id ? structuredClone(r) : x) : [...regras.value, structuredClone(r)]
  }

  function excluirRegra(id: number) {
    regras.value = regras.value.filter(r => r.id !== id)
  }

  function alternarRegra(id: number) {
    regras.value = regras.value.map(r => r.id === id ? { ...r, ativa: !r.ativa } : r)
  }

  function gravarItem(id: number, mudanca: Partial<Demanda>) {
    demandas.value = demandas.value.map(d => d.id === id ? { ...d, ...mudanca, updated_at: new Date().toISOString() } : d)
  }

  function mudarRapida(id: number, status: StatusRapida) {
    tarefas.value = tarefas.value.map(t => t.id === id && t.familia === 'rapida' ? { ...t, status } : t)
  }

  function mudarProgramada(id: number, status: StatusProgramada) {
    tarefas.value = tarefas.value.map(t => t.id === id && t.familia === 'programada' ? { ...t, work_status: status } : t)
  }

  function abrirItem(id: number, a: AbaDoItem = 'tarefas') {
    itemAberto.value = id
    abaDoItem.value = a
    if (a === 'tarefas') visao.value = 'rapidas'
    tela.value = 'item'
  }

  function restaurar() {
    campos.value = structuredClone(CAMPOS_INICIAIS)
    demandas.value = structuredClone(DEMANDAS_INICIAIS)
    tarefas.value = structuredClone(TAREFAS_INICIAIS)
    regras.value = structuredClone(REGRAS_INICIAIS)
    regrasAbertas.value = false
    regraAberta.value = null
    abaDasRegras.value = 'pontuacao'
    regrasDePontos.value = regrasDoWorkspaceIniciais()
    administra.value = true
    totalizadorNoQuadro.value = {}
    mostrarCalculos.value = true
    epico.value = 'ambos'
    estadoDaLista.value = 'normal'
    pendente.value = null
    visao.value = 'rapidas'
  }

  return {
    tela, campos, demandas, tarefas, regras, regrasAbertas, regraAberta, abaDasRegras, regrasDePontos, administra, totalizadorNoQuadro, mostrarCalculos, epico, comPontos, comBloqueio, estadoDaLista, itemAberto, abaDoItem, visao, pendente,
    camposDaCategoria, campo, demanda, rotuloDaOpcao, camposDa, regrasDaOpcao, tarefasDoItem, rapidasDoItem, liberada, seguram, itensAfetados,
    salvarRegra, excluirRegra, alternarRegra, gravarItem, mudarRapida, mudarProgramada, abrirItem, restaurar,
  }
}
