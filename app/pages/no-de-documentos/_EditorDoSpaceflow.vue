<script setup lang="ts">
/**
 * O editor do Spaceflow, copiado do develop, com a paleta "Nós Disponíveis".
 *
 * ⚠️ NADA AQUI É PROPOSTA, com 2 exceções:
 *  1. na paleta, o grupo Documentação mostra "Gerar documento" ativo no lugar de "Documentação · Em Breve";
 *  2. o card do nó Gerar documento: o resumo da configuração e, no modo com revisão, as saídas
 *     Chancelado, Rejeitado e Prazo esgotado.
 *
 * O resto reproduz `<BASE_URL>/workspaces/teste-ux/settings/data/workflows/524` em 03/12/2026 (print dev-01):
 * abas Editor, Execuções, Versões, Comentários e Logs; o trilho; a grade; os cards com ícone, título, descrição e
 * rodapé de estado; o zoom; e a paleta à direita com descrição, busca, grupos com contagem e a dica no rodapé.
 * O canvas no produto é Vue Flow; aqui é desenho estático, porque arrastar nó no canvas não está em discussão.
 */
import type { ConfiguracaoDoDocumento } from './mocks'
import type { Textos } from './textos'
import { errosDe, quantasSaidas } from './documento'

const props = defineProps<{
  t: Textos
  versao: 'hoje' | 'proposta'
  /** O nó Gerar documento já está no canvas. */
  comNo: boolean
  config: ConfiguracaoDoDocumento
  resumo: string
  estado: 'ok' | 'modificado' | 'erro'
}>()

const paletaAberta = defineModel<boolean>('paleta', { default: false })
const emit = defineEmits<{ abrirNo: [], adicionarNo: [] }>()

type Id = 'start' | 'doc' | 'assinatura' | 'email' | 'emailPrazo' | 'end'
interface No { id: Id, icone: string, x: number, y: number, cheio?: boolean }
const LARGURA = 280

const saidas = computed(() => props.comNo ? quantasSaidas(props.config) : 0)

const nos = computed<No[]>(() => {
  if (!props.comNo) {
    return [
      { id: 'start', icone: 'i-lucide-arrow-right-to-line', x: 60, y: 220, cheio: true },
      { id: 'end', icone: 'i-lucide-circle-dot', x: 520, y: 220 },
    ]
  }
  const base: No[] = [
    { id: 'start', icone: 'i-lucide-arrow-right-to-line', x: 40, y: 220, cheio: true },
    { id: 'doc', icone: 'i-lucide-file-text', x: 380, y: 220 },
  ]
  if (saidas.value === 1) {
    return [...base, { id: 'assinatura', icone: 'i-lucide-signature', x: 760, y: 220 }, { id: 'end', icone: 'i-lucide-circle-dot', x: 1120, y: 220 }]
  }
  return [
    ...base,
    { id: 'assinatura', icone: 'i-lucide-signature', x: 800, y: 40 },
    { id: 'email', icone: 'i-lucide-mail', x: 800, y: 240 },
    ...(saidas.value === 3 ? [{ id: 'emailPrazo' as Id, icone: 'i-lucide-mail-warning', x: 800, y: 440 }] : []),
    { id: 'end', icone: 'i-lucide-circle-dot', x: 1160, y: 240 },
  ]
})

/** Altura de cada alça de saída do nó Gerar documento, a partir do topo do card. */
function alcasDoDoc() {
  if (saidas.value <= 1) return [54]
  return saidas.value === 3 ? [36, 70, 104] : [44, 84]
}

const arestas = computed(() => {
  const por = Object.fromEntries(nos.value.map(n => [n.id, n])) as Record<Id, No>
  const ligar = (de: Id, para: Id, dy = 54) => ({ x1: por[de].x + LARGURA, y1: por[de].y + dy, x2: por[para].x, y2: por[para].y + 54 })
  if (!props.comNo) return [ligar('start', 'end')]
  const a = alcasDoDoc()
  if (saidas.value === 1) return [ligar('start', 'doc'), ligar('doc', 'assinatura'), ligar('assinatura', 'end')]
  return [
    ligar('start', 'doc'),
    ligar('doc', 'assinatura', a[0]),
    ligar('doc', 'email', a[1]),
    ...(saidas.value === 3 ? [ligar('doc', 'emailPrazo', a[2]), ligar('emailPrazo', 'end')] : []),
    ligar('assinatura', 'end'),
    ligar('email', 'end'),
  ]
})

function curva(a: { x1: number, y1: number, x2: number, y2: number }) {
  const m = (a.x2 - a.x1) / 2
  return `M ${a.x1} ${a.y1} C ${a.x1 + m} ${a.y1}, ${a.x2 - m} ${a.y2}, ${a.x2} ${a.y2}`
}

