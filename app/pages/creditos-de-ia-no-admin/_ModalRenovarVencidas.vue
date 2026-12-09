<script setup lang="ts">
/**
 * NOVO. Confirmação de "Renovar vencidas agora": 1 linha por assinatura vencida sem Stripe, com o plano
 * (e a troca agendada, quando há) e o vencimento de antes e o de depois. A renovação do back avança o
 * período até passar de hoje, aplica o plano pendente e volta as cotas ao incluído.
 */
import type { Textos } from './textos'
import { useCreditos } from './estado'
import { data } from './apoio'

const props = defineProps<{ t: Textos }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ confirmado: [] }>()
const { vencidasSemStripe, proximoPeriodo, workspace, plano } = useCreditos()

const ta = computed(() => props.t.assinatura)
const d = (iso: string) => data(iso, props.t.locale)

const linhas = computed(() => vencidasSemStripe().map(a => ({
  id: a.id,
  nome: workspace(a.workspace)?.name ?? '',
  plano: plano(a.plano)!.name,
  pendente: a.planoPendente ? plano(a.planoPendente)!.name : null,
  venceu: d(a.current_period_end),
  novo: d(proximoPeriodo(a).fim),
})))

const gravando = ref(false)
async function renovar() {
  gravando.value = true
  await new Promise(r => setTimeout(r, 450))
  gravando.value = false
  aberto.value = false
  emit('confirmado')
}

const grade = 'grid grid-cols-[minmax(0,1fr)_10rem_12rem] items-center gap-4 px-3'
</script>

<template>
  <UModal
    v-model:open="aberto"
    :title="ta.renovarTitulo"
    :description="linhas.length ? ta.renovarTexto(linhas.length) : undefined"
    :ui="{ content: 'sm:max-w-2xl', footer: 'justify-between gap-4' }"
  >
    <template #body>
      <div v-if="!linhas.length" class="flex flex-col items-center gap-2 py-6 text-center">
        <UIcon name="i-lucide-circle-check" class="size-8 text-success" />
        <p class="text-sm font-medium text-highlighted">
          {{ ta.renovarNenhumaTitulo }}
        </p>
        <p class="text-sm text-muted">
          {{ ta.renovarNenhuma }}
        </p>
      </div>

      <template v-else>
        <div :class="grade" class="pb-2 text-xs font-medium text-muted">
          <span>{{ ta.renovarCol.workspace }}</span>
          <span>{{ ta.renovarCol.plano }}</span>
          <span>{{ ta.renovarCol.vencimento }}</span>
        </div>
        <ul class="divide-y divide-default rounded-lg border border-default">
          <li v-for="l in linhas" :key="l.id" :class="grade" class="py-2.5">
            <div class="flex min-w-0 items-center gap-2.5">
              <span class="flex size-8 shrink-0 items-center justify-center rounded-md bg-elevated">
                <UIcon name="i-lucide-briefcase" class="size-4 text-muted" />
              </span>
              <div class="min-w-0">
                <p class="truncate text-sm font-medium text-highlighted">
                  {{ l.nome }}
                </p>
                <p class="text-xs text-muted">
                  #{{ l.id }}
                </p>
              </div>
            </div>
            <div class="flex items-center gap-1.5">
              <UBadge :label="l.plano" :color="l.pendente ? 'neutral' : 'primary'" variant="subtle" size="sm" />
              <template v-if="l.pendente">
                <UIcon name="i-lucide-arrow-right" class="size-3.5 shrink-0 text-muted" />
                <UBadge :label="l.pendente" variant="subtle" size="sm" />
              </template>
            </div>
            <div class="flex items-center gap-1.5 text-sm tabular-nums">
              <span class="text-muted line-through">{{ l.venceu }}</span>
              <UIcon name="i-lucide-arrow-right" class="size-3.5 shrink-0 text-muted" />
              <span class="font-medium text-highlighted">{{ l.novo }}</span>
            </div>
          </li>
        </ul>
        <p class="mt-3 flex items-center gap-1.5 text-xs text-muted">
          <UIcon name="i-lucide-rotate-ccw" class="size-3.5 shrink-0" />
          {{ ta.renovarCotas }}
        </p>
      </template>
    </template>

    <template #footer>
      <p class="flex items-center gap-1.5 text-xs text-muted">
        <UIcon name="i-lucide-clock" class="size-3.5 shrink-0" />
        {{ ta.renovarDetalhe }}
      </p>
      <div class="flex shrink-0 gap-2">
        <UButton :label="linhas.length ? t.tabela.cancelar : ta.fechar" color="neutral" variant="outline" :disabled="gravando" @click="aberto = false" />
        <UButton v-if="linhas.length" :label="ta.renovarConfirmar(linhas.length)" icon="i-lucide-refresh-cw" :loading="gravando" @click="renovar" />
      </div>
    </template>
  </UModal>
</template>
