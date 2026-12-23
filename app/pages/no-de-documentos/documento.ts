/**
 * As regras dos nós de documento e da Aprovação (PROPOSTA), num lugar só, para o modal, o card do canvas e a tarefa.
 *
 * - Gerar PDF e Gerar DOCX usam um modelo de texto, da categoria ou montado no nó. Gerar planilha usa um relatório da
 *   categoria ou colunas montadas no nó. A saída dos 3 é só o arquivo.
 * - O mapa liga cada variável do modelo a uma do fluxo. A correspondência encontrada já vem preenchida; a que faltar
 *   não impede de salvar, e o local dela fica em branco no documento gerado.
 * - Carimbar e Juntar entregam PDF e convertem antes o DOCX, DOC, ODT ou RTF que receberem.
 */
import type { CampoDaCategoria, FiltroDeItem, ItemDeContrato, ModeloDeDocumento, Operador, VariavelDoModelo } from './mocks'
import { camposDeContratos, carimboPersonalizado, chancelaPorId, itens, modelos, relatoriosDeContratos } from './mocks'
import type { Aprovacao, Carimbo, Configuracao, Gerador, Mapa, Planilha } from './nos'
import { ehGerador } from './nos'
import type { GrupoDeVariaveis, Variavel } from './variaveis'
import type { Textos } from './textos'

/* ------------------------------------------------------------------ *
 * O modelo da categoria e o mapa                                      *
 * ------------------------------------------------------------------ */

export function modelosDaCategoria(c: Gerador): ModeloDeDocumento[] {
  return modelos.filter(m => m.categoria === c.template_category)
}

/** Uma linha do mapa: a variável do modelo e, no campo de uma lista, a lista a que pertence. */
export interface LinhaDoMapa { chave: string, nome: string, lista?: boolean, dentroDe?: string }

export function linhasDoMapa(c: Gerador): LinhaDoMapa[] {
  const linha = (v: VariavelDoModelo, dentroDe?: string): LinhaDoMapa[] => {
    const chave = dentroDe ? `${dentroDe}.${v.chave}` : v.chave
    return [{ chave, nome: v.nome, lista: !!v.lista, dentroDe }, ...(v.lista ?? []).flatMap(f => linha(f, chave))]
  }
  if (c.source !== 'category') return []
  return modelos.find(m => m.id === c.template_id)?.variaveis.flatMap(v => linha(v)) ?? []
}

const ultimaParte = (chave: string) => chave.split('.').pop()!

/** Os campos que a linha oferece: os da lista ligada, dentro de uma lista; no resto, as variáveis do fluxo. */
export function camposDaLista(l: LinhaDoMapa, mapa: Mapa, grupos: GrupoDeVariaveis[]): Variavel[] {
  const lista = grupos.flatMap(g => g.variaveis).find(v => v.chave === mapa[l.dentroDe ?? ''])
  return lista?.campos ?? []
}

/** Liga pelo nome o que ainda não foi conferido. O que a pessoa ligou ou desligou fica como está. */
export function ligarPeloNome(c: Gerador, grupos: GrupoDeVariaveis[]): Mapa {
  const mapa = { ...c.map }
  for (const l of linhasDoMapa(c)) {
    if (mapa[l.chave] !== undefined) continue
    const candidatas = l.dentroDe ? camposDaLista(l, mapa, grupos) : grupos.flatMap(g => g.variaveis)
    if (l.dentroDe && !candidatas.length) continue
    const achada = candidatas.find(v => v.slug === ultimaParte(l.chave) && (l.lista ? v.tipo === 'List' : !['List', 'File', 'Item'].includes(v.tipo)))
    mapa[l.chave] = achada?.chave ?? ''
  }
  return mapa
}

/** O que o mapa encontra sozinho, para separar "Não encontrada" do que a pessoa deixou sem ligação. */
export function sugestoesDoMapa(c: Gerador, grupos: GrupoDeVariaveis[]): Mapa {
  const listas = Object.fromEntries(linhasDoMapa(c).filter(l => l.lista && c.map[l.chave]).map(l => [l.chave, c.map[l.chave]!]))
  return ligarPeloNome({ ...c, map: listas }, grupos)
}

