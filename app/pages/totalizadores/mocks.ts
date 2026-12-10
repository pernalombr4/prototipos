/**
 * Dado do protótipo Totalizadores: a categoria Contratos com 32 itens e 24 Tarefas Rápidas.
 *
 * Tudo inventado. A estrutura vem do develop e dos schemas do `@be-enlighten/enspace-sdk-schemas`:
 * `ModelView` (model_type table | kanban, config.columns, config.groupBy) e `Task` (status, priority, points).
 * O campo numérico do item é o `EnlNumber`, com o formato (moeda, decimal, percentual) na configuração do campo.
 *
 * INVENTADO: `config.totais`, onde a visualização guarda os cálculos. O schema de hoje não tem a chave e
 * descarta chave desconhecida ao salvar.
 */
import type { ModelView, Task } from '@be-enlighten/enspace-sdk-schemas'

export const workspace = { name: 'Aurora Serviços', reference: 'aurora-servicos' }
export const categoria = { name: 'Contratos', slug: 'contratos' }
export const HOJE = '2026-12-10'

export interface Membro { id: number, nome: string, iniciais: string }
export const membros: Membro[] = [
  { id: 1, nome: 'Ana Ribeiro', iniciais: 'AR' },
  { id: 2, nome: 'Bruno Tavares', iniciais: 'BT' },
  { id: 3, nome: 'Carla Nunes', iniciais: 'CN' },
  { id: 4, nome: 'Diego Martins', iniciais: 'DM' },
  { id: 5, nome: 'Lívia Assunção', iniciais: 'LA' },
]
export const membro = (id: number | null) => membros.find(m => m.id === id)

/* ---------- campos ---------- */

export type TipoDeCampo = 'texto' | 'selecao' | 'pessoa' | 'data' | 'numero'
export type Formato = 'moeda' | 'decimal' | 'percentual'

export interface Campo {
  path: string
  /** Campo da categoria: dado do workspace, não se traduz. Campo da tarefa: chave de `textos.camposDaTarefa`. */
  label: string
  tipo: TipoDeCampo
  formato?: Formato
  casas?: number
}

export const CAMPOS_DO_ITEM: Campo[] = [
  { path: 'reference', label: 'Referência', tipo: 'texto' },
  { path: 'cliente', label: 'Cliente', tipo: 'texto' },
  { path: 'status', label: 'Status', tipo: 'selecao' },
  { path: 'responsavel', label: 'Responsável', tipo: 'pessoa' },
  { path: 'valor', label: 'Valor do contrato', tipo: 'numero', formato: 'moeda', casas: 2 },
  { path: 'parcelas', label: 'Parcelas', tipo: 'numero', formato: 'decimal', casas: 0 },
  { path: 'desconto', label: 'Desconto', tipo: 'numero', formato: 'percentual', casas: 1 },
  { path: 'vencimento', label: 'Vencimento', tipo: 'data' },
]

export const CAMPOS_DA_TAREFA: Campo[] = [
  { path: 'name', label: 'nome', tipo: 'texto' },
  { path: 'status', label: 'status', tipo: 'selecao' },
  { path: 'assigned_to', label: 'responsavel', tipo: 'pessoa' },
  { path: 'priority', label: 'prioridade', tipo: 'selecao' },
  { path: 'points', label: 'pontos', tipo: 'numero', formato: 'decimal', casas: 0 },
  { path: 'due_date', label: 'vencimento', tipo: 'data' },
]

export const CAMPOS_DO_QUADRO_DE_TAREFAS = CAMPOS_DA_TAREFA.filter(c => c.path !== 'name' && c.path !== 'status')

/* ---------- itens ---------- */

export const FASES = ['Em negociação', 'Aguardando assinatura', 'Assinado', 'Encerrado'] as const
export type Fase = typeof FASES[number]

export interface Contrato {
  id: number
  reference: string
  cliente: string
  status: Fase
  responsavel: number | null
  valor: number | null
  parcelas: number | null
  /** O EnlNumber em percentual guarda a fração: 0.05 aparece como 5,0%. */
  desconto: number | null
  vencimento: string | null
}

const clientes = ['Transportes Lima', 'Agro Vale Verde', 'Construtora Ponte Alta', 'Rede Sabor Mineiro', 'Clínica Bem Viver', 'Metalúrgica Fênix', 'Escola Novo Saber', 'Hotel Mar Azul', 'Farmácia Central', 'Logística Rota Sul', 'Têxtil Aurora', 'Padaria Pão Dourado', 'Laboratório Vita', 'Mercado Bom Preço', 'Auto Peças Veloz', 'Gráfica Ponto Final']
const valores = [48000, 12500, 236000, 8900, 31750, 99000, null, 15400, 64200, 27800, 182500, 5600, 43000, 76300, 21000, 9800, 130000, 18250, null, 52700, 7400, 88800, 39900, 26600, 112000, 14300, 61500, 23900, 47250, 6100, 154000, 35500]
const parcelas = [12, 6, 24, 3, 12, 18, null, 6, 12, 10, 24, 1, 12, 12, 6, 3, 24, 6, null, 12, 1, 18, 12, 10, 24, 6, 12, 8, 12, 2, 24, 12]
const descontos = [0.05, 0, 0.1, null, 0.03, 0.08, null, 0, 0.05, 0.02, 0.12, null, 0.04, 0.06, 0, null, 0.1, 0.03, null, 0.05, 0, 0.07, 0.04, 0.02, 0.09, 0, 0.05, 0.03, 0.04, null, 0.11, 0.05]
const fases: Fase[] = ['Em negociação', 'Aguardando assinatura', 'Assinado', 'Encerrado']

