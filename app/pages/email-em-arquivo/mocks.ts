/**
 * O dado do protótipo "E-mail enviado em arquivo". Fictício, sem API.
 *
 * O SDK não tem o tipo do e-mail enviado. `EmailEnviado` repete os campos do modelo `sendmail` do back (lido no código,
 * develop, 2026-12-08): recipient, email_list, cc, bcc, reply_list, sender, subject, body, attachments, status,
 * type (layout), template_id, send_at, item_reference, created_at. O arquivo que passa de um nó para outro é um
 * `UploadFile` do SDK (`id`, `name`, `url`, `mime`).
 *
 * Empresas, pessoas, endereços e números são inventados. Todo endereço usa os domínios reservados `example.com`,
 * `example.org` e `example.net`.
 */
import { ref } from 'vue'
import type { UploadFile } from '@be-enlighten/enspace-sdk-schemas'

export const workspace = { nome: 'Jurídico Aurora', slug: 'juridico-aurora' }
/** Quem está usando o protótipo: é o nome que vai no rodapé do arquivo exportado pela tela. */
export const pessoaLogada = { nome: 'Renata Moura', iniciais: 'RM' }
export const fluxo = { id: 524, nome: 'Aviso de vencimento de contrato' }
/** O "agora" do protótipo, fixo para a prévia dar sempre o mesmo resultado. */
export const AGORA = new Date(2026, 11, 8, 14, 20)

/** Status do `sendmail`. "send" é o valor que o back grava quando o e-mail entra na fila. */
export type StatusDoEnvio = 'send' | 'processing' | 'sent' | 'error' | 'cancel'
/** Layout do envio: 1 Sem Layout Predefinido, 2 modelo do SendGrid, 3 Enspace (padrão do nó). */
export type Layout = 1 | 2 | 3

export interface Anexo {
  id: number
  name: string
  /** Em bytes. */
  size: number
  mime: string
}

export interface EmailEnviado {
  id: number
  created_at: Date
  status: StatusDoEnvio
  /** O campo "Email" da tabela. Fica vazio nos envios do Spaceflow, que gravam o Para em `email_list`. */
  recipient: string | null
  email_list: string[]
  cc: string[]
  bcc: string[]
  reply_list: string[]
  sender: string
  subject: string
  /** HTML do corpo, como o nó grava depois de converter o Markdown. */
  body: string
  attachments: Anexo[]
  type: Layout
  /** Só no layout 2. */
  template_id?: string
  item_reference: string | null
  /** Inventado para a tabela: o nome da tarefa que o back mostra na coluna Tarefa. */
  tarefa: string | null
  /** Inventado para o rodapé: de onde o envio saiu. */
  origem: { tipo: 'fluxo', nome: string } | { tipo: 'pessoa', nome: string }
  /** Inventado: a mensagem de erro do provedor, que o back guarda em `error`. */
  erro?: string
}

const p = (...linhas: string[]) => linhas.map(l => `<p>${l}</p>`).join('')
const d = (dia: number, h: number, m: number, mes = 11) => new Date(2026, mes, dia, h, m)

const contrato = (n: string, empresa: string, vence: string, prazo: string) => p(
  'Prezada equipe,',
  `O contrato ${n}, firmado com a ${empresa}, vence em ${vence}.`,
  `Para renovar nas mesmas condições, responda este e-mail até ${prazo}. Sem resposta, o contrato encerra na data de vencimento e o acesso aos serviços é suspenso no dia seguinte.`,
  'Atenciosamente,<br>Equipe de Contratos<br>Jurídico Aurora',
)

const kb = (n: number) => Math.round(n * 1024)

