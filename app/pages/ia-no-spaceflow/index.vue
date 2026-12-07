<script setup lang="ts">
/**
 * IA no Spaceflow: o Beni constrói, muda, explica e corrige fluxos dentro do editor.
 *
 * A demanda: quem não é técnico não consegue montar fluxo no Spaceflow, e o Beni do editor não sabe que está num fluxo
 * (BRIEFING.md). A pesquisa (PESQUISA.md) mostrou o padrão do mercado: chat ao lado do canvas, plano antes de montar,
 * fluxo que nasce desligado, desfazer por pedido.
 *
 * As 5 jornadas, todas em Configurações › Dados › Spaceflows:
 *  1. Criar com o Beni: "Novo Workflow" › Descrever ao Beni › pergunta › plano › montagem › validar › testar › ativar;
 *  2. Editar por conversa: incluir a Diretoria acima de R$ 50.000, com o que mudou marcado e a versão nova ao salvar;
 *  3. Beni no nó: "Escrever com o Beni" no corpo do e-mail e "Perguntar ao Beni sobre este nó";
 *  4. Explicar este fluxo: os passos acendem os nós no canvas;
 *  5. Corrigir com o Beni: da execução que falhou à correção aplicada e testada.
 *
 * O Beni aqui é roteiro: as respostas são fixas e respondem aos pedidos das jornadas (maquete, DECISOES.md).
 * Tudo em memória. Recarregar volta ao começo.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import ListaDeFluxos from './_ListaDeFluxos.vue'
import NovoFluxo from './_NovoFluxo.vue'
import EditorDoFluxo from './_EditorDoFluxo.vue'
import Canvas from './_Canvas.vue'
import PainelDoBeni from './_PainelDoBeni.vue'
import ModalDoNo from './_ModalDoNo.vue'
import AbaExecucoes from './_AbaExecucoes.vue'
import type { Anexo, ChaveDePasso, ChaveDePedido, ChaveDeResposta, EstadoDoBeni, Mensagem, Pedido } from './conversa'
import type { Grafo, Marca } from './mocks'
import {
  caminhoDoTeste, diferenca, execucoes, fluxosDoWorkspace, grafoAprovacao, grafoComDefeito, grafoComDiretoria,
  grafoVazio, workspace,
} from './mocks'
import { textos } from './textos'

definePageMeta({
  titulo: 'IA no Spaceflow',
  descricao: 'O Beni constrói fluxos no editor: descrever o fluxo ao criar, plano antes de montar, montagem à vista no canvas, o que mudou marcado, validar e testar com 1 item antes de ativar, escrever o e-mail no nó, explicar o fluxo e corrigir a execução que falhou.',
  status: 'em-revisao',
  atualizado: '2026-12-05',
  tela: 'Spaceflows › Novo Workflow, editor do fluxo, chat do Beni e Execuções',
})

const t = useTextos(textos)
const toast = useToast()
const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x))

/* ------------------------------------------------------------------ *
 * ANDAIME: jornada, revisão e estado do Beni. Não é proposta.         *
 * ------------------------------------------------------------------ */
type Jornada = 1 | 2 | 3 | 4 | 5
const jornada = ref<Jornada>(1)
const revisao = ref<'mudanca' | 'no'>('mudanca')
const estado = ref<EstadoDoBeni>('normal')
let erroPendente = false
watch(estado, (e) => { erroPendente = e === 'erro' })

/* ------------------------------------------------------------------ *
 * A tela                                                              *
 * ------------------------------------------------------------------ */
const tela = ref<'lista' | 'editor'>('lista')
const fluxos = ref(clone(fluxosDoWorkspace))
const modalNovo = ref(false)

const fluxo = reactive({
  numero: 2031, nome: 'Aprovação de compras', versao: 'v1.0.0', ativo: true, criadoComBeni: false, novo: false,
  naoSalvo: false, testadoCom: null as string | null, gatilho: 'trigger',
})
const nomeDoFluxo = computed(() => fluxo.nome || t.value.fluxo.novoNome)
const grafo = ref<Grafo>(grafoAprovacao(false))
const pilha = ref<Grafo[]>([])
const ultimaMudanca = ref<Pedido | null>(null)

const visiveis = ref<Set<string> | null>(null)
const marcas = ref<Record<string, Marca>>({})
const ligacoesNovas = ref<string[]>([])
const mostrarMarcas = ref(true)
const destaqueHover = ref<string[]>([])
const simulacao = ref<{ item: string, ramo: 'aprovado' | 'recusado' } | null>(null)
const foco = ref<string | null>(null)

