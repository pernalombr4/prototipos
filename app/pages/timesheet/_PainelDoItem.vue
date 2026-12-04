<script setup lang="ts">
/**
 * O painel de informações do item, à esquerda das pastas.
 *
 * ⚠️ NADA AQUI É PROPOSTA, salvo o grupo "Timesheet". Copiado de
 * pasta-de-apontamentos (`_PainelDoItem.vue`), que copiou o develop em
 * 11/11/2026: ícone, referência, categoria, os 3 grupos (Identificação,
 * Origem, Histórico) e o botão de recolher. Recolhido, vira a coluna de ícones
 * (documento, #, atividade, calendário).
 *
 * PROPOSTA (rodada 12, RF923): o campo de sistema "Tempo registrado", com o
 * "?" de ajuda, num grupo próprio depois de Histórico. Recolhido, ganha o
 * ícone do relógio.
 */
import type { ItemDoWorkspace } from './mocks'
import type { Textos } from './textos'
import { categoriaPorId } from './itens'
import { duracao } from './tempo'

const props = defineProps<{ t: Textos, item: ItemDoWorkspace, minutos: number }>()

const recolhido = defineModel<boolean>('recolhido', { default: false })

const categoria = computed(() => categoriaPorId(props.item.categoria))
const dataLonga = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }))
const grupos = computed(() => [
  { titulo: props.t.item.painel.identificacao, linhas: [{ icone: 'i-lucide-hash', rotulo: props.t.item.painel.id, valor: String(props.item.id) }] },
  { titulo: props.t.item.painel.origem, linhas: [
    { icone: 'i-lucide-activity', rotulo: props.t.item.painel.status, valor: props.t.item.painel.ativo },
    { icone: 'i-lucide-mail', rotulo: props.t.item.painel.emailSolicitante, valor: 'contratos@operacoesalfa.com.br' },
  ] },
  { titulo: props.t.item.painel.historico, linhas: [
    { icone: 'i-lucide-calendar', rotulo: props.t.item.painel.criadoEm, valor: dataLonga.value.format(props.item.criadoEm) },
    { icone: 'i-lucide-calendar-clock', rotulo: props.t.item.painel.atualizadoEm, valor: dataLonga.value.format(new Date(2026, 11, 2, 17, 40)) },
  ] },
])
</script>

<template>
  <aside
    class="relative hidden shrink-0 flex-col border-r border-default bg-default transition-[width] duration-200 ease-out md:flex"
    :class="recolhido ? 'w-12' : 'w-58'"
  >
    <div v-if="recolhido" class="flex flex-col items-center gap-3 py-2.5">
      <span class="flex size-8 items-center justify-center rounded-full ring-2 ring-primary/40">
        <UIcon name="i-lucide-file" class="size-4 text-highlighted" />
      </span>
      <UIcon name="i-lucide-hash" class="mt-2 size-4 text-toned" />
      <UIcon name="i-lucide-activity" class="size-4 text-toned" />
      <UIcon name="i-lucide-calendar-plus" class="size-4 text-toned" />
      <!-- PROPOSTA -->
      <UTooltip :text="`${t.item.tempo.rotulo}: ${minutos ? duracao(minutos) : '0h'}`">
        <UIcon name="i-lucide-timer" class="size-4 text-toned" :aria-label="`${t.item.tempo.rotulo}: ${minutos ? duracao(minutos) : '0h'}`" />
      </UTooltip>
    </div>

    <div v-else class="flex min-w-0 flex-col gap-3 overflow-y-auto p-3">
      <div class="flex items-start gap-2.5">
        <span class="flex size-10 shrink-0 items-center justify-center rounded-full ring-2 ring-default">
          <UIcon name="i-lucide-file" class="size-5 text-highlighted" />
        </span>
        <div class="min-w-0 flex-1">
          <p class="break-all text-sm font-semibold leading-snug text-highlighted">{{ item.reference }}</p>
          <p class="font-mono text-xs text-toned">{{ categoria?.slug }}</p>
        </div>
        <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.item.painel.maisAcoes" />
      </div>
      <UBadge :label="categoria?.slug" icon="i-lucide-briefcase" color="neutral" variant="outline" size="sm" class="self-start" />

      <section v-for="g in grupos" :key="g.titulo" class="flex flex-col gap-1.5">
        <p class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-toned">
          <span class="size-1 rounded-full bg-primary" />{{ g.titulo }}
        </p>
        <div class="flex flex-col rounded-lg border border-default">
          <div v-for="l in g.linhas" :key="l.rotulo" class="flex gap-2.5 px-3 py-2">
            <UIcon :name="l.icone" class="mt-0.5 size-4 shrink-0 text-muted" />
            <div class="min-w-0">
              <p class="text-[10px] font-semibold uppercase text-muted">{{ l.rotulo }}</p>
              <p class="break-all text-sm font-semibold text-highlighted">{{ l.valor }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- PROPOSTA (RF923): o campo de sistema "Tempo registrado" -->
      <section class="flex animate-[entrada_.3s_ease-out] flex-col gap-1.5">
        <p class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-toned">
          <span class="size-1 rounded-full bg-primary" />{{ t.item.tempo.grupo }}
        </p>
        <div class="flex gap-2.5 rounded-lg border border-default px-3 py-2">
          <UIcon name="i-lucide-timer" class="mt-0.5 size-4 shrink-0 text-muted" />
          <div class="min-w-0">
            <p class="flex items-center gap-1 text-[10px] font-semibold uppercase text-muted">
              {{ t.item.tempo.rotulo }}
              <UTooltip :text="t.item.tempo.ajuda" :ui="{ content: 'h-auto max-w-60 py-1.5', text: 'whitespace-normal normal-case' }">
                <UButton icon="i-lucide-circle-help" color="neutral" variant="link" size="xs" class="-my-1 p-0 text-muted" :aria-label="t.item.tempo.ajuda" />
              </UTooltip>
            </p>
            <p class="text-sm font-semibold tabular-nums text-highlighted">{{ minutos ? duracao(minutos) : '0h' }}</p>
          </div>
        </div>
      </section>
    </div>

    <UButton
      :icon="recolhido ? 'i-lucide-chevrons-right' : 'i-lucide-chevrons-left'"
      color="neutral"
      variant="outline"
      size="xs"
      class="absolute -right-3 bottom-16 z-10 rounded-full bg-default"
      :aria-label="recolhido ? t.item.painel.expandir : t.item.painel.recolher"
      @click="recolhido = !recolhido"
    />
  </aside>
</template>
