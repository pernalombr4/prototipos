<script setup lang="ts">
/**
 * PROPOSTA. Como a caixa no domínio do escritório recebe: por encaminhamento.
 *
 * O escritório cria, no servidor de e-mail dele, um encaminhamento do endereço da caixa para um endereço do domínio
 * de caixas do ENSPACE. É assim que Twenty, Zendesk e Intercom recebem no domínio do cliente (PESQUISA.md); nenhum
 * pede para apontar o MX do domínio, o que tiraria o e-mail das pessoas do servidor do escritório.
 *
 * Aparece no fim de "Criar Caixa de E-mail" e na etapa do encaminhamento do detalhe da caixa (`semTexto`).
 */
import type { CaixaDeEmail } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, caixa: CaixaDeEmail, semTexto?: boolean }>()

const toast = useToast()
const copiado = ref(false)

async function copiar() {
  try {
    await navigator.clipboard.writeText(props.caixa.encaminharPara ?? '')
  }
  catch {}
  copiado.value = true
  toast.add({ title: props.t.receber.copiado, color: 'success', icon: 'i-lucide-circle-check' })
  setTimeout(() => { copiado.value = false }, 1600)
}

const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)
</script>

<template>
  <div class="flex flex-col gap-3">
    <template v-if="caixa.encaminharPara">
      <p v-if="!semTexto" class="text-sm text-default">{{ t.receber.texto(caixa.email) }}</p>
      <div class="flex flex-wrap items-center gap-2 rounded-md border border-default bg-elevated/50 px-3 py-2">
        <UIcon name="i-lucide-forward" class="size-4 shrink-0 text-muted" />
        <code class="min-w-0 grow basis-48 break-all text-sm text-highlighted">{{ caixa.encaminharPara }}</code>
        <UButton
          :icon="copiado ? 'i-lucide-check' : 'i-lucide-copy'"
          :label="t.receber.copiar"
          color="neutral"
          variant="outline"
          size="xs"
          @click="copiar"
        />
      </div>
      <p v-if="!semTexto" class="text-sm text-muted">{{ t.receber.confirmacao }}</p>
      <p v-if="!semTexto" class="flex items-start gap-2 text-sm" :class="caixa.ultimoRecebido ? 'text-muted' : 'text-warning'">
        <UIcon :name="caixa.ultimoRecebido ? 'i-lucide-circle-check' : 'i-lucide-clock'" class="mt-0.5 size-4 shrink-0" :class="caixa.ultimoRecebido ? 'text-success' : ''" />
        {{ caixa.ultimoRecebido ? t.receber.ultimo(quando(caixa.ultimoRecebido)) : t.receber.nenhum }}
      </p>
    </template>
    <p v-else class="text-sm text-muted">{{ t.receber.ajudaEnspace }}</p>
  </div>
</template>
