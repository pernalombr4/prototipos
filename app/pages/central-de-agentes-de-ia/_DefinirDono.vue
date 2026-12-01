<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): definir o dono de 1 agente (vindo da fila ou do menu)
 * ou de vários (ação em lote da tabela). Só membros que continuam no
 * workspace aparecem. O novo dono entra também como editor.
 */
import type { Textos } from './textos'
import { pessoas, type Agente } from './mocks'

const props = defineProps<{ t: Textos }>()
const alvo = defineModel<Agente[]>('agentes', { default: () => [] })
const emit = defineEmits<{ salvo: [] }>()
const toast = useToast()
const tr = computed(() => props.t.central.transferir)

const novo = ref<number | undefined>()
watch(alvo, (v) => { if (v.length) novo.value = v.length === 1 && !pessoas.find(p => p.id === v[0]!.dono)?.saiu ? v[0]!.dono : undefined })

const opcoes = computed(() => pessoas.filter(p => !p.saiu).map(p => ({ value: p.id, label: p.nome, description: p.cargo, avatar: { text: p.iniciais } })))

function salvar() {
  const id = novo.value
  if (!id) return
  alvo.value.forEach((a) => {
    a.dono = id
    if (!a.editores.includes(id)) a.editores.push(id)
  })
  toast.add({ title: tr.value.feito(pessoas.find(p => p.id === id)!.nome), icon: 'i-lucide-user-check', color: 'success' })
  alvo.value = []
  emit('salvo')
}
</script>

<template>
  <UModal
    :open="alvo.length > 0"
    :title="tr.titulo(alvo.length)"
    :description="tr.texto"
    @update:open="v => { if (!v) alvo = [] }"
  >
    <template #body>
      <div class="space-y-3">
        <ul v-if="alvo.length > 1" class="flex flex-wrap gap-1.5">
          <li v-for="a in alvo" :key="a.slug"><UBadge :label="a.name" color="neutral" variant="soft" /></li>
        </ul>
        <UFormField :label="tr.rotulo" required>
          <USelectMenu v-model="novo" :items="opcoes" value-key="value" class="w-full" :placeholder="tr.rotulo" />
        </UFormField>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.central.cancelar" color="neutral" variant="subtle" @click="alvo = []" />
        <UButton :label="tr.salvar" icon="i-lucide-user-check" :disabled="!novo" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
