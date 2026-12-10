/**
 * O estado em memória do protótipo. Recarregar a página volta ao começo.
 */
import type { Envelope, Evento, Participante, ProvedorId, TipoDeDocumento, Verificacao } from './mocks'
import { ENVELOPE, HOJE, envelopesIniciais } from './mocks'

const copia = <T>(x: T): T => JSON.parse(JSON.stringify(x))

export const estado = reactive({
  envelopes: copia(envelopesIniciais) as Envelope[],
  /** A página do provedor ENSPACE em Apps: o padrão de cada envelope novo. */
  provedor: {
    verificacaoPadrao: ['codigoEmail'] as Verificacao[],
    prazoDias: 7,
    lembretes: true,
    intervaloLembrete: 2,
    pausarNaRecusa: true,
    pedirCpf: true,
  },
  /** A assinatura do formulário "Contrato de prestação": recurso do formulário, não campo. */
  campo: {
    ativa: true,
    provedor: 'enspace' as ProvedorId,
    credencial: '',
    documento: 'modelo' as 'modelo' | 'respostas',
    modelo: 'Contrato de prestação (modelo 2026)',
    quem: 'quemPreenche' as 'quemPreenche' | 'emailDoCampo' | 'membro',
    verificacao: ['codigoEmail'] as Verificacao[],
    tipo: 'contrato' as TipoDeDocumento,
    contraAssinatura: true,
  },
  /** Andaime: o item 3187 teve o valor mensal editado depois da assinatura. */
  itemEditado: true,
})

export function reiniciarEstado() {
  estado.envelopes = copia(envelopesIniciais)
  estado.itemEditado = true
}

export const envelopePorId = (id: number) => estado.envelopes.find(e => e.id === id)
export const assinados = (e: Envelope) => e.participantes.filter(p => p.status === 'signed').length
export const signatarios = (e: Envelope) => e.participantes.filter(p => p.papel !== 'viewer')

let proximoId = 430
const hexa = () => Array.from({ length: 64 }, () => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join('')

export function criarEnvelope(d: { titulo: string, provedor: ProvedorId, tipo: TipoDeDocumento, arquivo: string, prazoDias: number, participantes: Omit<Participante, 'id' | 'status'>[] }) {
  const id = proximoId++
  const agora = new Date(HOJE).toISOString()
  const ordem1 = Math.min(...d.participantes.map(p => p.ordem))
  const participantes: Participante[] = d.participantes.map((p, i) => ({ ...p, id: i + 1, status: p.ordem === ordem1 ? 'sent' : 'queued' }))
  const e: Envelope = {
    id,
    reference: `ENV-${id}`,
    title: d.titulo,
    provider: d.provedor,
    status: 'pending',
    origem: { tipo: 'standalone' },
    tipoDeDocumento: d.tipo,
    created_at: agora,
    expires_at: new Date(new Date(HOJE).getTime() + d.prazoDias * 86400000).toISOString(),
    documento: { nome: d.arquivo, paginas: 2, sha256: hexa() },
    participantes,
    eventos: [
      { tipo: 'created', em: agora, ip: '200.155.18.40', navegador: 'Chrome 131 · Windows' },
      ...participantes.filter(p => p.status === 'sent').map(p => ({ tipo: 'sent' as const, em: agora, participante: p.id })),
    ],
  }
  estado.envelopes.unshift(e)
  return id
}

/** O que a página pública grava quando a pessoa assina. A hora e o IP são do servidor. */
export function registrarAssinatura(id: number, participante: number, d: { verificacao: Verificacao[], ip: string, navegador: string }) {
  const e = envelopePorId(id)
  if (!e) return
  const p = e.participantes.find(x => x.id === participante)!
  const t0 = Date.now()
  const em = (s: number) => new Date(t0 - s * 1000).toISOString()
  const novos: Evento[] = [
    ...(p.status === 'sent' ? [{ tipo: 'opened' as const, em: em(90), participante, ip: d.ip, navegador: d.navegador }] : []),
    ...d.verificacao.filter(v => v !== 'link').map(v => ({ tipo: 'verified' as const, em: em(60), participante, ip: d.ip, verificacao: v })),
    { tipo: 'consented', em: em(5), participante, ip: d.ip },
    { tipo: 'signed', em: em(0), participante, ip: d.ip, navegador: d.navegador },
  ]
  e.eventos.push(...novos)
  p.status = 'signed'
  p.em = em(0)
  const pendentes = e.participantes.filter(x => x.papel !== 'viewer' && x.status !== 'signed')
  if (!pendentes.length) {
    e.status = 'completed'
    e.completed_at = em(0)
    e.assinado = { nome: e.documento.nome.replace('.pdf', '-assinado.pdf'), paginas: e.documento.paginas + 1, sha256: hexa(), codigo: 'R3TX-90KD-57MA' }
    e.eventos.push({ tipo: 'completed', em: em(0) }, { tipo: 'sealed', em: em(0) })
    return
  }
  const proxima = Math.min(...pendentes.map(x => x.ordem))
  for (const x of pendentes) {
    if (x.ordem === proxima && x.status === 'queued') {
      x.status = 'sent'
      e.eventos.push({ tipo: 'sent', em: em(0), participante: x.id })
    }
  }
}

export function registrarRecusa(id: number, participante: number, motivo: string) {
  const e = envelopePorId(id)
  if (!e) return
  const p = e.participantes.find(x => x.id === participante)!
  p.status = 'rejected'
  p.motivo = motivo
  p.em = new Date().toISOString()
  e.status = 'rejected'
  e.eventos.push({ tipo: 'rejected', em: p.em, participante, ip: '177.92.64.118', motivo })
}

export function cancelarEnvelope(id: number) {
  const e = envelopePorId(id)
  if (!e) return
  e.status = 'canceled'
  e.eventos.push({ tipo: 'canceled', em: new Date().toISOString() })
}

/** O envelope que a porta do formulário externo cria ao clicar em Continuar. */
export function envelopeDoFormulario(nome: string, email: string) {
  return criarEnvelope({
    titulo: `Proposta de adesão · ${nome}`,
    provedor: 'enspace',
    tipo: 'contrato',
    arquivo: `proposta-adesao-${nome.toLowerCase().normalize('NFD').replace(/[^a-z ]/g, '').trim().replace(/ +/g, '-')}.pdf`,
    prazoDias: 7,
    participantes: [
      { nome, email, papel: 'signer', ordem: 1, verificacao: ['codigoEmail'] },
      { nome: 'Ana Ribeiro', email: 'ana.ribeiro@vertice.example', papel: 'approver', ordem: 2, verificacao: ['codigoEmail'], membro: 11 },
    ],
  })
}

export { ENVELOPE }
