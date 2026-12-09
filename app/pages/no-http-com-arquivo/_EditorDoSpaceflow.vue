<script setup lang="ts">
/**
 * O editor do Spaceflow com o fluxo "Certidão do processo".
 *
 * ⚠️ NADA AQUI É PROPOSTA. O fluxo é o exemplo de uso: protocolar a petição (envia arquivo), baixar a certidão (recebe
 * arquivo), gravar a certidão no item (CRUD) e mandar ao cliente (E-mail). Os 2 nós HTTP abrem o modal.
 *
 * Reproduz o editor do develop em 2026-12-08 (fluxo 2032 do workspace de exploração): abas Editor, Execuções, Versões,
 * Comentários e Logs; o painel do fluxo com Controle, Identificação, Detalhes e Histórico; a grade; os cards com
 * ícone, título, descrição e rodapé de estado; o ícone "HTTP" em texto no nó HTTP; o zoom. O canvas no produto é Vue
 * Flow; aqui é desenho estático, porque arrastar nó não está em discussão.
 */
import type { IdDoNoHttp } from './mocks'
import { configuracoes, fluxo } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  modificados: IdDoNoHttp[]
}>()

const emit = defineEmits<{ abrirNo: [id: IdDoNoHttp], execucoes: [] }>()

type Id = 'start' | IdDoNoHttp | 'crud' | 'email' | 'end'
interface No { id: Id, icone?: string, x: number, y: number, cheio?: boolean }
const LARGURA = 280
const ALTURA = 124

const nos: No[] = [
  { id: 'start', icone: 'i-lucide-arrow-right-to-line', x: 40, y: 60, cheio: true },
  { id: 'protocolar', x: 420, y: 60 },
  { id: 'certidao', x: 800, y: 60 },
  { id: 'crud', icone: 'i-lucide-database', x: 40, y: 320 },
  { id: 'email', icone: 'i-lucide-mail', x: 420, y: 320 },
  { id: 'end', icone: 'i-lucide-circle-dot', x: 800, y: 320, cheio: true },
]

const ehHttp = (id: Id): id is IdDoNoHttp => id === 'protocolar' || id === 'certidao'

const arestas = computed(() => nos.slice(1).map((n, i) => {
  const de = nos[i]!
  const x1 = de.x + LARGURA
  const y1 = de.y + 54
  const x2 = n.x
  const y2 = n.y + 54
  if (x2 > x1) {
    const m = (x2 - x1) / 2
    return `M ${x1} ${y1} C ${x1 + m} ${y1}, ${x2 - m} ${y2}, ${x2} ${y2}`
  }
  const meio = (de.y + ALTURA + n.y) / 2
  return `M ${x1} ${y1} C ${x1 + 60} ${y1}, ${x1 + 60} ${meio}, ${x1} ${meio} L ${x2 + 20} ${meio} C ${x2 - 60} ${meio}, ${x2 - 60} ${y2}, ${x2} ${y2}`
}))

const zoom = ref(0.8)
function mudarZoom(passo: number) {
  zoom.value = Math.min(1.2, Math.max(0.5, Math.round((zoom.value + passo) * 100) / 100))
}

function tituloDo(id: Id) {
  const n = props.t.nos
  if (ehHttp(id)) return configuracoes.value[id].nome || n.http.titulo
  if (id === 'start') return n.start.titulo
  if (id === 'crud') return n.crud.titulo
  if (id === 'email') return n.email.titulo
  return n.end.titulo
}

function descricaoDo(id: Id) {
  const n = props.t.nos
  if (ehHttp(id)) return n.http.descricao
  if (id === 'start') return n.start.descricao
  if (id === 'crud') return n.crud.descricao
  if (id === 'email') return n.email.descricao
  return n.end.descricao
}

const detalhes = computed(() => {
  const e = props.t.editor
  return [
    { titulo: e.identificacao, linhas: [{ rotulo: e.referencia, valor: 'wf-rAHRBhVg307W3CBSubYMyfjW8mZ6gab7' }] },
    { titulo: e.detalhes, linhas: [{ rotulo: e.gatilho, valor: e.manual }] },
    { titulo: e.historico, linhas: [{ rotulo: e.criadoEm, valor: e.haDias(6) }, { rotulo: e.atualizadoEm, valor: e.agora }] },
  ]
})

const abas = computed(() => [
  { chave: 'editor', icone: 'i-lucide-git-fork', rotulo: props.t.editor.abas.editor },
  { chave: 'execucoes', icone: 'i-lucide-play', rotulo: props.t.editor.abas.execucoes },
  { chave: 'versoes', icone: 'i-lucide-history', rotulo: props.t.editor.abas.versoes },
  { chave: 'comentarios', icone: 'i-lucide-message-circle', rotulo: props.t.editor.abas.comentarios },
  { chave: 'logs', icone: 'i-lucide-scroll-text', rotulo: props.t.editor.abas.logs },
])
</script>

