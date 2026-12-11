/**
 * O dado do protótipo "Base de conhecimento universal". Fictício e em memória: recarregar volta ao começo.
 *
 * O agente vem do `Agent` do enspace-sdk-schemas, que já tem `knowledge_base_ids`. Base, coleção, entrada, anexo,
 * versão, permissão e uso não existem no SDK: são inventados para a proposta. O plugin en-knowledge do back tem
 * `knowledge_base` (reference, name, description, group, status, configuration) e `knowledge_document` (file,
 * status pending/indexing/indexed/failed, chunk_count); os nomes daqui partem deles.
 *
 * Os 76 modelos de "Respostas a ofícios judiciais" são o volume real do caso que motivou a proposta; os textos são
 * inventados. Nenhum dado de cliente.
 */
import type { Agent } from '@be-enlighten/enspace-sdk-schemas'

export const HOJE = new Date('2026-12-11T12:00:00')
const dia = 86_400_000
export const daqui = (dias: number) => new Date(HOJE.getTime() + dias * dia)

export type Nivel = 'ver' | 'editar' | 'administrar'
export type StatusDaEntrada = 'rascunho' | 'publicada' | 'arquivada'
export type StatusDoAnexo = 'fila' | 'indexando' | 'pronto' | 'falhou'
export type Origem = 'tela' | 'ia' | 'spaceflow' | 'importacao' | 'api'
export type TipoDeCampo = 'lista' | 'texto' | 'numero' | 'data'

/** Inventado. */
export interface CampoDaBase { id: string, nome: string, tipo: TipoDeCampo, opcoes?: string[] }
/** Inventado. Coleção com permissão própria soma regras às da base. */
export interface Colecao { id: number, nome: string }
/** Inventado. Quem: cargo, grupo ou membro; onde: a base inteira ou 1 coleção. */
export interface Permissao { id: number, tipo: 'cargo' | 'grupo' | 'membro', quem: string, nivel: Nivel, colecaoId: number | null }
/** Inventado, a partir do `knowledge_document` do en-knowledge (status e chunk_count). */
export interface Anexo { id: number, nome: string, tamanhoKb: number, status: StatusDoAnexo, trechos?: number, motivo?: string, progresso?: number }
/** Inventado. */
export interface Versao { n: number, em: Date, por: string, resumo: string, corpo: string }
/** Inventado. */
export interface Entrada {
  id: number
  baseId: number
  colecaoId: number | null
  titulo: string
  corpo: string
  campos: Record<string, string>
  anexos: Anexo[]
  dono: string
  status: StatusDaEntrada
  validaAte: Date | null
  versoes: Versao[]
  origem: Origem
  origemDetalhe?: string
  atualizadaEm: Date
}
/** Inventado, a partir do `knowledge_base` do en-knowledge (name, description, configuration). */
export interface Base {
  id: number
  nome: string
  descricao: string
  icone: string
  dono: string
  validadePadrao: 0 | 6 | 12 | 24
  avisoDias: number
  campos: CampoDaBase[]
  colecoes: Colecao[]
  permissoes: Permissao[]
  ia: { ativa: boolean, soValidas: boolean, lerAnexos: boolean, agentes: 'todos' | number[] }
  legada?: boolean
}
/** Inventado: onde a base é usada fora da tela dela. */
export interface Uso { id: number, baseId: number, tipo: 'agente' | 'fluxo', nome: string, operacoes: string[], fluxoId?: number }

/** Inventado: a configuração do nó Base de conhecimento e do gatilho de entrada no Spaceflow. */
export interface ConfigDoNo {
  nome: string
  baseId: number
  operacao: 'buscarCampos' | 'buscarSignificado' | 'ler' | 'criar' | 'atualizar' | 'arquivar'
  filtros: { campo: string, valor: string }[]
  pergunta: string
  limite: number
  soValidas: boolean
  entradaId: string
  lerAnexos: boolean
  titulo: string
  corpo: string
  colecaoId: number | null
  statusNovo: 'rascunho' | 'publicada'
}
export interface ConfigDoGatilho { baseId: number, evento: 'criada' | 'publicada' | 'venceu' | 'arquivada', dias: number, colecoes: number[] }

