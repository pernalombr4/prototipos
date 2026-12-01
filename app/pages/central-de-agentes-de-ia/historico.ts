/**
 * PROPOSTA (rodada 6): o histórico do agente.
 *
 * Salvar continua gravando direto, como hoje (decisão da rodada 2: sem
 * rascunho e sem publicar). Cada salvamento vira uma versão numerada, com
 * autor, data e o que mudou, campo a campo. Restaurar grava a configuração de
 * uma versão antiga como versão nova: nada se apaga do histórico.
 *
 * Restaurar a versão N desfaz, da mais nova para a mais velha, as mudanças das
 * versões acima de N (cada mudança guarda o valor de antes e o de depois).
 */
import { agentes, type Agente } from './mocks'

const copia = <T>(x: T): T => JSON.parse(JSON.stringify(x))

/** Os campos do cadastro que o histórico acompanha. */
export const CAMPOS = [
  'name', 'description', 'instructions', 'role', 'approach', 'rules', 'writing_style', 'status', 'cor',
  'model', 'modelosPermitidos', 'ferramentas', 'arquivos', 'skills', 'usarDoWorkspace', 'acesso', 'acessoAlvos', 'editores', 'sugestoes',
] as const
export type Campo = typeof CAMPOS[number]

export interface Mudanca { campo: Campo, antes: unknown, depois: unknown }

export interface Versao {
  numero: number
  /** AAAA-MM-DD HH:mm */
  quando: string
  autor: number
  mudancas: Mudanca[]
  criacao?: boolean
  /** A versão que esta restaurou. */
  restaurouDe?: number
}

/** O que mudou entre 2 configurações do agente. */
export function diferencas(antes: Agente, depois: Agente): Mudanca[] {
  return CAMPOS
    .filter(c => JSON.stringify(antes[c]) !== JSON.stringify(depois[c]))
    .map(c => ({ campo: c, antes: copia(antes[c]), depois: copia(depois[c]) }))
}

/** A configuração do agente na versão `n`, a partir da atual. */
export function configuracaoNaVersao(atual: Agente, versoes: Versao[], n: number): Agente {
  const r = copia(atual) as unknown as Record<Campo, unknown>
  for (const v of [...versoes].filter(x => x.numero > n).sort((a, b) => b.numero - a.numero)) {
    for (const m of v.mudancas) r[m.campo] = copia(m.antes)
  }
  return r as unknown as Agente
}

/* ─────────────── Exemplo: o que já aconteceu com cada agente ─────────────── */

const oficios = agentes.find(a => a.slug === 'respostas-a-oficios')!
const triagem = agentes.find(a => a.slug === 'triagem-de-chamados')!
const semFerramenta = (f: Record<string, string>, slug: string) => Object.fromEntries(Object.entries(f).filter(([k]) => k !== slug))

const historicoInicial: Record<string, Versao[]> = {
  'respostas-a-oficios': [
    { numero: 1, quando: '2026-09-02 10:14', autor: 1, criacao: true, mudancas: [] },
    { numero: 2, quando: '2026-09-10 16:40', autor: 1, mudancas: [
      { campo: 'sugestoes', antes: [], depois: copia(oficios.sugestoes) },
    ] },
    { numero: 3, quando: '2026-09-18 09:05', autor: 4, mudancas: [
      { campo: 'modelosPermitidos', antes: ['anthropic/claude-sonnet-5.5'], depois: copia(oficios.modelosPermitidos) },
    ] },
    { numero: 4, quando: '2026-10-05 11:22', autor: 1, mudancas: [
      { campo: 'ferramentas', antes: semFerramenta(oficios.ferramentas, 'legalLookupCase'), depois: copia(oficios.ferramentas) },
    ] },
    { numero: 5, quando: '2026-10-21 15:48', autor: 4, mudancas: [
      { campo: 'approach', antes: 'Monta a minuta direto e pergunta só o que faltar.', depois: oficios.approach },
    ] },
    { numero: 6, quando: '2026-11-03 14:02', autor: 1, mudancas: [
      { campo: 'arquivos', antes: ['a1'], depois: copia(oficios.arquivos) },
    ] },
    { numero: 7, quando: '2026-11-16 09:31', autor: 1, mudancas: [
      { campo: 'rules', antes: [
        'Nunca complete vara, comarca, partes ou processo de memória: releia o ofício.',
        'Use só os modelos de resposta S1 a S6; sem modelo para o caso, diga isso e peça o texto.',
        'Não envie e-mail sem o analista pedir.',
      ], depois: copia(oficios.rules) },
    ] },
  ],
  'triagem-de-chamados': [
    { numero: 1, quando: '2026-08-19 08:50', autor: 2, criacao: true, mudancas: [] },
    { numero: 2, quando: '2026-10-14 17:12', autor: 2, mudancas: [
      { campo: 'model', antes: 'anthropic/claude-haiku-5.5', depois: triagem.model },
    ] },
    { numero: 3, quando: '2026-11-08 10:37', autor: 2, mudancas: [
      { campo: 'rules', antes: [], depois: copia(triagem.rules) },
      { campo: 'writing_style', antes: 'professional', depois: triagem.writing_style },
    ] },
  ],
}

/** Agente sem histórico de exemplo nasce com a versão 1, a criação. */
for (const a of agentes) {
  historicoInicial[a.slug] ??= [{ numero: 1, quando: `${a.atualizadoEm} 10:00`, autor: a.dono, criacao: true, mudancas: [] }]
}

export function useHistorico() {
  return useState<Record<string, Versao[]>>('cda-historico', () => copia(historicoInicial))
}

/** A versão atual (a de número maior). */
export const versaoAtual = (versoes: Versao[] | undefined) => versoes?.reduce((m, v) => (v.numero > m.numero ? v : m), versoes[0]!)
