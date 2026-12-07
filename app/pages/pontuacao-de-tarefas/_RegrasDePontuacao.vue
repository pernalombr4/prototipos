<script setup lang="ts">
/**
 * PROPOSTA (épico 2). As regras de pontuação do workspace, abertas pelo ícone
 * da barra das Tarefas Rápidas. Valem para toda tarefa rápida criada depois de
 * salvas, com ou sem fluxo, salvo o nó do Spaceflow que tiver regra própria
 * ou número.
 *
 * Rascunho local: nada muda até "Salvar regras" e a confirmação.
 */
import type { ConfiguracaoDePontuacao } from './mocks'
import type { Textos } from './textos'
import { camposDaTarefa, camposDoItem } from './mocks'
import EditorDeRegras from './_EditorDeRegras.vue'

const props = defineProps<{
  t: Textos
  salvas: ConfiguracaoDePontuacao
  podeAdministrar: boolean
}>()
const aberto = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ salvar: [config: ConfiguracaoDePontuacao] }>()

const copiar = (c: ConfiguracaoDePontuacao) => JSON.parse(JSON.stringify(c)) as ConfiguracaoDePontuacao
const rascunho = ref<ConfiguracaoDePontuacao>(copiar(props.salvas))
watch(aberto, (v) => { if (v) rascunho.value = copiar(props.salvas) })

const alterado = computed(() => JSON.stringify(rascunho.value) !== JSON.stringify(props.salvas))
const editor = ref<{ tetoInvalido: boolean } | null>(null)
const campos = [...camposDaTarefa, ...camposDoItem]

const confirmando = ref(false)
const salvando = ref(false)
function salvar() {
  salvando.value = true
  setTimeout(() => {
    salvando.value = false
    confirmando.value = false
    emit('salvar', copiar(rascunho.value))
    aberto.value = false
  }, 600)
}
</script>

<template>
  <USlideover
    v-model:open="aberto"
    :title="t.regras.titulo"
    :description="t.regras.descricao"
    :ui="{ content: 'max-w-4xl', body: 'space-y-5' }"
  >
    <template #body>
      <UAlert
        v-if="!podeAdministrar"
        icon="i-lucide-lock"
        color="neutral"
        variant="subtle"
        :title="t.regras.somenteLeitura"
      />
      <UAlert
        icon="i-lucide-link"
        color="info"
        variant="subtle"
        :description="t.regras.itemSoComItem"
      />

      <EditorDeRegras ref="editor" v-model="rascunho" :t="t" :campos="campos" :somente-leitura="!podeAdministrar" />
    </template>

    <template #footer>
      <p v-if="podeAdministrar" class="mr-auto text-xs text-muted">{{ t.regras.soParaNovas }}</p>
      <UButton :label="podeAdministrar ? t.cancelar : t.fechar" color="neutral" variant="ghost" :class="podeAdministrar ? '' : 'ml-auto'" @click="aberto = false" />
      <UButton
        v-if="podeAdministrar"
        :label="t.regras.salvar"
        icon="i-lucide-save"
        :disabled="!alterado || !!editor?.tetoInvalido"
        @click="confirmando = true"
      />
    </template>
  </USlideover>

  <UModal v-model:open="confirmando" :title="t.regras.confirmarTitulo" :description="t.regras.confirmarTexto">
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.cancelar" color="neutral" variant="ghost" @click="confirmando = false" />
        <UButton :label="t.regras.confirmar" :loading="salvando" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
