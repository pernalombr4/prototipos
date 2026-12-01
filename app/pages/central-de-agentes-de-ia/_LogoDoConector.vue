<script setup lang="ts">
/**
 * A logo oficial do conector (pedido da redatora em 2026-12-01).
 *
 * Assinadores e SendGrid: os mesmos arquivos da tela de Integrações do
 * develop, com a versão clara e a escura; aqui só sem a margem transparente e
 * com 96 px de altura. WhatsApp: no produto, a integração mostra a logo da
 * Twilio, que é o provedor; o conector do agente fala de WhatsApp, então leva
 * a marca do WhatsApp (Simple Icons) com o nome.
 */
import adobesign from './logos/adobesign.png'
import adobesignEscuro from './logos/adobesign-escuro.png'
import certisign from './logos/certisign.png'
import certisignEscuro from './logos/certisign-escuro.png'
import clicksign from './logos/clicksign.png'
import clicksignEscuro from './logos/clicksign-escuro.png'
import d4sign from './logos/d4sign.png'
import d4signEscuro from './logos/d4sign-escuro.png'
import docusign from './logos/docusign.png'
import docusignEscuro from './logos/docusign-escuro.png'
import sendgrid from './logos/sendgrid.png'
import sendgridEscuro from './logos/sendgrid-escuro.png'

const LOGOS: Record<string, { claro: string, escuro: string }> = {
  adobesign: { claro: adobesign, escuro: adobesignEscuro },
  certisign: { claro: certisign, escuro: certisignEscuro },
  clicksign: { claro: clicksign, escuro: clicksignEscuro },
  d4sign: { claro: d4sign, escuro: d4signEscuro },
  docusign: { claro: docusign, escuro: docusignEscuro },
  sendgrid: { claro: sendgrid, escuro: sendgridEscuro },
}

const props = withDefaults(defineProps<{ id: string, nome: string, icone?: string, tamanho?: 'sm' | 'md' }>(), { icone: 'i-lucide-plug', tamanho: 'md' })
const logo = computed(() => LOGOS[props.id])
const caixa = computed(() => props.tamanho === 'md' ? 'h-7 w-28' : 'h-4 w-16')
</script>

<template>
  <span class="inline-flex shrink-0 items-center" :class="caixa">
    <template v-if="logo">
      <img :src="logo.claro" :alt="nome" class="max-h-full max-w-full object-contain object-left dark:hidden">
      <img :src="logo.escuro" :alt="nome" class="hidden max-h-full max-w-full object-contain object-left dark:block">
    </template>
    <span v-else-if="id === 'whatsapp'" class="inline-flex items-center gap-1 font-semibold text-highlighted" :class="tamanho === 'md' ? 'text-sm' : 'text-[0.625rem]'" role="img" :aria-label="nome">
      <UIcon name="i-simple-icons-whatsapp" class="shrink-0 text-[#25D366]" :class="tamanho === 'md' ? 'size-6' : 'size-3.5'" />
      <span aria-hidden="true">WhatsApp</span>
    </span>
    <UIcon v-else :name="icone" class="text-muted" :class="tamanho === 'md' ? 'size-5' : 'size-4'" />
  </span>
</template>
