<script setup lang="ts">
/**
 * A tarefa que o modo Manual cria para quem revisa. PROPOSTA.
 *
 * Onde aparece: Tarefas › Rápidas, como as tarefas criadas pelo nó Aprovação. Ao fundo, o quadro reduzido
 * (a cópia inteira do quadro e da gaveta está no protótipo `origem-da-tarefa`). A gaveta segue a do develop:
 * nome, selos, abas Tarefa, Item, Comentários e Logs de Auditoria, e o rodapé de ações.
 *
 * O que muda na gaveta:
 *  1. a aba Tarefa mostra o documento gerado, página por página, com o lugar onde a chancela vai entrar;
 *  2. o rodapé troca "Concluir tarefa" por Recusar (com motivo obrigatório) e Aprovar, ou Chancelar quando a
 *     chancela está ligada no nó;
 *  3. ao chancelar, o ENSPACE converte, junta e aplica a chancela em todas as páginas, e a gaveta mostra o PDF
 *     final e por qual saída o fluxo seguiu; sem chancela, aprovar só registra a decisão;
 *  4. quem revisa e não tem chancela cadastrada vê o aviso e o botão Chancelar desligado.
 */
import type { ConfiguracaoDoDocumento, Pessoa } from './mocks'
import { AGORA, itens } from './mocks'
import type { Textos } from './textos'
import { chancelaLigada, linhasDaTabela, paginasDe, tamanhoDaChancela } from './documento'
import PaginaDoDocumento from './_PaginaDoDocumento.vue'
import Chancela from './_Chancela.vue'

const props = defineProps<{
  t: Textos
  config: ConfiguracaoDoDocumento
  revisor: Pessoa
}>()

const toast = useToast()
const tt = computed(() => props.t.tarefa)
const item = itens[0]!

const aberta = ref(false)
onMounted(() => setTimeout(() => { aberta.value = true }, 400))

type Estado = 'aberta' | 'recusando' | 'aplicando' | 'aprovado' | 'recusado'
const estado = ref<Estado>('aberta')
const motivo = ref('')
const tentouRecusar = ref(false)
const aba = ref('tarefa')
const abas = computed(() => (['tarefa', 'item', 'comentarios', 'logs'] as const).map(v => ({ value: v, label: tt.value.abas[v] })))

const usaChancela = computed(() => chancelaLigada(props.config))
const deQuem = computed(() => props.config.seal.type === 'user' ? props.revisor.nome : 'Jurídico Aurora')
const semChancela = computed(() => usaChancela.value && props.config.seal.type === 'user' && !props.revisor.custom_seal)
const paginas = computed(() => {
  const p = paginasDe({ ...props.config, format: 'pdf' })
  return props.config.merge.enabled ? p : p.filter(x => x !== 'anexo')
})
const tamanho = computed(() => tamanhoDaChancela(props.config))
const canto = computed(() => tt.value.cantos[props.config.seal.position])

const quando = computed(() => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(AGORA))
const vencimento = computed(() => {
  const d = new Date(AGORA)
  d.setDate(d.getDate() + props.config.review.deadline_amount)
  return new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short' }).format(d)
})
const nomeDoArquivo = computed(() => `Contrato ${item.numero_do_contrato} ${item.cliente}.pdf`)

function aprovar() {
  estado.value = 'aplicando'
  setTimeout(() => {
    estado.value = 'aprovado'
    toast.add(usaChancela.value
      ? { title: tt.value.toastChancelado, icon: 'i-lucide-stamp', color: 'success' }
      : { title: tt.value.toastAprovado, icon: 'i-lucide-circle-check', color: 'success' })
  }, usaChancela.value ? 1100 : 500)
}
function confirmarRecusa() {
  tentouRecusar.value = true
  if (!motivo.value.trim()) return
  estado.value = 'recusado'
  toast.add({ title: tt.value.toastRecusado, icon: 'i-lucide-circle-x', color: 'neutral' })
}

