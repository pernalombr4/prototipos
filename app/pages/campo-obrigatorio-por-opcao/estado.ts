/**
 * Estado do protótipo, em memória (o reload volta ao começo).
 *
 * Os campos da categoria Demandas, as demandas do quadro e o que o andaime
 * escolhe. As funções daqui são a "leitura da regra" que a proposta pede:
 * a mesma conta serve à tela do campo, ao resumo do Status, ao cabeçalho da
 * coluna, à janela do arrasto e ao formulário do item.
 */
import { CAMPOS_INICIAIS, type CampoMock, type Condicao, DEMANDAS_INICIAIS, type Demanda, type Obrigatoriedade, type Opcao } from './mocks'

export type Tela = 'campos' | 'quadro'
export type Aba = '0' | '1' | '2' | '3' | '4' | '5'

export function useObrigatorioPorOpcao() {
  const tela = useState<Tela>('cop-tela', () => 'campos')
  const campos = useState<CampoMock[]>('cop-campos', () => structuredClone(CAMPOS_INICIAIS))
  const demandas = useState<Demanda[]>('cop-demandas', () => structuredClone(DEMANDAS_INICIAIS))
  /** refId do campo aberto na gaveta; null = gaveta fechada. */
  const gaveta = useState<string | null>('cop-gaveta', () => 'motivo_cancelamento')
  const aba = useState<Aba>('cop-aba', () => '3')
  /** Variante do rótulo da 3ª escolha, testada no andaime. */
  const rotulo = useState<0 | 1 | 2>('cop-rotulo', () => 1)
  const cenario = useState<{ conflito: boolean, renomear: boolean, remover: boolean }>('cop-cenario', () => ({ conflito: false, renomear: false, remover: false }))

  function campo(ref: string | null | undefined) {
    return campos.value.find(c => c.refId === ref)
  }

  /** Campos de opções da categoria, com o Status primeiro. */
  const camposDeOpcoes = computed(() => {
    const lista = campos.value.filter(c => c.type === 'EnlDropdown' || c.type === 'radioButton')
    return [...lista.filter(c => c.refId === 'status'), ...lista.filter(c => c.refId !== 'status')]
  })

  function opcao(campoRef: string, valor: string): Opcao | undefined {
    return campo(campoRef)?.options?.find(o => o.value === valor)
  }

  /** Rótulo de hoje da opção: a regra guarda o valor e lê o rótulo na hora. */
  function rotuloDaOpcao(campoRef: string, valor: string) {
    return opcao(campoRef, valor)?.label
  }

  /** Campos que a opção `valor` de `campoRef` exige. */
  function exigidosPor(campoRef: string, valor: string) {
    return campos.value.filter(c => c.obrigatoriedade.modo === 'opcoes' && c.obrigatoriedade.campo === campoRef && c.obrigatoriedade.valores?.includes(valor))
  }

  function vazio(v: unknown) {
    return v === undefined || v === null || (typeof v === 'string' && v.trim() === '')
  }

  /** O que falta para o item ir para `valor`: os exigidos que estão vazios. */
  function faltando(item: Record<string, unknown>, campoRef: string, valor: string) {
    return exigidosPor(campoRef, valor).filter(c => vazio(item[c.refId]))
  }

  function avaliar(c: Condicao, dados: Record<string, unknown>) {
    const v = dados[c.ref]
    if (c.op === '==') return String(v ?? '') === String(c.value ?? '')
    if (c.op === '!=') return String(v ?? '') !== String(c.value ?? '')
    if (c.op === 'empty') return vazio(v)
    return !vazio(v)
  }

  /** Visibilidade condicional de hoje: OU (qualquer) e E (todas). Sem regra, aparece. */
  function visivel(c: CampoMock, dados: Record<string, unknown>) {
    const ou = c.conditionals?.or ?? []
    const e = c.conditionals?.and ?? []
    return (ou.length === 0 || ou.some(x => avaliar(x, dados))) && (e.length === 0 || e.every(x => avaliar(x, dados)))
  }

  /** Opções marcadas em que a visibilidade esconde o campo (o aviso de conflito). */
  function conflitos(c: CampoMock, regra: Obrigatoriedade = c.obrigatoriedade) {
    if (regra.modo !== 'opcoes' || !regra.campo) return []
    return (regra.valores ?? []).filter(v => opcao(regra.campo!, v) && !visivel(c, { [regra.campo!]: v }))
  }

  /** Valores da regra que não existem mais no campo de opções. */
  function removidas(regra: Obrigatoriedade) {
    if (regra.modo !== 'opcoes' || !regra.campo) return []
    return (regra.valores ?? []).filter(v => !opcao(regra.campo!, v))
  }

  /** O campo é cobrado neste estado do item? (regra nova ou o obrigatório de hoje, se visível) */
  function cobrado(c: CampoMock, dados: Record<string, unknown>) {
    const r = c.obrigatoriedade
    if (r.modo === 'opcoes' && r.campo) return !!r.valores?.includes(String(dados[r.campo] ?? '')) && !!opcao(r.campo, String(dados[r.campo]))
    if (r.modo === 'sempre') return visivel(c, dados)
    return false
  }

  /** Aparece no formulário: visível pela condicional OU cobrado pela regra nova. */
  function aparece(c: CampoMock, dados: Record<string, unknown>) {
    return visivel(c, dados) || (c.obrigatoriedade.modo === 'opcoes' && cobrado(c, dados))
  }

  function salvarCampo(ref: string, mudanca: Partial<CampoMock>) {
    campos.value = campos.value.map(c => c.refId === ref ? { ...c, ...structuredClone(mudanca) } : c)
  }

  /* ---------- cenários do andaime ---------- */

  function aplicarCenario() {
    const base = structuredClone(CAMPOS_INICIAIS)
    const atual = new Map(campos.value.map(c => [c.refId, c]))
    campos.value = base.map((b) => {
      const c = atual.get(b.refId) ?? b
      const novo: CampoMock = { ...c }
      if (b.refId === 'status') {
        novo.options = b.options!
          .filter(o => !(cenario.value.remover && o.value === 'bloqueado'))
          .map(o => o.value === 'cancelado' && cenario.value.renomear ? { ...o, label: 'Descartado' } : o)
      }
      if (b.refId === 'motivo_cancelamento') {
        novo.conditionals = cenario.value.conflito
          ? { or: [{ ref: 'status', op: '==', value: 'bloqueado' }], and: [] }
          : b.conditionals
      }
      return novo
    })
    if (cenario.value.remover) demandas.value = demandas.value.map(d => d.status === 'bloqueado' ? { ...d, status: 'na_fila' } : d)
  }

  function restaurar() {
    cenario.value = { conflito: false, renomear: false, remover: false }
    campos.value = structuredClone(CAMPOS_INICIAIS)
    demandas.value = structuredClone(DEMANDAS_INICIAIS)
  }

  return {
    tela, campos, demandas, gaveta, aba, rotulo, cenario,
    campo, camposDeOpcoes, opcao, rotuloDaOpcao, exigidosPor, faltando, vazio,
    visivel, conflitos, removidas, cobrado, aparece, salvarCampo, aplicarCenario, restaurar,
  }
}
