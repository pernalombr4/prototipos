/**
 * O dado do protótipo "Nós de dados no Spaceflow". Fictício, tipado pelo SDK quando o SDK tem o tipo, sem API.
 *
 * O que vem do produto (develop e código, 2026-12-04 e 2026-12-05):
 * - o item (`Item`) guarda os campos em `data` e os grupos com acesso em `mgroups`;
 * - a tarefa (`Task`) tem `type`, `status` (pending, working, blocked, completed), `item`, `assigned_to` e `due_date`;
 * - o grupo de membros (`MemberGroup`) tem `name` e `members_count`.
 *
 * Os 2 fluxos reproduzem o desenho de fluxos reais (quantos nós, quantos HTTP e o papel de cada um), com nomes,
 * campos e itens inventados: o repositório é público. As configurações dos nós novos são PROPOSTA.
 */
import type { Item, MemberGroup, Task } from '@be-enlighten/enspace-sdk-schemas'

export const workspace = { nome: 'Operações Lumen', slug: 'operacoes-lumen' }
export const categoria = 'Pendências'

/** O "agora" do protótipo, fixo: segunda, 07/12/2026, 9h no fuso do fluxo. */
export const AGORA = new Date(2026, 11, 7, 9, 0)
export const HOJE = new Date(2026, 11, 7)
export const FUSO = 'America/Sao_Paulo'

/* ------------------------------------------------------------------ *
 * Categoria Pendências                                                *
 * ------------------------------------------------------------------ */

export type TipoDeCampo = 'text' | 'date' | 'list' | 'member' | 'attachment' | 'relation'
export interface CampoDaCategoria { slug: string, tipo: TipoDeCampo, icone: string }

export const campos: CampoDaCategoria[] = [
  { slug: 'titulo', tipo: 'text', icone: 'i-lucide-type' },
  { slug: 'responsavel', tipo: 'member', icone: 'i-lucide-user' },
  { slug: 'area', tipo: 'list', icone: 'i-lucide-list' },
  { slug: 'status', tipo: 'list', icone: 'i-lucide-list' },
  { slug: 'prazo', tipo: 'date', icone: 'i-lucide-calendar' },
  { slug: 'ultimo_lembrete', tipo: 'date', icone: 'i-lucide-calendar-clock' },
  { slug: 'parecer_final', tipo: 'attachment', icone: 'i-lucide-paperclip' },
  { slug: 'rascunho_do_parecer', tipo: 'attachment', icone: 'i-lucide-paperclip' },
  /** Relação múltipla com outras pendências (rodada 5). */
  { slug: 'relacionadas', tipo: 'relation', icone: 'i-lucide-link' },
]

export type Status = 'aberta' | 'em_andamento' | 'encerrada'
export interface DadosDaPendencia {
  titulo: string
  responsavel: string
  area: 'financeiro' | 'compras' | 'pessoas' | 'juridico'
  status: Status
  prazo: string
  ultimo_lembrete: string | null
}

/** `Item` com `data` no formato da categoria. */
export type Pendencia = Item & { data: DadosDaPendencia }

const base = { created_at: new Date(2026, 9, 1), updated_at: new Date(2026, 11, 4), deleted_at: null, stage_status: null, status: 'active' as const }

function pendencia(id: number, d: DadosDaPendencia, mgroups: number[] = [11, 12]): Pendencia {
  return { ...base, id, reference: `PND-0${id}`, mgroups, data: d }
}

export const pendencias: Pendencia[] = [
  pendencia(131, { titulo: 'Conciliação de notas de novembro', responsavel: 'Bianca Moreira', area: 'financeiro', status: 'aberta', prazo: '2026-12-09', ultimo_lembrete: '2026-11-30' }),
  pendencia(134, { titulo: 'Cotação de cadeiras do 3º andar', responsavel: 'Caio Nunes', area: 'compras', status: 'em_andamento', prazo: '2026-12-11', ultimo_lembrete: null }),
  pendencia(137, { titulo: 'Revisão do contrato de limpeza', responsavel: 'Helena Prado', area: 'juridico', status: 'aberta', prazo: '2026-12-18', ultimo_lembrete: '2026-11-30' }),
  pendencia(139, { titulo: 'Plano de férias do time de suporte', responsavel: 'Otávio Reis', area: 'pessoas', status: 'em_andamento', prazo: '2026-12-08', ultimo_lembrete: '2026-12-07' }),
  pendencia(142, { titulo: 'Avaliação de experiência de 90 dias', responsavel: 'Lívia Campos', area: 'pessoas', status: 'em_andamento', prazo: '2026-12-10', ultimo_lembrete: '2026-11-30' }),
  pendencia(145, { titulo: 'Renovação da apólice de frota', responsavel: 'Bianca Moreira', area: 'financeiro', status: 'aberta', prazo: '2027-01-15', ultimo_lembrete: '2026-11-30' }),
  pendencia(147, { titulo: 'Inventário de notebooks', responsavel: 'Caio Nunes', area: 'compras', status: 'aberta', prazo: '2026-12-04', ultimo_lembrete: '2026-11-30' }),
  pendencia(150, { titulo: 'Parecer sobre multa contratual', responsavel: 'Helena Prado', area: 'juridico', status: 'em_andamento', prazo: '2026-12-14', ultimo_lembrete: '2026-11-30' }),
  pendencia(152, { titulo: 'Reembolso de viagem a Recife', responsavel: 'Otávio Reis', area: 'financeiro', status: 'aberta', prazo: '2026-12-07', ultimo_lembrete: '2026-11-30' }),
  pendencia(155, { titulo: 'Política de trabalho remoto', responsavel: 'Lívia Campos', area: 'pessoas', status: 'encerrada', prazo: '2026-12-12', ultimo_lembrete: '2026-11-30' }),
  pendencia(158, { titulo: 'Troca do fornecedor de café', responsavel: 'Caio Nunes', area: 'compras', status: 'aberta', prazo: '2026-12-21', ultimo_lembrete: null }),
  pendencia(160, { titulo: 'Fechamento do orçamento 2027', responsavel: 'Bianca Moreira', area: 'financeiro', status: 'em_andamento', prazo: '2026-12-23', ultimo_lembrete: '2026-11-30' }),
  pendencia(163, { titulo: 'Atualização do regulamento interno', responsavel: 'Helena Prado', area: 'juridico', status: 'aberta', prazo: '2026-12-16', ultimo_lembrete: '2026-11-23' }),
  pendencia(166, { titulo: 'Integração dos estagiários', responsavel: 'Otávio Reis', area: 'pessoas', status: 'aberta', prazo: '2026-12-13', ultimo_lembrete: '2026-11-30' }),
]

