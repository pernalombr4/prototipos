<script setup lang="ts">
/**
 * PROPOSTA. "Perguntar ao BENI" encostado à direita da tela, empurrando o conteúdo. O chat é o front do BENI do SDK
 * (`@be-enlighten/enspace-sdk-ui`): `EnAiChatsSharedDockHeader`, `EnAiChatsSharedHeader` e `EnAiChatsFormsPrompt`, com
 * o `UChatMessages` nas mesmas configurações do `EnAiChatsViewOneSession`. A sessão inteira do SDK busca o chat no
 * servidor, por isso o protótipo monta as peças sem dados e simula a resposta. As peças vêm do arquivo de cada uma: o índice
 * do SDK carrega também a sessão, que pede o pacote `ai`, ausente aqui. Maquete: a relevância vem de `mocks.ts`.
 */
import type { Base, Entrada, Perfil } from './mocks'
import { bases, buscarSignificado, entradas, iaLe, nivelDe, pode } from './mocks'
import type { Textos } from './textos'
import CabecalhoDoPainel from '../../../node_modules/@be-enlighten/enspace-sdk-ui/dist/components/ai/chats/AiChatsSharedDockHeader.js'
import CabecalhoDoBeni from '../../../node_modules/@be-enlighten/enspace-sdk-ui/dist/components/ai/chats/AiChatsSharedHeader.js'
import CampoDaPergunta from '../../../node_modules/@be-enlighten/enspace-sdk-ui/dist/components/ai/chats/AiChatsFormsPrompt.js'

const props = defineProps<{ t: Textos, base: Base | null, perfil: Perfil, perguntaInicial?: string }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ lerInteira: [entrada: Entrada] }>()
const toast = useToast()

const TEMA_DO_BENI = { bodyColor: '#60a5fa', bodyColorTo: '#2563eb', eyesColor: '#e6fbff' }
const EXEMPLOS: Record<number, string[]> = {
  1: ['bloqueio sem saldo no Chile', 'liberar conta no México', 'pedido de extrato Peru'],
  2: ['quanto tempo de licença quando nasce um filho', 'como incluir dependente no plano médico'],
  3: ['cliente não consegue trocar a senha', 'reembolso cobrado duas vezes'],
  4: ['reembolso', 'senha'],
  0: ['bloqueio sem saldo no Chile', 'licença quando nasce um filho', 'reembolso cobrado duas vezes'],
}

type Fonte = { entrada: Entrada, trecho: string, score: number }
type Mensagem = { id: string, role: 'user' | 'assistant', parts: { type: 'text', text: string }[], fontes?: Fonte[] }

const mensagens = ref<Mensagem[]>([])
const pergunta = ref('')
const status = ref<'ready' | 'submitted' | 'streaming'>('ready')
const estadoDoBeni = ref<'idle' | 'working' | 'speaking'>('idle')
const historicoAberto = ref(false)

function novaConversa() {
  mensagens.value = []
  pergunta.value = ''
  status.value = 'ready'
  estadoDoBeni.value = 'idle'
}
watch(() => [aberto.value, props.base?.id, props.perguntaInicial] as const, ([v], antes) => {
  if (!v) return
  if (!antes?.[0] || antes[1] !== props.base?.id) novaConversa()
  if (props.perguntaInicial) enviar(props.perguntaInicial)
})

const alvo = computed(() => props.base ? [props.base] : bases.value)
const universo = computed(() => entradas.value.filter((e) => {
  const b = alvo.value.find(x => x.id === e.baseId)
  if (!b || !nivelDe(props.perfil, b, e.colecaoId)) return false
  if (!b.ia.soValidas) return e.status !== 'arquivada' && (e.status === 'publicada' || pode(nivelDe(props.perfil, b, e.colecaoId), 'editar'))
  return iaLe(e, { ...b, ia: { ...b.ia, ativa: true } })
}))

let n = 0
function enviar(texto?: string) {
  const q = (texto ?? pergunta.value).trim()
  if (!q || status.value !== 'ready') return
  mensagens.value.push({ id: `u${++n}`, role: 'user', parts: [{ type: 'text', text: q }] })
  pergunta.value = ''
  status.value = 'submitted'
  estadoDoBeni.value = 'working'
  setTimeout(() => {
    const fontes = buscarSignificado(universo.value, q).slice(0, 3)
    const texto = fontes.length ? props.t.perguntar.resposta(fontes.length, fontes[0]!.entrada.titulo) : props.t.perguntar.nenhuma
    mensagens.value.push({ id: `a${++n}`, role: 'assistant', parts: [{ type: 'text', text: texto }], fontes })
    status.value = 'ready'
    estadoDoBeni.value = 'speaking'
    setTimeout(() => { estadoDoBeni.value = 'idle' }, 1800)
  }, 1100)
}

const ondeEsta = (e: Entrada) => {
  const b = bases.value.find(x => x.id === e.baseId)
  return [props.base ? null : b?.nome, b?.colecoes.find(c => c.id === e.colecaoId)?.nome].filter(Boolean).join(' · ')
}

const assistente = { variant: 'naked', ui: { container: 'pb-4 flex-col', content: 'pb-2' } } as const
const usuario = { variant: 'soft', side: 'right', ui: { root: 'flex flex-col items-end', container: 'max-w-[85%] flex-col items-end', content: 'bg-primary text-inverted rounded-2xl px-4 py-2 min-h-0 flex flex-col justify-center' } } as const
</script>

