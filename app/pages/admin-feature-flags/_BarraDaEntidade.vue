<script setup lang="ts">
/**
 * Barra lateral da entidade no en-admin (components/shared/EntitySidebar.vue e SharedTwoCols,
 * develop, 2026-12-02). Nada aqui é proposta.
 *
 * Aberta: o nome da entidade e o menu de 3 pontos, o ícone grande, nome, descrição, os badges e a
 * lista "Details" (fixa em inglês no admin). Recolhida (como na gaveta): o ícone, 1 bolinha por
 * badge e os ícones dos detalhes.
 */
import type { DropdownMenuItem } from '@nuxt/ui'

export interface Selo { color: any, label: string, icon?: string, novo?: boolean }
export interface Detalhe { label: string, value: string, icon: string, novo?: boolean }

defineProps<{
  entidade: string
  detalhesTitulo: string
  icone: string
  titulo: string
  subtitulo: string
  selos: Selo[]
  detalhes: Detalhe[]
  acoes: DropdownMenuItem[][]
  recolhida?: boolean
  rotuloNovo?: string | false
}>()
</script>

<template>
  <div v-if="recolhida" class="flex h-full flex-col items-center gap-3 py-2">
    <UAvatar :icon="icone" size="lg" class="shrink-0" />
    <div class="flex flex-col items-center gap-2">
      <UTooltip v-for="s in selos" :key="s.label" :text="s.label">
        <UChip :color="s.color" standalone inset size="md" />
      </UTooltip>
    </div>
    <USeparator class="w-full" />
    <div class="flex flex-1 flex-col items-center gap-8">
      <UTooltip v-for="d in detalhes" :key="d.label" :text="`${d.label}: ${d.value}`">
        <UIcon :name="d.icon" class="size-4 text-toned" />
      </UTooltip>
    </div>
  </div>

  <div v-else class="flex h-full flex-col space-y-4">
    <div class="relative flex items-center justify-between gap-2">
      <div v-if="acoes.flat().length" class="absolute top-0 right-0">
        <UDropdownMenu :items="acoes">
          <UButton color="neutral" size="xs" variant="ghost" icon="i-lucide-ellipsis-vertical" :aria-label="entidade" />
        </UDropdownMenu>
      </div>
      <div class="flex flex-1 flex-col items-center space-y-3 text-center">
        <h2 class="w-full text-start font-semibold text-highlighted">
          {{ entidade }}
        </h2>
        <USeparator />
        <UUser
          :name="titulo"
          :description="subtitulo"
          orientation="vertical"
          :avatar="{ icon: icone }"
          size="3xl"
          :ui="{ root: 'items-center justify-center', description: 'text-xs' }"
        />
        <div class="flex flex-wrap items-center justify-center gap-2">
          <UBadge
            v-for="s in selos"
            :key="s.label"
            :color="s.color"
            variant="subtle"
            size="sm"
            :icon="s.icon"
            :label="s.label"
            :class="s.novo && rotuloNovo ? 'ring-2 ring-primary/40 ring-offset-1 ring-offset-default' : ''"
          />
        </div>
      </div>
    </div>
    <USeparator />
    <div class="flex-1 space-y-3">
      <h3 class="text-sm font-semibold text-highlighted">
        {{ detalhesTitulo }}
      </h3>
      <div class="grid grid-cols-1 gap-2 space-y-2.5">
        <div v-for="d in detalhes" :key="d.label" class="flex items-start gap-3">
          <UIcon :name="d.icon" class="mt-0.5 size-4 shrink-0 text-toned" />
          <div class="min-w-0">
            <p class="flex items-center gap-1 text-xs text-muted">
              {{ d.label }}
              <UBadge v-if="d.novo && rotuloNovo" :label="rotuloNovo" size="sm" variant="soft" />
            </p>
            <p class="truncate text-sm text-highlighted">
              {{ d.value }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
