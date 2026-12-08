<script setup lang="ts">
/**
 * O editor do Spaceflow com o fluxo 524 (Aviso de vencimento de contrato).
 *
 * ⚠️ NADA AQUI É PROPOSTA, com 2 exceções:
 *  1. o card do nó E-mail diz o formato do arquivo quando "Arquivo do e-mail" está ligado;
 *  2. o nó "Salvar comprovante" (CRUD) depois do E-mail, que usa o arquivo da saída. É o exemplo de uso: o CRUD
 *     já existe no produto; o que é novo é a variável que ele recebe.
 *
 * O resto reproduz o editor do develop em 2026-12-08 (prints dev-04 a dev-06): abas Editor, Execuções, Versões,
 * Comentários e Logs; o painel do fluxo com Controle, Identificação, Gatilho e Histórico; a grade; os cards com
 * ícone, título, descrição e rodapé de estado; o zoom. O canvas no produto é Vue Flow; aqui é desenho estático,
 * porque arrastar nó não está em discussão.
 */
import type { Formato } from './mocks'
import { fluxo } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  versao: 'hoje' | 'proposta'
  formato: 'nenhum' | Formato
  nomeDoNo: string
  modificado: boolean
}>()

const emit = defineEmits<{ abrirNo: [] }>()

type Id = 'start' | 'email' | 'crud' | 'end'
interface No { id: Id, icone: string, x: number, y: number, cheio?: boolean }
const LARGURA = 280

const comArquivo = computed(() => props.versao === 'proposta' && props.formato !== 'nenhum')

const nos = computed<No[]>(() => [
  { id: 'start', icone: 'i-lucide-arrow-right-to-line', x: 40, y: 200, cheio: true },
  { id: 'email', icone: 'i-lucide-mail', x: 460, y: 200 },
  ...(comArquivo.value ? [{ id: 'crud' as Id, icone: 'i-lucide-database', x: 880, y: 200 }] : []),
  { id: 'end', icone: 'i-lucide-circle-dot', x: comArquivo.value ? 1300 : 880, y: 200 },
])

const arestas = computed(() => {
  const lista = nos.value
  return lista.slice(1).map((n, i) => ({ x1: lista[i]!.x + LARGURA, y1: lista[i]!.y + 54, x2: n.x, y2: n.y + 54 }))
})

function curva(a: { x1: number, y1: number, x2: number, y2: number }) {
  const m = (a.x2 - a.x1) / 2
  return `M ${a.x1} ${a.y1} C ${a.x1 + m} ${a.y1}, ${a.x2 - m} ${a.y2}, ${a.x2} ${a.y2}`
}

const zoom = ref(0.8)
function mudarZoom(passo: number) {
  zoom.value = Math.min(1.2, Math.max(0.5, Math.round((zoom.value + passo) * 100) / 100))
}

function tituloDo(id: Id) {
  const n = props.t.nos
  if (id === 'start') return n.start.titulo
  if (id === 'email') return props.nomeDoNo || n.email.titulo
  if (id === 'crud') return n.crud.titulo
  return n.end.titulo
}

function descricaoDo(id: Id) {
  const n = props.t.nos
  if (id === 'start') return n.start.descricao
  if (id === 'email') return comArquivo.value ? n.emailComArquivo(props.t.proposta.opcoes[props.formato]!.rotulo) : n.email.descricao
  if (id === 'crud') return n.crud.descricao
  return n.end.descricao
}

