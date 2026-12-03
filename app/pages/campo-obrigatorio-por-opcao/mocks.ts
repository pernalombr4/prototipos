/**
 * O dado do protótipo: a categoria Demandas, com o campo Status (lista de
 * seleção, que o kanban lê como colunas) e os 2 campos de motivo.
 *
 * Estrutura tirada do develop e do código (2026-12-03):
 *  - o tipo de cada campo é o `Field['type']` do SDK; `validation` é a lista
 *    das "Validações Básicas" (o "Obrigatório" é o item `required`);
 *  - rodada 3: `required` em `validation` e `obrigatoriedade.modo` diferente de
 *    'nao' andam juntos; o modo diz quando o Obrigatório vale;
 *  - cada opção é `{ label, value, colorScheme }`: o valor interno existe
 *    separado do rótulo (o workspace produtos guarda `cancelado` e mostra
 *    "Cancelado");
 *  - os 10 status são os da categoria Demandas do workspace produtos.
 * Valores inventados: títulos, clientes e pessoas são fictícios.
 */
import type { Field } from '@be-enlighten/enspace-sdk-schemas'

export const workspace = { name: 'Produto Aurora', reference: 'produto-aurora' }
export const categoria = { name: 'Demandas', reference: 'demandas' }
export const EU = { nome: 'Helena Prado', iniciais: 'HP' }

export type Cor = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info'

export interface Opcao {
  label: string
  value: string
  colorScheme: Cor
}

/** Condição de visibilidade de hoje (`conditionals`): `{ ref, op, value }`, em E ou OU. */
export interface Condicao {
  ref: string
  op: '==' | '!=' | 'empty' | 'notNull'
  value?: string
}

/**
 * PROPOSTA (não existe no develop): quando o Obrigatório vale. 'nao' = sem
 * Obrigatório nas Validações Básicas; 'sempre' = o Obrigatório de hoje.
 * Grava o refId do campo de opções e os VALORES internos das opções,
 * nunca o rótulo nem a posição.
 */
export interface Obrigatoriedade {
  modo: 'nao' | 'sempre' | 'opcoes'
  campo?: string
  valores?: string[]
}

export interface CampoMock extends Pick<Field, 'refId' | 'name' | 'type'> {
  /** Nome do tipo como a tela do develop mostra. */
  tipoNaTela: string
  options?: Opcao[]
  /** Hoje: `validation` (Validações Básicas). */
  validation?: string[]
  /** Hoje: `conditionals` do campo. O schema do SDK 0.21 não declara; vem do modelo `c-fields`. */
  conditionals?: { or: Condicao[], and: Condicao[] }
  /** PROPOSTA: ver `Obrigatoriedade`. */
  obrigatoriedade: Obrigatoriedade
  /** Origem da lista: "Lista Personalizada" (estática) ou carregada de outra fonte. */
  origem?: 'personalizada' | 'carregada'
  criado: string
}

export const STATUS: Opcao[] = [
  { label: 'A refinar', value: 'a_refinar', colorScheme: 'neutral' },
  { label: 'Na fila', value: 'na_fila', colorScheme: 'info' },
  { label: 'Em progresso', value: 'em_progresso', colorScheme: 'primary' },
  { label: 'Em homologação', value: 'em_homologacao', colorScheme: 'warning' },
  { label: 'Em revisão', value: 'em_revisao', colorScheme: 'warning' },
  { label: 'Aprovada para deploy', value: 'aprovada_para_deploy', colorScheme: 'success' },
  { label: 'Bloqueado', value: 'bloqueado', colorScheme: 'error' },
  { label: 'Cancelado', value: 'cancelado', colorScheme: 'error' },
  { label: 'Em produção', value: 'em_producao', colorScheme: 'success' },
  { label: 'Não reproduzível', value: 'nao_reproduzivel', colorScheme: 'neutral' },
]

