<script setup lang="ts">
/**
 * O editor do Spaceflow, copiado do develop, com a paleta "Nós Disponíveis".
 *
 * ⚠️ NADA AQUI É PROPOSTA, com 3 exceções:
 *  1. na paleta, o grupo Documentação mostra os 5 nós de documento no lugar de "Documentação · Em Breve";
 *  2. os cards desses nós, com o resumo da configuração;
 *  3. no card da Aprovação, o resumo com os arquivos e a 3ª saída, Prazo esgotado.
 *
 * ANDAIME: o contorno pontilhado, a seta e a etiqueta sobre os nós propostos (`marcar`) só orientam a leitura do
 * protótipo. Não vão para o produto, e o botão da barra os desliga.
 *
 * O resto reproduz `<BASE_URL>/workspaces/teste-ux/settings/data/workflows/524` em 03/12/2026 (print dev-01):
 * abas Editor, Execuções, Versões, Comentários e Logs; o trilho; a grade; os cards com ícone, título, descrição e
 * rodapé de estado; o zoom; e a paleta à direita com descrição, busca, grupos com contagem e a dica no rodapé.
 * O canvas no produto é Vue Flow; aqui os cards ficam parados, e o fundo se arrasta para andar pelo fluxo.
 */
import type { Fluxo, NoDoFluxo, TipoConfiguravel } from './nos'
import { iconeDoNo, nosDeDocumento, nosDoMvp } from './nos'
import type { Textos } from './textos'
import { errosDe, quantasSaidas, resumoDe } from './documento'
import { nomeDoNo, variaveisAntesDe } from './variaveis'

const props = defineProps<{ t: Textos, versao: 'hoje' | 'proposta', fluxo: Fluxo, mvp?: boolean, marcar?: boolean }>()

const paletaAberta = defineModel<boolean>('paleta', { default: false })
const emit = defineEmits<{ abrirNo: [id: string], adicionarNo: [tipo: TipoConfiguravel] }>()

const LARGURA = 280

const cards = computed(() => props.fluxo.nos.map((no) => {
  const config = props.fluxo.configs[no.id]
  const variaveis = config ? variaveisAntesDe(props.fluxo, no.id, props.t).flatMap(g => g.variaveis) : []
  const achar = (chave: string) => variaveis.find(v => v.chave === chave)
  const saidas = quantasSaidas(config)
  return {
    ...no,
    config,
    icone: iconeDoNo[no.tipo],
    titulo: no.tipo === 'start' ? props.t.nos.start.titulo : nomeDoNo(no, props.fluxo, props.t),
    texto: config ? resumoDe(config, props.t, c => achar(c)?.nome ?? c) : textoDo(no),
    erros: config ? errosDe(config, c => !!achar(c)?.varios).length : 0,
    saidas: config?.tipo === 'aprovacao' ? [props.t.nos.saidas.aprovado, props.t.nos.saidas.recusado, props.t.nos.saidas.prazo].slice(0, saidas) : [],
  }
}))

function textoDo(no: NoDoFluxo) {
  const n = props.t.nos
  const k = props.t.r13.canvas
  if (no.tipo === 'formulario') return props.t.r20.canvas.formulario
  if (no.tipo === 'crud') return props.t.r20.canvas.crud(props.t.r20.canvas.categorias[no.categoria!])
  if (no.tipo === 'email') return no.texto === 'envio' ? k.envio : no.texto === 'prazo' ? k.prazo : n.email.descricao
  return n.end.descricao
}

const altura = (saidas: number) => saidas === 3 ? 150 : saidas === 2 ? 140 : 124
const alcas = (saidas: number) => saidas === 3 ? [36, 74, 112] : saidas === 2 ? [44, 88] : [54]

const caminhos = computed(() => props.fluxo.arestas.flatMap((a) => {
  const de = cards.value.find(n => n.id === a.de)
  const para = cards.value.find(n => n.id === a.para)
  if (!de || !para || (a.saida ?? 0) >= Math.max(1, de.saidas.length)) return []
  const x1 = de.x + LARGURA
  const y1 = de.y + alcas(de.saidas.length)[a.saida ?? 0]!
  const y2 = para.y + 54
  const m = Math.max(40, (para.x - x1) / 2)
  return [{ chave: `${a.de}-${a.para}`, d: `M ${x1} ${y1} C ${x1 + m} ${y1}, ${para.x - m} ${y2}, ${para.x} ${y2}` }]
}))

/* ---------- zoom e arrasto do fundo ---------- */

