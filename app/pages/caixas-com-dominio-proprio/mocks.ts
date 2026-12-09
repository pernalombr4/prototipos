/**
 * O dado do protótipo "Caixas de e-mail com domínio próprio". Fictício, sem API.
 *
 * Estrutura tirada do develop e do código em 2026-12-08:
 *  - `CaixaDeEmail` repete o modelo `c_mailboxes` (name, email, type, status, created_at). O `type` das caixas de
 *    Configurações › E-mails é `screening`. Os campos marcados "inventado" são da proposta;
 *  - `NoEmail` é o nó `email` do `WorkflowNode` do SDK. O campo `sender` é inventado: o nó de hoje não tem remetente;
 *  - `Dominio` e `RegistroDns` não existem no produto. São a proposta inteira.
 *
 * O escritório, as pessoas e os domínios são inventados. Os domínios usam nomes de exemplo, e os valores dos
 * registros de DNS usam o domínio reservado `.example`.
 */
import { ref } from 'vue'
import type { WorkflowNode } from '@be-enlighten/enspace-sdk-schemas'

export const workspace = { nome: 'Escritório Exemplo', slug: 'escritorio-exemplo' }
export const pessoaLogada = { nome: 'Renata Moura', iniciais: 'RM' }
export const fluxo = { id: 612, nome: 'Elaboração de subsídio' }

/** O domínio de caixa do ENSPACE, que hoje é a única opção do Provedor (no develop, `develop.box.enspace.io`). */
export const DOMINIO_ENSPACE = 'box.enspace.io'
/** O remetente de hoje para tudo o que sai sem remetente: notificações do sistema e o nó E-mail. */
export const REMETENTE_ENSPACE = 'notification@enspace.io'

/* ------------------------------------------------------------------ *
 * Domínios (inventado: a proposta inteira)                             *
 * ------------------------------------------------------------------ */

export type EstadoDoDominio = 'pendente' | 'verificado' | 'falhou'
export type GrupoDeRegistro = 'envio' | 'dmarc'

export interface RegistroDns {
  grupo: GrupoDeRegistro
  tipo: 'CNAME' | 'TXT'
  /** O nome como o painel de DNS pede: só a parte antes do domínio. */
  nome: string
  valor: string
  estado: EstadoDoDominio
}

export interface Dominio {
  id: number
  dominio: string
  estado: EstadoDoDominio
  criadoEm: Date
  /** Quem adicionou o domínio. */
  criadoPor: string
  /** A última vez que o ENSPACE conferiu os registros (na hora do cadastro, no botão e a cada 24 horas). */
  conferidoEm: Date
  /** O motivo da falha: o registro que não foi encontrado e, se ele já existiu, a última conferência em que estava. */
  motivo?: { registro: string, existiaEm?: Date }
  registros: RegistroDns[]
}

const d = (dia: number, h: number, m: number) => new Date(2026, 11, dia, h, m)

function registrosDe(dominio: string, codigo: number, estados: [EstadoDoDominio, EstadoDoDominio, EstadoDoDominio, EstadoDoDominio]): RegistroDns[] {
  const destino = `u${codigo}.envio.example`
  return [
    { grupo: 'envio', tipo: 'CNAME', nome: `em${codigo}`, valor: destino, estado: estados[0] },
    { grupo: 'envio', tipo: 'CNAME', nome: 's1._domainkey', valor: `s1.dkim.${destino}`, estado: estados[1] },
    { grupo: 'envio', tipo: 'CNAME', nome: 's2._domainkey', valor: `s2.dkim.${destino}`, estado: estados[2] },
    { grupo: 'dmarc', tipo: 'TXT', nome: '_dmarc', valor: `v=DMARC1; p=none; rua=mailto:dmarc@${dominio}`, estado: estados[3] },
  ]
}

export function dominiosIniciais(): Dominio[] {
  return [
    {
      id: 3, dominio: 'escritorio-exemplo.com.br', estado: 'verificado', criadoEm: d(1, 10, 12), criadoPor: 'Renata Moura', conferidoEm: d(8, 6, 0),
      registros: registrosDe('escritorio-exemplo.com.br', 4821, ['verificado', 'verificado', 'verificado', 'verificado']),
    },
    {
      id: 5, dominio: 'avisos.escritorio-exemplo.com.br', estado: 'falhou', criadoEm: d(2, 15, 40), criadoPor: 'Caio Prado', conferidoEm: d(8, 6, 0),
      motivo: { registro: 's2._domainkey', existiaEm: d(5, 6, 0) },
      registros: registrosDe('avisos.escritorio-exemplo.com.br', 5307, ['verificado', 'verificado', 'falhou', 'verificado']),
    },
    {
      id: 7, dominio: 'escritorio-exemplo.adv.br', estado: 'pendente', criadoEm: d(8, 13, 55), criadoPor: 'Renata Moura', conferidoEm: d(8, 13, 55),
      registros: registrosDe('escritorio-exemplo.adv.br', 6142, ['pendente', 'pendente', 'pendente', 'pendente']),
    },
  ]
}

