/**
 * Rodada 9: o diagrama da estrutura (categorias, campos e relações).
 *
 * No produto, o diagrama já existe: Configurações > Estrutura > Categorias,
 * aba "Modelo". Ele lê `c-models`, monta um `erDiagram` do Mermaid
 * (`useModelDbUtils().generateERDiagram`) e desenha com o `MermaidDiagram.vue`
 * (zoom, setas, ajustar e baixar). Lido na develop do en-space em 2026-12-22.
 *
 * O protótipo não pode instalar o Mermaid (spec, regra 3: Nuxt UI e mais nada),
 * então desenha a mesma notação (caixa da categoria, linha de relação com pé de
 * galinha) com HTML e SVG. O dev reaproveita o componente do produto e muda o
 * texto que vai para o Mermaid: nome de tela, tipo legível, só as categorias
 * visíveis e os campos só da categoria aberta.
 *
 * O tipo técnico do campo é o do schema `Field` do SDK. O nome legível é o
 * rótulo do tipo no construtor de campos (locales do en-space, 2026-12-22).
 */
import type { Field } from '@be-enlighten/enspace-sdk-schemas'
import type { CasoDeUso } from './mocks'

export type TipoDoCampo = Extract<Field['type'], 'inputText' | 'EnTextArea' | 'EnlNumber' | 'EnCurrency' | 'EnlCalendar' | 'EnlDropdown' | 'inputSwitch' | 'uploadFile' | 'EnRel' | 'EnRelMulti'>

export interface CampoDoDiagrama {
  nome: string
  tipo: TipoDoCampo
  /** Id da categoria de destino, em `EnRel` e `EnRelMulti` (no arquivo de exportação, `config.rel.collection`). */
  destino?: string
}

/** O que pertence à categoria, pelo vínculo do arquivo de exportação. Menus, telas, Spaceflows e modelos de e-mail não têm vínculo com categoria e ficam fora. */
export interface PertenceACategoria {
  formularios: number
  pastas: number
  status: number
  fluxos: number
  relatorios: number
  documentos: number
}

export interface CategoriaDoDiagrama {
  id: string
  nome: string
  icone: string
  campos: CampoDoDiagrama[]
  pertence: PertenceACategoria
}

export const ORDEM_DO_RESUMO: (keyof PertenceACategoria)[] = ['formularios', 'pastas', 'status', 'fluxos', 'relatorios', 'documentos']

/* ------------------------------------------------------------------ *
 * O workspace grande: 45 categorias de uma empresa fictícia.
 * 29 com relação e 16 sem relação nenhuma, na proporção medida no
 * workspace grande de teste (148 categorias, 56 com relação e 92 sem).
 * ------------------------------------------------------------------ */

const tx = (nome: string): CampoDoDiagrama => ({ nome, tipo: 'inputText' })
const tl = (nome: string): CampoDoDiagrama => ({ nome, tipo: 'EnTextArea' })
const nu = (nome: string): CampoDoDiagrama => ({ nome, tipo: 'EnlNumber' })
const mo = (nome: string): CampoDoDiagrama => ({ nome, tipo: 'EnCurrency' })
const dt = (nome: string): CampoDoDiagrama => ({ nome, tipo: 'EnlCalendar' })
const li = (nome: string): CampoDoDiagrama => ({ nome, tipo: 'EnlDropdown' })
const sn = (nome: string): CampoDoDiagrama => ({ nome, tipo: 'inputSwitch' })
const ar = (nome: string): CampoDoDiagrama => ({ nome, tipo: 'uploadFile' })
const re = (nome: string, destino: string): CampoDoDiagrama => ({ nome, tipo: 'EnRel', destino })
const rm = (nome: string, destino: string): CampoDoDiagrama => ({ nome, tipo: 'EnRelMulti', destino })

/** [formulários, pastas, status, fluxos, relatórios, modelos de documento] */
type Resumo = [number, number, number, number, number, number]
const p = ([formularios, pastas, status, fluxos, relatorios, documentos]: Resumo): PertenceACategoria => ({ formularios, pastas, status, fluxos, relatorios, documentos })

const cat = (id: string, nome: string, icone: string, campos: CampoDoDiagrama[], resumo: Resumo): CategoriaDoDiagrama => ({ id, nome, icone, campos, pertence: p(resumo) })

