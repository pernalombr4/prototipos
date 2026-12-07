<script setup lang="ts">
/**
 * O modal "Novo Workflow".
 *
 * Do develop (print dev-02, 2026-12-05): título, "Crie um novo workflow para este workspace.", Nome, Descrição com
 * contador de 300, Ícone, Cancelar e Criar.
 *
 * PROPOSTA (rodada 2): uma tela só, sem abas. A Descrição de hoje vira o campo de destaque "O que este fluxo deve
 * fazer?", e o mesmo texto serve às 2 saídas do rodapé: "Continuar com o Beni" (o pedido ao Beni) e "Criar em
 * branco" (o texto fica como descrição). A pessoa decide no fim, depois de escrever. As sugestões do workspace são
 * linhas com ícone e a origem do dado, como as automações sugeridas do ClickUp. Sem crédito de IA, o campo volta a
 * ser a Descrição comum e só "Criar em branco" fica ativo.
 */
import type { EstadoDoBeni } from './conversa'
import type { Textos } from './textos'
import AvatarDoBeni from './_AvatarDoBeni.vue'

const props = defineProps<{ t: Textos, estado: EstadoDoBeni }>()
const emit = defineEmits<{ continuar: [texto: string, nome: string], emBranco: [nome: string, descricao: string] }>()
const aberto = defineModel<boolean>('open', { default: false })

const n = computed(() => props.t.novo)
const LIMITE = 300

const pedido = ref('')
const nome = ref('')
const erro = ref<'pedido' | 'nome' | null>(null)
const semCredito = computed(() => props.estado === 'semCredito')

watch(aberto, (a) => {
  if (!a) return
  pedido.value = ''
  nome.value = ''
  erro.value = null
})
watch(pedido, () => { if (erro.value === 'pedido') erro.value = null })
watch(nome, () => { if (erro.value === 'nome') erro.value = null })

const sugestoes = computed(() => ([
  { chave: 'compras', icone: 'i-lucide-shopping-cart' },
  { chave: 'contratos', icone: 'i-lucide-calendar-clock' },
  { chave: 'fornecedor', icone: 'i-lucide-building-2' },
] as const).map(s => ({ ...s, texto: n.value.sugestoes[s.chave], origem: n.value.origens[s.chave] })))

function continuar() {
  if (semCredito.value) return
  if (!pedido.value.trim()) { erro.value = 'pedido'; return }
  emit('continuar', pedido.value.trim(), nome.value.trim())
  aberto.value = false
}
function criarEmBranco() {
  if (!nome.value.trim()) { erro.value = 'nome'; return }
  emit('emBranco', nome.value.trim(), pedido.value.trim())
  aberto.value = false
}
</script>

