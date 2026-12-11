<script setup lang="ts">
/**
 * O editor do Spaceflow com os fluxos que usam a base de conhecimento.
 *
 * ⚠️ NADA AQUI É PROPOSTA, com 2 exceções: o nó "Base de conhecimento" e o gatilho "Entrada venceu", que abrem a
 * configuração ao clicar e descrevem a operação escolhida. Eles têm a aparência dos outros nós, sem selo nem cor.
 *
 * O resto é a cópia do editor do develop feita no protótipo `caixas-com-dominio-proprio` em 2026-12-09, que veio do
 * `email-em-arquivo` (2026-12-08): abas Editor, Execuções, Versões, Comentários e Logs; o painel do fluxo; a grade; os
 * cards; o zoom. O canvas no produto é Vue Flow; aqui é desenho estático, porque arrastar nó não está em discussão.
 */
import type { Textos } from './textos'
import type { ConfigDoGatilho, ConfigDoNo } from './mocks'
import { bases } from './mocks'

const props = defineProps<{
  t: Textos
  fluxoId: number
  no: ConfigDoNo
  gatilho: ConfigDoGatilho
  modificado: boolean
}>()

const emit = defineEmits<{ abrirNo: [], abrirGatilho: [] }>()

type Tipo = 'itemCriado' | 'gatilhoVenceu' | 'manual' | 'kb' | 'agente' | 'tarefa' | 'end'
interface No { id: string, tipo: Tipo, icone: string, x: number, y: number, cheio?: boolean }
const LARGURA = 260

const desenhos: Record<number, Tipo[]> = {
  701: ['itemCriado', 'kb', 'agente', 'end'],
  702: ['gatilhoVenceu', 'kb', 'tarefa', 'end'],
  703: ['manual', 'kb', 'end'],
}
const icones: Record<Tipo, string> = {
  itemCriado: 'i-lucide-file-plus-2', gatilhoVenceu: 'i-lucide-calendar-x', manual: 'i-lucide-arrow-right-to-line',
  kb: 'i-lucide-library-big', agente: 'i-lucide-bot', tarefa: 'i-lucide-square-check-big', end: 'i-lucide-circle-dot',
}
const nos = computed<No[]>(() => (desenhos[props.fluxoId] ?? desenhos[701]!).map((tipo, i) => ({
  id: `${tipo}-${i}`, tipo, icone: icones[tipo], x: 40 + i * 330, y: 200, cheio: i === 0,
})))
const arestas = computed(() => nos.value.slice(1).map((n, i) => ({ x1: nos.value[i]!.x + LARGURA, y1: nos.value[i]!.y + 54, x2: n.x, y2: n.y + 54 })))

function curva(a: { x1: number, y1: number, x2: number, y2: number }) {
  const m = (a.x2 - a.x1) / 2
  return `M ${a.x1} ${a.y1} C ${a.x1 + m} ${a.y1}, ${a.x2 - m} ${a.y2}, ${a.x2} ${a.y2}`
}

const zoom = ref(0.85)
function mudarZoom(passo: number) {
  zoom.value = Math.min(1.2, Math.max(0.5, Math.round((zoom.value + passo) * 100) / 100))
}

const nomeDaBase = (id: number) => bases.value.find(b => b.id === id)?.nome ?? ''
const novo = (tipo: Tipo) => tipo === 'kb' || tipo === 'gatilhoVenceu'

