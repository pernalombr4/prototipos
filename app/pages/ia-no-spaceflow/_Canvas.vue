<script setup lang="ts">
/**
 * A área de montagem do editor do Spaceflow. A grade, o card do nó (ícone, título, descrição e rodapé OK), as
 * ligações curvas, o zoom no canto e o minimapa são cópia do develop (print dev-03, 2026-12-05). No produto é Vue
 * Flow; aqui é desenho com rolagem.
 *
 * PROPOSTA, e só isto:
 *  - os selos Novo e Alterado, e a ligação nova em destaque, quando o Beni muda o fluxo ("Ver o que mudou");
 *  - o rodapé de pendência no nó que falta configurar, no lugar do OK;
 *  - os nós que aparecem um a um enquanto o Beni monta, e a câmera que acompanha o nó novo;
 *  - o destaque dos nós do passo explicado e o selo do resultado em cada nó do teste com 1 item.
 */
import type { Grafo, Marca, No } from './mocks'
import type { Textos } from './textos'
import { chaveDoNo, iconeDoTipo, saidasDoTipo } from './mocks'

const props = defineProps<{
  t: Textos
  grafo: Grafo
  /** Nós já montados; null = todos. */
  visiveis: Set<string> | null
  marcas: Record<string, Marca>
  ligacoesNovas: string[]
  /** Nós em destaque: os demais ficam esmaecidos. */
  destaque: string[]
  /** Selo do resultado do teste, por nó. */
  rotulos: Record<string, { texto: string, tom: 'ok' | 'aviso' | 'neutro' }>
  /** Nó para onde a câmera vai. */
  foco: string | null
}>()
const emit = defineEmits<{ abrir: [id: string] }>()

const LARGURA = 240
const ALTURA = 112

const nos = computed(() => props.grafo.nodes.filter(n => !props.visiveis || props.visiveis.has(n.id)))
const porId = computed(() => Object.fromEntries(props.grafo.nodes.map(n => [n.id, n])) as Record<string, No>)

function saidas(n: No) {
  return saidasDoTipo[n.type] ?? []
}
function alcas(n: No) {
  return saidas(n).length === 2 ? [34, 78] : [52]
}

const arestas = computed(() => props.grafo.edges
  .filter(a => (!props.visiveis || (props.visiveis.has(a.source) && props.visiveis.has(a.target))) && porId.value[a.source] && porId.value[a.target])
  .map((a) => {
    const de = porId.value[a.source]!
    const para = porId.value[a.target]!
    const i = a.sourceHandle ? Math.max(0, saidas(de).indexOf(a.sourceHandle)) : 0
    const x1 = de.position.x + LARGURA
    const y1 = de.position.y + alcas(de)[i]!
    const x2 = para.position.x
    const y2 = para.position.y + 52
    const m = Math.max(60, (x2 - x1) / 2)
    const nova = props.ligacoesNovas.includes(a.id)
    const noCaminho = props.destaque.length > 0 && props.destaque.includes(a.source) && props.destaque.includes(a.target)
    return { id: a.id, d: `M ${x1} ${y1} C ${x1 + m} ${y1}, ${x2 - m} ${y2}, ${x2} ${y2}`, nova, noCaminho }
  }))

const tamanho = computed(() => ({
  w: Math.max(...props.grafo.nodes.map(n => n.position.x)) + LARGURA + 140,
  h: Math.max(...props.grafo.nodes.map(n => n.position.y)) + ALTURA + 100,
}))

/* ---------- zoom e câmera ---------- */
const area = ref<HTMLElement | null>(null)
const zoom = ref(0.8)
const manual = ref(false)
const menosMovimento = ref(false)

function ajustar() {
  const el = area.value
  if (!el) return
  const z = Math.min(el.clientWidth / tamanho.value.w, el.clientHeight / tamanho.value.h)
  zoom.value = Math.min(1, Math.max(0.6, Math.round(z * 100) / 100))
  manual.value = false
}
function mudarZoom(passo: number) {
  zoom.value = Math.min(1.2, Math.max(0.3, Math.round((zoom.value + passo) * 100) / 100))
  manual.value = true
}

