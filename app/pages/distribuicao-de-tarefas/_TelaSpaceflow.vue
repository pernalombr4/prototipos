<script setup lang="ts">
/**
 * O editor do Spaceflow com o fluxo Start → Analisar embargos → End.
 *
 * CÓPIA do develop (2026-12-07, fluxo de aprovação do workspace de exploração): as abas Editor, Execuções,
 * Versões, Comentários e Logs; a paginação "1/5" e o Salvar; a coluna de ícones à esquerda; o canvas em grade
 * com os nós, as portas de entrada e saída, o zoom e o minimapa. O duplo clique no nó abre o modal dele.
 *
 * PROPOSTA: só o selo "Distribui entre <grupo>" no nó, quando o nó distribui entre um grupo.
 */
import type { Textos } from './textos'
import { useDistribuicao } from './estado'
import ModalDoNo from './_ModalDoNo.vue'

const props = defineProps<{ t: Textos }>()
const { noAberto, atribuicao, grupos } = useDistribuicao()
const toast = useToast()

const grupoDoNo = computed(() => atribuicao.value.modo === 'grupo' ? grupos.value.find(g => g.id === atribuicao.value.grupo) : undefined)
const abas = computed(() => [
  { chave: 'editor', icone: 'i-lucide-git-branch', rotulo: props.t.spaceflow.abas.editor },
  { chave: 'execucoes', icone: 'i-lucide-play', rotulo: props.t.spaceflow.abas.execucoes },
  { chave: 'versoes', icone: 'i-lucide-history', rotulo: props.t.spaceflow.abas.versoes },
  { chave: 'comentarios', icone: 'i-lucide-message-circle', rotulo: props.t.spaceflow.abas.comentarios },
  { chave: 'logs', icone: 'i-lucide-scroll-text', rotulo: props.t.spaceflow.abas.logs },
])
const foraDoPrototipo = () => toast.add({ title: props.t.casca.foraDoPrototipo, icon: 'i-lucide-info', color: 'neutral' })
</script>