export const categoriasDoWorkspace: CategoriaDoDiagrama[] = [
  // Compras e financeiro
  cat('pedidos', 'Pedidos de compra', 'i-lucide-shopping-cart', [tx('Item'), nu('Quantidade'), re('Fornecedor', 'fornecedores'), re('Centro de custo', 'centros'), li('Aprovador'), mo('Valor total'), dt('Entrega prevista')], [2, 5, 4, 1, 1, 1]),
  cat('fornecedores', 'Fornecedores', 'i-lucide-truck', [tx('Razão social'), tx('CNPJ'), tx('Contato'), li('Avaliação'), ar('Certidões')], [1, 3, 2, 1, 0, 0]),
  cat('cotacoes', 'Cotações', 'i-lucide-scale', [re('Pedido', 'pedidos'), re('Fornecedor', 'fornecedores'), mo('Valor'), dt('Validade')], [1, 1, 3, 0, 0, 0]),
  cat('notas', 'Notas fiscais', 'i-lucide-receipt', [tx('Número'), re('Pedido', 'pedidos'), re('Fornecedor', 'fornecedores'), mo('Valor'), dt('Emissão'), ar('Arquivo da nota')], [1, 2, 3, 1, 1, 0]),
  cat('pagar', 'Contas a pagar', 'i-lucide-wallet', [re('Nota fiscal', 'notas'), re('Centro de custo', 'centros'), dt('Vencimento'), mo('Valor'), sn('Pago')], [1, 1, 4, 1, 2, 0]),
  cat('centros', 'Centros de custo', 'i-lucide-landmark', [tx('Código'), tx('Nome'), li('Responsável')], [1, 0, 0, 0, 1, 0]),
  cat('contratos-forn', 'Contratos de fornecimento', 'i-lucide-file-signature', [re('Fornecedor', 'fornecedores'), mo('Valor anual'), dt('Início'), dt('Fim'), li('Reajuste'), ar('Contrato assinado')], [1, 4, 4, 1, 0, 2]),
  cat('aval-forn', 'Avaliações de fornecedor', 'i-lucide-star', [re('Fornecedor', 'fornecedores'), nu('Nota'), dt('Período'), tl('Comentários')], [1, 0, 2, 0, 1, 0]),

  // Imóveis
  cat('imoveis', 'Imóveis', 'i-lucide-building', [tx('Endereço'), li('Tipo'), nu('Área em m²'), tx('Matrícula')], [1, 3, 2, 0, 0, 0]),
  cat('locacao', 'Contratos de locação', 'i-lucide-key-square', [re('Imóvel', 'imoveis'), re('Locador', 'locadores'), mo('Valor mensal'), li('Índice de reajuste'), dt('Fim da vigência')], [2, 5, 4, 1, 1, 2]),
  cat('locadores', 'Locadores', 'i-lucide-user-round', [tx('Nome'), tx('CPF ou CNPJ'), tx('Contato')], [1, 1, 0, 0, 0, 0]),
  cat('reajustes', 'Reajustes', 'i-lucide-trending-up', [re('Contrato', 'locacao'), li('Índice'), nu('Percentual'), dt('Aplicado em')], [1, 0, 2, 1, 0, 1]),
  cat('vistorias', 'Vistorias', 'i-lucide-clipboard-check', [re('Imóvel', 'imoveis'), dt('Data'), ar('Laudo'), li('Responsável')], [1, 2, 3, 0, 0, 1]),
  cat('manutencoes', 'Manutenções', 'i-lucide-wrench', [re('Imóvel', 'imoveis'), re('Fornecedor', 'fornecedores'), mo('Custo'), dt('Prazo'), tl('Descrição do serviço')], [1, 2, 4, 1, 1, 0]),

  // Atendimento interno
  cat('chamados', 'Chamados internos', 'i-lucide-life-buoy', [li('Solicitante'), tx('Assunto'), li('Prioridade'), re('Equipe', 'equipes'), re('Tipo de chamado', 'tipos-chamado'), rm('Equipamentos afetados', 'equipamentos')], [2, 1, 4, 1, 2, 0]),
  cat('equipes', 'Equipes', 'i-lucide-users-round', [tx('Nome'), li('Líder')], [1, 0, 0, 0, 0, 0]),
  cat('tipos-chamado', 'Tipos de chamado', 'i-lucide-tags', [tx('Nome'), nu('Prazo em horas')], [1, 0, 0, 0, 0, 0]),
  cat('respostas', 'Respostas de chamado', 'i-lucide-message-square', [re('Chamado', 'chamados'), tl('Texto'), ar('Anexo')], [1, 0, 0, 0, 0, 0]),
  cat('satisfacao', 'Pesquisas de satisfação', 'i-lucide-smile', [re('Chamado', 'chamados'), nu('Nota'), tl('Comentário')], [1, 0, 0, 0, 1, 0]),

  // Pessoas
  cat('colaboradores', 'Colaboradores', 'i-lucide-id-card', [tx('Nome'), li('Cargo'), re('Equipe', 'equipes'), dt('Admissão'), li('Gestor')], [2, 4, 3, 1, 1, 2]),
  cat('ferias', 'Férias', 'i-lucide-palmtree', [re('Colaborador', 'colaboradores'), dt('Início'), dt('Volta'), sn('Aprovada')], [1, 0, 3, 1, 1, 0]),
  cat('treinamentos', 'Treinamentos', 'i-lucide-graduation-cap', [tx('Nome'), nu('Carga horária'), sn('Obrigatório')], [1, 1, 0, 0, 0, 0]),
  cat('inscricoes', 'Inscrições em treinamento', 'i-lucide-list-checks', [re('Colaborador', 'colaboradores'), re('Treinamento', 'treinamentos'), dt('Concluído em')], [1, 0, 2, 0, 1, 1]),
  cat('equipamentos', 'Equipamentos', 'i-lucide-laptop', [tx('Patrimônio'), tx('Modelo'), re('Colaborador', 'colaboradores'), dt('Garantia')], [1, 1, 4, 0, 1, 1]),

  // Comercial
  cat('clientes', 'Clientes', 'i-lucide-building-2', [tx('Razão social'), tx('CNPJ'), li('Segmento')], [1, 3, 2, 0, 1, 0]),
  cat('oportunidades', 'Oportunidades', 'i-lucide-target', [re('Cliente', 'clientes'), mo('Valor'), li('Etapa'), dt('Previsão de fechamento')], [1, 1, 5, 1, 2, 0]),
  cat('propostas', 'Propostas', 'i-lucide-file-text', [re('Oportunidade', 'oportunidades'), nu('Versão'), nu('Desconto'), dt('Validade'), ar('Arquivo da proposta')], [1, 2, 4, 1, 0, 2]),
  cat('contratos-cli', 'Contratos de cliente', 'i-lucide-handshake', [re('Cliente', 'clientes'), re('Proposta', 'propostas'), mo('Valor mensal'), dt('Início')], [1, 4, 4, 1, 1, 1]),
  cat('projetos', 'Projetos', 'i-lucide-folder-kanban', [re('Contrato', 'contratos-cli'), li('Gerente'), rm('Equipe envolvida', 'colaboradores'), dt('Entrega')], [2, 5, 5, 1, 2, 1]),

  // Sem relação nenhuma
  cat('feriados', 'Feriados', 'i-lucide-calendar-days', [tx('Nome'), dt('Data'), li('Abrangência')], [1, 0, 0, 0, 0, 0]),
  cat('comunicados', 'Comunicados internos', 'i-lucide-megaphone', [tx('Título'), tl('Texto'), dt('Publicação')], [1, 1, 2, 1, 0, 0]),
  cat('atas', 'Atas de reunião', 'i-lucide-notebook-pen', [tx('Assunto'), dt('Data'), tl('Decisões'), ar('Arquivo da ata')], [1, 2, 0, 0, 0, 1]),
  cat('ideias', 'Ideias e sugestões', 'i-lucide-lightbulb', [tx('Título'), tl('Descrição'), li('Área')], [1, 0, 3, 1, 0, 0]),
  cat('politicas', 'Políticas internas', 'i-lucide-book-open', [tx('Título'), dt('Vigência'), ar('Documento')], [1, 3, 2, 0, 0, 1]),
  cat('links', 'Links úteis', 'i-lucide-link', [tx('Nome'), tx('Endereço')], [1, 0, 0, 0, 0, 0]),
  cat('metas', 'Metas do trimestre', 'i-lucide-flag', [tx('Meta'), nu('Valor esperado'), nu('Valor atingido'), li('Trimestre')], [1, 0, 2, 0, 2, 0]),
  cat('eventos', 'Eventos da empresa', 'i-lucide-party-popper', [tx('Nome'), dt('Data'), tx('Local')], [1, 1, 0, 0, 0, 0]),
  cat('indicadores', 'Indicadores mensais', 'i-lucide-chart-column', [tx('Indicador'), dt('Mês'), nu('Valor')], [1, 0, 0, 0, 3, 0]),
  cat('riscos', 'Riscos', 'i-lucide-triangle-alert', [tx('Risco'), li('Probabilidade'), li('Impacto'), tl('Plano de ação')], [1, 1, 3, 1, 1, 0]),
  cat('auditorias', 'Auditorias internas', 'i-lucide-search-check', [tx('Escopo'), dt('Data'), tl('Achados'), ar('Relatório')], [1, 2, 3, 1, 0, 1]),
  cat('ramais', 'Ramais', 'i-lucide-phone', [tx('Nome'), tx('Ramal')], [1, 0, 0, 0, 0, 0]),
  cat('salas', 'Salas de reunião', 'i-lucide-door-open', [tx('Nome'), nu('Lugares'), sn('Tem projetor')], [1, 0, 0, 0, 0, 0]),
  cat('achados', 'Achados e perdidos', 'i-lucide-package-search', [tx('Objeto'), dt('Encontrado em'), tx('Local')], [1, 0, 2, 0, 0, 0]),
  cat('noticias', 'Notícias do setor', 'i-lucide-newspaper', [tx('Título'), tx('Fonte'), dt('Data')], [1, 0, 0, 0, 0, 0]),
  cat('brindes', 'Estoque de brindes', 'i-lucide-gift', [tx('Brinde'), nu('Quantidade'), li('Evento')], [1, 0, 0, 0, 1, 0]),
]

