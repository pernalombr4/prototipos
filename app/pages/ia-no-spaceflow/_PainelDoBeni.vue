<script setup lang="ts">
/**
 * O chat do Beni dentro do editor do fluxo.
 *
 * Rodada 3 (2026-12-07): o chat é montado com as peças do chat do Beni do SDK (`@be-enlighten/enspace-sdk-ui`
 * 0.21.0), as mesmas que o `EnAiChatsSharedFloat` e o `EnAiChatsViewOneSession` usam no produto. Só as que não
 * buscam dado entram (regra 4 da spec):
 *  - `EnAiChatsSharedDockHeader`: a barra com histórico, nova conversa, tela cheia e fechar;
 *  - `EnAiChatsSharedHeader`: o Beni e o seletor de agente, com a área da direita livre;
 *  - `EnAiChatsFormsPrompt`: o campo, com o anexo à esquerda e, na base à direita, o modo e o enviar;
 *  - `EnAiChatsControlsModePill`: o modo Padrão ou Planejamento, na base do campo, como no produto.
 * A sessão inteira (`EnAiChatsViewOneSession`) não entra: ela abre o chat pela API.
 *
 * PROPOSTA:
 *  - o chat encaixa à direita do canvas, que encolhe e continua à vista; no develop ele flutua por cima do fluxo;
 *  - "Tela cheia" alarga o painel sem sair do fluxo; no develop leva à página do Assistente de IA (dev-07);
 *  - o agente já vem como Construtor de fluxos, e o botão da direita do cabeçalho diz o que o Beni lê;
 *  - as mensagens do Beni (plano, montagem, resumo, explicação, correção) são a parte nova da conversa;
 *  - as sugestões vêm deste fluxo, não do workspace genérico;
 *  - o anexo pode ser um nó ou uma execução;
 *  - os estados sem crédito, sem permissão e erro.
 */
import type { Anexo, EstadoDoBeni, Mensagem } from './conversa'
import type { Grafo } from './mocks'
import type { Textos } from './textos'
import { chaveDoNo } from './mocks'
/*
 * As peças entram pelo arquivo de cada uma: o registro automático do módulo do SDK carrega o pacote inteiro, que
 * puxa a sessão ligada à API e as dependências opcionais dela (`ai`, `@ai-sdk/vue`, `streamdown-vue`), que o
 * protótipo não instala.
 */
import EnAiChatsFormsPrompt from '../../../node_modules/@be-enlighten/enspace-sdk-ui/dist/components/ai/chats/AiChatsFormsPrompt.js'
import EnAiChatsSharedDockHeader from '../../../node_modules/@be-enlighten/enspace-sdk-ui/dist/components/ai/chats/AiChatsSharedDockHeader.js'
import EnAiChatsControlsModePill from '../../../node_modules/@be-enlighten/enspace-sdk-ui/dist/components/ai/chats/controls/AiChatsControlsModePill.js'
import EnAiChatsSharedHeader from '../../../node_modules/@be-enlighten/enspace-sdk-ui/dist/components/ai/chats/AiChatsSharedHeader.js'
import AvatarDoBeni from './_AvatarDoBeni.vue'
import MensagemDoBeni from './_MensagemDoBeni.vue'

const props = defineProps<{
  t: Textos
  mensagens: Mensagem[]
  grafo: Grafo
  estado: EstadoDoBeni
  ocupado: boolean
  mostrarMarcas: boolean
  fluxoAtivo: boolean
  /** Chaves das sugestões do estado vazio. */
  sugestoes: { chave: string, rotulo: string }[]
}>()
const emit = defineEmits<{
  enviar: [texto: string]
  sugestao: [chave: string]
  acao: [id: number, nome: string, valor?: unknown]
  destacar: [ids: string[]]
  fechar: []
  novaConversa: []
}>()

const modo = defineModel<'planejar' | 'direto'>('modo', { required: true })
const expandido = defineModel<boolean>('expandido', { default: false })
const anexo = defineModel<Anexo | null>('anexo', { default: null })

const b = computed(() => props.t.beni)
const idioma = useIdioma()
const soLeitura = computed(() => props.estado === 'semPermissao')

/* O modo do produto (Padrão = write, Planejamento = plan) guarda o mesmo estado do protótipo. */
const modoDoSdk = computed<'write' | 'plan'>({
  get: () => (modo.value === 'planejar' ? 'plan' : 'write'),
  set: v => (modo.value = v === 'plan' ? 'planejar' : 'direto'),
})

