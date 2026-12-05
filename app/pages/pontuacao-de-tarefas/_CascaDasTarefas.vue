<script setup lang="ts">
/**
 * A casca do ENSPACE em Tarefas › Rápidas.
 *
 * ⚠️ NADA AQUI É PROPOSTA. Menu lateral, barra do topo e trilha reproduzem o
 * develop, para a proposta ser avaliada no lugar onde ela vive.
 *
 * Referência: `https://develop.enspace.io/workspaces/<ws>/tasks/quick`,
 * visitada em 05/12/2026 (workspace de exploração). O que foi copiado está no
 * BRIEFING.md, em "A casca da tela, item por item". Na implementação, isto é o
 * `EnLayout` do SDK com os slots preenchidos.
 */
import type { Textos } from './textos'

interface ItemDeMenu { chave: keyof Textos['casca']['itens'], icone: string, expansivel?: boolean, externo?: boolean }

withDefaults(defineProps<{ t: Textos, trilha: string[], ativo?: ItemDeMenu['chave'] }>(), { ativo: 'tarefas' })

const grupos: { titulo: keyof Textos['casca']['grupos'], itens: ItemDeMenu[] }[] = [
  {
    titulo: 'membro',
    itens: [
      { chave: 'inicio', icone: 'i-lucide-house' },
      { chave: 'spaceflows', icone: 'i-lucide-workflow' },
      { chave: 'categorias', icone: 'i-lucide-layout-grid', expansivel: true },
      { chave: 'tarefas', icone: 'i-lucide-file-text', expansivel: true },
      { chave: 'agenda', icone: 'i-lucide-calendar-days' },
      { chave: 'relatorios', icone: 'i-lucide-file-down' },
      { chave: 'knowledge', icone: 'i-lucide-table-2', expansivel: true },
    ],
  },
  { titulo: 'modulos', itens: [{ chave: 'assinaturas', icone: 'i-lucide-signature' }] },
  {
    titulo: 'configuracoes',
    itens: [
      { chave: 'visaoGeral', icone: 'i-lucide-circle-gauge' },
      { chave: 'sistema', icone: 'i-lucide-settings' },
      { chave: 'estrutura', icone: 'i-lucide-database', expansivel: true },
      { chave: 'gestaoDeMembros', icone: 'i-lucide-contact' },
      { chave: 'interface', icone: 'i-lucide-compass', expansivel: true },
      { chave: 'emails', icone: 'i-lucide-mail', expansivel: true },
      { chave: 'integracoes', icone: 'i-lucide-plug', expansivel: true },
      { chave: 'agentesDeIa', icone: 'i-lucide-bot' },
      { chave: 'logs', icone: 'i-lucide-activity' },
    ],
  },
  {
    titulo: 'ajuda',
    itens: [
      { chave: 'releases', icone: 'i-lucide-package' },
      { chave: 'documentacao', icone: 'i-lucide-book-marked', externo: true },
    ],
  },
]

const recolhido = ref(false)
</script>

