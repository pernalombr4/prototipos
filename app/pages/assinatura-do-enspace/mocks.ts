/**
 * O dado do protótipo da assinatura do ENSPACE. Fictício, sem API.
 *
 * O `@be-enlighten/enspace-sdk-schemas` ainda não publica o envelope de assinatura. Os tipos abaixo seguem o módulo de
 * assinaturas (status, origem, papéis e status do participante com os mesmos valores) e acrescentam o que o provedor
 * ENSPACE precisa. O membro vem do SDK.
 *
 * Campo marcado com "PROTÓTIPO" não existe no módulo: é o que a proposta precisa e o dev decide de onde vem.
 * Nomes, e-mails, CPFs, IPs, hashes e empresas são inventados. Nenhum dado de cliente.
 */
import type { Member } from '@be-enlighten/enspace-sdk-schemas'

export const HOJE = '2026-12-10T16:40:00-03:00'

export const workspace = { nome: 'Vértice Engenharia', slug: 'vertice-engenharia' }

type Pessoa = Pick<Member, 'id'> & { nome: string, email: string, iniciais: string }

export const pessoas: Pessoa[] = [
  { id: 11, nome: 'Ana Ribeiro', email: 'ana.ribeiro@vertice.example', iniciais: 'AR' },
  { id: 12, nome: 'Bruno Tavares', email: 'bruno.tavares@vertice.example', iniciais: 'BT' },
  { id: 13, nome: 'Carla Menezes', email: 'carla.menezes@vertice.example', iniciais: 'CM' },
]
export const pessoaPorId = new Map(pessoas.map(p => [p.id, p]))
export const EU = 11

/* ------------------------------------------------------------------ *
 * Provedores                                                          *
 * ------------------------------------------------------------------ */

/** `enspace` é PROTÓTIPO: o 6º slug do registro de provedores. */
export type ProvedorId = 'enspace' | 'clicksign' | 'certisign' | 'd4sign' | 'docusign' | 'adobesign'

export const provedores: { id: ProvedorId, nome: string, credenciais: string[], icp?: boolean }[] = [
  { id: 'enspace', nome: 'Assinatura ENSPACE', credenciais: [] },
  { id: 'clicksign', nome: 'ClickSign', credenciais: ['ClickSign Jurídico'] },
  { id: 'certisign', nome: 'Certisign', credenciais: ['Certisign Contratos'], icp: true },
  { id: 'd4sign', nome: 'D4Sign', credenciais: ['D4Sign Compras'] },
  { id: 'docusign', nome: 'DocuSign', credenciais: ['DocuSign Comercial'] },
  { id: 'adobesign', nome: 'Adobe Acrobat Sign', credenciais: ['Adobe Sign Diretoria'] },
]
export const provedorPorId = new Map(provedores.map(p => [p.id, p]))

/* ------------------------------------------------------------------ *
 * Verificação de quem assina e nível                                  *
 * ------------------------------------------------------------------ */

/** PROTÓTIPO: como o provedor ENSPACE confere quem assina. `link` é só o link do e-mail, sem código. */
export type Verificacao = 'link' | 'codigoEmail' | 'codigoSms' | 'codigoWhatsapp' | 'selfieDocumento'
export const verificacoes: Verificacao[] = ['link', 'codigoEmail', 'codigoSms', 'codigoWhatsapp', 'selfieDocumento']

export type Nivel = 'simples' | 'avancada' | 'qualificada'

/** Simples quando alguém assina só pelo link; avançada quando todo signatário confirma a identidade por um canal. */
export function nivelDe(verificacoesPorSignatario: Verificacao[][]): Nivel {
  return verificacoesPorSignatario.some(v => v.length === 0 || v.every(x => x === 'link')) ? 'simples' : 'avancada'
}

/** PROTÓTIPO: tipos de documento e o nível mínimo que a lei pede para cada um. */
export type TipoDeDocumento = 'contrato' | 'ciencia' | 'rh' | 'imovel' | 'nr' | 'procuracao'
export const tiposDeDocumento: { id: TipoDeDocumento, minimo: Nivel }[] = [
  { id: 'contrato', minimo: 'simples' },
  { id: 'ciencia', minimo: 'simples' },
  { id: 'rh', minimo: 'simples' },
  { id: 'procuracao', minimo: 'avancada' },
  { id: 'imovel', minimo: 'qualificada' },
  { id: 'nr', minimo: 'qualificada' },
]

/* ------------------------------------------------------------------ *
 * Envelopes                                                           *
 * ------------------------------------------------------------------ */