export function semLigacao(c: Gerador): LinhaDoMapa[] {
  return linhasDoMapa(c).filter(l => !c.map[l.chave]?.trim())
}

/* ------------------------------------------------------------------ *
 * Erros, saídas e resumo do card                                      *
 * ------------------------------------------------------------------ */

export type CampoComErro = 'origem' | 'modelo' | 'corpo' | 'blocos' | 'filtros' | 'colunas' | 'nome' | 'documento' | 'imagem' | 'arquivos' | 'tarefa' | 'conteudo' | 'relatorio' | 'lista' | 'valores'

export function temConteudo(html: string) {
  return /data-variavel|data-tabela/.test(html) || html.replace(/<[^>]*>/g, '').trim() !== ''
}

/** Condição sem campo ou valor e repetição sem lista ficam marcadas no HTML do texto. */
export function temBlocoIncompleto(html: string) {
  return html.includes('data-incompleto')
}

export function imagemCompleta(c: Carimbo) {
  if (c.image_source === 'image') return !!(c.default_image || c.image)
  return carimboPersonalizado.value && (typeof c.seal === 'string' ? !!c.seal : !!chancelaPorId(c.seal))
}

/** As linhas são itens de uma categoria: por isso o nó pede a categoria e os filtros. */
export const usaItens = (c: Planilha) => c.source === 'report' || (c.source === 'node' && c.rows === 'items')

/** `varios`: a variável é um campo de anexos, que sozinho já traz mais de 1 arquivo. */
export function errosDe(c: Configuracao, varios: (chave: string) => boolean = () => false): CampoComErro[] {
  const e: CampoComErro[] = []
  if (ehGerador(c)) {
    if (!c.source) e.push('origem')
    if (c.source === 'category' && !c.template_id) e.push('modelo')
    if (c.source === 'node' && !temConteudo(c.body)) e.push('corpo')
    if (c.source === 'node' && temBlocoIncompleto(c.body)) e.push('blocos')
    if (!c.file_name.trim()) e.push('nome')
  }
  else if (c.tipo === 'planilha') {
    if (!c.source) e.push('origem')
    if (c.source === 'report' && !c.report) e.push('relatorio')
    if (c.source === 'node' && c.rows === 'list' && !c.list.trim()) e.push('lista')
    if (usaItens(c) && c.scope === 'some' && !c.filters.some(filtroCompleto)) e.push('filtros')
    if (c.source === 'node' && !c.columns.length) e.push('colunas')
    if (c.source === 'node' && c.columns.some(x => !x.name.trim() || !x.value.trim())) e.push('valores')
    if (!c.file_name.trim()) e.push('nome')
  }
  else if (c.tipo === 'carimbar') {
    if (!c.document.trim()) e.push('documento')
    if (!imagemCompleta(c)) e.push('imagem')
  }
  else if (c.tipo === 'juntar') {
    if (!c.files.length || (c.files.length === 1 && !varios(c.files[0]!))) e.push('arquivos')
    if (!c.file_name.trim()) e.push('nome')
  }
  else {
    if (!c.task_name.trim()) e.push('tarefa')
    if (!temConteudo(c.task_content)) e.push('conteudo')
  }
  return e
}

export function quantasSaidas(c: Configuracao | undefined) {
  if (c?.tipo !== 'aprovacao') return 1
  return c.on_final_due === 'timeout_output' && temPrazoFinal(c) ? 3 : 2
}

export function temPrazoFinal(c: Aprovacao) {
  return !!c.final_due.calculation && !!c.final_due.value
}