<template>
  <div class="flex h-dvh overflow-hidden bg-default">
    <aside
      class="relative hidden shrink-0 flex-col border-r border-default bg-elevated/40 transition-[width] duration-200 lg:flex"
      :class="recolhido ? 'w-14' : 'w-48'"
      :aria-label="t.casca.menuLateral"
    >
      <button type="button" class="flex items-center gap-2 px-3 py-3 text-left transition-colors hover:bg-elevated">
        <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-inverted">PR</span>
        <span v-if="!recolhido" class="min-w-0 flex-1">
          <span class="block truncate text-sm font-semibold text-highlighted">{{ t.casca.workspace }}</span>
          <span class="block truncate text-xs text-muted">produtos</span>
        </span>
        <UIcon v-if="!recolhido" name="i-lucide-chevron-down" class="size-4 shrink-0 text-muted" />
      </button>

      <button type="button" class="mx-2 mb-1 flex items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-elevated">
        <UIcon name="i-lucide-search" class="size-4 shrink-0 text-highlighted" />
        <template v-if="!recolhido">
          <span class="flex-1 text-sm font-medium text-highlighted">{{ t.casca.buscar }}</span>
          <UKbd value="ctrl" size="sm" />
          <UKbd value="K" size="sm" />
        </template>
      </button>

      <nav class="min-h-0 flex-1 overflow-y-auto pb-4">
        <template v-for="g in grupos" :key="g.titulo">
          <p v-if="!recolhido" class="px-4 pb-1 pt-4 text-xs font-medium text-muted">{{ t.casca.grupos[g.titulo] }}</p>
          <div v-else class="mx-3 my-3 border-t border-default" />
          <button
            v-for="item in g.itens"
            :key="item.chave"
            type="button"
            class="flex w-full items-center gap-2.5 px-4 py-1.5 text-left transition-colors hover:bg-elevated"
            :aria-current="item.chave === ativo ? 'page' : undefined"
          >
            <UIcon :name="item.icone" class="size-4 shrink-0 text-toned" />
            <template v-if="!recolhido">
              <span class="flex-1 truncate text-sm text-toned">{{ t.casca.itens[item.chave] }}</span>
              <UIcon v-if="item.externo" name="i-lucide-arrow-up-right" class="size-3 shrink-0 text-dimmed" />
              <UIcon v-else-if="item.expansivel" name="i-lucide-chevron-down" class="size-4 shrink-0 text-muted" />
            </template>
          </button>
        </template>
      </nav>

      <button
        type="button"
        class="absolute -right-3 top-1/2 z-10 flex size-6 items-center justify-center rounded-full border border-default bg-default text-muted shadow-sm transition-colors hover:text-highlighted"
        :aria-label="recolhido ? t.casca.abrirMenu : t.casca.recolherMenu"
        @click="recolhido = !recolhido"
      >
        <UIcon :name="recolhido ? 'i-lucide-chevron-right' : 'i-lucide-chevron-left'" class="size-3.5" />
      </button>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <header class="flex h-11 shrink-0 items-center gap-1 border-b border-default px-2">
        <UButton icon="i-lucide-panel-left" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.recolherMenu" @click="recolhido = !recolhido" />
        <UButton icon="i-lucide-arrow-left" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.voltar" />
        <UButton icon="i-lucide-arrow-right" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.avancar" />
        <UButton icon="i-lucide-rotate-cw" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.recarregar" />
        <UButton icon="i-lucide-house" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.itens.inicio" />
        <div class="mx-2 flex min-w-0 flex-1 items-center gap-2 rounded-md bg-elevated/60 px-3 py-1.5">
          <UIcon name="i-lucide-git-branch" class="size-3.5 shrink-0 text-muted" />
          <nav class="flex min-w-0 items-center gap-1.5 text-xs" :aria-label="t.casca.trilha">
            <template v-for="(s, i) in trilha" :key="i">
              <UIcon v-if="i" name="i-lucide-chevron-right" class="size-3 shrink-0 text-dimmed" />
              <span class="truncate" :class="i === trilha.length - 1 ? 'font-medium text-highlighted' : 'text-toned'">{{ s }}</span>
            </template>
          </nav>
          <span class="ml-auto flex shrink-0 items-center gap-1">
            <UKbd value="ctrl" size="sm" />
            <UKbd value="B" size="sm" />
            <UIcon name="i-lucide-star" class="ml-1 size-3.5 text-muted" />
          </span>
        </div>
        <div class="flex shrink-0 items-center gap-1">
          <UButton icon="i-lucide-sun" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.tema" />
          <UButton icon="i-lucide-headset" :label="t.casca.suporte" color="neutral" variant="outline" size="xs" />
          <UButton icon="i-lucide-bell" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.notificacoes" />
          <UChip color="success" size="sm" inset>
            <UAvatar size="xs" text="MJ" :alt="t.casca.conta" />
          </UChip>
        </div>
      </header>
      <div class="flex min-h-0 flex-1 flex-col">
        <slot />
      </div>
    </div>
  </div>
</template>
