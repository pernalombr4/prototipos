/**
 * Os tipos da conversa com o Beni no protótipo. A mensagem guarda a chave do texto, não o texto: trocar o idioma no
 * andaime troca a conversa inteira. Só o que a pessoa digita fica como foi escrito.
 */

export type ChaveDePasso = 'lerCategoria' | 'lerCampos' | 'lerCargos' | 'lerFluxo' | 'montarPlano' | 'lerExecucao' | 'compararOpcoes'
export type ChaveDeResposta = 'prazo' | 'gestor' | 'recusado' | 'ajuste' | 'generica' | 'ativado' | 'semPermissao' | 'desfeito'
export type ChaveDePedido = 'explicar' | 'diretoria' | 'prazo' | 'corrigir' | 'compras'

export type EstadoDoBeni = 'normal' | 'erro' | 'semCredito' | 'semPermissao'

export type Anexo = { tipo: 'no', id: string } | { tipo: 'execucao', id: number }

/** O que o pedido muda: cada um tem o seu plano, a sua montagem e o seu resumo. */
export type Pedido = 'criar' | 'diretoria' | 'correcao'

interface Base { id: number }

export type Mensagem = Base & (
  | { tipo: 'usuario', texto?: string, chave?: ChaveDePedido, opcao?: 'financeiro' | 'gestor', anexo?: Anexo }
  | { tipo: 'resposta', chave: ChaveDeResposta }
  | { tipo: 'sobreNo', no: string }
  | { tipo: 'pensando', passos: ChaveDePasso[], feitos: number }
  | { tipo: 'pergunta', escolhida?: 'financeiro' | 'gestor' }
  | { tipo: 'plano', pedido: Pedido, estado: 'aberto' | 'aprovado' | 'recusado', /** nome editado no plano (rodada 4) */ nome?: string }
  | { tipo: 'montagem', pedido: Pedido, passos: string[], feitos: number, estado: 'montando' | 'parado' | 'pronto' }
  | { tipo: 'resumo', pedido: Pedido, nos: number, ligacoes: number, versao?: string, desfeito: boolean }
  | { tipo: 'revisao', pedido: Pedido, nos: string[], decisoes: Record<string, 'aceito' | 'recusado'>, concluida: boolean }
  | { tipo: 'validacao', caixa: string | null, resolvida: boolean }
  | { tipo: 'teste', item: string | null, ramo: 'aprovado' | 'recusado', simulado: boolean }
  | { tipo: 'explicacao' }
  | { tipo: 'diagnostico', aplicado: boolean }
  | { tipo: 'erro', resolvido: boolean }
)

/** Um passo do caminho simulado ou executado: o nó e o que aconteceu nele. */
export interface PassoDoCaminho {
  no: string
  resultado: 'disparado' | 'sim' | 'nao' | 'aprovadoSimulado' | 'recusadoSimulado' | 'naoGravado' | 'naoEnviado' | 'parou' | 'fim'
  tom: 'ok' | 'aviso' | 'neutro'
}
