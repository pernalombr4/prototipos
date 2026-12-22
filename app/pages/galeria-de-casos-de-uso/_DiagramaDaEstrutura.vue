<script setup lang="ts">
import { LIMITE_PARA_AGRUPAR, MEDIDA, ORDEM_DO_RESUMO, comVizinhas, desenhar, type CategoriaDoDiagrama, type Linha } from './diagrama'
import type { Textos } from './textos'

/**
 * Rodada 9: o diagrama da estrutura, no lugar do `MermaidDiagram.vue` do
 * produto (a spec não deixa instalar o Mermaid). Mesma notação do `erDiagram`
 * e os mesmos controles do produto (zoom, ajustar, baixar), com as melhorias
 * pedidas: nome de tela, tipo legível, campos só no clique, busca, bloco das
 * categorias sem relação e o resumo do que pertence a cada categoria.
 */
const props = withDefaults(defineProps<{
  t: Textos
  categorias: CategoriaDoDiagrama[]
  estado?: 'pronto' | 'carregando' | 'erro'
  telaCheia?: boolean
}>(), { estado: 'pronto', telaCheia: false })
const emit = defineEmits<{ telaCheia: [], tentarDeNovo: [] }>()

const toast = useToast()

const busca = ref('')
const abertas = ref<Set<string>>(new Set())
const abertaNoBloco = ref<string | null>(null)
const sobre = ref<string | null>(null)

const porId = computed(() => new Map(props.categorias.map(c => [c.id, c])))

function normaliza(texto: string) {
  return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
}

const achadas = computed(() => {
  const termo = normaliza(busca.value.trim())
  if (!termo) return null
  return new Set(props.categorias.filter(c => normaliza(c.nome).includes(termo)).map(c => c.id))
})

const visiveis = computed(() => (achadas.value ? comVizinhas(props.categorias, achadas.value) : new Set(props.categorias.map(c => c.id))))

const agrupar = computed(() => !achadas.value && props.categorias.length > LIMITE_PARA_AGRUPAR)

const desenho = computed(() => desenhar(props.categorias, visiveis.value, abertas.value, agrupar.value, abertaNoBloco.value))

const posicao = computed(() => new Map(desenho.value.caixas.map(c => [c.id, c])))

const ligadas = computed(() => {
  const m = new Map<string, number>()
  for (const c of props.categorias) {
    for (const f of c.campos) {
      if (!f.destino || f.destino === c.id) continue
      m.set(c.id, (m.get(c.id) ?? 0) + 1)
      m.set(f.destino, (m.get(f.destino) ?? 0) + 1)
    }
  }
  return m
})

const totais = computed(() => {
  const com = props.categorias.filter(c => ligadas.value.get(c.id)).length
  return { todas: props.categorias.length, com, sem: props.categorias.length - com }
})

function resumo(c: CategoriaDoDiagrama) {
  const partes = ORDEM_DO_RESUMO.filter(k => c.pertence[k] > 0)
    .map(k => `${c.pertence[k]} ${c.pertence[k] === 1 ? props.t.pertence[k].um : props.t.pertence[k].varios}`)
  return [props.t.nCampos(c.campos.length), partes.join(', ')].filter(Boolean).join(' · ')
}

function alternar(id: string) {
  const s = new Set(abertas.value)
  if (s.has(id)) s.delete(id)
  else s.add(id)
  abertas.value = s
  if (props.categorias.length <= LIMITE_PARA_AGRUPAR) nextTick(ajustar)
}

/* ------------------------------ as linhas ------------------------------ */

function emDestaque(l: Linha) {
  return [l.de, l.para].some(id => abertas.value.has(id) || sobre.value === id || achadas.value?.has(id))
}