export const emailsIniciais: EmailEnviado[] = [
  {
    id: 4812, created_at: d(8, 12, 3), status: 'sent', recipient: null,
    email_list: ['financeiro@lumenlog.example.com'], cc: ['juridico@lumenlog.example.com'], bcc: ['arquivo@aurora.example.org'], reply_list: ['contratos@aurora.example.org'],
    sender: 'contratos@aurora.example.org', subject: 'Notificação de vencimento do contrato 2026-118',
    body: contrato('2026-118', 'Lumen Logística Ltda.', '15/01/2027', '10/01/2027'),
    attachments: [
      { id: 91, name: 'Contrato 2026-118 assinado.pdf', size: kb(412), mime: 'application/pdf' },
      { id: 92, name: 'Tabela de reajuste 2027.xlsx', size: kb(38), mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
    ],
    type: 3, item_reference: 'CTR-2026-118', tarefa: null, origem: { tipo: 'fluxo', nome: fluxo.nome },
  },
  {
    id: 4811, created_at: d(8, 11, 47), status: 'send', recipient: null,
    email_list: ['compras@verdemar.example.net'], cc: [], bcc: [], reply_list: [],
    sender: 'contratos@aurora.example.org', subject: 'Notificação de vencimento do contrato 2026-121',
    body: contrato('2026-121', 'Verdemar Alimentos S.A.', '22/01/2027', '15/01/2027'),
    attachments: [], type: 3, item_reference: 'CTR-2026-121', tarefa: null, origem: { tipo: 'fluxo', nome: fluxo.nome },
  },
  {
    id: 4807, created_at: d(8, 9, 15), status: 'error', recipient: null,
    email_list: ['diretoria@construtora-alvorada.example'], cc: [], bcc: [], reply_list: [],
    sender: 'contratos@aurora.example.org', subject: 'Notificação de vencimento do contrato 2026-097',
    body: contrato('2026-097', 'Construtora Alvorada Ltda.', '05/01/2027', '28/12/2026'),
    attachments: [], type: 3, item_reference: 'CTR-2026-097', tarefa: null, origem: { tipo: 'fluxo', nome: fluxo.nome },
    erro: 'O provedor recusou o endereço do destinatário.',
  },
  {
    id: 4801, created_at: d(7, 17, 32), status: 'sent', recipient: 'marcos.teles@lumenlog.example.com',
    email_list: ['marcos.teles@lumenlog.example.com'], cc: [], bcc: [], reply_list: [],
    sender: 'notificacoes@aurora.example.org', subject: 'Você tem uma nova tarefa: Revisar aditivo do contrato 2026-118',
    body: p('Olá, Marcos.', 'A tarefa <strong>Revisar aditivo do contrato 2026-118</strong> foi atribuída a você, com prazo em 11/12/2026.', 'Acesse o ENSPACE para abrir a tarefa.'),
    attachments: [], type: 3, item_reference: 'CTR-2026-118', tarefa: 'Revisar aditivo do contrato 2026-118', origem: { tipo: 'fluxo', nome: 'Aditivos: revisão jurídica' },
  },
  {
    id: 4796, created_at: d(7, 15, 10), status: 'sent', recipient: null,
    email_list: ['ana.prado@clinicavida.example.com', 'secretaria@clinicavida.example.com'], cc: ['comercial@aurora.example.org'], bcc: [], reply_list: [],
    sender: 'contratos@aurora.example.org',
    subject: 'Proposta comercial revisada para a renovação anual dos serviços de assessoria jurídica preventiva e contencioso trabalhista da Clínica Vida',
    body: p('Prezada Ana,', 'Segue a proposta revisada, com o desconto de 8% para pagamento anual e a inclusão das audiências trabalhistas na mesma tabela de horas.', 'A proposta vale até 20/12/2026.', 'Atenciosamente,<br>Paulo Andrade'),
    attachments: [{ id: 93, name: 'Proposta Clínica Vida 2027 revisão 3.pdf', size: kb(1890), mime: 'application/pdf' }],
    type: 3, item_reference: 'PRP-2026-044', tarefa: null, origem: { tipo: 'fluxo', nome: 'Propostas: envio ao cliente' },
  },
  {
    id: 4790, created_at: d(6, 10, 2), status: 'sent', recipient: null,
    email_list: ['rh@grupoatlas.example.net'], cc: [], bcc: [], reply_list: [],
    sender: 'contratos@aurora.example.org', subject: 'Boas-vindas ao portal de contratos',
    body: p('Olá,', 'Seu acesso ao portal de contratos do Jurídico Aurora está ativo.'),
    attachments: [], type: 2, template_id: 'd-boas-vindas-2026', item_reference: null, tarefa: null, origem: { tipo: 'fluxo', nome: 'Cadastro de cliente' },
  },
  {
    id: 4785, created_at: d(5, 16, 44), status: 'cancel', recipient: null,
    email_list: ['contato@padaria-sol.example.com'], cc: [], bcc: [], reply_list: [],
    sender: 'contratos@aurora.example.org', subject: 'Notificação de vencimento do contrato 2026-088',
    body: contrato('2026-088', 'Padaria Sol Nascente ME', '30/12/2026', '20/12/2026'),
    attachments: [], type: 3, item_reference: 'CTR-2026-088', tarefa: null, origem: { tipo: 'fluxo', nome: fluxo.nome },
  },
  {
    id: 4779, created_at: d(5, 9, 30), status: 'sent', recipient: null,
    email_list: ['financeiro@lumenlog.example.com'], cc: [], bcc: [], reply_list: [],
    sender: 'contratos@aurora.example.org', subject: 'Contrato 2026-118: fatura de novembro',
    body: p('Prezada equipe,', 'Segue a fatura de novembro do contrato 2026-118, com vencimento em 15/12/2026.'),
    attachments: [{ id: 94, name: 'Fatura 2026-11 CTR-2026-118.pdf', size: kb(96), mime: 'application/pdf' }],
    type: 1, item_reference: 'CTR-2026-118', tarefa: null, origem: { tipo: 'fluxo', nome: 'Faturamento mensal' },
  },
]

/* Volume: mais envios de rotina, para a lista ter o tamanho de um workspace em uso. */
const empresas = ['Horizonte Têxtil', 'Pedra Azul Mineração', 'Rede Farma Bem', 'Transportes Rio Claro', 'Escola Monte Verde', 'Hotel Brisa do Mar', 'Agro Cerrado', 'Metalúrgica Forte', 'Café Serra Alta', 'Laboratório Ômega', 'Studio Arco', 'Editora Página Um', 'Vidraçaria Cristal', 'Clínica Sorriso', 'Mercado Bom Preço', 'Tech Nuvem']
empresas.forEach((empresa, i) => {
  const n = `2026-${String(60 + i).padStart(3, '0')}`
  const slug = empresa.toLowerCase().normalize('NFD').replace(/[^a-z ]/g, '').split(' ')[0]
  emailsIniciais.push({
    id: 4770 - i * 7, created_at: d(4 - Math.floor(i / 4), 8 + (i % 9), (i * 13) % 60), status: i === 9 ? 'error' : 'sent', recipient: null,
    email_list: [`contratos@${slug}.example.com`], cc: [], bcc: [], reply_list: [],
    sender: 'contratos@aurora.example.org', subject: `Notificação de vencimento do contrato ${n}`,
    body: contrato(n, empresa, '31/01/2027', '20/01/2027'),
    attachments: [], type: 3, item_reference: `CTR-${n}`, tarefa: null, origem: { tipo: 'fluxo', nome: fluxo.nome },
    erro: i === 9 ? 'A caixa do destinatário está cheia.' : undefined,
  })
})

/* ------------------------------------------------------------------ *
 * O item da pasta E-mails                                              *
 * ------------------------------------------------------------------ */

export const item = {
  reference: 'CTR-2026-118',
  titulo: 'Contrato 2026-118 · Lumen Logística',
  categoria: 'Contratos',
  status: 'Em renovação',
  criadoEm: '02/03/2026',
  atualizadoEm: '08/12/2026',
}

/** Campos de arquivo da categoria Contratos: os destinos de "Salvar no item". */
export interface CampoDeArquivo { slug: string, nome: string, arquivos: UploadFile[] }

export function camposDeArquivoIniciais(): CampoDeArquivo[] {
  return [
    { slug: 'comprovantes_de_envio', nome: 'Comprovantes de envio', arquivos: [] },
    {
      slug: 'contrato_assinado', nome: 'Contrato assinado', arquivos: [
        { id: 91, name: 'Contrato 2026-118 assinado.pdf', url: '#', mime: 'application/pdf' } as UploadFile,
      ],
    },
    { slug: 'documentos_do_cliente', nome: 'Documentos do cliente', arquivos: [] },
  ]
}

/** Os e-mails do item: os que têm a referência dele. */
export function emailsDoItem(lista: EmailEnviado[]) {
  return lista.filter(e => e.item_reference === item.reference)
}

/** Estado compartilhado entre as telas, em memória. Recarregar volta ao começo. */
export const emails = ref<EmailEnviado[]>(structuredClone(emailsIniciais))
export const camposDeArquivo = ref<CampoDeArquivo[]>(camposDeArquivoIniciais())

export function reiniciarDados() {
  emails.value = structuredClone(emailsIniciais)
  camposDeArquivo.value = camposDeArquivoIniciais()
}

/* ------------------------------------------------------------------ *
 * O arquivo                                                            *
 * ------------------------------------------------------------------ */

export type Formato = 'pdf' | 'png' | 'jpeg'

export const mimeDo: Record<Formato, string> = { pdf: 'application/pdf', png: 'image/png', jpeg: 'image/jpeg' }

const doisDigitos = (n: number) => String(n).padStart(2, '0')
export const dataIso = (data: Date) => `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}`

/** Nome padrão: o assunto sem os caracteres que o Windows recusa, com a data do envio. */
export function nomePadrao(email: EmailEnviado) {
  const assunto = email.subject.replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80)
  return `${assunto}_${dataIso(email.created_at)}`
}

export function tamanhoLegivel(bytes: number, locale: string) {
  if (bytes < 1024 * 1024) return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(bytes / 1024)} KB`
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(bytes / 1024 / 1024)} MB`
}

/** Estimativa para a prévia: 1 página por e-mail curto; o tamanho cresce com o corpo e os anexos listados. */
export function paginasDo(email: EmailEnviado) {
  return email.body.length > 900 || email.attachments.length > 3 ? 2 : 1
}

/** O arquivo que o nó de E-mail entrega na saída, no formato do SDK. */
export function arquivoDeSaida(email: EmailEnviado, formato: Formato, nome?: string): UploadFile {
  return {
    id: 7310,
    name: `${nome || nomePadrao(email)}.${formato === 'jpeg' ? 'jpg' : formato}`,
    url: `/uploads/${nomePadrao(email).replace(/\s/g, '_')}.${formato}`,
    mime: mimeDo[formato],
  } as UploadFile
}
