/**
 * Estado em memória do protótipo: carteiras, assinaturas, uso e transações. Recarregar a página volta
 * ao começo. As ações imitam o que o back faz hoje (en-plans) ou o que a proposta pede (modo da carteira).
 */
import type { Assinatura, Carteira, CodigoDoPlano, ModoDeUso, Transacao } from './mocks'
import { assinaturas, carteiras, cotasDoPlano, planos, produtos, transacoes, usoNoPeriodo, workspaces } from './mocks'

const copia = <T>(v: T): T => JSON.parse(JSON.stringify(v))

export type ComoAcaba = 'excedente' | 'bloqueia'

export interface LinhaDeCota {
  produto: string
  nome: string
  unidade: string
  recorrente: boolean
  incluido: number
  usado: number
  restante: number
  excedente: number
  comoAcaba: ComoAcaba
  precoExcedente: number | null
}

const DIA = 24 * 60 * 60 * 1000
const MAIS_30_DIAS = (iso: string) => new Date(new Date(iso).getTime() + 30 * DIA).toISOString()

export function useCreditos() {
  const cs = useState<Carteira[]>('cia-carteiras', () => copia(carteiras))
  const as = useState<Assinatura[]>('cia-assinaturas', () => copia(assinaturas))
  const uso = useState<Record<number, Record<string, number>>>('cia-uso', () => copia(usoNoPeriodo))
  const ts = useState<Transacao[]>('cia-transacoes', () => copia(transacoes))
  /** ANDAIME: o PLANS_MODE do ambiente. Desligado, as cotas não contam e nada renova. */
  const planosLigados = useState('cia-planos-ligados', () => true)

  const carteira = (id: number) => cs.value.find(c => c.id === id)
  const workspace = (id: number) => workspaces.find(w => w.id === id)
  const plano = (code: CodigoDoPlano | null) => planos.find(p => p.code === code)
  const assinaturaDoWorkspace = (wsId: number) =>
    as.value.find(a => a.workspace === wsId && ['active', 'past_due'].includes(a.status))
  const transacoesDa = (carteiraId: number) => ts.value.filter(t => t.carteira === carteiraId).sort((a, b) => b.data.localeCompare(a.data))

  function cotas(wsId: number): LinhaDeCota[] {
    const a = assinaturaDoWorkspace(wsId)
    if (!a) return []
    const usado = uso.value[wsId] ?? {}
    return cotasDoPlano[a.plano].map((q) => {
      const p = produtos.find(x => x.code === q.produto)!
      const u = usado[q.produto] ?? 0
      return {
        produto: q.produto,
        nome: p.name,
        unidade: p.unit,
        recorrente: p.recurring,
        incluido: q.incluido,
        usado: u,
        restante: Math.max(q.incluido - u, 0),
        excedente: Math.max(u - q.incluido, 0),
        comoAcaba: q.permiteExcedente ? 'excedente' : 'bloqueia',
        precoExcedente: q.precoExcedente,
      }
    })
  }

  function mudarModo(id: number, modo: ModoDeUso) {
    const c = carteira(id)
    if (!c) return
    c.modo = modo
    c.ilimitadoDesde = modo === 'ilimitado' ? new Date().toISOString() : undefined
    c.updated_at = new Date().toISOString()
  }

  /** Upgrade vale na hora (a cota nova entra no período atual); downgrade fica agendado para a renovação. */
  function trocarPlano(wsId: number, destino: CodigoDoPlano) {
    const a = assinaturaDoWorkspace(wsId)
    if (!a) return
    const atual = plano(a.plano)!.sort
    const novo = plano(destino)!.sort
    if (novo > atual) {
      a.plano = destino
      a.planoPendente = null
    }
    else if (novo < atual) {
      a.planoPendente = destino
    }
  }

  function cancelarTroca(wsId: number) {
    const a = assinaturaDoWorkspace(wsId)
    if (a) a.planoPendente = null
  }

  function assinar(wsId: number, destino: CodigoDoPlano) {
    const agora = new Date().toISOString()
    const id = Math.max(...as.value.map(a => a.id)) + 1
    as.value.unshift({
      id,
      reference: Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12),
      status: 'active',
      workspace: wsId,
      plano: destino,
      planoPendente: null,
      started_at: agora,
      current_period_start: agora,
      current_period_end: MAIS_30_DIAS(agora),
      created_at: agora,
      stripe: false,
    })
    uso.value[wsId] = {}
  }

  /** O que o cron diário faz nas assinaturas sem Stripe com período vencido: aplica o plano pendente, avança 30 dias e zera o uso. */
  function vencidasSemStripe() {
    const agora = new Date().toISOString()
    return as.value.filter(a => !a.stripe && ['active', 'past_due'].includes(a.status) && a.current_period_end < agora)
  }
  function proximoPeriodo(a: Assinatura) {
    const agora = new Date().toISOString()
    let inicio = a.current_period_end
    let fim = MAIS_30_DIAS(inicio)
    while (fim <= agora) {
      inicio = fim
      fim = MAIS_30_DIAS(inicio)
    }
    return { inicio, fim }
  }
  function renovarVencidas() {
    const lista = vencidasSemStripe()
    for (const a of lista) {
      const { inicio, fim } = proximoPeriodo(a)
      a.current_period_start = inicio
      a.current_period_end = fim
      if (a.planoPendente) {
        a.plano = a.planoPendente
        a.planoPendente = null
      }
      a.status = 'active'
      uso.value[a.workspace] = Object.fromEntries(Object.entries(uso.value[a.workspace] ?? {}).filter(([k]) => produtos.find(p => p.code === k)?.recurring))
    }
    return lista.length
  }

  function reiniciar() {
    cs.value = copia(carteiras)
    as.value = copia(assinaturas)
    uso.value = copia(usoNoPeriodo)
    ts.value = copia(transacoes)
    planosLigados.value = true
  }

  return {
    carteiras: cs, assinaturas: as, planosLigados,
    carteira, workspace, plano, assinaturaDoWorkspace, transacoesDa, cotas,
    mudarModo, trocarPlano, cancelarTroca, assinar, vencidasSemStripe, proximoPeriodo, renovarVencidas, reiniciar,
  }
}