const aba = ref<'editor' | 'execucoes'>('editor')
const execucaoAberta = ref<number | null>(null)
const painelDoFluxo = ref(true)

const caminhoAtual = computed(() => simulacao.value ? caminhoDoTeste(grafo.value, simulacao.value.item, simulacao.value.ramo) : [])
const destaque = computed(() => destaqueHover.value.length ? destaqueHover.value : caminhoAtual.value.map(p => p.no))
const rotulos = computed(() => Object.fromEntries(caminhoAtual.value.map(p => [p.no, { texto: t.value.beni.teste.resultados[p.resultado], tom: p.tom }])))
const pendencias = computed(() => grafo.value.nodes.filter(n => n.data.pendencia))

const trilha = computed(() => {
  const tr = t.value.trilha
  if (tela.value === 'lista') return [tr.configuracoes, tr.dados, tr.spaceflows]
  if (aba.value === 'execucoes' && execucaoAberta.value) return [tr.spaceflows, fluxo.numero, tr.execucoes, execucaoAberta.value]
  return [tr.configuracoes, tr.dados, tr.spaceflows, fluxo.numero]
})

/* ------------------------------------------------------------------ *
 * O Beni                                                              *
 * ------------------------------------------------------------------ */
const beniAberto = ref(false)
const expandido = ref(false)
const modo = ref<'planejar' | 'direto'>('planejar')
const anexo = ref<Anexo | null>(null)
const mensagens = ref<Mensagem[]>([])
const ocupado = ref(false)
const painelBeni = ref<InstanceType<typeof PainelDoBeni> | null>(null)
const soLeitura = computed(() => estado.value === 'semPermissao')

let proximoId = 1
let geracao = 0
const retentativas = new Map<number, () => void>()
let fator = 1

onMounted(() => { fator = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.2 : 1 })

type SemId<T> = T extends unknown ? Omit<T, 'id'> : never
function add(m: SemId<Mensagem>): Mensagem {
  const id = proximoId++
  mensagens.value.push({ ...m, id } as Mensagem)
  return mensagens.value.find(x => x.id === id)!
}
function achar<T extends Mensagem['tipo']>(id: number, tipo: T) {
  const m = mensagens.value.find(x => x.id === id)
  return m && m.tipo === tipo ? m as Extract<Mensagem, { tipo: T }> : null
}
function esperar(ms: number) {
  const g = geracao
  return new Promise<boolean>(resolve => setTimeout(() => resolve(g === geracao), ms * fator))
}
async function pensar(passos: ChaveDePasso[]) {
  const m = add({ tipo: 'pensando', passos, feitos: 0 }) as Extract<Mensagem, { tipo: 'pensando' }>
  for (let i = 0; i < passos.length; i++) {
    if (!await esperar(650)) return false
    m.feitos = i + 1
  }
  return esperar(200)
}
function responder(chave: ChaveDeResposta) {
  add({ tipo: 'resposta', chave })
}
/** Andaime "Erro na próxima resposta": a 1ª resposta falha e "Tentar de novo" refaz o pedido. */
function falhou(refazer: () => void) {
  if (!erroPendente) return false
  erroPendente = false
  const m = add({ tipo: 'erro', resolvido: false })
  retentativas.set(m.id, refazer)
  ocupado.value = false
  return true
}

function limparCanvas() {
  visiveis.value = null
  marcas.value = {}
  ligacoesNovas.value = []
  destaqueHover.value = []
  simulacao.value = null
  foco.value = null
}

