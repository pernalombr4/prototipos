<script setup lang="ts">
/**
 * Protótipo: base de conhecimento universal do workspace.
 *
 * Telas: lista de bases, tela da base (entradas e Onde é usada), entrada na gaveta, Configurar, busca da base, Perguntar ao BENI,
 * Importar e o Spaceflow com o nó Base de conhecimento e o gatilho de entrada. Tudo em memória; nada vai ao ENSPACE.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import TelaBases from './_TelaBases.vue'
import TelaDaBase from './_TelaDaBase.vue'
import Entrada from './_Entrada.vue'
import ConfigDaBase from './_ConfigDaBase.vue'
import PainelDoBeni from './_PainelDoBeni.vue'
import BuscaDaBase from './_BuscaDaBase.vue'
import Importar from './_Importar.vue'
import GavetaLateral from './_GavetaLateral.vue'
import EditorDoSpaceflow from './_EditorDoSpaceflow.vue'
import ModalDoNo from './_ModalDoNo.vue'
import TelaSistema from './_TelaSistema.vue'
import Ajuda from './_Ajuda.vue'
import type { Base, ConfigDoGatilho, ConfigDoNo, Entrada as TipoEntrada, Perfil } from './mocks'
import { HOJE, bases, entradas, membros, nivelDe, novoId, perfis, reiniciarDados, usos, workspace } from './mocks'
import { textos } from './textos'

definePageMeta({
  titulo: 'Base de conhecimento universal',
  descricao: 'Várias bases por workspace, com coleções, campos, anexos, validade e versões; a entrada na tela do item do produto; a base usada pelos agentes de IA e pelo Spaceflow, com nó e gatilho próprios; busca da base com Perguntar ao BENI; importação de categoria, planilha, arquivos e da tela antiga de perguntas.',
  status: 'em-revisao',
  atualizado: '2026-12-11',
  tela: 'Módulos › Bases de conhecimento, ligado em Configurações › Sistema, e o nó Base de conhecimento no Spaceflow',
})

const t = useTextos(textos)
const toast = useToast()

/* ------------------------------------------------------------------ *
 * ANDAIME: tela, estado da lista e perfil de quem está logado.         *
 * Não é proposta.                                                      *
 * ------------------------------------------------------------------ */
type Tela = 'bases' | 'spaceflow' | 'sistema'
type Estado = 'cheio' | 'vazio' | 'primeiro' | 'carregando' | 'erro'

const tela = ref<Tela>('bases')
const estado = ref<Estado>('cheio')
const perfil = ref<Perfil>('owner')
const moduloLigado = ref(true)
watch(moduloLigado, (v) => {
  if (v) return
  perguntarAberto.value = false
  gavetaAberta.value = false
  buscaAberta.value = false
})
const estados: { value: Estado, label: string }[] = [
  { value: 'cheio', label: 'Com dados' },
  { value: 'vazio', label: 'Vazio' },
  { value: 'primeiro', label: 'Primeiro acesso' },
  { value: 'carregando', label: 'Carregando' },
  { value: 'erro', label: 'Erro ao carregar' },
]
const opcoesDePerfil = (Object.keys(perfis) as Perfil[]).map(p => ({ value: p, label: `${perfis[p].nome} · ${perfis[p].cargo}` }))

function recarregar() {
  estado.value = 'carregando'
  setTimeout(() => { estado.value = 'cheio' }, 900)
}

/* ---------- Base aberta ---------- */

const baseAbertaId = ref<number | null>(null)
const aba = ref<'entradas' | 'uso'>('entradas')
const baseAberta = computed(() => bases.value.find(b => b.id === baseAbertaId.value) ?? null)
const carregandoBase = ref(false)

