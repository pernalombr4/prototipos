<script setup lang="ts">
/**
 * NOVO. Confirmação das mudanças que mexem em muita gente: estado no ambiente para "Ligada para
 * todos" ou "Desligada" (RF103), troca de estado e retirada de workspace da lista (RF107, RF108).
 * UModal com título, a frase do efeito e o detalhe; o botão mostra o carregamento até gravar.
 */
const props = withDefaults(defineProps<{
  titulo: string
  texto: string
  detalhe?: string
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
    <template v-if="detalhe" #body>
      <p class="text-sm text-muted">
        {{ detalhe }}
      </p>
    </template>
    <template #footer>
      <UButton :label="props.cancelar" color="neutral" variant="outline" :disabled="gravando" @click="aberto = false" />
      <UButton :label="props.confirmar" :color="props.cor" :loading="gravando" @click="ok" />
    </template>
  </UModal>
</template>
