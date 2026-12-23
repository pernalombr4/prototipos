<script setup lang="ts">
/**
 * O modal dos 6 nós da rodada 13. A moldura (cabeçalho, ENTRADA, SAÍDA e rodapé) é a do develop; o corpo é o formulário
 * de cada nó. O painel de ENTRADA lista as variáveis de todos os nós anteriores, por nó, com o valor de exemplo.
 */
import type { Configuracao, Fluxo } from './nos'
import { ehGerador, iconeDoNo } from './nos'
import { errosDe, quantasSaidas } from './documento'
import type { Variavel } from './variaveis'
import { CONTEXTO, TENTATIVAS, criarContexto, variaveisAntesDe, variaveisDeSaidaDe } from './variaveis'
import type { Textos } from './textos'
import CampoDoNo from './_CampoDoNo.vue'
import FormGerar from './_FormGerar.vue'
import FormPlanilha from './_FormPlanilha.vue'
import FormCarimbar from './_FormCarimbar.vue'
import FormJuntar from './_FormJuntar.vue'
import FormAprovacao from './_FormAprovacao.vue'

const props = defineProps<{ t: Textos, fluxo: Fluxo, no: string, validarAoAbrir?: boolean, mvp?: boolean }>()
const aberto = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ salvar: [c: Configuracao], gerenciarChancelas: [] }>()

const toast = useToast()
const copiar = (c: Configuracao): Configuracao => JSON.parse(JSON.stringify(c))
const rascunho = ref<Configuracao>(copiar(props.fluxo.configs[props.no]!))
const base = JSON.stringify(rascunho.value)
const tentouSalvar = ref(!!props.validarAoAbrir)
const salvando = ref(false)
const amplo = ref(false)

const grupos = computed(() => variaveisAntesDe(props.fluxo, props.no, props.t))
const contexto = criarContexto(grupos)
provide(CONTEXTO, contexto)
const { arrastando } = contexto
const tentativas = ref(0)
provide(TENTATIVAS, tentativas)

const titulo = computed(() => props.t.r13.nos[rascunho.value.tipo].titulo)
const modificado = computed(() => JSON.stringify(rascunho.value) !== base)
const varios = (chave: string) => !!contexto.achar(chave)?.variavel.varios
const erros = computed(() => tentouSalvar.value ? errosDe(rascunho.value, varios) : [])