/** A pendência que dispara o fluxo de encerramento. */
export const pendenciaEncerrada = pendencias.find(p => p.id === 142)!

/* ------------------------------------------------------------------ *
 * Busca de itens (PROPOSTA): condições em grupos E/OU                 *
 * ------------------------------------------------------------------ */

export type Operador = 'em' | 'fora' | 'igual' | 'diferente' | 'contem' | 'antes' | 'aPartir' | 'ateh' | 'vazio' | 'naoVazio'
export type ValorDeData = { tipo: 'hoje', dias: number }
export interface Condicao {
  id: number
  campo: 'status' | 'prazo' | 'ultimo_lembrete' | 'area' | 'responsavel'
  operador: Operador
  /** Lista (status, área), texto (responsável) ou data relativa a hoje. */
  valor: string[] | string | ValorDeData
}
export interface GrupoDeCondicoes { id: number, modo: 'todas' | 'qualquer', condicoes: Condicao[] }
export type SeValorVazio = 'naoEncontrou' | 'ignorar' | 'erro'

export interface ConfiguracaoDaBusca {
  label: string
  modo: 'todas' | 'qualquer'
  grupos: GrupoDeCondicoes[]
  ordenarPor: 'prazo' | 'ultimo_lembrete' | 'titulo'
  direcao: 'asc' | 'desc'
  limite: number
  /** Rodada 6: os campos que cada item traz na saída. Vazio, traz todos. */
  campos: string[]
  seVazio: SeValorVazio
}

export function buscaDosLembretes(): ConfiguracaoDaBusca {
  return {
    label: 'Buscar pendências',
    modo: 'todas',
    grupos: [
      { id: 1, modo: 'todas', condicoes: [
        { id: 1, campo: 'status', operador: 'em', valor: ['aberta', 'em_andamento'] },
        { id: 2, campo: 'prazo', operador: 'aPartir', valor: { tipo: 'hoje', dias: 0 } },
      ] },
      { id: 2, modo: 'qualquer', condicoes: [
        { id: 3, campo: 'ultimo_lembrete', operador: 'antes', valor: { tipo: 'hoje', dias: 0 } },
        { id: 4, campo: 'ultimo_lembrete', operador: 'vazio', valor: '' },
      ] },
    ],
    ordenarPor: 'prazo',
    direcao: 'asc',
    limite: 200,
    campos: ['titulo', 'responsavel', 'prazo'],
    seVazio: 'naoEncontrou',
  }
}

export function dataRelativa(v: ValorDeData): Date {
  const d = new Date(HOJE)
  d.setDate(d.getDate() + v.dias)
  return d
}

function paraData(s: string) {
  const [a, m, d] = s.split('-').map(Number)
  return new Date(a!, m! - 1, d!)
}

function atende(p: Pendencia, c: Condicao): boolean {
  const v = p.data[c.campo as keyof DadosDaPendencia] as string | null
  if (c.operador === 'vazio') return !v
  if (c.operador === 'naoVazio') return !!v
  if (c.campo === 'status' || c.campo === 'area') {
    const lista = Array.isArray(c.valor) ? c.valor : [c.valor as string]
    if (c.operador === 'fora') return !lista.includes(v ?? '')
    return lista.includes(v ?? '')
  }
  if (c.campo === 'responsavel' || c.campo === 'titulo' as string) {
    const a = (v ?? '').toLowerCase()
    const b = String(c.valor).toLowerCase()
    if (c.operador === 'diferente') return a !== b
    if (c.operador === 'contem') return a.includes(b)
    return a === b
  }
  if (!v || typeof c.valor !== 'object' || Array.isArray(c.valor)) return false
  const a = paraData(v).getTime()
  const b = dataRelativa(c.valor).getTime()
  if (c.operador === 'antes') return a < b
  if (c.operador === 'aPartir') return a >= b
  if (c.operador === 'ateh') return a <= b
  return a === b
}