function tituloDo(tipo: Tipo) {
  const n = props.t.nos
  if (tipo === 'kb') return props.no.nome || n.kb.titulo
  if (tipo === 'gatilhoVenceu') return props.gatilho.baseId ? n.gatilhoVenceu.titulo[props.gatilho.evento]! : props.t.gatilho.titulo
  if (tipo === 'manual') return 'Start'
  return n[tipo].titulo
}
function descricaoDo(tipo: Tipo) {
  const n = props.t.nos
  if (tipo === 'kb') return props.no.baseId ? n.kb.descricao[props.no.operacao]!(nomeDaBase(props.no.baseId)) : n.semConfig
  if (tipo === 'gatilhoVenceu') return props.gatilho.baseId ? n.gatilhoVenceu.descricao(props.gatilho.evento, nomeDaBase(props.gatilho.baseId), props.gatilho.evento === 'venceu' ? props.gatilho.dias : 0) : n.semConfig
  if (tipo === 'manual') return props.t.editor.manual
  return n[tipo].descricao
}
function clicar(tipo: Tipo) {
  if (tipo === 'kb') emit('abrirNo')
  if (tipo === 'gatilhoVenceu') emit('abrirGatilho')
}

const detalhes = computed(() => {
  const e = props.t.editor
  const gatilho = props.fluxoId === 702 ? (props.gatilho.baseId ? props.t.nos.gatilhoVenceu.titulo[props.gatilho.evento]! : props.t.gatilho.titulo) : props.fluxoId === 701 ? props.t.nos.itemCriado.titulo : e.manual
  return [
    { titulo: e.identificacao, linhas: [{ rotulo: e.referencia, valor: String(props.fluxoId) }] },
    { titulo: e.detalhes, linhas: [{ rotulo: e.gatilho, valor: gatilho }] },
    { titulo: e.historico, linhas: [{ rotulo: e.criadoEm, valor: e.haDias(6) }, { rotulo: e.atualizadoEm, valor: e.agora }] },
  ]
})
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <!-- Abas do editor (cópia do develop) -->
    <div class="flex h-11 shrink-0 items-center gap-1 border-b border-default px-3">
      <UButton icon="i-lucide-git-fork" :label="t.editor.abas.editor" color="primary" variant="ghost" size="xs" />
      <UButton icon="i-lucide-play" :label="t.editor.abas.execucoes" color="neutral" variant="ghost" size="xs" />
      <UButton icon="i-lucide-history" :label="t.editor.abas.versoes" color="neutral" variant="ghost" size="xs" />
      <UButton icon="i-lucide-message-circle" :label="t.editor.abas.comentarios" color="neutral" variant="ghost" size="xs" />
      <UButton icon="i-lucide-scroll-text" :label="t.editor.abas.logs" color="neutral" variant="ghost" size="xs" />
      <UTooltip :text="t.editor.salvar">
        <UChip class="ml-auto" :show="modificado" color="error" size="sm">
          <UButton icon="i-lucide-save" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.salvar" />
        </UChip>
      </UTooltip>
    </div>

    <div class="flex min-h-0 flex-1">
      <!-- Painel do fluxo (cópia do develop) -->
      <aside class="hidden w-56 shrink-0 flex-col gap-3 overflow-y-auto border-r border-default p-3 lg:flex">
        <div class="flex items-start gap-2">
          <span class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-inverted"><UIcon name="i-lucide-workflow" class="size-4" /></span>
          <p class="text-sm font-semibold leading-snug text-highlighted">{{ t.fluxos[fluxoId] }}</p>
        </div>
        <section class="flex flex-col gap-1.5">
          <p class="text-[10px] font-bold tracking-wider text-toned">{{ t.editor.controle }}</p>
          <div class="flex items-center justify-between rounded-lg border border-default px-3 py-2 text-sm">
            {{ t.editor.ativo }} <USwitch :model-value="true" size="xs" :aria-label="t.editor.ativo" />
          </div>
        </section>
        <section v-for="g in detalhes" :key="g.titulo" class="flex flex-col gap-1.5">
          <p class="text-[10px] font-bold tracking-wider text-toned">{{ g.titulo }}</p>
          <div class="flex flex-col rounded-lg border border-default">
            <div v-for="l in g.linhas" :key="l.rotulo" class="px-3 py-2">
              <p class="text-[10px] font-semibold text-muted">{{ l.rotulo }}</p>
              <p class="text-sm font-semibold text-highlighted">{{ l.valor }}</p>
            </div>
          </div>
        </section>
      </aside>

      <!-- Canvas -->
      <div class="relative min-w-0 flex-1 overflow-hidden bg-default bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-size-[40px_40px]">
        <div class="absolute left-0 top-0 origin-top-left transition-transform duration-300 ease-out" :style="{ transform: `scale(${zoom})`, width: '1400px', height: '560px' }">
          <svg class="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
            <path v-for="a in arestas" :key="`${a.x1}-${a.x2}`" :d="curva(a)" fill="none" class="stroke-(--ui-border-accented)" stroke-width="2" />
          </svg>

          <component
            :is="novo(no.tipo) ? 'button' : 'div'"
            v-for="(no, i) in nos"
            :key="`${fluxoId}-${no.id}`"
            :type="novo(no.tipo) ? 'button' : undefined"
            class="absolute flex flex-col rounded-xl border bg-default px-4 pb-3 pt-4 text-left shadow-sm transition-[box-shadow,transform] duration-300"
            :class="novo(no.tipo) ? 'cursor-pointer border-default hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary' : 'border-default'"
            :style="{ left: `${no.x}px`, top: `${no.y}px`, width: `${LARGURA}px`, minHeight: '124px', animation: `entrada .36s ease-out ${i * 70}ms backwards` }"
            :aria-label="novo(no.tipo) ? `${t.nos.editar}: ${tituloDo(no.tipo)}` : undefined"
            @click="clicar(no.tipo)"
          >
            <span v-if="i > 0" class="absolute -left-2 top-[46px] size-4 rounded-full bg-primary/70" />
            <span v-if="no.tipo !== 'end'" class="absolute -right-2 top-[46px] size-4 rounded-full bg-primary/70" />
            <span class="flex items-start gap-3">
              <span class="flex size-10 shrink-0 items-center justify-center rounded-lg" :class="no.cheio ? 'bg-primary text-inverted' : 'bg-elevated text-primary'">
                <UIcon :name="no.icone" class="size-5" />
              </span>
              <span class="min-w-0">
                <span class="block text-base font-semibold text-highlighted">{{ tituloDo(no.tipo) }}</span>
                <span class="mt-0.5 block text-sm leading-snug text-muted">
                  <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                    <span :key="descricaoDo(no.tipo)" class="line-clamp-3">{{ descricaoDo(no.tipo) }}</span>
                  </Transition>
                </span>
              </span>
            </span>
            <span class="mt-auto flex items-center gap-2 pt-3 text-xs font-medium tracking-wide">
              <template v-if="no.tipo === 'kb' && modificado">
                <span class="size-2 rounded-full bg-warning" /><span class="text-muted">{{ t.nos.modificado }}</span>
              </template>
              <template v-else>
                <span class="size-2 rounded-full bg-success" /><span class="text-muted">{{ t.nos.ok }}</span>
              </template>
            </span>
          </component>
        </div>

        <!-- Zoom (cópia do develop) -->
        <div class="absolute bottom-4 left-3 flex flex-col overflow-hidden rounded-md border border-default bg-default shadow-sm">
          <UButton icon="i-lucide-plus" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.zoomMais" @click="mudarZoom(0.1)" />
          <UButton icon="i-lucide-minus" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.zoomMenos" @click="mudarZoom(-0.1)" />
          <UButton icon="i-lucide-scan" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.ajustar" @click="zoom = 0.85" />
          <UButton icon="i-lucide-network" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.organizar" />
        </div>

        <UTooltip :text="t.editor.adicionarNo">
          <UButton icon="i-lucide-blocks" color="primary" size="lg" class="absolute right-4 top-1/2 -translate-y-1/2 rounded-full" :aria-label="t.editor.adicionarNo" />
        </UTooltip>
      </div>
    </div>
  </div>
</template>
