<script setup lang="ts">
/**
 * O modal do nó E-mail no Spaceflow.
 *
 * ⚠️ Cópia do develop em 2026-12-08 (prints dev-04 a dev-06): cabeçalho com o ícone e o nome do nó, as faixas
 * ENTRADA e SAÍDA dos lados, e os campos na ordem do produto, cada um com o "?" à direita: Nome do Nó, Provedor,
 * Layout Base, Templates de E-mail, Assunto, Corpo (editor com IA e contagem de palavras), Para (com a ajuda embaixo),
 * CC, BCC, Responder para, Anexos padrão (área de upload) e Anexos. Rodapé: "Modificado", Cancelar e Salvar e fechar.
 *
 * PROPOSTA (só na versão Proposta): a seção "Arquivo do e-mail", depois de Anexos.
 *  - "Gerar arquivo do e-mail": Não gerar (padrão, o nó funciona como hoje), PDF, PNG ou JPEG, com "?" por opção;
 *  - "Nome do arquivo": aceita variável; vazio, leva o assunto e a data do envio;
 *  - o aviso de que, com o arquivo, o nó espera o e-mail sair (hoje ele conclui quando o e-mail entra na fila);
 *  - "Na saída do nó": as variáveis que os próximos nós usam, no formato {id, name, url, mime} do nó Assinatura;
 *  - "Ver exemplo do arquivo": a prévia com os dados de um envio deste fluxo.
 */
import type { Formato } from './mocks'
import { AGORA, emailsIniciais, fluxo, workspace } from './mocks'
import type { Textos } from './textos'
import ArquivoDoEmail from './_ArquivoDoEmail.vue'

export interface ConfiguracaoDoNo {
  nome: string
  assunto: string
  corpo: string
  para: string[]
  cc: string[]
  bcc: string[]
  responder: string[]
  formato: 'nenhum' | Formato
  nomeDoArquivo: string
}

const props = defineProps<{
  t: Textos
  versao: 'hoje' | 'proposta'
  /** Ao abrir, rola até a seção nova. */
  focarArquivo: boolean
}>()

const aberto = defineModel<boolean>('open', { default: false })
const config = defineModel<ConfiguracaoDoNo>('config', { required: true })
const emit = defineEmits<{ salvar: [config: ConfiguracaoDoNo] }>()

/** Rascunho: o modal só grava em Salvar e fechar. */
const rascunho = ref<ConfiguracaoDoNo>(structuredClone(toRaw(config.value)))
const corpoDoModal = ref<HTMLElement | null>(null)
const secaoDoArquivo = ref<HTMLElement | null>(null)

watch(aberto, (a) => {
  if (!a) return
  rascunho.value = structuredClone(toRaw(config.value))
  if (props.focarArquivo && props.versao === 'proposta') {
    setTimeout(() => secaoDoArquivo.value?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350)
  }
})

const modificado = computed(() => JSON.stringify(rascunho.value) !== JSON.stringify(config.value))

