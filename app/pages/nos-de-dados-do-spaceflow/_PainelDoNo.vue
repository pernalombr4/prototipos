<script setup lang="ts">
/**
 * O painel do nó, na moldura do develop: título com ícone, ENTRADA à esquerda, SAÍDA à direita e o rodapé
 * Modificado, Cancelar e Salvar e fechar. O corpo vem de cada nó pelo slot.
 *
 * PROPOSTA dentro da moldura (tela 4): a aba ENTRADA ganha o grupo "Data e hora", com Agora e Hoje no fuso do fluxo,
 * e o grupo "Funções", com as funções de data e de lista e o resultado delas agora. O resto das Variáveis de Entrada
 * (os nós anteriores e os campos) segue o desenho do develop.
 */
import type { Textos } from './textos'
import { AGORA, HOJE } from './mocks'

const props = defineProps<{
  t: Textos
  titulo: string
  icone: string
  /** Nome do fuso escolhido no painel do fluxo, como aparece na tela. */
  fuso: string
  fluxo: 'lembretes' | 'encerramento'
  /** O nó está dentro da volta do Iterador: o item atual aparece nas variáveis. */
  dentroDoLaco?: boolean
  /** O próprio nó de busca: as saídas dele ainda não existem na entrada. */
  antesDaBusca?: boolean
  /** Quantos itens o teste da busca trouxe, para o resultado de contar(). */
  quantidade: number
  titulosDaBusca: string[]
  saidas: { nome: string, cor: 'success' | 'error' | 'info' }[]
  variaveisDeSaida: { nome: string, icone: string }[]
  painelInicial?: 'nenhum' | 'entrada' | 'saida'
}>()

const aberto = defineModel<boolean>('open', { default: false })
const modificado = ref(false)
const salvando = ref(false)
const painel = ref<'nenhum' | 'entrada' | 'saida'>(props.painelInicial ?? 'nenhum')
watch(aberto, (a) => {
  if (a) {
    painel.value = props.painelInicial ?? 'nenhum'
    modificado.value = false
  }
})
watch(() => props.painelInicial, p => { painel.value = p ?? 'nenhum' })

function marcarModificado() { modificado.value = true }
defineExpose({ marcarModificado })

function salvar() {
  salvando.value = true
  setTimeout(() => {
    salvando.value = false
    aberto.value = false
  }, 600)
}

/* ---------- ENTRADA: variáveis e funções ---------- */

const filtro = ref('')
const v = computed(() => props.t.variaveis)
const fmtData = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit', year: 'numeric' }))
const fmtDataHora = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }))

interface Variavel { chave: string, nome: string, icone: string, valor?: string, filhos?: string[] }
interface Grupo { titulo: string, nota?: string, itens: Variavel[] }