function reiniciar() {
  estado.value = 'aberta'
  motivo.value = ''
  tentouRecusar.value = false
  aberta.value = true
}
defineExpose({ reiniciar })
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <!-- Quadro de Tarefas Rápidas, reduzido (ao fundo, não está em discussão) -->
    <div class="flex h-12 shrink-0 items-center gap-3 border-b border-default px-4">
      <UIcon name="i-lucide-clipboard-list" class="size-4 text-muted" />
      <h1 class="text-sm font-semibold text-highlighted">{{ tt.quadro }}</h1>
    </div>
    <div class="grid min-h-0 flex-1 grid-cols-3 gap-4 overflow-hidden bg-elevated/30 p-4">
      <div v-for="(col, ci) in (['aFazer', 'fazendo', 'feito'] as const)" :key="col" class="flex flex-col gap-2">
        <p class="text-xs font-semibold uppercase tracking-wider text-muted">{{ tt.colunas[col] }}</p>
        <button
          v-if="ci === (estado === 'aprovado' || estado === 'recusado' ? 2 : 0)"
          type="button"
          class="rounded-lg border border-primary/40 bg-default p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          @click="aberta = true"
        >
          <span class="block text-sm font-medium text-highlighted">{{ tt.nome(item.reference, usaChancela) }}</span>
          <span class="mt-2 flex flex-wrap gap-1.5">
            <UBadge color="primary" variant="subtle" size="sm" icon="i-lucide-workflow">Spaceflow</UBadge>
            <UBadge color="neutral" variant="outline" size="sm" icon="i-lucide-calendar">{{ vencimento }}</UBadge>
          </span>
        </button>
        <div v-for="o in (ci === 0 ? tt.outras.slice(0, 2) : ci === 1 ? tt.outras.slice(2) : [])" :key="o" class="rounded-lg border border-default bg-default p-3 text-sm text-toned">
          {{ o }}
        </div>
      </div>
    </div>

    <!-- A gaveta da tarefa -->
    <USlideover v-model:open="aberta" :title="tt.nome(item.reference, usaChancela)" :ui="{ content: 'max-w-[min(64rem,100vw)]' }">
      <template #content>
        <div class="flex h-full min-h-0 flex-col">
          <!-- Cabeçalho -->
          <div class="flex items-start gap-3 border-b border-default px-5 py-4">
            <div class="min-w-0 flex-1 space-y-2">
              <h2 class="text-lg font-semibold leading-snug text-highlighted">{{ tt.nome(item.reference, usaChancela) }}</h2>
              <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                <span class="flex items-center gap-1.5"><UIcon name="i-lucide-workflow" class="size-3.5 text-primary" />{{ tt.origem }}</span>
                <span class="flex items-center gap-1.5"><UIcon name="i-lucide-calendar-clock" class="size-3.5" />{{ tt.vencimento }} {{ vencimento }}</span>
                <span class="flex items-center gap-1.5"><UIcon name="i-lucide-user" class="size-3.5" />{{ tt.responsavel }} {{ revisor.nome }}</span>
              </div>
            </div>
            <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="tt.fechar" @click="aberta = false" />
          </div>

          <UTabs v-model="aba" :items="abas" variant="link" :content="false" :ui="{ root: 'shrink-0 gap-0', list: 'w-full bg-muted px-3' }" />

          <!-- Aba Tarefa -->
          <div class="flex min-h-0 flex-1">
            <!-- O documento -->
            <div class="flex min-w-0 flex-1 flex-col bg-elevated/50">
              <div class="flex items-center gap-2 border-b border-default bg-default px-4 py-2">
                <UIcon name="i-lucide-file-text" class="size-4 text-error" />
                <span class="min-w-0 flex-1 truncate text-sm font-medium text-highlighted">{{ nomeDoArquivo }}</span>
                <span class="text-xs text-muted">{{ tt.paginas(paginas.length) }}</span>
                <UButton
                  v-if="config.review.allow_edit && estado === 'aberta'"
                  :label="tt.editar"
                  icon="i-lucide-pencil"
                  color="neutral"
                  variant="outline"
                  size="xs"
                  @click="toast.add({ title: tt.editarToast, icon: 'i-lucide-info' })"
                />
                <UButton :label="tt.baixar" icon="i-lucide-download" color="neutral" variant="outline" size="xs" />
              </div>
              <div class="relative min-h-0 flex-1 overflow-y-auto">
                <div class="flex flex-col items-center gap-5 px-6 py-6">
                  <PaginaDoDocumento
                    v-for="(pg, i) in paginas"
                    :key="pg + i"
                    :tipo="pg"
                    :item="item"
                    :largura="440"
                    :colunas="config.item_list.columns"
                    :linhas="linhasDaTabela(config)"
                    :numero="i + 1"
                    :total="paginas.length"
                    :lugar-da-chancela="usaChancela && !semChancela ? { posicao: config.seal.position, ...tamanho, texto: tt.aChancelaEntraAqui } : null"
                    :chancela="estado === 'aprovado' && usaChancela ? { posicao: config.seal.position, ...tamanho, nome: deQuem, url: config.seal.type === 'single' ? config.seal.image?.url : null } : null"
                  />
                </div>
                <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-200" leave-to-class="opacity-0">
                  <div v-if="estado === 'aplicando'" class="absolute inset-0 flex items-center justify-center bg-default/60 backdrop-blur-[1px]">
                    <span class="flex items-center gap-2 rounded-lg bg-default px-4 py-3 text-sm text-highlighted shadow-lg ring-1 ring-default">
                      <UIcon name="i-lucide-loader-circle" class="size-4 animate-spin text-primary" />{{ usaChancela ? tt.aplicando : tt.registrando }}
                    </span>
                  </div>
                </Transition>
              </div>
            </div>

            <!-- O que quem revisa precisa saber -->
            <aside class="hidden w-80 shrink-0 flex-col gap-5 overflow-y-auto border-l border-default p-4 md:flex">
              <section v-if="config.review.instructions">
                <h3 class="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted">{{ tt.instrucoes }}</h3>
                <p class="text-sm text-default">{{ config.review.instructions }}</p>
              </section>
              <section>
                <h3 class="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted">{{ tt.item }}</h3>
                <ULink as="button" class="flex items-center gap-1.5 text-sm text-primary hover:underline">
                  <UIcon name="i-lucide-box" class="size-4" />{{ item.reference }} · {{ item.cliente }}
                </ULink>
              </section>
              <section v-if="config.merge.enabled">
                <h3 class="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted">{{ tt.juntados }}</h3>
                <p class="flex items-center gap-1.5 text-sm text-default"><UIcon name="i-lucide-paperclip" class="size-4 text-muted" />Proposta comercial aprovada.pdf</p>
              </section>
              <section v-if="usaChancela">
                <h3 class="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted">{{ tt.chancela }}</h3>
                <UAlert v-if="semChancela" color="warning" variant="subtle" icon="i-lucide-triangle-alert" :title="tt.semChancelaTitulo" :description="tt.semChancelaDescricao" />
                <div v-else class="flex items-center gap-3">
                  <span class="size-14 shrink-0"><Chancela :nome="deQuem" :url="config.seal.type === 'single' ? config.seal.image?.url : null" /></span>
                  <p class="text-sm text-default">{{ estado === 'aprovado' ? tt.aplicada : config.seal.type === 'user' ? tt.suaChancela(canto) : tt.chancelaUnica(canto) }}</p>
                </div>
              </section>
            </aside>
          </div>

          <!-- Rodapé: a decisão -->
          <div class="border-t border-default px-5 py-3">
            <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
              <UAlert v-if="estado === 'aprovado'" key="ok" color="success" variant="subtle" :icon="usaChancela ? 'i-lucide-stamp' : 'i-lucide-circle-check'" :description="usaChancela ? tt.chancelado(revisor.nome, quando) : tt.aprovado(revisor.nome, quando)" />
              <div v-else-if="estado === 'recusado'" key="recusado" class="space-y-1">
                <UAlert color="error" variant="subtle" icon="i-lucide-circle-x" :description="tt.recusado(revisor.nome, quando)" />
                <p class="px-1 text-xs text-muted">{{ tt.motivo }}: {{ motivo }}</p>
              </div>
              <div v-else-if="estado === 'recusando'" key="recusando" class="space-y-3">
                <UFormField :label="tt.motivo" required :error="tentouRecusar && !motivo.trim() ? tt.motivoObrigatorio : undefined">
                  <UTextarea v-model="motivo" :placeholder="tt.motivoPlaceholder" :rows="2" autoresize autofocus class="w-full" />
                </UFormField>
                <div class="flex justify-end gap-2">
                  <UButton :label="tt.voltar" color="neutral" variant="ghost" @click="estado = 'aberta'; tentouRecusar = false" />
                  <UButton :label="tt.confirmarRecusa" color="error" icon="i-lucide-circle-x" @click="confirmarRecusa" />
                </div>
              </div>
              <div v-else key="acoes" class="flex items-center justify-end gap-2">
                <UButton :label="tt.recusar" color="error" variant="outline" icon="i-lucide-circle-x" :disabled="estado === 'aplicando'" @click="estado = 'recusando'" />
                <UButton :label="usaChancela ? tt.chancelar : tt.aprovar" :icon="usaChancela ? 'i-lucide-stamp' : 'i-lucide-check'" :loading="estado === 'aplicando'" :disabled="semChancela" @click="aprovar" />
              </div>
            </Transition>
          </div>
        </div>
      </template>
    </USlideover>
  </div>
</template>