/* ------------------------------------------------------------------ *
 * O diagrama de um caso de uso, a partir do que o caso traz.
 * O tipo do campo sai do nome (o caso do protótipo só guarda o nome);
 * as relações dos casos do ENSPACE são as de baixo.
 * ------------------------------------------------------------------ */

const RELACOES_DOS_CASOS: Record<string, Record<string, Record<string, string>>> = {
  'cu-contratos': { Aditivos: { 'Contrato de origem': 'Contratos' } },
  'cu-onboarding': { Marcos: { Implantação: 'Implantações' } },
  'cu-pagar': { 'Contas a pagar': { Fornecedor: 'Fornecedores' } },
}

const TIPO_PELO_NOME: [RegExp, TipoDoCampo][] = [
  [/renovação automática/i, 'inputSwitch'],
  [/nota fiscal|comprovante|documentos|certidões|laudo/i, 'uploadFile'],
  [/valor|receita/i, 'EnCurrency'],
  [/data|início|vencimento|prazo|validade|volta|entrada|previs|renovação|garantia|concluído em|fim/i, 'EnlCalendar'],
  [/quantidade|^nota$|versão|desconto|margem/i, 'EnlNumber'],
  [/comentários|justificativa|causa|ação corretiva|poderes|motivo/i, 'EnTextArea'],
  [/prioridade|etapa|fase|tipo|urgência|risco|perfil|plano|equipe|centro de custo|gravidade|origem|cargo|responsável|gestor|aprovador|ciclo/i, 'EnlDropdown'],
]

