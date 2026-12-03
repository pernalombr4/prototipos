<script setup lang="ts">
/**
 * PROPOSTA (experiência já aprovada pela redatora): a janela curta que abre
 * ao soltar o cartão numa coluna que exige dado, ou ao escolher "Enviar para"
 * no menu do cartão. Mostra só os campos que faltam. Cancelar, Esc, o X ou o
 * clique fora devolvem o cartão; Mover grava o status e os campos juntos.
 */
import type { Textos } from './textos'
import type { CampoMock, Demanda } from './mocks'

const props = defineProps<{
  t: Textos
  item: Demanda | null
  origem: string
  destino: string
  campos: CampoMock[]
}>()

const emit = defineEmits<{ mover: [valores: Record<string, string>], cancelar: [] }>()
const aberta = defineModel<boolean>('open', { required: true })

const valores = ref<Record<string, string>>({})
const tentou = ref(false)
const movendo = ref(false)

watch(aberta, (v) => {
  if (v) {
    valores.value = Object.fromEntries(props.campos.map(c => [c.refId, '']))
    tentou.value = false
    movendo.value = false
  }
})

const faltam = computed(() => props.campos.filter(c => !valores.value[c.refId]?.trim()))

function aoFechar(v: boolean) {
  if (!v && !movendo.value) emit('cancelar')
  aberta.value = v
}

async function mover() {
  tentou.value = true
  if (faltam.value.length) return
  movendo.value = true
  await new Promise(r => setTimeout(r, 500))
  emit('mover', { ...valores.value })
  aberta.value = false
}
</script>

<template>
  <UModal
    :open="aberta"
    :title="t.janela.titulo(destino)"
    :description="t.janela.descricao(campos.length)"
    :ui="{ content: 'sm:max-w-lg' }"
    @update:open="aoFechar"
  >
    <template #body>
      <div v-if="item" class="flex flex-col gap-4">
        <div class="flex items-center gap-2 rounded-lg border border-default bg-elevated/50 px-3 py-2">
          <UIcon name="i-lucide-file" class="size-4 shrink-0 text-muted" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-highlighted">{{ item.title }}</p>
            <p class="flex items-center gap-1 text-xs text-muted">
              {{ item.reference }} · {{ t.janela.de(origem, destino) }}
            </p>
          </div>
        </div>

        <UFormField
          v-for="(c, i) in campos"
          :key="c.refId"
          :label="c.name"
          :error="tentou && !valores[c.refId]?.trim() ? t.janela.obrigatorio : undefined"
          required
        >
          <UTextarea
            v-model="valores[c.refId]"
            :rows="3"
            autoresize
            :autofocus="i === 0"
            :placeholder="t.janela.placeholder"
            class="w-full"
          />
        </UFormField>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.janela.cancelar" color="neutral" variant="ghost" @click="aoFechar(false)" />
        <UButton :label="t.janela.mover" icon="i-lucide-move-right" :loading="movendo" @click="mover" />
      </div>
    </template>
  </UModal>
</template>
