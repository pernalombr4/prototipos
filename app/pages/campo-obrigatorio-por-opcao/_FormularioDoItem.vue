<script setup lang="ts">
/**
 * O formulário do item, aberto pelo "Editar" do cartão.
 *
 * Maquete da tela de edição (não copiada do develop: o workspace de exploração
 * não tem a categoria Demandas). O que importa é a PROPOSTA: ao trocar o
 * Status para uma opção que exige campo, o campo aparece (mesmo que a
 * visibilidade condicional o esconda) e passa a ser obrigatório ali.
 */
import type { Textos } from './textos'
import type { Demanda } from './mocks'
import { useObrigatorioPorOpcao } from './estado'

const props = defineProps<{ t: Textos, item: Demanda | null }>()
const emit = defineEmits<{ salvar: [item: Demanda] }>()
const aberta = defineModel<boolean>('open', { required: true })

const { campos, campo, aparece, cobrado, vazio, rotuloDaOpcao } = useObrigatorioPorOpcao()

const dados = ref<Record<string, any>>({})
const tentou = ref(false)
const salvando = ref(false)

watch(() => [aberta.value, props.item] as const, ([v, item]) => {
  if (v && item) {
    dados.value = { ...item, titulo: item.title }
    tentou.value = false
  }
}, { immediate: true })

const opcoes = (ref: string) => (campo(ref)?.options ?? []).map(o => ({ label: o.label, value: o.value }))

const motivos = computed(() => campos.value.filter(c => c.refId.startsWith('motivo_')))
const motivosVisiveis = computed(() => motivos.value.filter(c => aparece(c, dados.value)))
const exigidosAgora = computed(() => motivos.value.filter(c => c.obrigatoriedade.modo === 'opcoes' && cobrado(c, dados.value)))
const faltam = computed(() => exigidosAgora.value.filter(c => vazio(dados.value[c.refId])))

async function salvar() {
  tentou.value = true
  if (faltam.value.length || !props.item) return
  salvando.value = true
  await new Promise(r => setTimeout(r, 450))
  emit('salvar', { ...props.item, ...dados.value, title: dados.value.titulo })
  salvando.value = false
  aberta.value = false
}
</script>

<template>
  <USlideover v-model:open="aberta" :title="t.item.titulo" :description="item?.reference" side="right" :ui="{ content: 'sm:max-w-xl' }">
    <template #body>
      <div class="flex flex-col gap-4">
        <UFormField label="Título" required>
          <UInput v-model="dados.titulo" class="w-full" />
        </UFormField>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <UFormField :label="t.item.status" required>
            <USelect v-model="dados.status" :items="opcoes('status')" class="w-full" />
          </UFormField>
          <UFormField label="Tipo">
            <USelect v-model="dados.tipo" :items="opcoes('tipo')" class="w-full" />
          </UFormField>
        </div>
        <UFormField label="Prioridade">
          <URadioGroup v-model="dados.prioridade" :items="opcoes('prioridade')" orientation="horizontal" />
        </UFormField>
        <UFormField label="Descrição">
          <UTextarea v-model="dados.description" :rows="2" autoresize class="w-full" />
        </UFormField>

        <TransitionGroup
          tag="div"
          class="flex flex-col gap-4"
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 -translate-y-1"
          leave-active-class="transition duration-100 ease-in"
          leave-to-class="opacity-0"
        >
          <div v-for="c in motivosVisiveis" :key="c.refId" class="flex flex-col gap-2">
            <UAlert
              v-if="exigidosAgora.includes(c)"
              color="info"
              variant="subtle"
              icon="i-lucide-clipboard-pen"
              :title="t.item.passaAExigir(c.name, rotuloDaOpcao('status', dados.status) ?? dados.status)"
            />
            <UFormField
              :label="c.name"
              :required="exigidosAgora.includes(c)"
              :error="tentou && exigidosAgora.includes(c) && vazio(dados[c.refId]) ? t.item.obrigatorio : undefined"
            >
              <UTextarea v-model="dados[c.refId]" :rows="3" autoresize class="w-full" />
            </UFormField>
          </div>
        </TransitionGroup>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.item.cancelar" color="neutral" variant="ghost" @click="aberta = false" />
        <UButton :label="t.item.salvar" color="success" :loading="salvando" @click="salvar" />
      </div>
    </template>
  </USlideover>
</template>
