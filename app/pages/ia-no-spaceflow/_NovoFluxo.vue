<script setup lang="ts">
/**
 * O modal "Novo Workflow".
 *
 * Do develop (print dev-02, 2026-12-05): título, "Crie um novo workflow para este workspace.", Nome, Descrição com
 * contador de 300, Ícone, Cancelar e Criar. Tudo isso fica, na aba Em branco.
 *
 * PROPOSTA: a aba "Descrever ao Beni", aberta por padrão, com 3 sugestões lidas do workspace, o Nome opcional e
 * "Continuar com o Beni". Sem crédito de IA, a aba avisa e a pessoa segue em branco.
 */
import type { EstadoDoBeni } from './conversa'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, estado: EstadoDoBeni }>()
const emit = defineEmits<{ continuar: [texto: string, nome: string], emBranco: [nome: string] }>()
const aberto = defineModel<boolean>('open', { default: false })

const n = computed(() => props.t.novo)
const aba = ref<'beni' | 'branco'>('beni')
const abas = computed(() => [
  { label: n.value.abas.beni, value: 'beni', icon: 'i-lucide-sparkles' },
  { label: n.value.abas.branco, value: 'branco', icon: 'i-lucide-file' },
])

const pedido = ref('')
const nome = ref('')
const descricao = ref('')
const tentou = ref(false)
const semCredito = computed(() => props.estado === 'semCredito')

watch(aberto, (a) => {
  if (!a) return
  aba.value = semCredito.value ? 'branco' : 'beni'
  pedido.value = ''
  nome.value = ''
  descricao.value = ''
  tentou.value = false
})

const sugestoes = computed(() => (['compras', 'contratos', 'fornecedor'] as const).map(k => ({ chave: k, texto: n.value.sugestoes[k] })))

function confirmar() {
  tentou.value = true
  if (aba.value === 'beni') {
    if (!pedido.value.trim() || semCredito.value) return
    emit('continuar', pedido.value.trim(), nome.value.trim())
  }
  else {
    if (!nome.value.trim()) return
    emit('emBranco', nome.value.trim())
  }
  aberto.value = false
}
</script>

<template>
  <UModal v-model:open="aberto" :title="n.titulo" :description="n.subtitulo" :ui="{ content: 'sm:max-w-xl' }">
    <template #body>
      <UTabs v-model="aba" :items="abas" :content="false" size="sm" class="mb-4" />

      <!-- PROPOSTA: descrever ao Beni -->
      <div v-if="aba === 'beni'" class="space-y-4">
        <UAlert v-if="semCredito" color="warning" variant="subtle" icon="i-lucide-battery-low" :description="n.semCredito" />
        <template v-else>
          <UFormField :label="n.pergunta" :error="tentou && !pedido.trim() ? n.descrevaAntes : undefined" required>
            <UTextarea v-model="pedido" :placeholder="n.placeholder" :rows="3" autoresize :maxrows="6" class="w-full" autofocus />
          </UFormField>
          <div>
            <p class="mb-1.5 text-xs font-medium text-muted">{{ n.sugestoesTitulo }}</p>
            <div class="flex flex-wrap gap-1.5">
              <UButton
                v-for="(s, i) in sugestoes"
                :key="s.chave"
                :label="s.texto"
                icon="i-lucide-sparkles"
                size="xs"
                :color="pedido === s.texto ? 'primary' : 'neutral'"
                :variant="pedido === s.texto ? 'soft' : 'outline'"
                class="transition-transform hover:-translate-y-0.5"
                :style="{ animation: `entrada .3s ease-out ${i * 40}ms backwards` }"
                @click="pedido = s.texto"
              />
            </div>
          </div>
          <UFormField :label="n.nome" :help="n.nomeAjuda">
            <UInput v-model="nome" class="w-full" />
          </UFormField>
          <p class="flex gap-2 rounded-md bg-elevated/60 px-3 py-2 text-xs text-default">
            <UIcon name="i-lucide-scan-eye" class="mt-0.5 size-3.5 shrink-0 text-primary" />{{ n.leAviso }}
          </p>
        </template>
      </div>

      <!-- Em branco: o formulário de hoje -->
      <div v-else class="space-y-4">
        <UFormField :label="n.nome" :error="tentou && !nome.trim() ? n.obrigatorio : undefined" required>
          <UInput v-model="nome" class="w-full" />
        </UFormField>
        <UFormField :label="n.descricao" :hint="`${descricao.length}/300`">
          <UInput v-model="descricao" :placeholder="n.descricaoPlaceholder" :maxlength="300" class="w-full" />
        </UFormField>
        <UFormField :label="n.icone">
          <USelect :model-value="'nenhum'" :items="[{ value: 'nenhum', label: n.semIcone }]" class="w-full" />
        </UFormField>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="n.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton
          v-if="aba === 'beni'"
          :label="n.continuar"
          icon="i-lucide-sparkles"
          :disabled="semCredito"
          @click="confirmar"
        />
        <UButton v-else :label="n.criar" @click="confirmar" />
      </div>
    </template>
  </UModal>
</template>
