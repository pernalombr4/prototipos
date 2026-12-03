<script setup lang="ts">
/**
 * NOVO. Confirmação das mudanças que mexem em muita gente: as regras da flag (valor no ambiente e
 * níveis que deixam de valer, RF103), troca de valor e retirada de workspace da lista (RF107, RF108).
 * UModal com título, a frase do efeito e a lista do que muda; o botão mostra o carregamento até gravar.
 */
const props = withDefaults(defineProps<{
  titulo: string
  texto: string
  detalhe?: string
  itens?: string[]
  cor?: 'primary' | 'error' | 'warning'
  confirmar: string
  cancelar: string
}>(), { cor: 'primary' })

const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ confirmado: [] }>()
const gravando = ref(false)

async function ok() {
  gravando.value = true
  await new Promise(r => setTimeout(r, 450))
  gravando.value = false
  aberto.value = false
  emit('confirmado')
}
</script>

<template>
  <UModal v-model:open="aberto" :title="titulo" :description="texto" :ui="{ footer: 'justify-end' }">
    <template v-if="detalhe || itens?.length" #body>
      <ul v-if="itens?.length" class="space-y-2">
        <li v-for="item in itens" :key="item" class="flex gap-2 text-sm text-toned">
          <UIcon name="i-lucide-arrow-right" class="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{{ item }}</span>
        </li>
      </ul>
      <p v-if="detalhe" class="text-sm text-muted" :class="itens?.length ? 'mt-3' : ''">
        {{ detalhe }}
      </p>
    </template>
    <template #footer>
      <UButton :label="props.cancelar" color="neutral" variant="outline" :disabled="gravando" @click="aberto = false" />
      <UButton :label="props.confirmar" :color="props.cor" :loading="gravando" @click="ok" />
    </template>
  </UModal>
</template>
