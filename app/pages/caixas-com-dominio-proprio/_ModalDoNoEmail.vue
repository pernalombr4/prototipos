<script setup lang="ts">
/**
 * O modal do nó E-mail no Spaceflow.
 *
 * ⚠️ Cópia do develop feita no protótipo `email-em-arquivo` em 2026-12-08: cabeçalho com o ícone e o nome do nó, as
 * faixas ENTRADA e SAÍDA dos lados, e os campos na ordem do produto, cada um com o "?" à direita: Nome do Nó,
 * Provedor, Layout Base, Templates de E-mail, Assunto, Corpo, Para, CC, BCC, Responder para, Anexos padrão e Anexos.
 * Rodapé: "Modificado", Cancelar e Salvar e fechar. O Provedor mostra "Enspace", como no código da develop (SMTP e
 * Integração aparecem desabilitados lá).
 *
 * PROPOSTA (só na versão Proposta): o campo "Remetente", logo depois de Provedor.
 *  - 1ª opção: o remetente padrão do workspace, com o endereço dele entre parênteses. É o valor de partida;
 *  - depois, as caixas do workspace que estão num domínio do escritório. A caixa do domínio do ENSPACE não aparece:
 *    ela só recebe;
 *  - caixa de domínio pendente ou com falha aparece e pode ser escolhida, com a situação à direita. Escolhida, o
 *    campo fica em alerta e o aviso diz que o nó não envia enquanto o domínio não for verificado.
 */
import type { NoEmail, Remetente } from './mocks'
import { REMETENTE_ENSPACE, caixas, dominioDa, remetentePadrao, situacaoDe } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  versao: 'hoje' | 'proposta'
}>()

const aberto = defineModel<boolean>('open', { default: false })
const config = defineModel<NoEmail>('config', { required: true })
const emit = defineEmits<{ salvar: [config: NoEmail], verDominio: [id: number] }>()

/** Rascunho: o modal só grava em Salvar e fechar. */
const rascunho = ref<NoEmail>(structuredClone(toRaw(config.value)))
const para = ref<string[]>([])
const cc = ref<string[]>([])
const bcc = ref<string[]>([])
const responder = ref<string[]>([])

watch(aberto, (a) => {
  if (!a) return
  rascunho.value = structuredClone(toRaw(config.value))
  para.value = [...rascunho.value.to]
  cc.value = [...(rascunho.value.cc ?? [])]
  bcc.value = [...(rascunho.value.bcc ?? [])]
  responder.value = rascunho.value.replyTo ? [rascunho.value.replyTo] : []
}, { immediate: true })

const modificado = computed(() => JSON.stringify({ ...rascunho.value, to: para.value, cc: cc.value, bcc: bcc.value, replyTo: responder.value[0] ?? '' }) !== JSON.stringify({ ...config.value, replyTo: config.value.replyTo ?? '' }))

const palavras = computed(() => {
  const texto = rascunho.value.body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  return { p: texto ? texto.split(' ').length : 0, c: texto.length }
})

const ferramentas = [
  [{ kind: 'undo', icon: 'i-lucide-undo-2' }, { kind: 'redo', icon: 'i-lucide-redo-2' }],
  [
    { kind: 'mark', mark: 'bold', icon: 'i-lucide-bold' },
    { kind: 'mark', mark: 'italic', icon: 'i-lucide-italic' },
    { kind: 'mark', mark: 'underline', icon: 'i-lucide-underline' },
    { kind: 'mark', mark: 'strike', icon: 'i-lucide-strikethrough' },
    { kind: 'mark', mark: 'code', icon: 'i-lucide-code' },
  ],
] as const

/* ---------- PROPOSTA: Remetente ---------- */

const caixaPadrao = computed(() => caixas.value.find(c => c.id === remetentePadrao.value) ?? null)
const enderecoPadrao = computed(() => caixaPadrao.value?.email ?? REMETENTE_ENSPACE)

const itensDeRemetente = computed(() => {
  const r = props.t.modal.proposta
  const doEscritorio = caixas.value.filter(c => c.dominioId !== null)
  return [
    [
      { type: 'label' as const, label: r.grupoPadrao },
      { value: 'padrao' as Remetente, label: r.usarPadrao(enderecoPadrao.value), icon: 'i-lucide-star' },
    ],
    [
      { type: 'label' as const, label: r.grupoCaixas },
      ...doEscritorio.map(c => ({ value: c.id as Remetente, label: `${c.name} <${c.email}>`, icon: 'i-lucide-inbox', situacao: situacaoDe(c) })),
    ],
  ]
})

