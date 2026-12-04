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

  /** `lote` junta os registros de uma ação só (incluir vários workspaces, a lista que sai junto com o nível). */
  function registrar(flagId: number, nivel: Nivel, alvo: string, antes: string | null, depois: string | null, quem = AUTORA, lote?: number) {
    const id = Math.max(0, ...historico.value.map(r => r.id)) + 1
    historico.value.unshift({ id, flagId, quando: new Date().toISOString(), quem, nivel, alvo, antes, depois, ...(lote ? { lote } : {}) })
  }

  function novoLote() {
    return Math.max(0, ...historico.value.map(r => r.lote ?? 0)) + 1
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
    /*
     * Rodada 11: a lista só existe enquanto a flag muda por workspace. Desligar a chave tira todos os
     * workspaces da lista, e cada saída entra no histórico junto com a mudança de nível (mesmo lote).
     */
    const saiDaLista = f.porWorkspace && patch.porWorkspace === false ? lista.value.filter(l => l.flagId === id) : []
    const lote = saiDaLista.length ? novoLote() : undefined
    if (niveisAntes !== niveisDepois) registrar(id, 'ambiente', 'alvo.niveis', `niveis.${niveisAntes}`, `niveis.${niveisDepois}`, AUTORA, lote)
    for (const l of saiDaLista) {
      registrar(id, 'workspace', workspaces.find(w => w.id === l.workspaceId)!.reference, l.ligada ? 'ws.ligada' : 'ws.desligada', null, AUTORA, lote)
    }
    if (saiDaLista.length) lista.value = lista.value.filter(l => l.flagId !== id)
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
    /* Só a flag que muda por workspace tem lista (rodada 11). */
    if (!flag(flagId)?.porWorkspace) return
    const lote = ids.length > 1 ? novoLote() : undefined
    for (const workspaceId of ids) {
      if (lista.value.some(l => l.flagId === flagId && l.workspaceId === workspaceId)) continue // RF003
      lista.value.push({ flagId, workspaceId, ligada, incluidoEm: new Date().toISOString(), incluidoPor: AUTORA })
      registrar(flagId, 'workspace', workspaces.find(w => w.id === workspaceId)!.reference, null, ligada ? 'ws.ligada' : 'ws.desligada', AUTORA, lote)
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
 * Rodada 11: só a flag que muda por workspace tem lista, então não existe mais a lista que não vale.
 */
export function valeParaOsMembros(f: Flag, ligadaNaLista?: boolean): ValeParaOsMembros {
  const base = f.porWorkspace && ligadaNaLista !== undefined ? ligadaNaLista : f.ambiente
  if (base && f.porUsuario) return f.default_value ? 'usuarioOn' : 'usuarioOff'
  return base ? 'on' : 'off'
}
