<script setup lang="ts">
/**
 * O chat do Beni dentro do editor do fluxo.
 *
 * Do develop (print dev-04, 2026-12-05) fica: histórico, nova conversa, expandir, fechar, anexar, o modo com 2
 * opções e o campo de pergunta.
 *
 * PROPOSTA:
 *  - o chat encaixa à direita do canvas, que encolhe e continua à vista; no develop ele flutua por cima do fluxo;
 *  - "Expandir" alarga o painel sem sair do fluxo; no develop leva à página do Assistente de IA (dev-07);
 *  - o agente já vem como Construtor de fluxos e diz o que lê ("O que o Beni lê");
 *  - o modo vira Planejar primeiro ou Montar direto, com a ajuda de cada opção;
 *  - as sugestões vêm deste fluxo, não do workspace genérico;
 *  - o anexo pode ser um nó ou uma execução;
 *  - os estados sem crédito, sem permissão e erro.
 */
import type { Anexo, EstadoDoBeni, Mensagem } from './conversa'
import type { Grafo } from './mocks'
import type { Textos } from './textos'
import { chaveDoNo } from './mocks'
import AvatarDoBeni from './_AvatarDoBeni.vue'
import MensagemDoBeni from './_MensagemDoBeni.vue'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'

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
const modos = computed(() => (['planejar', 'direto'] as const).map(k => ({ value: k, label: b.value.modos[k].label, ajuda: b.value.modos[k].ajuda })))
const soLeitura = computed(() => props.estado === 'semPermissao')

const rascunho = ref('')
const campo = ref<{ textareaRef?: HTMLTextAreaElement } | null>(null)
function focar(texto?: string) {
  if (texto !== undefined) rascunho.value = texto
  nextTick(() => {
    const el = campo.value?.textareaRef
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
function teclar(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    enviar()
  }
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
    class="flex shrink-0 flex-col border-l border-default bg-default transition-[width] duration-300 ease-out"
    :class="expandido ? 'w-[36rem]' : 'w-96'"
    :aria-label="b.nome"
  >
    <!-- Cabeçalho -->
    <div class="flex items-center gap-2 border-b border-default px-3 py-2">
      <AvatarDoBeni :estado="ocupado ? 'working' : estado === 'erro' ? 'error' : 'idle'" tamanho="sm" />
      <div class="min-w-0 flex-1">
        <p class="text-sm font-semibold leading-tight text-highlighted">{{ b.nome }}</p>
        <p class="truncate text-xs text-muted">{{ b.agente }}</p>
      </div>
      <UPopover :content="{ align: 'end' }">
        <UButton icon="i-lucide-history" color="neutral" variant="ghost" size="xs" :aria-label="b.historico" />
        <template #content>
          <div class="w-64 p-2">
            <p class="px-2 pb-1.5 pt-1 text-xs font-semibold text-muted">{{ b.historico }}</p>
            <button
              v-for="c in b.conversas"
              :key="c.t"
              type="button"
              class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-default transition-colors hover:bg-elevated"
            >
              <UIcon name="i-lucide-message-square" class="size-3.5 text-muted" />
              <span class="flex-1 truncate">{{ c.t }}</span>
              <span class="text-xs text-muted">{{ c.d }}</span>
            </button>
          </div>
        </template>
      </UPopover>
      <UTooltip :text="b.novaConversa">
        <UButton icon="i-lucide-square-pen" color="neutral" variant="ghost" size="xs" :aria-label="b.novaConversa" @click="emit('novaConversa')" />
      </UTooltip>
      <UTooltip :text="expandido ? b.reduzir : b.expandir">
        <UButton :icon="expandido ? 'i-lucide-minimize-2' : 'i-lucide-maximize-2'" color="neutral" variant="ghost" size="xs" :aria-label="expandido ? b.reduzir : b.expandir" @click="expandido = !expandido" />
      </UTooltip>
      <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="b.fechar" @click="emit('fechar')" />
    </div>

    <!-- Contexto e modo -->
    <div class="space-y-2 border-b border-default px-3 py-2">
      <UPopover :content="{ align: 'start' }">
        <button type="button" class="flex w-full items-center gap-1.5 rounded-md text-left text-xs text-toned transition-colors hover:text-highlighted focus-visible:outline-2 focus-visible:outline-primary">
          <UIcon name="i-lucide-scan-eye" class="size-3.5 shrink-0 text-primary" />
          <span class="flex-1 truncate">{{ b.contexto(grafo.nodes.length) }}</span>
          <UIcon name="i-lucide-info" class="size-3.5 shrink-0 text-muted" />
        </button>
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
      <div class="flex items-center gap-2">
        <span class="shrink-0 text-xs text-muted">{{ b.modo }}</span>
        <SelecaoComAjuda v-model="modo" :items="modos" :rotulo-da-ajuda="b.sobreOModo" :rotulo="b.modo" :disabled="soLeitura" />
      </div>
    </div>

    <!-- Sem permissão -->
    <p v-if="soLeitura" class="flex gap-2 border-b border-default bg-elevated/60 px-3 py-2 text-xs text-default">
      <UIcon name="i-lucide-lock" class="mt-0.5 size-3.5 shrink-0 text-muted" />{{ b.semPermissao }}
    </p>

    <!-- Conversa -->
    <div ref="lista" class="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-4" aria-live="polite">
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

    <!-- Campo -->
    <div v-else class="border-t border-default p-3">
      <div class="rounded-lg border border-default bg-default focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
        <div v-if="anexo" class="flex px-2 pt-2">
          <UBadge color="neutral" variant="subtle" size="sm" :icon="anexo.tipo === 'no' ? 'i-lucide-box' : 'i-lucide-play'" class="max-w-full">
            <span class="truncate">{{ nomeDoAnexo }}</span>
            <button type="button" class="ml-1 rounded text-muted hover:text-highlighted focus-visible:outline-2 focus-visible:outline-primary" :aria-label="b.composer.tirarAnexo" @click="anexo = null">
              <UIcon name="i-lucide-x" class="size-3" />
            </button>
          </UBadge>
        </div>
        <UTextarea
          ref="campo"
          v-model="rascunho"
          :placeholder="b.composer.placeholder"
          :rows="2"
          autoresize
          :maxrows="6"
          variant="none"
          class="w-full"
          :aria-label="b.composer.placeholder"
          @keydown="teclar"
        />
        <div class="flex items-center gap-1 px-2 pb-2">
          <UButton icon="i-lucide-paperclip" color="neutral" variant="ghost" size="xs" :aria-label="b.composer.anexar" />
          <UButton
            icon="i-lucide-arrow-up"
            size="xs"
            class="ml-auto rounded-full"
            :loading="ocupado"
            :disabled="!rascunho.trim()"
            :aria-label="b.composer.enviar"
            @click="enviar"
          />
        </div>
      </div>
      <p class="mt-1.5 text-center text-[11px] text-muted">{{ b.composer.aviso }}</p>
    </div>
  </aside>
</template>