<template>
  <div class="flex min-h-0 flex-1">
    <!-- Painel do fluxo (cópia do develop) -->
    <aside class="hidden w-56 shrink-0 flex-col gap-3 overflow-y-auto border-r border-default p-3 lg:flex">
      <div class="flex items-start gap-2">
        <span class="flex size-9 shrink-0 items-center justify-center rounded-full border border-default text-muted"><UIcon name="i-lucide-file" class="size-4" /></span>
        <div class="min-w-0">
          <p class="text-sm font-semibold leading-snug text-highlighted">{{ fluxo.nome }}</p>
          <p class="font-mono text-[11px] text-muted">v0.1.0</p>
          <UBadge color="success" variant="outline" size="sm" icon="i-lucide-circle-check" class="mt-1">{{ t.editor.ativo }}</UBadge>
        </div>
      </div>
      <section class="flex flex-col gap-1.5">
        <p class="text-[10px] font-bold tracking-wider text-toned">• {{ t.editor.controle }}</p>
        <div class="flex items-center justify-between rounded-lg border border-default px-3 py-2 text-sm">
          {{ t.editor.ativo }} <USwitch :model-value="true" size="xs" :aria-label="t.editor.ativo" />
        </div>
      </section>
      <section v-for="g in detalhes" :key="g.titulo" class="flex flex-col gap-1.5">
        <p class="text-[10px] font-bold tracking-wider text-toned">• {{ g.titulo }}</p>
        <div class="flex flex-col divide-y divide-(--ui-border) rounded-lg border border-default">
          <div v-for="l in g.linhas" :key="l.rotulo" class="px-3 py-2">
            <p class="text-[10px] font-semibold text-muted">{{ l.rotulo }}</p>
            <p class="break-all text-sm font-semibold text-highlighted">{{ l.valor }}</p>
          </div>
        </div>
      </section>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Abas do editor (cópia do develop) -->
      <div class="flex h-11 shrink-0 items-center gap-1 border-b border-default px-3">
        <UButton
          v-for="a in abas"
          :key="a.chave"
          :icon="a.icone"
          :label="a.rotulo"
          :color="a.chave === 'editor' ? 'primary' : 'neutral'"
          variant="ghost"
          size="xs"
          :aria-current="a.chave === 'editor' ? 'page' : undefined"
          @click="a.chave === 'execucoes' && emit('execucoes')"
        />
        <UTooltip :text="t.editor.salvar">
          <UChip class="ml-auto" :show="modificados.length > 0" color="error" size="sm">
            <UButton icon="i-lucide-save" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.salvar" />
          </UChip>
        </UTooltip>
      </div>

      <!-- Canvas -->
      <div class="relative min-h-0 flex-1 overflow-hidden bg-default bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-size-[40px_40px]">
        <div class="absolute left-0 top-0 origin-top-left transition-transform duration-300 ease-out" :style="{ transform: `scale(${zoom})`, width: '1200px', height: '520px' }">
          <svg class="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
            <path v-for="(d, i) in arestas" :key="i" :d="d" fill="none" class="stroke-(--ui-border-accented)" stroke-width="2" />
          </svg>

          <component
            :is="ehHttp(no.id) ? 'button' : 'div'"
            v-for="(no, i) in nos"
            :key="no.id"
            :type="ehHttp(no.id) ? 'button' : undefined"
            class="absolute flex flex-col rounded-xl border border-default bg-default px-4 pb-3 pt-4 text-left shadow-sm transition-[box-shadow,transform] duration-200"
            :class="ehHttp(no.id) ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary' : ''"
            :style="{ left: `${no.x}px`, top: `${no.y}px`, width: `${LARGURA}px`, minHeight: `${ALTURA}px`, animation: `entrada .36s ease-out ${i * 70}ms backwards` }"
            :aria-label="ehHttp(no.id) ? t.nos.editar(tituloDo(no.id)) : undefined"
            @click="ehHttp(no.id) && emit('abrirNo', no.id)"
          >
            <span v-if="no.id !== 'start'" class="absolute -left-2 top-[46px] size-4 rounded-full" :class="ehHttp(no.id) ? 'bg-warning/80' : 'bg-primary/70'" />
            <span v-if="no.id !== 'end'" class="absolute -right-2 top-[46px] size-4 rounded-full" :class="ehHttp(no.id) ? 'bg-warning/80' : 'bg-primary/70'" />
            <span class="flex items-start gap-3">
              <span class="flex size-10 shrink-0 items-center justify-center rounded-lg" :class="no.cheio ? 'bg-primary text-inverted' : 'bg-elevated text-primary'">
                <span v-if="ehHttp(no.id)" class="text-[11px] font-bold tracking-wide">HTTP</span>
                <UIcon v-else :name="no.icone!" class="size-5" />
              </span>
              <span class="min-w-0">
                <span class="block text-base font-semibold text-highlighted">{{ tituloDo(no.id) }}</span>
                <span class="mt-0.5 line-clamp-3 block text-sm leading-snug text-muted">{{ descricaoDo(no.id) }}</span>
              </span>
            </span>
            <span class="mt-auto flex items-center gap-2 pt-3 text-xs font-medium tracking-wide">
              <template v-if="ehHttp(no.id) && modificados.includes(no.id)">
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
          <UButton icon="i-lucide-scan" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.ajustar" @click="zoom = 0.8" />
          <UButton icon="i-lucide-network" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.organizar" />
        </div>

        <UTooltip :text="t.editor.adicionarNo">
          <UButton icon="i-lucide-blocks" color="primary" size="lg" class="absolute right-4 top-1/2 -translate-y-1/2 rounded-full" :aria-label="t.editor.adicionarNo" />
        </UTooltip>
      </div>
    </div>
  </div>
</template>
