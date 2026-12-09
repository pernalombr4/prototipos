/**
 * Dado do protótipo creditos-de-ia-no-admin. Tudo inventado: pessoas, e-mails, workspaces, saldos e uso.
 *
 * A forma vem do back de develop (2026-12-09): carteira (en-financial, wallet), transação
 * (wallet-transaction), plano, assinatura e cota (en-plans: plan, plan-product, subscription,
 * quota-usage). Os planos e as cotas incluídas copiam o seed do en-plans (Basic, Standard, Advanced;
 * Créditos de IA 1.000, 2.000 e 4.000 por período), que o próprio seed marca como valor a calibrar.
 */
import type { Plan, Subscription, Wallet } from '@be-enlighten/enspace-sdk-schemas'

/* -------------------------------------------------------------------------- *
 * Planos e cotas                                                              *
 * -------------------------------------------------------------------------- */

export type CodigoDoPlano = 'basic' | 'standard' | 'advanced'

export type Plano = Pick<Plan, 'id' | 'name' | 'code' | 'interval' | 'sort'> & { code: CodigoDoPlano }

export const planos: Plano[] = [
  { id: 1, name: 'Basic', code: 'basic', interval: 'monthly', sort: 1 },
  { id: 2, name: 'Standard', code: 'standard', interval: 'monthly', sort: 2 },
  { id: 3, name: 'Advanced', code: 'advanced', interval: 'monthly', sort: 3 },
]

/**
 * Produto do catálogo (en-plans, product): código, nome, unidade e se é recorrente (estado, como assentos)
 * ou medido no período (soma ou contagem).
 */
export interface Produto { code: string, name: string, unit: string, recurring: boolean }

export const produtos: Produto[] = [
  { code: 'ai_credits', name: 'Créditos de IA', unit: 'crédito', recurring: false },
  { code: 'document_ocr', name: 'OCR de Documentos', unit: 'crédito', recurring: false },
  { code: 'web_search', name: 'Busca Web', unit: 'crédito', recurring: false },
  { code: 'node_executions', name: 'Execuções de Nós Spaceflow', unit: 'execução', recurring: false },
  { code: 'emails_sent', name: 'E-mails Enviados', unit: 'e-mail', recurring: false },
  { code: 'external_tasks', name: 'Tarefas Externas', unit: 'interação', recurring: false },
  { code: 'members_full', name: 'Membros Full', unit: 'membro', recurring: true },
  { code: 'members_standard', name: 'Membros Standard', unit: 'membro', recurring: true },
]

/** A cota do plano (en-plans, plan-product): unidades incluídas, se permite excedente e o preço dele. */
export interface Cota { produto: string, incluido: number, permiteExcedente: boolean, precoExcedente: number | null }

const c = (produto: string, incluido: number, precoExcedente: number | null): Cota =>
  ({ produto, incluido, permiteExcedente: precoExcedente !== null, precoExcedente })

export const cotasDoPlano: Record<CodigoDoPlano, Cota[]> = {
  basic: [c('ai_credits', 1000, 1), c('document_ocr', 200, 1), c('web_search', 100, 1), c('node_executions', 15000, 1), c('emails_sent', 10000, 1), c('external_tasks', 500, 40), c('members_full', 1, 500), c('members_standard', 2, 200)],
  standard: [c('ai_credits', 2000, 1), c('document_ocr', 500, 1), c('web_search', 300, 1), c('node_executions', 45000, 1), c('emails_sent', 30000, 1), c('external_tasks', 1500, 40), c('members_full', 2, 500), c('members_standard', 5, 200)],
  advanced: [c('ai_credits', 4000, 1), c('document_ocr', 1500, 1), c('web_search', 800, 1), c('node_executions', 150000, 1), c('emails_sent', 50000, 1), c('external_tasks', 4000, 40), c('members_full', 5, 500), c('members_standard', 10, 200)],
}

/* -------------------------------------------------------------------------- *
 * Carteiras                                                                   *
 * -------------------------------------------------------------------------- */

/**
 * NOVO (card da carteira ilimitada): o modo de uso. Hoje a carteira não tem esse campo; `limitado` é a
 * regra de hoje (o uso de IA para quando o saldo fica abaixo de 1 crédito).
 */
export type ModoDeUso = 'limitado' | 'ilimitado'

export type Carteira = Pick<Wallet, 'id' | 'reference' | 'name' | 'status' | 'balance'> & {
  /** O dono da carteira. O admin mostra nome e e-mail; o modelo guarda só o id. */
  dono: { nome: string, email: string }
  /** Os workspaces que a carteira atende (no modelo, ids). */
  workspaces: number[]
  created_at: string
  updated_at: string
  modo: ModoDeUso
  /** NOVO, a confirmar: quando a carteira passou para o uso ilimitado. */
  ilimitadoDesde?: string
}

