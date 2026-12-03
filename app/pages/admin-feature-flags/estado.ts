/**
 * Estado em memória do protótipo. Recarregar a página volta tudo ao começo.
 *
 * Cada mudança feita no admin grava 1 registro no histórico (RF301), com o autor da sessão
 * ("Bruna Tavares", inventada). As funções daqui fazem o papel das rotas que o back vai ter.
 */
import {
  flagsIniciais, historicoInicial, listaInicial, workspaces,
} from './mocks'
import type { Flag, Nivel, Niveis, Registro, WorkspaceNaFlag } from './mocks'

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
    if (patch.ambiente !== undefined && patch.ambiente !== f.ambiente) {
      registrar(id, 'ambiente', 'alvo.ambiente', f.ambiente ? 'ambiente.on' : 'ambiente.off', patch.ambiente ? 'ambiente.on' : 'ambiente.off')
    }
    const niveisAntes = niveisDe(f)
    const niveisDepois = niveisDe({ ...f, ...patch })
    if (niveisAntes !== niveisDepois) registrar(id, 'ambiente', 'alvo.niveis', `niveis.${niveisAntes}`, `niveis.${niveisDepois}`)
    /* O valor inicial só conta quando o usuário escolhe. */
    if (patch.default_value !== undefined && patch.default_value !== f.default_value && (patch.porUsuario ?? f.porUsuario)) {
      registrar(id, 'ambiente', 'alvo.padrao', f.default_value ? 'inicial.on' : 'inicial.off', patch.default_value ? 'inicial.on' : 'inicial.off')
    }
    if (patch.virada !== undefined && patch.virada !== f.virada) registrar(id, 'ambiente', 'alvo.virada', f.virada, patch.virada)
    if (patch.porte && patch.porte !== f.porte) registrar(id, 'ambiente', 'alvo.porte', `porte.${f.porte}`, `porte.${patch.porte}`)
    Object.assign(f, patch)
  }

  /** Ligar ou desligar no ambiente pelo menu de 3 pontos. Ligar apaga a data de virada. */
  function mudarAmbiente(id: number, ambiente: boolean) {
    salvar(id, ambiente ? { ambiente, virada: null } : { ambiente })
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
    salvar, mudarAmbiente, incluir, trocar, tirar, reiniciar,
  }
}

export function niveisDe(f: Pick<Flag, 'porWorkspace' | 'porUsuario'>): Niveis {
  if (f.porWorkspace && f.porUsuario) return 'ambos'
  if (f.porWorkspace) return 'workspace'
  if (f.porUsuario) return 'usuario'
  return 'nenhum'
}

export function comNiveis(n: Niveis): Pick<Flag, 'porWorkspace' | 'porUsuario'> {
  return { porWorkspace: n === 'workspace' || n === 'ambos', porUsuario: n === 'usuario' || n === 'ambos' }
}

export type ValeParaOsMembros = 'on' | 'off' | 'usuarioOn' | 'usuarioOff'

/**
 * O que vale para os membros de um workspace, pela ordem da regra de resolução (RN903), sem o valor
 * forçado por usuário na aba Preferências, que é por pessoa e vence tudo:
 * 1. a base é o valor no ambiente;
 * 2. com `porWorkspace` e o workspace na lista, a base é o valor da lista;
 * 3. com `porUsuario` e a base Ligada, cada usuário escolhe (quem não escolheu fica com o valor inicial);
 * 4. senão, vale a base.
 * `listaNaoVale` marca o workspace que está na lista de uma flag que não muda por workspace.
 */
export function valeParaOsMembros(f: Flag, ligadaNaLista?: boolean): { valor: ValeParaOsMembros, listaNaoVale: boolean } {
  const naLista = ligadaNaLista !== undefined
  const base = f.porWorkspace && naLista ? ligadaNaLista : f.ambiente
  const listaNaoVale = naLista && !f.porWorkspace
  if (base && f.porUsuario) return { valor: f.default_value ? 'usuarioOn' : 'usuarioOff', listaNaoVale }
  return { valor: base ? 'on' : 'off', listaNaoVale }
}
