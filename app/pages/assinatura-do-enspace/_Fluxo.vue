<script setup lang="ts">
/**
 * Spaceflow > Editor: o fluxo "Integração de terceirizados" com o nó Assinatura eletrônica usando a EnspaceSign.
 *
 * Cópia do produto (código do front, develop, lido em 2026-12-10):
 * - o nó no canvas é o cartão do Spaceflow (ícone, nome, descrição, "OK"); 1 clique seleciona e mostra a barra
 *   Editar, Duplicar e Excluir; 2 cliques ou Editar abrem a janela do nó;
 * - a janela do nó fica no meio da tela, com as abas ENTRADA (Variáveis de Entrada) à esquerda e SAÍDA (Dados de
 *   Saída) à direita, "Modificado", Cancelar e "Salvar e fechar" ou "Fechar";
 * - o formulário do nó Assinatura eletrônica: Modo de execução; Provedor e Credencial; Envelope; Signatários;
 *   Configurações, com os rótulos do produto.
 * PROPOSTA desta demanda, dentro da janela:
 * - EnspaceSign entra como 1ª opção de Provedor, e Credencial fica "Não precisa de credencial";
 * - com ela, o nó ganha tipo de documento, verificação de quem assina, a chave do celular na lista e o nível ao vivo;
 *   "Salvar e fechar" fica desligado se o nível não atende o tipo;
 * - Dados de Saída ganha o código de validação.
 */
import type { Nivel, TipoDeDocumento, Verificacao } from './mocks'
import { nivelDe, provedores, tiposDeDocumento } from './mocks'
import type { Textos } from './textos'
import Verificacoes from './_Verificacoes.vue'
import NivelDaAssinatura from './_Nivel.vue'

const props = defineProps<{ t: Textos }>()
const f = computed(() => props.t.fluxo)
const ed = computed(() => props.t.fluxo.editor)
const j = computed(() => props.t.fluxo.janela)
const toast = useToast()

const modo = ref<'automatic' | 'manual'>('automatic')
const provedor = ref('enspace')
const credencial = ref<string>()
const enspace = computed(() => provedor.value === 'enspace')
const titulo = ref('Termo de ciência de segurança · {{ trigger.item.title }}')
const mensagem = ref('')
const doc = ref<'variable' | 'fixed'>('variable')
const sig = ref<'fixed' | 'list' | 'both'>('list')
const celular = ref('{{ workflow_input.input.terceirizados.celular }}')
const tipo = ref<TipoDeDocumento>('ciencia')
const verificacao = ref<Verificacao[]>(['link'])
const expira = ref<number | null>(7)
const aguardar = ref(true)
const recusa = ref<'continue' | 'stop'>('stop')
const unir = ref(false)
const chancela = ref(false)
const fixos = ref([{ nome: 'Ana Ribeiro', email: 'ana.ribeiro@vertice.example', papel: 'approver', ordem: '2' }])
const itensPapel = computed(() => Object.entries(props.t.papeis).map(([value, label]) => ({ value, label })))

const itensProvedor = computed(() => provedores.map(p => ({ label: p.nome, value: p.id })))
const itensCredencial = computed(() => provedores.find(p => p.id === provedor.value)?.credenciais.map(c => ({ label: c, value: c })) ?? [])
watch(provedor, () => { credencial.value = itensCredencial.value[0]?.value })
const itensTipo = computed(() => tiposDeDocumento.map(x => ({ label: props.t.tiposDoc[x.id]!, value: x.id })))
const itensModo = computed(() => [{ label: ed.value.automatico, value: 'automatic' }, { label: ed.value.manual, value: 'manual' }])

const pedeCelular = computed(() => verificacao.value.some(v => v === 'codigoSms' || v === 'codigoWhatsapp'))
const nivel = computed<Nivel>(() => nivelDe([verificacao.value]))
const minimo = computed(() => tiposDeDocumento.find(x => x.id === tipo.value)!.minimo)
const pedeQualificada = computed(() => enspace.value && minimo.value === 'qualificada')
const pedeAvancada = computed(() => enspace.value && minimo.value === 'avancada' && nivel.value === 'simples')
const bloqueado = computed(() => pedeQualificada.value || pedeAvancada.value)