const nomesDasSaidas = computed(() => {
  const s = props.t.nos.saidas
  return [s.aprovado, s.recusado, s.prazo].slice(0, saidas.value)
})

const zoom = ref(0.8)
function mudarZoom(passo: number) {
  zoom.value = Math.min(1.2, Math.max(0.5, Math.round((zoom.value + passo) * 100) / 100))
}

function textoDo(id: Id) {
  const n = props.t.nos
  if (id === 'assinatura') return n.assinatura
  if (id === 'email') return n.email
  if (id === 'emailPrazo') return n.emailPrazo
  return n.end
}

/* ---------- paleta ---------- */

const grupos = computed(() => {
  const g = props.t.paleta.grupos
  return [
    { chave: 'triggers', nome: g.triggers, n: 1, icone: 'i-lucide-zap', cor: 'bg-sky-400' },
    { chave: 'acoes', nome: g.acoes, n: 6, icone: 'i-lucide-play', cor: 'bg-blue-800' },
    { chave: 'ia', nome: g.ia, n: 4, icone: 'i-lucide-sparkles', cor: 'bg-emerald-300' },
    { chave: 'logica', nome: g.logica, n: 8, icone: 'i-lucide-git-fork', cor: 'bg-amber-500' },
    { chave: 'documentacao', nome: g.documentacao, n: 1, icone: 'i-lucide-file-text', cor: 'bg-teal-400' },
    { chave: 'integracoes', nome: g.integracoes, n: 2, icone: 'i-lucide-blend', cor: 'bg-cyan-400' },
  ]
})
const grupoAberto = ref('documentacao')
const busca = ref('')

