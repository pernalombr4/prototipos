<script setup lang="ts">
/** ANDAIME, não faz parte da proposta: avisa, na abertura, que o protótipo começa no MVP e onde ver o resto. */
import type { TipoConfiguravel } from './nos'
import { iconeDoNo, nosDeDocumento, nosDoMvp } from './nos'
import type { Textos } from './textos'

defineProps<{ t: Textos }>()
const emit = defineEmits<{ verTudo: [], continuar: [] }>()
const aberto = defineModel<boolean>('open', { required: true })
const doMvp = nosDoMvp
const doResto = (nosDeDocumento as readonly TipoConfiguravel[]).filter(n => !doMvp.includes(n))
</script>

<template>
  <UModal v-model:open="aberto" :title="t.r13.canvas.aviso.titulo" :description="t.r13.canvas.aviso.descricao" :ui="{ content: 'max-w-xl', footer: 'flex-wrap justify-end' }" @after:leave="emit('continuar')">
    <template #body>
      <div class="grid gap-3 sm:grid-cols-2" data-aviso-mvp>
        <section class="rounded-lg border border-primary/40 bg-primary/5 p-4">
          <h3 class="text-sm font-semibold text-highlighted">{{ t.r13.canvas.aviso.mvp }}</h3>
          <ul class="mt-3 space-y-2">
            <li v-for="n in doMvp" :key="n" class="flex items-center gap-2 text-sm text-default"><UIcon :name="iconeDoNo[n]" class="size-4 shrink-0 text-primary" />{{ t.r13.nos[n].titulo }}</li>
          </ul>
        </section>
        <section class="rounded-lg border border-default p-4">
          <h3 class="text-sm font-semibold text-highlighted">{{ t.r13.canvas.aviso.completa }}</h3>
          <p class="mt-1 text-xs text-muted">{{ t.r13.canvas.aviso.completaTexto }}</p>
          <ul class="mt-2 space-y-2">
            <li v-for="n in doResto" :key="n" class="flex items-center gap-2 text-sm text-default"><UIcon :name="iconeDoNo[n]" class="size-4 shrink-0 text-muted" />{{ t.r13.nos[n].titulo }}</li>
          </ul>
        </section>
      </div>
      <p class="mt-4 text-sm leading-relaxed text-default">
        {{ t.r13.canvas.aviso.antes }}
        <UBadge label="MVP" icon="i-lucide-circle-check" color="primary" size="sm" class="mx-0.5 align-middle" />
        {{ t.r13.canvas.aviso.depois }}
      </p>
    </template>
    <template #footer>
      <UButton :label="t.r13.canvas.aviso.verTudo" icon="i-lucide-layers" color="neutral" variant="outline" @click="emit('verTudo'); aberto = false" />
      <UButton :label="t.r13.canvas.aviso.continuar" icon="i-lucide-arrow-right" @click="aberto = false" />
    </template>
  </UModal>
</template>
