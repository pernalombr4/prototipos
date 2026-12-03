/**
 * As regras do nó "Gerar documento" (PROPOSTA), num lugar só, para o modal, o card do canvas e a tarefa.
 *
 * - O formato vem primeiro e filtra a origem (rodadas 3 e 4): a tabela de itens sai nos 3 formatos; o modelo da
 *   categoria, que é de texto, em PDF ou DOCX; o arquivo que já existe, só em PDF (converter, juntar e chancelar).
 * - A chancela e o "Unir documentos" só valem em PDF (o carimbo e a junção são de PDF, como no fluxo antigo).
 * - Modo e chancela são 2 chaves independentes: automático ou manual, com ou sem chancela.
 * - O modo manual tem 2 saídas (Aprovado e Recusado), ou 3 quando o prazo vencido segue pela saída própria.
 */
import type { ConfiguracaoDoDocumento, Formato, ItemDeContrato, Origem, TipoDePagina } from './mocks'
import { modelosDeContratos, pessoas } from './mocks'
import type { Textos } from './textos'

export function modeloDe(c: ConfiguracaoDoDocumento) {
  return modelosDeContratos.find(m => m.id === c.template_id) ?? null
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
  return pessoas.find(p => p.id === c.review.assignee) ?? null
}

export type CampoComErro = 'formato' | 'origem' | 'modelo' | 'arquivo' | 'colunas' | 'nome' | 'imagem' | 'responsavel'

export function errosDe(c: ConfiguracaoDoDocumento): CampoComErro[] {
  const e: CampoComErro[] = []
  if (!c.format) e.push('formato')
  else if (!c.source) e.push('origem')
  if (c.source === 'template' && !c.template_id) e.push('modelo')
  if (c.source === 'file' && !c.file_source.trim()) e.push('arquivo')
  if (c.source === 'item_list' && !c.item_list.columns.length) e.push('colunas')
  if (!c.file_name.trim()) e.push('nome')
  if (chancelaLigada(c) && c.seal.type === 'single' && !c.seal.image) e.push('imagem')
  if (c.mode === 'manual' && !c.review.assignee) e.push('responsavel')
  return e
}

/** O texto do card no canvas. */
export function resumoDe(c: ConfiguracaoDoDocumento, t: Textos): string {
  const r = t.proposta.resumo
  if (errosDe(c).length) return r.vazio
  const partes: string[] = []
  if (c.source === 'item_list') partes.push(r.tabela(c.item_list.columns.length, (c.format ?? '').toUpperCase()))
  else if (c.source === 'file') partes.push(r.arquivo)
  else partes.push(r.modelo(modeloDe(c)!.nome, (c.format ?? '').toUpperCase()))
  if (c.mode === 'manual') partes.push(r.revisa(revisor(c)!.nome, chancelaLigada(c)))
  else if (chancelaLigada(c)) partes.push(c.seal.type === 'single' ? r.chancelaUnica : r.chancelaDeQuemDisparou)
  return partes.join(' ')
}

export function nomeComExtensao(nome: string, c: ConfiguracaoDoDocumento) {
  return `${nome}.${c.format}`
}

export type { ItemDeContrato }
