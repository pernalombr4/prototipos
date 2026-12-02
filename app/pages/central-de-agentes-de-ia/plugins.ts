/**
 * PROPOSTA (rodada 7): skills, plugins e conectores. Tudo fictício.
 *
 * Pedido da redatora em 2026-12-01: "essa aba skills nao poderia ser algo como
 * plugins do claude? [...] aí teríamos conectores, skills, plugins... tudo mais
 * centralizado, disponibilizados pelo enspace e podendo criar/instalar tambem
 * de fora". Base: o Claude e o ChatGPT empacotam skills e conectores em
 * plugins; o Microsoft Agent 365 junta plugins, skills e servidores MCP.
 *
 * - **Skill**: instrução reutilizável de "como fazer" um processo. O agente lê o
 *   "Quando usar" de todas as skills ligadas e carrega as instruções só quando
 *   o pedido combina. Os manuais de revisão viram um tipo de skill (tipo
 *   `manual`), com o formulário de regras e itens que já têm.
 * - **Conector**: o acesso a um sistema de fora (assinador, provedor jurídico,
 *   e-mail), que acrescenta ferramentas aos agentes.
 * - **Plugin**: um pacote com skills e conectores de um assunto, que se instala
 *   de uma vez no workspace.
 */
import { manuais } from './mocks'

/* ───────────────────────────── Skills ───────────────────────────── */

export type TipoDeSkill = 'instrucoes' | 'manual'
export type OrigemDoPlugin = 'enspace' | 'workspace'

export interface Skill {
  id: string
  nome: string
  /** O que o agente lê para decidir se usa a skill. */
  quandoUsar: string
  instrucoes: string
  tipo: TipoDeSkill
  /** Para o tipo `manual`, o id do manual de revisão. */
  manual?: string
  icone: string
  /** Do ENSPACE (só leitura, duplica para editar) ou criada no workspace. */
  origem: OrigemDoPlugin
  /** O plugin que trouxe a skill; null = criada solta no workspace. */
  plugin: string | null
  /** Skill do ENSPACE instalada sozinha, do catálogo, sem o plugin (pedido da redatora em 2026-12-02). */
  instalada?: boolean
  status: 'active' | 'inactive'
  dono: number
  atualizadoEm: string
  usos30d: number
  /** Arquivos de apoio que a skill consulta (modelo, tabela, exemplo). */
  arquivos: string[]
}

export const skillsIniciais: Skill[] = [
  {
    id: 'sk1',
    nome: 'Responder ofício judicial',
    quandoUsar: 'Quando a pessoa enviar um ofício judicial ou pedir a minuta de resposta a um ofício.',
    instrucoes: '# Etapas\n1. Leia o ofício inteiro e identifique vara, processo, partes e alvos.\n2. Para cada alvo, liste o que pesquisar e as respostas possíveis, com o código da resposta.\n3. Peça só os dados que faltam.\n4. Monte a minuta com a resposta escolhida, sem reescrever o texto aprovado.\n\n# Cuidados\n- Vara, partes e processo saem só do ofício.\n- Nunca invente valor, conta ou data.',
    tipo: 'instrucoes',
    icone: 'i-lucide-scale',
    origem: 'workspace',
    plugin: 'p-casa',
    status: 'active',
    dono: 1,
    atualizadoEm: '2026-11-14',
    usos30d: 388,
    arquivos: ['Respostas aprovadas a ofícios.docx'],
  },
  {
    id: 'sk2',
    nome: 'Calcular prazo processual',
    quandoUsar: 'Quando a pessoa perguntar o prazo de um ato processual ou a data-limite de uma resposta.',
    instrucoes: '1. Confirme a data da intimação e o tipo de prazo (dias úteis ou corridos).\n2. Exclua feriados nacionais e os da comarca.\n3. Diga a data-limite e o dia da semana, com a conta feita.',
    tipo: 'instrucoes',
    icone: 'i-lucide-calendar-clock',
    origem: 'enspace',
    plugin: 'p-juridico',
    status: 'active',
    dono: 0,
    atualizadoEm: '2026-10-20',
    usos30d: 96,
    arquivos: [],
  },
  {
    id: 'sk3',
    nome: 'Triar chamado de atendimento',
    quandoUsar: 'Quando chegar um chamado novo ou a pessoa pedir para classificar chamados.',
    instrucoes: '1. Classifique pelo assunto da tabela de assuntos.\n2. Sugira a prioridade: urgente só para cliente sem acesso ao sistema.\n3. Sugira o responsável com menos chamados abertos no assunto.\n4. Explique a escolha em 1 frase.',
    tipo: 'instrucoes',
    icone: 'i-lucide-inbox',
    origem: 'enspace',
    plugin: 'p-atendimento',
    status: 'active',
    dono: 0,
    atualizadoEm: '2026-10-20',
    usos30d: 1204,
    arquivos: ['Tabela de assuntos.xlsx'],
  },
  {
    id: 'sk4',
    nome: 'Responder com a base de respostas',
    quandoUsar: 'Quando a pessoa pedir uma resposta para o cliente sobre dúvida frequente.',
    instrucoes: '1. Procure a pergunta parecida no conhecimento.\n2. Use a resposta aprovada; adapte só o nome e os dados do cliente.\n3. Sem resposta aprovada, diga isso e sugira o texto para revisão.',
    tipo: 'instrucoes',
    icone: 'i-lucide-message-square-reply',
    origem: 'enspace',
    plugin: 'p-atendimento',
    status: 'active',
    dono: 0,
    atualizadoEm: '2026-10-20',
    usos30d: 0,
    arquivos: [],
  },
  {
    id: 'sk5',
    nome: 'Modelar categoria',
    quandoUsar: 'Quando a pessoa pedir para criar ou ajustar uma categoria, seus campos e formulários.',
    instrucoes: '1. Pergunte o processo que a categoria registra e quem preenche.\n2. Proponha os campos com tipo e obrigatoriedade antes de criar.\n3. Crie só depois da confirmação, e diga onde ver a categoria.',
    tipo: 'instrucoes',
    icone: 'i-lucide-blocks',
    origem: 'enspace',
    plugin: 'p-construcao',
    status: 'active',
    dono: 0,
    atualizadoEm: '2026-11-02',
    usos30d: 41,
    arquivos: [],
  },
  {
    id: 'sk6',
    nome: 'Escrever mensagem de cobrança',
    quandoUsar: 'Quando a pessoa pedir uma mensagem de cobrança para um cliente em atraso.',
    instrucoes: '1. Leia o histórico de pagamentos do cliente.\n2. Tom cordial; nunca ameace nem cite cadastro de inadimplentes.\n3. Ofereça a 2ª via e o canal de negociação.',
    tipo: 'instrucoes',
    icone: 'i-lucide-hand-coins',
    origem: 'workspace',
    plugin: null,
    status: 'inactive',
    dono: 5,
    atualizadoEm: '2026-11-15',
    usos30d: 0,
    arquivos: [],
  },
]