const filtroInicial = ref<string | undefined>()
function abrirBase(b: Base, abaInicial: 'entradas' | 'uso' = 'entradas', filtro?: string) {
  filtroInicial.value = filtro
  tela.value = 'bases'
  baseAbertaId.value = b.id
  aba.value = abaInicial
  entradaEmPagina.value = null
  carregandoBase.value = true
  setTimeout(() => { carregandoBase.value = false }, 450)
}
function voltarParaBases() {
  baseAbertaId.value = null
  gavetaAberta.value = false
  entradaEmPagina.value = null
}
watch(perfil, () => {
  const b = baseAberta.value
  if (b && !nivelDe(perfil.value, b) && !b.colecoes.some(c => nivelDe(perfil.value, b, c.id))) voltarParaBases()
  gavetaAberta.value = false
})

/* ---------- Entrada na gaveta ---------- */

const gavetaAberta = ref(false)
const entradaAberta = ref<TipoEntrada | null>(null)
const colecaoInicial = ref<number | null>(null)
const baseDaEntrada = ref<Base | null>(null)

function abrirEntrada(e: TipoEntrada | null, colecaoId: number | null, base = baseAberta.value) {
  if (!base) return
  baseDaEntrada.value = base
  entradaAberta.value = e
  colecaoInicial.value = colecaoId
  gavetaAberta.value = true
}
const entradaEmPagina = ref<TipoEntrada | null>(null)
function editarEntrada(e: TipoEntrada) {
  gavetaAberta.value = false
  baseDaEntrada.value = baseAberta.value
  entradaEmPagina.value = e
}
function entradaSalva(id: number) {
  entradaAberta.value = entradas.value.find(e => e.id === id) ?? null
}

/* ---------- Configurar, Perguntar e Importar ---------- */

const configAberta = ref(false)
const baseDaConfig = ref<Base | null>(null)
function configurar(b: Base | null = baseAberta.value) {
  baseDaConfig.value = b
  configAberta.value = true
}

const andaime = ref<HTMLElement | null>(null)
const alturaDoAndaime = ref(0)
onMounted(() => {
  if (!andaime.value) return
  const medir = () => { alturaDoAndaime.value = andaime.value?.offsetHeight ?? 0 }
  medir()
  new ResizeObserver(medir).observe(andaime.value)
})

const perguntarAberto = ref(false)
const baseDoPerguntar = ref<Base | null>(null)
const perguntaInicial = ref('')
function perguntar(b: Base | null = baseAberta.value, termo = '') {
  baseDoPerguntar.value = b
  perguntaInicial.value = termo
  perguntarAberto.value = true
}

const buscaAberta = ref(false)
const basesDaBusca = computed(() => baseAberta.value ? [baseAberta.value] : bases.value)
function abrirDaBusca(e: TipoEntrada) {
  const b = bases.value.find(x => x.id === e.baseId)
  if (b) abrirEntrada(e, e.colecaoId, b)
}
function lerInteira(e: TipoEntrada) {
  const b = bases.value.find(x => x.id === e.baseId)
  if (b) abrirEntrada(e, e.colecaoId, b)
}

const importarAberto = ref(false)
const baseDoImportar = ref<Base | null>(null)
const importarDepois = ref(false)
const origemDoImportar = ref<'categoria' | 'planilha' | 'arquivos' | undefined>()
function importar(b: Base | null = baseAberta.value, origem?: 'categoria' | 'planilha' | 'arquivos') {
  if (!b) {
    importarDepois.value = true
    novaBaseAberta.value = true
    return
  }
  baseDoImportar.value = b
  origemDoImportar.value = origem
  importarAberto.value = true
}

/* ---------- Nova base ---------- */

