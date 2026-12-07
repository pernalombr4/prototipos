/**
 * As regras do nó "Gerar documento" (PROPOSTA), num lugar só, para o modal, o card do canvas e a tarefa.
 *
 * - O formato vem primeiro e filtra a origem (rodadas 3 e 4): a tabela de itens sai nos 3 formatos; o modelo da
 *   categoria, que é de texto, em PDF ou DOCX; o arquivo que já existe, só em PDF (converter, juntar e chancelar).
 * - A chancela e o "Unir documentos" só valem em PDF (o carimbo e a junção são de PDF, como no fluxo antigo).
 * - Modo e chancela são 2 chaves independentes: automático ou manual, com ou sem chancela.
 * - O modo manual tem 2 saídas (Aprovado e Rejeitado), ou 3 quando o prazo vencido segue pela saída própria.
 */
import type { CampoDaCategoria, ConfiguracaoDoDocumento, FiltroDeItem, Formato, ItemDeContrato, Operador, Origem, Pessoa, TipoDePagina } from './mocks'
import { camposDeContratos, chancelaPorId, chancelaPorNome, itens, modeloPorNome, modelosDeContratos, nomeDaVariavel, pessoas } from './mocks'
import type { Textos } from './textos'

/** O modelo fixo do nó; nulo quando o modelo vem de variável ou da escolha de quem revisa (rodada 9). */
export function modeloDe(c: ConfiguracaoDoDocumento) {
  if (c.template_mode !== 'fixed') return null
  return modelosDeContratos.find(m => m.id === c.template_id) ?? null
}

/* ------------------------------------------------------------------ *
 * Rodada 9: modelo e chancela fixos, por variável ou na revisão       *
 * ------------------------------------------------------------------ */

/** O slug do campo do gatilho numa variável `{{nodes.trig.<slug>}}`. */
function campoDaVariavel(v: string) {
  return /\{\{\s*nodes\.trig\.([a-z_]+)\s*\}\}/.exec(v)?.[1] ?? null
}

/** O valor que a variável dá para um item: o que a execução lê. */
export function valorDaVariavel(v: string, item: ItemDeContrato): string | null {
  const slug = campoDaVariavel(v)
  if (!slug) return null
  const valor = (item as unknown as Record<string, unknown>)[slug]
  return valor == null ? null : String(valor)
}

/** O modelo que a execução usa para o item. `escolhido`: o id que quem revisa escolheu na tarefa. */
export function modeloParaOItem(c: ConfiguracaoDoDocumento, item: ItemDeContrato, escolhido?: number | null) {
  if (c.template_mode === 'fixed') return modeloDe(c)
  if (c.template_mode === 'variable') return modeloPorNome(valorDaVariavel(c.template_variable, item))
  return modelosDeContratos.find(m => m.id === escolhido) ?? null
}

/** A chancela do cadastro que a execução usa para o item; nulo na chancela do usuário. */
export function chancelaParaOItem(c: ConfiguracaoDoDocumento, item: ItemDeContrato, escolhida?: number | null) {
  if (c.seal.type === 'workspace') return chancelaPorId(c.seal.seal_id)
  if (c.seal.type === 'variable') return chancelaPorNome(valorDaVariavel(c.seal.variable, item))
  if (c.seal.type === 'reviewer_choice') return chancelaPorId(escolhida)
  return null
}

/** O nome que vai no carimbo: a chancela do cadastro ou a pessoa (chancela do usuário). */
export function nomeDaChancela(c: ConfiguracaoDoDocumento, item: ItemDeContrato, revisor: Pessoa, escolhida?: number | null) {
  if (c.seal.type === 'user') return revisor.nome
  return chancelaParaOItem(c, item, escolhida)?.nome ?? ''
}

/**
 * As origens que cada formato aceita (rodada 4). A tabela de itens sai em qualquer formato; o modelo da categoria é
 * de texto, então não gera planilha; o arquivo que já existe só vale convertido em PDF.
 */
export function origensPermitidas(f: Formato | null): Origem[] {
  if (f === 'pdf') return ['template', 'item_list', 'file']
  if (f === 'docx') return ['template', 'item_list']
  if (f === 'xlsx') return ['item_list']
  return []
}

export function ehPdf(c: ConfiguracaoDoDocumento) {
  return c.format === 'pdf'
}

/** As páginas que saem, na ordem: o documento e, com "Unir documentos", o PDF juntado no fim. */
export function paginasDe(c: ConfiguracaoDoDocumento): TipoDePagina[] {
  let paginas: TipoDePagina[]
  if (c.source === 'item_list') paginas = ['tabela']
  else paginas = ['contrato-1', 'contrato-2']
  if (ehPdf(c) && c.merge.enabled && c.merge.sources.trim()) paginas = [...paginas, 'anexo']
  return paginas
}

/** O tamanho da chancela em pontos do PDF: automático = tamanho da imagem até 80. */
export function tamanhoDaChancela(c: ConfiguracaoDoDocumento) {
  if (c.seal.size_type === 'automatic') return { largura: 64, altura: 64 }
  const limitar = (n: number) => Math.min(80, Math.max(1, Math.round(n || 1)))
  return { largura: limitar(c.seal.width), altura: limitar(c.seal.height) }
}

