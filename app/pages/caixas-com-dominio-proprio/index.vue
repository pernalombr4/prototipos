<script setup lang="ts">
/**
 * Caixas de e-mail com domínio próprio.
 *
 * A demanda (2026-12-08): o escritório envia e-mails do próprio domínio, e o ENSPACE só envia pelo domínio dele. Para
 * o Spaceflow absorver esse envio: domínios do workspace com os registros de DNS e a verificação, caixas no domínio
 * do escritório que recebem e enviam, um remetente padrão do workspace, a escolha da caixa no nó E-mail e o aviso
 * quando o domínio não está verificado.
 *
 * As 3 telas, pelo menu lateral:
 *  1. Configurações › E-mails › Domínios (nova): a lista e a página de cada domínio, com as etapas da configuração,
 *     os registros de DNS, a verificação e as caixas do domínio;
 *  2. Configurações › E-mails › Caixas de E-mail: o Provedor com os domínios do workspace, o remetente padrão na linha
 *     da caixa, a situação de envio de cada caixa e a página de cada caixa;
 *  3. Configurações › Estrutura › Spaceflow › fluxo 612: o campo Remetente no nó E-mail.
 *
 * Tudo em memória. Recarregar volta ao começo.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import TelaCaixas from './_TelaCaixas.vue'
import TelaDominios from './_TelaDominios.vue'
import PaginaDoDominio from './_PaginaDoDominio.vue'
import PaginaDaCaixa from './_PaginaDaCaixa.vue'
import ModalCriarCaixa from './_ModalCriarCaixa.vue'
import GavetaLateral from './_GavetaLateral.vue'
import EditorDoSpaceflow from './_EditorDoSpaceflow.vue'
import ModalDoNoEmail from './_ModalDoNoEmail.vue'
import type { CaixaDeEmail, Dominio } from './mocks'
import { REMETENTE_ENSPACE, caixas, dominios, fluxo, no, novoDominio, padraoDefinido, pessoaLogada, registrosComoTexto, reiniciarDados, remetentePadrao, situacaoDe, verificarDominio, workspace } from './mocks'
import { textos } from './textos'

definePageMeta({
  titulo: 'Caixas de e-mail com domínio próprio',
  descricao: 'Cadastrar o domínio do escritório com os registros de DNS e a verificação, criar caixas nele que recebem e enviam, escolher o remetente padrão do workspace e o remetente do nó E-mail, com aviso quando o domínio não está verificado.',
  status: 'em-revisao',
  atualizado: '2026-12-09',
  tela: 'Configurações › E-mails (Domínios e Caixas de E-mail) e nó E-mail do Spaceflow',
})

const t = useTextos(textos)
const toast = useToast()

/* ------------------------------------------------------------------ *
 * ANDAIME: tela, versão, estado e resultado da verificação.           *
 * Não é proposta.                                                      *
 * ------------------------------------------------------------------ */
type Tela = 'caixas' | 'dominios' | 'spaceflow'
type Estado = 'cheio' | 'vazio' | 'carregando' | 'erro'

const tela = ref<Tela>('dominios')
const versao = ref<'hoje' | 'proposta'>('proposta')
const estado = ref<Estado>('cheio')
const resultado = ref<'passa' | 'falha'>('passa')
const estados: { value: Estado, label: string }[] = [
  { value: 'cheio', label: 'Com dados' },
  { value: 'vazio', label: 'Vazio' },
  { value: 'carregando', label: 'Carregando' },
  { value: 'erro', label: 'Erro ao carregar' },
]

watch(versao, (v) => {
  if (v === 'hoje' && tela.value === 'dominios') irPara('caixas')
})

function recarregar() {
  estado.value = 'carregando'
  setTimeout(() => { estado.value = 'cheio' }, 900)
}

/* ---------- Domínios ---------- */

const dominioAbertoId = ref<number | null>(null)
const dominioAberto = computed(() => dominios.value.find(d => d.id === dominioAbertoId.value) ?? null)
const verificando = ref<number | null>(null)

function abrirDominio(d: Dominio) {
  dominioAbertoId.value = d.id
}

const gavetaDominioId = ref<number | null>(null)
const gavetaDominioAberta = ref(false)
const dominioDaGaveta = computed(() => dominios.value.find(d => d.id === gavetaDominioId.value) ?? null)

function verDominio(d: Dominio) {
  gavetaDominioId.value = d.id
  gavetaDominioAberta.value = true
}

function daGavetaDoDominio(f: () => void) {
  gavetaDominioAberta.value = false
  setTimeout(f, 250)
}