<template>
  <UModal v-model:open="aberto" :title="n.titulo" :description="n.subtitulo" :ui="{ content: 'sm:max-w-xl' }">
    <template #body>
      <div class="space-y-5">
        <UAlert v-if="semCredito" color="warning" variant="subtle" icon="i-lucide-battery-low" :description="n.semCredito" />

        <!-- PROPOSTA: o campo de destaque. É a Descrição de hoje, com o Beni ao lado. -->
        <div>
          <label for="pedido-ao-beni" class="mb-2 flex items-center gap-2 text-sm font-semibold text-highlighted">
            <AvatarDoBeni v-if="!semCredito" tamanho="md" class="-my-2" />
            {{ semCredito ? n.descricao : n.pergunta }}
          </label>
          <div
            class="rounded-lg border transition-[border-color,box-shadow] duration-200 focus-within:ring-2"
            :class="[
              erro === 'pedido' ? 'border-error focus-within:ring-error/25' : semCredito ? 'border-accented bg-default focus-within:border-primary focus-within:ring-primary/20' : 'border-primary/50 bg-linear-to-b from-primary/5 to-default shadow-sm shadow-primary/10 focus-within:border-primary focus-within:ring-primary/20',
            ]"
          >
            <UTextarea
              id="pedido-ao-beni"
              v-model="pedido"
              :placeholder="semCredito ? n.descricaoPlaceholder : n.placeholder"
              :rows="3"
              autoresize
              :maxrows="7"
              :maxlength="LIMITE"
              variant="none"
              autofocus
              class="w-full"
              :ui="{ base: 'px-3 pt-2.5 text-sm' }"
              :aria-invalid="erro === 'pedido'"
              aria-describedby="pedido-rodape"
            />
            <div id="pedido-rodape" class="flex items-center justify-between gap-3 border-t border-default/70 px-3 py-1.5 text-xs text-muted">
              <span v-if="!semCredito" class="flex items-center gap-1.5">
                <UIcon name="i-lucide-scan-eye" class="size-3.5 shrink-0 text-primary" />{{ n.leCurto }}
              </span>
              <span v-else />
              <span class="tabular-nums">{{ pedido.length }}/{{ LIMITE }}</span>
            </div>
          </div>
          <p v-if="erro === 'pedido'" class="mt-1.5 text-xs text-error" role="alert">{{ n.descrevaAntes }}</p>
        </div>

        <!-- PROPOSTA: sugestões lidas do workspace, uma por linha, com a origem do dado -->
        <div v-if="!semCredito">
          <p class="mb-2 text-xs font-medium text-muted">{{ n.sugestoesTitulo }}</p>
          <ul class="divide-y divide-default overflow-hidden rounded-lg border border-default">
            <li v-for="(s, i) in sugestoes" :key="s.chave" :style="{ animation: `entrada .3s ease-out ${i * 50}ms backwards` }">
              <button
                type="button"
                class="group flex w-full items-center gap-3 px-3 py-2 text-left transition-colors duration-150 hover:bg-elevated/60 focus-visible:bg-elevated/60 focus-visible:outline-none"
                :class="pedido === s.texto ? 'bg-primary/5' : ''"
                :aria-pressed="pedido === s.texto"
                @click="pedido = s.texto"
              >
                <span
                  class="flex size-8 shrink-0 items-center justify-center rounded-md transition-colors"
                  :class="pedido === s.texto ? 'bg-primary text-inverted' : 'bg-primary/10 text-primary'"
                >
                  <UIcon :name="pedido === s.texto ? 'i-lucide-check' : s.icone" class="size-4" />
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-sm font-medium text-highlighted">{{ s.texto }}</span>
                  <span class="block truncate text-xs text-muted">{{ s.origem }}</span>
                </span>
                <UIcon
                  name="i-lucide-arrow-up-left"
                  class="size-4 shrink-0 text-dimmed opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  :class="pedido === s.texto ? 'hidden' : ''"
                />
              </button>
            </li>
          </ul>
        </div>

        <!-- O resto do formulário de hoje: Nome e Ícone -->
        <div class="grid gap-3 sm:grid-cols-[1fr_11rem]">
          <UFormField
            :label="n.nome"
            :help="erro === 'nome' ? undefined : (semCredito ? undefined : n.nomeAjuda)"
            :error="erro === 'nome' ? n.nomeAntes : undefined"
            :required="semCredito"
          >
            <UInput v-model="nome" class="w-full" />
          </UFormField>
          <UFormField :label="n.icone">
            <USelect :model-value="'nenhum'" :items="[{ value: 'nenhum', label: n.semIcone }]" class="w-full" />
          </UFormField>
        </div>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full flex-wrap items-center justify-end gap-2">
        <UButton :label="n.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton
          :label="n.criarEmBranco"
          icon="i-lucide-file-plus"
          :color="semCredito ? 'primary' : 'neutral'"
          :variant="semCredito ? 'solid' : 'outline'"
          @click="criarEmBranco"
        />
        <UButton
          v-if="!semCredito"
          :label="n.continuar"
          icon="i-lucide-sparkles"
          @click="continuar"
        />
      </div>
    </template>
  </UModal>
</template>