function geometria(l: Linha) {
  const de = posicao.value.get(l.de)
  const para = posicao.value.get(l.para)
  if (!de || !para) return null
  const y1 = abertas.value.has(l.de)
    ? de.y + MEDIDA.cabecalho + MEDIDA.resumo + MEDIDA.folga + l.indice * MEDIDA.linha + MEDIDA.linha / 2
    : de.y + MEDIDA.cabecalho / 2
  const y2 = para.y + MEDIDA.cabecalho / 2
  const mesmaColuna = de.x === para.x
  const deDireita = de.x > para.x
  const x1 = deDireita ? de.x : de.x + MEDIDA.largura
  const x2 = deDireita || mesmaColuna ? para.x + MEDIDA.largura : para.x
  const s1 = deDireita ? -1 : 1
  const s2 = deDireita || mesmaColuna ? 1 : -1
  const curva = mesmaColuna ? 70 : Math.max(50, Math.abs(x2 - x1) / 2)
  const d = `M ${x1} ${y1} C ${x1 + s1 * curva} ${y1}, ${x2 + s2 * curva} ${y2}, ${x2} ${y2}`
  const pe = (x: number, y: number, s: number) => `M ${x + s * 12} ${y} L ${x} ${y - 6} M ${x + s * 12} ${y} L ${x} ${y} M ${x + s * 12} ${y} L ${x} ${y + 6}`
  const um = (x: number, y: number, s: number) => `M ${x + s * 9} ${y - 6} L ${x + s * 9} ${y + 6}`
  const marcas = pe(x1, y1, s1) + ' ' + (l.multipla ? pe(x2, y2, s2) : um(x2, y2, s2))
  const meio = mesmaColuna ? { x: x1 + curva * 0.75, y: (y1 + y2) / 2 } : { x: (x1 + x2) / 2, y: (y1 + y2) / 2 }
  return { d, marcas, meio }
}

/* ------------------------------ zoom e arraste ------------------------------ */

const tela = useTemplateRef<HTMLElement>('tela')
const vista = reactive({ x: 0, y: 0, k: 1 })
const animar = ref(false)

function ajustar() {
  const el = tela.value
  if (!el) return
  const { largura, altura } = desenho.value
  const w = el.clientWidth
  const h = el.clientHeight
  if (!w || !h || !largura) return
  const k = Math.min((w - 48) / largura, (h - 48) / altura, 1.1)
  animar.value = true
  vista.k = Math.max(k, 0.15)
  vista.x = (w - largura * vista.k) / 2
  vista.y = (h - altura * vista.k) / 2
  setTimeout(() => (animar.value = false), 320)
}

function zoom(fator: number, cx?: number, cy?: number) {
  const el = tela.value
  if (!el) return
  const px = cx ?? el.clientWidth / 2
  const py = cy ?? el.clientHeight / 2
  const k = Math.min(Math.max(vista.k * fator, 0.15), 2.5)
  vista.x = px - (px - vista.x) * (k / vista.k)
  vista.y = py - (py - vista.y) * (k / vista.k)
  vista.k = k
}

function roda(e: WheelEvent) {
  if (!props.telaCheia && !e.ctrlKey && !e.metaKey) return
  e.preventDefault()
  const r = tela.value!.getBoundingClientRect()
  zoom(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top)
}

let arraste: { x: number, y: number, vx: number, vy: number } | null = null
const arrastando = ref(false)
function inicio(e: PointerEvent) {
  if ((e.target as HTMLElement).closest('button')) return
  arraste = { x: e.clientX, y: e.clientY, vx: vista.x, vy: vista.y }
  arrastando.value = true
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}
function move(e: PointerEvent) {
  if (!arraste) return
  vista.x = arraste.vx + e.clientX - arraste.x
  vista.y = arraste.vy + e.clientY - arraste.y
}
function fim() {
  arraste = null
  arrastando.value = false
}

let observador: ResizeObserver | null = null
onMounted(() => {
  requestAnimationFrame(() => requestAnimationFrame(ajustar))
  observador = new ResizeObserver(() => ajustar())
  if (tela.value) observador.observe(tela.value)
})
onBeforeUnmount(() => observador?.disconnect())
watch([achadas, () => props.categorias, () => props.estado], () => nextTick(() => requestAnimationFrame(ajustar)))

function baixar() {
  toast.add({ title: props.t.diagramaBaixado, description: 'diagrama.svg', icon: 'i-lucide-download', color: 'success' })
}

const mostrarRotulos = computed(() => vista.k >= 0.7)
</script>