export type Agente = Pick<Agent, 'id' | 'name' | 'description' | 'knowledge_base_ids' | 'status'>

/* ------------------------------------------------------------------ *
 * Pessoas e perfis (andaime: quem está olhando a tela)               *
 * ------------------------------------------------------------------ */

export const workspace = { nome: 'Escritório Modelo', slug: 'escritorio-modelo' }

export type Perfil = 'owner' | 'analista' | 'atendente'
export const perfis: Record<Perfil, { nome: string, iniciais: string, cargo: string, grupos: string[] }> = {
  owner: { nome: 'Helena Prado', iniciais: 'HP', cargo: 'Owner', grupos: [] },
  analista: { nome: 'Rafael Monteiro', iniciais: 'RM', cargo: 'Analista jurídico', grupos: ['Contencioso'] },
  atendente: { nome: 'Joana Freitas', iniciais: 'JF', cargo: 'Atendente', grupos: ['Atendimento N1'] },
}

export const membros = ['Helena Prado', 'Rafael Monteiro', 'Joana Freitas', 'Bruno Kato', 'Lívia Arantes', 'Marcos Teles']
export const cargos = ['Owner', 'Analista jurídico', 'Atendente', 'Coordenação de RH', 'Supervisão do atendimento']
export const grupos = ['Contencioso', 'Atendimento N1', 'Atendimento N2', 'Todos os membros']

const ordemDoNivel: Record<Nivel, number> = { ver: 1, editar: 2, administrar: 3 }

/** O maior nível do perfil na base, ou na coleção quando ela tem regra própria. null = não vê. */
export function nivelDe(perfil: Perfil, base: Base, colecaoId: number | null = null): Nivel | null {
  const p = perfis[perfil]
  if (p.cargo === 'Owner') return 'administrar'
  const valem = base.permissoes.filter(r =>
    (r.colecaoId === null || r.colecaoId === colecaoId)
    && ((r.tipo === 'cargo' && r.quem === p.cargo) || (r.tipo === 'grupo' && (p.grupos.includes(r.quem) || r.quem === 'Todos os membros')) || (r.tipo === 'membro' && r.quem === p.nome)),
  )
  if (!valem.length) return null
  return valem.reduce<Nivel>((m, r) => ordemDoNivel[r.nivel] > ordemDoNivel[m] ? r.nivel : m, 'ver')
}

export const pode = (n: Nivel | null, precisa: Nivel) => !!n && ordemDoNivel[n] >= ordemDoNivel[precisa]

/* ------------------------------------------------------------------ *
 * Bases                                                               *
 * ------------------------------------------------------------------ */

const PAISES = ['Argentina', 'Chile', 'Colômbia', 'México', 'Peru']
const TIPOS = ['Embargo de conta', 'Desembargo', 'Pedido de informação', 'Transferência de valores', 'Ofício reiterado', 'Pedido de extrato']
const ORGAOS: Record<string, string[]> = {
  Argentina: ['Juzgado Civil N.º 14', 'Juzgado Comercial N.º 3', 'AFIP'],
  Chile: ['Juzgado de Letras de Santiago', 'Tesorería General', 'Juzgado del Trabajo'],
  Colômbia: ['Juzgado Civil del Circuito', 'DIAN', 'Juzgado Laboral'],
  México: ['Juzgado de Distrito', 'SAT', 'Junta de Conciliación'],
  Peru: ['Juzgado Civil de Lima', 'SUNAT', 'Juzgado de Paz Letrado'],
}