/** Registros de um domínio recém-cadastrado. */
export function novoDominio(id: number, dominio: string, agora: Date): Dominio {
  return { id, dominio, estado: 'pendente', criadoEm: agora, criadoPor: pessoaLogada.nome, conferidoEm: agora, registros: registrosDe(dominio, 7000 + id, ['pendente', 'pendente', 'pendente', 'pendente']) }
}

/* ------------------------------------------------------------------ *
 * Caixas de E-mail                                                     *
 * ------------------------------------------------------------------ */

export interface CaixaDeEmail {
  id: number
  name: string
  email: string
  type: 'screening'
  status: 'active' | 'inactive'
  created_at: Date
  /** Inventado: o domínio cadastrado em Domínios. Vazio na caixa do domínio do ENSPACE. */
  dominioId: number | null
  /** Inventado: o endereço do ENSPACE para onde o escritório encaminha o e-mail que chega na caixa. */
  encaminharPara: string | null
  /** Inventado: a data do último e-mail recebido pela caixa. */
  ultimoRecebido: Date | null
}

export function caixasIniciais(): CaixaDeEmail[] {
  return [
    {
      id: 41, name: 'Contratos', email: 'contratos@escritorio-exemplo.com.br', type: 'screening', status: 'active', created_at: d(1, 11, 2),
      dominioId: 3, encaminharPara: 'contratos-escritorio-exemplo-com-br@box.enspace.io', ultimoRecebido: d(8, 9, 41),
    },
    {
      id: 42, name: 'Subsídios', email: 'subsidios@escritorio-exemplo.com.br', type: 'screening', status: 'active', created_at: d(1, 11, 9),
      dominioId: 3, encaminharPara: 'subsidios-escritorio-exemplo-com-br@box.enspace.io', ultimoRecebido: d(8, 13, 17),
    },
    {
      id: 44, name: 'Avisos processuais', email: 'prazos@avisos.escritorio-exemplo.com.br', type: 'screening', status: 'active', created_at: d(2, 16, 5),
      dominioId: 5, encaminharPara: 'prazos-avisos-escritorio-exemplo-com-br@box.enspace.io', ultimoRecebido: null,
    },
    {
      id: 38, name: 'Triagem de intimações', email: 'triagem.escritorio@box.enspace.io', type: 'screening', status: 'active', created_at: new Date(2026, 9, 15, 10, 30),
      dominioId: null, encaminharPara: null, ultimoRecebido: d(8, 7, 58),
    },
    {
      id: 45, name: 'Financeiro e cobrança de honorários do escritório', email: 'financeiro@escritorio-exemplo.com.br', type: 'screening', status: 'active', created_at: d(3, 9, 14),
      dominioId: 3, encaminharPara: 'financeiro-escritorio-exemplo-com-br@box.enspace.io', ultimoRecebido: null,
    },
  ]
}

/* ------------------------------------------------------------------ *
 * O nó E-mail do Spaceflow                                             *
 * ------------------------------------------------------------------ */

type NoEmailDoSdk = Extract<WorkflowNode, { type: 'email' }>['data']

/** Remetente do nó: `padrao` segue o remetente padrão do workspace; um número é o id da caixa. */
export type Remetente = 'padrao' | number

export type NoEmail = NoEmailDoSdk & {
  /** Inventado: o remetente do nó. Hoje o nó não tem, e o `provider` do SDK não é lido na execução. */
  sender: Remetente
  /** Inventado: a resposta vai para o endereço do item, como no e-mail manual do item e no modelo do fluxo antigo. */
  respostasNoItem: boolean
}

export function noInicial(): NoEmail {
  return {
    label: 'E-mail ao cessionário',
    provider: 'enspace',
    base_layout: 'enspace',
    subject: 'Processo {{item.numero_do_processo}}: contrato cedido',
    body: '<p>Prezados,</p><p>O contrato {{item.numero_do_contrato}}, cedido a esta empresa, é objeto do processo {{item.numero_do_processo}}. Solicitamos o termo de cessão e o histórico da dívida até {{item.data_limite}}.</p><p>Atenciosamente,<br>Escritório Exemplo</p>',
    to: ['{{item.email_do_cessionario}}'],
    cc: [],
    bcc: [],
    replyTo: '',
    sender: 42,
    respostasNoItem: true,
  }
}