<template>
  <div class="flex h-[calc(100vh-7.5rem)] min-h-[34rem]">
    <!-- Coluna de ícones (cópia) -->
    <div class="flex w-12 shrink-0 flex-col items-center gap-3 border-r border-default py-3">
      <span class="flex size-8 items-center justify-center rounded-full ring ring-primary/40"><UIcon name="i-lucide-file" class="size-4 text-primary" /></span>
      <UButton v-for="i in ['i-lucide-tag', 'i-lucide-zap', 'i-lucide-calendar-plus']" :key="i" :icon="i" color="neutral" variant="ghost" size="sm" :aria-label="i" @click="foraDoPrototipo" />
    </div>

    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Abas do editor (cópia) -->
      <div class="flex items-center gap-1 border-b border-default px-3 py-1.5">
        <UButton
          v-for="a in abas"
          :key="a.chave"
          :label="a.rotulo"
          :icon="a.icone"
          size="sm"
          color="neutral"
          :variant="a.chave === 'editor' ? 'soft' : 'ghost'"
          :class="a.chave === 'editor' ? 'text-primary' : ''"
          @click="a.chave === 'editor' ? undefined : foraDoPrototipo()"
        />
        <div class="ml-auto flex items-center gap-1 text-sm text-muted">
          <UButton icon="i-lucide-chevron-left" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.voltar" />
          <span class="tabular-nums">{{ t.spaceflow.pagina }}</span>
          <UButton icon="i-lucide-chevron-right" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.avancar" />
        </div>
      </div>

      <!-- Canvas (cópia) -->
      <div class="relative flex-1 overflow-hidden bg-[linear-gradient(var(--ui-border)_1px,transparent_1px),linear-gradient(90deg,var(--ui-border)_1px,transparent_1px)] [background-size:32px_32px]">
        <UTooltip :text="t.spaceflow.salvar">
          <UButton icon="i-lucide-save" color="neutral" variant="ghost" class="absolute right-3 top-3 z-10" :aria-label="t.spaceflow.salvar" @click="foraDoPrototipo" />
        </UTooltip>

        <svg class="pointer-events-none absolute inset-0 size-full text-dimmed" aria-hidden="true">
          <path d="M 470 150 H 510 V 260 H 220 V 340 H 260" fill="none" stroke="currentColor" stroke-width="2" />
          <path d="M 690 360 H 730 V 250 H 780 V 150 H 800" fill="none" stroke="currentColor" stroke-width="2" />
        </svg>

        <!-- Start -->
        <div class="absolute left-[60px] top-[90px] w-[410px] rounded-2xl border border-default bg-default p-5 shadow-sm">
          <div class="flex gap-4">
            <span class="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10"><UIcon name="i-lucide-arrow-right-to-line" class="size-7 text-primary" /></span>
            <div>
              <p class="text-xl font-semibold text-highlighted">{{ t.spaceflow.start }}</p>
              <p class="mt-1 text-muted">{{ t.spaceflow.startDescricao }}</p>
            </div>
          </div>
          <p class="mt-3 flex items-center gap-2 text-sm text-toned"><span class="size-2 rounded-full bg-success" />{{ t.spaceflow.ok }}</p>
          <span class="absolute -right-3 top-[48px] size-6 rounded-full bg-primary/70" />
        </div>

        <!-- Nó de tarefa -->
        <button
          type="button"
          class="absolute left-[250px] top-[290px] w-[440px] rounded-2xl border-2 bg-default p-5 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          :class="noAberto ? 'border-primary' : 'border-default'"
          :title="t.spaceflow.abrirNo"
          @dblclick="noAberto = true"
          @keydown.enter="noAberto = true"
        >
          <span class="absolute -left-3 top-[48px] size-6 rounded-full bg-primary/70" />
          <div class="flex gap-4">
            <span class="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10"><UIcon name="i-lucide-clipboard-check" class="size-7 text-primary" /></span>
            <div class="min-w-0">
              <p class="text-xl font-semibold text-highlighted">{{ t.spaceflow.tarefa }}</p>
              <p class="mt-1 text-muted">{{ t.spaceflow.tarefaDescricao }}</p>
            </div>
          </div>
          <div class="mt-3 flex flex-wrap items-center gap-2">
            <span class="flex items-center gap-2 text-sm text-toned"><span class="size-2 rounded-full bg-success" />{{ t.spaceflow.ok }}</span>
            <!-- PROPOSTA: o nó diz que distribui -->
            <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 scale-90" leave-active-class="transition duration-100" leave-to-class="opacity-0">
              <UBadge v-if="grupoDoNo" :label="t.spaceflow.distribuiEntre(grupoDoNo.name)" icon="i-lucide-shuffle" color="primary" variant="subtle" size="sm" />
            </Transition>
          </div>
          <span class="absolute -right-3 top-[48px] size-6 rounded-full bg-success/60 shadow-[0_0_12px] shadow-success/50" />
          <span class="absolute -right-3 top-[118px] size-6 rounded-full bg-error/60 shadow-[0_0_12px] shadow-error/50" />
        </button>

        <!-- End -->
        <div class="absolute left-[800px] top-[90px] w-[410px] rounded-2xl border border-default bg-default p-5 shadow-sm">
          <span class="absolute -left-3 top-[48px] size-6 rounded-full bg-primary/70" />
          <div class="flex gap-4">
            <span class="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10"><UIcon name="i-lucide-circle-dot" class="size-7 text-primary" /></span>
            <div class="min-w-0">
              <p class="text-xl font-semibold text-highlighted">{{ t.spaceflow.end }}</p>
              <p class="mt-1 line-clamp-2 text-muted">{{ t.spaceflow.endDescricao }}</p>
            </div>
          </div>
          <p class="mt-3 flex items-center gap-2 text-sm text-toned"><span class="size-2 rounded-full bg-success" />{{ t.spaceflow.ok }}</p>
        </div>

        <!-- Zoom e minimapa (cópia) -->
        <div class="absolute bottom-4 left-4 flex flex-col rounded-md border border-default bg-default shadow-xs">
          <UButton v-for="i in ['i-lucide-plus', 'i-lucide-minus', 'i-lucide-scan', 'i-lucide-network', 'i-lucide-share-2']" :key="i" :icon="i" color="neutral" variant="ghost" size="xs" :aria-label="i" />
        </div>
        <div class="absolute bottom-4 right-4 h-28 w-52 rounded-lg border border-default bg-elevated/80 p-2" aria-hidden="true">
          <div class="relative size-full rounded bg-default">
            <span class="absolute left-2 top-3 h-5 w-14 rounded-sm bg-accented" />
            <span class="absolute right-2 top-3 h-5 w-14 rounded-sm bg-accented" />
            <span class="absolute left-14 top-12 h-6 w-16 rounded-sm bg-accented" />
          </div>
        </div>
      </div>
    </div>

    <ModalDoNo v-model:open="noAberto" :t="t" />
  </div>
</template>