export type StatusDoEnvelope = 'draft' | 'pending' | 'completed' | 'rejected' | 'canceled' | 'expired'
export type Papel = 'signer' | 'approver' | 'witness' | 'viewer'
export type StatusDoParticipante = 'queued' | 'sent' | 'opened' | 'signed' | 'rejected'
/** `verified`, `verifyFailed`, `consented` e `sealed` são PROTÓTIPO: a prova que o provedor ENSPACE grava. */
export type TipoDeEvento = 'created' | 'sent' | 'opened' | 'verified' | 'verifyFailed' | 'consented' | 'signed' | 'rejected' | 'completed' | 'sealed' | 'canceled'

export interface Participante {
  id: number
  nome: string
  email: string
  telefone?: string
  papel: Papel
  ordem: number
  status: StatusDoParticipante
  verificacao: Verificacao[]
  /** PROTÓTIPO: preenchido por quem assina na 1ª vez, impresso no certificado. */
  cpf?: string
  membro?: number
  em?: string
  motivo?: string
}

export interface Evento {
  tipo: TipoDeEvento
  em: string
  participante?: number
  /** Gravado pelo servidor, nunca pelo navegador. */
  ip?: string
  navegador?: string
  verificacao?: Verificacao
  motivo?: string
}

export type Origem =
  | { tipo: 'standalone' }
  | { tipo: 'form', formulario: string, item: number }
  | { tipo: 'workflow', fluxo: string }
  | { tipo: 'categoria', categoria: string, tarefa: number }

export interface Envelope {
  id: number
  reference: string
  title: string
  provider: ProvedorId
  status: StatusDoEnvelope
  origem: Origem
  tipoDeDocumento: TipoDeDocumento
  created_at: string
  expires_at: string
  completed_at?: string
  documento: { nome: string, paginas: number, sha256: string }
  /** PROTÓTIPO: o PDF selado, com o certificado de conclusão anexado. */
  assinado?: { nome: string, paginas: number, sha256: string, codigo: string }
  participantes: Participante[]
  eventos: Evento[]
}

const CHROME = 'Chrome 131 · Windows'
const SAFARI = 'Safari 18 · iPhone'

export const ENVELOPE = { contratoLima: 412, propostaPrado: 418, fornecimentoFerro: 424, termoObra: 421, aditivoSouza: 409, clicksignNda: 405 } as const

