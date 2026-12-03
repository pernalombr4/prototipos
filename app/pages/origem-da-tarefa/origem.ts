/**
 * Monta a origem de uma tarefa a partir da cadeia do banco:
 * tarefa.node_execution -> nó executado -> execução -> fluxo e item.
 *
 * A tela nunca recebe "pode" ou "não pode" solto: recebe o caso inteiro,
 * para o texto dizer por que o link está ou não está ali.
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'
import {
  type Gatilho, type ItemDeOrigem, type NoExecutado, type Perfil,
  execucoes, execucoesForaDoHistorico, fluxos, fluxosQueOPerfilAbre, gatilhoDaExecucao,
  itens, nosExecutados,
} from './mocks'

export type EstadoDaExecucao = 'working' | 'completed' | 'error' | 'fora-do-historico'

export interface OrigemPorFluxo {
  tipo: 'fluxo'
  fluxoId: number
  fluxoNome: string
  fluxoIcone: string
  /** O fluxo foi apagado depois de criar a tarefa: sem link, com o nome gravado. */
  fluxoApagado: boolean
  fluxoApagadoEm: Date | null
  /** Quem vê pode abrir o fluxo e as execuções dele. */
  podeAbrir: boolean
  execucaoId: number
  execucaoReferencia: string
  execucaoInicio: Date
  execucaoFim: Date | null
  execucaoEstado: EstadoDaExecucao
  versao: string | null
  no: NoExecutado
  gatilho: Gatilho | null
  item: ItemDeOrigem | null
}

export interface OrigemManual {
  tipo: 'manual'
  criador: number
  criadaEm: Date
}

export type Origem = OrigemPorFluxo | OrigemManual

export function origemDaTarefa(tarefa: Task, perfil: Perfil): Origem | null {
  if (!tarefa.node_execution) {
    return { tipo: 'manual', criador: tarefa.creator as number, criadaEm: tarefa.created_at as Date }
  }

  const no = nosExecutados[tarefa.node_execution as number]
  if (!no) return null

  const execId = no.workflow_execution as number
  const exec = execucoes[execId]
  const fora = execucoesForaDoHistorico[execId]
  const fluxoId = (exec?.workflow ?? fora?.workflow) as number
  const fluxo = fluxos[fluxoId]
  if (!fluxo) return null

  const abre = fluxosQueOPerfilAbre[perfil]
  const fluxoApagado = fluxo.status === 'deleted'
  const itemId = (exec?.item ?? tarefa.item) as number | null

  return {
    tipo: 'fluxo',
    fluxoId,
    fluxoNome: fluxo.name,
    fluxoIcone: fluxo.icon ?? 'i-lucide-workflow',
    fluxoApagado,
    fluxoApagadoEm: (fluxo.deleted_at as Date | null | undefined) ?? null,
    podeAbrir: !fluxoApagado && (abre === 'todos' || abre.includes(fluxoId)),
    execucaoId: execId,
    execucaoReferencia: (exec?.reference ?? fora?.reference) as string,
    execucaoInicio: (exec?.created_at ?? fora?.created_at) as Date,
    execucaoFim: (exec?.stopped_at as Date | null) ?? null,
    execucaoEstado: exec ? (exec.status as EstadoDaExecucao) : 'fora-do-historico',
    versao: exec?.version ?? null,
    no,
    gatilho: gatilhoDaExecucao[execId] ?? null,
    item: itemId ? (itens[itemId] ?? null) : null,
  }
}

/** Data e hora curtas no idioma da tela: "03/12/2026, 11:55". */
export function dataHora(data: Date, idioma: string) {
  return new Intl.DateTimeFormat(idioma, {
    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
    timeZone: 'America/Sao_Paulo',
  }).format(data)
}

export function dataCurta(data: Date, idioma: string) {
  return new Intl.DateTimeFormat(idioma, {
    day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Sao_Paulo',
  }).format(data)
}