const grupos = computed<Grupo[]>(() => {
  const c = props.t.crud.campos
  const lista: Grupo[] = [
    {
      titulo: v.value.dataHora,
      nota: v.value.noFuso(props.fuso),
      itens: [
        { chave: '{{agora}}', nome: v.value.agora, icone: 'i-lucide-clock', valor: fmtDataHora.value.format(AGORA) },
        { chave: '{{hoje}}', nome: v.value.hoje, icone: 'i-lucide-calendar', valor: fmtData.value.format(HOJE) },
      ],
    },
  ]
  if (props.fluxo === 'lembretes') {
    lista.push({ titulo: `${v.value.start} ${props.t.modal.gatilho}`, itens: [{ chave: '{{Start.data}}', nome: v.value.dataDoDisparo, icone: 'i-lucide-calendar-clock' }] })
    if (!props.antesDaBusca) lista.push({
      titulo: props.t.fluxos.lembretes.proposta.buscar!.t,
      itens: [
        { chave: '{{Buscar pendências.itens}}', nome: props.t.buscar.variaveis.itens, icone: 'i-lucide-list' },
        { chave: '{{Buscar pendências.quantidade}}', nome: props.t.buscar.variaveis.quantidade, icone: 'i-lucide-hash' },
        { chave: '{{Buscar pendências.primeiro item}}', nome: props.t.buscar.variaveis.primeiro, icone: 'i-lucide-file' },
      ],
    })
    if (props.dentroDoLaco) {
      lista.push({
        titulo: props.t.fluxos.lembretes.proposta.paraCada!.t,
        itens: [
          { chave: '{{Para cada pendência.item atual}}', nome: props.t.iterador.variaveis.item, icone: 'i-lucide-file', filhos: [c.titulo!, c.responsavel!, c.prazo!, c.ultimo_lembrete!] },
          { chave: '{{Para cada pendência.posicao}}', nome: props.t.iterador.variaveis.posicao, icone: 'i-lucide-hash' },
          { chave: '{{Para cada pendência.total}}', nome: props.t.iterador.variaveis.total, icone: 'i-lucide-hash' },
        ],
      })
    }
  }
  else {
    lista.push({
      titulo: `${v.value.start} ${props.t.modal.gatilho}`,
      itens: [{ chave: '{{Start.item}}', nome: v.value.item, icone: 'i-lucide-file', filhos: [c.titulo!, c.responsavel!, c.status!, c.parecer_final!, c.rascunho_do_parecer!] }],
    })
  }
  const f = filtro.value.trim().toLowerCase()
  if (!f) return lista
  return lista.map(g => ({ ...g, itens: g.itens.filter(i => i.nome.toLowerCase().includes(f) || i.chave.toLowerCase().includes(f)) })).filter(g => g.itens.length)
})

/** Resultado de cada função de exemplo, calculado sobre o "agora" fixo do protótipo. */
const resultados = computed(() => {
  const mais7 = new Date(HOJE)
  mais7.setDate(mais7.getDate() + 7)
  const segunda = new Date(HOJE)
  segunda.setDate(segunda.getDate() - ((segunda.getDay() + 6) % 7))
  const juntos = props.titulosDaBusca.slice(0, 2).join(', ')
  return [
    fmtData.value.format(mais7),
    '7',
    fmtDataHora.value.format(AGORA).replace(',', ''),
    fmtData.value.format(segunda),
    String(props.quantidade),
    props.titulosDaBusca.length > 2 ? `${juntos}, ...` : juntos,
  ]
})

const funcoes = computed(() => {
  const f = filtro.value.trim().toLowerCase()
  return v.value.lista.map((x, i) => ({ ...x, resultado: resultados.value[i]! }))
    .filter(x => !f || x.nome.toLowerCase().includes(f))
})

const copiado = ref('')
function copiar(texto: string) {
  navigator.clipboard?.writeText(texto).catch(() => {})
  copiado.value = texto
  setTimeout(() => { if (copiado.value === texto) copiado.value = '' }, 1400)
}
function arrastar(e: DragEvent, texto: string) {
  e.dataTransfer?.setData('text/plain', texto)
}
</script>