/* ---------- 1. Criar com o Beni ---------- */
function abrirComDescricao(texto: string) {
  // Rodada 4: o modal não pede nome; o Beni sugere o nome no plano (t.fluxo.novoNome) e a pessoa edita lá.
  fluxos.value.unshift({ id: 2032, nome: t.value.fluxo.novoNome, descricao: texto.slice(0, 60), status: 'inactive', versao: 'v0.0.1', gatilho: 'manual', criado: '05/12/2026' })
  Object.assign(fluxo, { numero: 2032, nome: '', versao: 'v0.0.1', ativo: false, criadoComBeni: true, novo: true, naoSalvo: false, testadoCom: null, gatilho: 'start' })
  grafo.value = grafoVazio()
  pilha.value = []
  limparCanvas()
  tela.value = 'editor'
  aba.value = 'editor'
  painelDoFluxo.value = true
  mensagens.value = []
  beniAberto.value = true
  const ehSugestao = texto === t.value.novo.sugestoes.compras
  add({ tipo: 'usuario', ...(ehSugestao ? { chave: 'compras' as const } : { texto }) })
  criar()
}
function emBranco(nome: string, descricao = '') {
  fluxos.value.unshift({ id: 2032, nome, descricao: descricao.slice(0, 60), status: 'inactive', versao: 'v0.0.1', gatilho: 'manual', criado: '05/12/2026' })
  Object.assign(fluxo, { numero: 2032, nome, versao: 'v0.0.1', ativo: false, criadoComBeni: false, novo: true, naoSalvo: false, testadoCom: null, gatilho: 'start' })
  grafo.value = grafoVazio()
  pilha.value = []
  limparCanvas()
  mensagens.value = []
  beniAberto.value = false
  tela.value = 'editor'
  aba.value = 'editor'
}
async function criar() {
  ocupado.value = true
  if (falhou(criar)) return
  if (!await pensar(['lerCategoria', 'lerCampos', 'lerCargos'])) return
  add({ tipo: 'pergunta' })
  ocupado.value = false
}
async function escolher(id: number, opcao: 'financeiro' | 'gestor') {
  const m = achar(id, 'pergunta')
  if (!m || m.escolhida === 'financeiro') return
  add({ tipo: 'usuario', opcao })
  if (opcao === 'gestor') {
    ocupado.value = true
    if (!await esperar(700)) return
    responder('gestor')
    ocupado.value = false
    return
  }
  m.escolhida = 'financeiro'
  await planejarOuMontar('criar')
}
async function planejarOuMontar(pedido: Pedido) {
  ocupado.value = true
  if (soLeitura.value) {
    if (!await esperar(600)) return
    responder('semPermissao')
    ocupado.value = false
    return
  }
  if (modo.value === 'planejar') {
    if (!await pensar(['montarPlano'])) return
    add({ tipo: 'plano', pedido, estado: 'aberto' })
    ocupado.value = false
  }
  else await montar(pedido as Exclude<Pedido, 'correcao'>)
}

/* ---------- a montagem, à vista no canvas ---------- */
const ordemDaMontagem: Record<Exclude<Pedido, 'correcao'>, string[]> = {
  criar: ['inicio', 'valor', 'financeiro', 'aprovada', 'avisoAprovada', 'avisoRecusa', 'direto'],
  diretoria: ['valorAlto', 'diretoria'],
}
async function montar(pedido: Exclude<Pedido, 'correcao'>) {
  ocupado.value = true
  const antes = clone(grafo.value)
  pilha.value.push(antes)
  const alvo = pedido === 'criar' ? grafoAprovacao(true) : grafoComDiretoria()
  const dif = diferenca(antes, alvo)
  const ordem = ordemDaMontagem[pedido]
  simulacao.value = null
  destaqueHover.value = []
  visiveis.value = new Set(alvo.nodes.map(n => n.id).filter(id => !ordem.includes(id)))
  grafo.value = alvo
  marcas.value = dif.nos
  ligacoesNovas.value = dif.ligacoes
  mostrarMarcas.value = true
  ultimaMudanca.value = pedido
  const m = add({ tipo: 'montagem', pedido, passos: [...ordem, `ligacoes:${dif.ligacoes.length}`], feitos: 0, estado: 'montando' }) as Extract<Mensagem, { tipo: 'montagem' }>
  await seguirMontagem(m.id)
}
async function seguirMontagem(id: number) {
  const m = achar(id, 'montagem')
  if (!m) return
  ocupado.value = true
  while (m.feitos < m.passos.length) {
    if (!await esperar(520)) return
    if (m.estado !== 'montando') { ocupado.value = false; return }
    const p = m.passos[m.feitos]!
    if (!p.startsWith('ligacoes')) {
      visiveis.value = new Set([...(visiveis.value ?? []), p])
      foco.value = p
    }
    m.feitos++
  }
  m.estado = 'pronto'
  visiveis.value = null
  foco.value = null
  fluxo.naoSalvo = true
  if (!await esperar(250)) return
  const pedido = m.pedido as Exclude<Pedido, 'correcao'>
  if (revisao.value === 'no') {
    add({ tipo: 'revisao', pedido, nos: Object.keys(marcas.value), decisoes: {}, concluida: false })
  }
  else {
    add({ tipo: 'resumo', pedido, nos: Object.keys(marcas.value).length, ligacoes: ligacoesNovas.value.length, versao: proximaVersao(), desfeito: false })
  }
  ocupado.value = false
}
function proximaVersao() {
  const [a, b, c] = fluxo.versao.replace('v', '').split('.').map(Number) as [number, number, number]
  return ultimaMudanca.value === 'correcao' ? `v${a}.${b}.${c + 1}` : `v${a}.${b + 1}.0`
}
function voltar(id: number) {
  const anterior = pilha.value.pop()
  if (!anterior) return
  geracao++
  grafo.value = anterior
  limparCanvas()
  fluxo.naoSalvo = false
  const r = achar(id, 'resumo')
  if (r) r.desfeito = true
  const mo = achar(id, 'montagem')
  if (mo) mo.estado = 'pronto'
  ocupado.value = false
  responder('desfeito')
}