/** Roda a busca sobre o mock, em memória. */
export function buscar(cfg: ConfiguracaoDaBusca) {
  const doGrupo = (p: Pendencia, g: GrupoDeCondicoes) => g.condicoes.length === 0
    || (g.modo === 'todas' ? g.condicoes.every(c => atende(p, c)) : g.condicoes.some(c => atende(p, c)))
  const achados = pendencias.filter(p => cfg.modo === 'todas'
    ? cfg.grupos.every(g => doGrupo(p, g))
    : cfg.grupos.some(g => doGrupo(p, g)))
  const chave = cfg.ordenarPor
  achados.sort((x, y) => {
    const a = (x.data[chave] ?? '') as string
    const b = (y.data[chave] ?? '') as string
    return cfg.direcao === 'asc' ? a.localeCompare(b) : b.localeCompare(a)
  })
  return { total: achados.length, itens: achados.slice(0, cfg.limite) }
}

/* ------------------------------------------------------------------ *
 * Iterador (PROPOSTA)                                                 *
 * ------------------------------------------------------------------ */

export interface ConfiguracaoDoIterador {
  label: string
  lista: string
  ritmo: 'umPorVez' | 'paralelo'
  aoMesmoTempo: number
  limiteDeVoltas: number
  seErro: 'seguir' | 'terminar' | 'parar'
}

export function iteradorDosLembretes(): ConfiguracaoDoIterador {
  return { label: 'Para cada pendência', lista: '{{Buscar pendências.itens}}', ritmo: 'umPorVez', aoMesmoTempo: 5, limiteDeVoltas: 500, seErro: 'seguir' }
}

/** Nós que rodam dentro de cada volta no fluxo de lembretes: Condicionais, E-mail e Atualizar. */
export const NOS_POR_VOLTA = 3
/** Limite de nós por execução, lido no código (erro ERNEX44). */
export const LIMITE_DE_NOS = 2000

/* ------------------------------------------------------------------ *
 * Tarefas do item (PROPOSTA)                                          *
 * ------------------------------------------------------------------ */

/*
 * Rodada 4: o nó virou CRUD de tarefas. Do código (develop, 2026-12-05):
 * - a tarefa do Spaceflow e a tarefa rápida são a mesma entidade (`Task` do SDK), com `type` generic, approval, form
 *   (e start e crud, internos), `status` pending, working, blocked ou completed, nenhum ou 1 `item`, 1 `assigned_to`;
 * - não existe status "cancelada": quem "cancela" hoje exclui (vai para a lixeira, dá para restaurar);
 * - `blocked` é só status, sem regra;
 * - a tarefa que um fluxo espera (`node_execution` com o nó em andamento) não se exclui: a API devolve 400;
 * - concluir uma tarefa que um fluxo espera faz aquele fluxo andar.
 * A regra do nó para a tarefa que um fluxo espera (só responsável e prazo mudam) é PROPOSTA.
 */
export type OperacaoDeTarefa = 'lerVarias' | 'atualizar' | 'excluir'
export type StatusDaTarefa = Task['status']
export type TipoDaTarefa = 'generic' | 'approval' | 'form'
export type PrioridadeDaTarefa = Task['priority']
export type CampoDaTarefa = 'status' | 'responsavel' | 'prazo' | 'prioridade'

/** Campos que mudam na tarefa que um fluxo espera. */
export const CAMPOS_NA_TAREFA_ESPERADA: CampoDaTarefa[] = ['responsavel', 'prazo']

export interface ConfiguracaoDeTarefas {
  label: string
  operacao: OperacaoDeTarefa
  /** Variável do item; vazio = tarefas de qualquer item. */
  item: string
  status: StatusDaTarefa[]
  /** Vazio = qualquer tipo. */
  tipos: TipoDaTarefa[]
  /** '*' = qualquer responsável. */
  responsavel: string
  prazo: 'qualquer' | 'atrasadas' | 'semPrazo'
  origem: 'qualquer' | 'fluxo' | 'manual'
  limite: number
  /** Atualizar: só os campos ligados mudam. */
  mudar: Record<CampoDaTarefa, { ligado: boolean, valor: string }>
}

export function tarefasDoEncerramento(): ConfiguracaoDeTarefas {
  return {
    label: 'Excluir tarefas abertas',
    operacao: 'excluir',
    item: '{{Start.item}}',
    status: ['pending', 'working', 'blocked'],
    tipos: [],
    responsavel: '*',
    prazo: 'qualquer',
    origem: 'qualquer',
    limite: 100,
    mudar: {
      status: { ligado: false, valor: 'completed' },
      responsavel: { ligado: true, valor: 'Bianca Moreira' },
      prazo: { ligado: false, valor: '{{Hoje}}' },
      prioridade: { ligado: false, valor: 'high' },
    },
  }
}