<template>
  <UModal
    v-model:open="aberto"
    :dismissible="!modificado"
    :ui="{ content: 'max-w-none w-auto bg-transparent shadow-none ring-0 divide-y-0 overflow-visible' }"
  >
    <template #content>
      <div class="flex items-center">
        <div class="relative z-10 flex max-h-[min(90dvh,860px)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-default bg-default shadow-xl sm:w-[640px]">
          <!-- Cabeçalho (moldura do develop) -->
          <div class="flex items-center gap-2 border-b border-default px-5 py-4">
            <UIcon :name="icone" class="size-4 text-muted" />
            <h2 class="flex-1 text-base font-semibold text-highlighted">{{ titulo }}</h2>
            <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="t.modal.fechar" @click="aberto = false" />
          </div>

          <!-- "Copiado" anunciado ao leitor de tela -->
          <p class="sr-only" role="status">{{ copiado ? v.copiado : '' }}</p>

          <!-- Corpo: o nó -->
          <div class="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5" @input="marcarModificado" @change="marcarModificado">
            <slot />
          </div>

          <!-- Rodapé (cópia do develop) -->
          <div class="flex items-center gap-2 border-t border-default px-5 py-3">
            <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <span v-if="modificado" class="flex items-center gap-1.5 text-xs text-warning">
                <span class="size-1.5 rounded-full bg-warning" />{{ t.modal.modificado }}
              </span>
            </Transition>
            <span class="flex-1" />
            <template v-if="modificado">
              <UButton :label="t.modal.cancelar" color="neutral" variant="outline" @click="aberto = false" />
              <UButton :label="t.modal.salvarEFechar" icon="i-lucide-check" :loading="salvando" @click="salvar" />
            </template>
            <UButton v-else :label="t.modal.fechar" @click="aberto = false" />
          </div>
        </div>

        <!-- ENTRADA, à esquerda (moldura do develop) -->
        <button
          v-if="painel !== 'entrada'"
          type="button"
          class="order-first -mr-2 hidden h-64 w-12 items-center justify-center rounded-l-xl border border-r-0 border-default bg-default/80 transition-colors hover:bg-elevated sm:flex"
          :aria-label="t.modal.variaveisDeEntrada"
          @click="painel = 'entrada'"
        >
          <span class="flex rotate-180 items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary [writing-mode:vertical-rl]">{{ t.modal.entrada }}</span>
        </button>
        <section
          v-else
          class="order-first -mr-1 hidden max-h-[min(80dvh,680px)] w-80 flex-col overflow-hidden rounded-l-xl border border-r-0 border-default bg-default shadow-lg sm:flex"
          :aria-label="t.modal.variaveisDeEntrada"
        >
          <div class="flex items-center gap-2 border-b border-default px-3 py-3">
            <span class="flex size-7 items-center justify-center rounded-md bg-elevated text-primary"><UIcon name="i-lucide-arrow-right-to-line" class="size-4" /></span>
            <h3 class="flex-1 text-sm font-semibold text-highlighted">{{ t.modal.variaveisDeEntrada }}</h3>
            <UButton icon="i-lucide-panel-left-close" color="neutral" variant="ghost" size="xs" :aria-label="t.modal.recolher" @click="painel = 'nenhum'" />
          </div>
          <div class="space-y-2 px-3 pt-3">
            <p class="text-xs text-muted">{{ v.comoUsar }}</p>
            <UInput v-model="filtro" icon="i-lucide-search" :placeholder="t.modal.filtrar" size="sm" class="w-full" />
          </div>
          <div class="min-h-0 flex-1 space-y-3 overflow-y-auto px-2 pb-3 pt-3 text-sm">
            <div v-for="(g, gi) in grupos" :key="g.titulo" class="space-y-0.5" :style="{ animation: `entrada .3s ease-out ${gi * 50}ms backwards` }">
              <p class="flex items-center gap-1 px-1 text-default">
                <UIcon name="i-lucide-chevron-down" class="size-3.5 text-muted" />
                <span class="font-medium">{{ g.titulo }}</span>
              </p>
              <p v-if="g.nota" class="flex items-center gap-1 pb-1 pl-6 text-xs text-muted">
                <UIcon name="i-lucide-globe" class="size-3" />{{ g.nota }}
              </p>
              <template v-for="item in g.itens" :key="item.chave">
                <button
                  type="button"
                  draggable="true"
                  class="flex w-full cursor-grab items-center gap-1.5 rounded py-1 pl-6 pr-2 text-left text-default transition-colors hover:bg-elevated active:cursor-grabbing"
                  :title="item.chave"
                  @dragstart="arrastar($event, item.chave)"
                  @click="copiar(item.chave)"
                >
                  <UIcon :name="item.icone" class="size-3.5 shrink-0 text-primary" />
                  <span class="truncate">{{ item.nome }}</span>
                  <span v-if="copiado === item.chave" class="ml-auto text-xs text-success">{{ v.copiado }}</span>
                  <span v-else-if="item.valor" class="ml-auto font-mono text-xs text-muted">{{ item.valor }}</span>
                </button>
                <p v-for="f in item.filhos ?? []" :key="f" class="truncate py-0.5 pl-11 pr-2 text-xs text-muted">{{ f }}</p>
              </template>
            </div>

            <!-- Funções (PROPOSTA) -->
            <div v-if="funcoes.length" class="space-y-1">
              <p class="flex items-center gap-1 px-1 text-default">
                <UIcon name="i-lucide-chevron-down" class="size-3.5 text-muted" />
                <span class="font-medium">{{ v.funcoes }}</span>
              </p>
              <button
                v-for="f in funcoes"
                :key="f.nome"
                type="button"
                draggable="true"
                class="block w-full cursor-grab rounded py-1.5 pl-6 pr-2 text-left transition-colors hover:bg-elevated active:cursor-grabbing"
                @dragstart="arrastar($event, f.exemplo)"
                @click="copiar(f.exemplo)"
              >
                <span class="flex items-center gap-1.5">
                  <UIcon name="i-lucide-square-function" class="size-3.5 shrink-0 text-primary" />
                  <code class="truncate text-xs text-highlighted">{{ f.nome }}</code>
                  <span v-if="copiado === f.exemplo" class="ml-auto text-xs text-success">{{ v.copiado }}</span>
                </span>
                <span class="mt-0.5 block text-xs text-muted">{{ f.ajuda }}</span>
                <span class="mt-1 flex flex-wrap items-center gap-1 text-xs">
                  <code class="rounded bg-elevated px-1 py-0.5 text-toned">{{ f.exemplo }}</code>
                  <UIcon name="i-lucide-arrow-right" class="size-3 text-dimmed" />
                  <span class="font-mono text-highlighted">{{ f.resultado }}</span>
                </span>
              </button>
            </div>
          </div>
        </section>

        <!-- SAÍDA, à direita (moldura do develop) -->
        <button
          v-if="painel !== 'saida'"
          type="button"
          class="-ml-2 hidden h-64 w-12 items-center justify-center rounded-r-xl border border-l-0 border-default bg-default/80 transition-colors hover:bg-elevated sm:flex"
          :aria-label="t.modal.variaveisDeSaida"
          @click="painel = 'saida'"
        >
          <span class="flex rotate-180 items-center gap-2 text-xs font-semibold tracking-[0.2em] text-success [writing-mode:vertical-rl]">{{ t.modal.saida }}</span>
        </button>
        <section
          v-else
          class="-ml-1 hidden max-h-[min(70dvh,560px)] w-72 flex-col overflow-hidden rounded-r-xl border border-l-0 border-default bg-default shadow-lg sm:flex"
          :aria-label="t.modal.variaveisDeSaida"
        >
          <div class="flex items-center gap-2 border-b border-default px-3 py-3">
            <span class="flex size-7 items-center justify-center rounded-md bg-elevated text-success"><UIcon name="i-lucide-arrow-right-from-line" class="size-4" /></span>
            <h3 class="flex-1 text-sm font-semibold text-highlighted">{{ t.modal.variaveisDeSaida }}</h3>
            <UButton icon="i-lucide-panel-right-close" color="neutral" variant="ghost" size="xs" :aria-label="t.modal.recolher" @click="painel = 'nenhum'" />
          </div>
          <div class="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3 text-sm">
            <div v-if="saidas.length" class="space-y-1.5">
              <p class="text-xs font-medium text-muted">{{ t.modal.saidasDoNo }}</p>
              <div class="flex flex-wrap gap-1.5">
                <UBadge v-for="s in saidas" :key="s.nome" :color="s.cor" variant="subtle" size="sm" icon="i-lucide-git-fork">{{ s.nome }}</UBadge>
              </div>
            </div>
            <div v-for="x in variaveisDeSaida" :key="x.nome" class="flex items-center gap-1.5 rounded py-1 pl-1 pr-2">
              <UIcon :name="x.icone" class="size-3.5 shrink-0 text-muted" />
              <span class="flex-1 truncate">{{ x.nome }}</span>
            </div>
          </div>
        </section>
      </div>
    </template>
  </UModal>
</template>