const novaBaseAberta = ref(false)
type Comeco = 'branco' | 'categoria' | 'planilha' | 'arquivos'
const novaBaseVazia = () => ({ nome: '', descricao: '', dono: perfis[perfil.value].nome, comeco: (importarDepois.value ? 'categoria' : 'branco') as Comeco, validade: 12 as 0 | 6 | 12 | 24 })
const novaBase = ref(novaBaseVazia())
const erroDaNovaBase = ref('')
watch(novaBaseAberta, (v) => {
  if (v) { novaBase.value = novaBaseVazia(); erroDaNovaBase.value = '' }
  else importarDepois.value = false
})
function criarBase() {
  const nome = novaBase.value.nome.trim()
  if (!nome) { erroDaNovaBase.value = t.value.novaBase.nomeObrigatorio; return }
  if (bases.value.some(b => b.nome.toLowerCase() === nome.toLowerCase())) { erroDaNovaBase.value = t.value.novaBase.nomeRepetido; return }
  const b: Base = {
    id: novoId(), nome, descricao: novaBase.value.descricao.trim(), icone: 'i-lucide-library-big', dono: novaBase.value.dono, criadaEm: HOJE,
    validadePadrao: novaBase.value.validade, avisoDias: novaBase.value.validade ? 30 : 0, campos: [], colecoes: [], permissoes: [],
    ia: { ativa: true, soValidas: true, lerAnexos: true, agentes: 'todos' },
  }
  bases.value.push(b)
  const comeco = novaBase.value.comeco
  novaBaseAberta.value = false
  if (estado.value === 'vazio' || estado.value === 'primeiro') estado.value = 'cheio'
  toast.add({ title: t.value.novaBase.criada(nome), color: 'success', icon: 'i-lucide-library-big' })
  abrirBase(b)
  if (comeco !== 'branco') nextTick(() => importar(b, comeco))
}

/* ---------- Excluir base ---------- */

const baseAExcluir = ref<Base | null>(null)
const excluirAberto = computed({ get: () => !!baseAExcluir.value, set: (v: boolean) => { if (!v) baseAExcluir.value = null } })
function pedirExclusao(b: Base) {
  configAberta.value = false
  baseAExcluir.value = b
}
function excluirBase() {
  const b = baseAExcluir.value
  if (!b) return
  bases.value = bases.value.filter(x => x.id !== b.id)
  entradas.value = entradas.value.filter(e => e.baseId !== b.id)
  usos.value = usos.value.filter(u => u.baseId !== b.id)
  if (baseAbertaId.value === b.id) voltarParaBases()
  baseAExcluir.value = null
  toast.add({ title: t.value.bases.excluida, color: 'success', icon: 'i-lucide-trash-2' })
}

/* ---------- Spaceflow ---------- */

const fluxoId = ref(701)
const configsIniciais = (): Record<number, ConfigDoNo> => {
  const base = { nome: '', pergunta: '', limite: 3, soValidas: true, entradaId: '', lerAnexos: true, titulo: '', corpo: '', colecaoId: null, statusNovo: 'rascunho' as const }
  return {
    701: { ...base, baseId: 1, operacao: 'buscarCampos', filtros: [{ campo: 'pais', valor: '{{item.pais}}' }, { campo: 'tipo', valor: '{{item.tipo_de_oficio}}' }] },
    702: { ...base, baseId: 3, operacao: 'atualizar', filtros: [], entradaId: '{{gatilho.entrada.id}}', statusNovo: 'rascunho' },
    703: { ...base, baseId: 3, operacao: 'criar', filtros: [], titulo: '{{item.assunto}}', corpo: '{{item.solucao}}', colecaoId: 31 },
  }
}
const configs = ref(configsIniciais())
const gatilhoCheio = ref<ConfigDoGatilho>({ tipo: 'events', entidade: 'kb:3', baseId: 3, evento: 'venceu', dias: 15, colecoes: [] })
const gatilhoNovo = ref<ConfigDoGatilho>({ tipo: 'events', entidade: '', baseId: 0, evento: 'criada', dias: 0, colecoes: [] })
watch(estado, () => { gatilhoNovo.value = { tipo: 'events', entidade: '', baseId: 0, evento: 'criada', dias: 0, colecoes: [] } })
const gatilho = computed({
  get: () => estado.value === 'cheio' ? gatilhoCheio.value : gatilhoNovo.value,
  set: (v: ConfigDoGatilho) => { if (estado.value === 'cheio') gatilhoCheio.value = v; else gatilhoNovo.value = v },
})
const noEmBranco = (): ConfigDoNo => ({ ...configsIniciais()[701]!, baseId: 0, filtros: [] })
const noNovo = ref(noEmBranco())
watch(estado, () => { noNovo.value = noEmBranco() })
const noAtual = computed({
  get: () => estado.value === 'cheio' ? configs.value[fluxoId.value]! : noNovo.value,
  set: (v: ConfigDoNo) => { if (estado.value === 'cheio') configs.value[fluxoId.value] = v; else noNovo.value = v },
})
const modificados = ref<number[]>([])
const modalNoAberto = ref(false)
const modoDoModal = ref<'no' | 'gatilho'>('no')

