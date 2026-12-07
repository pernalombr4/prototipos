<script setup lang="ts">
/**
 * O modal do nó. No develop, clicar no nó abre o modal com a configuração dele; aqui ele mostra os campos que o
 * mock guarda, sem reproduzir o modal de cada tipo (fora do escopo).
 *
 * PROPOSTA:
 *  - "Perguntar ao Beni" (rodada 3: rótulo curto): fecha o modal e abre o chat com o nó anexado (o mesmo chat, não outro);
 *  - no Corpo do e-mail, "Escrever com o Beni": a pessoa diz o que o e-mail deve dizer, o Beni devolve o texto com
 *    os campos do item em destaque, e a pessoa escolhe Usar, Gerar outro ou Descartar. Nada entra sem o Usar;
 *  - a pendência (caixa de envio vazia) aparece como erro no campo.
 */
import type { EstadoDoBeni } from './conversa'
import type { No } from './mocks'
import type { Textos } from './textos'
import { caixasDeEnvio, chaveDoNo } from './mocks'

const props = defineProps<{ t: Textos, no: No | null, estado: EstadoDoBeni }>()
const emit = defineEmits<{ perguntar: [id: string], salvar: [id: string, config: Record<string, string>] }>()
const aberto = defineModel<boolean>('open', { default: false })

const m = computed(() => props.t.modalDoNo)
const config = ref<Record<string, string>>({})

const nome = computed(() => props.no ? props.t.nos.nomes[chaveDoNo(props.no)]?.t ?? props.no.data.label : '')
const titulo = computed(() => props.no ? m.value.titulo(props.t.nos.tipos[props.no.type] ?? props.no.type, nome.value) : '')
const ehEmail = computed(() => props.no?.type === 'email')
const camposSimples = computed(() => Object.keys(config.value).filter(k => !ehEmail.value || !['caixa', 'corpo'].includes(k)))

/* ---------- Escrever com o Beni ---------- */
const escrita = ref<'fechada' | 'pedido' | 'gerando' | 'sugestao'>('fechada')
const pedido = ref('')
const versao = ref(0)
const semCredito = computed(() => props.estado === 'semCredito')
const soLeitura = computed(() => props.estado === 'semPermissao')

watch(() => [aberto.value, props.no?.id], () => {
  config.value = { ...(props.no?.data.config ?? {}) }
  escrita.value = 'fechada'
}, { immediate: true })

function abrirEscrita() {
  pedido.value = m.value.pedidoPadrao
  escrita.value = 'pedido'
}
function gerar(outro = false) {
  if (outro) versao.value = (versao.value + 1) % m.value.textos.length
  escrita.value = 'gerando'
  const espera = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : 1300
  setTimeout(() => { if (escrita.value === 'gerando') escrita.value = 'sugestao' }, espera)
}
const partes = computed(() => (m.value.textos[versao.value] ?? '').split(/(\{\{.+?\}\})/g).map(p => ({
  campo: p.startsWith('{{'),
  texto: p.replace(/^\{\{|\}\}$/g, ''),
})))
function usar() {
  config.value.corpo = m.value.textos[versao.value] ?? ''
  escrita.value = 'fechada'
}

function salvar() {
  if (props.no) emit('salvar', props.no.id, { ...config.value })
  aberto.value = false
}
</script>

<template>
  <UModal v-model:open="aberto" :title="titulo" :ui="{ content: 'sm:max-w-2xl' }">
    <template #body>
      <div v-if="no" class="space-y-4">
        <div class="flex items-center gap-2">
          <p class="flex-1 text-xs font-semibold uppercase tracking-wider text-muted">{{ m.configuracao }}</p>
          <!-- PROPOSTA: o botão do nó abre o mesmo chat, com o nó anexado -->
          <UButton
            :label="m.perguntar"
            icon="i-lucide-sparkles"
            size="xs"
            color="primary"
            variant="soft"
            :disabled="semCredito"
            @click="emit('perguntar', no.id); aberto = false"
          />
        </div>

        <UFormField v-if="ehEmail" :label="m.campos.caixa" required :error="!config.caixa ? m.escolhaCaixa : undefined">
          <USelect v-model="config.caixa" :items="caixasDeEnvio" :placeholder="m.escolhaCaixa" class="w-full" :disabled="soLeitura" />
        </UFormField>

        <UFormField v-for="k in camposSimples" :key="k" :label="m.campos[k] ?? k">
          <UInput v-model="config[k]" class="w-full" :disabled="soLeitura" />
        </UFormField>

        <!-- Corpo do e-mail, com o Beni -->
        <UFormField v-if="ehEmail" :label="m.campos.corpo">
          <template #hint>
            <UButton
              v-if="escrita === 'fechada' && !soLeitura"
              :label="semCredito ? m.semCredito : m.escrever"
              icon="i-lucide-sparkles"
              size="xs"
              color="primary"
              variant="soft"
              :disabled="semCredito"
              @click="abrirEscrita"
            />
          </template>

          <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
            <div v-if="escrita !== 'fechada'" class="mb-2 space-y-2 rounded-lg border border-primary/40 bg-primary/5 p-3">
              <template v-if="escrita === 'pedido' || escrita === 'gerando'">
                <label class="block text-xs font-medium text-highlighted" for="pedido-do-email">{{ m.pedidoRotulo }}</label>
                <div class="flex items-start gap-2">
                  <UTextarea id="pedido-do-email" v-model="pedido" :rows="2" autoresize class="min-w-0 flex-1" />
                  <UButton :label="m.gerar" icon="i-lucide-sparkles" size="sm" :loading="escrita === 'gerando'" :disabled="!pedido.trim()" @click="gerar()" />
                </div>
                <p v-if="escrita === 'gerando'" class="flex items-center gap-1.5 text-xs text-muted" role="status">
                  <UIcon name="i-lucide-loader-circle" class="size-3.5 animate-spin" />{{ m.gerando }}
                </p>
              </template>
              <template v-else>
                <p class="flex items-center gap-1.5 text-xs font-semibold text-highlighted">
                  <UIcon name="i-lucide-sparkles" class="size-3.5 text-primary" />{{ m.sugestao }}
                </p>
                <p class="whitespace-pre-line rounded-md border border-default bg-default p-3 text-sm leading-relaxed text-default" :style="{ animation: 'entrada .3s ease-out backwards' }">
                  <template v-for="(p, i) in partes" :key="i">
                    <span v-if="p.campo" class="rounded bg-primary/10 px-1 font-medium text-highlighted">{{ p.texto }}</span>
                    <template v-else>{{ p.texto }}</template>
                  </template>
                </p>
                <p class="text-xs text-muted">{{ m.variaveis }}</p>
                <div class="flex flex-wrap gap-2">
                  <UButton :label="m.usar" icon="i-lucide-check" size="xs" @click="usar" />
                  <UButton :label="m.outro" icon="i-lucide-refresh-cw" size="xs" color="neutral" variant="outline" @click="gerar(true)" />
                  <UButton :label="m.descartar" icon="i-lucide-x" size="xs" color="neutral" variant="ghost" @click="escrita = 'fechada'" />
                </div>
              </template>
            </div>
          </Transition>

          <UTextarea v-model="config.corpo" :placeholder="m.corpoVazio" :rows="6" autoresize class="w-full" :disabled="soLeitura" />
        </UFormField>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="m.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton :label="m.salvar" :disabled="soLeitura" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