export const CONTRATOS: Contrato[] = valores.map((valor, i) => ({
  id: i + 1,
  reference: `CON-${String(2041 + i).padStart(4, '0')}`,
  cliente: clientes[i % clientes.length]!,
  status: fases[(i * 7 + Math.floor(i / 5)) % 4]!,
  responsavel: i % 9 === 4 ? null : membros[i % membros.length]!.id,
  valor,
  parcelas: parcelas[i]!,
  desconto: descontos[i]!,
  vencimento: i % 6 === 5 ? null : `2027-${String((i % 12) + 1).padStart(2, '0')}-${String((i * 3) % 27 + 1).padStart(2, '0')}`,
}))

/* ---------- tarefas ---------- */

export type Situacao = Task['status']
export type Prioridade = Task['priority']
export const SITUACOES: Situacao[] = ['pending', 'working', 'blocked', 'completed']

export interface Tarefa {
  id: number
  name: string
  status: Situacao
  priority: Prioridade
  assigned_to: number | null
  points: number
  due_date: string | null
}

const nomes = ['Revisar cláusula de reajuste', 'Enviar minuta ao cliente', 'Conferir garantias', 'Atualizar tabela de preços', 'Agendar reunião de kickoff', 'Validar dados de faturamento', 'Coletar assinatura do diretor', 'Registrar aditivo', 'Responder dúvida do jurídico', 'Calcular multa rescisória', 'Arquivar contrato encerrado', 'Preparar proposta de renovação', 'Checar certidões', 'Ajustar cronograma de entregas', 'Emitir nota de débito', 'Revisar SLA do contrato', 'Montar dossiê do cliente', 'Conferir índice de correção', 'Negociar prazo de pagamento', 'Treinar equipe do cliente', 'Encerrar pendências fiscais', 'Revisar seguro do contrato', 'Organizar pasta de anexos', 'Validar cadastro do fornecedor']
const pontos = [3, 5, 2, 8, 1, 3, 2, 5, 0, 8, 1, 13, 2, 5, 3, 0, 8, 2, 5, 3, 1, 3, 0, 5]
const prioridades: Prioridade[] = ['normal', 'high', 'low', 'urgent']

export const TAREFAS: Tarefa[] = nomes.map((name, i) => ({
  id: 7300 + i,
  name,
  status: SITUACOES[(i * 5 + Math.floor(i / 4)) % 4]!,
  priority: prioridades[(i * 3) % 4]!,
  assigned_to: i % 7 === 6 ? null : membros[i % membros.length]!.id,
  points: pontos[i]!,
  due_date: i % 5 === 4 ? null : `2026-12-${String((i * 2) % 28 + 1).padStart(2, '0')}`,
}))

/* ---------- visualizações ---------- */

export type Operacao = 'soma' | 'media' | 'minimo' | 'maximo' | 'preenchidos' | 'vazios'
export interface CalculoDoQuadro { campo: string, operacao: Operacao }

/** INVENTADO: a visualização guarda os cálculos. Tabela: 1 por coluna. Quadro: até 3, iguais em todas as colunas. */
/** mostrar: os cálculos ligados na visualização (engrenagem › Mostrar cálculos); desligado, os cálculos ficam guardados. */
/** Os cálculos do kanban, por coluna (chave: o valor da coluna). Coluna sem chave não tem cálculo. */
export type CalculosPorColuna = Record<string, CalculoDoQuadro[]>
export interface Totais { mostrar: boolean, tabela: Record<string, Operacao>, quadro: CalculosPorColuna }

export type Visualizacao = Pick<ModelView, 'reference' | 'name' | 'model_type'> & {
  modelo: 'itens' | 'tarefas'
  config: { groupBy?: string, totais: Totais }
}

const nasColunas = (colunas: readonly string[], calculos: CalculoDoQuadro[]): CalculosPorColuna => Object.fromEntries(colunas.map(c => [c, calculos.map(k => ({ ...k }))]))

export const visualizacoesIniciais = (): Visualizacao[] => [
  { reference: 'default', name: 'Todos', model_type: 'table', modelo: 'itens', config: { totais: { mostrar: true, tabela: {}, quadro: {} } } },
  { reference: 'carteira', name: 'Carteira', model_type: 'table', modelo: 'itens', config: { totais: { mostrar: true, tabela: { valor: 'soma', desconto: 'media', responsavel: 'vazios' }, quadro: {} } } },
  { reference: 'funil', name: 'Funil de contratos', model_type: 'kanban', modelo: 'itens', config: { groupBy: 'status', totais: { mostrar: true, tabela: {}, quadro: nasColunas(FASES.filter(f => f !== 'Encerrado'), [{ campo: 'valor', operacao: 'soma' }]) } } },
  { reference: 'rapidas', name: 'rapidas', model_type: 'kanban', modelo: 'tarefas', config: { groupBy: 'status', totais: { mostrar: true, tabela: {}, quadro: nasColunas(SITUACOES, [{ campo: 'points', operacao: 'soma' }]) } } },
  { reference: 'lista', name: 'lista', model_type: 'table', modelo: 'tarefas', config: { totais: { mostrar: true, tabela: { points: 'soma' }, quadro: {} } } },
]