/* ---------- validar, testar e ativar ---------- */
async function validar() {
  ocupado.value = true
  if (!await esperar(500)) return
  add({ tipo: 'validacao', caixa: null, resolvida: pendencias.value.length === 0 })
  ocupado.value = false
}
function aplicarCaixa(id: number, caixa: string) {
  atualizarNo('avisoRecusa', { caixa })
  const m = achar(id, 'validacao')
  if (m) { m.caixa = caixa; m.resolvida = true }
}
function atualizarNo(noId: string, config: Record<string, string>) {
  grafo.value = {
    ...grafo.value,
    nodes: grafo.value.nodes.map((n) => {
      if (n.id !== noId) return n
      const novo = { ...n, data: { ...n.data, config: { ...n.data.config, ...config } } }
      if (n.type === 'email' && novo.data.config.caixa) delete novo.data.pendencia
      return novo
    }),
  }
  fluxo.naoSalvo = true
}
function testar(itemInicial: string | null = null) {
  add({ tipo: 'teste', item: itemInicial, ramo: 'aprovado', simulado: !!itemInicial })
  if (itemInicial) {
    simulacao.value = { item: itemInicial, ramo: 'aprovado' }
    fluxo.testadoCom = itemInicial
  }
}
const confirmarAtivacao = ref(false)
function pedirAtivacao() {
  if (soLeitura.value) return
  confirmarAtivacao.value = true
}
function ativar() {
  fluxo.ativo = true
  confirmarAtivacao.value = false
  const f = fluxos.value.find(x => x.id === fluxo.numero)
  if (f) f.status = 'active'
  if (beniAberto.value) responder('ativado')
  else toast.add({ title: t.value.beni.respostas.ativado, icon: 'i-lucide-power', color: 'success' })
}
function alternarAtivo(v: boolean) {
  if (v) pedirAtivacao()
  else {
    fluxo.ativo = false
    const f = fluxos.value.find(x => x.id === fluxo.numero)
    if (f) f.status = 'inactive'
  }
}
function verPendencia() {
  confirmarAtivacao.value = false
  const p = pendencias.value[0]
  if (p) { foco.value = p.id; abrirNo(p.id) }
}

/* ---------- 2. Editar, 4. Explicar e perguntar ---------- */
async function pedirDiretoria() {
  ocupado.value = true
  if (falhou(pedirDiretoria)) return
  if (!await pensar(['lerFluxo', 'lerCargos'])) return
  await planejarOuMontar('diretoria')
}
async function explicarCorpo() {
  ocupado.value = true
  if (falhou(explicarCorpo)) return
  if (!await pensar(['lerFluxo'])) return
  add({ tipo: 'explicacao' })
  ocupado.value = false
}
async function prazo() {
  ocupado.value = true
  if (falhou(prazo)) return
  if (!await pensar(['lerFluxo'])) return
  responder('prazo')
  ocupado.value = false
}
function explicar() {
  beniAberto.value = true
  aba.value = 'editor'
  add({ tipo: 'usuario', chave: 'explicar' })
  explicarCorpo()
}
function sugestao(chave: string) {
  if (chave === 'compras') {
    add({ tipo: 'usuario', chave: 'compras' })
    fluxo.criadoComBeni = true
    criar()
    return
  }
  add({ tipo: 'usuario', chave: chave as ChaveDePedido })
  if (chave === 'explicar') explicarCorpo()
  else if (chave === 'diretoria') pedirDiretoria()
  else if (chave === 'prazo') prazo()
}
const sugestoes = computed(() => {
  const s = t.value.beni.sugestoes
  if (grafo.value.nodes.length <= 2) return [{ chave: 'compras', rotulo: s.compras }]
  const lista = [{ chave: 'explicar', rotulo: s.explicar }]
  if (!grafo.value.nodes.some(n => n.id === 'diretoria')) lista.push({ chave: 'diretoria', rotulo: s.diretoria })
  lista.push({ chave: 'prazo', rotulo: s.prazo })
  return lista
})