const bases0: Base[] = [
  {
    id: 1,
    nome: 'Respostas a ofícios judiciais',
    descricao: 'Modelos aprovados para responder ofícios de bloqueio, desbloqueio e pedido de informação, por país.',
    icone: 'i-lucide-scale',
    dono: 'Rafael Monteiro',
    validadePadrao: 12,
    avisoDias: 30,
    campos: [
      { id: 'pais', nome: 'País', tipo: 'lista', opcoes: PAISES },
      { id: 'tipo', nome: 'Tipo de ofício', tipo: 'lista', opcoes: TIPOS },
      { id: 'orgao', nome: 'Órgão emissor', tipo: 'texto' },
      { id: 'prazo', nome: 'Prazo de resposta (dias)', tipo: 'numero' },
    ],
    colecoes: PAISES.map((nome, i) => ({ id: 11 + i, nome })),
    permissoes: [
      { id: 1, tipo: 'cargo', quem: 'Analista jurídico', nivel: 'editar', colecaoId: null },
      { id: 2, tipo: 'membro', quem: 'Rafael Monteiro', nivel: 'administrar', colecaoId: null },
      { id: 3, tipo: 'grupo', quem: 'Atendimento N2', nivel: 'ver', colecaoId: 14 },
    ],
    ia: { ativa: true, soValidas: true, lerAnexos: true, agentes: [101, 103] },
  },
  {
    id: 2,
    nome: 'Políticas de RH',
    descricao: 'Benefícios, férias e conduta. Os PDFs oficiais ficam anexados a cada política.',
    icone: 'i-lucide-users',
    dono: 'Lívia Arantes',
    validadePadrao: 24,
    avisoDias: 30,
    campos: [
      { id: 'area', nome: 'Assunto', tipo: 'lista', opcoes: ['Benefícios', 'Férias e ausências', 'Conduta', 'Jornada'] },
      { id: 'vigencia', nome: 'Vigente desde', tipo: 'data' },
    ],
    colecoes: [{ id: 21, nome: 'Benefícios' }, { id: 22, nome: 'Férias e ausências' }, { id: 23, nome: 'Conduta' }],
    permissoes: [
      { id: 4, tipo: 'cargo', quem: 'Coordenação de RH', nivel: 'administrar', colecaoId: null },
      { id: 5, tipo: 'grupo', quem: 'Todos os membros', nivel: 'ver', colecaoId: 21 },
      { id: 6, tipo: 'grupo', quem: 'Todos os membros', nivel: 'ver', colecaoId: 22 },
    ],
    ia: { ativa: true, soValidas: true, lerAnexos: true, agentes: 'todos' },
  },
  {
    id: 3,
    nome: 'Procedimentos do atendimento',
    descricao: 'Como responder os chamados mais comuns. O agente de triagem propõe procedimentos novos como rascunho.',
    icone: 'i-lucide-headset',
    dono: 'Bruno Kato',
    validadePadrao: 6,
    avisoDias: 15,
    campos: [
      { id: 'canal', nome: 'Canal', tipo: 'lista', opcoes: ['E-mail', 'Chat', 'Telefone'] },
      { id: 'nivel', nome: 'Nível', tipo: 'lista', opcoes: ['N1', 'N2'] },
    ],
    colecoes: [{ id: 31, nome: 'Acesso e senha' }, { id: 32, nome: 'Cobrança' }],
    permissoes: [
      { id: 7, tipo: 'grupo', quem: 'Atendimento N1', nivel: 'ver', colecaoId: null },
      { id: 8, tipo: 'grupo', quem: 'Atendimento N2', nivel: 'editar', colecaoId: null },
      { id: 9, tipo: 'cargo', quem: 'Analista jurídico', nivel: 'ver', colecaoId: null },
      { id: 10, tipo: 'cargo', quem: 'Supervisão do atendimento', nivel: 'administrar', colecaoId: null },
    ],
    ia: { ativa: true, soValidas: true, lerAnexos: false, agentes: [102] },
  },
  {
    id: 4,
    nome: 'Perguntas respondidas',
    descricao: 'As perguntas públicas respondidas da tela antiga, trazidas por importação. A tela antiga sai depois da importação.',
    icone: 'i-lucide-messages-square',
    dono: 'Helena Prado',
    validadePadrao: 0,
    avisoDias: 0,
    campos: [{ id: 'categoria', nome: 'Categoria de origem', tipo: 'texto' }],
    colecoes: [],
    permissoes: [{ id: 11, tipo: 'grupo', quem: 'Todos os membros', nivel: 'ver', colecaoId: null }],
    ia: { ativa: false, soValidas: true, lerAnexos: false, agentes: 'todos' },
    legada: true,
  },
]

/* ---------- Entradas ---------- */