/* O seletor de agente do cabeçalho, como no produto; o Construtor de fluxos vem escolhido. */
const agente = ref('construtor')
const agentes = computed(() => [
  { label: b.value.agenteGeral, value: 'beni' },
  { label: b.value.agente, value: 'construtor' },
])
const descricoes = computed(() => ({ beni: b.value.agenteGeralDescricao, construtor: b.value.agenteDescricao }))
const humor = computed(() => (props.ocupado ? 'working' : props.estado === 'erro' ? 'error' : 'idle'))
const historicoAberto = ref(false)

const rascunho = ref('')
const painel = ref<HTMLElement | null>(null)
function focar(texto?: string) {
  if (texto !== undefined) rascunho.value = texto
  nextTick(() => {
    const el = painel.value?.querySelector('textarea')
    el?.focus()
    if (el) el.setSelectionRange(el.value.length, el.value.length)
  })
}
defineExpose({ focar })

function enviar() {
  const texto = rascunho.value.trim()
  if (!texto || props.ocupado) return
  emit('enviar', texto)
  rascunho.value = ''
}

const nomeDoAnexo = computed(() => {
  const a = anexo.value
  if (!a) return ''
  if (a.tipo === 'execucao') return b.value.anexos.execucao(a.id)
  const n = props.grafo.nodes.find(x => x.id === a.id)
  return b.value.anexos.no(props.t.nos.nomes[n ? chaveDoNo(n) : a.id]?.t ?? a.id)
})

/* A conversa rola sozinha para a última mensagem. */
const lista = ref<HTMLElement | null>(null)
watch(() => props.mensagens.map(m => JSON.stringify(m)).join('|'), () => {
  nextTick(() => lista.value?.scrollTo({ top: lista.value.scrollHeight, behavior: 'smooth' }))
})
</script>