export const responsaveis = ['Lívia Campos', 'Bianca Moreira', 'Caio Nunes', 'Helena Prado', 'Otávio Reis']

/** A tarefa do mock: `Task` do SDK mais 3 campos inventados só para exibir (nome do responsável, do fluxo que
 * criou a tarefa e do fluxo que espera por ela). */
export type TarefaDoMock = Task & { responsavelNome: string, fluxoDeOrigem: string | null, fluxoEsperando: string | null }

let sequencia = 0
function tarefa(id: number, name: string, type: TipoDaTarefa, status: StatusDaTarefa, responsavelNome: string, due: Date | null, origem: { de: string | null, esperando?: boolean }): TarefaDoMock {
  return {
    id, name, type, status, responsavelNome,
    reference: `TSK-${(++sequencia + 880).toString().padStart(4, '0')}`,
    workspace: workspace.slug,
    priority: 'normal', points: 0, meta: {}, archived: false, tag_ids: [],
    item: pendenciaEncerrada.id, assigned_to: 200 + responsaveis.indexOf(responsavelNome),
    due_date: due,
    node_execution: origem.de ? 7000 + id : null,
    completed_at: status === 'completed' ? new Date(2026, 10, 27) : null,
    created_at: new Date(2026, 10, 28), updated_at: new Date(2026, 11, 4),
    fluxoDeOrigem: origem.de,
    fluxoEsperando: origem.esperando ? origem.de : null,
  }
}

export const tarefasDaPendencia: TarefaDoMock[] = [
  tarefa(9101, 'Preencher a autoavaliação', 'form', 'completed', 'Lívia Campos', new Date(2026, 10, 28), { de: 'Avaliação de 90 dias' }),
  tarefa(9102, 'Avaliar a colaboradora', 'generic', 'working', 'Bianca Moreira', new Date(2026, 11, 9), { de: 'Avaliação de 90 dias' }),
  tarefa(9103, 'Aprovar o parecer do gestor', 'approval', 'pending', 'Helena Prado', new Date(2026, 11, 11), { de: 'Avaliação de 90 dias', esperando: true }),
  tarefa(9104, 'Agendar a conversa de devolutiva', 'generic', 'pending', 'Caio Nunes', new Date(2026, 11, 3), { de: null }),
  tarefa(9105, 'Assinar o termo de experiência', 'generic', 'blocked', 'Lívia Campos', null, { de: null }),
  tarefa(9106, 'Responder a pesquisa de clima', 'form', 'pending', 'Lívia Campos', new Date(2026, 11, 15), { de: 'Pesquisa de clima', esperando: true }),
]

const atrasada = (t: TarefaDoMock) => !!t.due_date && t.due_date < AGORA && t.status !== 'completed'

/** As tarefas que atendem aos filtros do nó, até o limite. */
export function tarefasQueAtendem(cfg: ConfiguracaoDeTarefas) {
  return tarefasDaPendencia.filter(t => cfg.status.includes(t.status)
    && (cfg.tipos.length === 0 || cfg.tipos.includes(t.type as TipoDaTarefa))
    && (cfg.responsavel === '*' || t.responsavelNome === cfg.responsavel)
    && (cfg.prazo === 'qualquer' || (cfg.prazo === 'atrasadas' ? atrasada(t) : !t.due_date))
    && (cfg.origem === 'qualquer' || (cfg.origem === 'fluxo' ? !!t.fluxoDeOrigem : !t.fluxoDeOrigem)))
    .slice(0, cfg.limite)
}

export type Desfecho = 'fora' | 'entra' | 'parcial' | 'recusada'

/**
 * O que o nó faz com cada tarefa (PROPOSTA):
 * - Excluir: a tarefa que um fluxo espera é recusada (a API já recusa hoje);
 * - Atualizar: na tarefa que um fluxo espera, só responsável e prazo mudam; Concluída só vale para tarefa comum.
 */
export function desfecho(cfg: ConfiguracaoDeTarefas, t: TarefaDoMock, atende: boolean): Desfecho {
  if (!atende) return 'fora'
  if (cfg.operacao === 'lerVarias') return 'entra'
  if (cfg.operacao === 'excluir') return t.fluxoEsperando ? 'recusada' : 'entra'
  const ligados = (Object.keys(cfg.mudar) as CampoDaTarefa[]).filter(c => cfg.mudar[c].ligado)
  const concluiNaoComum = cfg.mudar.status.ligado && cfg.mudar.status.valor === 'completed' && t.type !== 'generic'
  const barrados = ligados.filter(c => (t.fluxoEsperando && !CAMPOS_NA_TAREFA_ESPERADA.includes(c)) || (c === 'status' && concluiNaoComum))
  if (ligados.length === 0) return 'entra'
  if (barrados.length === ligados.length) return 'recusada'
  return barrados.length ? 'parcial' : 'entra'
}

