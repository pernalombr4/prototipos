<script setup lang="ts">
/**
 * Cópia do develop via protótipo `nos-de-dados-do-spaceflow` (`_AreaDeMontagem.vue`, print dev-01), em 2026-12-05.
 * NADA AQUI É PROPOSTA.
 *
 * A área de montagem (canvas) do editor do Spaceflow: grade, cards com ícone, título, descrição e rodapé de estado,
 * arestas curvas e o zoom no canto. No produto é Vue Flow; aqui é desenho estático, com rolagem.
 * Ficou de fora o que era só do vizinho: saídas nomeadas, arestas de volta, selo HTTP e selo Novo.
 *
 * O nó com painel (o Atualizar) abre ao clicar.
 */
import type { DesenhoDoFluxo, NoDoFluxo, PainelDoSpaceflow, TipoDeNo } from './mocksSpaceflow'
import type { Textos } from './textosSpaceflow'

const props = defineProps<{
  t: Textos
  desenho: DesenhoDoFluxo
  nomes: Record<string, { t: string, d: string }>
  zoomInicial: number
}>()
const emit = defineEmits<{ abrir: [painel: PainelDoSpaceflow] }>()

const LARGURA = 280
const ALTURA = 124

const icones: Record<TipoDeNo, string> = {
  gatilho: 'i-lucide-arrow-right-to-line',
  crud: 'i-lucide-database',
  fim: 'i-lucide-circle-dot',
}

const porId = computed(() => Object.fromEntries(props.desenho.nos.map(n => [n.id, n])) as Record<string, NoDoFluxo>)

const arestas = computed(() => props.desenho.arestas.map((a) => {
  const de = porId.value[a.de]!
  const para = porId.value[a.para]!
  const x1 = de.x + LARGURA
  const y1 = de.y + 54
  const x2 = para.x
  const y2 = para.y + 54
  const m = Math.max(60, (x2 - x1) / 2)
  return `M ${x1} ${y1} C ${x1 + m} ${y1}, ${x2 - m} ${y2}, ${x2} ${y2}`
}))

const tamanho = computed(() => ({
  w: Math.max(...props.desenho.nos.map(n => n.x)) + LARGURA + 140,
  h: Math.max(...props.desenho.nos.map(n => n.y)) + ALTURA + 120,
}))

const zoom = ref(props.zoomInicial)
watch(() => props.zoomInicial, z => { zoom.value = z })
function mudarZoom(passo: number) {
  zoom.value = Math.min(1.2, Math.max(0.2, Math.round((zoom.value + passo) * 100) / 100))
}
</script>

<template>
  <div class="relative flex min-h-0 min-w-0 flex-1 flex-col">
    <div class="relative min-h-0 flex-1">
      <div class="absolute inset-0 overflow-auto bg-default bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-size-[40px_40px]">
        <div :style="{ width: `${tamanho.w * zoom}px`, height: `${tamanho.h * zoom}px` }">
          <div
            class="relative origin-top-left transition-transform duration-300 ease-out"
            :style="{ transform: `scale(${zoom})`, width: `${tamanho.w}px`, height: `${tamanho.h}px` }"
          >
            <svg class="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
              <path v-for="(d, i) in arestas" :key="i" :d="d" fill="none" class="stroke-(--ui-border-accented)" stroke-width="2" />
            </svg>

            <component
              :is="no.painel ? 'button' : 'div'"
              v-for="(no, i) in desenho.nos"
              :key="no.id"
              :type="no.painel ? 'button' : undefined"
              class="absolute flex flex-col rounded-xl border border-default bg-default px-4 pb-3 pt-4 text-left shadow-sm transition-[box-shadow,transform,border-color] duration-200"
              :class="no.painel ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary' : ''"
              :style="{ left: `${no.x}px`, top: `${no.y}px`, width: `${LARGURA}px`, minHeight: `${ALTURA}px`, animation: `entrada .36s ease-out ${i * 45}ms backwards` }"
              @click="no.painel && emit('abrir', no.painel)"
            >
              <span v-if="no.tipo !== 'gatilho'" class="absolute -left-2 top-[46px] size-4 rounded-full bg-primary/70" />
              <span v-if="no.tipo !== 'fim'" class="absolute -right-2 top-[46px] size-4 rounded-full bg-primary/70" />

              <span class="flex items-start gap-3">
                <span class="flex size-10 shrink-0 items-center justify-center rounded-lg" :class="no.tipo === 'gatilho' ? 'bg-primary text-inverted' : 'bg-elevated text-primary'">
                  <UIcon :name="icones[no.tipo]" class="size-5" />
                </span>
                <span class="min-w-0">
                  <span class="block text-base font-semibold text-highlighted">{{ nomes[no.id]?.t }}</span>
                  <span class="mt-0.5 line-clamp-2 block text-sm leading-snug text-muted">{{ nomes[no.id]?.d }}</span>
                </span>
              </span>

              <span class="mt-auto flex items-center gap-2 pt-3 text-xs font-medium tracking-wide">
                <span class="size-2 rounded-full bg-success" /><span class="text-muted">{{ t.nos.ok }}</span>
                <UIcon v-if="no.painel" name="i-lucide-mouse-pointer-click" class="ml-auto size-3.5 text-dimmed" />
              </span>
            </component>
          </div>
        </div>
      </div>

      <!-- Zoom (cópia do develop) -->
      <div class="absolute bottom-4 left-3 z-10 flex flex-col overflow-hidden rounded-md border border-default bg-default shadow-sm">
        <UButton icon="i-lucide-plus" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.zoomMais" @click="mudarZoom(0.1)" />
        <UButton icon="i-lucide-minus" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.zoomMenos" @click="mudarZoom(-0.1)" />
        <UButton icon="i-lucide-scan" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.ajustar" @click="zoom = zoomInicial" />
        <UButton icon="i-lucide-network" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.organizar" />
      </div>
    </div>
  </div>
</template>
