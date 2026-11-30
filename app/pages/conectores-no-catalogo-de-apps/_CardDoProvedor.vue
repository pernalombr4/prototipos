<script setup lang="ts">
/**
 * Cartão do provedor de assinatura. NADA AQUI É PROPOSTA.
 * Cópia do `SettingsSignatureProviderCard.vue` (en-space@develop 23ba274c0),
 * com o estado "Sem credencial" que o workspace de exploração mostra em 30/11/2026.
 * O logo no produto vem do `EntitySignaturesSharedProvider` (h-12 w-32).
 */
import type { ProvedorDeAssinatura } from './mocks'
import type { Textos } from './textos'

defineProps<{ t: Textos, provedor: ProvedorDeAssinatura, escuro: boolean }>()
defineEmits<{ gerenciar: [] }>()
</script>

<template>
  <UCard :ui="{ root: 'flex flex-col', body: 'flex-1 space-y-3', footer: 'flex justify-end' }">
    <div class="flex items-start justify-between gap-2">
      <div class="flex min-w-0 items-center gap-2">
        <img :src="escuro ? provedor.logo.escuro : provedor.logo.claro" :alt="provedor.name" class="h-12 w-32 shrink-0 object-contain object-left">
      </div>
      <UBadge :label="t.status.semCredencial" icon="i-lucide-key-round" color="neutral" variant="subtle" class="shrink-0" />
    </div>

    <div class="space-y-1">
      <div class="font-semibold">
        {{ provedor.name }}
      </div>
      <p class="line-clamp-2 text-sm text-muted">
        {{ provedor.description }}
      </p>
      <p class="flex items-center gap-1 text-xs text-dimmed">
        <UIcon name="i-lucide-key-round" class="size-3.5" />
        {{ t.nenhumaCredencial }} · {{ t.tipoDeCredencial[provedor.credential_type] }}
      </p>
    </div>

    <div class="flex flex-wrap gap-1.5">
      <UBadge
        v-for="c in provedor.capacidades"
        :key="c.chave"
        :label="t.capacidades[c.chave]"
        :icon="c.icone"
        :color="c.aviso ? 'warning' : 'neutral'"
        variant="subtle"
        size="sm"
      />
    </div>

    <template #footer>
      <UButton
        :label="t.acoes.gerenciar"
        icon="i-lucide-settings-2"
        trailing-icon="i-lucide-arrow-right"
        color="neutral"
        variant="outline"
        @click="$emit('gerenciar')"
      />
    </template>
  </UCard>
</template>