/* ---------- o que a pessoa digita ---------- */
async function enviar(texto: string) {
  const a = anexo.value
  anexo.value = null
  add({ tipo: 'usuario', texto, ...(a ? { anexo: a } : {}) })
  const planoAberto = mensagens.value.some(m => m.tipo === 'plano' && m.estado === 'aberto')
  const perguntaAberta = mensagens.value.find(m => m.tipo === 'pergunta' && !m.escolhida)
  if (planoAberto) { ocupado.value = true; if (await esperar(600)) { responder('ajuste'); ocupado.value = false } return }
  if (perguntaAberta && /financ|finanz/i.test(texto)) { const m = perguntaAberta as Extract<Mensagem, { tipo: 'pergunta' }>; m.escolhida = 'financeiro'; await planejarOuMontar('criar'); return }
  if (/diretoria|director|board|direcci|50/i.test(texto) && grafo.value.nodes.some(n => n.id === 'financeiro') && !grafo.value.nodes.some(n => n.id === 'diretoria')) return pedirDiretoria()
  if (/expli/i.test(texto)) return explicarCorpo()
  if (/prazo|deadline|plazo|respond|tempo|demora|time|tiempo|long/i.test(texto)) return prazo()
  if (/compr|purchas/i.test(texto) && grafo.value.nodes.length <= 2) { fluxo.criadoComBeni = true; return criar() }
  if ((a?.tipo === 'execucao' || /corrig|fix|correg|falh|fail|erro|error/i.test(texto)) && grafo.value.nodes.some(n => n.data.config?.valor === 'Aprovado')) return diagnosticar()
  const fora = async () => {
    ocupado.value = true
    if (falhou(fora)) return
    if (!await esperar(600)) return
    if (a?.tipo === 'no') add({ tipo: 'sobreNo', no: a.id })
    else responder('generica')
    ocupado.value = false
  }
  return fora()
}

/* ---------- 5. Corrigir com o Beni ---------- */
function corrigir(execId: number) {
  aba.value = 'editor'
  execucaoAberta.value = null
  beniAberto.value = true
  add({ tipo: 'usuario', chave: 'corrigir', anexo: { tipo: 'execucao', id: execId } })
  diagnosticar()
}
async function diagnosticar() {
  ocupado.value = true
  if (falhou(diagnosticar)) return
  if (!await pensar(['lerExecucao', 'lerFluxo', 'compararOpcoes'])) return
  add({ tipo: 'diagnostico', aplicado: false })
  foco.value = 'aprovada'
  destaqueHover.value = ['aprovada']
  ocupado.value = false
}
async function aplicarCorrecao(id: number) {
  const m = achar(id, 'diagnostico')
  if (!m) return
  pilha.value.push(clone(grafo.value))
  grafo.value = grafoAprovacao(false)
  marcas.value = { aprovada: 'alterado' }
  ligacoesNovas.value = []
  mostrarMarcas.value = true
  destaqueHover.value = []
  ultimaMudanca.value = 'correcao'
  m.aplicado = true
  fluxo.naoSalvo = true
  ocupado.value = true
  if (!await esperar(400)) return
  add({ tipo: 'resumo', pedido: 'correcao', nos: 1, ligacoes: 0, versao: proximaVersao(), desfeito: false })
  ocupado.value = false
}

