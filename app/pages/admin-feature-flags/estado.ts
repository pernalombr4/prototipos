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
/** Quem muda o valor no ambiente e a data de virada: o admin de ambientes, acima do en-admin. */
export const ADMIN_DE_AMBIENTES = 'Admin de ambientes'

function copia<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

export function useFlags() {
  const flags = useState<Flag[]>('aff-flags', () => copia(flagsIniciais))
  const lista = useState<WorkspaceNaFlag[]>('aff-lista', () => copia(listaInicial))
  const historico = useState<Registro[]>('aff-historico', () => copia(historicoInicial))

  function registrar(flagId: number, nivel: Nivel, alvo: string, antes: string | null, depois: string | null, quem = AUTORA) {
    const id = Math.max(0, ...historico.value.map(r => r.id)) + 1
    historico.value.unshift({ id, flagId, quando: new Date().toISOString(), quem, nivel, alvo, antes, depois })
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

  /**
   * Salva o formulário da aba Dados e registra no histórico o que mudou. O valor no ambiente e a data
   * de virada não passam por aqui: o en-admin só lê os 2 (ver `chegaDoAdminDeAmbientes`).
   */
  function salvar(id: number, patch: Partial<Flag>) {
    const f = flag(id)
    if (!f) return
    const niveisAntes = niveisDe(f)
    const niveisDepois = niveisDe({ ...f, ...patch })
    if (niveisAntes !== niveisDepois) registrar(id, 'ambiente', 'alvo.niveis', `niveis.${niveisAntes}`, `niveis.${niveisDepois}`)
    /* O valor inicial só conta quando o usuário escolhe. */
    if (patch.default_value !== undefined && patch.default_value !== f.default_value && (patch.porUsuario ?? f.porUsuario)) {
      registrar(id, 'ambiente', 'alvo.padrao', f.default_value ? 'inicial.on' : 'inicial.off', patch.default_value ? 'inicial.on' : 'inicial.off')
    }
    if (patch.porte && patch.porte !== f.porte) registrar(id, 'ambiente', 'alvo.porte', `porte.${f.porte}`, `porte.${patch.porte}`)
    if (patch.tipo && patch.tipo !== f.tipo) registrar(id, 'ambiente', 'alvo.tipo', `tipo.${f.tipo}`, `tipo.${patch.tipo}`)
    for (const [campo, alvo] of [['avisoEm', 'aviso'], ['obrigatoriaEm', 'obrigatoria'], ['sairDoCodigoAte', 'sairDoCodigo']] as const) {
      if (patch[campo] !== undefined && patch[campo] !== f[campo]) registrar(id, 'ambiente', `alvo.${alvo}`, f[campo], patch[campo])
    }
    Object.assign(f, patch)
  }

  /**
   * ANDAIME. Faz o papel do admin de ambientes, que fica acima do en-admin: o valor no ambiente chega
   * pronto, e o en-admin só mostra e registra no histórico. Ligar apaga a data de virada.
   */
  function chegaDoAdminDeAmbientes(id: number, ambiente: boolean) {
    const f = flag(id)
    if (!f || f.ambiente === ambiente) return
    registrar(id, 'ambiente', 'alvo.ambiente', f.ambiente ? 'ambiente.on' : 'ambiente.off', ambiente ? 'ambiente.on' : 'ambiente.off', ADMIN_DE_AMBIENTES)
    f.ambiente = ambiente
    if (ambiente && f.virada) {
      registrar(id, 'ambiente', 'alvo.virada', f.virada, null, ADMIN_DE_AMBIENTES)
      f.virada = null
    }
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
    salvar, chegaDoAdminDeAmbientes, incluir, trocar, tirar, reiniciar,
  }
}

/** Hoje, no fuso de Brasília, em AAAA-MM-DD. */
export function hoje() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' })
}

/** Soma dias a uma data AAAA-MM-DD. */
export function somaDias(dia: string, dias: number) {
  const d = new Date(`${dia}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + dias)
  return d.toISOString().slice(0, 10)
}

export function diasEntre(de: string, ate: string) {
  return Math.round((new Date(`${ate}T12:00:00Z`).getTime() - new Date(`${de}T12:00:00Z`).getTime()) / 86400000)
}

export type SituacaoNoCodigo = 'fora' | 'vencida' | 'prazo' | 'semPrazo' | 'operacao'

/** NOVO (rodada 5): onde a flag está em relação ao código, para a coluna "Sai do código" e o filtro. */
export function situacaoNoCodigo(f: Flag, dia = hoje()): SituacaoNoCodigo {
  if (f.foraDoCodigoEm) return 'fora'
  if (f.tipo === 'operacao') return 'operacao'
  if (!f.sairDoCodigoAte) return 'semPrazo'
  return f.sairDoCodigoAte < dia ? 'vencida' : 'prazo'
}

/**
 * NOVO (rodada 5): o dia em que a flag ligou no ambiente (o D0 da trilha), pelo último registro do
 * histórico que levou o ambiente a Ligada; com o ambiente desligado, a data de virada, se houver.
 */
export function ligaNoAmbienteEm(f: Flag, historico: Registro[]): string | null {
  if (!f.ambiente) return f.virada ? f.virada.slice(0, 10) : null
  const r = historico
    .filter(x => x.flagId === f.id && x.alvo === 'alvo.ambiente' && x.depois === 'ambiente.on')
    .sort((a, b) => b.quando.localeCompare(a.quando))[0]
  return r ? new Date(r.quando).toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' }) : null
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