export const carteiras: Carteira[] = [
  { id: 1418, reference: 'Kp3vRz8QmWn2LxT6yHc0BdA5sJfE9gUo', name: 'user_wallet', status: 'active', balance: -1284, modo: 'ilimitado', ilimitadoDesde: '2026-11-03T10:12:00-03:00', dono: { nome: 'Renata Moura', email: 'renata.moura@exemplo.com.br' }, workspaces: [1, 2], created_at: '2026-03-02T09:00:00-03:00', updated_at: '2026-12-09T11:40:00-03:00' },
  { id: 1417, reference: 'Tq7NwY2bHs5KcV0rMe8ZdL1xGa4PjU3f', name: 'user_wallet', status: 'active', balance: 2450, modo: 'limitado', dono: { nome: 'Caio Brandão', email: 'caio.brandao@aurora-juridico.com.br' }, workspaces: [3], created_at: '2026-04-15T14:20:00-03:00', updated_at: '2026-12-08T17:05:00-03:00' },
  { id: 1416, reference: 'Fz1QeA6vLp9WsN3tKd7YbR0cHm5UxJ2g', name: 'user_wallet', status: 'active', balance: 186, modo: 'limitado', dono: { nome: 'Marina Okabe', email: 'marina.okabe@operacoessul.com.br' }, workspaces: [4], created_at: '2026-05-20T08:30:00-03:00', updated_at: '2026-12-09T09:14:00-03:00' },
  { id: 1415, reference: 'Hc4LwT8nQz2VyP6sXe0KdM9rBa1GjF7u', name: 'user_wallet', status: 'active', balance: 0, modo: 'limitado', dono: { nome: 'Helena Duarte', email: 'helena.duarte@escritoriolima.adv.br' }, workspaces: [5], created_at: '2026-06-11T16:45:00-03:00', updated_at: '2026-12-02T10:00:00-03:00' },
  { id: 1414, reference: 'Nd0YpR3kWm7QsL1vTe5ZcH8xBf2JgA6u', name: 'user_wallet', status: 'active', balance: 930, modo: 'limitado', dono: { nome: 'Otávio Siqueira Albuquerque de Montenegro', email: 'otavio.montenegro@vertice-comercial.com.br' }, workspaces: [6], created_at: '2026-07-01T11:10:00-03:00', updated_at: '2026-12-07T15:22:00-03:00' },
  { id: 1413, reference: 'Ws6KfB1rLq4YnT8pZe2HcM0vXd7UjG3a', name: 'user_wallet', status: 'active', balance: -3518, modo: 'ilimitado', ilimitadoDesde: '2026-10-21T09:00:00-03:00', dono: { nome: 'Igor Pacheco', email: 'igor.pacheco@exemplo.com.br' }, workspaces: [7], created_at: '2026-02-18T10:00:00-03:00', updated_at: '2026-12-09T12:02:00-03:00' },
  { id: 1412, reference: 'Lm9TzQ2vRe5WkN8yHs1BdC4xPa7FjU0g', name: 'user_wallet', status: 'active', balance: 12, modo: 'limitado', dono: { nome: 'Beatriz Lemos', email: 'beatriz.lemos@clinicavida.com.br' }, workspaces: [8], created_at: '2026-08-09T13:35:00-03:00', updated_at: '2026-12-06T08:48:00-03:00' },
  { id: 1411, reference: 'Rb3HcW7kTz0QyL5vNe9XdM2sPf6GjA1u', name: 'user_wallet', status: 'suspended', balance: 400, modo: 'limitado', dono: { nome: 'Fábio Antunes', email: 'fabio.antunes@exemplo-logistica.com.br' }, workspaces: [], created_at: '2026-08-22T09:05:00-03:00', updated_at: '2026-11-30T18:00:00-03:00' },
  { id: 1410, reference: 'Yv8PdK2wLq6TzN0rHe4BcM7xSa1FjG5u', name: 'user_wallet', status: 'active', balance: 5000, modo: 'limitado', dono: { nome: 'Joana Teixeira', email: 'joana.teixeira@construtora-pilar.com.br' }, workspaces: [9], created_at: '2026-09-03T10:40:00-03:00', updated_at: '2026-12-01T11:11:00-03:00' },
  { id: 1409, reference: 'Qe1NzT5vWk9RyL3pMs7HdB0xCa4GjF8u', name: 'user_wallet', status: 'active', balance: 1, modo: 'limitado', dono: { nome: 'Rafael Nunes', email: 'rafael.nunes@exemplo.com.br' }, workspaces: [], created_at: '2026-10-14T15:00:00-03:00', updated_at: '2026-10-14T15:00:00-03:00' },
]

/* -------------------------------------------------------------------------- *
 * Workspaces e assinaturas                                                    *
 * -------------------------------------------------------------------------- */