<template>
  <div class="flex min-h-0 flex-col">
    <!-- barra: busca, totais e legenda -->
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-default px-3 py-2">
      <UInput
        v-if="props.categorias.length > LIMITE_PARA_AGRUPAR"
        v-model="busca"
        icon="i-lucide-search"
        size="sm"
        :placeholder="props.t.buscarCategoria"
        :aria-label="props.t.buscarCategoria"
        class="w-56"
        :disabled="props.estado !== 'pronto'"
      >
        <template v-if="busca" #trailing>
          <UButton icon="i-lucide-x" size="xs" color="neutral" variant="link" :aria-label="props.t.limparBusca" @click="busca = ''" />
        </template>
      </UInput>
      <span v-if="props.estado === 'pronto' && props.categorias.length" class="text-xs text-muted" aria-live="polite">
        <template v-if="achadas">{{ props.t.resultadoBusca(achadas.size, visiveis.size - achadas.size) }}</template>
        <template v-else>{{ props.t.totalCategorias(totais.todas, totais.com, totais.sem) }}</template>
      </span>
      <span class="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-x-4 gap-y-1 text-xs text-muted">
        <span class="flex items-center gap-1.5">
          <svg width="34" height="14" aria-hidden="true" class="shrink-0 overflow-visible">
            <path d="M 2 7 L 32 7 M 2 1 L 14 7 M 2 13 L 14 7 M 2 7 L 14 7 M 23 1 L 23 13" class="fill-none stroke-(--ui-text-muted)" stroke-width="1.5" />
          </svg>
          {{ props.t.legendaSimples }}
        </span>
        <span class="flex items-center gap-1.5">
          <svg width="34" height="14" aria-hidden="true" class="shrink-0 overflow-visible">
            <path d="M 2 7 L 32 7 M 2 1 L 14 7 M 2 13 L 14 7 M 32 1 L 20 7 M 32 13 L 20 7" class="fill-none stroke-(--ui-text-muted)" stroke-width="1.5" />
          </svg>
          {{ props.t.legendaMultipla }}
        </span>
      </span>
    </div>

    <!-- a tela do diagrama -->
    <div
      ref="tela"
      role="region"
      :aria-label="props.t.diagramaRotulo"
      class="relative min-h-0 flex-1 touch-none overflow-hidden bg-elevated/40 bg-[radial-gradient(var(--ui-border)_1px,transparent_1px)] bg-size-[18px_18px]"
      :class="arrastando ? 'cursor-grabbing' : 'cursor-grab'"
      @pointerdown="inicio"
      @pointermove="move"
      @pointerup="fim"
      @pointercancel="fim"
      @wheel="roda"
    >
      <!-- carregando -->
      <div v-if="props.estado === 'carregando'" class="flex h-full items-center justify-center gap-6 p-6">
        <USkeleton v-for="n in 3" :key="n" class="h-24 w-48 rounded-lg" />
      </div>

      <!-- erro -->
      <div v-else-if="props.estado === 'erro'" class="flex h-full flex-col items-center justify-center p-6 text-center">
        <UIcon name="i-lucide-cloud-off" class="size-7 text-dimmed" />
        <p class="mt-2 text-sm font-medium text-highlighted">{{ props.t.erroDiagrama }}</p>
        <p class="mt-1 text-sm text-muted">{{ props.t.erroAjuda }}</p>
        <UButton :label="props.t.tentarDeNovo" icon="i-lucide-rotate-cw" size="sm" color="neutral" variant="outline" class="mt-4" @click="emit('tentarDeNovo')" />
      </div>

      <!-- vazio -->
      <div v-else-if="!props.categorias.length" class="flex h-full flex-col items-center justify-center p-6 text-center">
        <UIcon name="i-lucide-database" class="size-7 text-dimmed" />
        <p class="mt-2 text-sm text-muted">{{ props.t.vazioDiagrama }}</p>
      </div>

      <!-- a busca não achou -->
      <div v-else-if="achadas && !achadas.size" class="flex h-full flex-col items-center justify-center p-6 text-center">
        <UIcon name="i-lucide-search-x" class="size-6 text-dimmed" />
        <p class="mt-2 text-sm font-medium text-highlighted">{{ props.t.nadaNaBuscaDiagrama }}</p>
        <UButton :label="props.t.limparBusca" size="sm" color="neutral" variant="outline" class="mt-3" @click="busca = ''" />
      </div>

      <div
        v-else
        class="absolute left-0 top-0 origin-top-left"
        :class="animar ? 'transition-transform duration-300 ease-out' : ''"
        :style="{ width: `${desenho.largura}px`, height: `${desenho.altura}px`, transform: `translate(${vista.x}px, ${vista.y}px) scale(${vista.k})` }"
      >
        <!-- linhas de relação -->
        <svg class="pointer-events-none absolute inset-0 overflow-visible" :width="desenho.largura" :height="desenho.altura" aria-hidden="true">
          <template v-for="(l, i) in desenho.linhas" :key="`${l.de}-${l.para}-${l.indice}`">
            <g v-if="geometria(l)" class="transition-opacity duration-200" :class="sobre && !emDestaque(l) ? 'opacity-25' : ''" :style="{ animation: `entrada 0.3s ease-out ${Math.min(i * 15, 300)}ms both` }">
              <path :d="geometria(l)!.d" class="fill-none" :class="emDestaque(l) ? 'stroke-(--ui-primary)' : 'stroke-(--ui-border-accented)'" :stroke-width="emDestaque(l) ? 2 : 1.5" />
              <path :d="geometria(l)!.marcas" class="fill-none" :class="emDestaque(l) ? 'stroke-(--ui-primary)' : 'stroke-(--ui-text-dimmed)'" stroke-width="1.5" />
            </g>
          </template>
        </svg>

        <!-- nome do campo de relação, no meio da linha -->
        <template v-for="l in desenho.linhas" :key="`rotulo-${l.de}-${l.para}-${l.indice}`">
          <span
            v-if="geometria(l) && (mostrarRotulos || emDestaque(l))"
            class="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-default px-1 text-[11px] leading-4"
            :class="emDestaque(l) ? 'font-medium text-primary' : 'text-muted'"
            :style="{ left: `${geometria(l)!.meio.x}px`, top: `${geometria(l)!.meio.y}px` }"
          >{{ l.campo }}</span>
        </template>

        <!-- as categorias -->
        <div
          v-for="(cx, i) in desenho.caixas"
          :key="cx.id"
          class="absolute overflow-hidden rounded-lg border bg-default shadow-sm transition-[left,top,height,opacity,border-color,box-shadow] duration-300 ease-out"
          :class="[
            achadas?.has(cx.id) ? 'border-primary ring-2 ring-primary/30' : abertas.has(cx.id) ? 'border-primary/60' : 'border-default',
            sobre && sobre !== cx.id && !desenho.linhas.some(l => (l.de === sobre && l.para === cx.id) || (l.para === sobre && l.de === cx.id)) ? 'opacity-50' : '',
          ]"
          :style="{ left: `${cx.x}px`, top: `${cx.y}px`, width: `${MEDIDA.largura}px`, height: `${cx.h}px`, animation: `entrada 0.25s ease-out ${Math.min(i * 12, 300)}ms both` }"
          @mouseenter="sobre = cx.id"
          @mouseleave="sobre = null"
        >
          <button
            type="button"
            class="flex w-full cursor-pointer items-center gap-2 px-3 text-left transition-colors hover:bg-elevated focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            :class="abertas.has(cx.id) ? 'bg-primary/5' : ''"
            :style="{ height: `${MEDIDA.cabecalho}px` }"
            :aria-expanded="abertas.has(cx.id)"
            :aria-label="props.t.caixaRotulo(porId.get(cx.id)!.nome, porId.get(cx.id)!.campos.length, ligadas.get(cx.id) ?? 0)"
            @click="alternar(cx.id)"
          >
            <UIcon :name="porId.get(cx.id)!.icone" class="size-4 shrink-0 text-primary" />
            <span class="min-w-0 flex-1 truncate text-sm font-semibold text-highlighted" :title="porId.get(cx.id)!.nome">{{ porId.get(cx.id)!.nome }}</span>
            <UIcon name="i-lucide-chevron-down" class="size-3.5 shrink-0 text-toned transition-transform duration-200" :class="abertas.has(cx.id) ? 'rotate-180' : ''" />
          </button>
          <p
            class="line-clamp-2 border-t border-default px-3 py-1 text-[11px] leading-[13px] text-muted"
            :style="{ height: `${MEDIDA.resumo}px` }"
            :title="resumo(porId.get(cx.id)!)"
          >{{ resumo(porId.get(cx.id)!) }}</p>
          <ul v-if="abertas.has(cx.id)" class="animate-[entrada_0.15s_ease-out_both] border-t border-default" :style="{ paddingBlock: `${MEDIDA.folga}px` }">
            <li
              v-for="f in porId.get(cx.id)!.campos"
              :key="f.nome"
              class="flex items-center gap-2 px-3 text-xs"
              :style="{ height: `${MEDIDA.linha}px` }"
            >
              <span class="min-w-0 flex-1 truncate text-default" :title="f.nome">{{ f.nome }}</span>
              <span v-if="f.destino" class="flex min-w-0 shrink items-center gap-1 truncate text-primary" :title="`${props.t.tiposDeCampo[f.tipo]}. ${props.t.ligaA(porId.get(f.destino)?.nome ?? '')}`">
                <UIcon :name="f.tipo === 'EnRelMulti' ? 'i-lucide-network' : 'i-lucide-link'" class="size-3 shrink-0" />
                <span class="truncate">{{ porId.get(f.destino)?.nome }}</span>
              </span>
              <span v-else class="shrink-0 truncate text-muted">{{ props.t.tiposDeCampo[f.tipo] }}</span>
            </li>
          </ul>
        </div>

        <!-- as categorias sem relação, num bloco só -->
        <div
          v-if="desenho.bloco"
          class="absolute overflow-hidden rounded-lg border border-dashed border-accented bg-default/90 shadow-sm transition-[left,top,height] duration-300 ease-out"
          :style="{ left: `${desenho.bloco.x}px`, top: `${desenho.bloco.y}px`, width: `${MEDIDA.larguraDoBloco}px`, height: `${desenho.bloco.h}px` }"
        >
          <div class="flex items-center gap-2 border-b border-default bg-elevated/60 px-3" :style="{ height: `${MEDIDA.cabecalho}px` }">
            <UIcon name="i-lucide-unlink" class="size-4 shrink-0 text-muted" />
            <span class="min-w-0 flex-1 truncate text-sm font-semibold text-highlighted">{{ props.t.semRelacao(desenho.bloco.ids.length) }}</span>
            <UTooltip :text="props.t.semRelacaoAjuda">
              <UIcon name="i-lucide-circle-help" class="size-3.5 shrink-0 text-muted" tabindex="0" :aria-label="props.t.semRelacaoAjuda" />
            </UTooltip>
          </div>
          <ul :style="{ paddingBlock: `${MEDIDA.folga}px` }">
            <li v-for="id in desenho.bloco.ids" :key="id">
              <button
                type="button"
                class="flex w-full cursor-pointer items-center gap-2 px-3 text-left text-xs transition-colors hover:bg-elevated focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                :class="abertaNoBloco === id ? 'bg-primary/5 font-medium text-highlighted' : 'text-default'"
                :style="{ height: `${MEDIDA.linha}px` }"
                :aria-expanded="abertaNoBloco === id"
                @click="abertaNoBloco = abertaNoBloco === id ? null : id"
              >
                <UIcon :name="porId.get(id)!.icone" class="size-3.5 shrink-0 text-toned" />
                <span class="min-w-0 flex-1 truncate">{{ porId.get(id)!.nome }}</span>
                <span class="shrink-0 text-[11px] text-muted">{{ props.t.nCampos(porId.get(id)!.campos.length) }}</span>
              </button>
              <ul v-if="abertaNoBloco === id" class="animate-[entrada_0.15s_ease-out_both] bg-elevated/40" :style="{ paddingBottom: `${MEDIDA.folga}px` }">
                <li v-for="f in porId.get(id)!.campos" :key="f.nome" class="flex items-center gap-2 pl-8 pr-3 text-xs" :style="{ height: `${MEDIDA.linha}px` }">
                  <span class="min-w-0 flex-1 truncate text-default">{{ f.nome }}</span>
                  <span class="shrink-0 text-muted">{{ props.t.tiposDeCampo[f.tipo] }}</span>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      <!-- controles: os mesmos do diagrama do produto, mais a tela cheia -->
      <div v-if="props.estado === 'pronto' && props.categorias.length" class="absolute bottom-3 right-3 flex items-center gap-2">
        <span v-if="props.telaCheia" class="hidden rounded bg-default/90 px-2 py-1 text-[11px] text-muted shadow-sm lg:inline">{{ props.t.dicaMover }}</span>
        <UFieldGroup size="sm" class="shadow-sm">
          <UTooltip :text="props.t.afastar"><UButton icon="i-lucide-zoom-out" color="neutral" variant="outline" class="bg-default" :aria-label="props.t.afastar" @click="zoom(1 / 1.25)" /></UTooltip>
          <UTooltip :text="props.t.aproximar"><UButton icon="i-lucide-zoom-in" color="neutral" variant="outline" class="bg-default" :aria-label="props.t.aproximar" @click="zoom(1.25)" /></UTooltip>
          <UTooltip :text="props.t.ajustar"><UButton icon="i-lucide-scan" color="neutral" variant="outline" class="bg-default" :aria-label="props.t.ajustar" @click="ajustar" /></UTooltip>
          <UTooltip :text="props.t.baixarDiagrama"><UButton icon="i-lucide-download" color="neutral" variant="outline" class="bg-default" :aria-label="props.t.baixarDiagrama" @click="baixar" /></UTooltip>
          <UTooltip v-if="!props.telaCheia" :text="props.t.telaCheia"><UButton icon="i-lucide-maximize-2" color="neutral" variant="outline" class="bg-default" :aria-label="props.t.telaCheia" @click="emit('telaCheia')" /></UTooltip>
        </UFieldGroup>
      </div>
    </div>
  </div>
</template>