/* ---------- as ações das mensagens ---------- */
function acao(id: number, nome: string, valor?: unknown) {
  if (nome === 'responder') return escolher(id, valor as 'financeiro' | 'gestor')
  if (nome === 'aprovarPlano') {
    const p = achar(id, 'plano')
    if (p) {
      p.estado = 'aprovado'
      if (p.pedido === 'criar' && p.nome?.trim()) {
        fluxo.nome = p.nome.trim()
        const item = fluxos.value.find(f => f.id === 2032)
        if (item) item.nome = fluxo.nome
      }
      montar(p.pedido as Exclude<Pedido, 'correcao'>)
    }
    return
  }
  if (nome === 'nomear') {
    const p = achar(id, 'plano')
    if (p) p.nome = valor as string
    return
  }
  if (nome === 'ajustarPlano') return painelBeni.value?.focar(t.value.beni.plano.ajustePrefixo)
  if (nome === 'recusarPlano') {
    const p = achar(id, 'plano')
    if (p) { p.estado = 'recusado'; responder('recusado') }
    return
  }
  if (nome === 'parar') { const m = achar(id, 'montagem'); if (m) m.estado = 'parado'; ocupado.value = false; return }
  if (nome === 'continuar') { const m = achar(id, 'montagem'); if (m) { m.estado = 'montando'; seguirMontagem(id) } return }
  if (nome === 'voltar') return voltar(id)
  if (nome === 'alternarMarcas') { mostrarMarcas.value = !mostrarMarcas.value; return }
  if (nome === 'validar') return validar()
  if (nome === 'testar') {
    const r = achar(id, 'resumo')
    return testar(r?.pedido === 'correcao' ? 'SC-0418' : null)
  }
  if (nome === 'abrirNo') { foco.value = valor as string; return abrirNo(valor as string) }
  if (nome === 'aplicarCaixa') return aplicarCaixa(id, valor as string)
  if (nome === 'escolherItem') {
    const m = achar(id, 'teste')
    if (m) { m.item = valor as string; m.simulado = false; simulacao.value = null }
    return
  }
  if (nome === 'simular') {
    const m = achar(id, 'teste')
    if (m?.item) { m.simulado = true; simulacao.value = { item: m.item, ramo: m.ramo }; fluxo.testadoCom = m.item }
    return
  }
  if (nome === 'ramo') {
    const m = achar(id, 'teste')
    if (m) { m.ramo = valor as 'aprovado' | 'recusado'; if (m.simulado && m.item) simulacao.value = { item: m.item, ramo: m.ramo } }
    return
  }
  if (nome === 'ativar') return pedirAtivacao()
  if (nome === 'aplicarCorrecao') return aplicarCorrecao(id)
  if (nome === 'tentarDeNovo') {
    const m = achar(id, 'erro')
    if (m) { m.resolvido = true; retentativas.get(id)?.() }
    return
  }
  /* revisão nó a nó */
  const r = achar(id, 'revisao')
  if (!r) return
  if (nome === 'decidir') {
    const { id: noId, decisao } = valor as { id: string, decisao: 'aceito' | 'recusado' }
    r.decisoes[noId] = decisao
    if (decisao === 'recusado') removerNo(noId)
  }
  if (nome === 'aceitarTodos') r.nos.forEach((n) => { if (!r.decisoes[n]) r.decisoes[n] = 'aceito' })
  if (nome === 'concluirRevisao') {
    r.nos.forEach((n) => { if (!r.decisoes[n]) r.decisoes[n] = 'aceito' })
    r.concluida = true
    destaqueHover.value = []
    foco.value = grafo.value.nodes.find(n => !grafo.value.edges.some(e => e.target === n.id))?.id ?? null
  }
}
/** Tira o nó recusado e religa: o que entrava nele passa a ir para onde a 1ª saída dele ia. O fluxo não fica com saída solta. */
function removerNo(noId: string) {
  const saida = grafo.value.edges.find(e => e.source === noId)?.target
  const restantes = grafo.value.edges.filter(e => e.source !== noId && e.target !== noId)
  const religadas = saida
    ? grafo.value.edges.filter(e => e.target === noId).map(e => ({ ...e, id: `${e.source}-${e.sourceHandle ?? 'out'}-${saida}`, target: saida }))
    : []
  grafo.value = {
    nodes: grafo.value.nodes.filter(n => n.id !== noId),
    edges: [...restantes, ...religadas.filter(r => !restantes.some(e => e.id === r.id))],
  }
  ligacoesNovas.value = [...ligacoesNovas.value, ...religadas.map(r => r.id)]
  const { [noId]: _, ...resto } = marcas.value
  marcas.value = resto
}

/* ---------- modal do nó ---------- */
const noAberto = ref<string | null>(null)
const modalNo = ref(false)
const noDoModal = computed(() => grafo.value.nodes.find(n => n.id === noAberto.value) ?? null)
function abrirNo(id: string) {
  noAberto.value = id
  modalNo.value = true
}
function perguntarSobreNo(id: string) {
  beniAberto.value = true
  anexo.value = { tipo: 'no', id }
  nextTick(() => painelBeni.value?.focar())
}