function tipoPeloNome(nome: string): TipoDoCampo {
  return TIPO_PELO_NOME.find(([re]) => re.test(nome))?.[1] ?? 'inputText'
}

export function diagramaDoCaso(caso: CasoDeUso): CategoriaDoDiagrama[] {
  const relacoes = RELACOES_DOS_CASOS[caso.id] ?? {}
  return caso.categorias.map((c, i) => ({
    id: c.nome,
    nome: c.nome,
    icone: c.icone,
    campos: c.campos.map((nome) => {
      const destino = relacoes[c.nome]?.[nome]
      return destino ? { nome, tipo: 'EnRel' as const, destino } : { nome, tipo: tipoPeloNome(nome) }
    }),
    // Status e o resto vêm do caso inteiro; o protótipo põe na 1ª categoria.
    pertence: i === 0
      ? { formularios: caso.extras?.formularios?.length ?? 0, pastas: caso.extras?.pastas?.length ?? 0, status: caso.status.length, fluxos: caso.extras?.fluxosDaCategoria?.length ?? 0, relatorios: caso.extras?.relatorios?.length ?? 0, documentos: caso.extras?.documentos?.length ?? 0 }
      : { formularios: 0, pastas: 0, status: 0, fluxos: 0, relatorios: 0, documentos: 0 },
  }))
}