export const envelopesIniciais: Envelope[] = [
  {
    id: ENVELOPE.contratoLima,
    reference: 'ENV-412',
    title: 'Contrato de prestação · Lima Transportes',
    provider: 'enspace',
    status: 'completed',
    origem: { tipo: 'form', formulario: 'Contrato de prestação', item: 3187 },
    tipoDeDocumento: 'contrato',
    created_at: '2026-12-03T10:02:00-03:00',
    expires_at: '2027-01-02T10:02:00-03:00',
    completed_at: '2026-12-03T15:47:00-03:00',
    documento: { nome: 'contrato-prestacao-lima-transportes.pdf', paginas: 3, sha256: '9f2c4e81b0d7a35c6e1f8a2b4d90c7e3f15a6b28c4d0e9f7a1b3c5d7e9f02468' },
    assinado: { nome: 'contrato-prestacao-lima-transportes-assinado.pdf', paginas: 4, sha256: '4b7d1e93c2a60f85d3b9e7c1a4f2068d5e3c1b9a7f60d4e2c8b6a3f1e9d7c205', codigo: 'K7QM-28XD-41PL' },
    participantes: [
      { id: 1, nome: 'Bruno Tavares', email: 'bruno.tavares@vertice.example', papel: 'signer', ordem: 1, status: 'signed', verificacao: ['codigoEmail'], membro: 12, em: '2026-12-03T10:31:00-03:00', cpf: '***.482.***-07' },
      { id: 2, nome: 'Marcos Lima', email: 'marcos@limatransportes.example', telefone: '+55 11 9****-4821', papel: 'signer', ordem: 2, status: 'signed', verificacao: ['codigoEmail', 'codigoWhatsapp'], em: '2026-12-03T15:46:00-03:00', cpf: '***.715.***-30' },
      { id: 3, nome: 'Carla Menezes', email: 'carla.menezes@vertice.example', papel: 'witness', ordem: 2, status: 'signed', verificacao: ['codigoEmail'], membro: 13, em: '2026-12-03T11:12:00-03:00', cpf: '***.093.***-61' },
    ],
    eventos: [
      { tipo: 'created', em: '2026-12-03T10:02:00-03:00', ip: '200.155.18.40', navegador: CHROME },
      { tipo: 'sent', em: '2026-12-03T10:02:05-03:00', participante: 1 },
      { tipo: 'opened', em: '2026-12-03T10:29:40-03:00', participante: 1, ip: '200.155.18.41', navegador: CHROME },
      { tipo: 'verified', em: '2026-12-03T10:30:12-03:00', participante: 1, ip: '200.155.18.41', verificacao: 'codigoEmail' },
      { tipo: 'consented', em: '2026-12-03T10:30:58-03:00', participante: 1, ip: '200.155.18.41' },
      { tipo: 'signed', em: '2026-12-03T10:31:00-03:00', participante: 1, ip: '200.155.18.41', navegador: CHROME },
      { tipo: 'sent', em: '2026-12-03T10:31:02-03:00', participante: 2 },
      { tipo: 'sent', em: '2026-12-03T10:31:02-03:00', participante: 3 },
      { tipo: 'opened', em: '2026-12-03T11:10:20-03:00', participante: 3, ip: '200.155.18.52', navegador: CHROME },
      { tipo: 'verified', em: '2026-12-03T11:11:04-03:00', participante: 3, ip: '200.155.18.52', verificacao: 'codigoEmail' },
      { tipo: 'consented', em: '2026-12-03T11:11:50-03:00', participante: 3, ip: '200.155.18.52' },
      { tipo: 'signed', em: '2026-12-03T11:12:00-03:00', participante: 3, ip: '200.155.18.52', navegador: CHROME },
      { tipo: 'opened', em: '2026-12-03T15:41:09-03:00', participante: 2, ip: '177.92.64.118', navegador: SAFARI },
      { tipo: 'verifyFailed', em: '2026-12-03T15:42:30-03:00', participante: 2, ip: '177.92.64.118', verificacao: 'codigoEmail' },
      { tipo: 'verified', em: '2026-12-03T15:43:02-03:00', participante: 2, ip: '177.92.64.118', verificacao: 'codigoEmail' },
      { tipo: 'verified', em: '2026-12-03T15:44:15-03:00', participante: 2, ip: '177.92.64.118', verificacao: 'codigoWhatsapp' },
      { tipo: 'consented', em: '2026-12-03T15:45:51-03:00', participante: 2, ip: '177.92.64.118' },
      { tipo: 'signed', em: '2026-12-03T15:46:00-03:00', participante: 2, ip: '177.92.64.118', navegador: SAFARI },
      { tipo: 'completed', em: '2026-12-03T15:47:00-03:00' },
      { tipo: 'sealed', em: '2026-12-03T15:47:02-03:00' },
    ],
  },
  {
    id: ENVELOPE.propostaPrado,
    reference: 'ENV-418',
    title: 'Proposta de adesão · Juliana Prado',
    provider: 'enspace',
    status: 'pending',
    origem: { tipo: 'form', formulario: 'Proposta de adesão', item: 3204 },
    tipoDeDocumento: 'contrato',
    created_at: '2026-12-10T14:05:00-03:00',
    expires_at: '2026-12-17T14:05:00-03:00',
    documento: { nome: 'proposta-adesao-juliana-prado.pdf', paginas: 2, sha256: 'c1e8a4f7d2b9063e5a7c1d8f4b2e9a6c3d0f7e5b1a8c4d2f9e6b3a0c7d5e1f84' },
    participantes: [
      { id: 1, nome: 'Juliana Prado', email: 'juliana.prado@exemplo.example', papel: 'signer', ordem: 1, status: 'opened', verificacao: ['codigoEmail'] },
      { id: 2, nome: 'Ana Ribeiro', email: 'ana.ribeiro@vertice.example', papel: 'approver', ordem: 2, status: 'queued', verificacao: ['codigoEmail'], membro: 11 },
    ],
    eventos: [
      { tipo: 'created', em: '2026-12-10T14:05:00-03:00', ip: '189.40.77.12', navegador: CHROME },
      { tipo: 'sent', em: '2026-12-10T14:05:03-03:00', participante: 1 },
      { tipo: 'opened', em: '2026-12-10T16:12:44-03:00', participante: 1, ip: '189.40.77.12', navegador: CHROME },
    ],
  },
  {
    id: ENVELOPE.fornecimentoFerro,
    reference: 'ENV-424',
    title: 'Contrato de fornecimento · Ferro Forte Aços',
    provider: 'enspace',
    status: 'pending',
    origem: { tipo: 'categoria', categoria: 'Contratos de fornecimento', tarefa: 2291 },
    tipoDeDocumento: 'contrato',
    created_at: '2026-12-10T09:40:00-03:00',
    expires_at: '2026-12-17T09:40:00-03:00',
    documento: { nome: 'contrato-fornecimento-ferro-forte.pdf', paginas: 3, sha256: 'e4b2d8f6a1c9037b5e2d8a4f6c1b9e3d7a0f5c2e8b4d6a1f3c9e7b5d2a0f8c46' },
    participantes: [
      { id: 1, nome: 'Bruno Tavares', email: 'bruno.tavares@vertice.example', papel: 'signer', ordem: 1, status: 'signed', verificacao: ['codigoEmail'], membro: 12, em: '2026-12-10T10:05:00-03:00', cpf: '***.482.***-07' },
      { id: 2, nome: 'Diego Ferraz', email: 'diego.ferraz@ferroforte.example', telefone: '+55 31 9****-2207', papel: 'signer', ordem: 2, status: 'sent', verificacao: ['codigoEmail', 'codigoSms'] },
    ],
    eventos: [
      { tipo: 'created', em: '2026-12-10T09:40:00-03:00' },
      { tipo: 'sent', em: '2026-12-10T09:40:02-03:00', participante: 1 },
      { tipo: 'opened', em: '2026-12-10T10:02:31-03:00', participante: 1, ip: '200.155.18.41', navegador: CHROME },
      { tipo: 'verified', em: '2026-12-10T10:03:10-03:00', participante: 1, ip: '200.155.18.41', verificacao: 'codigoEmail' },
      { tipo: 'consented', em: '2026-12-10T10:04:40-03:00', participante: 1, ip: '200.155.18.41' },
      { tipo: 'signed', em: '2026-12-10T10:05:00-03:00', participante: 1, ip: '200.155.18.41', navegador: CHROME },
      { tipo: 'sent', em: '2026-12-10T10:05:02-03:00', participante: 2 },
    ],
  },
  {
    id: ENVELOPE.termoObra,
    reference: 'ENV-421',
    title: 'Termo de ciência de segurança · Obra Vila Verde',
    provider: 'enspace',
    status: 'pending',
    origem: { tipo: 'workflow', fluxo: 'Integração de terceirizados' },
    tipoDeDocumento: 'ciencia',
    created_at: '2026-12-09T08:30:00-03:00',
    expires_at: '2026-12-16T08:30:00-03:00',
    documento: { nome: 'termo-ciencia-seguranca-vila-verde.pdf', paginas: 1, sha256: '7a3e5c9b1d4f8026e3a9c5b7d1f4e8a2c6b0d3f9e7a5c1b8d4f2e6a0c9b3d7e5' },
    participantes: [
      { id: 1, nome: 'Rafael Souza', email: 'rafael.souza@empreiteira.example', papel: 'signer', ordem: 1, status: 'signed', verificacao: ['link'], em: '2026-12-09T09:14:00-03:00' },
      { id: 2, nome: 'Paulo Nunes', email: 'paulo.nunes@empreiteira.example', papel: 'signer', ordem: 1, status: 'sent', verificacao: ['link'] },
    ],
    eventos: [
      { tipo: 'created', em: '2026-12-09T08:30:00-03:00' },
      { tipo: 'sent', em: '2026-12-09T08:30:02-03:00', participante: 1 },
      { tipo: 'sent', em: '2026-12-09T08:30:02-03:00', participante: 2 },
      { tipo: 'opened', em: '2026-12-09T09:12:10-03:00', participante: 1, ip: '187.21.4.90', navegador: SAFARI },
      { tipo: 'consented', em: '2026-12-09T09:13:40-03:00', participante: 1, ip: '187.21.4.90' },
      { tipo: 'signed', em: '2026-12-09T09:14:00-03:00', participante: 1, ip: '187.21.4.90', navegador: SAFARI },
    ],
  },
  {
    id: ENVELOPE.aditivoSouza,
    reference: 'ENV-409',
    title: 'Aditivo de prazo · Obra Vila Verde',
    provider: 'enspace',
    status: 'rejected',
    origem: { tipo: 'standalone' },
    tipoDeDocumento: 'contrato',
    created_at: '2026-12-01T09:00:00-03:00',
    expires_at: '2026-12-31T09:00:00-03:00',
    documento: { nome: 'aditivo-prazo-vila-verde.pdf', paginas: 2, sha256: 'e4b2d8f1a7c3059e6b2d4f8a1c7e3b9d5f0a6c2e8b4d1f7a3c9e5b0d2f6a8c41' },
    participantes: [
      { id: 1, nome: 'Rafael Souza', email: 'rafael.souza@empreiteira.example', papel: 'signer', ordem: 1, status: 'rejected', verificacao: ['codigoEmail'], em: '2026-12-02T17:20:00-03:00', motivo: 'O prazo do aditivo está diferente do combinado em reunião (60 dias, não 45).' },
    ],
    eventos: [
      { tipo: 'created', em: '2026-12-01T09:00:00-03:00', ip: '200.155.18.40', navegador: CHROME },
      { tipo: 'sent', em: '2026-12-01T09:00:03-03:00', participante: 1 },
      { tipo: 'opened', em: '2026-12-02T17:15:00-03:00', participante: 1, ip: '187.21.4.90', navegador: SAFARI },
      { tipo: 'verified', em: '2026-12-02T17:16:10-03:00', participante: 1, ip: '187.21.4.90', verificacao: 'codigoEmail' },
      { tipo: 'rejected', em: '2026-12-02T17:20:00-03:00', participante: 1, ip: '187.21.4.90', motivo: 'O prazo do aditivo está diferente do combinado em reunião (60 dias, não 45).' },
    ],
  },
  {
    id: ENVELOPE.clicksignNda,
    reference: 'ENV-405',
    title: 'Termo de confidencialidade · Arco Projetos',
    provider: 'clicksign',
    status: 'completed',
    origem: { tipo: 'standalone' },
    tipoDeDocumento: 'contrato',
    created_at: '2026-11-28T11:00:00-03:00',
    expires_at: '2026-12-28T11:00:00-03:00',
    completed_at: '2026-11-29T10:05:00-03:00',
    documento: { nome: 'nda-arco-projetos.pdf', paginas: 4, sha256: '' },
    participantes: [
      { id: 1, nome: 'Helena Arco', email: 'helena@arcoprojetos.example', papel: 'signer', ordem: 1, status: 'signed', verificacao: [], em: '2026-11-29T10:05:00-03:00' },
    ],
    eventos: [{ tipo: 'created', em: '2026-11-28T11:00:00-03:00' }, { tipo: 'completed', em: '2026-11-29T10:05:00-03:00' }],
  },
]