/* ------------------------------------------------------------------ *
 * Estado compartilhado, em memória. Recarregar volta ao começo.        *
 * ------------------------------------------------------------------ */

export const dominios = ref<Dominio[]>(dominiosIniciais())
export const caixas = ref<CaixaDeEmail[]>(caixasIniciais())
/** Inventado: o remetente padrão do workspace. `null` é o remetente do ENSPACE, como hoje. */
export const remetentePadrao = ref<number | null>(41)
/** Inventado: quem escolheu o remetente padrão e quando. */
export const padraoDefinido = ref<{ por: string, em: Date } | null>({ por: 'Renata Moura', em: d(3, 10, 5) })
export const no = ref<NoEmail>(noInicial())

export function reiniciarDados() {
  dominios.value = dominiosIniciais()
  caixas.value = caixasIniciais()
  remetentePadrao.value = 41
  padraoDefinido.value = { por: 'Renata Moura', em: d(3, 10, 5) }
  no.value = noInicial()
}

export function dominioDa(caixa: CaixaDeEmail) {
  return caixa.dominioId === null ? null : dominios.value.find(x => x.id === caixa.dominioId) ?? null
}

/** Pode enviar: a caixa está num domínio do escritório que está verificado. A caixa do domínio do ENSPACE só recebe. */
export type SituacaoDeEnvio = 'envia' | 'pendente' | 'falhou' | 'soRecebe'

export function situacaoDe(caixa: CaixaDeEmail): SituacaoDeEnvio {
  const dom = dominioDa(caixa)
  if (!dom) return 'soRecebe'
  if (dom.estado === 'verificado') return 'envia'
  return dom.estado
}

/** Onde cada caixa é usada como remetente: o padrão do workspace e os nós de fluxo. Fictício. */
export const usosEmFluxos: Record<number, { fluxo: string, no: string }[]> = {
  41: [{ fluxo: 'Renovação de contrato', no: 'Enviar minuta' }],
  42: [{ fluxo: 'Elaboração de subsídio', no: 'E-mail ao cessionário' }],
  44: [{ fluxo: 'Intimações do dia', no: 'Avisar o advogado responsável' }],
}

export const AGORA = new Date(2026, 11, 8, 14, 20)

/**
 * Simula a conferência do DNS: com `passa`, todo registro fica verificado; com `falha`, o 1º registro de envio que não
 * estava verificado (ou o s2._domainkey) fica com falha. O resultado vem do andaime do protótipo.
 */
export function verificarDominio(id: number, resultado: 'passa' | 'falha') {
  const dom = dominios.value.find(x => x.id === id)
  if (!dom) return null
  dom.conferidoEm = new Date()
  if (resultado === 'passa') {
    dom.registros.forEach((r) => { r.estado = 'verificado' })
    dom.estado = 'verificado'
    dom.motivo = undefined
    return dom
  }
  const alvo = dom.registros.find(r => r.grupo === 'envio' && r.estado !== 'verificado') ?? dom.registros[2]!
  dom.registros.forEach((r) => { if (r.estado === 'pendente') r.estado = r === alvo ? 'falhou' : 'verificado' })
  alvo.estado = 'falhou'
  dom.estado = 'falhou'
  dom.motivo = { registro: alvo.nome }
  return dom
}

/** Os registros em texto, para colar numa mensagem a quem administra o DNS. */
export function registrosComoTexto(dom: Dominio) {
  return [dom.dominio, ...dom.registros.map(r => [r.tipo, r.nome, r.valor].join(' '))].join(String.fromCharCode(10))
}

/** A próxima conferência automática: 24 horas depois da última. */
export const proximaConferencia = (dom: Dominio) => new Date(dom.conferidoEm.getTime() + 24 * 60 * 60 * 1000)

/** Quantas etapas da configuração do domínio estão concluídas, de 4. */
export function etapasDo(dom: Dominio) {
  const comCaixa = caixas.value.some(c => c.dominioId === dom.id)
  const feitas = 1 + (dom.estado === 'verificado' ? 2 : 0) + (dom.estado === 'verificado' && comCaixa ? 1 : 0)
  return { feitas, total: 4 }
}