/** O texto do card no canvas. */
export function resumoDe(c: Configuracao, t: Textos, rotulo: (chave: string) => string): string {
  const r = t.r13.resumo
  if (errosDe(c, () => true).length) return r.vazio[c.tipo]
  if (ehGerador(c)) {
    if (c.source === 'node') return r.montado
    const falta = semLigacao(c).length
    const base = r.modelo(modelos.find(m => m.id === c.template_id)?.nome ?? '')
    return falta ? `${base} ${r.semLigacao(falta)}` : base
  }
  if (c.tipo === 'planilha') {
    const p = t.r20.resumo
    if (c.source === 'report') return p.relatorio(c.report === 'default' ? t.r20.relatorio.padrao : relatoriosDeContratos.find(x => x.id === c.report)?.nome ?? '')
    return c.rows === 'list' ? p.lista(c.columns.length, rotulo(c.list)) : c.rows === 'items' ? p.itens(c.columns.length, t.categoria) : p.execucao(c.columns.length)
  }
  if (c.tipo === 'carimbar') {
    const variavel = c.image_source === 'image' ? c.image : typeof c.seal === 'string' ? c.seal : ''
    const imagem = variavel ? rotulo(variavel) : c.image_source === 'image' ? c.default_image!.nome : chancelaPorId(c.seal)!.nome
    return r.carimbo(imagem, c.pages === 'last')
  }
  if (c.tipo === 'juntar') return r.juncao(c.files.length)
  return r.aprovacao(c.files.length + c.default_files.length)
}


/* ------------------------------------------------------------------ *
 * Filtros da tabela de itens (rodada 6): os da tela de itens          *
 * ------------------------------------------------------------------ */

/** Os campos que a tela de itens deixa filtrar: anexo não tem filtro. */
export const camposFiltraveis: CampoDaCategoria[] = camposDeContratos.filter(c => c.tipo !== 'attachment')

/** Os operadores de cada tipo, com os mesmos rótulos da tela de itens e das visualizações. */
export function operadoresDe(field: string): Operador[] {
  const tipo = camposDeContratos.find(c => c.slug === field)?.tipo
  if (tipo === 'text') return ['_eq', '_ne', '_contains', '_ncontains']
  if (tipo === 'number' || tipo === 'money') return ['_eq', '_gt', '_gte', '_lt', '_lte']
  if (tipo === 'date') return ['_gte', '_lte']
  if (tipo === 'list' || tipo === 'member') return ['_in', '_nin']
  return []
}

export function ehVariavel(v: string) {
  return /\{\{.*\}\}/.test(v)
}

export function filtroCompleto(f: FiltroDeItem) {
  if (!f.field || !f.op) return false
  // O campo de número devolve número: confere como texto.
  return Array.isArray(f.value) ? f.value.length > 0 : String(f.value ?? '').trim() !== ''
}

/** Quantos itens dos mocks atendem a todos os filtros; nulo quando algum valor é variável (só a execução sabe). */
export function itensQueAtendem(filtros: FiltroDeItem[]): ItemDeContrato[] | null {
  const completos = filtros.filter(filtroCompleto)
  if (completos.some(f => typeof f.value === 'string' && ehVariavel(f.value))) return null
  return itens.filter(i => completos.every((f) => {
    const v = (i as unknown as Record<string, unknown>)[f.field]
    const alvo = f.value
    switch (f.op) {
      case '_eq': return String(v).toLowerCase() === String(alvo).toLowerCase()
      case '_ne': return String(v).toLowerCase() !== String(alvo).toLowerCase()
      case '_contains': return String(v).toLowerCase().includes(String(alvo).toLowerCase())
      case '_ncontains': return !String(v).toLowerCase().includes(String(alvo).toLowerCase())
      case '_gt': return typeof v === 'number' ? v > Number(alvo) : String(v) > String(alvo)
      case '_gte': return typeof v === 'number' ? v >= Number(alvo) : String(v) >= String(alvo)
      case '_lt': return typeof v === 'number' ? v < Number(alvo) : String(v) < String(alvo)
      case '_lte': return typeof v === 'number' ? v <= Number(alvo) : String(v) <= String(alvo)
      case '_in': return (alvo as string[]).includes(String(v))
      case '_nin': return !(alvo as string[]).includes(String(v))
      default: return true
    }
  }))
}
