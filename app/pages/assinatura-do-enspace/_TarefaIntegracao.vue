<script setup lang="ts">
/**
 * A tarefa Integração do fluxo da categoria, com a Assinatura ENSPACE.
 *
 * A casca segue o protótipo do módulo (cópia do print do QA de 18/11/2026): "#<n> - Integração", abas Tarefa, Item e
 * Histórico, Detalhes da Tarefa e o bloco "Integração: <provedor>". PROPOSTA desta demanda:
 * - o bloco lista cada pessoa com o status e a verificação, e "Lembrar" só para quem está na vez;
 * - a tarefa conclui sozinha quando todos assinam, e o PDF assinado vai para o item. "Concluir Tarefa" sai: não há
 *   portal externo para conferir;
 * - o bloco leva ao envelope no módulo (B9 do protótipo do módulo).
 */
import { ENVELOPE } from './mocks'
import { assinados, envelopePorId } from './estado'
import { corDoParticipante, iconeDaVerificacao } from './cores'
import { dataHora } from './formato'
import type { Textos } from './textos'
import LogoDoProvedor from './_LogoDoProvedor.vue'

const props = defineProps<{ t: Textos }>()
const emit = defineEmits<{ envelope: [number], item: [] }>()
const tt = computed(() => props.t.tarefa)
const dh = (iso: string) => dataHora(iso, props.t.locale)
const toast = useToast()

const env = computed(() => envelopePorId(ENVELOPE.fornecimentoFerro)!)
const concluida = computed(() => env.value.status === 'completed')
const emErro = computed(() => ['rejected', 'canceled', 'expired'].includes(env.value.status))
const status = computed(() => (concluida.value ? 'concluida' : emErro.value ? 'erro' : 'andamento'))
const corStatus = computed(() => (concluida.value ? 'success' as const : emErro.value ? 'error' as const : 'warning' as const))
const naVez = computed(() => env.value.participantes.filter(p => p.status === 'sent' || p.status === 'opened'))

const aba = ref('tarefa')
const abas = computed(() => [
  { value: 'tarefa', label: tt.value.abas.tarefa },
  { value: 'item', label: tt.value.abas.item },
  { value: 'historico', label: tt.value.abas.historico },
])

const lembrando = ref<number | null>(null)
async function lembrar(id: number, nome: string) {
  lembrando.value = id
  await new Promise(r => setTimeout(r, 600))
  lembrando.value = null
  toast.add({ title: tt.value.lembrete, description: tt.value.lembreteDesc(nome), icon: 'i-lucide-mail', color: 'success' })
}

const historico = computed(() => {
  const e = env.value
  const h = [
    { icone: 'i-lucide-circle-plus', texto: tt.value.historico.criada, em: e.created_at },
    { icone: 'i-lucide-send', texto: tt.value.historico.enviado(e.participantes.length), em: e.created_at },
    ...e.participantes.filter(p => p.status === 'signed').map(p => ({ icone: 'i-lucide-pen-line', texto: tt.value.historico.assinou(p.nome), em: p.em! })),
    ...(concluida.value ? [{ icone: 'i-lucide-circle-check', texto: tt.value.historico.concluida, em: e.completed_at! }] : []),
  ]
  return h.sort((a, b) => b.em.localeCompare(a.em))
})
</script>