function corpoDoOficio(pais: string, tipo: string, variante: string) {
  const intro = `<p>Señores ${'{{orgao_emissor}}'}:</p><p>En atención al oficio N.º <strong>{{numero_do_oficio}}</strong>, recibido el {{data_de_recebimento}}, referido al expediente {{expediente}}, informamos lo siguiente.</p>`
  const meio: Record<string, string> = {
    'Embargo de conta': `<p>Se procedió a la retención de los fondos disponibles en las cuentas del titular {{titular}} hasta el monto de {{valor}}${variante === 'sem saldo' ? ', sin que existan saldos disponibles a la fecha' : ''}.</p>`,
    'Desembargo': '<p>Se procedió al levantamiento de la medida sobre las cuentas indicadas, conforme lo ordenado.</p>',
    'Pedido de informação': '<p>Adjuntamos la información solicitada sobre los productos vigentes del titular {{titular}}.</p>',
    'Transferência de valores': '<p>Se realizó la transferencia de {{valor}} a la cuenta judicial indicada, según el comprobante adjunto.</p>',
    'Ofício reiterado': '<p>Reiteramos la respuesta enviada el {{data_da_resposta_anterior}}, cuya copia adjuntamos.</p>',
    'Pedido de extrato': '<p>Remitimos el extracto del período {{periodo}} de las cuentas del titular {{titular}}.</p>',
  }
  return `${intro}${meio[tipo] ?? ''}<p>Quedamos a disposición.</p><p>Atentamente,<br>Área de Requerimientos Judiciales (${pais})</p>`
}

const VARIANTES = ['', 'sem saldo', 'pessoa jurídica', 'conta encerrada']

function oficios(): Entrada[] {
  const r: Entrada[] = []
  let id = 1000
  PAISES.forEach((pais, ip) => {
    const quantos = ip === 0 ? 16 : 15
    for (let i = 0; i < quantos; i++) {
      const tipo = TIPOS[i % TIPOS.length]!
      const variante = VARIANTES[Math.floor(i / TIPOS.length) % VARIANTES.length]!
      const n = ++id
      const vencida = (n % 17 === 0)
      const vence = (n % 13 === 0)
      const rascunho = (n % 23 === 0)
      const titulo = `${tipo}${variante ? ` (${variante})` : ''}: ${pais}`
      const corpo = corpoDoOficio(pais, tipo, variante)
      r.push({
        id: n,
        baseId: 1,
        colecaoId: 11 + ip,
        titulo,
        corpo,
        campos: { pais, tipo, orgao: ORGAOS[pais]![i % 3]!, prazo: String([5, 10, 15][i % 3]) },
        anexos: i % 5 === 0 ? [{ id: n * 10, nome: `Modelo assinado ${pais} ${tipo}.pdf`, tamanhoKb: 180 + i * 7, status: 'pronto', trechos: 3 }] : [],
        dono: i % 2 ? 'Rafael Monteiro' : 'Bruno Kato',
        status: rascunho ? 'rascunho' : 'publicada',
        validaAte: vencida ? daqui(-(n % 40) - 3) : vence ? daqui((n % 25) + 3) : daqui(60 + (n % 300)),
        versoes: [
          { n: 1, em: daqui(-400 + i), por: 'Rafael Monteiro', resumo: 'Criada pela importação da categoria', corpo },
          ...(i % 4 === 0 ? [{ n: 2, em: daqui(-90 + i), por: 'Bruno Kato', resumo: 'Ajuste do fecho', corpo }] : []),
        ],
        origem: 'importacao',
        origemDetalhe: `Modelos · ${pais}`,
        atualizadaEm: daqui(-((n * 7) % 200)),
      })
    }
  })
  return r
}

const PDF = (id: number, nome: string, kb: number, status: StatusDoAnexo, extra: Partial<Anexo> = {}): Anexo => ({ id, nome, tamanhoKb: kb, status, ...extra })

