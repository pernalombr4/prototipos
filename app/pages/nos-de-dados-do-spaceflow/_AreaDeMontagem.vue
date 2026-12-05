<script setup lang="ts">
/**
 * A área de montagem (canvas) do editor do Spaceflow, copiada do develop: grade, cards com ícone, título, descrição e
 * rodapé de estado, arestas curvas e o zoom no canto. No produto é Vue Flow; aqui é desenho estático, com rolagem.
 *
 * O que NÃO é do produto, e só existe para a avaliação:
 *  - o selo HTTP e a borda de aviso nos nós HTTP (chave "Destacar nós HTTP" do andaime);
 *  - o selo Novo e a borda nos nós e recursos novos da proposta;
 *  - a faixa de cima no modo "Hoje e proposta", com a contagem de nós.
 *
 * Os nós com painel (Buscar, Iterador, Tarefas do item, Atualizar) abrem ao clicar.
 */
import type { DesenhoDoFluxo, NoDoFluxo, Painel, TipoDeNo } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  desenho: DesenhoDoFluxo
  nomes: Record<string, { t: string, d: string }>
  zoomInicial: number
  destacarHttp: boolean
  /** Faixa de cima no modo "Hoje e proposta". */
  faixa?: { titulo: string, resumo: string, proposta: boolean }
}>()
const emit = defineEmits<{ abrir: [painel: Painel] }>()

const LARGURA = 280
const ALTURA = 124

const icones: Record<TipoDeNo, string> = {
  gatilho: 'i-lucide-arrow-right-to-line',
  http: 'i-lucide-globe',
  crud: 'i-lucide-database',
  condicional: 'i-lucide-split',
  email: 'i-lucide-mail',
  atraso: 'i-lucide-timer',
  mesclar: 'i-lucide-merge',
  iterador: 'i-lucide-list',
  tarefas: 'i-lucide-list-checks',
  fim: 'i-lucide-circle-dot',
}

/** Altura de cada alça de saída, a partir do topo do card. */
function alcas(no: NoDoFluxo) {
  return no.saidas?.length === 2 ? [38, 82] : [54]
}

const porId = computed(() => Object.fromEntries(props.desenho.nos.map(n => [n.id, n])) as Record<string, NoDoFluxo>)