/* ------------------------------------------------------------------ *
 * CRUD Atualizar com Acesso e anexo (PROPOSTA)                        *
 * ------------------------------------------------------------------ */

export const grupos: MemberGroup[] = [
  { id: 11, name: 'Avaliadores', slug: 'avaliadores', users: [], status: 'active', access_level: 1, members_count: 18, created_at: base.created_at, updated_at: base.updated_at },
  { id: 12, name: 'Gestores', slug: 'gestores', users: [], status: 'active', access_level: 2, members_count: 7, created_at: base.created_at, updated_at: base.updated_at },
  { id: 13, name: 'Pessoas e Cultura', slug: 'pessoas-e-cultura', users: [], status: 'active', access_level: 2, members_count: 5, created_at: base.created_at, updated_at: base.updated_at },
  { id: 14, name: 'Diretoria', slug: 'diretoria', users: [], status: 'active', access_level: 3, members_count: 3, created_at: base.created_at, updated_at: base.updated_at },
]

export type AcaoDeAcesso = 'manter' | 'adicionar' | 'remover' | 'substituir'
export type ValorDeAnexo = 'mesmoArquivo' | 'copia' | 'esvaziar'
/** Campo de relação múltipla (PROPOSTA, rodada 5): o que fazer com a lista que o item já tem. */
export type ModoDeLista = 'substituir' | 'acrescentar' | 'remover'
export interface CampoAtualizado {
  id: number
  campo: string
  /** Texto, lista ou variável; para anexo, a variável de origem. */
  valor: string
  anexo?: ValorDeAnexo
  /** Relação múltipla: substituir (como hoje), acrescentar ou remover. */
  lista?: ModoDeLista
  /** Qualquer campo que não é anexo: grava vazio (PROPOSTA, rodada 5). */
  esvaziar?: boolean
}
export interface ConfiguracaoDoAtualizar {
  label: string
  item: string
  campos: CampoAtualizado[]
  acesso: AcaoDeAcesso
  gruposDoAcesso: number[]
}

export function atualizarDoEncerramento(): ConfiguracaoDoAtualizar {
  return {
    label: 'Encerrar e tirar o acesso',
    item: '{{Start.item}}',
    campos: [
      { id: 1, campo: 'status', valor: 'encerrada' },
      { id: 2, campo: 'parecer_final', valor: '{{Start.formulario.parecer}}', anexo: 'mesmoArquivo' },
      { id: 3, campo: 'rascunho_do_parecer', valor: '', anexo: 'esvaziar' },
      { id: 4, campo: 'ultimo_lembrete', valor: '', esvaziar: true },
      { id: 5, campo: 'relacionadas', valor: '{{Start.formulario.pendencia_seguinte}}', lista: 'acrescentar' },
    ],
    acesso: 'remover',
    gruposDoAcesso: [11],
  }
}

export function atualizarDosLembretes(): ConfiguracaoDoAtualizar {
  return {
    label: 'Marcar o lembrete de hoje',
    item: '{{Para cada pendência.item atual}}',
    campos: [{ id: 1, campo: 'ultimo_lembrete', valor: '{{hoje}}' }],
    acesso: 'manter',
    gruposDoAcesso: [],
  }
}

/** Os grupos do item depois do Atualizar. */
export function gruposDepois(atuais: number[], acao: AcaoDeAcesso, escolhidos: number[]) {
  if (acao === 'adicionar') return [...new Set([...atuais, ...escolhidos])]
  if (acao === 'remover') return atuais.filter(g => !escolhidos.includes(g))
  if (acao === 'substituir') return [...escolhidos]
  return atuais
}

/* ------------------------------------------------------------------ *
 * Os fluxos na área de montagem                                       *
 * ------------------------------------------------------------------ */

export type TipoDeNo = 'gatilho' | 'http' | 'crud' | 'condicional' | 'email' | 'atraso' | 'mesclar' | 'iterador' | 'tarefas' | 'fim'
export type Painel = 'buscar' | 'iterador' | 'tarefas' | 'atualizar' | 'atualizarLembrete'
export interface NoDoFluxo {
  id: string
  tipo: TipoDeNo
  x: number
  y: number
  /** Chaves das saídas nomeadas, de cima para baixo. */
  saidas?: ('sim' | 'nao' | 'encontrou' | 'naoEncontrou' | 'cadaItem' | 'terminou')[]
  painel?: Painel
  /** Nó novo ou recurso novo da proposta: ganha o destaque. */
  novo?: boolean
}
/** `volta`: aresta tracejada de volta ao Iterador. `rota`: contorna os cards por cima ou por baixo. */
export interface Aresta { de: string, para: string, saida?: number, volta?: boolean, rota?: 'cima' | 'baixo' }
export interface DesenhoDoFluxo { id: number, nos: NoDoFluxo[], arestas: Aresta[] }

export type ChaveDoFluxo = 'lembretes' | 'encerramento'

const C = 400 // distância entre colunas: o card tem 280 e o rótulo da saída cabe no vão
const L = 190 // distância entre linhas