export interface WorkspaceDoAdmin {
  id: number
  name: string
  reference: string
  status: 'active' | 'blocked'
  carteira: number
  created_at: string
  ultimaInteracao: string
}

export const workspaces: WorkspaceDoAdmin[] = [
  { id: 1, name: 'Time de Produto', reference: 'time-de-produto', status: 'active', carteira: 1418, created_at: '2026-03-02T09:05:00-03:00', ultimaInteracao: '2026-12-09T11:40:00-03:00' },
  { id: 2, name: 'Suporte interno', reference: 'suporte-interno', status: 'active', carteira: 1418, created_at: '2026-03-10T10:00:00-03:00', ultimaInteracao: '2026-12-09T12:02:00-03:00' },
  { id: 3, name: 'Jurídico Aurora', reference: 'juridico-aurora', status: 'active', carteira: 1417, created_at: '2026-04-15T14:25:00-03:00', ultimaInteracao: '2026-12-08T17:05:00-03:00' },
  { id: 4, name: 'Operações Sul', reference: 'operacoes-sul', status: 'active', carteira: 1416, created_at: '2026-05-20T08:35:00-03:00', ultimaInteracao: '2026-12-09T09:14:00-03:00' },
  { id: 5, name: 'Escritório Lima Advogados Associados', reference: 'escritorio-lima', status: 'active', carteira: 1415, created_at: '2026-06-11T16:50:00-03:00', ultimaInteracao: '2026-12-02T10:00:00-03:00' },
  { id: 6, name: 'Comercial Vértice', reference: 'comercial-vertice', status: 'active', carteira: 1414, created_at: '2026-07-01T11:15:00-03:00', ultimaInteracao: '2026-12-07T15:22:00-03:00' },
  { id: 7, name: 'Laboratório de agentes', reference: 'laboratorio-de-agentes', status: 'active', carteira: 1413, created_at: '2026-02-18T10:05:00-03:00', ultimaInteracao: '2026-12-09T12:02:00-03:00' },
  { id: 8, name: 'Clínica Vida', reference: 'clinica-vida', status: 'active', carteira: 1412, created_at: '2026-08-09T13:40:00-03:00', ultimaInteracao: '2026-12-06T08:48:00-03:00' },
  { id: 9, name: 'Construtora Pilar', reference: 'construtora-pilar', status: 'active', carteira: 1410, created_at: '2026-09-03T10:45:00-03:00', ultimaInteracao: '2026-12-01T11:11:00-03:00' },
]

export type Assinatura = Pick<Subscription, 'id' | 'reference' | 'status'> & {
  workspace: number
  plano: CodigoDoPlano
  planoPendente: CodigoDoPlano | null
  started_at: string
  current_period_start: string
  current_period_end: string
  created_at: string
  /** Assinatura paga pelo Stripe: a renovação vem do Stripe, não do cron local. */
  stripe: boolean
}

export const assinaturas: Assinatura[] = [
  { id: 6, reference: 'aX2kV9pQ7mT1wL4yZ8cR3nB6hJ0sD5fG', status: 'active', workspace: 3, plano: 'advanced', planoPendente: null, started_at: '2026-09-22T10:00:00-03:00', current_period_start: '2026-11-21T10:00:00-03:00', current_period_end: '2026-12-21T10:00:00-03:00', created_at: '2026-09-22T10:00:00-03:00', stripe: true },
  { id: 5, reference: 'bY3lW0qR8nU2xM5zA9dS4oC7iK1tE6gH', status: 'active', workspace: 4, plano: 'standard', planoPendente: null, started_at: '2026-10-28T09:30:00-03:00', current_period_start: '2026-11-27T09:30:00-03:00', current_period_end: '2026-12-27T09:30:00-03:00', created_at: '2026-10-28T09:30:00-03:00', stripe: true },
  { id: 4, reference: 'cZ4mX1rS9oV3yN6aB0eT5pD8jL2uF7hI', status: 'active', workspace: 6, plano: 'standard', planoPendente: 'basic', started_at: '2026-08-14T15:00:00-03:00', current_period_start: '2026-11-13T15:00:00-03:00', current_period_end: '2026-12-13T15:00:00-03:00', created_at: '2026-08-14T15:00:00-03:00', stripe: false },
  { id: 3, reference: 'dA5nY2sT0pW4zO7bC1fU6qE9kM3vG8iJ', status: 'past_due', workspace: 8, plano: 'basic', planoPendente: null, started_at: '2026-09-01T08:00:00-03:00', current_period_start: '2026-11-01T08:00:00-03:00', current_period_end: '2026-12-01T08:00:00-03:00', created_at: '2026-09-01T08:00:00-03:00', stripe: false },
  { id: 2, reference: 'eB6oZ3tU1qX5aP8cD2gV7rF0lN4wH9jK', status: 'active', workspace: 9, plano: 'basic', planoPendente: null, started_at: '2026-09-03T11:00:00-03:00', current_period_start: '2026-12-03T11:00:00-03:00', current_period_end: '2027-01-02T11:00:00-03:00', created_at: '2026-09-03T11:00:00-03:00', stripe: false },
]