function abrirFluxo(id: number) {
  fluxoId.value = id
  tela.value = 'spaceflow'
  gavetaAberta.value = false
}
function abrirModal(modo: 'no' | 'gatilho') {
  modoDoModal.value = modo
  modalNoAberto.value = true
}

/* ---------- Menu, trilha e reiniciar ---------- */

function irPeloMenu(chave: string) {
  if (chave === 'basesDeConhecimento') { tela.value = 'bases'; voltarParaBases() }
  if (chave === 'spaceflow') tela.value = 'spaceflow'
  if (chave === 'sistema') { tela.value = 'sistema'; gavetaAberta.value = false }
}
function irPara(destino: 'bases' | 'oficios' | 'spaceflow' | 'sistema') {
  if (destino === 'sistema') irPeloMenu('sistema')
  else if (destino === 'bases') { tela.value = 'bases'; voltarParaBases() }
  else if (destino === 'oficios') { const b = bases.value.find(x => x.id === 1); if (b) abrirBase(b) }
  else abrirFluxo(fluxoId.value)
}

function reiniciar() {
  reiniciarDados()
  configs.value = configsIniciais()
  gatilhoCheio.value = { tipo: 'events', entidade: 'kb:3', baseId: 3, evento: 'venceu', dias: 15, colecoes: [] }
  modificados.value = []
  estado.value = 'cheio'
  perfil.value = 'owner'
  moduloLigado.value = true
  irPara('bases')
}

const trilha = computed(() => {
  const r = t.value.trilha
  if (tela.value === 'spaceflow') return [r.configuracoes, r.dados, r.spaceflows, fluxoId.value]
  if (tela.value === 'sistema') return [r.configuracoes, r.sistema]
  if (!moduloLigado.value) return [r.knowledge]
  if (baseAberta.value && entradaEmPagina.value) return [r.knowledge, baseAberta.value.nome, entradaEmPagina.value.titulo]
  return baseAberta.value ? [r.knowledge, baseAberta.value.nome] : [r.knowledge]
})
const telaDoBotao = (v: 'bases' | 'oficios' | 'spaceflow' | 'sistema') =>
  v === 'spaceflow' || v === 'sistema' ? tela.value === v : v === 'oficios' ? tela.value === 'bases' && baseAbertaId.value === 1 : tela.value === 'bases' && !baseAbertaId.value
const comecos = computed(() => (['branco', 'categoria', 'planilha', 'arquivos'] as const).map(value => ({ value, label: t.value.novaBase.comecos[value]!, ajuda: t.value.novaBase.comecosAjuda[value]! })))
const validades = computed(() => [0, 6, 12, 24].map(v => ({ value: v, label: t.value.validade.opcoes[v]! })))
</script>

