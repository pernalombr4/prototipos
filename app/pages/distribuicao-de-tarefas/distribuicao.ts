/**
 * A regra de distribuição, a mesma para o botão e para o nó.
 *
 * No produto, a conta mora no servidor: o nó que cria a tarefa e a ação em massa chamam o mesmo serviço, que
 * guarda o rodízio de cada nó e aguenta execuções ao mesmo tempo. Aqui ela roda no navegador, sobre o mock.
 *
 * 2 jeitos de equilibrar (a decisão em aberto que o protótipo mostra):
 *  - 'rodizio' (padrão): sorteia a ordem dos membros e dá 1 tarefa para cada um; quando todos receberam,
 *    sorteia de novo. A diferença entre os membros nunca passa de 1 tarefa, contada sobre o que esta
 *    distribuição entregou;
 *  - 'carga': dá a tarefa para quem tem menos tarefas pendentes agora; o empate se resolve por sorteio.
 *    Equilibra o trabalho em aberto, e deixa de ser sorteio puro.
 *
 * Só entra no sorteio o membro ativo do grupo (`status: 'active'`).
 */
import type { Grupo, Pessoa } from './mocks'

export type Equilibrio = 'rodizio' | 'carga'

/** Gerador com semente: "Sortear de novo" troca a semente e a prévia muda. */
export function gerador(semente: number) {
  let a = semente >>> 0
  return () => {
    a = (a + 0x6D2B79F5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function embaralhar<T>(lista: T[], aleatorio: () => number): T[] {
  const r = [...lista]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1))
    ;[r[i], r[j]] = [r[j]!, r[i]!]
  }
  return r
}

export function ativosDoGrupo(grupo: Grupo | undefined, membros: Pessoa[]) {
  if (!grupo) return []
  return grupo.users.map(u => membros.find(m => m.user === u)).filter((m): m is Pessoa => !!m && m.status === 'active')
}

export function inativosDoGrupo(grupo: Grupo | undefined, membros: Pessoa[]) {
  if (!grupo) return []
  return grupo.users.map(u => membros.find(m => m.user === u)).filter((m): m is Pessoa => !!m && m.status !== 'active')
}

/**
 * O plano do botão: para cada tarefa, quem recebe.
 * `carga` traz as tarefas pendentes que cada membro já tem (só conta no modo 'carga').
 */
export function planejar(tarefas: number[], membros: Pessoa[], equilibrio: Equilibrio, carga: Record<number, number>, semente: number) {
  const aleatorio = gerador(semente)
  const plano = new Map<number, number>()
  if (!membros.length) return plano
  const ordem = embaralhar(membros, aleatorio)

  if (equilibrio === 'rodizio') {
    tarefas.forEach((t, i) => plano.set(t, ordem[i % ordem.length]!.id))
    return plano
  }

  const total = new Map(ordem.map(m => [m.id, carga[m.id] ?? 0]))
  for (const t of tarefas) {
    let escolhido = ordem[0]!
    for (const m of ordem) {
      if (total.get(m.id)! < total.get(escolhido.id)!) escolhido = m
    }
    plano.set(t, escolhido.id)
    total.set(escolhido.id, total.get(escolhido.id)! + 1)
  }
  return plano
}

/** Quantas tarefas cada membro recebe num plano, na ordem dos membros. */
export function resumo(plano: Map<number, number>, membros: Pessoa[]) {
  const conta = new Map<number, number>()
  for (const m of plano.values()) conta.set(m, (conta.get(m) ?? 0) + 1)
  return membros.map(m => ({ membro: m, recebe: conta.get(m.id) ?? 0 }))
}

/** O rodízio de um nó: em que ciclo está, quantas cada membro já recebeu e quem falta receber neste ciclo. */
export interface Rodizio {
  ciclo: number
  contagem: Record<number, number>
  faltam: number[]
}

/**
 * A próxima tarefa do nó. Membro que saiu do grupo ou ficou inativo sai de `faltam`; membro que entrou no grupo
 * entra no próximo ciclo, para a diferença continuar em 1.
 */
export function proximo(r: Rodizio, membros: Pessoa[], equilibrio: Equilibrio, carga: Record<number, number>, aleatorio: () => number): { rodizio: Rodizio, membro: Pessoa | null } {
  if (!membros.length) return { rodizio: r, membro: null }
  const ids = new Set(membros.map(m => m.id))

  if (equilibrio === 'carga') {
    const menor = Math.min(...membros.map(m => carga[m.id] ?? 0))
    const empatados = membros.filter(m => (carga[m.id] ?? 0) === menor)
    const membro = empatados[Math.floor(aleatorio() * empatados.length)]!
    return { rodizio: { ...r, contagem: { ...r.contagem, [membro.id]: (r.contagem[membro.id] ?? 0) + 1 } }, membro }
  }

  let ciclo = r.ciclo
  let faltam = r.faltam.filter(id => ids.has(id))
  if (!faltam.length) {
    ciclo += 1
    faltam = embaralhar(membros.map(m => m.id), aleatorio)
  }
  const i = Math.floor(aleatorio() * faltam.length)
  const id = faltam[i]!
  faltam = faltam.filter((_, k) => k !== i)
  return {
    rodizio: { ciclo, faltam, contagem: { ...r.contagem, [id]: (r.contagem[id] ?? 0) + 1 } },
    membro: membros.find(m => m.id === id)!,
  }
}