export const CAMPOS_INICIAIS: CampoMock[] = [
  { refId: 'titulo', name: 'Título', type: 'inputText', tipoNaTela: 'Texto Curto', validation: ['required'], obrigatoriedade: { modo: 'sempre' }, criado: '14/03/2026' },
  { refId: 'descricao', name: 'Descrição', type: 'EnTextArea', tipoNaTela: 'Texto Longo', obrigatoriedade: { modo: 'nao' }, criado: '14/03/2026' },
  { refId: 'status', name: 'Status', type: 'EnlDropdown', tipoNaTela: 'Lista de Seleção Única', options: STATUS, origem: 'personalizada', validation: ['required'], obrigatoriedade: { modo: 'sempre' }, criado: '14/03/2026' },
  {
    refId: 'tipo',
    name: 'Tipo',
    type: 'EnlDropdown',
    tipoNaTela: 'Lista de Seleção Única',
    origem: 'personalizada',
    options: [
      { label: 'Bug', value: 'bug', colorScheme: 'error' },
      { label: 'Melhoria', value: 'melhoria', colorScheme: 'info' },
      { label: 'Nova funcionalidade', value: 'nova_funcionalidade', colorScheme: 'primary' },
    ],
    obrigatoriedade: { modo: 'nao' },
    criado: '14/03/2026',
  },
  {
    refId: 'prioridade',
    name: 'Prioridade',
    type: 'radioButton',
    tipoNaTela: 'Botões de Seleção única',
    origem: 'personalizada',
    options: [
      { label: 'Baixa', value: 'baixa', colorScheme: 'neutral' },
      { label: 'Média', value: 'media', colorScheme: 'info' },
      { label: 'Alta', value: 'alta', colorScheme: 'warning' },
      { label: 'Crítica', value: 'critica', colorScheme: 'error' },
    ],
    obrigatoriedade: { modo: 'nao' },
    criado: '14/03/2026',
  },
  /** Lista carregada de outra fonte (opt_config): as opções vêm da API, em volume que não se lista. */
  { refId: 'cliente', name: 'Cliente', type: 'EnlDropdown', tipoNaTela: 'Lista de Seleção Única', origem: 'carregada', obrigatoriedade: { modo: 'nao' }, criado: '02/04/2026' },
  { refId: 'responsavel_produto', name: 'Responsável de produto', type: 'EnPerson', tipoNaTela: 'Pessoa', obrigatoriedade: { modo: 'nao' }, criado: '02/04/2026' },
  {
    refId: 'motivo_cancelamento',
    name: 'Motivo do cancelamento',
    type: 'EnTextArea',
    tipoNaTela: 'Texto Longo',
    /** Como está hoje: aparece só quando Status é Cancelado. */
    conditionals: { or: [{ ref: 'status', op: '==', value: 'cancelado' }], and: [] },
    validation: ['required'],
    obrigatoriedade: { modo: 'opcoes', campo: 'status', valores: ['cancelado'] },
    criado: '09/06/2026',
  },
  {
    refId: 'motivo_bloqueio',
    name: 'Motivo do bloqueio',
    type: 'EnTextArea',
    tipoNaTela: 'Texto Longo',
    conditionals: { or: [{ ref: 'status', op: '==', value: 'bloqueado' }], and: [] },
    validation: ['required'],
    obrigatoriedade: { modo: 'opcoes', campo: 'status', valores: ['bloqueado'] },
    criado: '09/06/2026',
  },
  { refId: 'previsao_entrega', name: 'Previsão de entrega', type: 'EnlCalendar', tipoNaTela: 'Data (Calendário)', obrigatoriedade: { modo: 'nao' }, criado: '21/07/2026' },
]

export interface Demanda {
  id: number
  reference: string
  status: string
  title: string
  description: string
  tipo: string
  prioridade: string
  responsavel: string
  motivo_cancelamento?: string
  motivo_bloqueio?: string
  updated_at: string
}

const P = ['Rafael Teles', 'Bianca Moura', 'Otávio Nery', 'Lívia Assunção']

const base: [string, string, string, string][] = [
  ['a_refinar', 'Filtro por responsável no painel de SLA', 'melhoria', 'media'],
  ['a_refinar', 'Exportar a agenda da equipe em formato iCal para calendários externos', 'nova_funcionalidade', 'baixa'],
  ['a_refinar', 'Atalho de teclado para duplicar item', 'melhoria', 'baixa'],
  ['na_fila', 'Campo de CEP não completa o endereço em formulário público', 'bug', 'alta'],
  ['na_fila', 'Ordenar anexos por data de envio', 'melhoria', 'media'],
  ['na_fila', 'Assinatura em lote para contratos de fornecedores', 'nova_funcionalidade', 'alta'],
  ['em_progresso', 'Notificação duplicada ao delegar tarefa', 'bug', 'critica'],
  ['em_progresso', 'Visualização de calendário na tela de itens', 'nova_funcionalidade', 'media'],
  ['em_progresso', 'Busca não encontra item pela referência curta', 'bug', 'alta'],
  ['em_homologacao', 'Importar planilha com colunas fora de ordem', 'melhoria', 'media'],
  ['em_homologacao', 'Data limite aparece um dia antes no fuso de Lisboa', 'bug', 'alta'],
  ['em_revisao', 'Novo construtor de relatórios com gráficos de barras empilhadas', 'nova_funcionalidade', 'media'],
  ['aprovada_para_deploy', 'Contador de caracteres no Texto Longo', 'melhoria', 'baixa'],
  ['aprovada_para_deploy', 'Erro 500 ao salvar formulário com repetidor vazio', 'bug', 'critica'],
  ['bloqueado', 'Integração com o ERP do cliente piloto', 'nova_funcionalidade', 'alta'],
  ['cancelado', 'Tema de alto contraste só para o portal externo', 'melhoria', 'baixa'],
  ['em_producao', 'Cópia do link externo da tarefa', 'melhoria', 'media'],
  ['em_producao', 'Campo de moeda com conversão por data', 'nova_funcionalidade', 'alta'],
  ['em_producao', 'Kanban de tarefas com prazo final', 'nova_funcionalidade', 'media'],
  ['nao_reproduzivel', 'Tela branca ao abrir item pelo e-mail', 'bug', 'alta'],
]

export const DEMANDAS_INICIAIS: Demanda[] = base.map(([status, title, tipo, prioridade], i) => ({
  id: 4100 + i,
  reference: `DEM-${4100 + i}`,
  status,
  title,
  description: tipo === 'bug' ? 'Relatado por cliente pelo suporte.' : 'Pedido da área comercial.',
  tipo,
  prioridade,
  responsavel: P[i % P.length]!,
  motivo_bloqueio: status === 'bloqueado' ? 'Aguardando credenciais de homologação do cliente.' : undefined,
  motivo_cancelamento: status === 'cancelado' ? 'Coberto pelo modo escuro, que já atende ao pedido.' : undefined,
  updated_at: `2026-11-${String(30 - i).padStart(2, '0')}T10:00:00`,
}))