export const desenhos: Record<ChaveDoFluxo, { hoje: DesenhoDoFluxo, proposta: DesenhoDoFluxo }> = {
  lembretes: {
    hoje: {
      id: 1000,
      nos: [
        { id: 'gatilho', tipo: 'gatilho', x: 40, y: 40 },
        { id: 'httpHoje', tipo: 'http', x: 40 + C, y: 40 },
        { id: 'guardarHoje', tipo: 'crud', x: 40 + 2 * C, y: 40 },
        { id: 'esperar', tipo: 'atraso', x: 40 + 3 * C, y: 40 },
        { id: 'httpBuscar', tipo: 'http', x: 40 + 4 * C, y: 40 },
        { id: 'achou', tipo: 'condicional', x: 40, y: 40 + L, saidas: ['sim', 'nao'] },
        { id: 'ler', tipo: 'crud', x: 40 + C, y: 40 + L },
        { id: 'perto', tipo: 'condicional', x: 40 + 2 * C, y: 40 + L, saidas: ['sim', 'nao'] },
        { id: 'calcular', tipo: 'crud', x: 40 + 3 * C, y: 40 + L },
        { id: 'email', tipo: 'email', x: 40 + 4 * C, y: 40 + L },
        { id: 'marcar', tipo: 'crud', x: 40, y: 40 + 2 * L },
        { id: 'mesclar', tipo: 'mesclar', x: 40 + C, y: 40 + 2 * L },
        { id: 'descontar', tipo: 'crud', x: 40 + 2 * C, y: 40 + 2 * L },
        { id: 'httpFila', tipo: 'http', x: 40 + 3 * C, y: 40 + 2 * L },
        { id: 'saiu', tipo: 'condicional', x: 40 + 4 * C, y: 40 + 2 * L, saidas: ['sim', 'nao'] },
        { id: 'contarVolta', tipo: 'crud', x: 40, y: 40 + 3 * L },
        { id: 'limite', tipo: 'condicional', x: 40 + C, y: 40 + 3 * L, saidas: ['sim', 'nao'] },
        { id: 'avisarAdmin', tipo: 'email', x: 40 + 2 * C, y: 40 + 3 * L },
        { id: 'fimVazio', tipo: 'fim', x: 40 + 3 * C, y: 40 + 3 * L },
        { id: 'fimLimite', tipo: 'fim', x: 40 + 4 * C, y: 40 + 3 * L },
      ],
      arestas: [
        { de: 'gatilho', para: 'httpHoje' }, { de: 'httpHoje', para: 'guardarHoje' }, { de: 'guardarHoje', para: 'esperar' },
        { de: 'esperar', para: 'httpBuscar' }, { de: 'httpBuscar', para: 'achou' },
        { de: 'achou', para: 'ler', saida: 0 }, { de: 'achou', para: 'fimVazio', saida: 1 },
        { de: 'ler', para: 'perto' }, { de: 'perto', para: 'calcular', saida: 0 }, { de: 'perto', para: 'mesclar', saida: 1 },
        { de: 'calcular', para: 'email' }, { de: 'email', para: 'marcar' }, { de: 'marcar', para: 'mesclar' },
        { de: 'mesclar', para: 'descontar' }, { de: 'descontar', para: 'httpFila' }, { de: 'httpFila', para: 'saiu' },
        { de: 'saiu', para: 'contarVolta', saida: 0 }, { de: 'saiu', para: 'avisarAdmin', saida: 1 },
        { de: 'contarVolta', para: 'limite' }, { de: 'limite', para: 'fimLimite', saida: 0 },
        { de: 'limite', para: 'httpBuscar', saida: 1, volta: true }, { de: 'avisarAdmin', para: 'fimLimite' },
      ],
    },
    proposta: {
      id: 1000,
      nos: [
        { id: 'gatilho', tipo: 'gatilho', x: 40, y: 100 + L },
        { id: 'buscar', tipo: 'crud', x: 40 + C, y: 100 + L, saidas: ['encontrou', 'naoEncontrou'], painel: 'buscar', novo: true },
        { id: 'paraCada', tipo: 'iterador', x: 40 + 2 * C, y: 100 + L, saidas: ['cadaItem', 'terminou'], painel: 'iterador', novo: true },
        { id: 'perto', tipo: 'condicional', x: 40 + 3 * C, y: 100, saidas: ['sim', 'nao'] },
        { id: 'email', tipo: 'email', x: 40 + 4 * C, y: 100 },
        { id: 'marcar', tipo: 'crud', x: 40 + 5 * C, y: 100, painel: 'atualizarLembrete' },
        { id: 'resumo', tipo: 'email', x: 40 + 3 * C, y: 100 + 2 * L },
        { id: 'fim', tipo: 'fim', x: 40 + 4 * C, y: 100 + 2 * L },
      ],
      arestas: [
        { de: 'gatilho', para: 'buscar' },
        { de: 'buscar', para: 'paraCada', saida: 0 }, { de: 'buscar', para: 'fim', saida: 1, rota: 'baixo' },
        { de: 'paraCada', para: 'perto', saida: 0 }, { de: 'paraCada', para: 'resumo', saida: 1 },
        { de: 'perto', para: 'email', saida: 0 }, { de: 'perto', para: 'paraCada', saida: 1, volta: true, rota: 'cima' },
        { de: 'email', para: 'marcar' }, { de: 'marcar', para: 'paraCada', volta: true, rota: 'cima' },
        { de: 'resumo', para: 'fim' },
      ],
    },
  },
  encerramento: {
    hoje: {
      id: 1004,
      nos: [
        { id: 'gatilho', tipo: 'gatilho', x: 40, y: 40 },
        { id: 'httpReservar', tipo: 'http', x: 40 + C, y: 40 },
        { id: 'esperar', tipo: 'atraso', x: 40 + 2 * C, y: 40 },
        { id: 'lerReserva', tipo: 'crud', x: 40 + 3 * C, y: 40 },
        { id: 'minha', tipo: 'condicional', x: 40 + 4 * C, y: 40, saidas: ['sim', 'nao'] },
        { id: 'httpListar', tipo: 'http', x: 40, y: 40 + L },
        { id: 'httpCancelar', tipo: 'http', x: 40 + C, y: 40 + L },
        { id: 'encerrar', tipo: 'crud', x: 40 + 2 * C, y: 40 + L },
        { id: 'httpAcesso', tipo: 'http', x: 40 + 3 * C, y: 40 + L },
        { id: 'httpRascunho', tipo: 'http', x: 40 + 4 * C, y: 40 + L },
        { id: 'email', tipo: 'email', x: 40 + C, y: 40 + 2 * L },
        { id: 'fim', tipo: 'fim', x: 40 + 2 * C, y: 40 + 2 * L },
        { id: 'fimOutra', tipo: 'fim', x: 40 + 4 * C, y: 40 + 2 * L },
      ],
      arestas: [
        { de: 'gatilho', para: 'httpReservar' }, { de: 'httpReservar', para: 'esperar' }, { de: 'esperar', para: 'lerReserva' },
        { de: 'lerReserva', para: 'minha' }, { de: 'minha', para: 'httpListar', saida: 0 }, { de: 'minha', para: 'fimOutra', saida: 1 },
        { de: 'httpListar', para: 'httpCancelar' }, { de: 'httpCancelar', para: 'encerrar' }, { de: 'encerrar', para: 'httpAcesso' },
        { de: 'httpAcesso', para: 'httpRascunho' }, { de: 'httpRascunho', para: 'email' }, { de: 'email', para: 'fim' },
      ],
    },
    proposta: {
      id: 1004,
      nos: [
        { id: 'gatilho', tipo: 'gatilho', x: 40, y: 40 },
        { id: 'tarefas', tipo: 'tarefas', x: 40 + C, y: 40, painel: 'tarefas', novo: true },
        { id: 'atualizar', tipo: 'crud', x: 40 + 2 * C, y: 40, painel: 'atualizar', novo: true },
        { id: 'email', tipo: 'email', x: 40 + 3 * C, y: 40 },
        { id: 'fim', tipo: 'fim', x: 40 + 4 * C, y: 40 },
      ],
      arestas: [
        { de: 'gatilho', para: 'tarefas' }, { de: 'tarefas', para: 'atualizar' }, { de: 'atualizar', para: 'email' }, { de: 'email', para: 'fim' },
      ],
    },
  },
}

