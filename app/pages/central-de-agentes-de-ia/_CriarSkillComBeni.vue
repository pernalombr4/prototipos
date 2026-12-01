<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): criar a skill descrevendo o processo ao BENI, ou
 * colando um passo a passo ou uma conversa que deu certo. O BENI devolve o
 * rascunho no formulário da skill, para revisar antes de salvar (plano da
 * rodada 5: "criar conversando com o BENI ou a partir de uma conversa que deu
 * certo"; o Claude e o Notion criam skill e agente assim).
 *
 * MAQUETE: não chama IA. O nome sai da 1ª frase e cada frase seguinte vira um
 * passo numerado.
 */
import type { Textos } from './textos'
import { EU } from './mocks'
import type { Skill } from './plugins'
import { espera } from './estado'

const props = defineProps<{ t: Textos }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ rascunho: [k: Skill] }>()
const b = computed(() => props.t.plugins.skills.comBeni)

const texto = ref('')
const escrevendo = ref(false)
watch(aberto, (v) => { if (v) texto.value = '' })

function usarExemplo() {
  texto.value = b.value.exemplo
}

async function escrever() {
  escrevendo.value = true
  await espera(1400)
  const frases = texto.value.split(/\n+|(?<=[.!?])\s+/).map(x => x.replace(/^\s*[-*\d.)]+\s*/, '').trim()).filter(Boolean)
  const titulo = (frases[0] ?? '').replace(/[.!?]$/, '')
  const nome = titulo.length > 60 ? `${titulo.slice(0, 57).trimEnd()}...` : titulo
  const passos = (frases.length > 1 ? frases.slice(1) : frases).map((x, i) => `${i + 1}. ${x}`).join('\n')
  emit('rascunho', {
    id: `sk-${Date.now()}`,
    nome,
    quandoUsar: b.value.quandoUsar(nome.charAt(0).toLowerCase() + nome.slice(1)),
    instrucoes: `${passos}\n\n${b.value.cuidados}`,
    tipo: 'instrucoes',
    icone: 'i-lucide-sparkles',
    origem: 'workspace',
    plugin: null,
    status: 'active',
    dono: EU,
    atualizadoEm: '2026-12-01',
    usos30d: 0,
    arquivos: [],
  })
  escrevendo.value = false
  aberto.value = false
}
</script>

<template>
  <UModal v-model:open="aberto" :title="b.titulo" :description="b.texto" :ui="{ content: 'max-w-2xl' }">
    <template #body>
      <div class="space-y-3">
        <UFormField :label="b.campo" required>
          <UTextarea v-model="texto" :placeholder="b.placeholder" :rows="8" autoresize :maxrows="16" class="w-full" autofocus />
        </UFormField>
        <UButton :label="b.usarExemplo" icon="i-lucide-wand-sparkles" color="neutral" variant="link" size="sm" class="px-0" @click="usarExemplo" />
        <p class="flex items-start gap-1.5 text-xs text-muted"><UIcon name="i-lucide-shield-check" class="mt-px size-3.5 shrink-0" />{{ b.revisar }}</p>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.editor.cancelar" color="neutral" variant="subtle" @click="aberto = false" />
        <UButton :label="b.escrever" icon="i-lucide-sparkles" :loading="escrevendo" :disabled="!texto.trim()" @click="escrever" />
      </div>
    </template>
  </UModal>
</template>