function abrirDominioPorId(id: number) {
  noAberto.value = false
  caixaAbertaId.value = null
  if (versao.value !== 'proposta') return
  tela.value = 'dominios'
  dominioAbertoId.value = id
}

async function copiarRegistros(d: Dominio) {
  try {
    await navigator.clipboard.writeText(registrosComoTexto(d))
  }
  catch {}
  toast.add({ title: t.value.pagina.registros.copiados, color: 'success', icon: 'i-lucide-circle-check' })
}

function verificar(d: Dominio) {
  verificando.value = d.id
  setTimeout(() => {
    const r = verificarDominio(d.id, resultado.value)
    verificando.value = null
    if (!r) return
    if (r.estado === 'verificado') toast.add({ title: t.value.detalhe.toastVerificado(r.dominio), color: 'success', icon: 'i-lucide-circle-check' })
    else toast.add({ title: t.value.detalhe.toastFalhou, color: 'error', icon: 'i-lucide-circle-alert' })
  }, 1400)
}

/* Adicionar domínio */
const adicionarAberto = ref(false)
const novoNome = ref('')
const tentouAdicionar = ref(false)
const adicionando = ref(false)

const nomeNormalizado = computed(() => novoNome.value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^.*@/, '').replace(/\/.*$/, ''))
const erroDoNovo = computed(() => {
  if (!tentouAdicionar.value) return undefined
  if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(nomeNormalizado.value)) return t.value.dominios.invalido
  if (dominios.value.some(d => d.dominio === nomeNormalizado.value)) return t.value.dominios.duplicado
  return undefined
})

const adicionarPorCima = ref(false)
const modalCaixa = ref<{ escolherProvedor: (dominio: string) => void } | null>(null)

function abrirAdicionar(porCimaDaCaixa = false) {
  novoNome.value = ''
  tentouAdicionar.value = false
  adicionarPorCima.value = porCimaDaCaixa
  if (porCimaDaCaixa) {
    adicionarAberto.value = true
    return
  }
  criarAberto.value = false
  if (tela.value !== 'dominios') tela.value = 'dominios'
  setTimeout(() => { adicionarAberto.value = true }, 160)
}

async function adicionar() {
  tentouAdicionar.value = true
  if (erroDoNovo.value) return
  adicionando.value = true
  await new Promise(r => setTimeout(r, 700))
  const d = novoDominio(Date.now() % 10000, nomeNormalizado.value, new Date())
  dominios.value.push(d)
  adicionando.value = false
  adicionarAberto.value = false
  toast.add({ title: t.value.dominiosR3.toastAdicionado(d.dominio), color: 'success', icon: 'i-lucide-circle-check' })
  if (adicionarPorCima.value) modalCaixa.value?.escolherProvedor(d.dominio)
  else abrirDominio(d)
}

/* Excluir domínio */
const aExcluir = ref<Dominio | null>(null)
const excluirAberto = ref(false)
const excluindo = ref(false)
const caixasDoAExcluir = computed(() => aExcluir.value ? caixas.value.filter(c => c.dominioId === aExcluir.value!.id).length : 0)

function pedirExclusao(d: Dominio) {
  aExcluir.value = d
  excluirAberto.value = true
}

async function excluir() {
  if (!aExcluir.value) return
  excluindo.value = true
  await new Promise(r => setTimeout(r, 600))
  const d = aExcluir.value
  dominios.value = dominios.value.filter(x => x.id !== d.id)
  caixas.value.forEach((c) => { if (c.dominioId === d.id) c.dominioId = -1 })
  if (caixas.value.some(c => c.id === remetentePadrao.value && c.dominioId === -1)) remetentePadrao.value = null
  excluindo.value = false
  excluirAberto.value = false
  if (dominioAbertoId.value === d.id) dominioAbertoId.value = null
  toast.add({ title: t.value.dominios.toastExcluido(d.dominio), color: 'success', icon: 'i-lucide-circle-check' })
}

/* ---------- Caixas ---------- */

const criarAberto = ref(false)
const dominioInicial = ref<string | null>(null)
const caixaEmEdicao = ref<CaixaDeEmail | null>(null)
const caixaAbertaId = ref<number | null>(null)
const caixaDoDetalhe = computed(() => caixas.value.find(c => c.id === caixaAbertaId.value) ?? null)
const telaCaixas = ref<{ pedirDelecao: (c: CaixaDeEmail) => void } | null>(null)

function novaCaixa(dominio: string | null = null) {
  caixaEmEdicao.value = null
  dominioInicial.value = dominio
  criarAberto.value = true
}