let observador: ResizeObserver | null = null
onMounted(() => {
  menosMovimento.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ajustar()
  observador = new ResizeObserver(() => { if (!manual.value) ajustar() })
  if (area.value) observador.observe(area.value)
})
onBeforeUnmount(() => observador?.disconnect())
watch(() => [tamanho.value.w, tamanho.value.h], () => { if (!manual.value) nextTick(ajustar) })

watch(() => props.foco, (id) => {
  const n = id ? porId.value[id] : null
  const el = area.value
  if (!n || !el) return
  nextTick(() => {
    el.scrollTo({
      left: Math.max(0, (n.position.x + LARGURA / 2) * zoom.value - el.clientWidth / 2),
      behavior: menosMovimento.value ? 'auto' : 'smooth',
    })
  })
})

/* ---------- aparência do nó ---------- */
function nome(n: No) {
  return props.t.nos.nomes[chaveDoNo(n)] ?? { t: n.data.label, d: n.data.resumo }
}
function corDaSaida(s: string) {
  return s === 'nao' || s === 'recusado' ? 'ring-error/60' : 'ring-success/60'
}
function bolinhaDaSaida(s: string) {
  return s === 'nao' || s === 'recusado' ? 'bg-error/80' : 'bg-success/80'
}
const corDoRotulo = { ok: 'success', aviso: 'warning', neutro: 'neutral' } as const

/* ---------- minimapa (cópia do develop) ---------- */
const mini = computed(() => {
  const e = 160 / tamanho.value.w
  return { e, h: Math.min(96, tamanho.value.h * e) }
})
</script>