/* ---------- salvar e o resto do editor ---------- */
function salvar() {
  if (!fluxo.naoSalvo) {
    toast.add({ title: t.value.editor.nadaASalvar, icon: 'i-lucide-info', color: 'neutral' })
    return
  }
  fluxo.versao = proximaVersao()
  fluxo.naoSalvo = false
  marcas.value = {}
  ligacoesNovas.value = []
  const f = fluxos.value.find(x => x.id === fluxo.numero)
  if (f) f.versao = fluxo.versao
  toast.add({ title: t.value.editor.salvo(fluxo.versao), icon: 'i-lucide-save', color: 'success' })
}
function abrirDaLista(id: number) {
  if (id === 2031) return iniciar(2)
  if (id === fluxo.numero && fluxo.novo) { tela.value = 'editor'; return }
  toast.add({ title: t.value.lista.foraDoRoteiro, icon: 'i-lucide-info', color: 'neutral' })
}
function alternarBeni() {
  beniAberto.value = !beniAberto.value
  if (!beniAberto.value) { destaqueHover.value = []; simulacao.value = null }
}
function novaConversa() {
  geracao++
  mensagens.value = []
  anexo.value = null
  ocupado.value = false
  destaqueHover.value = []
  simulacao.value = null
}

/* ------------------------------------------------------------------ *
 * As jornadas do andaime                                              *
 * ------------------------------------------------------------------ */
function abrirAprovacao(g: Grafo) {
  Object.assign(fluxo, { numero: 2031, nome: 'Aprovação de compras', versao: 'v1.0.0', ativo: true, criadoComBeni: false, novo: false, naoSalvo: false, testadoCom: null, gatilho: 'trigger' })
  grafo.value = g
  tela.value = 'editor'
}
function iniciar(j: Jornada) {
  geracao++
  jornada.value = j
  erroPendente = estado.value === 'erro'
  ocupado.value = false
  modalNovo.value = false
  modalNo.value = false
  confirmarAtivacao.value = false
  mensagens.value = []
  anexo.value = null
  pilha.value = []
  ultimaMudanca.value = null
  limparCanvas()
  aba.value = 'editor'
  execucaoAberta.value = null
  painelDoFluxo.value = true
  expandido.value = false
  beniAberto.value = false
  fluxos.value = clone(fluxosDoWorkspace)

  if (j === 1) { tela.value = 'lista'; return }
  if (j === 5) {
    abrirAprovacao(grafoComDefeito())
    aba.value = 'execucoes'
    execucaoAberta.value = 1284
    return
  }
  abrirAprovacao(grafoAprovacao(false))
  if (j === 2) beniAberto.value = true
  if (j === 3) nextTick(() => abrirNo('avisoAprovada'))
  if (j === 4) nextTick(explicar)
}
function reiniciar() { iniciar(jornada.value) }

const jornadas = [
  { v: 1, r: '1. Criar com o Beni' },
  { v: 2, r: '2. Editar por conversa' },
  { v: 3, r: '3. Beni no nó' },
  { v: 4, r: '4. Explicar' },
  { v: 5, r: '5. Corrigir falha' },
] as const
const estados = [
  { value: 'normal', label: 'Beni normal' },
  { value: 'erro', label: 'Erro na próxima resposta' },
  { value: 'semCredito', label: 'Sem crédito de IA' },
  { value: 'semPermissao', label: 'Sem permissão de editar' },
]
</script>