<template>
  <aside
    class="shrink-0 overflow-hidden bg-default transition-[width] duration-300 ease-out motion-reduce:transition-none"
    :class="aberto ? 'w-[420px] border-l border-default' : 'w-0'"
    :aria-label="t.perguntar.titulo"
    :aria-hidden="!aberto || undefined"
    :inert="!aberto || undefined"
  >
    <div class="flex h-full w-[420px] flex-col">
      <div class="flex h-12 shrink-0 items-center justify-between gap-1 border-b border-default bg-default/50 px-2">
        <span class="flex min-w-0 items-center gap-1.5 px-1 text-sm font-medium text-highlighted">
          <UIcon name="i-lucide-library-big" class="size-4 shrink-0 text-dimmed" />
          <span class="truncate">{{ base ? t.perguntar.emQual(base.nome) : t.perguntar.emTodas }}</span>
        </span>
        <CabecalhoDoPainel
          :sidebar-open="historicoAberto"
          @toggle-sidebar="historicoAberto = !historicoAberto"
          @new-chat="novaConversa"
          @fullscreen="toast.add({ title: t.perguntar.telaCheia, color: 'neutral', icon: 'i-lucide-maximize-2' })"
          @close="aberto = false"
        />
      </div>

      <div class="flex min-h-0 flex-1">
        <Transition enter-active-class="transition duration-200" enter-from-class="-translate-x-2 opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <nav v-if="historicoAberto" class="flex w-44 shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-default p-2" :aria-label="t.perguntar.historico">
            <p class="px-2 pb-1 text-xs font-medium text-muted">{{ t.perguntar.historico }}</p>
            <UButton :label="t.perguntar.conversaAtual" color="neutral" variant="soft" size="sm" class="justify-start" />
            <UButton v-for="c in t.perguntar.conversasAnteriores" :key="c" :label="c" color="neutral" variant="ghost" size="sm" class="justify-start truncate" />
          </nav>
        </Transition>

        <div class="flex min-h-0 min-w-0 flex-1 flex-col">
          <CabecalhoDoBeni
            :beni-state="estadoDoBeni"
            :beni-body-color="TEMA_DO_BENI.bodyColor"
            :beni-body-color-to="TEMA_DO_BENI.bodyColorTo"
            :beni-eyes-color="TEMA_DO_BENI.eyesColor"
            :agent-options="[]"
            :show-agent-selector="false"
          >
            <template #header-center>
              <div class="flex min-w-0 flex-col">
                <span class="text-sm font-semibold text-highlighted">BENI</span>
                <span class="line-clamp-2 text-xs text-muted">{{ !base || base.ia.soValidas ? t.perguntar.soValidas : t.perguntar.todas }}</span>
              </div>
            </template>
          </CabecalhoDoBeni>

          <div class="relative min-h-0 flex-1">
            <div v-if="!mensagens.length" class="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
              <p class="text-sm text-muted">{{ t.perguntar.saudacao(base?.nome ?? null) }}</p>
              <div class="flex flex-col items-center gap-1.5">
                <span class="text-xs text-dimmed">{{ t.perguntar.exemplos }}</span>
                <UButton v-for="ex in EXEMPLOS[base?.id ?? 0] ?? []" :key="ex" :label="ex" size="xs" color="neutral" variant="outline" icon="i-lucide-message-circle-question" @click="enviar(ex)" />
              </div>
            </div>
            <UChatMessages
              v-else
              :messages="mensagens"
              :status="status"
              :assistant="assistente"
              :user="usuario"
              class="h-full w-full min-w-0 overflow-y-auto overflow-x-hidden px-4 py-2"
              auto-scroll
              :ui="{ viewport: 'top-auto bottom-2' }"
            >
              <template #indicator>
                <div class="flex items-center gap-1.5"><UChatShimmer :text="t.perguntar.procurando" class="text-sm" /></div>
              </template>
              <template #content="{ message }">
                <p class="whitespace-pre-wrap text-sm">{{ (message as Mensagem).parts[0]?.text }}</p>
                <div v-if="(message as Mensagem).fontes?.length" class="mt-3 flex flex-col gap-2">
                  <span class="text-xs font-medium text-muted">{{ t.perguntar.fontes }}</span>
                  <div v-for="(f, i) in (message as Mensagem).fontes" :key="f.entrada.id" class="flex flex-col gap-2 rounded-lg border border-default p-3">
                    <div class="flex items-start gap-2">
                      <span class="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">{{ i + 1 }}</span>
                      <div class="min-w-0 flex-1">
                        <p class="text-sm font-medium text-highlighted">{{ f.entrada.titulo }}</p>
                        <p v-if="ondeEsta(f.entrada)" class="text-xs text-muted">{{ ondeEsta(f.entrada) }}</p>
                      </div>
                      <span class="shrink-0 text-xs tabular-nums text-muted">{{ t.perguntar.relevancia(Math.round(f.score * 100)) }}</span>
                    </div>
                    <p class="line-clamp-3 border-l-2 border-primary/40 pl-3 text-xs text-toned">{{ f.trecho }}</p>
                    <UButton :label="t.perguntar.lerInteira" icon="i-lucide-book-open" size="xs" color="neutral" variant="outline" class="self-start" @click="emit('lerInteira', f.entrada)" />
                  </div>
                </div>
              </template>
            </UChatMessages>
          </div>

          <div class="shrink-0 px-3 pb-3">
            <CampoDaPergunta
              v-model="pergunta"
              :placeholder="t.perguntar.ph"
              :status="status"
              :show-file-upload="false"
              :rows="1"
              compact
              @submit="(e: Event) => { e.preventDefault(); enviar() }"
            >
              <template #footer-right>
                <UChatPromptSubmit :status="status" :disabled="!pergunta.trim()" color="primary" size="md" />
              </template>
            </CampoDaPergunta>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>