const retrato = () => JSON.stringify([modo.value, provedor.value, titulo.value, mensagem.value, doc.value, sig.value, celular.value, tipo.value, verificacao.value, expira.value, aguardar.value, recusa.value, unir.value, chancela.value, fixos.value])
let foto = retrato()
const modificado = ref(false)
watch([modo, provedor, titulo, mensagem, doc, sig, celular, tipo, verificacao, expira, aguardar, recusa, unir, chancela, fixos], () => { modificado.value = retrato() !== foto }, { deep: true })

const nos = computed(() => [
  { id: 'gatilho', nome: f.value.nos.gatilho, desc: f.value.nosDesc.gatilho, icone: 'i-lucide-zap' },
  { id: 'gerar', nome: f.value.nos.gerar, desc: f.value.nosDesc.gerar, icone: 'i-lucide-file-cog' },
  { id: 'assinatura', nome: f.value.nos.assinatura, desc: f.value.nosDesc.assinatura, icone: 'i-lucide-signature' },
  { id: 'atualizar', nome: f.value.nos.atualizar, desc: f.value.nosDesc.atualizar, icone: 'i-lucide-file-pen' },
])
const selecionado = ref<string | null>('assinatura')
const aberto = ref(true)
const entradaAberta = ref(false)
const saidaAberta = ref(false)
const buscaEntrada = ref('')
const buscaSaida = ref('')

function abrir(id: string) {
  if (id !== 'assinatura') {
    toast.add({ title: props.t.geral.foraDoEscopo, description: props.t.geral.foraDoEscopoDesc, icon: 'i-lucide-info', color: 'neutral' })
    return
  }
  foto = retrato()
  modificado.value = false
  aberto.value = true
}
function fechar() {
  aberto.value = false
  entradaAberta.value = false
  saidaAberta.value = false
}
const salvando = ref(false)
async function salvarEFechar() {
  salvando.value = true
  await new Promise(r => setTimeout(r, 500))
  salvando.value = false
  foto = retrato()
  modificado.value = false
  fechar()
  toast.add({ title: props.t.geral.salvo, icon: 'i-lucide-check', color: 'success' })
}
const confirmarDescarte = ref(false)
function aoFecharJanela(v: boolean) {
  if (v) return
  if (modificado.value) confirmarDescarte.value = true
  else fechar()
}

type No = { label: string, icon?: string, defaultExpanded?: boolean, children?: No[] }
const filtrar = (itens: No[], q: string) =>
  !q ? itens : itens.map(x => ({ ...x, defaultExpanded: true, children: x.children?.filter(c => c.label.toLowerCase().includes(q.toLowerCase())) })).filter(x => x.children?.length)
