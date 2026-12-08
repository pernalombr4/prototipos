<script setup lang="ts">
/**
 * O quadro das Tarefas Rápidas, por status.
 *
 * CÓPIA do develop (2026-12-07, print develop-01): 4 raias (Pendente, Em andamento, Bloqueada, Concluída) com
 * contador, ícone e ponto de cor; o cartão com título, menu ⋮, descrição, prioridade e datas. O avatar do
 * responsável aparece quando a tarefa tem um (o quadro do produto lê `assigned_to` como campo de pessoa).
 *
 * PROPOSTA: nada no quadro. Só o realce de 2 s no cartão que acabou de receber responsável pela distribuição.
 */
import type { Idioma } from '~/composables/useIdioma'
import type { Tarefa } from './mocks'
import type { Textos } from './textos'
import { atrasada, corDaPrioridade, formatarData, pessoa } from './apoio'

const props = defineProps<{ t: Textos, idioma: Idioma, tarefas: Tarefa[], realce: Set<number> }>()

type Situacao = Tarefa['status']
const raias: { valor: Situacao, icone: string, ponto: string, fundo: string }[] = [
  { valor: 'pending', icone: 'i-lucide-circle-ellipsis', ponto: 'bg-info', fundo: 'from-info/5' },
  { valor: 'working', icone: 'i-lucide-circle-dashed', ponto: 'bg-warning', fundo: 'from-warning/10' },
  { valor: 'blocked', icone: 'i-lucide-circle-pause', ponto: 'bg-error', fundo: 'from-error/10' },
  { valor: 'completed', icone: 'i-lucide-circle-check', ponto: 'bg-success', fundo: 'from-success/10' },
]
const porRaia = computed(() => Object.fromEntries(raias.map(r => [r.valor, props.tarefas.filter(x => x.status === r.valor)])) as Record<Situacao, Tarefa[]>)

const menu = computed(() => [[
  { label: props.t.tarefas.menu.editar, icon: 'i-lucide-pencil' },
  { label: props.t.tarefas.menu.duplicar, icon: 'i-lucide-copy' },
  { label: props.t.tarefas.menu.moverPara, icon: 'i-lucide-arrow-right' },
  { label: props.t.tarefas.menu.arquivar, icon: 'i-lucide-archive' },
  { label: props.t.tarefas.menu.lixeira, icon: 'i-lucide-trash-2' },
  { label: props.t.tarefas.menu.linkExterno, icon: 'i-lucide-link', disabled: true },
]])
</script>

<template>
  <div class="flex min-h-[28rem] flex-1 gap-4 overflow-x-auto pb-1">
    <section
      v-for="raia in raias"
      :key="raia.valor"
      class="flex max-h-[34rem] w-72 shrink-0 flex-col rounded-xl border border-default bg-gradient-to-br to-transparent shadow-xs"
      :class="raia.fundo"
      :aria-label="t.tarefas.situacoes[raia.valor]"
    >
      <header class="flex items-center gap-2 px-3 py-2.5">
        <UIcon :name="raia.icone" class="size-4 text-toned" aria-hidden="true" />
        <span class="text-sm text-highlighted"><span class="tabular-nums">{{ porRaia[raia.valor].length }}</span> {{ t.tarefas.situacoes[raia.valor] }}</span>
        <span class="ml-auto size-2 rounded-full ring-2 ring-default/60" :class="raia.ponto" aria-hidden="true" />
      </header>

      <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
        <p v-if="!porRaia[raia.valor].length" class="my-auto py-10 text-center text-sm text-dimmed">{{ t.tarefas.nenhum }}</p>
        <article
          v-for="(x, i) in porRaia[raia.valor]"
          :key="x.id"
          class="group relative rounded-lg border bg-default p-3 shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-accented hover:shadow-md [animation:entrada_.3s_ease-out_both]"
          :class="realce.has(x.id) ? 'border-primary ring-2 ring-primary/30' : 'border-default'"
          :style="{ animationDelay: `${Math.min(i, 12) * 30}ms` }"
        >
          <div class="flex items-start gap-1">
            <h4 class="min-w-0 flex-1 truncate text-sm font-semibold text-highlighted" :title="x.name">{{ x.name }}</h4>
            <UDropdownMenu :items="menu" :content="{ align: 'end' }">
              <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" class="-mr-1 -mt-1" :aria-label="t.tarefas.acoesDa(x.name)" />
            </UDropdownMenu>
          </div>
          <p class="mt-1 line-clamp-2 text-xs text-muted">{{ x.description || t.tarefas.semDescricao }}</p>

          <div class="mt-2 flex flex-wrap items-center gap-1.5">
            <UBadge :label="t.tarefas.prioridades[x.priority]" :color="corDaPrioridade[x.priority]" variant="soft" size="sm" icon="i-lucide-gauge" />
            <Transition
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 scale-75"
              leave-active-class="transition duration-150 ease-in"
              leave-to-class="opacity-0 scale-75"
              mode="out-in"
            >
              <span v-if="pessoa(x.assigned_to)" :key="x.assigned_to ?? 0" class="ml-auto flex items-center gap-1 text-[11px] text-toned">
                <UAvatar :text="pessoa(x.assigned_to)!.iniciais" :alt="pessoa(x.assigned_to)!.nome" size="2xs" />
                <span class="max-w-28 truncate">{{ pessoa(x.assigned_to)!.nome.split(' ')[0] }}</span>
              </span>
            </Transition>
          </div>

          <div class="mt-2 flex flex-wrap items-center gap-1.5 border-t border-default pt-2 text-[11px]">
            <span class="flex items-center gap-1 rounded border border-default px-1.5 py-0.5 text-toned">
              <UIcon name="i-lucide-calendar" class="size-3" aria-hidden="true" />
              <span class="sr-only">{{ t.tarefas.campos.criadoEm }}</span>{{ formatarData(x.created_at, idioma, true) }}
            </span>
            <span v-if="x.due_date && atrasada(x)" class="flex items-center gap-1 rounded border border-error/40 px-1.5 py-0.5 text-error">
              <UIcon name="i-lucide-clock" class="size-3" aria-hidden="true" />
              <span class="sr-only">{{ t.tarefas.campos.vencimento }}</span>{{ formatarData(x.due_date, idioma) }}
            </span>
            <UBadge v-if="atrasada(x)" :label="t.tarefas.atrasada" color="error" variant="soft" size="xs" />
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
