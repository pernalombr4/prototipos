<script setup lang="ts">
/**
 * PROPOSTA (pontuação, épico 2): a aba Pontuação do painel "Regras das Tarefas Rápidas".
 *
 * Era o painel próprio "Regras de pontuação" do protótipo Pontuação de tarefas (rodada 3, 2026-12-07); na
 * unificação, virou a 2ª aba do mesmo painel da regra de retenção. O conteúdo não mudou: as regras de
 * pontuação do workspace, que valem para toda Tarefa Rápida criada depois de salvas, com ou sem fluxo, salvo
 * o nó do Spaceflow que tiver regra própria ou número.
 *
 * Rascunho local: nada muda até "Salvar regras" e a confirmação.
 */
import type { ConfiguracaoDePontuacao } from './mocksPontos'
import { camposDaTarefa, camposDoItem } from './mocksPontos'
import { textos } from './textosPontos'
import { useTarefasPorOpcao } from './estado'
import EditorDeRegras from './_EditorDeRegras.vue'

const t = useTextos(textos)
const toast = useToast()
const { regrasDePontos, administra } = useTarefasPorOpcao()

const copiar = (c: ConfiguracaoDePontuacao) => JSON.parse(JSON.stringify(c)) as ConfiguracaoDePontuacao
const rascunho = ref<ConfiguracaoDePontuacao>(copiar(regrasDePontos.value))
watch(regrasDePontos, (v) => { rascunho.value = copiar(v) })

const alterado = computed(() => JSON.stringify(rascunho.value) !== JSON.stringify(regrasDePontos.value))
const editor = ref<{ tetoInvalido: boolean } | null>(null)
const campos = [...camposDaTarefa, ...camposDoItem]

const confirmando = ref(false)
const salvando = ref(false)
function salvar() {
  salvando.value = true
  setTimeout(() => {
    salvando.value = false
    confirmando.value = false
    regrasDePontos.value = copiar(rascunho.value)
    toast.add({ title: t.value.regrasSalvas, color: 'success', icon: 'i-lucide-check' })
  }, 600)
}
</script>

<template>
  <div class="flex flex-col">
    <div class="flex flex-col gap-5 p-4 pb-6">
      <p class="text-sm text-muted">{{ t.regras.descricao }}</p>
      <UAlert v-if="!administra" icon="i-lucide-lock" color="neutral" variant="subtle" :title="t.regras.somenteLeitura" />
      <UAlert icon="i-lucide-link" color="info" variant="subtle" :description="t.regras.itemSoComItem" />
      <EditorDeRegras ref="editor" v-model="rascunho" :t="t" :campos="campos" :somente-leitura="!administra" />
    </div>

    <div v-if="administra" class="sticky bottom-0 flex items-center gap-2 border-t border-default bg-default px-4 py-3">
      <p class="mr-auto text-xs text-muted">{{ t.regras.soParaNovas }}</p>
      <UButton :label="t.cancelar" color="neutral" variant="ghost" :disabled="!alterado" @click="rascunho = copiar(regrasDePontos)" />
      <UButton
        :label="t.regras.salvar"
        icon="i-lucide-save"
        :disabled="!alterado || !!editor?.tetoInvalido"
        @click="confirmando = true"
      />
    </div>

    <UModal v-model:open="confirmando" :title="t.regras.confirmarTitulo" :description="t.regras.confirmarTexto">
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.cancelar" color="neutral" variant="ghost" @click="confirmando = false" />
          <UButton :label="t.regras.confirmar" :loading="salvando" @click="salvar" />
        </div>
      </template>
    </UModal>
  </div>
</template>
