/**
 * Fase 4 (rodada 12): o tempo no item. O que a tela prova e o back precisa
 * garantir (requisitos em `requisitos/8-tempo-no-item/`):
 * - RN990: o item do lançamento é o item da tarefa quando o lançamento é
 *   gravado; sem tarefa, ou tarefa sem item, fica sem item;
 * - RN991: o lançamento aberto acompanha a troca de item da tarefa; o enviado
 *   ou aprovado fica no item em que estava. Aqui, o lançamento sem `item`
 *   acompanha a tarefa, e a troca grava o item nos travados;
 * - RN992: o "Tempo registrado" do item soma os lançamentos dele, de todos, sem
 *   data e sem o timer que está rodando;
 * - os filtros da página Timesheet (categoria, campos da categoria e item)
 *   valem para a grade, a lista, os totais e a equipe (RF946 a RF952).
 *
 * O estado dos filtros e do item aberto fica no módulo, para o "Ver no
 * timesheet" da pasta Tarefas e o nome do item na grade trocarem de tela.
 */
import type { Lancamento } from './mocks'
import { categorias, itensDoWorkspace } from './mocks'
import { useTimesheet } from './estado'

/** O valor do filtro de categoria que quer dizer "sem item". */
export const SEM_ITEM = 'sem-item'

/* ---------- estado do módulo ---------- */
const filtroCategorias = ref<string[]>([])
/** Valores escolhidos por campo da categoria (só vale com 1 categoria no filtro). */
const filtroCampos = ref<Record<string, string[]>>({})
const filtroItem = ref<number | null>(null)
const agruparGrade = ref<'tarefa' | 'item'>('tarefa')
const agruparLista = ref<'dia' | 'item'>('dia')
/** A categoria da tela Categorias › <nome> e o item aberto na gaveta. */
const categoriaAberta = ref('contratos')
const itemAberto = ref<number | null>(null)
const pastaDoItem = ref('visao-geral')

export const itemPorId = (id: number | null | undefined) => (id ? itensDoWorkspace.find(x => x.id === id) ?? null : null)
export const categoriaPorId = (id: string | null | undefined) => categorias.find(c => c.id === id) ?? null