<template>
  <div>
    <CascaDoEnspace :t="t" :workspace="workspace.nome" :slug="workspace.slug" ativo="spaceflow" :trilha="trilha">
      <div class="flex min-h-0 flex-1 flex-col pb-[5.5rem] lg:pb-14">
        <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <ListaDeFluxos v-if="tela === 'lista'" key="lista" :t="t" :fluxos="fluxos" @novo="modalNovo = true" @abrir="abrirDaLista" />

          <EditorDoFluxo
            v-else
            key="editor"
            v-model:aba="aba"
            v-model:painel="painelDoFluxo"
            :t="t"
            :nome="nomeDoFluxo"
            :numero="fluxo.numero"
            :versao="fluxo.versao"
            :ativo="fluxo.ativo"
            :criado-com-beni="fluxo.criadoComBeni"
            :gatilho="fluxo.gatilho"
            :novo="fluxo.novo"
            :nao-salvo="fluxo.naoSalvo"
            :beni-aberto="beniAberto"
            :so-leitura="soLeitura"
            @alternar-ativo="alternarAtivo"
            @explicar="explicar"
            @salvar="salvar"
            @abrir-beni="alternarBeni"
            @paleta="toast.add({ title: t.editor.paletaFora, icon: 'i-lucide-info', color: 'neutral' })"
          >
            <Canvas
              :t="t"
              :grafo="grafo"
              :visiveis="visiveis"
              :marcas="mostrarMarcas ? marcas : {}"
              :ligacoes-novas="mostrarMarcas ? ligacoesNovas : []"
              :destaque="destaque"
              :rotulos="rotulos"
              :foco="foco"
              @abrir="abrirNo"
            />
            <template #execucoes>
              <AbaExecucoes v-model:aberta="execucaoAberta" :t="t" :execucoes="execucoes" :grafo="grafo" :versao="fluxo.versao" :estado="estado" @corrigir="corrigir" />
            </template>
            <template #beni>
              <Transition enter-active-class="transition-[opacity,transform] duration-250 ease-out" enter-from-class="translate-x-4 opacity-0" leave-active-class="transition duration-150" leave-to-class="translate-x-4 opacity-0">
                <PainelDoBeni
                  v-if="beniAberto"
                  ref="painelBeni"
                  v-model:modo="modo"
                  v-model:expandido="expandido"
                  v-model:anexo="anexo"
                  :t="t"
                  :mensagens="mensagens"
                  :grafo="grafo"
                  :estado="estado"
                  :ocupado="ocupado"
                  :mostrar-marcas="mostrarMarcas"
                  :fluxo-ativo="fluxo.ativo"
                  :sugestoes="sugestoes"
                  @enviar="enviar"
                  @sugestao="sugestao"
                  @acao="acao"
                  @destacar="ids => (destaqueHover = ids)"
                  @fechar="alternarBeni"
                  @nova-conversa="novaConversa"
                />
              </Transition>
            </template>
          </EditorDoFluxo>
        </Transition>
      </div>
    </CascaDoEnspace>

    <NovoFluxo v-model:open="modalNovo" v-model:modo="modo" :t="t" :estado="estado" @continuar="abrirComDescricao" @em-branco="emBranco" />
    <ModalDoNo v-model:open="modalNo" :t="t" :no="noDoModal" :estado="estado" @perguntar="perguntarSobreNo" @salvar="atualizarNo" />

    <!-- PROPOSTA: confirmar antes de ativar; com pendência, a ativação fica presa -->
    <UModal v-model:open="confirmarAtivacao" :title="t.ativar.titulo" :ui="{ content: 'sm:max-w-md' }">
      <template #body>
        <div class="space-y-3 text-sm">
          <UAlert v-if="pendencias.length" color="warning" variant="subtle" icon="i-lucide-circle-alert" :title="t.ativar.bloqueado(pendencias.length)" />
          <template v-else>
            <p class="text-default">{{ t.ativar.texto }}</p>
            <p class="flex items-center gap-1.5" :class="fluxo.testadoCom ? 'text-default' : 'text-muted'">
              <UIcon :name="fluxo.testadoCom ? 'i-lucide-flask-conical' : 'i-lucide-circle-dashed'" class="size-4 shrink-0" :class="fluxo.testadoCom ? 'text-success' : ''" />
              {{ fluxo.testadoCom ? t.ativar.testado(fluxo.testadoCom) : t.ativar.naoTestado }}
            </p>
          </template>
        </div>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.ativar.cancelar" color="neutral" variant="ghost" @click="confirmarAtivacao = false" />
          <UButton v-if="pendencias.length" :label="t.ativar.verPendencia" icon="i-lucide-locate" @click="verPendencia" />
          <UButton v-else :label="t.ativar.confirmar" icon="i-lucide-power" @click="ativar" />
        </div>
      </template>
    </UModal>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-2.5">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo · jornada</span>
        <UButton
          v-for="j in jornadas"
          :key="j.v"
          :label="j.r"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="jornada === j.v ? 'primary' : 'neutral'"
          :variant="jornada === j.v ? 'solid' : 'subtle'"
          @click="iniciar(j.v)"
        />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <span class="text-xs text-muted">Revisão</span>
        <UButton
          v-for="o in ([{ v: 'mudanca', r: 'Por mudança' }, { v: 'no', r: 'Nó a nó' }] as const)"
          :key="o.v"
          :label="o.r"
          size="xs"
          :color="revisao === o.v ? 'primary' : 'neutral'"
          :variant="revisao === o.v ? 'solid' : 'subtle'"
          @click="revisao = o.v"
        />
        <USelect v-model="estado" :items="estados" size="xs" class="w-52" aria-label="Estado do Beni" />
        <UButton label="Reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/ia-no-spaceflow"
          />
        </span>
      </div>
    </div>
  </div>
</template>
