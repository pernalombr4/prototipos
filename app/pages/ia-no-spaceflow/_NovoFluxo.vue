<script setup lang="ts">
/**
 * O modal "Novo Workflow".
 *
 * Do develop (print dev-02, 2026-12-05): título, "Crie um novo workflow para este workspace.", Nome, Descrição com
 * contador de 300, Ícone, Cancelar e Criar.
 *
 * PROPOSTA (rodada 4): 2 passos, um caminho por passo.
 *  - Passo "beni", ao abrir: só o pedido ao Beni, no campo de mensagem do SDK (`EnAiChatsFormsPrompt`), com o modo
 *    (`EnAiChatsControlsModePill`) e o enviar na base, como no chat. Sem limite de 300, sem Nome e sem Ícone: o Beni
 *    sugere o nome no plano. As sugestões do workspace preenchem o campo. Rodapé: "Criar em branco" e Cancelar.
 *  - Passo "branco": o formulário de hoje do develop, sem mudança, com Voltar. O texto já escrito para o Beni entra
 *    como Descrição, cortado em 300.
 *  - Sem crédito de IA: o modal abre direto no passo "branco", com o aviso e sem Voltar.
 *
 * O formulário de nova conversa do SDK (`EnAiChatsFormsCreate`) cria a conversa no back (`useAiCreateChat`), então
 * o protótipo usa só o campo dele, que é visual. O cabeçalho (Beni de 40 px, título e linha de apoio) segue a versão
 * compacta desse formulário.
 */
import type { EstadoDoBeni } from './conversa'
import type { Textos } from './textos'
import EnAiChatsFormsPrompt from '../../../node_modules/@be-enlighten/enspace-sdk-ui/dist/components/ai/chats/AiChatsFormsPrompt.js'
import EnAiChatsControlsModePill from '../../../node_modules/@be-enlighten/enspace-sdk-ui/dist/components/ai/chats/controls/AiChatsControlsModePill.js'
import AvatarDoBeni from './_AvatarDoBeni.vue'

const props = defineProps<{ t: Textos, estado: EstadoDoBeni }>()
const emit = defineEmits<{ continuar: [texto: string], emBranco: [nome: string, descricao: string] }>()
const aberto = defineModel<boolean>('open', { default: false })
const modo = defineModel<'planejar' | 'direto'>('modo', { required: true })

const n = computed(() => props.t.novo)
const idioma = useIdioma()
const LIMITE = 300

const semCredito = computed(() => props.estado === 'semCredito')
const passo = ref<'beni' | 'branco'>('beni')
const pedido = ref('')
const nome = ref('')
const descricao = ref('')
const erroNome = ref(false)
const corpo = ref<HTMLElement | null>(null)

const modoDoSdk = computed<'write' | 'plan'>({
  get: () => (modo.value === 'planejar' ? 'plan' : 'write'),
  set: v => (modo.value = v === 'plan' ? 'planejar' : 'direto'),
})

watch(aberto, (a) => {
  if (!a) return
  passo.value = semCredito.value ? 'branco' : 'beni'
  pedido.value = ''
  nome.value = ''
  descricao.value = ''
  erroNome.value = false
  focar()
})
watch(nome, () => { erroNome.value = false })

function focar() {
  nextTick(() => setTimeout(() => {
    const alvo = passo.value === 'beni' ? 'textarea' : 'input'
    corpo.value?.querySelector<HTMLElement>(alvo)?.focus()
  }, 250)) // depois da troca de passo (saída de 100 ms + entrada)
}

const sugestoes = computed(() => ([
  { chave: 'compras', icone: 'i-lucide-shopping-cart' },
  { chave: 'contratos', icone: 'i-lucide-calendar-clock' },
  { chave: 'fornecedor', icone: 'i-lucide-building-2' },
] as const).map(s => ({ ...s, texto: n.value.sugestoes[s.chave], origem: n.value.origens[s.chave] })))

function escolher(texto: string) {
  pedido.value = texto
  focar()
}
function enviar() {
  if (!pedido.value.trim()) return
  emit('continuar', pedido.value.trim())
  aberto.value = false
}
function irParaEmBranco() {
  descricao.value = pedido.value.trim().slice(0, LIMITE)
  passo.value = 'branco'
  focar()
}
function voltar() {
  passo.value = 'beni'
  focar()
}
function criar() {
  if (!nome.value.trim()) { erroNome.value = true; return }
  emit('emBranco', nome.value.trim(), descricao.value.trim())
  aberto.value = false
}
</script>