<template>
  <div :style="{ '--altura-do-andaime': `${alturaDoAndaime}px` }">
    <CascaDoEnspace
      :t="t"
      :workspace="workspace.nome"
      :slug="workspace.slug"
      :ativo="tela === 'bases' ? 'basesDeConhecimento' : tela"
      :modulo-da-base="moduloLigado"
      :trilha="trilha"
      :iniciais="perfis[perfil].iniciais"
      @ir="irPeloMenu"
    >
      <div class="flex min-h-0 flex-1">
      <div class="flex min-h-0 min-w-0 flex-1 flex-col">
      <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
        <TelaSistema v-if="tela === 'sistema'" key="sistema" v-model:ligado="moduloLigado" :t="t" :perfil="perfil" @abrir-bases="irPara('bases')" />
        <div v-else-if="tela === 'bases' && !moduloLigado" key="desligado" class="flex min-h-0 flex-1 items-center justify-center p-6">
          <UEmpty
            icon="i-lucide-power-off"
            :title="t.modulo.titulo"
            :description="perfil === 'owner' ? t.modulo.texto : t.modulo.semPermissao"
            :actions="perfil === 'owner' ? [{ label: t.modulo.abrirSistema, icon: 'i-lucide-settings', onClick: () => irPara('sistema') }] : []"
            variant="naked"
            :ui="{ header: 'max-w-md', description: 'text-pretty' }"
          />
        </div>
        <Entrada
          v-else-if="tela === 'bases' && baseAberta && entradaEmPagina"
          :key="`pagina-${entradaEmPagina.id}-${perfil}`"
          modo="pagina"
          class="min-h-0 flex-1"
          :t="t"
          :base="baseAberta"
          :entrada="entradaEmPagina"
          :colecao-inicial="entradaEmPagina.colecaoId"
          :perfil="perfil"
          @fechar="entradaEmPagina = null"
          @salva="id => entradaEmPagina = entradas.find(e => e.id === id) ?? null"
        />
        <TelaDaBase
          v-else-if="tela === 'bases' && baseAberta"
          :key="`base-${baseAberta.id}-${perfil}`"
          v-model:aba="aba"
          :t="t"
          :base="baseAberta"
          :perfil="perfil"
          :carregando="carregandoBase"
          :estado="estado"
          :filtro-inicial="filtroInicial"
          @recarregar="recarregar"
          @voltar="voltarParaBases"
          @abrir-entrada="(e, c) => abrirEntrada(e, c)"
          @editar-entrada="editarEntrada"
          @configurar="configurar()"
          @perguntar="perguntar()"
          @buscar="buscaAberta = true"
          @importar="importar()"
          @abrir-fluxo="abrirFluxo"
        />
        <TelaBases
          v-else-if="tela === 'bases'"
          key="bases"
          :t="t"
          :perfil="perfil"
          :estado="estado"
          @abrir="(b, f) => abrirBase(b, 'entradas', f)"
          @nova="novaBaseAberta = true"
          @configurar="configurar"
          @perguntar="perguntar"
          @buscar="buscaAberta = true"
          @importar="importar(null)"
          @excluir="pedirExclusao"
          @recarregar="recarregar"
        />
        <EditorDoSpaceflow
          v-else
          :key="`fluxo-${fluxoId}`"
          :t="t"
          :fluxo-id="fluxoId"
          :no="noAtual"
          :gatilho="gatilho"
          :modificado="modificados.includes(fluxoId)"
          @abrir-no="abrirModal('no')"
          @abrir-gatilho="abrirModal('gatilho')"
        />
      </Transition>
      </div>
      <PainelDoBeni v-model:open="perguntarAberto" :t="t" :base="baseDoPerguntar" :perfil="perfil" :pergunta-inicial="perguntaInicial" @ler-inteira="lerInteira" />
      </div>
    </CascaDoEnspace>

    <GavetaLateral v-model:open="gavetaAberta" :rotulo-alca="t.lista.redimensionar" :largura-inicial="920">
      <Entrada
        v-if="baseDaEntrada"
        :key="`entrada-${entradaAberta?.id ?? 'nova'}-${perfil}`"
        :t="t"
        :base="baseDaEntrada"
        :entrada="entradaAberta"
        :colecao-inicial="colecaoInicial"
        :perfil="perfil"
        @fechar="gavetaAberta = false"
        @salva="entradaSalva"
      />
    </GavetaLateral>

    <ConfigDaBase v-model:open="configAberta" :t="t" :base="baseDaConfig" @excluir="pedirExclusao" />
    <BuscaDaBase v-if="tela === 'bases' && moduloLigado && estado === 'cheio'" v-model:open="buscaAberta" :t="t" :bases="basesDaBusca" :perfil="perfil" @abrir-entrada="abrirDaBusca" @perguntar="termo => perguntar(baseAberta, termo)" />
    <Importar v-model:open="importarAberto" :t="t" :base="baseDoImportar" :origem-inicial="origemDoImportar" />
    <ModalDoNo v-model:open="modalNoAberto" v-model:no="noAtual" v-model:gatilho="gatilho" :t="t" :modo="modoDoModal" @salvar="modificados.includes(fluxoId) || modificados.push(fluxoId)" />

    <UModal v-model:open="novaBaseAberta" :title="t.novaBase.titulo" :close="{ 'aria-label': t.entrada.fechar }" :ui="{ content: 'sm:max-w-md' }">
      <template #body>
        <form class="flex flex-col gap-4" @submit.prevent="criarBase">
          <UFormField :label="t.novaBase.nome" :error="erroDaNovaBase || undefined" required>
            <UInput v-model="novaBase.nome" :placeholder="t.novaBase.nomePh" class="w-full" autofocus />
          </UFormField>
          <UFormField :label="t.novaBase.descricao">
            <UTextarea v-model="novaBase.descricao" :placeholder="t.novaBase.descricaoPh" :rows="2" autoresize class="w-full" />
          </UFormField>
          <UFormField :label="t.novaBase.dono" required>
            <template #hint><Ajuda :texto="t.novaBase.donoAjuda" /></template>
            <USelect v-model="novaBase.dono" :items="membros" class="w-full" />
          </UFormField>
          <UFormField :label="t.novaBase.comecar" required>
            <template #hint><Ajuda :texto="t.novaBase.comecarAjuda" /></template>
            <USelect v-model="novaBase.comeco" :items="comecos" class="w-full">
              <template #item-trailing="{ item }">
                <UTooltip :text="(item as any).ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                  <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="(item as any).ajuda" />
                </UTooltip>
              </template>
            </USelect>
          </UFormField>
          <UFormField :label="t.novaBase.validade" :help="t.novaBase.validadeAjuda">
            <USelect v-model="novaBase.validade" :items="validades" class="w-full" />
          </UFormField>
        </form>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.novaBase.cancelar" color="neutral" variant="outline" @click="novaBaseAberta = false" />
          <UButton :label="t.novaBase.criar" icon="i-lucide-plus" @click="criarBase" />
        </div>
      </template>
    </UModal>

    <UModal v-model:open="excluirAberto" :title="baseAExcluir ? t.bases.excluirTitulo(baseAExcluir.nome) : ''" :description="t.bases.excluirTexto" :close="{ 'aria-label': t.entrada.fechar }" :ui="{ content: 'sm:max-w-md' }">
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.bases.cancelar" color="neutral" variant="outline" @click="baseAExcluir = null" />
          <UButton :label="t.bases.excluir" color="error" icon="i-lucide-trash-2" @click="excluirBase" />
        </div>
      </template>
    </UModal>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div ref="andaime" class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo · tela</span>
        <UButton
          v-for="o in ([{ v: 'bases', r: 'Lista de bases' }, { v: 'oficios', r: 'Base de ofícios' }, { v: 'spaceflow', r: 'Spaceflow' }, { v: 'sistema', r: 'Sistema' }] as const)"
          :key="o.v"
          :label="o.r"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="telaDoBotao(o.v) ? 'primary' : 'neutral'"
          :variant="telaDoBotao(o.v) ? 'solid' : 'subtle'"
          @click="irPara(o.v)"
        />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <USelect v-model="estado" :items="estados" size="xs" class="w-40" aria-label="Estado da tela" />
        <USelect
          v-if="tela === 'spaceflow'"
          v-model="fluxoId"
          :items="[701, 702, 703].map(id => ({ value: id, label: t.fluxos[id] }))"
          size="xs"
          class="w-56"
          aria-label="Fluxo"
        />
        <USelect v-model="perfil" :items="opcoesDePerfil" size="xs" class="w-64" icon="i-lucide-user-round" aria-label="Quem está logado" />
        <UButton label="Reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/base-de-conhecimento"
          />
        </span>
      </div>
    </div>
  </div>
</template>