/** O manual de revisão visto como skill: a lista de Skills mostra os 2 tipos juntos. */
export const skillDoManual = (m: (typeof manuais)[number]): Skill => ({
  id: m.id,
  nome: m.nome,
  quandoUsar: m.descricao,
  instrucoes: m.instrucoes,
  tipo: 'manual',
  manual: m.id,
  icone: m.icone,
  origem: m.sistema ? 'enspace' : 'workspace',
  plugin: m.sistema ? 'p-contratos' : (m.id === 'm1' ? 'p-casa' : null),
  instalada: m.instalado,
  status: m.status,
  dono: m.sistema ? 0 : m.autor,
  atualizadoEm: m.atualizadoEm,
  usos30d: m.revisoes30d,
  arquivos: [],
})

/** As skills que cada agente do mock usa (PROPOSTA: campo novo do agente). */
export const skillsDosAgentes: Record<string, string[]> = {
  'respostas-a-oficios': ['sk1', 'sk2'],
  'triagem-de-chamados': ['sk3'],
  'revisor-de-contratos': ['m1', 's1', 's3'],
  'consulta-de-processos': ['sk2'],
  'cobranca-amigavel': ['sk6'],
}

/* ───────────────────────────── Conectores ───────────────────────────── */

/**
 * As integrações que o ENSPACE já instala por workspace (Configurações >
 * Integrações; lido no código em 2026-12-01: 9 integrações no catálogo, entre
 * elas 5 assinadores, WhatsApp e e-mail). Hoje o agente só conhece o nome da
 * integração instalada; a PROPOSTA é cada conector acrescentar ferramentas.
 * Nomes das ferramentas inventados.
 */
export interface Conector {
  id: string
  nome: string
  descricao: string
  /** Ícone de reserva; a logo oficial vem do _LogoDoConector.vue, pelo id. */
  icone: string
  categoria: 'assinatura' | 'mensagens'
  /** Instalado no workspace, em Integrações. */
  instalado: boolean
  /** O que o agente passa a poder fazer com o conector. */
  ferramentas: { nome: string, efeito: 'le' | 'envia' }[]
}

