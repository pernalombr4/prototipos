/**
 * Os blocos inteligentes do texto montado no nó (rodada 17), como extensões do TipTap: "Mostrar apenas se" (IF, com o
 * texto do caso contrário) e "Repetir um trecho" (FOR). São os mesmos do plugin do Word e dos Templates de Documentos;
 * aqui a pessoa preenche campos e escreve o texto dentro do bloco, sem ver a marcação.
 *
 * Os controles de cada bloco são componentes Vue, levados por Teleport para dentro do nó (`BlocoMontado.topo` e `pe`).
 */
import type { Editor } from '@tiptap/core'
import { mergeAttributes, Node } from '@tiptap/core'
import type { Node as NoDoTexto } from '@tiptap/pm/model'

export const operadoresDeTexto = ['eq', 'ne', 'filled', 'empty'] as const
export const operadoresDeNumero = ['eq', 'ne', 'gt', 'gte', 'lt', 'lte', 'filled', 'empty'] as const
export type OperadorDaRegra = typeof operadoresDeNumero[number]
export interface Regra { campo: string, op: OperadorDaRegra, valor: string }

export const regraNova = (): Regra => ({ campo: '', op: 'eq', valor: '' })
export const semValor = (op: OperadorDaRegra) => op === 'filled' || op === 'empty'
export const regraCompleta = (r: Regra) => !!r.campo.trim() && (semValor(r.op) || !!r.valor.trim())

export type TipoDeBloco = 'condicao' | 'trecho' | 'senao' | 'repeticao'
export interface BlocoMontado {
  id: number
  tipo: TipoDeBloco
  topo: HTMLElement
  pe: HTMLElement
  no: NoDoTexto
  editor: Editor
  posicao: () => number
}
interface Opcoes { montar: (b: BlocoMontado) => void, desmontar: (id: number) => void }

let ultimo = 0
function criarBloco(tipo: TipoDeBloco, group: string, content: string) {
  return Node.create<Opcoes>({
    name: tipo,
    group,
    content,
    defining: true,
    isolating: true,
    selectable: false,
    addOptions: () => ({ montar: () => {}, desmontar: () => {} }),
    addAttributes() {
      if (tipo === 'condicao') {
        return {
          juncao: { default: 'e', parseHTML: el => el.getAttribute('data-juncao') || 'e', renderHTML: a => ({ 'data-juncao': a.juncao }) },
          regras: { default: [regraNova()], parseHTML: el => JSON.parse(el.getAttribute('data-regras') || '[]'), renderHTML: a => ({ 'data-regras': JSON.stringify(a.regras) }) },
        }
      }
      if (tipo === 'repeticao') return { lista: { default: '', parseHTML: el => el.getAttribute('data-lista') || '', renderHTML: a => ({ 'data-lista': a.lista }) } }
      return {}
    },
    parseHTML: () => [{ tag: `div[data-bloco="${tipo}"]` }],
    renderHTML({ HTMLAttributes, node }) {
      const incompleto = tipo === 'condicao' ? !(node.attrs.regras as Regra[]).every(regraCompleta) : tipo === 'repeticao' && !node.attrs.lista
      return ['div', mergeAttributes(HTMLAttributes, { 'data-bloco': tipo }, incompleto ? { 'data-incompleto': 'true' } : {}), 0]
    },
    addNodeView() {
      return ({ node, editor, getPos }) => {
        const caixa = (classe: string, editavel = false) => {
          const e = document.createElement('div')
          e.className = classe
          if (!editavel) e.contentEditable = 'false'
          return e
        }
        const dom = caixa(`bloco-no-texto bloco-${tipo}`, true)
        const topo = caixa('bloco-topo')
        const contentDOM = caixa('bloco-conteudo', true)
        const pe = caixa('bloco-pe')
        dom.append(topo, contentDOM, pe)
        const bloco: BlocoMontado = shallowReactive({ id: ++ultimo, tipo, topo, pe, no: node, editor: editor as Editor, posicao: () => getPos()! })
        this.options.montar(bloco)
        return {
          dom,
          contentDOM,
          update(novo) {
            if (novo.type.name !== tipo) return false
            bloco.no = novo
            return true
          },
          stopEvent: e => !contentDOM.contains(e.target as HTMLElement),
          ignoreMutation: m => !contentDOM.contains(m.target),
          destroy: () => this.options.desmontar(bloco.id),
        }
      }
    },
  })
}

export const blocosDoTexto = (o: Opcoes) => [
  criarBloco('condicao', 'block', 'trecho senao?').configure(o),
  criarBloco('trecho', '', 'block+').configure(o),
  criarBloco('senao', '', 'block+').configure(o),
  criarBloco('repeticao', 'block', 'block+').configure(o),
]

/** As listas das repetições em volta de um ponto do texto. */
export function lacosEm(editor: Editor, posicao: number): string[] {
  const p = editor.state.doc.resolve(posicao)
  return Array.from({ length: p.depth + 1 }, (_, d) => p.node(d)).filter(n => n.type.name === 'repeticao').map(n => n.attrs.lista as string)
}