<template>
  <UModal v-model:open="aberto" :title="n.titulo" :description="n.subtitulo" :ui="{ content: 'sm:max-w-xl' }">
    <template #body>
      <div ref="corpo">
        <Transition
          mode="out-in"
          enter-active-class="transition duration-200 ease-out motion-reduce:transition-none"
          :enter-from-class="passo === 'branco' ? 'opacity-0 translate-x-3' : 'opacity-0 -translate-x-3'"
          leave-active-class="transition duration-100 ease-in motion-reduce:transition-none"
          leave-to-class="opacity-0"
        >
          <!-- PROPOSTA: passo 1, o pedido ao Beni, como o início de uma conversa -->
          <div v-if="passo === 'beni'" key="beni" class="space-y-5">
            <div class="flex items-center gap-2.5">
              <AvatarDoBeni tamanho="lg" class="shrink-0" />
              <div class="min-w-0">
                <p id="pergunta-ao-beni" class="text-lg font-bold text-highlighted">{{ n.pergunta }}</p>
                <p class="flex items-center gap-1 text-xs text-muted">
                  <UIcon name="i-lucide-scan-eye" class="size-3.5 shrink-0 text-primary" />{{ n.leAviso }}
                </p>
              </div>
            </div>

            <!-- O campo do chat do Beni (SDK): o modo e o enviar ficam na base, à direita -->
            <EnAiChatsFormsPrompt
              v-model="pedido"
              :placeholder="n.placeholder"
              status="ready"
              :show-file-upload="false"
              :rows="3"
              :maxrows="7"
              :locale="idioma"
              aria-labelledby="pergunta-ao-beni"
              @submit="enviar"
            >
              <template #footer-right>
                <EnAiChatsControlsModePill v-model="modoDoSdk" :locale="idioma" />
                <UTooltip :text="n.continuar">
                  <UChatPromptSubmit
                    status="ready"
                    :disabled="!pedido.trim()"
                    color="primary"
                    size="md"
                    class="cursor-pointer"
                    :aria-label="n.continuar"
                  />
                </UTooltip>
              </template>
            </EnAiChatsFormsPrompt>

            <!-- PROPOSTA: sugestões lidas do workspace; clicar preenche o campo -->
            <div>
              <p class="mb-2 text-xs font-medium text-muted">{{ n.sugestoesTitulo }}</p>
              <ul class="divide-y divide-default overflow-hidden rounded-lg border border-default">
                <li v-for="(s, i) in sugestoes" :key="s.chave" :style="{ animation: `entrada .3s ease-out ${i * 50}ms backwards` }">
                  <button
                    type="button"
                    class="group flex w-full items-center gap-3 px-3 py-2 text-left transition-colors duration-150 hover:bg-elevated/60 focus-visible:bg-elevated/60 focus-visible:outline-none"
                    :class="pedido === s.texto ? 'bg-primary/5' : ''"
                    :aria-pressed="pedido === s.texto"
                    @click="escolher(s.texto)"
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
          </div>

          <!-- Passo 2: o formulário de hoje do develop, sem mudança -->
          <div v-else key="branco" class="space-y-4">
            <UAlert v-if="semCredito" color="warning" variant="subtle" icon="i-lucide-battery-low" :description="n.semCredito" />
            <UFormField :label="n.nome" required :error="erroNome ? n.nomeAntes : undefined">
              <UInput v-model="nome" class="w-full" :aria-invalid="erroNome" @keydown.enter.prevent="criar" />
            </UFormField>
            <UFormField :label="n.descricao" :hint="`${descricao.length}/${LIMITE}`">
              <UTextarea v-model="descricao" :placeholder="n.descricaoPlaceholder" :maxlength="LIMITE" :rows="3" autoresize :maxrows="6" class="w-full" />
            </UFormField>
            <UFormField :label="n.icone">
              <USelect :model-value="'nenhum'" :items="[{ value: 'nenhum', label: n.semIcone }]" class="w-full" />
            </UFormField>
          </div>
        </Transition>
      </div>
    </template>

    <template #footer>
      <div v-if="passo === 'beni'" class="flex w-full items-center justify-between gap-2">
        <UButton :label="n.criarEmBranco" icon="i-lucide-file-plus" color="neutral" variant="outline" @click="irParaEmBranco" />
        <UButton :label="n.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
      </div>
      <div v-else class="flex w-full items-center justify-between gap-2">
        <UButton v-if="!semCredito" :label="n.voltar" icon="i-lucide-arrow-left" color="neutral" variant="ghost" @click="voltar" />
        <span v-else />
        <div class="flex gap-2">
          <UButton :label="n.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
          <UButton :label="n.criar" @click="criar" />
        </div>
      </div>
    </template>
  </UModal>
</template>