export function useItens() {
  const ts = useTimesheet()
  const { t } = ts

  /* ---------- leitura ---------- */
  /** O item ligado à tarefa, só se for um item do catálogo. */
  const itemDaTarefa = (id: number | null | undefined) => {
    const x = id ? ts.tarefaPorId(id) : null
    return x && itemPorId(x.item) ? x.item! : null
  }
  /** O item do lançamento (RN990 e RN991). */
  const itemDo = (l: Lancamento) => (l.item !== undefined ? l.item : itemDaTarefa(l.tarefa))
  const minutosDe = (ls: Lancamento[]) => ls.reduce((a, l) => a + ts.minutos(l), 0)
  /** RN992: todos os lançamentos do item, de todos, sem data e sem timer. */
  const tempoDoItem = (id: number) => minutosDe(ts.lancamentos.value.filter(l => itemDo(l) === id))
  /** RF924: o tempo da tarefa dentro do item. */
  const tempoDaTarefaNoItem = (tarefa: number, item: number) => minutosDe(ts.lancamentos.value.filter(l => l.tarefa === tarefa && itemDo(l) === item))
  const tarefasDoItem = (id: number) => ts.tarefas.value.filter(x => x.item === id)

  const rotuloDoItem = (id: number | null) => {
    const i = itemPorId(id)
    return i ? `${i.reference} ${i.nome}` : t.value.grade.semItem
  }
  /** "Contratos · CT-2291 Contrato Alfa Embalagens" (RF941). */
  const rotuloCompleto = (id: number | null) => {
    const i = itemPorId(id)
    return i ? `${categoriaPorId(i.categoria)?.nome ?? ''} · ${i.reference} ${i.nome}` : t.value.grade.semItem
  }

  /* ---------- filtros (RF946 a RF948) ---------- */
  const categoriasReais = computed(() => filtroCategorias.value.filter(c => c !== SEM_ITEM))
  /** Com 1 categoria só no filtro, os campos dela viram filtro (RF947). */
  const categoriaDosCampos = computed(() => (categoriasReais.value.length === 1 && filtroCategorias.value.length === 1 ? categoriaPorId(categoriasReais.value[0]) : null))
  const filtroAtivo = computed(() => !!filtroCategorias.value.length || !!filtroItem.value || Object.values(filtroCampos.value).some(v => v.length))
  function passaNoFiltroDeItem(item: number | null) {
    if (!ts.faseAte('fase4')) return true
    if (filtroItem.value) return item === filtroItem.value
    const i = itemPorId(item)
    if (filtroCategorias.value.length) {
      if (!i) return filtroCategorias.value.includes(SEM_ITEM)
      if (!filtroCategorias.value.includes(i.categoria)) return false
    }
    const cat = categoriaDosCampos.value
    if (cat) {
      for (const campo of cat.campos) {
        const escolhidos = filtroCampos.value[campo.chave] ?? []
        if (escolhidos.length && (!i || !escolhidos.includes(i.campos[campo.chave] ?? ''))) return false
      }
    }
    return true
  }
  /** Os itens que o filtro "Item" oferece: os das categorias escolhidas (RF948). */
  const itensDoFiltro = computed(() => itensDoWorkspace.filter(i => !categoriasReais.value.length || categoriasReais.value.includes(i.categoria)))
  function alternarCategoria(id: string, ligar: boolean) {
    filtroCategorias.value = ligar ? [...filtroCategorias.value, id] : filtroCategorias.value.filter(x => x !== id)
    if (!categoriaDosCampos.value) filtroCampos.value = {}
    if (filtroItem.value && !itensDoFiltro.value.some(i => i.id === filtroItem.value)) filtroItem.value = null
  }
  function alternarValor(campo: string, valor: string, ligar: boolean) {
    const atual = filtroCampos.value[campo] ?? []
    filtroCampos.value = { ...filtroCampos.value, [campo]: ligar ? [...atual, valor] : atual.filter(v => v !== valor) }
  }
  function limparFiltros() {
    filtroCategorias.value = []
    filtroCampos.value = {}
    filtroItem.value = null
  }
  /** Os valores de um campo nos itens da categoria, para o filtro. */
  const valoresDoCampo = (categoria: string, campo: string) => [...new Set(itensDoWorkspace.filter(i => i.categoria === categoria).map(i => i.campos[campo] ?? '').filter(Boolean))].sort((a, b) => a.localeCompare(b))

  /* ---------- troca de item da tarefa (RF903 a RF907) ---------- */
  function resumoDaTroca(tarefa: number, novo: number | null) {
    const antigo = itemDaTarefa(tarefa)
    const ls = ts.lancamentosDaTarefa(tarefa)
    const abertos = ls.filter(l => !ts.lancamentoTravado(l))
    const travados = ls.filter(l => ts.lancamentoTravado(l) && itemDo(l) === antigo)
    const aprovados = travados.filter(l => ts.statusDoLancamento(l) === 'aprovada')
    const enviados = travados.filter(l => ts.statusDoLancamento(l) !== 'aprovada')
    return { antigo, novo, abertos, aprovados, enviados, minAbertos: minutosDe(abertos), minAprovados: minutosDe(aprovados), minEnviados: minutosDe(enviados), temLancamentos: ls.length > 0 }
  }
  /** Grava o item nos lançamentos travados, solta os abertos e troca o item da tarefa. */
  function trocarItem(tarefa: number, novo: number | null) {
    const antigo = itemDaTarefa(tarefa)
    ts.lancamentos.value = ts.lancamentos.value.map((l) => {
      if (l.tarefa !== tarefa) return l
      if (ts.lancamentoTravado(l)) return l.item !== undefined ? l : { ...l, item: antigo }
      const { item: _, ...solto } = l
      return solto
    })
    const i = itemPorId(novo)
    ts.tarefas.value = ts.tarefas.value.map(x => (x.id === tarefa ? { ...x, item: novo, itemNome: i ? `${i.reference} ${i.nome}` : undefined } : x))
  }

  /* ---------- navegação ---------- */
  function abrirItem(id: number, pasta = 'visao-geral') {
    const i = itemPorId(id)
    if (!i) return
    categoriaAberta.value = i.categoria
    itemAberto.value = id
    pastaDoItem.value = pasta
    ts.tela.value = 'categoria'
  }
  function abrirCategoria(id: string) {
    categoriaAberta.value = id
    itemAberto.value = null
    ts.tela.value = 'categoria'
  }
  /** RF925: Tarefas › Timesheet com o filtro de item no item aberto. */
  function verNoTimesheet(id: number) {
    filtroCategorias.value = []
    filtroCampos.value = {}
    filtroItem.value = id
    itemAberto.value = null
    ts.tela.value = 'timesheet'
  }

  return {
    filtroCategorias, filtroCampos, filtroItem, agruparGrade, agruparLista, categoriaAberta, itemAberto, pastaDoItem,
    itemDaTarefa, itemDo, tempoDoItem, tempoDaTarefaNoItem, tarefasDoItem, rotuloDoItem, rotuloCompleto,
    categoriasReais, categoriaDosCampos, filtroAtivo, passaNoFiltroDeItem, itensDoFiltro, alternarCategoria, alternarValor, limparFiltros, valoresDoCampo,
    resumoDaTroca, trocarItem, abrirItem, abrirCategoria, verNoTimesheet,
  }
}

export type Itens = ReturnType<typeof useItens>
