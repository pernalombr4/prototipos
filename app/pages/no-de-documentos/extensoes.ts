/**
 * Os 2 blocos do texto montado no nó (rodada 13), como extensões do TipTap: a variável, que aparece pelo nome e grava a
 * chave, e a tabela de itens, que mostra as colunas escolhidas e 2 linhas de exemplo.
 */
import { mergeAttributes, Node } from '@tiptap/core'
import type { TabelaDeItens } from './nos'

export const VariavelNoTexto = Node.create({
  name: 'variavel',
  group: 'inline',
  inline: true,
  atom: true,
  addAttributes() {
    return {
      chave: { default: '', parseHTML: el => el.getAttribute('data-variavel'), renderHTML: a => ({ 'data-variavel': a.chave }) },
      nome: { default: '', parseHTML: el => el.getAttribute('data-nome'), renderHTML: a => ({ 'data-nome': a.nome }) },
    }
  },
  parseHTML() {
    return [{ tag: 'span[data-variavel]' }]
  },
  renderHTML({ HTMLAttributes, node }) {
    return ['span', mergeAttributes(HTMLAttributes, { class: 'variavel-no-texto', title: node.attrs.chave }), node.attrs.nome]
  },
  renderText({ node }) {
    return node.attrs.chave
  },
})

export interface OpcoesDaTabela {
  colunas: (t: TabelaDeItens) => string[]
  linhas: (t: TabelaDeItens) => string[][]
  resumo: (t: TabelaDeItens) => string
  rotulos: () => { configurar: string, remover: string }
  configurar: (t: TabelaDeItens, posicao: number) => void
}

export const TabelaNoTexto = Node.create<OpcoesDaTabela>({
  name: 'tabelaDeItens',
  group: 'block',
  atom: true,
  addOptions() {
    return { colunas: () => [], linhas: () => [], resumo: () => '', rotulos: () => ({ configurar: '', remover: '' }), configurar: () => {} }
  },
  addAttributes() {
    return {
      tabela: {
        default: null,
        parseHTML: el => JSON.parse(el.getAttribute('data-tabela') || 'null'),
        renderHTML: a => ({ 'data-tabela': JSON.stringify(a.tabela) }),
      },
    }
  },
  parseHTML() {
    return [{ tag: 'div[data-tabela]' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes)]
  },
  addNodeView() {
    return ({ node, editor, getPos }) => {
      const o = this.options
      const el = (tag: string, classe = '', texto = '') => {
        const e = document.createElement(tag)
        e.className = classe
        e.textContent = texto
        return e
      }
      const dom = el('div', 'tabela-no-texto')
      dom.contentEditable = 'false'
      const tabela = node.attrs.tabela as TabelaDeItens
      const topo = el('div', 'tabela-no-texto-topo')
      topo.append(el('span', '', o.resumo(tabela)))
      const acoes = el('span', 'tabela-no-texto-acoes')
      const configurar = el('button', '', o.rotulos().configurar) as HTMLButtonElement
      const remover = el('button', '', o.rotulos().remover) as HTMLButtonElement
      configurar.type = remover.type = 'button'
      configurar.onclick = () => o.configurar(tabela, getPos()!)
      remover.onclick = () => {
        const pos = getPos()!
        editor.chain().focus().deleteRange({ from: pos, to: pos + node.nodeSize }).run()
      }
      acoes.append(configurar, remover)
      topo.append(acoes)
      const rolagem = el('div', 'tabela-no-texto-rolagem')
      const grade = el('table')
      const cabeca = el('tr')
      o.colunas(tabela).forEach(c => cabeca.append(el('th', '', c)))
      grade.append(cabeca)
      o.linhas(tabela).forEach((l) => {
        const tr = el('tr')
        l.forEach(c => tr.append(el('td', '', c)))
        grade.append(tr)
      })
      rolagem.append(grade)
      dom.append(topo, rolagem)
      return { dom, stopEvent: () => true, ignoreMutation: () => true }
    }
  },
})
