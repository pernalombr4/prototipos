/**
 * O dado da tela do Spaceflow deste protótipo: 1 fluxo, "Demanda aprovada vai para produção", com o gatilho, o nó
 * Operações CRUD › Atualizar que grava Status = Em produção e o fim.
 *
 * Estrutura copiada do develop via protótipo `nos-de-dados-do-spaceflow` (2026-12-05): o desenho do fluxo (nós,
 * posição e arestas), a configuração do Atualizar (Nome do Nó, Item de referência e Campos da Ação) e os campos da
 * categoria. Nada aqui é proposta, menos o que leva PROPOSTA no comentário.
 * Valores inventados: nomes, referências e números são fictícios.
 */
import { STATUS } from './mocks'

export { STATUS }

/** Id do fluxo, para a trilha (Configurações › Dados › Spaceflows › id). */
export const ID_DO_FLUXO = 618
export const REFERENCIA_DO_FLUXO = 'wf-7Hc3NvQ8tR1mXa5LpE2kZy9D'
export const VERSAO_DO_FLUXO = 'v1.2.0'

/* ------------------------------------------------------------------ *
 * Campos da categoria Demandas que o Atualizar oferece                *
 * ------------------------------------------------------------------ */

export type TipoDoCampo = 'opcoes' | 'pessoa'
export interface CampoDoSpaceflow {
  refId: string
  name: string
  tipo: TipoDoCampo
  icone: string
  options?: { label: string, value: string }[]
}

export const CAMPOS_DO_SPACEFLOW: CampoDoSpaceflow[] = [
  { refId: 'status', name: 'Status', tipo: 'opcoes', icone: 'i-lucide-list', options: STATUS.map(o => ({ label: o.label, value: o.value })) },
  {
    refId: 'tipo',
    name: 'Tipo',
    tipo: 'opcoes',
    icone: 'i-lucide-list',
    options: [
      { label: 'Bug', value: 'bug' },
      { label: 'Melhoria', value: 'melhoria' },
      { label: 'Nova funcionalidade', value: 'nova_funcionalidade' },
    ],
  },
  {
    refId: 'prioridade',
    name: 'Prioridade',
    tipo: 'opcoes',
    icone: 'i-lucide-circle-dot',
    options: [
      { label: 'Baixa', value: 'baixa' },
      { label: 'Média', value: 'media' },
      { label: 'Alta', value: 'alta' },
      { label: 'Crítica', value: 'critica' },
    ],
  },
  { refId: 'responsavel_produto', name: 'Responsável de produto', tipo: 'pessoa', icone: 'i-lucide-user' },
]

/* ------------------------------------------------------------------ *
 * Configuração do nó Atualizar                                        *
 * ------------------------------------------------------------------ */

export interface CampoAtualizado {
  id: number
  campo: string
  /** Valor da opção ou variável, como `{{Start.item.Responsável de produto}}`. */
  valor: string
}

/**
 * PROPOSTA: o que o nó faz quando a gravação esbarra numa regra de tarefas da categoria.
 * `falhar` (padrão): o nó não grava e a execução termina com erro.
 * `ignorar`: o nó grava mesmo com tarefa aberta, e o log registra que a regra foi ignorada.
 */
export type QuandoARegraBarra = 'falhar' | 'ignorar'

export interface ConfiguracaoDoAtualizar {
  label: string
  item: string
  campos: CampoAtualizado[]
  /** PROPOSTA */
  regraDeTarefas: QuandoARegraBarra
}

export function atualizarDaProducao(): ConfiguracaoDoAtualizar {
  return {
    label: 'Levar para produção',
    item: '{{Start.item}}',
    campos: [{ id: 1, campo: 'status', valor: 'em_producao' }],
    regraDeTarefas: 'falhar',
  }
}

/* Variáveis de Entrada do painel do nó (moldura do develop). */
export interface VariavelDeEntrada { chave: string, nome: string, icone: string, filhos?: string[] }
export interface GrupoDeEntrada { titulo: string, itens: VariavelDeEntrada[] }

/* ------------------------------------------------------------------ *
 * O fluxo na área de montagem                                         *
 * ------------------------------------------------------------------ */

export type TipoDeNo = 'gatilho' | 'crud' | 'fim'
export type PainelDoSpaceflow = 'atualizar'
export interface NoDoFluxo {
  id: 'gatilho' | 'atualizar' | 'fim'
  tipo: TipoDeNo
  x: number
  y: number
  painel?: PainelDoSpaceflow
}
export interface Aresta { de: NoDoFluxo['id'], para: NoDoFluxo['id'] }
export interface DesenhoDoFluxo { nos: NoDoFluxo[], arestas: Aresta[] }

const C = 400 // distância entre colunas, como no vizinho: o card tem 280

export const DESENHO: DesenhoDoFluxo = {
  nos: [
    { id: 'gatilho', tipo: 'gatilho', x: 40, y: 120 },
    { id: 'atualizar', tipo: 'crud', x: 40 + C, y: 120, painel: 'atualizar' },
    { id: 'fim', tipo: 'fim', x: 40 + 2 * C, y: 120 },
  ],
  arestas: [
    { de: 'gatilho', para: 'atualizar' },
    { de: 'atualizar', para: 'fim' },
  ],
}
