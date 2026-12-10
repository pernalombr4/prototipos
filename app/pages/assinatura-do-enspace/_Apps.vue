<script setup lang="ts">
/**
 * Integrações › Apps, só a seção Assinatura eletrônica. O resto da tela é a base do protótipo `modulo-de-assinaturas`.
 *
 * PROPOSTA: a Assinatura ENSPACE é o 1º card da seção, "Pronta para usar", sem credencial. Os 5 provedores externos
 * ficam como estão.
 */
import { provedores } from './mocks'
import type { Textos } from './textos'
import LogoDoProvedor from './_LogoDoProvedor.vue'

defineProps<{ t: Textos }>()
const emit = defineEmits<{ abrir: [] }>()
const toast = useToast()

function externo(nome: string) {
  toast.add({ title: 'Fora do escopo deste protótipo', description: `A página da ${nome} continua como no protótipo do módulo de assinaturas.`, icon: 'i-lucide-info', color: 'neutral' })
}
</script>

<template>
  <div class="min-h-0 flex-1 overflow-y-auto">
    <div class="mx-auto max-w-6xl space-y-6 px-6 py-6">
      <header>
        <h1 class="text-xl font-semibold text-highlighted">{{ t.apps.titulo }}</h1>
        <p class="mt-1 text-sm text-muted">{{ t.apps.subtitulo }}</p>
      </header>

      <section class="space-y-4" aria-labelledby="secao-assinatura">
        <div class="flex items-start gap-3 border-b border-default pb-3">
          <span class="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <UIcon name="i-lucide-signature" class="size-4" />
          </span>
          <div class="min-w-0 flex-1">
            <h2 id="secao-assinatura" class="flex items-center gap-2 font-semibold text-highlighted">
              {{ t.apps.secao }}
              <span class="text-sm font-normal tabular-nums text-muted">{{ provedores.length }}</span>
            </h2>
            <p class="text-sm text-muted">{{ t.apps.secaoDesc }}</p>
          </div>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <button
            v-for="(p, i) in provedores"
            :key="p.id"
            type="button"
            class="group flex h-full animate-[entrada_.3s_ease-out_both] flex-col rounded-xl border border-default bg-default text-left shadow-xs transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-accented hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            :style="{ animationDelay: `${i * 40}ms` }"
            @click="p.id === 'enspace' ? emit('abrir') : externo(p.nome)"
          >
            <span class="box-content flex h-8 items-center px-4 pt-4">
              <LogoDoProvedor :id="p.id" tamanho="lg" />
            </span>
            <span class="mt-3 truncate px-4 font-semibold text-highlighted">{{ p.id === 'enspace' ? t.provedor.titulo : p.nome }}</span>
            <span class="mt-0.5 line-clamp-2 min-h-10 px-4 text-sm text-toned">{{ p.id === 'enspace' ? t.apps.descEnspace : t.apps.descExterno }}</span>
            <span class="mt-4 flex items-center justify-between gap-3 border-t border-default px-4 py-3">
              <span class="flex min-w-0 items-center gap-1.5 text-xs font-medium text-success">
                <span class="size-2 shrink-0 rounded-full bg-success" />
                <span class="truncate">
                  <template v-if="p.id === 'enspace'">{{ t.apps.pronto }}</template>
                  <template v-else>{{ t.apps.conectado }}<span class="font-normal text-muted"> · {{ t.apps.credenciais(p.credenciais.length) }}</span></template>
                </span>
              </span>
              <UButton
                as="span"
                :label="t.apps.verDetalhes"
                trailing-icon="i-lucide-arrow-right"
                color="neutral"
                variant="outline"
                size="xs"
                class="shrink-0 transition-colors group-hover:border-accented group-hover:bg-elevated"
                :ui="{ trailingIcon: 'transition-transform group-hover:translate-x-0.5' }"
              />
            </span>
          </button>
        </div>
      </section>
    </div>
  </div>
</template>