export function chancelaLigada(c: ConfiguracaoDoDocumento) {
  return ehPdf(c) && c.seal.enabled
}

export function quantasSaidas(c: ConfiguracaoDoDocumento) {
  if (c.mode === 'automatic') return 1
  return c.review.on_deadline === 'timeout_output' ? 3 : 2
}

export function revisor(c: ConfiguracaoDoDocumento) {
  if (c.review.assignee_variable.trim()) return null
  return pessoas.find(p => p.id === c.review.assignee) ?? null
}

/** O nome que o resumo mostra: o membro escolhido ou a variável (rodada 6). */
export function nomeDeQuemRevisa(c: ConfiguracaoDoDocumento) {
  const v = c.review.assignee_variable.trim()
  if (v) return nomeDaVariavel(v) ?? v
  return revisor(c)?.nome ?? ''
}

export type CampoComErro = 'formato' | 'origem' | 'modelo' | 'arquivo' | 'filtros' | 'colunas' | 'nome' | 'chancela' | 'responsavel'

/** Rodada 9: o modelo está escolhido, pela forma que o nó usa. */
export function modeloCompleto(c: ConfiguracaoDoDocumento) {
  if (c.template_mode === 'fixed') return !!c.template_id
  if (c.template_mode === 'variable') return !!c.template_variable.trim()
  return c.mode === 'manual' && c.template_options.length > 0
}

/** Rodada 9: a chancela está escolhida, pela forma que o nó usa. */
export function chancelaCompleta(c: ConfiguracaoDoDocumento) {
  if (c.seal.type === 'workspace') return !!chancelaPorId(c.seal.seal_id)
  if (c.seal.type === 'variable') return !!c.seal.variable.trim()
  if (c.seal.type === 'reviewer_choice') return c.mode === 'manual' && c.seal.options.length > 0
  return true
}

export function errosDe(c: ConfiguracaoDoDocumento): CampoComErro[] {
  const e: CampoComErro[] = []
  if (!c.format) e.push('formato')
  else if (!c.source) e.push('origem')
  if (c.source === 'template' && !modeloCompleto(c)) e.push('modelo')
  if (c.source === 'file' && !c.file_source.trim()) e.push('arquivo')
  if (c.source === 'item_list' && c.item_list.scope === 'some' && !c.item_list.filters.some(filtroCompleto)) e.push('filtros')
  if (c.source === 'item_list' && !c.item_list.columns.length) e.push('colunas')
  if (!c.file_name.trim()) e.push('nome')
  if (chancelaLigada(c) && !chancelaCompleta(c)) e.push('chancela')
  if (c.mode === 'manual' && !c.review.assignee && !c.review.assignee_variable.trim()) e.push('responsavel')
  return e
}

/** O texto do card no canvas. */
export function resumoDe(c: ConfiguracaoDoDocumento, t: Textos): string {
  const r = t.proposta.resumo
  const r9 = t.r9.resumo
  if (errosDe(c).length) return r.vazio
  const partes: string[] = []
  if (c.source === 'item_list') partes.push(r.tabela(c.item_list.columns.length, (c.format ?? '').toUpperCase()))
  else if (c.source === 'file') partes.push(r.arquivo)
  else if (c.template_mode === 'variable') partes.push(r9.modeloPorVariavel(nomeDaVariavel(c.template_variable) ?? c.template_variable, (c.format ?? '').toUpperCase()))
  else if (c.template_mode === 'reviewer_choice') partes.push(r9.modeloNaRevisao(c.template_options.length, (c.format ?? '').toUpperCase()))
  else partes.push(r.modelo(modeloDe(c)!.nome, (c.format ?? '').toUpperCase()))
  if (c.mode === 'manual') partes.push(r.revisa(nomeDeQuemRevisa(c), chancelaLigada(c)))
  else if (chancelaLigada(c)) {
    if (c.seal.type === 'workspace') partes.push(r9.comChancela(chancelaPorId(c.seal.seal_id)?.nome ?? ''))
    else if (c.seal.type === 'variable') partes.push(r9.chancelaPorVariavel(nomeDaVariavel(c.seal.variable) ?? c.seal.variable))
    else partes.push(r.chancelaDeQuemDisparou)
  }
  if (chancelaLigada(c) && c.seal.pages === 'last') partes.push(r9.soNaUltima)
  return partes.join(' ')
}

export function nomeComExtensao(nome: string, c: ConfiguracaoDoDocumento) {
  return `${nome}.${c.format}`
}

export type { ItemDeContrato }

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

/** As linhas da tabela: todos os itens, ou os que atendem aos filtros. */
export function linhasDaTabela(c: ConfiguracaoDoDocumento): ItemDeContrato[] {
  if (c.item_list.scope === 'all') return itens
  return itensQueAtendem(c.item_list.filters) ?? itens
}
