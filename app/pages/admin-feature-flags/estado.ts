/**
 * Estado em memória do protótipo. Recarregar a página volta tudo ao começo.
 *
 * Cada mudança feita no admin grava 1 registro no histórico (RF301), com o autor da sessão
 * ("Bruna Tavares", inventada). As funções daqui fazem o papel das rotas que o back vai ter.
 */
import {
  flagsIniciais, historicoInicial, listaInicial, workspaces,
} from './mocks'
import type { EstadoNoAmbiente, Flag, Nivel, Registro, WorkspaceNaFlag } from './mocks'

export const AUTORA = 'Bruna Tavares'

function copia<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

export function useFlags() {
  const flags = useState<Flag[]>('aff-flags', () => copia(flagsIniciais))
  const lista = useState<WorkspaceNaFlag[]>('aff-lista', () => copia(listaInicial))
  const historico = useState<Registro[]>('aff-historico', () => copia(historicoInicial))

  function registrar(flagId: number, nivel: Nivel, alvo: string, antes: string | null, depois: string | null) {
    const id = Math.max(0, ...historico.value.map(r => r.id)) + 1
    historico.value.unshift({ id, flagId, quando: new Date().toISOString(), quem: AUTORA, nivel, alvo, antes, depois })
  }

  function flag(id: number) {
    return flags.value.find(f => f.id === id)
  }

  function workspacesDaFlag(flagId: number) {
    return lista.value
      .filter(l => l.flagId === flagId)
      .map(l => ({ ...l, ws: workspaces.find(w => w.id === l.workspaceId)! }))
  }

  function flagsDoWorkspace(workspaceId: number) {
    return lista.value
      .filter(l => l.workspaceId === workspaceId)
      .map(l => ({ ...l, flag: flag(l.flagId)! }))
  }

  /** Salva o formulário da aba Dados e registra no histórico o que mudou no nível do ambiente. */
  function salvar(id: number, patch: Partial<Flag>) {
    const f = flag(id)
    if (!f) return
    if (patch.estado && patch.estado !== f.estado) registrar(id, 'ambiente', 'alvo.estado', `estado.${f.estado}`, `estado.${patch.estado}`)
    if (patch.default_value !== undefined && patch.default_value !== f.default_value) {
      registrar(id, 'ambiente', 'alvo.padrao', f.default_value ? 'ws.ligada' : 'ws.desligada', patch.default_value ? 'ws.ligada' : 'ws.desligada')
    }
    if (patch.virada !== undefined && patch.virada !== f.virada) registrar(id, 'ambiente', 'alvo.virada', f.virada, patch.virada)
    if (patch.porte && patch.porte !== f.porte) registrar(id, 'ambiente', 'alvo.porte', `porte.${f.porte}`, `porte.${patch.porte}`)
    Object.assign(f, patch)
  }

  function mudarEstado(id: number, estado: EstadoNoAmbiente) {
    salvar(id, { estado })
  }

  function incluir(flagId: number, ids: number[], ligada: boolean) {
    for (const workspaceId of ids) {
      if (lista.value.some(l => l.flagId === flagId && l.workspaceId === workspaceId)) continue // RF003
      lista.value.push({ flagId, workspaceId, ligada, incluidoEm: new Date().toISOString(), incluidoPor: AUTORA })
      registrar(flagId, 'workspace', workspaces.find(w => w.id === workspaceId)!.reference, null, ligada ? 'ws.ligada' : 'ws.desligada')
    }
  }

  function trocar(flagId: number, workspaceId: number) {
    const l = lista.value.find(x => x.flagId === flagId && x.workspaceId === workspaceId)
    if (!l) return
    const antes = l.ligada ? 'ws.ligada' : 'ws.desligada'
    l.ligada = !l.ligada
    registrar(flagId, 'workspace', workspaces.find(w => w.id === workspaceId)!.reference, antes, l.ligada ? 'ws.ligada' : 'ws.desligada')
  }

  function tirar(flagId: number, workspaceId: number) {
    const i = lista.value.findIndex(x => x.flagId === flagId && x.workspaceId === workspaceId)
    if (i < 0) return
    const antes = lista.value[i]!.ligada ? 'ws.ligada' : 'ws.desligada'
    lista.value.splice(i, 1)
    registrar(flagId, 'workspace', workspaces.find(w => w.id === workspaceId)!.reference, antes, null)
  }

  function reiniciar() {
    flags.value = copia(flagsIniciais)
    lista.value = copia(listaInicial)
    historico.value = copia(historicoInicial)
  }

  return {
    flags, lista, historico, flag, workspacesDaFlag, flagsDoWorkspace,
    salvar, mudarEstado, incluir, trocar, tirar, reiniciar,
  }
}

/**
 * O que os membros de um workspace da lista recebem, pela ordem da RN903, sem contar o valor forçado
 * de cada usuário (RN903.2), que é por pessoa.
 */
export function valeParaOsMembros(estado: EstadoNoAmbiente, ligadaNaLista: boolean): 'on' | 'off' | 'offAmbiente' {
  if (estado === 'off') return 'offAmbiente'
  return ligadaNaLista ? 'on' : 'off'
}
