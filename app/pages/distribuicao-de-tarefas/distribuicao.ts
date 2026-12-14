/**
 * A regra de distribuição, a mesma para o botão e para o nó.
 *
 * No produto, a conta mora no servidor: o nó que cria a tarefa e a ação em massa chamam o mesmo serviço, que
 * guarda o rodízio de cada nó e aguenta execuções ao mesmo tempo. Aqui ela roda no navegador, sobre o mock.
 *
 * 2 jeitos de equilibrar (a decisão em aberto que o protótipo mostra):
 *  - 'rodizio' (padrão): sorteia a ordem dos membros e dá 1 tarefa para cada um; quando todos receberam,
 *    sorteia de novo. A diferença entre os membros nunca passa de 1 tarefa por ciclo, e o ciclo novo não começa
 *    por quem recebeu a última tarefa do anterior;
 *  - 'carga': dá a tarefa para quem tem menos tarefas pendentes agora; o empate vai para quem recebeu há mais
 *    tempo, e só o empate que sobra se resolve por sorteio.
 * Nos 2, com 2 ou mais membros ativos, quem recebeu a última tarefa não recebe a próxima (regras do tech lead
 * de 2026-12-14, rodada 7).
 *
 * Só entra no sorteio o membro ativo do grupo (`status: 'active'`) com acesso à categoria do item.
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

/** O rodízio de um nó: o ciclo, quantas cada membro já recebeu, quem falta neste ciclo, quem recebeu a última e quando cada um recebeu. */
export interface Rodizio {
  ciclo: number
  contagem: Record<number, number>
  faltam: number[]
  ultimo: number | null
  vez: Record<number, number>
  seq: number
}

export const RODIZIO_VAZIO: Rodizio = { ciclo: 1, contagem: {}, faltam: [], ultimo: null, vez: {}, seq: 0 }

/**
 * A próxima tarefa. Membro que saiu do grupo ou ficou inativo sai de `faltam`; membro que entrou no grupo
 * entra no próximo ciclo, para a diferença continuar em 1.
 */
export function proximo(r: Rodizio, membros: Pessoa[], equilibrio: Equilibrio, carga: Record<number, number>, aleatorio: () => number): { rodizio: Rodizio, membro: Pessoa | null } {
  if (!membros.length) return { rodizio: r, membro: null }
  const ids = membros.map(m => m.id)
  let { ciclo, faltam } = r
  let id: number

  if (equilibrio === 'carga') {
    const candidatos = ids.length > 1 ? ids.filter(x => x !== r.ultimo) : ids
    const menor = Math.min(...candidatos.map(x => carga[x] ?? 0))
    const menosCarga = candidatos.filter(x => (carga[x] ?? 0) === menor)
    const maisAntiga = Math.min(...menosCarga.map(x => r.vez[x] ?? 0))
    const empatados = menosCarga.filter(x => (r.vez[x] ?? 0) === maisAntiga)
    id = empatados[Math.floor(aleatorio() * empatados.length)]!
  }
  else {
    faltam = faltam.filter(x => ids.includes(x))
    if (!faltam.length) {
      ciclo += 1
      faltam = embaralhar(ids, aleatorio)
      if (faltam.length > 1 && faltam[0] === r.ultimo) [faltam[0], faltam[1]] = [faltam[1]!, faltam[0]!]
    }
    id = faltam[0]!
    faltam = faltam.slice(1)
  }

  return {
    rodizio: {
      ciclo,
      faltam,
      ultimo: id,
      seq: r.seq + 1,
      vez: { ...r.vez, [id]: r.seq + 1 },
      contagem: { ...r.contagem, [id]: (r.contagem[id] ?? 0) + 1 },
    },
    membro: membros.find(m => m.id === id)!,
  }
}

/**
 * O plano do botão: para cada tarefa, quem recebe, pela mesma regra do nó.
 * `carga` traz as tarefas pendentes que cada membro já tem (só conta no modo 'carga').
 */
export function planejar(tarefas: number[], membros: Pessoa[], equilibrio: Equilibrio, carga: Record<number, number>, semente: number) {
  const aleatorio = gerador(semente)
  const plano = new Map<number, number>()
  if (!membros.length) return plano
  const total = { ...carga }
  let r = RODIZIO_VAZIO
  for (const t of tarefas) {
    const res = proximo(r, membros, equilibrio, total, aleatorio)
    r = res.rodizio
    plano.set(t, res.membro!.id)
    total[res.membro!.id] = (total[res.membro!.id] ?? 0) + 1
  }
  return plano
}

/** Quantas tarefas cada membro recebe num plano, na ordem dos membros. */
export function resumo(plano: Map<number, number>, membros: Pessoa[]) {
  const conta = new Map<number, number>()
  for (const m of plano.values()) conta.set(m, (conta.get(m) ?? 0) + 1)
  return membros.map(m => ({ membro: m, recebe: conta.get(m.id) ?? 0 }))
}