function rh(): Entrada[] {
  const linhas: [string, number, string, Anexo[], StatusDaEntrada, number | null][] = [
    ['Plano de saúde: quem tem direito e como incluir dependentes', 21, 'Benefícios', [PDF(1, 'Política de saúde 2026.pdf', 1240, 'pronto', { trechos: 38 })], 'publicada', 420],
    ['Vale-refeição e vale-alimentação', 21, 'Benefícios', [PDF(2, 'Benefícios de alimentação.pdf', 610, 'pronto', { trechos: 14 })], 'publicada', 300],
    ['Auxílio home office', 21, 'Benefícios', [PDF(3, 'Auxílio home office.pdf', 220, 'indexando', { progresso: 62 })], 'publicada', 500],
    ['Férias: como pedir e prazo de aprovação', 22, 'Férias e ausências', [PDF(4, 'Política de férias.pdf', 380, 'pronto', { trechos: 9 })], 'publicada', 180],
    ['Licença parental', 22, 'Férias e ausências', [PDF(5, 'Licença parental 2025.pdf', 2900, 'falhou', { motivo: 'PDF digitalizado como imagem, sem texto para ler.' })], 'publicada', 250],
    ['Abono por doação de sangue', 22, 'Férias e ausências', [], 'publicada', -12],
    ['Código de conduta', 23, 'Conduta', [PDF(6, 'Código de conduta.pdf', 4100, 'pronto', { trechos: 112 }), PDF(7, 'Termo de ciência.docx', 48, 'fila')], 'publicada', 640],
    ['Canal de denúncias', 23, 'Conduta', [], 'publicada', 340],
    ['Uso de equipamentos da empresa', 23, 'Conduta', [], 'rascunho', null],
    ['Banco de horas', 22, 'Jornada', [], 'publicada', 20],
    ['Política de viagens a trabalho (texto muito longo para mostrar como o título se comporta quando estoura a coluna)', 23, 'Conduta', [PDF(8, 'Viagens.pdf', 520, 'pronto', { trechos: 11 })], 'arquivada', -200],
  ]
  return linhas.map(([titulo, col, area, anexos, status, dias], i) => ({
    id: 2000 + i,
    baseId: 2,
    colecaoId: col,
    titulo,
    corpo: `<p>${titulo}. Resumo da política em linguagem simples, com o que vale para todos e onde pedir.</p><ul><li>Quem tem direito</li><li>Como pedir</li><li>Prazo de resposta do RH</li></ul>`,
    campos: { area, vigencia: '2026-01-01' },
    anexos,
    dono: 'Lívia Arantes',
    status,
    validaAte: dias === null ? null : daqui(dias),
    versoes: [{ n: 1, em: daqui(-300), por: 'Lívia Arantes', resumo: 'Criada', corpo: '' }],
    origem: 'tela',
    atualizadaEm: daqui(-(i * 11 + 2)),
  }))
}

function atendimento(): Entrada[] {
  const linhas: [string, number, string, string, StatusDaEntrada, number, Origem][] = [
    ['Cliente não recebe o e-mail de redefinição de senha', 31, 'E-mail', 'N1', 'publicada', 40, 'tela'],
    ['Conta bloqueada após 5 tentativas', 31, 'Chat', 'N1', 'publicada', -9, 'tela'],
    ['Troca do e-mail de acesso', 31, 'E-mail', 'N2', 'publicada', -33, 'tela'],
    ['Segunda via de boleto', 32, 'E-mail', 'N1', 'publicada', 70, 'tela'],
    ['Cobrança em duplicidade no cartão', 32, 'Telefone', 'N2', 'publicada', 9, 'tela'],
    ['Pedido de estorno fora do prazo', 32, 'Chat', 'N2', 'publicada', -2, 'spaceflow'],
    ['Cliente pede nota fiscal de meses anteriores', 32, 'E-mail', 'N1', 'rascunho', 180, 'ia'],
    ['Acesso pelo aplicativo some depois da atualização', 31, 'Chat', 'N1', 'rascunho', 180, 'ia'],
    ['Cancelamento com multa', 32, 'Telefone', 'N2', 'publicada', 120, 'api'],
    ['Cliente sem acesso ao e-mail cadastrado', 31, 'Telefone', 'N2', 'publicada', 150, 'tela'],
  ]
  return linhas.map(([titulo, col, canal, nivel, status, dias, origem], i) => ({
    id: 3000 + i,
    baseId: 3,
    colecaoId: col,
    titulo,
    corpo: `<p><strong>Quando usar:</strong> ${titulo.toLowerCase()}.</p><ol><li>Confirme a identidade pelo CPF e pela data de nascimento.</li><li>Confira o histórico do cliente no item do chamado.</li><li>Responda com o modelo abaixo e registre a resposta.</li></ol>`,
    campos: { canal, nivel },
    anexos: [],
    dono: 'Bruno Kato',
    status,
    validaAte: daqui(dias),
    versoes: [{ n: 1, em: daqui(-60 - i), por: origem === 'ia' ? 'Triagem de chamados' : 'Bruno Kato', resumo: origem === 'ia' ? 'Proposta pelo agente' : 'Criada', corpo: '' }],
    origem,
    origemDetalhe: origem === 'ia' ? 'Triagem de chamados' : origem === 'spaceflow' ? 'Fluxo Fechar chamado resolvido' : origem === 'api' ? 'Integração do CRM' : undefined,
    atualizadaEm: daqui(-(i * 5 + 1)),
  }))
}

