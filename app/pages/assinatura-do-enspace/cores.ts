/** A cor de cada status, a mesma na lista, no detalhe, no item e na página pública. */
import type { Nivel, StatusDoEnvelope, StatusDoParticipante } from './mocks'

type Cor = 'primary' | 'info' | 'success' | 'warning' | 'error' | 'neutral'

export const corDoStatus: Record<StatusDoEnvelope, Cor> = { draft: 'neutral', pending: 'info', completed: 'success', rejected: 'error', canceled: 'neutral', expired: 'warning' }
export const corDoParticipante: Record<StatusDoParticipante, Cor> = { queued: 'neutral', sent: 'info', opened: 'info', signed: 'success', rejected: 'error' }
export const corDoNivel: Record<Nivel, Cor> = { simples: 'warning', avancada: 'success', qualificada: 'info' }
export const iconeDoNivel: Record<Nivel, string> = { simples: 'i-lucide-shield', avancada: 'i-lucide-shield-check', qualificada: 'i-lucide-badge-check' }
export const iconeDaVerificacao: Record<string, string> = {
  link: 'i-lucide-link', codigoEmail: 'i-lucide-mail-check', codigoSms: 'i-lucide-message-square', codigoWhatsapp: 'i-lucide-message-circle', selfieDocumento: 'i-lucide-scan-face',
}