/* ------------------------------------------------------------------ *
 * O desenho: posição de cada caixa e de cada linha.
 *
 * No produto, quem posiciona é o Mermaid. Aqui, uma disposição em colunas:
 * a categoria de destino de uma relação fica à esquerda de quem aponta para
 * ela; cada grupo ligado é um bloco; os blocos se arrumam em prateleiras.
 * ------------------------------------------------------------------ */

export const MEDIDA = {
  largura: 260,
  cabecalho: 44,
  resumo: 34,
  linha: 26,
  folga: 8,
  entreColunas: 170,
  entreCaixas: 28,
  entreBlocos: 72,
  larguraDoBloco: 260,
  prateleira: 1500,
}

/** Com mais categorias que isto no desenho, as sem relação vão para um bloco só. */
export const LIMITE_PARA_AGRUPAR = 6

export interface Caixa { id: string, x: number, y: number, h: number }
export interface Linha { de: string, para: string, campo: string, indice: number, multipla: boolean }
export interface BlocoSemRelacao { x: number, y: number, h: number, ids: string[] }
export interface Desenho { caixas: Caixa[], linhas: Linha[], bloco: BlocoSemRelacao | null, largura: number, altura: number }

export function alturaDaCaixa(c: CategoriaDoDiagrama, aberta: boolean) {
  return MEDIDA.cabecalho + MEDIDA.resumo + (aberta ? MEDIDA.folga * 2 + c.campos.length * MEDIDA.linha : 0)
}

export function alturaDoBloco(ids: string[], aberta: CategoriaDoDiagrama | null) {
  return MEDIDA.cabecalho + MEDIDA.folga * 2 + ids.length * MEDIDA.linha + (aberta ? aberta.campos.length * MEDIDA.linha + MEDIDA.folga : 0)
}