function arrastarDaPaleta(e: DragEvent) {
  e.dataTransfer?.setData('text/plain', 'document')
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'copy'
}
const sobreOCanvas = ref(false)
function soltarNoCanvas(e: DragEvent) {
  sobreOCanvas.value = false
  if (e.dataTransfer?.getData('text/plain') === 'document' && props.versao === 'proposta' && !props.comNo) emit('adicionarNo')
}
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <!-- Abas do editor (cópia do develop) -->
    <div class="flex h-11 shrink-0 items-center gap-1 border-b border-default px-3">
      <UButton icon="i-lucide-file" color="neutral" variant="outline" size="xs" class="mr-2 rounded-full" :aria-label="t.editor.detalhes" />
      <UButton icon="i-lucide-git-fork" :label="t.editor.abas.editor" color="primary" variant="ghost" size="xs" />
      <UButton icon="i-lucide-play" :label="t.editor.abas.execucoes" color="neutral" variant="ghost" size="xs" />
      <UButton icon="i-lucide-history" :label="t.editor.abas.versoes" color="neutral" variant="ghost" size="xs" />
      <UButton icon="i-lucide-message-circle" :label="t.editor.abas.comentarios" color="neutral" variant="ghost" size="xs" />
      <UButton icon="i-lucide-scroll-text" :label="t.editor.abas.logs" color="neutral" variant="ghost" size="xs" />
    </div>

    <div class="flex min-h-0 flex-1">
      <!-- Trilho da esquerda -->
      <div class="flex w-12 shrink-0 flex-col items-center gap-3 border-r border-default pt-3">
        <UIcon name="i-lucide-tag" class="size-4 text-muted" />
        <UIcon name="i-lucide-zap" class="size-4 text-muted" />
        <UIcon name="i-lucide-calendar-plus" class="size-4 text-muted" />
      </div>

      <!-- Canvas -->
      <div
        class="relative min-w-0 flex-1 overflow-hidden bg-default bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-size-[40px_40px] transition-colors"
        :class="sobreOCanvas ? 'bg-primary/5' : ''"
        @dragover.prevent="sobreOCanvas = true"
        @dragleave="sobreOCanvas = false"
        @drop.prevent="soltarNoCanvas"
      >
        <div
          class="absolute left-0 top-0 origin-top-left transition-transform duration-300 ease-out"
          :style="{ transform: `scale(${zoom})`, width: '1440px', height: '620px' }"
        >
          <svg class="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
            <path v-for="(a, i) in arestas" :key="i" :d="curva(a)" fill="none" class="stroke-(--ui-border-accented)" stroke-width="2" />
          </svg>

          <TransitionGroup enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-95" move-class="transition-all duration-300 ease-out">
            <component
              :is="no.id === 'doc' ? 'button' : 'div'"
              v-for="(no, i) in nos"
              :key="no.id"
              :type="no.id === 'doc' ? 'button' : undefined"
              class="absolute flex flex-col rounded-xl border bg-default px-4 pb-3 pt-4 text-left shadow-sm transition-[box-shadow,transform,border-color,left,top] duration-300"
              :class="[
                no.id === 'doc' ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary ring-2 ring-primary/30 ring-offset-2 ring-offset-(--ui-bg)' : '',
                no.id === 'doc' && estado === 'erro' ? 'border-error/50 border-dashed' : 'border-default',
              ]"
              :style="{ left: `${no.x}px`, top: `${no.y}px`, width: `${LARGURA}px`, minHeight: no.id === 'doc' && saidas > 1 ? '140px' : '124px', animation: `entrada .36s ease-out ${i * 70}ms backwards` }"
              @click="no.id === 'doc' && emit('abrirNo')"
            >
              <span v-if="no.id !== 'start'" class="absolute -left-2 top-[46px] size-4 rounded-full bg-primary/70" />
              <template v-if="no.id === 'doc' && saidas > 1">
                <span
                  v-for="(s, si) in nomesDasSaidas"
                  :key="s"
                  class="absolute -right-2 size-4 rounded-full"
                  :class="si === 0 ? 'bg-success/80' : si === 1 ? 'bg-error/80' : 'bg-warning/80'"
                  :style="{ top: `${alcasDoDoc()[si]! - 8}px` }"
                />
                <!-- O nome da saída fica no canvas, logo depois da alça, como o rótulo de rota do develop -->
                <span
                  v-for="(s, si) in nomesDasSaidas"
                  :key="`r-${s}`"
                  class="absolute left-[calc(100%+14px)] whitespace-nowrap rounded bg-default px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ring-1"
                  :class="si === 0 ? 'text-success ring-success/30' : si === 1 ? 'text-error ring-error/30' : 'text-warning ring-warning/30'"
                  :style="{ top: `${alcasDoDoc()[si]! - 22}px` }"
                >{{ s }}</span>
              </template>
              <span v-else-if="no.id !== 'end'" class="absolute -right-2 top-[46px] size-4 rounded-full bg-primary/70" />

              <span class="flex items-start gap-3" >
                <span class="flex size-10 shrink-0 items-center justify-center rounded-lg" :class="no.cheio ? 'bg-primary text-inverted' : 'bg-elevated text-primary'">
                  <UIcon :name="no.icone" class="size-5" />
                </span>
                <span class="min-w-0">
                  <span class="block text-base font-semibold text-highlighted">
                    {{ no.id === 'start' ? t.nos.start.titulo : no.id === 'doc' ? (config.label || t.paleta.noProposto.titulo) : textoDo(no.id).titulo }}
                  </span>
                  <span class="mt-0.5 block text-sm leading-snug text-muted">
                    <template v-if="no.id === 'start'">
                      {{ t.nos.start.quandoUmItemFor }} <strong class="text-highlighted underline">{{ t.nos.start.criado }}</strong>
                      {{ t.nos.start.naCategoria }} <strong class="text-highlighted underline">{{ t.categoria }}</strong>
                    </template>
                    <Transition v-else-if="no.id === 'doc'" mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                      <span :key="resumo" class="line-clamp-3 text-default">{{ resumo }}</span>
                    </Transition>
                    <span v-else class="line-clamp-2">{{ textoDo(no.id).descricao }}</span>
                  </span>
                </span>
              </span>

              <span class="mt-auto flex items-center gap-2 pt-3 text-xs font-medium tracking-wide">
                <template v-if="no.id === 'doc' && estado === 'erro'">
                  <span class="size-2 rounded-full bg-error" />
                  <span class="text-muted">{{ t.nos.erros(errosDe(config).length) }}</span>
                  <UTooltip :text="t.nos.semConfiguracao"><UIcon name="i-lucide-circle-alert" class="ml-auto size-4 text-error" /></UTooltip>
                </template>
                <template v-else-if="no.id === 'end' || no.id === 'start'">
                  <span class="size-2 rounded-full bg-success" /><span class="text-muted">{{ t.nos.ok }}</span>
                </template>
                <template v-else>
                  <span class="size-2 rounded-full bg-warning" /><span class="text-muted">{{ t.nos.modificado }}</span>
                </template>
              </span>
            </component>
          </TransitionGroup>
        </div>

        <!-- Zoom (cópia do develop) -->
        <div class="absolute bottom-4 left-3 flex flex-col overflow-hidden rounded-md border border-default bg-default shadow-sm">
          <UButton icon="i-lucide-plus" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.zoomMais" @click="mudarZoom(0.1)" />
          <UButton icon="i-lucide-minus" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.zoomMenos" @click="mudarZoom(-0.1)" />
          <UButton icon="i-lucide-scan" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.ajustar" @click="zoom = 0.8" />
          <UButton icon="i-lucide-network" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.organizar" />
        </div>

        <!-- Abre a paleta de nós -->
        <UTooltip v-if="!paletaAberta" :text="t.editor.adicionarNo">
          <UButton icon="i-lucide-blocks" color="primary" size="lg" class="absolute right-4 top-1/2 -translate-y-1/2 rounded-full" :aria-label="t.editor.adicionarNo" @click="paletaAberta = true" />
        </UTooltip>

        <!-- Paleta "Nós Disponíveis" (cópia do develop, print dev-01) -->
        <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="translate-x-6 opacity-0" leave-active-class="transition duration-150" leave-to-class="translate-x-6 opacity-0">
          <aside v-if="paletaAberta" class="absolute inset-y-0 right-0 z-20 flex w-80 flex-col border-l border-default bg-default shadow-lg" :aria-label="t.paleta.titulo">
            <div class="flex items-start gap-2 px-4 pt-4">
              <UIcon name="i-lucide-layout-grid" class="mt-0.5 size-5 text-primary" />
              <h3 class="flex-1 text-base font-semibold text-highlighted">{{ t.paleta.titulo }}</h3>
              <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.paleta.fechar" @click="paletaAberta = false" />
            </div>
            <p class="px-4 pt-2 text-xs text-muted">{{ t.paleta.descricao }}</p>
            <div class="px-4 pb-3 pt-3">
              <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.paleta.pesquisar" size="sm" class="w-44" />
            </div>
            <div class="min-h-0 flex-1 overflow-y-auto border-t border-default">
              <div v-for="g in grupos" :key="g.chave" class="border-b border-default">
                <button type="button" class="relative flex w-full items-center gap-2 px-4 py-2.5 text-left transition-colors hover:bg-elevated" :aria-expanded="grupoAberto === g.chave" @click="grupoAberto = grupoAberto === g.chave ? '' : g.chave">
                  <span class="absolute inset-y-0 left-0 w-1" :class="g.cor" />
                  <UIcon :name="g.icone" class="size-4 text-muted" />
                  <span class="text-sm font-semibold text-highlighted">{{ g.nome }}</span>
                  <UBadge color="neutral" variant="outline" size="sm">{{ g.n }}</UBadge>
                  <UIcon :name="grupoAberto === g.chave ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="ml-auto size-4 text-muted" />
                </button>
                <div v-if="grupoAberto === g.chave && g.chave === 'documentacao'" class="px-3 pb-3">
                  <!-- Hoje: inativo, com o selo Em Breve -->
                  <div v-if="versao === 'hoje'" class="flex cursor-not-allowed items-start gap-3 rounded-md px-3 py-2 opacity-50">
                    <UIcon name="i-lucide-file-text" class="mt-1 size-4 text-muted" />
                    <span class="min-w-0">
                      <span class="flex items-center gap-1.5 text-sm font-medium text-highlighted">
                        {{ t.paleta.noHoje.titulo }}
                        <span class="rounded border border-default px-1 text-[10px] font-normal text-muted">{{ t.paleta.emBreve }}</span>
                      </span>
                      <span class="block text-xs text-muted">{{ t.paleta.noHoje.descricao }}</span>
                    </span>
                  </div>
                  <!-- PROPOSTA: Gerar documento, ativo -->
                  <button
                    v-else
                    type="button"
                    draggable="true"
                    class="flex w-full cursor-grab items-start gap-3 rounded-md border border-primary/30 bg-primary/5 px-3 py-2 text-left transition hover:-translate-y-0.5 hover:border-primary hover:shadow-sm active:cursor-grabbing disabled:cursor-default disabled:opacity-60"
                    :title="t.paleta.adicionar"
                    :disabled="comNo"
                    @dragstart="arrastarDaPaleta"
                    @click="emit('adicionarNo')"
                  >
                    <UIcon name="i-lucide-file-text" class="mt-1 size-4 text-primary" />
                    <span class="min-w-0">
                      <span class="block text-sm font-medium text-highlighted">{{ t.paleta.noProposto.titulo }}</span>
                      <span class="block text-xs text-muted">{{ t.paleta.noProposto.descricao }}</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <p class="flex gap-2 border-t border-default px-4 py-3 text-xs text-muted">
              <UIcon name="i-lucide-lightbulb" class="size-4 shrink-0 text-warning" />
              <span><strong class="text-highlighted">{{ t.paleta.dica }}</strong> {{ t.paleta.dicaTexto }}</span>
            </p>
          </aside>
        </Transition>
      </div>
    </div>
  </div>
</template>