<template>
  <div class="min-h-0 flex-1 overflow-y-auto">
    <div class="mx-auto max-w-3xl space-y-4 px-6 py-5">
      <div class="flex flex-wrap items-center gap-2">
        <h1 class="text-lg font-semibold text-highlighted">{{ tt.titulo(2291) }}</h1>
        <UBadge :key="status" :label="tt.status[status]" :color="corStatus" variant="soft" class="animate-[entrada_.3s_ease-out_both]" />
      </div>
      <UTabs v-model="aba" :items="abas" :content="false" variant="link" size="sm" />

      <template v-if="aba === 'tarefa'">
        <section class="rounded-lg border border-default bg-default">
          <h2 class="border-b border-default px-4 py-3 text-sm font-semibold text-highlighted">{{ tt.detalhes }}</h2>
          <dl class="grid grid-cols-3 gap-3 px-4 py-3 text-sm">
            <div><dt class="text-xs text-muted">{{ tt.criada }}</dt><dd class="tabular-nums text-toned">{{ dh(env.created_at) }}</dd></div>
            <div><dt class="text-xs text-muted">{{ tt.vencimento }}</dt><dd class="tabular-nums text-toned">{{ dh(env.expires_at) }}</dd></div>
            <div><dt class="text-xs text-muted">{{ tt.etapa }}</dt><dd class="text-toned">Assinatura do contrato</dd></div>
          </dl>
        </section>

        <section class="rounded-lg border border-default bg-default">
          <header class="flex flex-wrap items-center gap-3 border-b border-default px-4 py-3">
            <h2 class="flex-1 text-sm font-semibold text-highlighted">{{ tt.bloco(t.provedor.titulo) }}</h2>
            <LogoDoProvedor id="enspace" tamanho="sm" />
          </header>
          <div class="space-y-3 px-4 py-3">
            <p class="text-sm text-muted">{{ tt.automatica }}</p>
            <ul class="divide-y divide-default overflow-hidden rounded-md border border-default">
              <li v-for="p in env.participantes" :key="p.id" class="flex flex-wrap items-center gap-3 px-3 py-2.5">
                <span class="w-6 text-center text-xs font-medium tabular-nums text-muted">{{ p.ordem }}</span>
                <span class="min-w-0 flex-1">
                  <span class="block text-sm font-medium text-highlighted">{{ p.nome }}</span>
                  <span class="flex items-center gap-1.5 text-xs text-muted">
                    {{ p.email }}
                    <UIcon v-for="v in p.verificacao" :key="v" :name="iconeDaVerificacao[v]!" class="size-3.5" :title="t.verificacoes[v]!.nome" />
                  </span>
                </span>
                <UBadge :key="p.status" :label="t.statusParticipante[p.status]" :color="corDoParticipante[p.status]" variant="soft" size="sm" class="animate-[entrada_.3s_ease-out_both]" />
                <UButton
                  v-if="naVez.some(x => x.id === p.id)"
                  :label="tt.lembrar"
                  icon="i-lucide-bell"
                  color="neutral"
                  variant="outline"
                  size="xs"
                  :loading="lembrando === p.id"
                  @click="lembrar(p.id, p.nome)"
                />
              </li>
            </ul>
            <UProgress :model-value="assinados(env)" :max="env.participantes.length" size="sm" />

            <div v-if="concluida" class="flex flex-wrap items-center gap-3 rounded-md border border-success/30 bg-success/5 px-3 py-2.5 animate-[entrada_.3s_ease-out_both]">
              <UIcon name="i-lucide-file-check" class="size-4 text-success" />
              <span class="min-w-0 flex-1">
                <span class="block text-sm font-medium text-highlighted">{{ tt.assinado }}</span>
                <span class="block text-xs text-muted">{{ tt.anexado }}</span>
              </span>
              <UButton :label="tt.verAssinado" icon="i-lucide-file-text" color="neutral" variant="outline" size="xs" @click="emit('envelope', env.id)" />
            </div>

            <button
              type="button"
              class="group flex w-full items-center gap-3 rounded-md border border-default px-3 py-2.5 text-left transition-colors hover:border-accented hover:bg-elevated/50"
              @click="emit('envelope', env.id)"
            >
              <UIcon name="i-lucide-signature" class="size-4 text-muted" />
              <span class="min-w-0 flex-1">
                <span class="block text-xs text-muted">{{ tt.envelope }}</span>
                <span class="block truncate text-sm font-medium text-highlighted">{{ env.reference }} · {{ t.status[env.status] }}</span>
              </span>
              <span class="flex items-center gap-1 text-xs font-medium text-primary">{{ tt.abrir }}<UIcon name="i-lucide-arrow-right" class="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
            </button>
          </div>
        </section>
      </template>

      <ol v-else-if="aba === 'historico'" class="space-y-3">
        <li v-for="(h, i) in historico" :key="i" class="flex gap-3 rounded-lg border border-default bg-default px-4 py-3">
          <UIcon :name="h.icone" class="mt-0.5 size-4 shrink-0" :class="h.icone.includes('check') ? 'text-success' : 'text-muted'" />
          <div class="min-w-0">
            <p class="text-sm font-medium text-highlighted">{{ h.texto }}</p>
            <p class="text-xs tabular-nums text-muted">{{ dh(h.em) }}</p>
          </div>
        </li>
      </ol>

      <UEmpty v-else icon="i-lucide-construction" :title="t.geral.foraDoEscopo" :description="t.geral.foraDoEscopoDesc" variant="naked" />
    </div>
  </div>
</template>