const arestas = computed(() => props.desenho.arestas.map((a) => {
  const de = porId.value[a.de]!
  const para = porId.value[a.para]!
  const x1 = de.x + LARGURA
  const y1 = de.y + alcas(de)[a.saida ?? 0]!
  const x2 = para.x
  const y2 = para.y + 54
  let d: string
  let nivel: number | null = null
  if (a.volta || a.rota) {
    // Contorna os cards: por cima da linha mais alta ou por baixo da mais baixa.
    nivel = a.rota === 'cima' ? Math.min(de.y, para.y) - 50 : Math.max(de.y, para.y) + ALTURA + 40
    const ida = x2 > x1 ? x1 + 60 : x1 - 60
    const chegada = x2 > x1 ? x2 - 60 : x2 + 60
    d = `M ${x1} ${y1} C ${x1 + 70} ${y1}, ${x1 + 70} ${nivel}, ${ida} ${nivel} L ${chegada} ${nivel} C ${x2 - 70} ${nivel}, ${x2 - 70} ${y2}, ${x2} ${y2}`
  }
  else {
    const m = Math.max(60, (x2 - x1) / 2)
    d = `M ${x1} ${y1} C ${x1 + m} ${y1}, ${x2 - m} ${y2}, ${x2} ${y2}`
  }
  return { d, volta: !!a.volta, meio: a.volta && nivel !== null ? { x: (x1 + x2) / 2, y: nivel } : null }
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

function nomeDaSaida(no: NoDoFluxo, i: number) {
  return props.t.nos.saidas[no.saidas![i]!]
}
function corDaSaida(no: NoDoFluxo, i: number) {
  const s = no.saidas![i]
  /* texto neutro (contraste 4,5:1 em qualquer zoom); a cor da saída fica na borda e na bolinha */
  if (s === 'naoEncontrou' || s === 'nao') return 'text-highlighted ring-error/60'
  if (s === 'terminou') return 'text-highlighted ring-info/60'
  return 'text-highlighted ring-success/60'
}
function bolinhaDaSaida(no: NoDoFluxo, i: number) {
  const s = no.saidas![i]
  if (s === 'naoEncontrou' || s === 'nao') return 'bg-error/80'
  if (s === 'terminou') return 'bg-info/80'
  return 'bg-success/80'
}
</script>

<template>
  <div class="relative flex min-h-0 min-w-0 flex-1 flex-col">
    <!-- Faixa do modo "Hoje e proposta" (andaime de avaliação) -->
    <div v-if="faixa" class="flex shrink-0 items-center gap-2 border-b border-default px-4 py-2" :class="faixa.proposta ? 'bg-primary/5' : 'bg-elevated/50'">
      <span class="text-sm font-semibold" :class="faixa.proposta ? 'text-primary' : 'text-highlighted'">{{ faixa.titulo }}</span>
      <UBadge :color="faixa.proposta ? 'primary' : 'neutral'" variant="subtle" size="sm">{{ faixa.resumo }}</UBadge>
    </div>

    <div class="relative min-h-0 flex-1">
    <div class="absolute inset-0 overflow-auto bg-default bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-size-[40px_40px]">
      <div :style="{ width: `${tamanho.w * zoom}px`, height: `${tamanho.h * zoom}px` }">
        <div
          class="relative origin-top-left transition-transform duration-300 ease-out"
          :style="{ transform: `scale(${zoom})`, width: `${tamanho.w}px`, height: `${tamanho.h}px` }"
        >
          <svg class="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
            <path
              v-for="(a, i) in arestas"
              :key="i"
              :d="a.d"
              fill="none"
              class="stroke-(--ui-border-accented)"
              stroke-width="2"
              :stroke-dasharray="a.volta ? '6 6' : undefined"
            />
          </svg>
          <template v-for="(a, i) in arestas" :key="`m-${i}`">
            <span
              v-if="a.meio"
              class="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-default px-1.5 py-0.5 text-[11px] font-medium text-muted ring-1 ring-(--ui-border)"
              :style="{ left: `${a.meio.x}px`, top: `${a.meio.y}px` }"
            >{{ t.nos.proximoItem }}</span>
          </template>

          <component
            :is="no.painel ? 'button' : 'div'"
            v-for="(no, i) in desenho.nos"
            :key="no.id"
            :type="no.painel ? 'button' : undefined"
            class="absolute flex flex-col rounded-xl border bg-default px-4 pb-3 pt-4 text-left shadow-sm transition-[box-shadow,transform,border-color] duration-200"
            :class="[
              no.painel ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary' : '',
              no.novo ? 'ring-2 ring-primary/30 ring-offset-2 ring-offset-(--ui-bg)' : '',
              destacarHttp && no.tipo === 'http' ? 'border-warning ring-2 ring-warning/30' : 'border-default',
            ]"
            :style="{ left: `${no.x}px`, top: `${no.y}px`, width: `${LARGURA}px`, minHeight: `${ALTURA}px`, animation: `entrada .36s ease-out ${Math.min(i, 12) * 45}ms backwards` }"
            @click="no.painel && emit('abrir', no.painel)"
          >
            <span v-if="no.tipo !== 'gatilho'" class="absolute -left-2 top-[46px] size-4 rounded-full bg-primary/70" />
            <template v-if="no.saidas">
              <span
                v-for="(_, si) in no.saidas"
                :key="si"
                class="absolute -right-2 size-4 rounded-full"
                :class="bolinhaDaSaida(no, si)"
                :style="{ top: `${alcas(no)[si]! - 8}px` }"
              />
              <span
                v-for="(_, si) in no.saidas"
                :key="`r-${si}`"
                class="absolute left-[calc(100%+12px)] whitespace-nowrap rounded bg-default px-1.5 py-0.5 text-[11px] font-semibold ring-1"
                :class="corDaSaida(no, si)"
                :style="{ top: `${alcas(no)[si]! - 22}px` }"
              >{{ nomeDaSaida(no, si) }}</span>
            </template>
            <span v-else-if="no.tipo !== 'fim'" class="absolute -right-2 top-[46px] size-4 rounded-full bg-primary/70" />

            <!-- Selos de avaliação: não são do produto -->
            <UBadge v-if="destacarHttp && no.tipo === 'http'" color="warning" variant="solid" size="sm" class="absolute -top-2.5 right-3">{{ t.nos.http }}</UBadge>
            <UBadge v-else-if="no.novo" color="primary" variant="solid" size="sm" class="absolute -top-2.5 right-3">{{ t.paleta.novo }}</UBadge>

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