export const conectoresIniciais: Conector[] = [
  { id: 'clicksign', nome: 'ClickSign', descricao: 'Envia documentos para assinatura eletrônica e acompanha quem já assinou.', icone: 'i-lucide-pen-line', categoria: 'assinatura', instalado: true, ferramentas: [{ nome: 'Enviar para assinatura', efeito: 'envia' }, { nome: 'Consultar andamento da assinatura', efeito: 'le' }] },
  { id: 'docusign', nome: 'DocuSign', descricao: 'Envia envelopes para assinatura e baixa o documento assinado.', icone: 'i-lucide-signature', categoria: 'assinatura', instalado: false, ferramentas: [{ nome: 'Enviar envelope', efeito: 'envia' }, { nome: 'Consultar envelope', efeito: 'le' }] },
  { id: 'd4sign', nome: 'D4Sign', descricao: 'Envia documentos para assinatura com certificado digital ou eletrônica.', icone: 'i-lucide-file-signature', categoria: 'assinatura', instalado: false, ferramentas: [{ nome: 'Enviar para assinatura', efeito: 'envia' }, { nome: 'Consultar andamento da assinatura', efeito: 'le' }] },
  { id: 'certisign', nome: 'Certisign', descricao: 'Assinatura com certificado digital ICP-Brasil.', icone: 'i-lucide-badge-check', categoria: 'assinatura', instalado: false, ferramentas: [{ nome: 'Enviar para assinatura', efeito: 'envia' }, { nome: 'Consultar andamento da assinatura', efeito: 'le' }] },
  { id: 'adobesign', nome: 'Adobe Sign', descricao: 'Envia acordos para assinatura e acompanha o andamento.', icone: 'i-lucide-pen-tool', categoria: 'assinatura', instalado: false, ferramentas: [{ nome: 'Enviar acordo', efeito: 'envia' }, { nome: 'Consultar acordo', efeito: 'le' }] },
  { id: 'whatsapp', nome: 'WhatsApp', descricao: 'Envia mensagens de WhatsApp a contatos do item.', icone: 'i-lucide-message-circle', categoria: 'mensagens', instalado: true, ferramentas: [{ nome: 'Enviar mensagem de WhatsApp', efeito: 'envia' }] },
  { id: 'sendgrid', nome: 'SendGrid', descricao: 'Envia e-mails pelo domínio da empresa, com o remetente configurado.', icone: 'i-lucide-mail', categoria: 'mensagens', instalado: true, ferramentas: [{ nome: 'Enviar e-mail pelo domínio da empresa', efeito: 'envia' }] },
]

/* ───────────────────────────── Plugins ───────────────────────────── */

/**
 * O pacote de um assunto. O back-end já tem a semente: cada módulo do servidor
 * declara as próprias ferramentas e agentes para a IA (lido no código em
 * 2026-12-01: o módulo jurídico traz 5 ferramentas e um agente). A PROPOSTA
 * mostra esse pacote na tela, com skills e conectores, e deixa o workspace
 * instalar ou tirar.
 */
export interface Plugin {
  id: string
  nome: string
  descricao: string
  icone: string
  cor: string
  origem: OrigemDoPlugin
  /** Quem montou o plugin do workspace. */
  autor: number
  versao: string
  atualizadoEm: string
  instalado: boolean
  skills: string[]
  conectores: string[]
  /** Slugs do catálogo de ferramentas. */
  ferramentas: string[]
}

export const pluginsIniciais: Plugin[] = [
  { id: 'p-juridico', nome: 'Jurídico', descricao: 'Consulta processos no provedor jurídico, resume movimentações e calcula prazos.', icone: 'i-lucide-landmark', cor: '#10b981', origem: 'enspace', autor: 0, versao: '1.4', atualizadoEm: '2026-10-20', instalado: true, skills: ['sk2'], conectores: [], ferramentas: ['legalLookupCase', 'legalSearchCasesByParty', 'legalGetCaseMovements', 'legalGetCaseSummary', 'legalGetPartyStatistics'] },
  { id: 'p-contratos', nome: 'Contratos', descricao: 'Manuais de revisão de contrato e o envio para assinatura pelos assinadores instalados.', icone: 'i-lucide-file-check-2', cor: '#f59e0b', origem: 'enspace', autor: 0, versao: '2.1', atualizadoEm: '2026-08-01', instalado: true, skills: ['s1', 's2', 's3'], conectores: ['clicksign', 'docusign', 'd4sign', 'certisign', 'adobesign'], ferramentas: ['readFile', 'generateDocument'] },
  { id: 'p-atendimento', nome: 'Atendimento', descricao: 'Triagem de chamados e respostas com a base aprovada, por e-mail ou WhatsApp.', icone: 'i-lucide-headset', cor: '#0ea5e9', origem: 'enspace', autor: 0, versao: '1.0', atualizadoEm: '2026-10-20', instalado: true, skills: ['sk3', 'sk4'], conectores: ['whatsapp', 'sendgrid'], ferramentas: ['smartQueryItems', 'createTask', 'sendEmail'] },
  { id: 'p-construcao', nome: 'Construção de workspace', descricao: 'Modela categorias, campos e formulários conversando, como o BENI BUILDER.', icone: 'i-lucide-blocks', cor: '#6366f1', origem: 'enspace', autor: 0, versao: '1.2', atualizadoEm: '2026-11-02', instalado: false, skills: ['sk5'], conectores: [], ferramentas: ['getWorkspaceSchema', 'createType', 'setupCategory', 'createField', 'updateField'] },
  { id: 'p-casa', nome: 'Operações jurídicas da Aurora', descricao: 'O jeito da casa de responder ofícios e revisar contratos de prestação de serviços.', icone: 'i-lucide-building-2', cor: '#7c3aed', origem: 'workspace', autor: 1, versao: '3', atualizadoEm: '2026-11-14', instalado: true, skills: ['sk1', 'm1'], conectores: ['sendgrid'], ferramentas: [] },
]