const variaveisEntrada = computed(() => filtrar([
  { label: f.value.nos.gatilho, icon: 'i-lucide-zap', defaultExpanded: true, children: [
    { label: 'trigger.item.title', icon: 'i-lucide-type' },
    { label: 'trigger.item.reference', icon: 'i-lucide-hash' },
    { label: 'trigger.item.created_at', icon: 'i-lucide-calendar' },
    { label: 'workflow_input.input.terceirizados', icon: 'i-lucide-list' },
  ] },
  { label: f.value.nos.gerar, icon: 'i-lucide-file-cog', defaultExpanded: true, children: [
    { label: 'gerar_arquivo.file', icon: 'i-lucide-file' },
    { label: 'gerar_arquivo.file_name', icon: 'i-lucide-type' },
  ] },
], buscaEntrada.value))
const variaveisSaida = computed(() => filtrar([
  { label: 'data', icon: 'i-lucide-braces', defaultExpanded: true, children: Object.entries(ed.value.saidas)
    .filter(([k]) => enspace.value || k !== 'validation_code')
    .map(([k, v]) => ({ label: `${k} · ${v}`, icon: 'i-lucide-variable' })) },
], buscaSaida.value))
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <div class="flex items-center gap-4 border-b border-default px-6 pt-3">
      <h1 class="pb-2 text-sm font-semibold text-highlighted">Integração de terceirizados</h1>
      <UBadge :label="f.publicado" color="success" variant="soft" size="sm" class="mb-2" />
      <UTabs model-value="editor" :items="(['editor', 'execucoes', 'versoes', 'comentarios', 'logs'] as const).map(k => ({ value: k, label: f.abas[k] }))" :content="false" variant="link" size="sm" color="primary" />
    </div>

    <div class="relative flex min-h-0 flex-1 items-center justify-center overflow-x-auto bg-[radial-gradient(var(--ui-border)_1px,transparent_1px)] [background-size:16px_16px]" @click.self="selecionado = null">
      <div class="flex items-center px-6">
        <template v-for="(n, i) in nos" :key="n.id">
          <div class="relative">
            <div
              v-if="selecionado === n.id"
              class="absolute -top-11 left-1/2 flex -translate-x-1/2 animate-[entrada_.15s_ease-out_both] items-center gap-1 rounded-lg border border-default bg-elevated px-1.5 py-1 shadow-lg"
            >
              <UTooltip :text="f.card.editar">
                <UButton icon="i-lucide-pencil" color="neutral" variant="ghost" size="xs" :aria-label="f.card.editar" @click.stop="abrir(n.id)" />
              </UTooltip>
              <template v-if="n.id !== 'gatilho'">
                <UTooltip :text="f.card.duplicar">
                  <UButton icon="i-lucide-copy" color="neutral" variant="ghost" size="xs" :aria-label="f.card.duplicar" />
                </UTooltip>
                <UTooltip :text="f.card.excluir">
                  <UButton icon="i-lucide-trash-2" color="error" variant="ghost" size="xs" :aria-label="f.card.excluir" />
                </UTooltip>
              </template>
            </div>
            <button
              type="button"
              class="relative w-64 select-none overflow-hidden rounded-xl border border-default bg-elevated text-left shadow-sm transition-shadow duration-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary dark:bg-neutral-900"
              :class="selecionado === n.id ? 'shadow-lg ring-2 ring-primary/40' : ''"
              @click="selecionado = n.id"
              @dblclick="abrir(n.id)"
            >
              <span class="flex items-start gap-3 px-3.5 pb-2 pt-3">
                <span class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><UIcon :name="n.icone" class="size-5" /></span>
                <span class="min-w-0 flex-1 space-y-0.5">
                  <span class="line-clamp-1 text-sm font-semibold leading-tight text-highlighted">{{ n.nome }}</span>
                  <span class="line-clamp-2 text-xs leading-relaxed text-muted">{{ n.desc }}</span>
                </span>
              </span>
              <span class="flex items-center gap-1.5 px-3.5 pb-2.5">
                <span class="size-1.5 rounded-full bg-success" />
                <span class="text-[10px] font-medium uppercase tracking-wider text-muted">{{ f.card.ok }}</span>
              </span>
            </button>
            <span v-if="i > 0" class="absolute -left-1.5 top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-default bg-elevated" aria-hidden="true" />
            <span v-if="i < nos.length - 1" class="absolute -right-1.5 top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-default bg-elevated" aria-hidden="true" />
          </div>
          <span v-if="i < nos.length - 1" class="h-px w-10 shrink-0 bg-accented" aria-hidden="true" />
        </template>
      </div>
    </div>

    <UModal
      :open="aberto"
      scrollable
      :close="false"
      :title="f.nos.assinatura"
      :description="f.nosDesc.assinatura"
      :ui="{ content: 'w-auto! max-w-none! overflow-visible! bg-transparent! shadow-none! ring-0! my-auto' }"
      @update:open="aoFecharJanela"
    >
      <template #content>
        <div
          class="relative mx-auto flex w-[90vw] max-w-2xl items-center justify-center transition-transform duration-300"
          :class="{ 'translate-x-12 lg:translate-x-24': entradaAberta && !saidaAberta, '-translate-x-12 lg:-translate-x-24': saidaAberta && !entradaAberta }"
        >
          <!-- ENTRADA -->
          <div
            class="absolute bottom-4 left-0 top-4 z-[5] flex w-72 max-w-[calc(50vw-50%-16px)] flex-col overflow-hidden rounded-l-2xl bg-muted shadow-xl transition-transform duration-300 ease-out lg:w-80"
            :class="entradaAberta ? '-translate-x-full' : 'translate-x-0'"
          >
            <div v-if="entradaAberta" class="flex h-full min-h-0 flex-col">
              <div class="flex shrink-0 items-center justify-between gap-2 border-b border-default bg-primary/5 px-4 py-3 pr-6">
                <div class="flex items-center gap-2">
                  <span class="flex size-7 items-center justify-center rounded-md bg-primary/10"><UIcon name="i-lucide-arrow-right-to-line" class="size-4 text-primary" /></span>
                  <span class="text-sm font-semibold">{{ j.variaveisEntrada }}</span>
                </div>
                <UButton icon="i-lucide-panel-left-close" color="neutral" variant="ghost" size="xs" @click="entradaAberta = false" />
              </div>
              <p class="shrink-0 px-4 pb-2 pr-6 pt-3 text-xs leading-relaxed text-muted">{{ j.variaveisEntradaDesc }}</p>
              <div class="shrink-0 px-4 pb-2 pr-6"><UInput v-model="buscaEntrada" size="sm" variant="soft" icon="i-lucide-search" :placeholder="j.buscar" class="w-full" /></div>
              <div class="min-h-0 flex-1 overflow-y-auto pl-2 pr-6"><UTree :key="buscaEntrada" :items="variaveisEntrada" size="sm" /></div>
            </div>
          </div>
          <button
            v-if="!entradaAberta"
            type="button"
            class="group absolute bottom-12 left-0 top-12 flex w-11 -translate-x-full cursor-pointer flex-col items-center justify-center gap-4 rounded-l-2xl border border-default bg-muted shadow-xl transition-colors duration-200"
            :title="j.variaveisEntrada"
            @click="entradaAberta = true"
          >
            <UIcon name="i-lucide-arrow-right-to-line" class="size-5 text-primary opacity-80 transition-opacity group-hover:opacity-100" />
            <span class="rotate-180 select-none pb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary opacity-80 [writing-mode:vertical-lr] group-hover:opacity-100">{{ j.entrada }}</span>
          </button>

          <!-- SAÍDA -->
          <div
            class="absolute bottom-4 right-0 top-4 z-[5] flex w-72 max-w-[calc(50vw-50%-16px)] flex-col overflow-hidden rounded-r-2xl border border-l-0 border-default bg-elevated shadow-xl transition-transform duration-300 ease-out lg:w-80"
            :class="saidaAberta ? 'translate-x-full' : 'translate-x-0'"
          >
            <div v-if="saidaAberta" class="flex h-full min-h-0 flex-col">
              <div class="flex shrink-0 items-center justify-between gap-2 border-b border-default bg-success/5 px-4 py-3 pl-6">
                <UButton icon="i-lucide-panel-right-close" color="neutral" variant="ghost" size="xs" @click="saidaAberta = false" />
                <div class="flex items-center gap-2">
                  <span class="text-sm font-semibold">{{ j.dadosSaida }}</span>
                  <span class="flex size-7 items-center justify-center rounded-md bg-success/10"><UIcon name="i-lucide-arrow-right-from-line" class="size-4 text-success" /></span>
                </div>
              </div>
              <p class="shrink-0 px-5 pb-2 pl-6 pt-3 text-right text-xs leading-relaxed text-muted">{{ j.dadosSaidaDesc }}</p>
              <div class="shrink-0 px-5 pb-2 pl-6"><UInput v-model="buscaSaida" size="sm" variant="soft" icon="i-lucide-search" :placeholder="j.buscar" class="w-full" /></div>
              <div class="min-h-0 flex-1 overflow-y-auto pl-6 pr-3"><UTree :key="`${buscaSaida}-${enspace}`" :items="variaveisSaida" size="sm" /></div>
            </div>
          </div>
          <button
            v-if="!saidaAberta"
            type="button"
            class="group absolute bottom-12 right-0 top-12 flex w-11 translate-x-full cursor-pointer flex-col items-center justify-center gap-4 rounded-r-2xl border border-l-0 border-default bg-muted shadow-xl transition-colors duration-200 hover:bg-success/5"
            :title="j.dadosSaida"
            @click="saidaAberta = true"
          >
            <UIcon name="i-lucide-arrow-right-from-line" class="size-5 text-success opacity-80 transition-opacity group-hover:opacity-100" />
            <span class="rotate-180 select-none pb-2 text-xs font-bold uppercase tracking-[0.2em] text-success opacity-80 [writing-mode:vertical-lr] group-hover:opacity-100">{{ j.saida }}</span>
          </button>

          <!-- Centro -->
          <div class="relative z-10 flex max-h-[75vh] min-h-[300px] w-full flex-col overflow-hidden rounded-xl border border-default bg-elevated/80 shadow-2xl backdrop-blur">
            <div class="flex shrink-0 items-center justify-between gap-3 rounded-t-xl border-b border-default bg-elevated px-5 py-3.5">
              <div class="flex min-w-0 items-center gap-3">
                <UIcon name="i-lucide-signature" class="size-5 shrink-0 text-dimmed" />
                <h2 class="truncate text-base font-semibold text-highlighted">{{ f.nos.assinatura }}</h2>
              </div>
              <UPopover>
                <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="j.fechar" />
                <template #content="{ close }">
                  <div class="flex flex-col gap-2 p-3">
                    <p class="text-sm">{{ j.descartar }}</p>
                    <div class="flex gap-2">
                      <UButton size="xs" color="error" :label="j.confirmar" @click="fechar" />
                      <UButton size="xs" color="neutral" variant="ghost" :label="j.cancelar" @click="close" />
                    </div>
                  </div>
                </template>
              </UPopover>
            </div>

            <div class="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <UFormField :label="ed.modo" :help="ed.modoAjuda" required>
                <USelect v-model="modo" :items="itensModo" value-key="value" class="w-full" />
              </UFormField>

              <USeparator :label="ed.secProvedor" icon="i-lucide-plug" />
              <div class="grid grid-cols-2 gap-x-4">
                <UFormField :label="ed.provedor" :help="ed.provedorAjuda" required>
                  <USelect v-model="provedor" :items="itensProvedor" value-key="value" class="w-full" />
                </UFormField>
                <UFormField :label="ed.credencial" :help="enspace ? undefined : ed.credencialAjuda" :required="!enspace">
                  <UInput v-if="enspace" :model-value="ed.semCredencial" disabled class="w-full" />
                  <USelect v-else v-model="credencial" :items="itensCredencial" value-key="value" class="w-full" />
                </UFormField>
              </div>
              <UAlert v-if="enspace" color="info" variant="subtle" icon="i-lucide-zap" :description="ed.saiNaHora" class="animate-[entrada_.2s_ease-out_both]" />

              <USeparator :label="ed.secEnvelope" icon="i-lucide-file-text" />
              <UFormField :label="ed.titulo" :help="ed.tituloAjuda"><UInput v-model="titulo" class="w-full font-mono" /></UFormField>
              <UFormField :label="ed.mensagem" :help="ed.mensagemAjuda"><UTextarea v-model="mensagem" :rows="2" autoresize class="w-full" /></UFormField>
              <UFormField :label="ed.origem">
                <USelect v-model="doc" :items="[{ value: 'variable', label: ed.docFluxo, ajuda: ed.docFluxoDesc }, { value: 'fixed', label: ed.docFixo, ajuda: ed.docFixoDesc }]" value-key="value" class="w-full">
                  <template #item-trailing="{ item }">
                    <UTooltip :text="item.ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                      <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="t.construtor.ajuda" />
                    </UTooltip>
                  </template>
                </USelect>
              </UFormField>
              <UFormField v-if="doc === 'variable'" :label="ed.documento" :help="ed.documentoAjuda">
                <UInput model-value="{{ gerar_arquivo.file }}" class="w-full font-mono" />
              </UFormField>
              <UFileUpload v-else :label="ed.docFixo" :description="ed.soltar" accept=".pdf,.docx" class="min-h-28 w-full" />
              <USwitch v-model="unir" :label="ed.unir" :description="ed.unirAjuda" />
              <UFormField v-if="enspace" :label="t.novo.tipo" :help="t.novo.tipoAjuda">
                <USelect v-model="tipo" :items="itensTipo" value-key="value" class="w-full" />
              </UFormField>

              <USeparator :label="ed.secSignatarios" icon="i-lucide-users" />
              <UFormField :label="ed.quem" :help="ed.quemAjuda">
                <USelect v-model="sig" :items="[{ value: 'fixed', label: ed.sigFixos, ajuda: ed.sigFixosDesc }, { value: 'list', label: ed.sigLista, ajuda: ed.sigListaDesc }, { value: 'both', label: ed.sigAmbos, ajuda: ed.sigAmbosDesc }]" value-key="value" class="w-full">
                  <template #item-trailing="{ item }">
                    <UTooltip :text="item.ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                      <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="t.construtor.ajuda" />
                    </UTooltip>
                  </template>
                </USelect>
              </UFormField>
              <UFormField v-if="sig !== 'list'" :label="ed.signatarios" :help="ed.signatariosAjuda" class="animate-[entrada_.2s_ease-out_both]">
                <div class="space-y-2">
                  <UCard v-for="(p, n) in fixos" :key="n" variant="outline" :ui="{ body: 'grid grid-cols-[1fr_1fr_auto] items-end gap-3 sm:p-3' }">
                    <UFormField :label="ed.nome" size="sm"><UInput v-model="p.nome" size="sm" class="w-full" /></UFormField>
                    <UFormField :label="ed.email" size="sm"><UInput v-model="p.email" size="sm" class="w-full" /></UFormField>
                    <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="sm" :aria-label="ed.remover" @click="fixos.splice(n, 1)" />
                    <UFormField :label="ed.papel" size="sm"><USelect v-model="p.papel" :items="itensPapel" value-key="value" size="sm" class="w-full" /></UFormField>
                    <UFormField :label="ed.ordem" size="sm"><UInput v-model="p.ordem" size="sm" class="w-full" /></UFormField>
                  </UCard>
                  <UButton :label="ed.adicionar" icon="i-lucide-plus" color="neutral" variant="outline" size="sm" @click="fixos.push({ nome: '', email: '', papel: 'signer', ordem: '' })" />
                </div>
              </UFormField>
              <UFormField v-if="sig !== 'fixed'" :label="ed.lista" :help="ed.listaAjuda">
                <UCard variant="outline" :ui="{ body: 'grid grid-cols-2 gap-3 sm:p-4' }">
                  <UFormField :label="ed.chaveNome" :help="ed.chaveAjuda" required size="sm"><UInput model-value="{{ workflow_input.input.terceirizados.nome }}" size="sm" class="w-full font-mono" /></UFormField>
                  <UFormField :label="ed.chaveEmail" :help="ed.chaveAjuda" required size="sm"><UInput model-value="{{ workflow_input.input.terceirizados.email }}" size="sm" class="w-full font-mono" /></UFormField>
                  <UFormField :label="ed.chavePapel" :help="ed.chavePapelAjuda" size="sm"><UInput model-value="" size="sm" class="w-full font-mono" /></UFormField>
                  <UFormField :label="ed.chaveOrdem" :help="ed.chaveAjuda" size="sm"><UInput model-value="{{ workflow_input.input.terceirizados.ordem }}" size="sm" class="w-full font-mono" /></UFormField>
                  <UFormField v-if="enspace && pedeCelular" :label="ed.chaveCelular" :help="ed.celularAjuda" size="sm" class="animate-[entrada_.2s_ease-out_both]">
                    <UInput v-model="celular" size="sm" class="w-full font-mono" />
                  </UFormField>
                </UCard>
              </UFormField>

              <template v-if="enspace">
                <USeparator :label="ed.secVerificacao" icon="i-lucide-shield-check" />
                <p class="text-xs text-muted">{{ ed.verificacaoAjuda }}</p>
                <Verificacoes v-model="verificacao" :t="t" compacto />
                <UFormField :label="t.novo.nivel">
                  <NivelDaAssinatura :t="t" :nivel="nivel" :minimo="minimo" />
                </UFormField>
                <UAlert
                  v-if="pedeQualificada"
                  color="error"
                  variant="subtle"
                  icon="i-lucide-badge-alert"
                  :description="t.novo.precisaQualificada(t.tiposDoc[tipo]!)"
                  :actions="[{ label: t.novo.usarCertisign, color: 'error', variant: 'outline', icon: 'i-lucide-arrow-right', onClick: () => { provedor = 'certisign' } }]"
                  class="animate-[entrada_.25s_ease-out_both]"
                />
                <UAlert
                  v-else-if="pedeAvancada"
                  color="warning"
                  variant="subtle"
                  icon="i-lucide-shield-alert"
                  :description="t.novo.precisaAvancada(t.tiposDoc[tipo]!)"
                  :actions="[{ label: t.novo.exigirCodigo, color: 'warning', variant: 'outline', icon: 'i-lucide-mail-check', onClick: () => { verificacao = ['codigoEmail'] } }]"
                  class="animate-[entrada_.25s_ease-out_both]"
                />
              </template>

              <USeparator :label="ed.secConfig" icon="i-lucide-settings-2" />
              <div class="grid grid-cols-2 gap-x-4">
                <UFormField :label="ed.expira" :help="ed.expiraAjuda"><UInputNumber v-model="expira" :min="1" class="w-full" /></UFormField>
              </div>
              <USwitch v-model="aguardar" :label="ed.aguardar" :description="ed.aguardarAjuda" />
              <UFormField v-if="aguardar" :label="ed.recusa">
                <USelect v-model="recusa" :items="[{ value: 'stop', label: ed.recusaParar, ajuda: ed.recusaPararDesc }, { value: 'continue', label: ed.recusaSeguir, ajuda: ed.recusaSeguirDesc }]" value-key="value" class="w-full">
                  <template #item-trailing="{ item }">
                    <UTooltip :text="item.ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                      <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="t.construtor.ajuda" />
                    </UTooltip>
                  </template>
                </USelect>
              </UFormField>

              <USeparator :label="ed.secChancela" icon="i-lucide-stamp" />
              <USwitch v-model="chancela" :label="ed.chancela" :description="ed.chancelaAjuda" />
            </div>

            <div class="flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-b-xl border-t border-default bg-elevated px-5 py-3">
              <div class="flex min-w-0 items-center gap-2">
                <span v-if="bloqueado" class="text-xs text-error">{{ ed.bloqueado }}</span>
                <span v-else-if="modificado" class="flex items-center gap-1.5 text-xs text-warning">
                  <span class="size-1.5 animate-pulse rounded-full bg-warning" />{{ j.modificado }}
                </span>
              </div>
              <div class="flex shrink-0 items-center gap-2">
                <UButton v-if="modificado" :label="j.cancelar" color="neutral" variant="outline" @click="confirmarDescarte = true" />
                <UButton
                  :label="modificado ? j.salvarFechar : j.fechar"
                  :icon="modificado ? 'i-lucide-check' : undefined"
                  :disabled="modificado && bloqueado"
                  :loading="salvando"
                  @click="modificado ? salvarEFechar() : fechar()"
                />
              </div>
            </div>
          </div>
        </div>
      </template>
    </UModal>

    <UModal v-model:open="confirmarDescarte" :title="j.descartar" :ui="{ footer: 'justify-end' }">
      <template #footer>
        <UButton :label="j.cancelar" color="neutral" variant="ghost" @click="confirmarDescarte = false" />
        <UButton :label="j.confirmar" color="error" @click="() => { confirmarDescarte = false; fechar() }" />
      </template>
    </UModal>
  </div>
</template>
