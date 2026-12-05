/**
 * Estado do protótipo, em memória (o reload volta ao começo).
 *
 * As funções daqui são a "leitura da regra" que a proposta pede: a mesma conta
 * serve à gaveta do campo, ao resumo nas opções, ao cabeçalho da coluna, à
 * janela do quadro e à tela do item. No produto, essa conta mora no servidor
 * (o ponto único de gravação do item) e a tela só mostra o que ele devolve.
 */
import { CAMPOS_INICIAIS, type CampoMock, DEMANDAS_INICIAIS, type Demanda, type RegraDeTarefas, type StatusProgramada, type StatusRapida, TAREFAS_INICIAIS, type TarefaMock } from './mocks'

export type Tela = 'campos' | 'quadro' | 'item'
export type Aba = '0' | '1' | '2' | '3' | '4' | '5'
export type AbaDoItem = 'visaoGeral' | 'comentarios' | 'logs' | 'tarefas' | 'anexos' | 'emails' | 'mailbox' | 'notas' | 'campos'
export type VisaoDeTarefas = 'rapidas' | 'programadas'

/** A mudança que a janela segurou, para a pessoa terminar depois de concluir as tarefas. */
export interface MudancaPendente {
  item: number
  campo: string
  destino: string
}

export function useTarefasPorOpcao() {
  const tela = useState<Tela>('tco-tela', () => 'campos')
  const campos = useState<CampoMock[]>('tco-campos', () => structuredClone(CAMPOS_INICIAIS))
  const demandas = useState<Demanda[]>('tco-demandas', () => structuredClone(DEMANDAS_INICIAIS))
  const tarefas = useState<TarefaMock[]>('tco-tarefas', () => structuredClone(TAREFAS_INICIAIS))
  /** refId do campo aberto na gaveta; null = gaveta fechada. */
  const gaveta = useState<string | null>('tco-gaveta', () => 'status')
  const aba = useState<Aba>('tco-aba', () => '3')
  const itemAberto = useState<number>('tco-item', () => 4109)
  const abaDoItem = useState<AbaDoItem>('tco-aba-item', () => 'tarefas')
  const visao = useState<VisaoDeTarefas>('tco-visao', () => 'rapidas')
  const pendente = useState<MudancaPendente | null>('tco-pendente', () => null)

  function campo(ref: string | null | undefined) {
    return campos.value.find(c => c.refId === ref)
  }

  function demanda(id: number) {
    return demandas.value.find(d => d.id === id)
  }

  function rotuloDaOpcao(campoRef: string, valor: string) {
    return campo(campoRef)?.options?.find(o => o.value === valor)?.label
  }

  function regra(campoRef: string): RegraDeTarefas | undefined {
    const r = campo(campoRef)?.tarefas
    return r && r.valores.length ? r : undefined
  }

  /** A opção `valor` de `campoRef` exige as tarefas do item concluídas? */
  function exige(campoRef: string, valor: string) {
    return !!regra(campoRef)?.valores.includes(valor)
  }

  /** Tarefas do item, como a aba Tarefas lista: sem arquivadas. */
  function tarefasDoItem(id: number) {
    return tarefas.value.filter(t => t.item === id && !(t.familia === 'rapida' && t.archived))
  }

  function liberada(t: TarefaMock, r: RegraDeTarefas) {
    if (!r.familias.includes(t.familia)) return true
    return t.familia === 'rapida'
      ? r.liberam.rapida.includes(t.status)
      : r.liberam.programada.includes(t.work_status)
  }

  /** As tarefas que seguram o item para ir de `campoRef` para `valor`. Vazio = pode gravar. */
  function abertasPara(id: number, campoRef: string, valor: string) {
    const r = regra(campoRef)
    if (!r || !r.valores.includes(valor)) return []
    return tarefasDoItem(id).filter(t => !liberada(t, r))
  }

  function salvarCampo(ref: string, mudanca: Partial<CampoMock>) {
    campos.value = campos.value.map(c => c.refId === ref ? { ...c, ...structuredClone(mudanca) } : c)
  }

  function gravarItem(id: number, mudanca: Partial<Demanda>) {
    demandas.value = demandas.value.map(d => d.id === id ? { ...d, ...mudanca, updated_at: new Date().toISOString() } : d)
  }

  function mudarRapida(id: number, status: StatusRapida) {
    tarefas.value = tarefas.value.map(t => t.id === id && t.familia === 'rapida' ? { ...t, status } : t)
  }

  function mudarProgramada(id: number, status: StatusProgramada) {
    tarefas.value = tarefas.value.map(t => t.id === id && t.familia === 'programada' ? { ...t, work_status: status } : t)
  }

  function abrirItem(id: number, a: AbaDoItem = 'tarefas') {
    itemAberto.value = id
    abaDoItem.value = a
    tela.value = 'item'
  }

  function restaurar() {
    campos.value = structuredClone(CAMPOS_INICIAIS)
    demandas.value = structuredClone(DEMANDAS_INICIAIS)
    tarefas.value = structuredClone(TAREFAS_INICIAIS)
    pendente.value = null
  }

  return {
    tela, campos, demandas, tarefas, gaveta, aba, itemAberto, abaDoItem, visao, pendente,
    campo, demanda, rotuloDaOpcao, regra, exige, tarefasDoItem, abertasPara,
    salvarCampo, gravarItem, mudarRapida, mudarProgramada, abrirItem, restaurar,
  }
}