/** A caixa que vale para o nó: a escolhida ou a do padrão. */
const caixaEfetiva = computed(() => rascunho.value.sender === 'padrao' ? caixaPadrao.value : caixas.value.find(c => c.id === rascunho.value.sender) ?? null)
const dominioBloqueado = computed(() => {
  const c = caixaEfetiva.value
  if (!c) return null
  const s = situacaoDe(c)
  return s === 'pendente' || s === 'falhou' ? dominioDa(c) : null
})

function salvar() {
  config.value = { ...structuredClone(toRaw(rascunho.value)), to: [...para.value], cc: [...cc.value], bcc: [...bcc.value], replyTo: responder.value[0] ?? '' }
  emit('salvar', config.value)
  aberto.value = false
}

function verDominio() {
  if (!dominioBloqueado.value) return
  emit('verDominio', dominioBloqueado.value.id)
}

const campos = computed(() => {
  const m = props.t.modal
  return { nome: m.nomeDoNo, provedor: m.provedor }
})
const camposDepois = computed(() => {
  const m = props.t.modal
  return { layout: m.layoutBase, templates: m.templates }
})
</script>

<template>
  <UModal
    v-model:open="aberto"
    :close="{ 'aria-label': t.modal.fechar }"
    :ui="{ content: 'sm:max-w-2xl overflow-visible', body: 'p-0 sm:p-0', header: 'min-h-0 py-3' }"
  >
    <template #title>
      <span class="flex items-center gap-2"><UIcon name="i-lucide-mail" class="size-4 text-muted" />{{ rascunho.label || t.nos.email.titulo }}</span>
    </template>
    <template #description><span class="sr-only">{{ t.nos.email.descricao }}</span></template>

    <template #body>
      <!-- Faixas ENTRADA e SAÍDA (cópia do develop) -->
      <span class="pointer-events-none absolute -left-9 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-primary sm:flex" aria-hidden="true">
        <UIcon name="i-lucide-arrow-right-to-line" class="size-4" /><span class="[writing-mode:vertical-rl] rotate-180">{{ t.modal.entrada }}</span>
      </span>
      <span class="pointer-events-none absolute -right-9 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-success sm:flex" aria-hidden="true">
        <UIcon name="i-lucide-arrow-right-from-line" class="size-4" /><span class="[writing-mode:vertical-rl]">{{ t.modal.saida }}</span>
      </span>

      <div class="flex max-h-[68vh] flex-col gap-4 overflow-y-auto px-5 py-4">
        <UFormField v-for="(rotulo, chave) in campos" :key="chave" :label="rotulo" :required="chave === 'nome'">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInput v-if="chave === 'nome'" v-model="rascunho.label" class="w-full" />
          <USelect v-else model-value="enspace" :items="[{ value: 'enspace', label: 'Enspace' }, { value: 'smtp', label: 'SMTP', disabled: true }, { value: 'integration', label: 'Integration', disabled: true }]" class="w-full" />
        </UFormField>

        <!-- PROPOSTA: Remetente -->
        <UFormField v-if="versao === 'proposta'" :label="t.modal.proposta.remetente" :help="dominioBloqueado ? undefined : t.modal.proposta.remetenteAjuda">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <USelect
            v-model="rascunho.sender"
            :items="itensDeRemetente"
            :color="dominioBloqueado ? 'warning' : 'primary'"
            :highlight="!!dominioBloqueado"
            class="w-full"
            :ui="{ content: 'min-w-fit' }"
          >
            <template #item-trailing="{ item }">
              <UBadge
                v-if="(item as { situacao?: string }).situacao === 'pendente' || (item as { situacao?: string }).situacao === 'falhou'"
                :color="(item as { situacao?: string }).situacao === 'falhou' ? 'error' : 'warning'"
                variant="subtle"
                size="sm"
              >
                {{ t.modal.proposta.situacao[(item as { situacao: string }).situacao] }}
              </UBadge>
            </template>
          </USelect>
          <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="-translate-y-1 opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
            <UAlert
              v-if="dominioBloqueado"
              class="mt-2"
              color="warning"
              variant="subtle"
              icon="i-lucide-triangle-alert"
              :title="t.modal.proposta.avisoTitulo(dominioBloqueado.dominio)"
              :description="rascunho.sender === 'padrao' ? t.modal.proposta.avisoPadrao : t.modal.proposta.avisoTexto"
              :actions="[{ label: t.modal.proposta.verDominio, color: 'warning', variant: 'outline', icon: 'i-lucide-globe', onClick: verDominio }]"
            />
          </Transition>
        </UFormField>

        <UFormField v-for="(rotulo, chave) in camposDepois" :key="chave" :label="rotulo">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <USelect v-if="chave === 'layout'" model-value="enspace" :items="[{ value: 'enspace', label: t.modal.layoutEnspace }, { value: 'sem', label: t.modal.semLayout }]" class="w-full" />
          <USelect v-else :placeholder="t.modal.selecione" :items="[]" class="w-full" />
        </UFormField>

        <UFormField :label="t.modal.assunto" required>
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInput v-model="rascunho.subject" class="w-full" />
        </UFormField>

        <UFormField :label="t.modal.corpo" required>
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <ClientOnly>
            <div class="rounded-md border border-accented bg-default focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/15">
              <UEditor v-slot="{ editor }" v-model="rascunho.body" content-type="html" :ui="{ base: 'min-h-28 px-4 py-3 text-sm *:my-1.5 focus:outline-none' }">
                <div class="flex items-center gap-1 border-b border-default px-1 py-0.5">
                  <UButton icon="i-lucide-sparkles" label="IA" color="neutral" variant="ghost" size="xs" />
                  <UEditorToolbar :editor="editor" :items="ferramentas as any" size="xs" />
                </div>
              </UEditor>
              <p class="px-3 pb-2 text-right text-xs text-muted">{{ t.modal.palavras(palavras.p, palavras.c) }}</p>
            </div>
            <template #fallback><USkeleton class="h-40 w-full" /></template>
          </ClientOnly>
        </UFormField>

        <UFormField :label="t.modal.para" :help="t.modal.paraAjuda" required>
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInputTags v-model="para" add-on-blur add-on-paste delimiter="," class="w-full" />
        </UFormField>
        <UFormField :label="t.modal.cc">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInputTags v-model="cc" add-on-blur add-on-paste delimiter="," class="w-full" />
        </UFormField>
        <UFormField :label="t.modal.bcc">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInputTags v-model="bcc" add-on-blur add-on-paste delimiter="," class="w-full" />
        </UFormField>
        <USwitch v-if="versao === 'proposta'" v-model="rascunho.respostasNoItem" :label="t.modal.proposta.respostasNoItem" :description="t.modal.proposta.respostasNoItemAjuda" />
        <UFormField :label="t.modal.responder">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInput v-if="versao === 'proposta' && rascunho.respostasNoItem" :model-value="t.modal.proposta.enderecoDoItem" icon="i-lucide-inbox" disabled class="w-full" />
          <UInputTags v-else v-model="responder" add-on-blur add-on-paste delimiter="," class="w-full" />
        </UFormField>

        <UFormField :label="t.modal.anexosPadrao">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <div class="flex flex-col items-center gap-1 rounded-md border border-dashed border-accented px-4 py-8 text-center transition-colors hover:border-primary/50">
            <UIcon name="i-lucide-cloud-upload" class="size-5 text-muted" />
            <span class="text-sm font-medium text-highlighted">{{ t.modal.upload }}</span>
            <span class="text-sm text-muted">{{ t.modal.uploadAjuda }}</span>
          </div>
        </UFormField>
        <UFormField :label="t.modal.anexos">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInput class="w-full" />
        </UFormField>

      </div>
    </template>

    <template #footer>
      <div class="flex w-full items-center gap-2">
        <span v-if="modificado" class="flex items-center gap-1.5 text-sm text-warning"><span class="size-1.5 rounded-full bg-warning" />{{ t.modal.modificado }}</span>
        <UButton class="ml-auto" :label="t.modal.cancelar" color="neutral" variant="outline" @click="aberto = false" />
        <UButton :label="t.modal.salvarEFechar" icon="i-lucide-check" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