function salvar() {
  tentouSalvar.value = true
  if (erros.value.length) {
    tentativas.value++
    nextTick(() => document.querySelector('[data-erro="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
    return
  }
  salvando.value = true
  setTimeout(() => {
    emit('salvar', copiar(rascunho.value))
    salvando.value = false
    aberto.value = false
    toast.add({ title: props.t.proposta.salvo, icon: 'i-lucide-circle-check', color: 'success' })
  }, 450)
}

/* ---------- painéis ---------- */

const painel = ref<'nenhum' | 'entrada' | 'saida'>('nenhum')
const filtro = ref('')
const fechados = ref<string[]>([])
const filtrados = computed(() => {
  const f = filtro.value.trim().toLowerCase()
  return grupos.value
    .map(g => ({ ...g, variaveis: g.variaveis.flatMap(v => [v, ...(v.campos ?? [])]).filter(v => !f || v.nome.toLowerCase().includes(f) || v.chave.includes(f)) }))
    .filter(g => g.variaveis.length)
})
function alternar(no: string) {
  fechados.value = fechados.value.includes(no) ? fechados.value.filter(x => x !== no) : [...fechados.value, no]
}
function arrastar(e: DragEvent, v: Variavel) {
  e.dataTransfer?.setData('text/plain', v.chave)
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'copy'
  arrastando.value = v
}

const saidas = computed(() => variaveisDeSaidaDe({ ...props.fluxo, configs: { ...props.fluxo.configs, [props.no]: rascunho.value } }, props.no, props.t))
const caminhos = computed(() => {
  const n = props.t.nos.saidas
  const q = quantasSaidas(rascunho.value)
  return q === 1 ? [] : [n.aprovado, n.recusado, n.prazo].slice(0, q)
})
</script>

<template>
  <UModal v-model:open="aberto" :title="titulo" :dismissible="!modificado" :ui="{ content: 'max-w-none w-auto bg-transparent shadow-none ring-0 divide-y-0 overflow-visible' }">
    <template #content>
      <div class="flex items-center">
        <div
          class="relative z-10 flex max-h-[min(88dvh,860px)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-default bg-default shadow-xl transition-[width] duration-300 ease-out"
          :class="amplo ? 'sm:w-[min(960px,calc(100vw-24rem))]' : 'sm:w-[680px]'"
        >
          <div class="flex items-center gap-2 border-b border-default px-5 py-4">
            <UIcon :name="iconeDoNo[rascunho.tipo]" class="size-4 text-muted" />
            <h2 class="flex-1 text-base font-semibold text-highlighted">{{ titulo }}</h2>
            <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="t.modal.fechar" @click="aberto = false" />
          </div>

          <div class="min-h-0 flex-1 space-y-7 overflow-y-auto px-5 py-5">
            <CampoDoNo :campo="{ label: t.modal.nomeDoNo, ajuda: t.modal.ajudaNome }">
              <UInput v-model="rascunho.label" :placeholder="titulo" class="w-full" />
            </CampoDoNo>
            <FormGerar v-if="ehGerador(rascunho)" v-model="rascunho" v-model:amplo="amplo" :t="t" :erros="erros" />
            <FormPlanilha v-else-if="rascunho.tipo === 'planilha'" v-model="rascunho" :t="t" :erros="erros" />
            <FormCarimbar v-else-if="rascunho.tipo === 'carimbar'" v-model="rascunho" :t="t" :erros="erros" @gerenciar-chancelas="emit('gerenciarChancelas')" />
            <FormJuntar v-else-if="rascunho.tipo === 'juntar'" v-model="rascunho" :t="t" :erros="erros" />
            <FormAprovacao v-else-if="rascunho.tipo === 'aprovacao'" v-model="rascunho" :t="t" :erros="erros" :sem-edicao="mvp" />
          </div>

          <div class="flex items-center gap-2 border-t border-default px-5 py-3">
            <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
              <span v-if="erros.length" class="flex items-center gap-1.5 text-xs text-error"><UIcon name="i-lucide-circle-alert" class="size-3.5" />{{ t.proposta.erros.resumo(erros.length) }}</span>
              <span v-else-if="modificado" class="flex items-center gap-1.5 text-xs text-warning"><span class="size-1.5 rounded-full bg-warning" />{{ t.modal.modificado }}</span>
            </Transition>
            <span class="flex-1" />
            <template v-if="modificado || tentouSalvar">
              <UButton :label="t.modal.cancelar" color="neutral" variant="outline" @click="aberto = false" />
              <UButton :label="t.modal.salvarEFechar" icon="i-lucide-check" :loading="salvando" @click="salvar" />
            </template>
            <UButton v-else :label="t.modal.fechar" @click="aberto = false" />
          </div>
        </div>

        <!-- ENTRADA (moldura do develop) -->
        <button
          v-if="painel !== 'entrada'"
          type="button"
          class="order-first -mr-2 hidden h-64 w-12 items-center justify-center rounded-l-xl border border-r-0 border-default bg-default/80 transition-colors hover:bg-elevated sm:flex"
          :aria-label="t.modal.variaveisDeEntrada"
          @click="painel = 'entrada'"
        >
          <span class="flex rotate-180 items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary [writing-mode:vertical-rl]">{{ t.modal.entrada }}</span>
        </button>
        <section v-else class="order-first -mr-1 hidden max-h-[min(76dvh,680px)] w-72 flex-col overflow-hidden rounded-l-xl border border-r-0 border-default bg-default shadow-lg sm:flex" :aria-label="t.modal.variaveisDeEntrada" data-painel-entrada>
          <div class="flex items-center gap-2 border-b border-default px-3 py-3">
            <span class="flex size-7 items-center justify-center rounded-md bg-elevated text-primary"><UIcon name="i-lucide-arrow-right-to-line" class="size-4" /></span>
            <h3 class="flex-1 text-sm font-semibold text-highlighted">{{ t.modal.variaveisDeEntrada }}</h3>
            <UButton icon="i-lucide-panel-left-close" color="neutral" variant="ghost" size="xs" :aria-label="t.modal.recolher" @click="painel = 'nenhum'" />
          </div>
          <div class="space-y-2 px-3 pt-3">
            <p class="text-xs text-muted">{{ t.modal.arrasteAsVariaveis }}</p>
            <UInput v-model="filtro" icon="i-lucide-search" :placeholder="t.modal.filtrar" size="sm" class="w-full" />
          </div>
          <div class="min-h-0 flex-1 overflow-y-auto px-2 pb-3 pt-2 text-sm">
            <div v-for="g in filtrados" :key="g.no">
              <button type="button" class="flex w-full items-center gap-1.5 rounded px-1 py-1 text-left text-default transition-colors hover:bg-elevated" :aria-expanded="!fechados.includes(g.no)" @click="alternar(g.no)">
                <UIcon name="i-lucide-chevron-down" class="size-3.5 shrink-0 text-muted transition-transform duration-150" :class="fechados.includes(g.no) && '-rotate-90'" />
                <UIcon :name="g.icone" class="size-3.5 shrink-0 text-muted" />
                <span class="truncate font-medium">{{ g.nome }}</span>
              </button>
              <template v-if="!fechados.includes(g.no)">
                <div
                  v-for="v in g.variaveis"
                  :key="v.chave"
                  draggable="true"
                  class="flex cursor-grab items-start gap-2 rounded py-1 pl-6 pr-2 transition-colors hover:bg-elevated active:cursor-grabbing"
                  :class="v.lista && 'ml-4 border-l border-default'"
                  :title="v.chave"
                  :data-variavel-de-entrada="v.chave"
                  @dragstart="arrastar($event, v)"
                  @dragend="arrastando = null"
                >
                  <UIcon :name="v.icone" class="mt-0.5 size-3.5 shrink-0" :class="['File', 'Item', 'List'].includes(v.tipo) ? 'text-primary' : 'text-muted'" />
                  <span class="min-w-0">
                    <span class="block truncate text-default">{{ v.nome }}</span>
                    <span v-if="v.exemplo" class="block truncate text-xs text-muted">{{ v.exemplo }}</span>
                  </span>
                </div>
              </template>
            </div>
            <p v-if="!filtrados.length" class="px-2 py-4 text-center text-xs text-muted">{{ t.r13.variavel.nenhuma }}</p>
          </div>
        </section>

        <!-- SAÍDA (moldura do develop) -->
        <button
          v-if="painel !== 'saida'"
          type="button"
          class="-ml-2 hidden h-64 w-12 items-center justify-center rounded-r-xl border border-l-0 border-default bg-default/80 transition-colors hover:bg-elevated sm:flex"
          :aria-label="t.modal.variaveisDeSaida"
          @click="painel = 'saida'"
        >
          <span class="flex rotate-180 items-center gap-2 text-xs font-semibold tracking-[0.2em] text-success [writing-mode:vertical-rl]">{{ t.modal.saida }}</span>
        </button>
        <section v-else class="-ml-1 hidden max-h-[min(76dvh,680px)] w-72 flex-col overflow-hidden rounded-r-xl border border-l-0 border-default bg-default shadow-lg sm:flex" :aria-label="t.modal.variaveisDeSaida" data-painel-saida>
          <div class="flex items-center gap-2 border-b border-default px-3 py-3">
            <span class="flex size-7 items-center justify-center rounded-md bg-elevated text-success"><UIcon name="i-lucide-arrow-right-from-line" class="size-4" /></span>
            <div class="min-w-0 flex-1">
              <h3 class="text-sm font-semibold text-highlighted">{{ t.r13.saidas.titulo }}</h3>
              <p class="text-xs text-muted">{{ t.r13.saidas.subtitulo }}</p>
            </div>
            <UButton icon="i-lucide-panel-right-close" color="neutral" variant="ghost" size="xs" class="self-start" :aria-label="t.modal.recolher" @click="painel = 'nenhum'" />
          </div>
          <div class="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 py-3 text-sm">
            <div v-if="caminhos.length" class="flex flex-wrap gap-1.5 pb-1">
              <UBadge v-for="(s, i) in caminhos" :key="s" :color="i === 0 ? 'success' : i === 1 ? 'error' : 'warning'" variant="subtle" size="sm" icon="i-lucide-git-fork">{{ s }}</UBadge>
            </div>
            <div v-for="v in saidas" :key="v.chave" class="flex items-start gap-2 py-0.5" :title="v.chave">
              <UIcon :name="v.icone" class="mt-0.5 size-3.5 shrink-0" :class="v.tipo === 'File' ? 'text-primary' : 'text-muted'" />
              <span class="min-w-0">
                <span class="block truncate text-default">{{ v.nome }}</span>
                <span v-if="v.exemplo" class="block truncate text-xs text-muted">{{ v.exemplo }}</span>
              </span>
            </div>
            <p class="border-t border-default pt-3 text-xs text-muted">{{ rascunho.tipo === 'aprovacao' ? t.r13.saidas.dicaDaAprovacao : t.r13.saidas.dicaDoArquivo }}</p>
          </div>
        </section>
      </div>
    </template>
  </UModal>
</template>