function legadas(): Entrada[] {
  const perguntas = ['Como peço acesso a uma categoria?', 'Onde vejo minhas tarefas atrasadas?', 'Quem aprova a compra de equipamento?', 'Como anexo um arquivo ao item?', 'Qual o prazo do reembolso?', 'Como troco minha senha?', 'Onde fica o modelo de contrato?', 'Posso delegar uma tarefa?']
  return perguntas.map((titulo, i) => ({
    id: 4000 + i,
    baseId: 4,
    colecaoId: null,
    titulo,
    corpo: `<p>Resposta publicada pelo fluxo da categoria, trazida da tela antiga.</p>`,
    campos: { categoria: ['Atendimento interno', 'Compras', 'Financeiro'][i % 3]! },
    anexos: [],
    dono: 'Helena Prado',
    status: 'publicada',
    validaAte: null,
    versoes: [{ n: 1, em: daqui(-2), por: 'Helena Prado', resumo: 'Importada da tela antiga de perguntas', corpo: '' }],
    origem: 'importacao',
    origemDetalhe: 'Tela antiga de perguntas',
    atualizadaEm: daqui(-2),
  }))
}

export const agentes: Agente[] = [
  { id: 101, name: 'Respostas a ofícios', description: 'Monta a resposta ao ofício a partir do modelo aprovado.', knowledge_base_ids: [1], status: 'active' },
  { id: 102, name: 'Triagem de chamados', description: 'Classifica o chamado e sugere o procedimento.', knowledge_base_ids: [3], status: 'active' },
  { id: 103, name: 'BENI', description: 'Assistente do workspace.', knowledge_base_ids: [1, 2], status: 'active' },
  { id: 104, name: 'Resumo de contratos', description: 'Resume contratos anexados ao item.', knowledge_base_ids: [], status: 'inactive' },
]

const usos0: Uso[] = [
  { id: 1, baseId: 1, tipo: 'agente', nome: 'Respostas a ofícios', operacoes: ['buscarCampos', 'ler'] },
  { id: 2, baseId: 1, tipo: 'agente', nome: 'BENI', operacoes: ['buscarSignificado', 'ler', 'criar'] },
  { id: 3, baseId: 1, tipo: 'fluxo', nome: 'Responder ofício recebido', operacoes: ['buscarCampos'], fluxoId: 701 },
  { id: 4, baseId: 3, tipo: 'agente', nome: 'Triagem de chamados', operacoes: ['buscarSignificado', 'ler', 'criar'] },
  { id: 5, baseId: 3, tipo: 'fluxo', nome: 'Revisar procedimentos vencidos', operacoes: ['gatilhoVenceu', 'atualizar'], fluxoId: 702 },
  { id: 6, baseId: 3, tipo: 'fluxo', nome: 'Fechar chamado resolvido', operacoes: ['criar'], fluxoId: 703 },
  { id: 7, baseId: 2, tipo: 'agente', nome: 'BENI', operacoes: ['buscarSignificado', 'ler'] },
]

/** As categorias do workspace que podem virar base (passo 1 do Importar). Inventadas. */
export const categoriasParaImportar = [
  ...PAISES.map((p, i) => ({ id: `cat-${i}`, nome: `Modelos · ${p}`, itens: i === 0 ? 16 : 15, campos: ['Nome do modelo', 'Texto da resposta', 'Tipo de ofício', 'Órgão emissor', 'Prazo (dias)', 'Arquivo do modelo'] })),
  { id: 'cat-faq', nome: 'Dúvidas internas', itens: 42, campos: ['Pergunta', 'Resposta', 'Área'] },
]