<template>
  <div class="relative flex min-h-0 min-w-0 flex-1 flex-col">
    <div
      ref="area"
      class="absolute inset-0 overflow-auto bg-default bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-size-[40px_40px]"
    >
      <div class="flex min-h-full min-w-max items-center">
      <div :style="{ width: `${tamanho.w * zoom}px`, height: `${tamanho.h * zoom}px` }">
        <div
          class="relative origin-top-left transition-transform duration-300 ease-out"
          :style="{ transform: `scale(${zoom})`, width: `${tamanho.w}px`, height: `${tamanho.h}px` }"
        >
          <svg class="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
            <path
              v-for="a in arestas"
              :key="a.id"
              :d="a.d"
              fill="none"
              class="transition-[stroke,opacity] duration-300"
              :class="[
                a.nova || a.noCaminho ? 'stroke-(--ui-primary)' : 'stroke-(--ui-border-accented)',
                destaque.length && !a.noCaminho ? 'opacity-30' : '',
              ]"
              :stroke-width="a.nova || a.noCaminho ? 3 : 2"
              :stroke-dasharray="a.nova ? '7 5' : undefined"
            />
          </svg>

          <button
            v-for="(n, i) in nos"
            :key="n.id"
            type="button"
            class="absolute flex flex-col rounded-xl border bg-default px-3.5 pb-2.5 pt-3.5 text-left shadow-sm transition-[left,top,opacity,box-shadow,transform,border-color] duration-500 ease-out hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary"
            :class="[
              n.data.pendencia ? 'border-warning' : 'border-default',
              marcas[n.id] ? 'ring-2 ring-offset-2 ring-offset-(--ui-bg)' : '',
              marcas[n.id] === 'novo' ? 'ring-primary/40' : marcas[n.id] === 'alterado' ? 'ring-info/50' : '',
              destaque.length && !destaque.includes(n.id) ? 'opacity-35' : '',
              destaque.includes(n.id) ? 'shadow-md ring-2 ring-primary' : '',
            ]"
            :style="{
              left: `${n.position.x}px`,
              top: `${n.position.y}px`,
              width: `${LARGURA}px`,
              minHeight: `${ALTURA}px`,
              animation: `entrada .36s ease-out ${visiveis ? 0 : Math.min(i, 12) * 45}ms backwards`,
            }"
            :aria-label="t.nos.abrir(nome(n).t)"
            @click="emit('abrir', n.id)"
          >
            <!-- Alças de entrada e de saída (cópia do develop) -->
            <span v-if="n.type !== 'start' && n.type !== 'trigger'" class="absolute -left-2 top-[44px] size-4 rounded-full bg-primary/70" />
            <template v-if="saidas(n).length">
              <template v-for="(s, si) in saidas(n)" :key="s">
                <span class="absolute -right-2 size-4 rounded-full" :class="bolinhaDaSaida(s)" :style="{ top: `${alcas(n)[si]! - 8}px` }" />
                <span
                  class="absolute left-[calc(100%+12px)] whitespace-nowrap rounded bg-default px-1.5 py-0.5 text-[11px] font-semibold text-highlighted ring-1"
                  :class="corDaSaida(s)"
                  :style="{ top: `${alcas(n)[si]! - 22}px` }"
                >{{ t.nos.saidas[s] }}</span>
              </template>
            </template>
            <span v-else-if="n.type !== 'end'" class="absolute -right-2 top-[44px] size-4 rounded-full bg-primary/70" />

            <!-- PROPOSTA: o que o Beni mudou -->
            <UBadge v-if="marcas[n.id] === 'novo'" color="primary" variant="solid" size="sm" icon="i-lucide-sparkles" class="absolute -top-2.5 right-3">{{ t.nos.marcas.novo }}</UBadge>
            <UBadge v-else-if="marcas[n.id] === 'alterado'" color="info" variant="solid" size="sm" icon="i-lucide-pencil" class="absolute -top-2.5 right-3">{{ t.nos.marcas.alterado }}</UBadge>

            <span class="flex items-start gap-2.5">
              <span class="flex size-9 shrink-0 items-center justify-center rounded-lg" :class="n.type === 'start' || n.type === 'trigger' ? 'bg-primary text-inverted' : 'bg-elevated text-primary'">
                <UIcon :name="iconeDoTipo[n.type] ?? 'i-lucide-box'" class="size-5" />
              </span>
              <span class="min-w-0">
                <span class="block text-sm font-semibold leading-snug text-highlighted">{{ nome(n).t }}</span>
                <span class="mt-0.5 line-clamp-2 block text-xs leading-snug text-muted">{{ nome(n).d }}</span>
              </span>
            </span>

            <span class="mt-auto flex items-center gap-2 pt-2.5 text-xs font-medium">
              <!-- PROPOSTA: a pendência fica no nó, no lugar do OK -->
              <template v-if="n.data.pendencia">
                <UIcon name="i-lucide-circle-alert" class="size-3.5 text-warning" />
                <span class="text-highlighted">{{ t.nos.pendencias.caixa }}</span>
              </template>
              <template v-else>
                <span class="size-2 rounded-full bg-success" /><span class="text-muted">{{ t.nos.ok }}</span>
              </template>
            </span>

            <!-- PROPOSTA: resultado do teste com 1 item -->
            <UBadge
              v-if="rotulos[n.id]"
              :color="corDoRotulo[rotulos[n.id]!.tom]"
              variant="subtle"
              size="sm"
              class="absolute -bottom-3 left-3 shadow-sm"
            >{{ rotulos[n.id]!.texto }}</UBadge>
          </button>
        </div>
      </div>
      </div>
    </div>

    <!-- Zoom (cópia do develop) -->
    <div class="absolute bottom-4 left-3 z-10 flex flex-col overflow-hidden rounded-md border border-default bg-default shadow-sm">
      <UButton icon="i-lucide-plus" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.zoomMais" @click="mudarZoom(0.1)" />
      <UButton icon="i-lucide-minus" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.zoomMenos" @click="mudarZoom(-0.1)" />
      <UButton icon="i-lucide-scan" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.ajustar" @click="ajustar" />
      <UButton icon="i-lucide-network" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.organizar" />
    </div>

    <!-- Minimapa (cópia do develop) -->
    <div
      class="pointer-events-none absolute bottom-3 right-3 z-10 hidden overflow-hidden rounded-md border border-default bg-elevated/80 p-2 shadow-sm sm:block"
      :style="{ width: '176px', height: `${mini.h + 16}px` }"
      role="img"
      :aria-label="t.editor.minimapa"
    >
      <div class="relative">
        <span
          v-for="n in nos"
          :key="n.id"
          class="absolute rounded-sm bg-(--ui-border-accented) transition-[left,top] duration-500"
          :style="{ left: `${n.position.x * mini.e}px`, top: `${n.position.y * mini.e}px`, width: `${LARGURA * mini.e}px`, height: `${ALTURA * mini.e}px` }"
        />
      </div>
    </div>
  </div>
</template>
