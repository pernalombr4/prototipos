/**
 * Configuração do totalizador da raia, como o kanban antigo de itens guarda
 * (campo, operação, casas, rótulo), menos a moeda. Guardada na visualização.
 */
export interface ConfigDoTotalizador {
  ligado: boolean
  campo: 'points'
  operacao: 'sum' | 'count' | 'average' | 'min' | 'max'
  casas: number
  mostrarRotulo: boolean
  rotulo: string
}

/** Proposta: ligado, com soma de pontos. No kanban de itens, o padrão é desligado. */
export const totalizadorPadrao = (): ConfigDoTotalizador => ({ ligado: true, campo: 'points', operacao: 'sum', casas: 0, mostrarRotulo: true, rotulo: '' })
