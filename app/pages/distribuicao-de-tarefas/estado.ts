/**
 * Estado do protótipo, em memória (o reload volta ao começo).
 */
import { type Equilibrio, type Rodizio, ativosDoGrupo, proximo } from './distribuicao'
import { GRUPOS_INICIAIS, HOJE, RODIZIO_INICIAL, TAREFAS_INICIAIS, type Tarefa, membros } from './mocks'

export type Tela = 'tarefas' | 'spaceflow'
export type EstadoDaLista = 'normal' | 'carregando' | 'erro' | 'vazio'

/** A configuração de responsável do nó, como ela fica gravada. */
export interface AtribuicaoDoNo {
  /** 'pessoa' é o `assign_to` de hoje; 'grupo' é a proposta. */
  modo: 'pessoa' | 'grupo'
  pessoa: number | null
  grupo: number | null
  equilibrio: Equilibrio
  alternativo: number | null
}

const copiar = <T>(x: T): T => JSON.parse(JSON.stringify(x), (k, v) => (k === 'due_date' || k === 'created_at') && v ? new Date(v) : v)

export function useDistribuicao() {
  const tela = useState<Tela>('dist-tela', () => 'tarefas')
  const tarefas = useState<Tarefa[]>('dist-tarefas', () => copiar(TAREFAS_INICIAIS))
  const grupos = useState('dist-grupos', () => copiar(GRUPOS_INICIAIS))
  const estadoDaLista = useState<EstadoDaLista>('dist-estado', () => 'normal')
  const distribuirAberto = useState('dist-modal', () => false)
  const noAberto = useState('dist-no', () => false)
  const rodizio = useState<Rodizio>('dist-rodizio', () => copiar(RODIZIO_INICIAL))
  const atribuicao = useState<AtribuicaoDoNo>('dist-atribuicao', () => ({ modo: 'grupo', pessoa: null, grupo: 31, equilibrio: 'rodizio', alternativo: 510 }))
  /** O que o último clique em Distribuir mudou, para o Desfazer do aviso. */
  const desfazer = useState<{ id: number, antes: number | null }[] | null>('dist-desfazer', () => null)

  /** Tarefas pendentes que cada membro tem agora: a carga do modo 'carga'. */
  const carga = computed(() => {
    const c: Record<number, number> = {}
    for (const t of tarefas.value) {
      if (t.status === 'pending' && t.assigned_to) c[t.assigned_to] = (c[t.assigned_to] ?? 0) + 1
    }
    return c
  })

  /** As últimas tarefas que o nó criou, para o painel "Distribuição deste nó". */
  const ultimas = useState<{ tarefa: string, membro: number | null, alternativo: boolean }[]>('dist-ultimas', () => [])

  /**
   * ANDAIME: simula n execuções do fluxo. Cada uma cria 1 tarefa pelo nó, com o responsável que a regra
   * escolhe. Não é proposta: no produto, quem cria é a execução de verdade.
   */
  function simular(n: number) {
    const a = atribuicao.value
    const cargaLocal = { ...carga.value }
    let r = rodizio.value
    const novas: Tarefa[] = []
    const grupo = grupos.value.find(g => g.id === a.grupo)
    const ativos = ativosDoGrupo(grupo, membros)
    for (let i = 0; i < n; i++) {
      let quem: number | null = null
      let alternativo = false
      if (a.modo === 'pessoa') {
        quem = a.pessoa
      }
      else if (!ativos.length) {
        quem = a.alternativo
        alternativo = true
      }
      else {
        const res = proximo(r, ativos, a.equilibrio, cargaLocal, Math.random)
        r = res.rodizio
        quem = res.membro!.id
      }
      if (quem) cargaLocal[quem] = (cargaLocal[quem] ?? 0) + 1
      const id = 20000 + tarefas.value.length + novas.length
      const nome = `Classificar embargos de declaração · ${String(4800000 + id * 37).slice(0, 7)}-${String(id % 90 + 10)}.2026.8.19.0001`
      novas.push({
        id,
        reference: `TSK${id.toString(36).toUpperCase()}B2`,
        name: nome,
        description: null,
        status: 'pending',
        priority: 'normal',
        due_date: new Date(HOJE.getTime() + 2 * 86_400_000),
        assigned_to: quem,
        created_at: new Date(),
        node_execution: 90000 + id,
      })
      ultimas.value = [{ tarefa: nome, membro: quem, alternativo }, ...ultimas.value].slice(0, 6)
    }
    rodizio.value = r
    tarefas.value = [...novas.reverse(), ...tarefas.value]
  }

  function restaurar() {
    ultimas.value = []
    tela.value = 'tarefas'
    tarefas.value = copiar(TAREFAS_INICIAIS)
    grupos.value = copiar(GRUPOS_INICIAIS)
    estadoDaLista.value = 'normal'
    distribuirAberto.value = false
    noAberto.value = false
    rodizio.value = copiar(RODIZIO_INICIAL)
    atribuicao.value = { modo: 'grupo', pessoa: null, grupo: 31, equilibrio: 'rodizio', alternativo: 510 }
    desfazer.value = null
  }

  return { tela, tarefas, grupos, estadoDaLista, distribuirAberto, noAberto, rodizio, atribuicao, desfazer, carga, ultimas, simular, restaurar }
}
