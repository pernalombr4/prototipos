/**
 * O dado do protótipo: membros, grupos de membros e Tarefas Rápidas de uma operação de embargos.
 *
 * Estrutura tirada do develop e do código (2026-12-07):
 *  - Membro: o `Member` do SDK (`status` active, inactive, pending ou blocked). O nome e as iniciais vêm do
 *    usuário ligado ao membro (`user`), que o SDK não traz no `Member`: estão marcados abaixo;
 *  - Grupo de membros: o `MemberGroup` do SDK (`name`, `description`, `users`, `members_count`, `status`),
 *    o mesmo da aba Grupos de Gestão de Membros. Hoje ele só serve a permissões;
 *  - Tarefa Rápida: o `Task` do SDK (`status`, `priority`, `due_date`, `assigned_to`, `node_execution`).
 * Valores inventados: pessoas, processos e datas são fictícios.
 */
import type { Member, MemberGroup, Task } from '@be-enlighten/enspace-sdk-schemas'

export const workspace = { name: 'Operação Jurídica Delta', reference: 'operacao-delta' }
export const EU = { nome: 'Helena Prado', iniciais: 'HP' }
export const ID_DO_FLUXO = '2088'
export const HOJE = new Date('2026-12-07T09:00:00')

export type Pessoa = Pick<Member, 'id' | 'user' | 'status' | 'type' | 'reference' | 'email'> & {
  /** Inventado pelo protótipo: vem do usuário ligado ao membro (`user`), não do `Member`. */
  nome: string
  /** Inventado pelo protótipo: as iniciais do avatar. */
  iniciais: string
}

const p = (id: number, nome: string, status: Member['status'] = 'active'): Pessoa => ({
  id,
  user: id,
  status,
  type: 'standard',
  reference: `MEM${id}`,
  email: `${nome.split(' ')[0]!.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()}@operacao-delta.exemplo`,
  nome,
  iniciais: nome.split(' ').map(x => x[0]).slice(0, 2).join(''),
})

export const membros: Pessoa[] = [
  p(501, 'Ana Beatriz Lacerda'),
  p(502, 'Bruno Tavares'),
  p(503, 'Carla Nogueira'),
  p(504, 'Diego Fontana'),
  p(505, 'Elisa Marangoni'),
  p(506, 'Fábio Cardoso'),
  p(507, 'Giovana Rezende'),
  p(508, 'Heitor Sampaio'),
  /* Caso de canto: membro inativo dentro do grupo. Não entra no sorteio. */
  p(509, 'Isabela Montenegro Albuquerque de Sá', 'inactive'),
  p(510, 'João Pedro Valadares'),
  p(511, 'Karina Duarte'),
  p(512, 'Lucas Brandão'),
  p(513, 'Marina Quintela'),
]

export type Grupo = Pick<MemberGroup, 'id' | 'name' | 'description' | 'users' | 'status' | 'icon' | 'members_count'>

export const GRUPOS_INICIAIS: Grupo[] = [
  { id: 31, name: 'Embargos Hispânicos', description: 'Analistas da fila de embargos em espanhol', users: [501, 502, 503, 504, 505, 506, 507, 508, 509], status: 'active', icon: 'i-lucide-users', members_count: 9 },
  { id: 32, name: 'Embargos Brasil', description: 'Analistas da fila de embargos nacionais', users: [510, 511, 512, 513], status: 'active', icon: 'i-lucide-users', members_count: 4 },
  { id: 33, name: 'Revisão sênior', description: null, users: [503, 506, 512], status: 'active', icon: 'i-lucide-users', members_count: 3 },
  /* Caso de canto: grupo sem membros. */
  { id: 34, name: 'Plantão de fim de semana', description: 'Escala de sábado e domingo', users: [], status: 'active', icon: 'i-lucide-users', members_count: 0 },
]

export type Tarefa = Pick<Task, 'id' | 'reference' | 'name' | 'description' | 'status' | 'priority' | 'due_date' | 'assigned_to' | 'created_at' | 'node_execution'>

const TITULOS = [
  'Classificar embargos de declaração',
  'Conferir prazo dos embargos',
  'Minutar resposta aos embargos',
  'Revisar minuta de embargos',
  'Anexar comprovante de protocolo',
  'Classificar embargos à execução',
]

function processo(n: number) {
  const seq = String(4100000 + n * 7919).slice(0, 7)
  return `${seq}-${String(10 + (n % 89)).padStart(2, '0')}.2026.8.19.${String(1 + (n % 40)).padStart(4, '0')}`
}

/** 40 tarefas: 28 pendentes sem responsável (a fila do dia), 6 pendentes com responsável e 6 em outros status. */
function montar(): Tarefa[] {
  const lista: Tarefa[] = []
  for (let i = 0; i < 40; i++) {
    const semDono = i < 28
    const status: Task['status'] = i < 34 ? 'pending' : i < 37 ? 'working' : i < 39 ? 'blocked' : 'completed'
    const prioridade: Task['priority'] = i % 9 === 0 ? 'urgent' : i % 5 === 0 ? 'high' : 'normal'
    const criado = new Date(HOJE.getTime() - (i * 23 + 15) * 60_000)
    const vence = new Date(criado.getTime() + (i % 4 === 0 ? -1 : 2) * 86_400_000)
    lista.push({
      id: 9000 + i,
      reference: `TSK${(9000 + i).toString(36).toUpperCase()}A7`,
      name: i === 3
        ? 'Classificar embargos de declaração com pedido de efeito modificativo e juntada de procuração'
        : `${TITULOS[i % TITULOS.length]} · ${processo(i)}`,
      description: i % 3 === 0 ? 'Conferir o acórdão e a data de intimação antes de classificar.' : null,
      status,
      priority: prioridade,
      due_date: vence,
      assigned_to: semDono ? null : membros[(i * 3) % 8]!.id,
      created_at: criado,
      node_execution: i % 2 === 0 ? 70000 + i : null,
    })
  }
  return lista
}

export const TAREFAS_INICIAIS = montar()

/**
 * O que o nó já distribuiu antes de a pessoa abrir o protótipo: um ciclo em andamento. 5 dos 8 membros ativos
 * de Embargos Hispânicos já receberam a tarefa deste ciclo; faltam 3.
 */
export const RODIZIO_INICIAL = {
  ciclo: 41,
  contagem: { 501: 41, 502: 41, 503: 41, 504: 40, 505: 41, 506: 40, 507: 41, 508: 40 } as Record<number, number>,
  faltam: [504, 506, 508],
  ultimo: 507 as number | null,
  vez: {} as Record<number, number>,
  seq: 0,
}