const detalhes = computed(() => {
  const e = props.t.editor
  return [
    { titulo: e.identificacao, linhas: [{ rotulo: e.referencia, valor: String(fluxo.id) }] },
    { titulo: e.detalhes, linhas: [{ rotulo: e.gatilho, valor: e.manual }] },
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
          <p class="text-sm font-semibold leading-snug text-highlighted">{{ fluxo.nome }}</p>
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
        <div class="absolute left-0 top-0 origin-top-left transition-transform duration-300 ease-out" :style="{ transform: `scale(${zoom})`, width: '1640px', height: '560px' }">
          <svg class="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
            <TransitionGroup tag="g" enter-active-class="transition-opacity duration-500" enter-from-class="opacity-0">
              <path v-for="a in arestas" :key="`${a.x1}-${a.x2}`" :d="curva(a)" fill="none" class="stroke-(--ui-border-accented)" stroke-width="2" />
            </TransitionGroup>
          </svg>

          <TransitionGroup enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-95" leave-active-class="transition duration-150" leave-to-class="opacity-0" move-class="transition-all duration-300 ease-out">
            <component
              :is="no.id === 'email' ? 'button' : 'div'"
              v-for="(no, i) in nos"
              :key="no.id"
              :type="no.id === 'email' ? 'button' : undefined"
              class="absolute flex flex-col rounded-xl border bg-default px-4 pb-3 pt-4 text-left shadow-sm transition-[box-shadow,transform,left,top] duration-300"
              :class="[
                no.id === 'email' ? 'cursor-pointer border-default ring-2 ring-primary/30 ring-offset-2 ring-offset-(--ui-bg) hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary' : 'border-default',
                no.id === 'crud' ? 'border-dashed border-primary/50' : '',
              ]"
              :style="{ left: `${no.x}px`, top: `${no.y}px`, width: `${LARGURA}px`, minHeight: '124px', animation: `entrada .36s ease-out ${i * 70}ms backwards` }"
              :aria-label="no.id === 'email' ? t.nos.editar : undefined"
              @click="no.id === 'email' && emit('abrirNo')"
            >
              <span v-if="no.id !== 'start'" class="absolute -left-2 top-[46px] size-4 rounded-full bg-primary/70" />
              <span v-if="no.id !== 'end'" class="absolute -right-2 top-[46px] size-4 rounded-full bg-primary/70" />
              <!-- PROPOSTA: o arquivo que sai do nó -->
              <span
                v-if="no.id === 'email' && comArquivo"
                class="absolute left-[calc(100%+12px)] top-[62px] flex items-center gap-1 whitespace-nowrap rounded bg-default px-1.5 py-0.5 text-[11px] font-semibold text-primary ring-1 ring-primary/30"
              ><UIcon name="i-lucide-file-down" class="size-3" />{{ t.proposta.variaveis.arquivo }}</span>

              <span class="flex items-start gap-3">
                <span class="flex size-10 shrink-0 items-center justify-center rounded-lg" :class="no.cheio ? 'bg-primary text-inverted' : 'bg-elevated text-primary'">
                  <UIcon :name="no.icone" class="size-5" />
                </span>
                <span class="min-w-0">
                  <span class="flex items-center gap-1.5 text-base font-semibold text-highlighted">
                    {{ tituloDo(no.id) }}
                    <UBadge v-if="no.id === 'email' && comArquivo" color="primary" variant="subtle" size="sm">{{ t.proposta.opcoes[formato]!.rotulo }}</UBadge>
                  </span>
                  <span class="mt-0.5 block text-sm leading-snug text-muted">
                    <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                      <span :key="descricaoDo(no.id)" class="line-clamp-3">{{ descricaoDo(no.id) }}</span>
                    </Transition>
                  </span>
                </span>
              </span>

              <span class="mt-auto flex items-center gap-2 pt-3 text-xs font-medium tracking-wide">
                <template v-if="(no.id === 'email' && modificado) || no.id === 'crud'">
                  <span class="size-2 rounded-full bg-warning" /><span class="text-muted">{{ t.nos.modificado }}</span>
                </template>
                <template v-else>
                  <span class="size-2 rounded-full bg-success" /><span class="text-muted">{{ t.nos.ok }}</span>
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

        <UTooltip :text="t.editor.adicionarNo">
          <UButton icon="i-lucide-blocks" color="primary" size="lg" class="absolute right-4 top-1/2 -translate-y-1/2 rounded-full" :aria-label="t.editor.adicionarNo" />
        </UTooltip>
      </div>
    </div>
  </div>
</template>