const area = ref<HTMLElement | null>(null)
const zoom = ref(0.8)
const tamanho = computed(() => ({
  x: Math.max(...props.fluxo.nos.map(n => n.x)) + LARGURA + 80,
  y: Math.max(...props.fluxo.nos.map(n => n.y)) + 220,
}))
function mudarZoom(passo: number) {
  zoom.value = Math.min(1.2, Math.max(0.4, Math.round((zoom.value + passo) * 100) / 100))
}
function ajustar() {
  const el = area.value
  if (el) zoom.value = Math.min(1, Math.max(0.3, Math.floor(el.clientWidth / tamanho.value.x * 100) / 100))
}
onMounted(ajustar)
watch(() => props.fluxo, () => nextTick(ajustar))

const andando = ref(false)
function andar(e: PointerEvent) {
  const el = area.value
  if (!el || e.button !== 0 || (e.target as HTMLElement).closest('button')) return
  const x = e.clientX + el.scrollLeft
  const y = e.clientY + el.scrollTop
  andando.value = true
  const mover = (ev: PointerEvent) => {
    el.scrollLeft = x - ev.clientX
    el.scrollTop = y - ev.clientY
  }
  const soltar = () => {
    andando.value = false
    window.removeEventListener('pointermove', mover)
    window.removeEventListener('pointerup', soltar)
  }
  window.addEventListener('pointermove', mover)
  window.addEventListener('pointerup', soltar)
}
function mostrar(id: string) {
  const no = props.fluxo.nos.find(n => n.id === id)
  const el = area.value
  if (no && el) el.scrollTo({ left: (no.x + LARGURA / 2) * zoom.value - el.clientWidth / 2, behavior: 'smooth' })
}
defineExpose({ mostrar })

/* ---------- paleta ---------- */

const grupos = computed(() => {
  const g = props.t.paleta.grupos
  return [
    { chave: 'triggers', nome: g.triggers, n: 1, icone: 'i-lucide-zap', cor: 'bg-sky-400' },
    { chave: 'acoes', nome: g.acoes, n: 6, icone: 'i-lucide-play', cor: 'bg-blue-800' },
    { chave: 'ia', nome: g.ia, n: 4, icone: 'i-lucide-sparkles', cor: 'bg-emerald-300' },
    { chave: 'logica', nome: g.logica, n: 8, icone: 'i-lucide-git-fork', cor: 'bg-amber-500' },
    { chave: 'documentacao', nome: g.documentacao, n: props.versao === 'hoje' ? 1 : itensDoGrupo.value.documentacao!.length, icone: 'i-lucide-file-text', cor: 'bg-teal-400' },
    { chave: 'integracoes', nome: g.integracoes, n: 2, icone: 'i-lucide-blend', cor: 'bg-cyan-400' },
  ]
})
const iconesDasAcoes = ['i-lucide-clipboard-list', 'i-lucide-thumbs-up', 'i-lucide-clipboard-check', 'i-lucide-mail', 'i-lucide-database', 'i-lucide-bell']
const itensDoGrupo = computed<Record<string, { tipo?: TipoConfiguravel, icone: string, titulo: string, descricao: string }[]>>(() => ({
  acoes: props.t.r13.canvas.paleta.map((a, i) => ({ ...a, icone: iconesDasAcoes[i]!, tipo: i === 1 ? 'aprovacao' as const : undefined })),
  documentacao: nosDeDocumento.filter(tipo => !props.mvp || nosDoMvp.includes(tipo)).map(tipo => ({ tipo, icone: iconeDoNo[tipo], ...props.t.r13.nos[tipo] })),
}))
const grupoAberto = ref('documentacao')
const busca = ref('')
const visiveis = computed(() => {
  const b = busca.value.trim().toLowerCase()
  return grupos.value
    .map(g => ({ ...g, itens: (itensDoGrupo.value[g.chave] ?? []).filter(i => !b || i.titulo.toLowerCase().includes(b) || i.descricao.toLowerCase().includes(b)) }))
    .filter(g => !b || g.itens.length || g.nome.toLowerCase().includes(b))
})
const expandido = (chave: string) => busca.value.trim() !== '' || grupoAberto.value === chave