export function contagem(d: DesenhoDoFluxo) {
  return { nos: d.nos.length, http: d.nos.filter(n => n.tipo === 'http').length }
}

/* ------------------------------------------------------------------ *
 * Execuções do fluxo proposto (rodada 6)                              *
 * A tela é cópia do develop (dev-07, dev-08). PROPOSTA: o alerta do   *
 * nó que terminou com referência não gravada.                         *
 * ------------------------------------------------------------------ */

/** Alerta de um nó que terminou, mas não gravou tudo (PROPOSTA). */
export interface AlertaDoNo { campo: string, total: number, naoGravadas: string[], gravadas: string[] }
export interface NoExecutado {
  no: string
  vezes: number
  inicio: Date
  fim: Date
  entrada: Record<string, unknown>
  saida: Record<string, unknown>
  alertas?: AlertaDoNo[]
}
export interface Execucao {
  id: number
  referencia: string
  versao: string
  inicio: Date
  duracaoMs: number
  /** Nós que rodaram, na ordem. Os que não estão aqui ficam como "Não executado". */
  nos: NoExecutado[]
  /** Arestas percorridas, como "de>para". */
  arestas: string[]
}

function seg(d: Date, s: number) {
  return new Date(d.getTime() + s * 1000)
}

const T_ENC = new Date(2026, 11, 7, 9, 12, 4)
const T_ENC_ANTES = new Date(2026, 11, 3, 16, 40, 11)
const T_LEM = new Date(2026, 11, 7, 9, 0, 0)
const T_LEM_ANTES = new Date(2026, 10, 30, 9, 0, 0)

/** O formulário de encerramento mandou 3 pendências seguintes; 2 não existem. */
const referenciasDoFormulario = ['PND-0155', 'PND-0199', 'PND-0207']