function criarCaixaNoDominio(d: Dominio) {
  dominioAbertoId.value = null
  tela.value = 'caixas'
  setTimeout(() => novaCaixa(d.dominio), 250)
}

function abrirCaixa(c: CaixaDeEmail) {
  caixaAbertaId.value = c.id
}

function abrirCaixaPorId(id: number) {
  dominioAbertoId.value = null
  tela.value = 'caixas'
  caixaAbertaId.value = id
}

const gavetaCaixaId = ref<number | null>(null)
const gavetaCaixaAberta = ref(false)
const abaDaGaveta = ref('dados')
const caixaDaGaveta = computed(() => caixas.value.find(c => c.id === gavetaCaixaId.value) ?? null)

function verCaixa(c: CaixaDeEmail, aba = 'dados') {
  abaDaGaveta.value = aba
  gavetaCaixaId.value = c.id
  gavetaCaixaAberta.value = true
}

function daGavetaDaCaixa(f: () => void) {
  gavetaCaixaAberta.value = false
  setTimeout(f, 250)
}

function editarCaixa(c: CaixaDeEmail) {
  verCaixa(c, 'dados')
}

function definirPadrao(c: CaixaDeEmail | null) {
  remetentePadrao.value = c ? c.id : null
  padraoDefinido.value = { por: pessoaLogada.nome, em: new Date() }
  toast.add({ title: c ? t.value.caixas.proposta.toastPadrao(c.name) : t.value.r4.toastSemPadrao, color: 'success', icon: 'i-lucide-circle-check' })
}

function caixaCriada(c: CaixaDeEmail, padrao: boolean) {
  caixas.value.push(c)
  if (padrao) definirPadrao(c)
}

function caixaEditada(id: number, nome: string) {
  const c = caixas.value.find(x => x.id === id)
  if (c) c.name = nome
}

function deletarDaPagina(c: CaixaDeEmail) {
  if (remetentePadrao.value === c.id) {
    toast.add({ title: t.value.caixas.proposta.deletarPadrao, color: 'warning', icon: 'i-lucide-triangle-alert' })
    return
  }
  caixaAbertaId.value = null
  setTimeout(() => telaCaixas.value?.pedirDelecao(c), 400)
}

function deletarCaixa(c: CaixaDeEmail) {
  caixas.value = caixas.value.filter(x => x.id !== c.id)
  toast.add({ title: t.value.caixas.salvo, color: 'success', icon: 'i-lucide-circle-check' })
}

/* ---------- Spaceflow ---------- */

const noAberto = ref(false)
const noModificado = ref(false)

const caixaDoNo = computed(() => {
  const id = no.value.sender === 'padrao' ? remetentePadrao.value : no.value.sender
  return caixas.value.find(c => c.id === id) ?? null
})
const remetenteDoNo = computed(() => caixaDoNo.value?.email ?? REMETENTE_ENSPACE)
const noBloqueado = computed(() => {
  const c = caixaDoNo.value
  return !!c && ['pendente', 'falhou'].includes(situacaoDe(c))
})

function abrirNo() {
  noAberto.value = false
  nextTick(() => { noAberto.value = true })
}

/* ---------- navegação ---------- */

function irPara(nova: Tela) {
  tela.value = nova
  gavetaCaixaAberta.value = false
  gavetaDominioAberta.value = false
  dominioAbertoId.value = null
  caixaAbertaId.value = null
  noAberto.value = false
  if (nova === 'spaceflow') setTimeout(() => { noAberto.value = true }, 400)
}

function irPeloMenu(chave: string) {
  if (chave === 'caixas' || chave === 'dominios' || chave === 'spaceflow') irPara(chave)
}

function reiniciar() {
  reiniciarDados()
  noModificado.value = false
  versao.value = 'proposta'
  estado.value = 'cheio'
  resultado.value = 'passa'
  irPara('dominios')
}

const trilha = computed(() => {
  const r = t.value.trilha
  if (tela.value === 'caixas') return caixaDoDetalhe.value ? [r.configuracoes, r.emails, r.caixas, caixaDoDetalhe.value.name] : [r.configuracoes, r.emails, r.caixas]
  if (tela.value === 'dominios') return dominioAberto.value ? [r.configuracoes, r.emails, r.dominios, dominioAberto.value.dominio] : [r.configuracoes, r.emails, r.dominios]
  return [r.configuracoes, r.dados, r.spaceflows, fluxo.id]
})
</script>