/* ------------------------------------------------------------------ *
 * Estado em memória                                                   *
 * ------------------------------------------------------------------ */

export const bases = ref<Base[]>([])
export const entradas = ref<Entrada[]>([])
export const usos = ref<Uso[]>([])

export function reiniciarDados() {
  bases.value = structuredClone(bases0)
  entradas.value = [...oficios(), ...rh(), ...atendimento(), ...legadas()]
  usos.value = structuredClone(usos0)
}
reiniciarDados()

let proximoId = 9000
export const novoId = () => ++proximoId

/* ---------- Validade ---------- */

export type EstadoDaValidade = 'sem' | 'valida' | 'vence' | 'vencida'
export function validadeDe(e: Entrada, base: Base): { estado: EstadoDaValidade, dias: number } {
  if (!e.validaAte) return { estado: 'sem', dias: 0 }
  const dias = Math.round((e.validaAte.getTime() - HOJE.getTime()) / dia)
  if (dias < 0) return { estado: 'vencida', dias: -dias }
  if (dias <= Math.max(base.avisoDias, 15)) return { estado: 'vence', dias }
  return { estado: 'valida', dias }
}

/** A entrada que a IA lê: publicada e, quando a base pede, dentro da validade. */
export function iaLe(e: Entrada, base: Base) {
  if (!base.ia.ativa || e.status !== 'publicada') return false
  return !base.ia.soValidas || validadeDe(e, base).estado !== 'vencida'
}

/* ---------- Busca ---------- */

const semAcento = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const texto = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

/** Sinônimos da busca por significado. A busca semântica do produto usa embeddings; aqui é simulada. */
const SINONIMOS: Record<string, string[]> = {
  bloqueio: ['embargo', 'retencion', 'retencao', 'bloquear'],
  bloquear: ['embargo', 'retencion'],
  desbloqueio: ['desembargo', 'levantamiento'],
  liberar: ['desembargo', 'levantamiento'],
  saldo: ['fondos', 'sem saldo', 'saldos'],
  dinheiro: ['valores', 'fondos', 'transferencia'],
  extrato: ['extracto', 'pedido de extrato'],
  senha: ['acesso', 'redefinicao', 'bloqueada'],
  ferias: ['ausencias', 'abono', 'licenca'],
  filho: ['parental', 'dependentes'],
  medico: ['saude', 'plano'],
  reembolso: ['estorno', 'cobranca'],
  boleto: ['cobranca', 'segunda via'],
}

export function buscarPalavra(lista: Entrada[], q: string) {
  const termo = semAcento(q.trim())
  if (!termo) return lista
  return lista.filter(e => semAcento(`${e.titulo} ${texto(e.corpo)} ${Object.values(e.campos).join(' ')}`).includes(termo))
}

export interface Candidata { entrada: Entrada, score: number, trecho: string }

export function buscarSignificado(lista: Entrada[], q: string): Candidata[] {
  const palavras = semAcento(q).split(/[^a-z0-9]+/).filter(p => p.length > 2)
  if (!palavras.length) return []
  const alvo = palavras.flatMap(p => [p, ...(SINONIMOS[p] ?? []).map(semAcento)])
  return lista
    .map((e) => {
      const tituloN = semAcento(e.titulo)
      const corpoN = semAcento(texto(e.corpo))
      const camposN = semAcento(Object.values(e.campos).join(' '))
      let pontos = 0
      for (const a of alvo) {
        if (tituloN.includes(a)) pontos += 3
        if (camposN.includes(a)) pontos += 2
        if (corpoN.includes(a)) pontos += 1
      }
      const score = Math.min(0.97, pontos ? 0.55 + pontos / (alvo.length * 6) : 0)
      const plano = texto(e.corpo)
      const achado = alvo.map(a => semAcento(plano).indexOf(a)).find(i => i >= 0) ?? 0
      const inicio = Math.max(0, achado - 60)
      const trecho = `${inicio ? '... ' : ''}${plano.slice(inicio, inicio + 180)}${plano.length > inicio + 180 ? ' ...' : ''}`
      return { entrada: e, score: Math.round(score * 100) / 100, trecho }
    })
    .filter(c => c.score >= 0.6)
    .sort((a, b) => b.score - a.score)
}

export const textoSimples = texto