const sobreOCanvas = ref(false)
function arrastarDaPaleta(e: DragEvent, tipo?: TipoConfiguravel) {
  e.dataTransfer?.setData('text/plain', tipo ?? '')
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'copy'
}
function soltarNoCanvas(e: DragEvent) {
  sobreOCanvas.value = false
  const tipo = e.dataTransfer?.getData('text/plain') as TipoConfiguravel | ''
  if (tipo && tipo in props.t.r13.nos) emit('adicionarNo', tipo)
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
      <div class="relative min-w-0 flex-1 overflow-hidden" @dragover.prevent="sobreOCanvas = true" @dragleave="sobreOCanvas = false" @drop.prevent="soltarNoCanvas">
        <div ref="area" class="absolute inset-0 overflow-auto [scrollbar-width:thin]" :class="andando ? 'cursor-grabbing select-none' : 'cursor-grab'" @pointerdown="andar">
          <div
            class="relative min-h-full min-w-full bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-size-[40px_40px] transition-colors"
            :class="sobreOCanvas ? 'bg-primary/5' : 'bg-default'"
            :style="{ width: `${tamanho.x * zoom}px`, height: `${tamanho.y * zoom}px` }"
          >
            <div class="absolute left-0 top-0 origin-top-left transition-transform duration-300 ease-out" :style="{ transform: `scale(${zoom})`, width: `${tamanho.x}px`, height: `${tamanho.y}px` }">
              <svg class="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
                <path v-for="a in caminhos" :key="a.chave" :d="a.d" fill="none" class="stroke-(--ui-border-accented)" stroke-width="2" />
              </svg>

              <TransitionGroup enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-95">
                <component
                  :is="no.config ? 'button' : 'div'"
                  v-for="(no, i) in cards"
                  :key="no.id"
                  :type="no.config ? 'button' : undefined"
                  :data-no="no.id"
                  class="absolute flex flex-col rounded-xl border bg-default px-4 pb-3 pt-4 text-left shadow-sm transition-[box-shadow,transform,border-color,left,top] duration-300"
                  :class="[
                    no.config && 'cursor-pointer hover:-translate-y-0.5 hover:border-primary hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary',
                    no.erros ? 'border-dashed border-error/50' : 'border-default',
                  ]"
                  :style="{ left: `${no.x}px`, top: `${no.y}px`, width: `${LARGURA}px`, minHeight: `${altura(no.saidas.length)}px`, animation: `entrada .36s ease-out ${i * 60}ms backwards` }"
                  @click="no.config && emit('abrirNo', no.id)"
                >
                  <span v-if="marcar && no.config" class="pointer-events-none absolute -inset-4 rounded-2xl border-dashed border-info" :style="{ borderWidth: `${2 / zoom}px` }" data-marca>
                    <span class="absolute bottom-full left-1/2 flex w-max origin-bottom flex-col items-center pb-1 text-center text-info" :style="{ maxWidth: `${Math.min(140, 340 * zoom - 8)}px`, transform: `translateX(-50%) scale(${1 / zoom})` }">
                      <span class="rounded-md bg-info px-2 py-1 text-inverted shadow-sm">
                        <span class="block text-[10px] font-medium uppercase leading-tight tracking-wide">{{ no.tipo === 'aprovacao' ? t.r13.canvas.marca.alterado : t.r13.canvas.marca.novo }}</span>
                        <span class="block text-xs font-semibold leading-tight">{{ t.r13.nos[no.config.tipo].titulo }}</span>
                      </span>
                      <UIcon name="i-lucide-arrow-down" class="size-5" />
                    </span>
                  </span>
                  <span v-if="no.tipo !== 'start'" class="absolute -left-2 top-[46px] size-4 rounded-full bg-primary/70" />
                  <template v-if="no.saidas.length">
                    <template v-for="(s, si) in no.saidas" :key="s">
                      <span class="absolute -right-2 size-4 rounded-full" :class="si === 0 ? 'bg-success/80' : si === 1 ? 'bg-error/80' : 'bg-warning/80'" :style="{ top: `${alcas(no.saidas.length)[si]! - 8}px` }" />
                      <span
                        class="absolute left-[calc(100%+14px)] whitespace-nowrap rounded bg-default px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ring-1"
                        :class="si === 0 ? 'text-success ring-success/30' : si === 1 ? 'text-error ring-error/30' : 'text-warning ring-warning/30'"
                        :style="{ top: `${alcas(no.saidas.length)[si]! - 12}px` }"
                      >{{ s }}</span>
                    </template>
                  </template>
                  <span v-else-if="no.tipo !== 'end'" class="absolute -right-2 top-[46px] size-4 rounded-full bg-primary/70" />

                  <span class="flex items-start gap-3">
                    <span class="flex size-10 shrink-0 items-center justify-center rounded-lg" :class="no.tipo === 'start' ? 'bg-primary text-inverted' : 'bg-elevated text-primary'">
                      <UIcon :name="no.icone" class="size-5" />
                    </span>
                    <span class="min-w-0">
                      <span class="block text-base font-semibold text-highlighted">{{ no.titulo }}</span>
                      <span class="mt-0.5 block text-sm leading-snug text-muted">
                        <template v-if="no.tipo === 'start' && no.gatilho === 'mensal'">{{ t.r13.canvas.todoMes }}</template>
                        <template v-else-if="no.tipo === 'start' && no.gatilho === 'manual'">{{ t.r20.canvas.manual }}</template>
                        <template v-else-if="no.tipo === 'start'">
                          {{ t.nos.start.quandoUmItemFor }} <strong class="text-highlighted underline">{{ t.nos.start.criado }}</strong>
                          {{ t.nos.start.naCategoria }} <strong class="text-highlighted underline">{{ no.gatilho === 'pedidos' ? t.r13.canvas.pedidos : t.categoria }}</strong>
                        </template>
                        <Transition v-else mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                          <span :key="no.texto" class="line-clamp-3" :class="no.config && 'text-default'">{{ no.texto }}</span>
                        </Transition>
                      </span>
                    </span>
                  </span>

                  <span class="mt-auto flex items-center gap-2 pt-3 text-xs font-medium tracking-wide">
                    <template v-if="no.erros">
                      <span class="size-2 rounded-full bg-error" /><span class="text-muted">{{ t.nos.erros(no.erros) }}</span>
                      <UTooltip :text="t.nos.semConfiguracao"><UIcon name="i-lucide-circle-alert" class="ml-auto size-4 text-error" /></UTooltip>
                    </template>
                    <template v-else>
                      <span class="size-2 rounded-full" :class="no.config ? 'bg-warning' : 'bg-success'" /><span class="text-muted">{{ no.config ? t.nos.modificado : t.nos.ok }}</span>
                    </template>
                  </span>
                </component>
              </TransitionGroup>
            </div>
          </div>
        </div>

        <!-- Zoom (cópia do develop) -->
        <div class="absolute bottom-32 left-3 flex flex-col overflow-hidden rounded-md border border-default bg-default shadow-sm">
          <UButton icon="i-lucide-plus" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.zoomMais" @click="mudarZoom(0.1)" />
          <UButton icon="i-lucide-minus" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.zoomMenos" @click="mudarZoom(-0.1)" />
          <UButton icon="i-lucide-scan" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.ajustar" @click="ajustar" />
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
              <div v-for="g in visiveis" :key="g.chave" class="border-b border-default">
                <button type="button" class="relative flex w-full items-center gap-2 px-4 py-2.5 text-left transition-colors hover:bg-elevated" :aria-expanded="expandido(g.chave)" @click="grupoAberto = grupoAberto === g.chave ? '' : g.chave">
                  <span class="absolute inset-y-0 left-0 w-1" :class="g.cor" />
                  <UIcon :name="g.icone" class="size-4 text-muted" />
                  <span class="text-sm font-semibold text-highlighted">{{ g.nome }}</span>
                  <UBadge color="neutral" variant="outline" size="sm">{{ g.n }}</UBadge>
                  <UIcon :name="expandido(g.chave) ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="ml-auto size-4 text-muted" />
                </button>
                <div v-if="expandido(g.chave) && g.itens.length" class="px-3 pb-3">
                  <!-- Hoje: inativo, com o selo Em Breve -->
                  <div v-if="versao === 'hoje' && g.chave === 'documentacao'" class="flex cursor-not-allowed items-start gap-3 rounded-md px-3 py-2 opacity-50">
                    <UIcon name="i-lucide-file-text" class="mt-1 size-4 text-muted" />
                    <span class="min-w-0">
                      <span class="flex items-center gap-1.5 text-sm font-medium text-highlighted">
                        {{ t.paleta.noHoje.titulo }}
                        <span class="rounded border border-default px-1 text-[10px] font-normal text-muted">{{ t.paleta.emBreve }}</span>
                      </span>
                      <span class="block text-xs text-muted">{{ t.paleta.noHoje.descricao }}</span>
                    </span>
                  </div>
                  <template v-else>
                    <button
                      v-for="item in g.itens"
                      :key="item.titulo"
                      type="button"
                      draggable="true"
                      class="flex w-full cursor-grab items-start gap-3 rounded-md px-3 py-2 text-left transition-colors hover:bg-elevated active:cursor-grabbing"
                      :title="t.paleta.adicionar"
                      :data-no-da-paleta="item.tipo"
                      @dragstart="arrastarDaPaleta($event, item.tipo)"
                      @click="item.tipo && emit('adicionarNo', item.tipo)"
                    >
                      <UIcon :name="item.icone" class="mt-1 size-4 shrink-0 text-muted" />
                      <span class="min-w-0">
                        <span class="block text-sm font-medium text-highlighted">{{ item.titulo }}</span>
                        <span class="block text-xs text-muted">{{ item.descricao }}</span>
                      </span>
                    </button>
                  </template>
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