/**
 * Uso no período atual (en-plans, quota-usage `used`; nos recorrentes, a contagem ao vivo). Workspace sem
 * linha usa zero.
 */
export const usoNoPeriodo: Record<number, Record<string, number>> = {
  3: { ai_credits: 3120, document_ocr: 940, web_search: 212, node_executions: 61830, emails_sent: 18204, external_tasks: 1310, members_full: 4, members_standard: 9 },
  4: { ai_credits: 2340, document_ocr: 120, web_search: 300, node_executions: 44120, emails_sent: 9870, external_tasks: 1612, members_full: 2, members_standard: 5 },
  6: { ai_credits: 640, document_ocr: 35, web_search: 18, node_executions: 8204, emails_sent: 2210, external_tasks: 96, members_full: 2, members_standard: 3 },
  8: { ai_credits: 1000, document_ocr: 61, web_search: 4, node_executions: 2950, emails_sent: 830, external_tasks: 12, members_full: 1, members_standard: 2 },
  9: { ai_credits: 118, document_ocr: 0, web_search: 9, node_executions: 1402, emails_sent: 311, external_tasks: 0, members_full: 1, members_standard: 1 },
}

/* -------------------------------------------------------------------------- *
 * Transações                                                                  *
 * -------------------------------------------------------------------------- */

export interface Transacao {
  id: number
  carteira: number
  tipo: 'credit' | 'debit'
  valor: number
  descricao: string
  data: string
}

/** As descrições seguem as do back: "Uso BENI AI por … em …", "Uso do agente … por … em …", "Uso excedente: …". */
export const transacoes: Transacao[] = [
  { id: 52091, carteira: 1418, tipo: 'debit', valor: 6, descricao: 'Uso BENI AI por Renata Moura em Time de Produto (chat: q8Lw2NvT0bXk)', data: '2026-12-09T11:40:00-03:00' },
  { id: 52088, carteira: 1418, tipo: 'debit', valor: 41, descricao: 'Uso do agente Revisor de contratos por Igor Pacheco em Suporte interno', data: '2026-12-09T10:58:00-03:00' },
  { id: 52071, carteira: 1418, tipo: 'debit', valor: 4, descricao: 'Uso BENI AI por Renata Moura em Time de Produto (chat: q8Lw2NvT0bXk)', data: '2026-12-09T09:31:00-03:00' },
  { id: 52040, carteira: 1418, tipo: 'debit', valor: 73, descricao: 'Uso do agente Analista de chamados por Renata Moura em Suporte interno', data: '2026-12-08T17:22:00-03:00' },
  { id: 51996, carteira: 1418, tipo: 'debit', valor: 3, descricao: 'Uso de IA por Renata Moura em Time de Produto', data: '2026-12-08T14:10:00-03:00' },
  { id: 50112, carteira: 1418, tipo: 'credit', valor: 2000, descricao: 'Recarga mensal', data: '2026-10-01T09:00:00-03:00' },
  { id: 52090, carteira: 1417, tipo: 'debit', valor: 12, descricao: 'Uso BENI AI por Caio Brandão em Jurídico Aurora (chat: Zr4Tq1mPw8Ue)', data: '2026-12-08T17:05:00-03:00' },
  { id: 49870, carteira: 1417, tipo: 'credit', valor: 2500, descricao: 'Pedido de crédito aprovado', data: '2026-09-25T13:00:00-03:00' },
  { id: 52085, carteira: 1416, tipo: 'debit', valor: 120, descricao: 'Uso excedente: Créditos de IA', data: '2026-12-09T09:14:00-03:00' },
  { id: 52012, carteira: 1416, tipo: 'debit', valor: 220, descricao: 'Uso excedente: Créditos de IA', data: '2026-12-08T16:40:00-03:00' },
  { id: 51210, carteira: 1416, tipo: 'credit', valor: 526, descricao: 'Pedido de crédito aprovado', data: '2026-11-20T10:00:00-03:00' },
  { id: 51990, carteira: 1415, tipo: 'debit', valor: 2, descricao: 'Uso BENI AI por Helena Duarte em Escritório Lima Advogados Associados (chat: Mv0Ld6sYq2Hc)', data: '2026-12-02T10:00:00-03:00' },
  { id: 52089, carteira: 1413, tipo: 'debit', valor: 288, descricao: 'Uso do agente Classificador de e-mails por Igor Pacheco em Laboratório de agentes', data: '2026-12-09T12:02:00-03:00' },
]