<template>
  <aside
    ref="painel"
    class="flex shrink-0 flex-col border-l border-default bg-default transition-[width] duration-300 ease-out"
    :class="expandido || historicoAberto ? 'w-[40rem]' : 'w-96'"
    :aria-label="b.nome"
  >
    <!-- Barra do painel: a do float do produto (EnAiChatsSharedDockHeader) -->
    <div class="flex h-12 shrink-0 items-center justify-end gap-1 border-b border-default bg-default/50 px-2">
      <EnAiChatsSharedDockHeader
        :sidebar-open="historicoAberto"
        :locale="idioma"
        @toggle-sidebar="historicoAberto = !historicoAberto"
        @new-chat="emit('novaConversa')"
        @fullscreen="expandido = !expandido"
        @close="emit('fechar')"
      />
    </div>

    <div class="flex min-h-0 flex-1">
      <!-- Histórico: a barra lateral do float do produto, com as conversas deste fluxo -->
      <nav v-if="historicoAberto" class="w-56 shrink-0 overflow-y-auto border-r border-default p-2" :aria-label="b.historico">
        <p class="px-2 pb-1.5 pt-1 text-xs font-semibold text-muted">{{ b.historico }}</p>
        <button
          v-for="c in b.conversas"
          :key="c.t"
          type="button"
          class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-default transition-colors hover:bg-elevated"
        >
          <UIcon name="i-lucide-message-square" class="size-3.5 shrink-0 text-muted" />
          <span class="flex-1 truncate">{{ c.t }}</span>
          <span class="text-xs text-muted">{{ c.d }}</span>
        </button>
      </nav>

      <div class="flex min-w-0 flex-1 flex-col">
        <!-- Cabeçalho do chat do produto: o Beni e o agente (EnAiChatsSharedHeader) -->
        <EnAiChatsSharedHeader
          :beni-state="humor"
          beni-body-color="#60a5fa"
          beni-body-color-to="#2563eb"
          beni-eyes-color="#e6fbff"
          :agent-options="agentes"
          :agent-descriptions="descricoes"
          :selected-agent-slug="agente"
          :locale="idioma"
          @select-agent="v => (agente = v)"
        >
          <!-- PROPOSTA: o que o Beni lê deste fluxo e do workspace -->
          <template #header-right>
            <UPopover :content="{ align: 'end' }">
              <UTooltip :text="b.contexto(grafo.nodes.length)">
                <UButton icon="i-lucide-scan-eye" color="neutral" variant="ghost" size="sm" :aria-label="b.contexto(grafo.nodes.length)" />
              </UTooltip>
              <template #content>
                <div class="w-72 space-y-2 p-3">
                  <p class="text-sm font-semibold text-highlighted">{{ b.le.titulo }}</p>
                  <ul class="space-y-1">
                    <li v-for="i in b.le.itens(grafo.nodes.length)" :key="i" class="flex gap-1.5 text-xs text-default">
                      <UIcon name="i-lucide-check" class="mt-0.5 size-3.5 shrink-0 text-success" />{{ i }}
                    </li>
                  </ul>
                  <p class="flex gap-1.5 border-t border-default pt-2 text-xs text-muted">
                    <UIcon name="i-lucide-lock" class="mt-0.5 size-3.5 shrink-0" />{{ b.le.nao }}
                  </p>
                </div>
              </template>
            </UPopover>
          </template>
        </EnAiChatsSharedHeader>

        <!-- Sem permissão -->
        <p v-if="soLeitura" class="flex gap-2 border-y border-default bg-elevated/60 px-3 py-2 text-xs text-default">
          <UIcon name="i-lucide-lock" class="mt-0.5 size-3.5 shrink-0 text-muted" />{{ b.semPermissao }}
        </p>

        <!-- Conversa -->
        <div ref="lista" class="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
          <div v-if="!mensagens.length" class="flex flex-col items-center px-2 pt-6 text-center" :style="{ animation: 'entrada .35s ease-out backwards' }">
            <AvatarDoBeni tamanho="lg" />
            <p class="mt-3 text-base font-semibold text-highlighted">{{ b.vazio.titulo }}</p>
            <p class="mt-1 text-sm text-muted">{{ b.vazio.texto }}</p>
            <div class="mt-4 flex w-full flex-col gap-1.5">
              <UButton
                v-for="(s, i) in sugestoes"
                :key="s.chave"
                :label="s.rotulo"
                icon="i-lucide-sparkles"
                color="neutral"
                variant="outline"
                size="sm"
                block
                class="justify-start text-left transition-transform hover:-translate-y-0.5"
                :ui="{ label: 'whitespace-normal' }"
                :disabled="estado === 'semCredito'"
                :style="{ animation: `entrada .3s ease-out ${120 + i * 40}ms backwards` }"
                @click="emit('sugestao', s.chave)"
              />
            </div>
          </div>
          <div v-for="m in mensagens" :key="m.id" :style="{ animation: 'entrada .3s ease-out backwards' }">
            <MensagemDoBeni
              :t="t"
              :msg="m"
              :grafo="grafo"
              :so-leitura="soLeitura"
              :mostrar-marcas="mostrarMarcas"
              :fluxo-ativo="fluxoAtivo"
              @acao="(nome, valor) => emit('acao', m.id, nome, valor)"
              @destacar="ids => emit('destacar', ids)"
            />
          </div>
        </div>

        <!-- Sem crédito: o aviso toma o lugar do campo -->
        <div v-if="estado === 'semCredito'" class="m-3 space-y-2 rounded-lg border border-warning/50 bg-warning/5 p-3">
          <p class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
            <UIcon name="i-lucide-battery-low" class="size-4 text-warning" />{{ b.semCredito.titulo }}
          </p>
          <p class="text-xs text-default">{{ b.semCredito.texto }}</p>
          <UButton :label="b.semCredito.acao" icon="i-lucide-external-link" size="xs" color="neutral" variant="outline" />
        </div>

        <!-- Campo do produto (EnAiChatsFormsPrompt): anexo à esquerda; modo e enviar na base, à direita -->
        <div v-else class="shrink-0 px-4 pb-2 pt-1">
          <EnAiChatsFormsPrompt
            v-model="rascunho"
            :placeholder="b.composer.placeholder"
            :status="ocupado ? 'submitted' : 'ready'"
            :disabled="soLeitura"
            :show-file-upload="true"
            :rows="1"
            :maxrows="5"
            compact
            :locale="idioma"
            @submit="enviar"
          >
            <!-- PROPOSTA: o anexo pode ser o nó ou a execução -->
            <template v-if="anexo" #files-preview>
              <div class="flex px-1 pt-1">
                <UBadge color="neutral" variant="subtle" size="sm" :icon="anexo.tipo === 'no' ? 'i-lucide-box' : 'i-lucide-play'" class="max-w-full">
                  <span class="truncate">{{ nomeDoAnexo }}</span>
                  <button type="button" class="ml-1 rounded text-muted hover:text-highlighted focus-visible:outline-2 focus-visible:outline-primary" :aria-label="b.composer.tirarAnexo" @click="anexo = null">
                    <UIcon name="i-lucide-x" class="size-3" />
                  </button>
                </UBadge>
              </div>
            </template>
            <template #footer-right>
              <EnAiChatsControlsModePill v-model="modoDoSdk" :locale="idioma" />
              <UTooltip :text="b.composer.enviar">
                <UChatPromptSubmit
                  :status="ocupado ? 'submitted' : 'ready'"
                  :disabled="!rascunho.trim() || soLeitura"
                  color="primary"
                  size="md"
                  class="cursor-pointer"
                />
              </UTooltip>
            </template>
          </EnAiChatsFormsPrompt>
          <p class="mt-1.5 text-center text-[11px] text-muted">{{ b.composer.aviso }}</p>
        </div>
      </div>
    </div>
  </aside>
</template>