<template>
  <div>
    <CascaDoEnspace
      :t="t"
      :workspace="workspace.nome"
      :slug="workspace.slug"
      :ativo="tela"
      :com-dominios="versao === 'proposta'"
      :trilha="trilha"
      :iniciais="pessoaLogada.iniciais"
      @ir="irPeloMenu"
    >
      <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
        <PaginaDoDominio
          v-if="tela === 'dominios' && dominioAberto"
          :key="`dominio-${dominioAberto.id}`"
          :t="t"
          :dominio="dominioAberto"
          :verificando="verificando === dominioAberto.id"
          @verificar="verificar(dominioAberto)"
          @copiar="copiarRegistros(dominioAberto)"
          @excluir="pedirExclusao(dominioAberto)"
          @criar-caixa="criarCaixaNoDominio(dominioAberto)"
          @abrir-caixa="abrirCaixaPorId"
        />
        <TelaDominios
          v-else-if="tela === 'dominios'"
          key="dominios"
          :t="t"
          :dominios="dominios"
          :estado="estado"
          :verificando="verificando"
          @adicionar="abrirAdicionar()"
          @abrir="abrirDominio"
          @ver="verDominio"
          @verificar="verificar"
          @copiar="copiarRegistros"
          @excluir="pedirExclusao"
          @recarregar="recarregar"
        />
        <PaginaDaCaixa
          v-else-if="tela === 'caixas' && caixaDoDetalhe && versao === 'proposta'"
          :key="`caixa-${caixaDoDetalhe.id}`"
          :t="t"
          :caixa="caixaDoDetalhe"
          @editada="caixaEditada"
          @deletar="deletarDaPagina(caixaDoDetalhe)"
          @ver-dominio="abrirDominioPorId"
          @usar-como-padrao="definirPadrao(caixaDoDetalhe)"
          @deixar-de-usar="definirPadrao(null)"
        />
        <TelaCaixas
          v-else-if="tela === 'caixas'"
          ref="telaCaixas"
          key="caixas"
          :t="t"
          :caixas="caixas"
          :versao="versao"
          :estado="estado"
          @nova-caixa="novaCaixa()"
          @ver-dominio="abrirDominioPorId"
          @abrir="abrirCaixa"
          @ver="c => verCaixa(c)"
          @editar="editarCaixa"
          @deletar="deletarCaixa"
          @recarregar="recarregar"
        />
        <EditorDoSpaceflow
          v-else
          key="spaceflow"
          :t="t"
          :versao="versao"
          :nome-do-no="no.label"
          :modificado="noModificado"
          :remetente="remetenteDoNo"
          :bloqueado="noBloqueado"
          @abrir-no="abrirNo"
        />
      </Transition>
    </CascaDoEnspace>

    <GavetaLateral v-model:open="gavetaCaixaAberta" :rotulo-alca="t.r5.redimensionar" :largura-inicial="760">
      <PaginaDaCaixa
        v-if="caixaDaGaveta"
        :key="`gaveta-caixa-${caixaDaGaveta.id}`"
        :t="t"
        :caixa="caixaDaGaveta"
        :aba-inicial="abaDaGaveta"
        na-gaveta
        @ir-para-pagina="daGavetaDaCaixa(() => abrirCaixaPorId(caixaDaGaveta!.id))"
        @editada="caixaEditada"
        @deletar="daGavetaDaCaixa(() => deletarDaPagina(caixaDaGaveta!))"
        @ver-dominio="id => daGavetaDaCaixa(() => abrirDominioPorId(id))"
        @usar-como-padrao="definirPadrao(caixaDaGaveta)"
        @deixar-de-usar="definirPadrao(null)"
      />
    </GavetaLateral>

    <GavetaLateral v-model:open="gavetaDominioAberta" :rotulo-alca="t.r5.redimensionar" :largura-inicial="980">
      <PaginaDoDominio
        v-if="dominioDaGaveta"
        :key="`gaveta-dominio-${dominioDaGaveta.id}`"
        :t="t"
        :dominio="dominioDaGaveta"
        :verificando="verificando === dominioDaGaveta.id"
        na-gaveta
        @ir-para-pagina="daGavetaDoDominio(() => abrirDominioPorId(dominioDaGaveta!.id))"
        @verificar="verificar(dominioDaGaveta)"
        @copiar="copiarRegistros(dominioDaGaveta)"
        @excluir="daGavetaDoDominio(() => pedirExclusao(dominioDaGaveta!))"
        @criar-caixa="daGavetaDoDominio(() => criarCaixaNoDominio(dominioDaGaveta!))"
        @abrir-caixa="id => daGavetaDoDominio(() => abrirCaixaPorId(id))"
      />
    </GavetaLateral>

    <ModalCriarCaixa
      v-model:open="criarAberto"
      :t="t"
      :versao="versao"
      :dominio-inicial="dominioInicial"
      :caixa="caixaEmEdicao"
      ref="modalCaixa"
      @criada="caixaCriada"
      @editada="caixaEditada"
      @novo-dominio="abrirAdicionar(true)"
    />

    <UModal v-model:open="adicionarAberto" :title="t.dominios.adicionarTitulo" :description="t.dominios.adicionarDescricao" :close="{ 'aria-label': t.detalhe.fechar }" :ui="{ content: 'sm:max-w-md' }">
      <template #body>
        <div class="flex flex-col gap-4">
          <UFormField :label="t.dominios.rotulo" :help="erroDoNovo ? undefined : t.dominios.rotuloAjuda" :error="erroDoNovo" required>
            <UInput v-model="novoNome" :placeholder="t.dominios.placeholder" icon="i-lucide-globe" class="w-full" autofocus @keydown.enter="adicionar" />
          </UFormField>
          <div class="flex flex-col gap-2 rounded-md bg-elevated/50 p-3">
            <p class="text-xs font-medium uppercase tracking-wide text-muted">{{ t.dominiosR3.depoisTitulo }}</p>
            <ol class="flex flex-col gap-2">
              <li v-for="(passo, i) in t.dominiosR3.depois" :key="passo" class="flex items-start gap-2 text-sm text-default">
                <span class="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">{{ i + 1 }}</span>{{ passo }}
              </li>
            </ol>
          </div>
        </div>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.dominios.cancelar" color="neutral" variant="outline" @click="adicionarAberto = false" />
          <UButton :label="adicionarPorCima ? t.modalCaixa.salvar : t.dominiosR3.continuar" :icon="adicionarPorCima ? undefined : 'i-lucide-arrow-right'" trailing :loading="adicionando" @click="adicionar" />
        </div>
      </template>
    </UModal>

    <UModal v-model:open="excluirAberto" :title="aExcluir ? t.dominios.excluirTitulo(aExcluir.dominio) : ''" :description="t.dominios.excluirTexto" :close="{ 'aria-label': t.detalhe.fechar }" :ui="{ content: 'sm:max-w-md' }">
      <template v-if="caixasDoAExcluir" #body>
        <UAlert color="warning" variant="subtle" icon="i-lucide-triangle-alert" :description="t.dominios.excluirComCaixas(caixasDoAExcluir)" />
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.dominios.cancelar" color="neutral" variant="outline" @click="excluirAberto = false" />
          <UButton :label="t.dominios.excluir2" color="error" icon="i-lucide-trash-2" :loading="excluindo" @click="excluir" />
        </div>
      </template>
    </UModal>

    <ModalDoNoEmail
      v-model:open="noAberto"
      v-model:config="no"
      :t="t"
      :versao="versao"
      @salvar="noModificado = true"
      @ver-dominio="abrirDominioPorId"
    />

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo · tela</span>
        <UButton
          v-for="o in ([{ v: 'dominios', r: 'Domínios' }, { v: 'caixas', r: 'Caixas de E-mail' }, { v: 'spaceflow', r: 'Nó E-mail no Spaceflow' }] as const)"
          :key="o.v"
          :label="o.r"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="tela === o.v ? 'primary' : 'neutral'"
          :variant="tela === o.v ? 'solid' : 'subtle'"
          :disabled="o.v === 'dominios' && versao === 'hoje'"
          @click="irPara(o.v)"
        />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <UButton
          v-for="v in (['hoje', 'proposta'] as const)"
          :key="v"
          :label="v === 'hoje' ? 'Como é hoje' : 'Proposta'"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="versao === v ? 'primary' : 'neutral'"
          :variant="versao === v ? 'solid' : 'subtle'"
          @click="versao = v"
        />
        <USelect v-if="tela !== 'spaceflow'" v-model="estado" :items="estados" size="xs" class="w-40" aria-label="Estado da lista" />
        <UButton v-else label="Abrir o nó" icon="i-lucide-mouse-pointer-click" size="xs" color="neutral" variant="outline" @click="abrirNo" />
        <USelect
          v-if="versao === 'proposta'"
          v-model="resultado"
          :items="[{ value: 'passa', label: 'Verificação: passa' }, { value: 'falha', label: 'Verificação: falha' }]"
          size="xs"
          class="w-44"
          aria-label="Resultado da próxima verificação"
        />
        <UButton label="Reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/caixas-com-dominio-proprio"
          />
        </span>
      </div>
    </div>
  </div>
</template>