function execucaoDoEncerramento(id: number, referencia: string, inicio: Date, comAlerta: boolean): Execucao {
  const item = comAlerta ? 'PND-0142' : 'PND-0139'
  const relacionadas = comAlerta ? ['PND-0131', 'PND-0155'] : ['PND-0137']
  return {
    id,
    referencia,
    versao: 'v1.4.0',
    inicio,
    duracaoMs: comAlerta ? 1840 : 1210,
    arestas: ['gatilho>tarefas', 'tarefas>atualizar', 'atualizar>email', 'email>fim'],
    nos: [
      { no: 'gatilho', vezes: 1, inicio, fim: inicio, entrada: { item, gatilho: 'item.updated' }, saida: { item } },
      { no: 'tarefas', vezes: 1, inicio: seg(inicio, 0.2), fim: seg(inicio, 0.6), entrada: { item, operacao: 'excluir' }, saida: { quantidade: comAlerta ? 3 : 1, recusadas: comAlerta ? ['Aprovar o parecer do gestor', 'Responder a pesquisa de clima'] : [] } },
      {
        no: 'atualizar', vezes: 1, inicio: seg(inicio, 0.6), fim: seg(inicio, 1.4),
        entrada: { item, relacionadas: comAlerta ? referenciasDoFormulario : ['PND-0137'], lista: 'acrescentar' },
        saida: { item, status: 'encerrada', ultimo_lembrete: null, relacionadas, mgroups: [12] },
        alertas: comAlerta ? [{ campo: 'relacionadas', total: 3, naoGravadas: ['PND-0199', 'PND-0207'], gravadas: ['PND-0155'] }] : undefined,
      },
      { no: 'email', vezes: 1, inicio: seg(inicio, 1.4), fim: seg(inicio, 1.8), entrada: { para: ['Responsável', 'Gestor'] }, saida: { enviado: true } },
      { no: 'fim', vezes: 1, inicio: seg(inicio, 1.8), fim: seg(inicio, 1.8), entrada: {}, saida: {} },
    ],
  }
}

function execucaoDosLembretes(id: number, referencia: string, inicio: Date): Execucao {
  const achado = buscar(buscaDosLembretes())
  const refs = achado.itens.map(p => p.reference)
  const perto = achado.itens.filter(p => paraData(p.data.prazo) <= dataRelativa({ tipo: 'hoje', dias: 7 })).length
  return {
    id,
    referencia,
    versao: 'v1.4.0',
    inicio,
    duracaoMs: 6120,
    arestas: ['gatilho>buscar', 'buscar>paraCada', 'paraCada>perto', 'perto>email', 'email>marcar', 'marcar>paraCada', 'perto>paraCada', 'paraCada>resumo', 'resumo>fim'],
    nos: [
      { no: 'gatilho', vezes: 1, inicio, fim: inicio, entrada: { agendado: '09:00' }, saida: {} },
      { no: 'buscar', vezes: 1, inicio: seg(inicio, 0.1), fim: seg(inicio, 0.4), entrada: { categoria: 'pendencias', limite: 200 }, saida: { quantidade: achado.total, itens: refs, primeiro: refs[0] ?? null } },
      { no: 'paraCada', vezes: refs.length, inicio: seg(inicio, 0.4), fim: seg(inicio, 5.6), entrada: { lista: `${refs.length} itens` }, saida: { total: refs.length, comErro: [] } },
      { no: 'perto', vezes: refs.length, inicio: seg(inicio, 0.5), fim: seg(inicio, 5.5), entrada: {}, saida: { sim: perto, nao: refs.length - perto } },
      { no: 'email', vezes: perto, inicio: seg(inicio, 0.6), fim: seg(inicio, 5.5), entrada: {}, saida: { enviados: perto } },
      { no: 'marcar', vezes: perto, inicio: seg(inicio, 0.7), fim: seg(inicio, 5.6), entrada: {}, saida: { ultimo_lembrete: '2026-12-07' } },
      { no: 'resumo', vezes: 1, inicio: seg(inicio, 5.7), fim: seg(inicio, 6.1), entrada: {}, saida: { enviado: true } },
      { no: 'fim', vezes: 1, inicio: seg(inicio, 6.1), fim: seg(inicio, 6.1), entrada: {}, saida: {} },
    ],
  }
}

export const execucoes: Record<ChaveDoFluxo, Execucao[]> = {
  encerramento: [
    execucaoDoEncerramento(15231, 'aR7kQ2mVx9TfLc3N', T_ENC, true),
    execucaoDoEncerramento(15198, 'Lp4Wd8sJh1KqZr6B', T_ENC_ANTES, false),
  ],
  lembretes: [
    execucaoDosLembretes(15240, 'Hq9Zt3NcV7mXb2Ra', T_LEM),
    execucaoDosLembretes(15214, 'Ve2Ks6PdQ4wYj8Tn', T_LEM_ANTES),
  ],
}

export function alertasDa(e: Execucao) {
  return e.nos.reduce((n, x) => n + (x.alertas?.length ?? 0), 0)
}