export function desenhar(todas: CategoriaDoDiagrama[], visiveis: Set<string>, abertas: Set<string>, agrupar: boolean, abertaNoBloco: string | null): Desenho {
  const porId = new Map(todas.map(c => [c.id, c]))
  const cats = todas.filter(c => visiveis.has(c.id))

  const linhas: Linha[] = []
  for (const c of cats) {
    c.campos.forEach((f, indice) => {
      if (f.destino && f.destino !== c.id && visiveis.has(f.destino))
        linhas.push({ de: c.id, para: f.destino, campo: f.nome, indice, multipla: f.tipo === 'EnRelMulti' })
    })
  }

  const vizinhos = new Map<string, Set<string>>(cats.map(c => [c.id, new Set()]))
  for (const l of linhas) {
    vizinhos.get(l.de)!.add(l.para)
    vizinhos.get(l.para)!.add(l.de)
  }

  const semRelacao = cats.filter(c => !vizinhos.get(c.id)!.size).map(c => c.id)
  const noBloco = agrupar && semRelacao.length > 1 ? semRelacao : []
  const noDesenho = cats.filter(c => !noBloco.includes(c.id))

  // Grupos ligados
  const visto = new Set<string>()
  const grupos: string[][] = []
  for (const c of noDesenho) {
    if (visto.has(c.id)) continue
    const fila = [c.id]
    const grupo: string[] = []
    visto.add(c.id)
    while (fila.length) {
      const id = fila.shift()!
      grupo.push(id)
      for (const v of vizinhos.get(id)!) {
        if (!visto.has(v)) {
          visto.add(v)
          fila.push(v)
        }
      }
    }
    grupos.push(grupo)
  }

  const caixas: Caixa[] = []
  const blocos: { caixas: Caixa[], w: number, h: number }[] = []

  for (const grupo of grupos) {
    const destinos = (id: string) => linhas.filter(l => l.de === id && grupo.includes(l.para)).map(l => l.para)
    const coluna = new Map<string, number>()
    const calcula = (id: string, caminho: Set<string>): number => {
      if (coluna.has(id)) return coluna.get(id)!
      if (caminho.has(id)) return 0
      caminho.add(id)
      const ds = destinos(id)
      const n = ds.length ? 1 + Math.max(...ds.map(d => calcula(d, caminho))) : 0
      caminho.delete(id)
      coluna.set(id, n)
      return n
    }
    grupo.forEach(id => calcula(id, new Set()))

    const colunas: string[][] = []
    for (const id of grupo) (colunas[coluna.get(id)!] ??= []).push(id)
    const ordem = new Map<string, number>()
    colunas.forEach((col, ci) => {
      if (ci === 0) col.sort((a, b) => vizinhos.get(b)!.size - vizinhos.get(a)!.size)
      else {
        const centro = (id: string) => {
          const ds = destinos(id).filter(d => ordem.has(d))
          return ds.length ? ds.reduce((s, d) => s + ordem.get(d)!, 0) / ds.length : 0
        }
        col.sort((a, b) => centro(a) - centro(b))
      }
      col.forEach((id, i) => ordem.set(id, i))
    })

    const alturas = colunas.map(col => col.reduce((s, id) => s + alturaDaCaixa(porId.get(id)!, abertas.has(id)), 0) + (col.length - 1) * MEDIDA.entreCaixas)
    const h = Math.max(...alturas)
    const deste: Caixa[] = []
    colunas.forEach((col, ci) => {
      let y = (h - alturas[ci]!) / 2
      for (const id of col) {
        const ch = alturaDaCaixa(porId.get(id)!, abertas.has(id))
        deste.push({ id, x: ci * (MEDIDA.largura + MEDIDA.entreColunas), y, h: ch })
        y += ch + MEDIDA.entreCaixas
      }
    })
    blocos.push({ caixas: deste, w: colunas.length * MEDIDA.largura + (colunas.length - 1) * MEDIDA.entreColunas, h })
  }

  // Prateleiras: os maiores primeiro, da esquerda para a direita.
  blocos.sort((a, b) => b.caixas.length - a.caixas.length)
  let x = 0
  let y = 0
  let alturaDaPrateleira = 0
  let largura = 0
  for (const b of blocos) {
    if (x > 0 && x + b.w > MEDIDA.prateleira) {
      x = 0
      y += alturaDaPrateleira + MEDIDA.entreBlocos
      alturaDaPrateleira = 0
    }
    for (const c of b.caixas) caixas.push({ ...c, x: c.x + x, y: c.y + y })
    x += b.w + MEDIDA.entreBlocos
    largura = Math.max(largura, x - MEDIDA.entreBlocos)
    alturaDaPrateleira = Math.max(alturaDaPrateleira, b.h)
  }
  let altura = y + alturaDaPrateleira

  let bloco: BlocoSemRelacao | null = null
  if (noBloco.length) {
    const ordenados = [...noBloco].sort((a, b) => porId.get(a)!.nome.localeCompare(porId.get(b)!.nome))
    const h = alturaDoBloco(ordenados, abertaNoBloco ? porId.get(abertaNoBloco) ?? null : null)
    bloco = { x: largura ? largura + MEDIDA.entreBlocos : 0, y: 0, h, ids: ordenados }
    largura = bloco.x + MEDIDA.larguraDoBloco
    altura = Math.max(altura, h)
  }

  return { caixas, linhas, bloco, largura, altura }
}

/** Para a busca: a categoria e as que se ligam a ela, para os 2 lados. */
export function comVizinhas(todas: CategoriaDoDiagrama[], ids: Set<string>) {
  const saida = new Set(ids)
  for (const c of todas) {
    for (const f of c.campos) {
      if (!f.destino) continue
      if (ids.has(c.id)) saida.add(f.destino)
      if (ids.has(f.destino)) saida.add(c.id)
    }
  }
  return saida
}
