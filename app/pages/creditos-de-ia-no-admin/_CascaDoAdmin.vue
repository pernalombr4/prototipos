<script setup lang="ts">
/**
 * Casca do ENSPACE Admin. Nada aqui é proposta.
 *
 * Copiada de admin-feature-flags (2026-12-02) e conferida de novo em https://control.develop.enspace.io/a/financial/wallets,
 * /a/plans/3, /a/subscriptions/2 e /a/workspaces/227 em 2026-12-09, e no código do en-admin
 * (layouts/auth.vue, pages/a.vue, composables/useNavigationGroups.ts, branch develop):
 * barra do topo com a marca, bandeira, chave de tema e a pessoa; menu lateral com busca (CTRL K)
 * e os grupos Geral, Financeiro, Infraestrutura, Product, Logs, Plans e Configurações, com os
 * rótulos como estão (mistura de inglês e português); cabeçalho da página com a seta de voltar e
 * o nome da rota ("Features", "Feature Details", "Detalhes do Workspace").
 *
 * Diferenças declaradas: os ícones de Cache (octicon) e Migrations (eos-icons) não existem na
 * coleção lucide instalada aqui e entram os mais próximos; a bandeira vira o selo "BR"; o fundo
 * de estrelas animado do menu fica de fora.
 */
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, ativo: string, titulo: string, podeVoltar: boolean }>()
const emit = defineEmits<{ navegar: [rotulo: string], voltar: [] }>()

const grupos = computed(() => {
  const g = props.t.casca.grupos
  return [
    { titulo: g.geral, itens: [['Home', 'i-lucide-house'], ['Users', 'i-lucide-users'], ['Workspaces', 'i-lucide-briefcase']] },
    { titulo: g.financeiro, itens: [['Wallets', 'i-lucide-wallet'], ['Transactions', 'i-lucide-arrow-left-right'], ['Credit Requests', 'i-lucide-credit-card']] },
    { titulo: g.infraestrutura, itens: [['Dashboard', 'i-lucide-layout-dashboard'], ['Queues', 'i-lucide-layers'], ['Cache', 'i-lucide-database'], ['Migrations', 'i-lucide-database-zap']] },
    { titulo: g.product, itens: [['Features', 'i-lucide-toggle-left'], ['Feedbacks', 'i-lucide-message-square'], ['Preferences', 'i-lucide-settings'], ['Communications', 'i-lucide-mail'], ['Notifications', 'i-lucide-bell'], ['Notification Types', 'i-lucide-tags']] },
    { titulo: g.logs, itens: [['Audit', 'i-lucide-shield-check'], ['Request', 'i-lucide-network'], ['AI Usage', 'i-lucide-bot'], ['Workflows', 'i-lucide-workflow']] },
    { titulo: g.plans, itens: [['Planos', 'i-lucide-package'], ['Produtos', 'i-lucide-boxes'], ['Assinaturas', 'i-lucide-credit-card']] },
    { titulo: g.configuracoes, itens: [['Configurações Gerais', 'i-lucide-settings']] },
  ]
})
</script>

<template>
  <div class="flex h-dvh flex-col bg-default">
    <!-- Barra do topo -->
    <header class="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-default/50 bg-default/80 px-6 shadow-sm backdrop-blur-md">
      <a href="#" class="flex items-center gap-2" @click.prevent>
        <span class="flex size-8 items-center justify-center rounded-lg bg-primary">
          <UIcon name="i-lucide-rocket" class="size-5 text-inverted" />
        </span>
        <span class="leading-none">
          <span class="text-base font-bold text-primary">ENSPACE</span>
          <sup class="ml-0.5 text-[10px] font-medium text-primary">Admin</sup>
          <span class="block text-[9px] font-medium uppercase tracking-wider text-muted">Control Panel</span>
        </span>
      </a>
      <div class="ml-auto flex items-center gap-4">
        <span class="rounded-sm bg-success px-1 text-[9px] font-bold leading-4 text-inverted" aria-label="Português (Brasil)">BR</span>
        <UIcon name="i-lucide-sun" class="size-4 text-toned" />
        <span class="flex items-center gap-2">
          <span class="flex size-7 items-center justify-center rounded-full bg-primary/10">
            <UIcon name="i-lucide-user-round" class="size-4 text-primary" />
          </span>
          <span class="hidden leading-tight sm:block">
            <span class="block text-xs font-semibold text-highlighted">{{ t.casca.usuaria }}</span>
            <span class="block text-[10px] text-muted">{{ t.casca.papel }}</span>
          </span>
          <UIcon name="i-lucide-chevron-down" class="size-4 text-muted" />
        </span>
      </div>
    </header>

    <div class="flex min-h-0 flex-1">
      <!-- Menu lateral -->
      <aside class="hidden w-60 shrink-0 flex-col border-r border-default bg-default/60 lg:flex">
        <div class="p-3">
          <div class="flex items-center gap-2 rounded-md border border-default px-2 py-1.5 text-sm text-muted">
            <UIcon name="i-lucide-search" class="size-4" />
            <span class="flex-1">{{ t.casca.pesquisar }}</span>
            <UKbd value="CTRL" size="sm" />
            <UKbd value="K" size="sm" />
          </div>
        </div>
        <nav class="flex-1 space-y-4 overflow-y-auto px-3 pb-24">
          <div v-for="g in grupos" :key="g.titulo">
            <p class="mb-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
              {{ g.titulo }}
            </p>
            <a
              v-for="[rotulo, icone] in g.itens"
              :key="rotulo"
              href="#"
              class="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors"
              :class="ativo === rotulo ? 'bg-primary/10 font-medium text-primary' : 'text-toned hover:bg-elevated hover:text-highlighted'"
              :aria-current="ativo === rotulo ? 'page' : undefined"
              @click.prevent="emit('navegar', rotulo!.trim())"
            >
              <UIcon :name="icone!" class="size-4 shrink-0" />
              <span class="flex-1 truncate">{{ rotulo }}</span>
            </a>
          </div>
        </nav>
      </aside>

      <!-- Página: cabeçalho com voltar e o nome da rota -->
      <main class="flex min-w-0 flex-1 flex-col bg-linear-to-bl from-primary/5 via-default to-secondary/10">
        <div class="flex h-16 shrink-0 items-center gap-2 border-b border-default px-4">
          <UButton
            icon="i-lucide-arrow-left"
            color="neutral"
            variant="ghost"
            :aria-label="titulo"
            :disabled="!podeVoltar"
            @click="emit('voltar')"
          />
          <h1 class="text-lg font-semibold text-highlighted">
            {{ titulo }}
          </h1>
        </div>
        <div class="min-h-0 flex-1 overflow-y-auto pb-24">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>