const palavras = computed(() => {
  const texto = rascunho.value.corpo.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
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

const itensDeFormato = computed(() => (['nenhum', 'pdf', 'png', 'jpeg'] as const).map(v => ({
  value: v, label: props.t.proposta.opcoes[v]!.rotulo, ajuda: props.t.proposta.opcoes[v]!.ajuda,
})))

/** As variáveis da saída. O nome da chave é sugestão; quem decide é o dev. */
const variaveis = computed(() => {
  const v = props.t.proposta.variaveis
  return [
    { rotulo: v.arquivo, chave: '{{ nodes.email_1.arquivo }}', icone: 'i-lucide-file-down' },
    { rotulo: v.nome, chave: '{{ nodes.email_1.arquivo.name }}', icone: 'i-lucide-text-cursor' },
    { rotulo: v.url, chave: '{{ nodes.email_1.arquivo.url }}', icone: 'i-lucide-link' },
    { rotulo: v.status, chave: '{{ nodes.email_1.status }}', icone: 'i-lucide-circle-check' },
  ]
})

const exemploAberto = ref(false)
const emailDeExemplo = emailsIniciais[0]!

function salvar() {
  config.value = structuredClone(toRaw(rascunho.value))
  emit('salvar', config.value)
  aberto.value = false
}

const campos = computed(() => {
  const m = props.t.modal
  return { nome: m.nomeDoNo, provedor: m.provedor, layout: m.layoutBase, templates: m.templates }
})
</script>

<template>
  <UModal
    v-model:open="aberto"
    :close="{ 'aria-label': t.modal.fechar }"
    :ui="{ content: 'sm:max-w-2xl overflow-visible', body: 'p-0 sm:p-0', header: 'min-h-0 py-3' }"
  >
    <template #title>
      <span class="flex items-center gap-2"><UIcon name="i-lucide-mail" class="size-4 text-muted" />{{ rascunho.nome || t.nos.email.titulo }}</span>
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

      <div ref="corpoDoModal" class="flex max-h-[68vh] flex-col gap-4 overflow-y-auto px-5 py-4">
        <UFormField v-for="(rotulo, chave) in campos" :key="chave" :label="rotulo" :required="chave === 'nome'">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInput v-if="chave === 'nome'" v-model="rascunho.nome" class="w-full" />
          <USelect v-else-if="chave === 'provedor'" model-value="sendgrid" :items="[{ value: 'sendgrid', label: 'SendGrid' }]" class="w-full" />
          <USelect v-else-if="chave === 'layout'" model-value="enspace" :items="[{ value: 'enspace', label: t.modal.layoutEnspace }, { value: 'sem', label: t.modal.semLayout }]" class="w-full" />
          <USelect v-else :placeholder="t.modal.selecione" :items="[]" class="w-full" />
        </UFormField>

        <UFormField :label="t.modal.assunto" required>
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInput v-model="rascunho.assunto" class="w-full" />
        </UFormField>

        <UFormField :label="t.modal.corpo" required>
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <ClientOnly>
            <div class="rounded-md border border-accented bg-default focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/15">
              <UEditor v-slot="{ editor }" v-model="rascunho.corpo" content-type="html" :ui="{ base: 'min-h-28 px-4 py-3 text-sm *:my-1.5 focus:outline-none' }">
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
          <UInputTags v-model="rascunho.para" add-on-blur add-on-paste delimiter="," class="w-full" />
        </UFormField>
        <UFormField :label="t.modal.cc">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInputTags v-model="rascunho.cc" add-on-blur add-on-paste delimiter="," class="w-full" />
        </UFormField>
        <UFormField :label="t.modal.bcc">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInputTags v-model="rascunho.bcc" add-on-blur add-on-paste delimiter="," class="w-full" />
        </UFormField>
        <UFormField :label="t.modal.responder">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInputTags v-model="rascunho.responder" add-on-blur add-on-paste delimiter="," class="w-full" />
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

        <!-- PROPOSTA: a seção Arquivo do e-mail -->
        <section
          v-if="versao === 'proposta'"
          ref="secaoDoArquivo"
          class="flex scroll-mt-4 flex-col gap-4 rounded-lg border border-primary/30 bg-primary/5 p-4"
          :aria-label="t.proposta.secao"
        >
          <div class="flex flex-col gap-1">
            <h3 class="flex items-center gap-2 text-sm font-semibold text-highlighted">
              <UIcon name="i-lucide-file-down" class="size-4 text-primary" />{{ t.proposta.secao }}
              <UBadge color="primary" variant="solid" size="sm">{{ t.proposta.novo }}</UBadge>
            </h3>
            <p class="text-sm text-muted">{{ t.proposta.secaoAjuda }}</p>
          </div>

          <UFormField :label="t.proposta.gerar" :help="t.proposta.opcoes[rascunho.formato]!.ajuda">
            <USelect v-model="rascunho.formato" :items="itensDeFormato" class="w-full">
              <template #item-trailing="{ item }">
                <UTooltip :text="(item as { ajuda: string }).ajuda" :content="{ side: 'right' }">
                  <UIcon name="i-lucide-circle-help" class="size-4 text-muted" />
                </UTooltip>
              </template>
            </USelect>
          </UFormField>

          <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="-translate-y-1 opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
            <div v-if="rascunho.formato !== 'nenhum'" class="flex flex-col gap-4">
              <UFormField :label="t.proposta.nome" :help="t.proposta.nomeAjuda">
                <UInput v-model="rascunho.nomeDoArquivo" :placeholder="t.proposta.nomePlaceholder" class="w-full" :ui="{ trailing: 'pe-2' }">
                  <template #trailing>
                    <UBadge color="neutral" variant="subtle" size="sm">.{{ rascunho.formato === 'jpeg' ? 'jpg' : rascunho.formato }}</UBadge>
                  </template>
                </UInput>
              </UFormField>

              <UAlert color="info" variant="subtle" icon="i-lucide-hourglass" :description="t.proposta.espera" />

              <div class="flex flex-col gap-2">
                <span class="text-sm font-medium text-highlighted">{{ t.proposta.saida }}</span>
                <ul class="flex flex-col gap-1.5">
                  <li
                    v-for="(v, i) in variaveis"
                    :key="v.chave"
                    class="flex cursor-grab items-center gap-2 rounded-md border border-default bg-default px-2.5 py-1.5 text-sm transition hover:-translate-y-px hover:border-primary/50 hover:shadow-sm"
                    :style="{ animation: `entrada .3s ease-out ${i * 50}ms backwards` }"
                  >
                    <UIcon name="i-lucide-grip-vertical" class="size-4 text-dimmed" />
                    <UIcon :name="v.icone" class="size-4 text-success" />
                    <span class="text-default">{{ v.rotulo }}</span>
                    <code class="ml-auto truncate rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-toned">{{ v.chave }}</code>
                  </li>
                </ul>
                <p class="text-xs text-muted">{{ t.proposta.saidaAjuda }}</p>
              </div>

              <UButton :label="t.proposta.previa" icon="i-lucide-eye" color="neutral" variant="outline" class="self-start" @click="exemploAberto = true" />
            </div>
          </Transition>
        </section>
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

  <!-- PROPOSTA: o exemplo do arquivo -->
  <UModal v-model:open="exemploAberto" :title="t.proposta.exemploTitulo" :description="t.proposta.exemploAjuda" :ui="{ content: 'sm:max-w-2xl' }">
    <template #body>
      <div class="max-h-[65vh] overflow-y-auto rounded-md bg-elevated/60 p-4">
        <ArquivoDoEmail
          :t="t"
          :email="emailDeExemplo"
          :formato="rascunho.formato === 'nenhum' ? 'pdf' : rascunho.formato"
          :workspace="workspace.nome"
          :gerado-por="t.arquivo.peloFluxo(fluxo.nome)"
          :gerado-em="AGORA"
        />
      </div>
    </template>
  </UModal>
</template>