/* ------------------------------------------------------------------ *
 * O item e o formulário que levam o campo Assinatura                  *
 * ------------------------------------------------------------------ */

export const categoria = { id: 1204, nome: 'Contratos de prestação' }

/** O item 3187, de onde saiu o ENV-412. `valorMensal` muda no andaime para mostrar a diferença. */
export const itemContrato = {
  id: 3187,
  reference: 'CTR-0187',
  nome: 'Contrato de prestação · Lima Transportes',
  campos: [
    { chave: 'cliente', valor: 'Lima Transportes Ltda.' },
    { chave: 'cnpj', valor: '12.345.678/0001-90' },
    { chave: 'servico', valor: 'Transporte de equipamentos entre canteiros' },
    { chave: 'vigencia', valor: '01/01/2027 a 31/12/2027' },
    { chave: 'valorMensal', valor: 'R$ 18.400,00' },
    { chave: 'responsavel', valor: 'Bruno Tavares' },
  ],
  /** O valor que estava no item quando o documento foi gerado. */
  valorAssinado: 'R$ 18.400,00',
  valorEditado: 'R$ 19.950,00',
  editadoEm: '2026-12-08T09:20:00-03:00',
  editadoPor: 13,
}

/** O formulário público "Proposta de adesão", para a porta do formulário externo. */
export const formularioExterno = {
  nome: 'Proposta de adesão',
  empresa: workspace.nome,
  campos: ['nome', 'email', 'cpf', 'empresa', 'plano'] as const,
}

/** Os blocos do formulário "Contrato de prestação" no construtor. `[tipo]` como o develop mostra. */
export const blocosDoFormulario = [
  { id: 'cliente', tipo: 'EnText' },
  { id: 'cnpj', tipo: 'EnText' },
  { id: 'servico', tipo: 'EnTextArea' },
  { id: 'vigencia', tipo: 'EnDateRange' },
  { id: 'valorMensal', tipo: 'EnCurrency' },
  { id: 'emailCliente', tipo: 'EnEmail' },
  { id: 'assinatura', tipo: 'EnESign' },
]

/** Os modelos do Gerar Arquivo da categoria. */
export const modelosDeDocumento = ['Contrato de prestação (modelo 2026)', 'Contrato de prestação com aditivo']
