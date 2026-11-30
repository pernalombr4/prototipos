/**
 * O dado do protótipo. Nada sai do navegador.
 *
 * O SDK (`@be-enlighten/enspace-sdk-schemas`) não tem schema de integração nem de
 * provedor de assinatura. Os tipos abaixo espelham o front em develop
 * (en-space@develop 23ba274c0): `Integration` de `src/assets/interfaces/commons.ts`
 * e o que o `SettingsSignatureProviderCard` lê do provedor do en-signature.
 *
 * Valores copiados do develop (workspace de exploração, 30/11/2026): nomes,
 * categorias, logos e os selos dos provedores. Os 4 conectores vêm do card do
 * ENSPACE ("ENCOURT, HubSpot, QuickBooks e Salesforce no catálogo de Apps").
 */
import type { Capacidade, Categoria, SlugDoApp, SlugDoConector } from './textos'

import adobesign from './logos/adobesign.png'
import adobesignDark from './logos/adobesign_dark.png'
import certisign from './logos/certisign.png'
import certisignDark from './logos/certisign_dark.png'
import clicksign from './logos/clicksign.png'
import clicksignDark from './logos/clicksign_dark.png'
import d4sign from './logos/d4sign.png'
import d4signDark from './logos/d4sign_dark.png'
import docusign from './logos/docusign.png'
import docusignDark from './logos/docusign_dark.png'
import encourt from './logos/encourt.svg'
import encourtDark from './logos/encourt_dark.svg'
import hubspot from './logos/hubspot.svg'
import hubspotDark from './logos/hubspot_dark.svg'
import openai from './logos/openai.png'
import openaiDark from './logos/openai_dark.png'
import quickbooks from './logos/quickbooks.svg'
import quickbooksDark from './logos/quickbooks_dark.svg'
import salesforce from './logos/salesforce.svg'
import salesforceDark from './logos/salesforce_dark.svg'
import sendgrid from './logos/sendgrid.png'
import sendgridDark from './logos/sendgrid_dark.png'
import twilio from './logos/whatsapp_twilio.png'
import twilioDark from './logos/whatsapp_twilio_dark.png'
import word from './logos/word_plugin.png'
import wordDark from './logos/word_plugin_dark.png'

export interface Logo { claro: string, escuro: string }

/** Provedor do en-signature, só o que o cartão lê. */
export interface ProvedorDeAssinatura {
  slug: string
  name: string
  description: string
  credential_type: 'jwt' | 'api_key'
  capacidades: { chave: Capacidade, icone: string, aviso: boolean }[]
  logo: Logo
}

/**
 * Integração do bootstrap (`/integrations`), como o front tipa.
 * `category` é a chave de tradução no produto; aqui, a chave do `textos.ts`.
 */
export interface Integracao {
  id: number
  name: string
  slug: SlugDoApp | SlugDoConector
  category: Categoria
  /**
   * A linha "Compatível com" dos conectores sai do `textos.ts` (3 idiomas). No
   * produto, o lugar natural é o `additional_info`, que já existe no tipo: o
   * bootstrap do Word Plugin grava nele a chave `compatibility`.
   */
  /** INVENÇÃO DO PROTÓTIPO: o endereço do conector. Hoje nenhuma integração tem link externo. */
  external_url?: string
  logo: Logo
}

export type TipoDoApp = 'instalavel' | 'plugin' | 'conector'

const cap = (chave: Capacidade, icone: string, aviso = false) => ({ chave, icone, aviso })

export const provedores: ProvedorDeAssinatura[] = [
  {
    slug: 'docusign',
    name: 'DocuSign',
    description: 'DocuSign eSignature (autenticação JWT; webhook Connect por envelope autenticado pelo token do envelope e, se a credencial tiver, pela chave HMAC do Connect da conta)',
    credential_type: 'jwt',
    capacidades: [cap('configurator', 'i-lucide-settings-2'), cap('sync', 'i-lucide-refresh-cw'), cap('resend', 'i-lucide-mail'), cap('cancel', 'i-lucide-ban'), cap('webhook_envelope', 'i-lucide-webhook')],
    logo: { claro: docusign, escuro: docusignDark },
  },
  {
    slug: 'd4sign',
    name: 'D4Sign',
    description: 'D4Sign (tokenAPI + cryptKey; webhook por documento autenticado por token do envelope na URL e, se a conta tiver, Secret Key MAC)',
    credential_type: 'api_key',
    capacidades: [cap('folders', 'i-lucide-vault'), cap('sync', 'i-lucide-refresh-cw'), cap('resend', 'i-lucide-mail'), cap('cancel', 'i-lucide-ban'), cap('webhook_envelope', 'i-lucide-webhook')],
    logo: { claro: d4sign, escuro: d4signDark },
  },
  {
    slug: 'adobesign',
    name: 'Adobe Acrobat Sign',
    description: 'Adobe Acrobat Sign REST v6 (token Bearer; webhook por agreement autenticado pelo token do envelope na URL)',
    credential_type: 'api_key',
    capacidades: [cap('sync', 'i-lucide-refresh-cw'), cap('resend', 'i-lucide-mail'), cap('signing_urls', 'i-lucide-link'), cap('cancel', 'i-lucide-ban'), cap('webhook_envelope', 'i-lucide-webhook')],
    logo: { claro: adobesign, escuro: adobesignDark },
  },
  {
    slug: 'clicksign',
    name: 'ClickSign',
    description: 'ClickSign API v3 (token; webhook por conta, cadastrado no painel com o token do workspace e, se houver, o HMAC SHA256 Secret)',
    credential_type: 'api_key',
    capacidades: [cap('sync', 'i-lucide-refresh-cw'), cap('resend', 'i-lucide-mail'), cap('cancel', 'i-lucide-ban'), cap('webhook_account', 'i-lucide-webhook', true)],
    logo: { claro: clicksign, escuro: clicksignDark },
  },
  {
    slug: 'certisign',
    name: 'CertiSign',
    description: 'Portal de Assinaturas CertiSign (token; webhook por conta, cadastrado no portal com o token do workspace)',
    credential_type: 'api_key',
    capacidades: [cap('no_cancel', 'i-lucide-ban', true), cap('webhook_account', 'i-lucide-webhook', true)],
    logo: { claro: certisign, escuro: certisignDark },
  },
]

export const integracoes: Integracao[] = [
  { id: 2, name: 'Whatsapp Twilio', slug: 'whatsapp_twilio', category: 'mensagem', logo: { claro: twilio, escuro: twilioDark } },
  { id: 9, name: 'Word Plugin', slug: 'word_plugin', category: 'documentos', logo: { claro: word, escuro: wordDark } },
  { id: 5, name: 'Sendgrid', slug: 'sendgrid', category: 'emails', logo: { claro: sendgrid, escuro: sendgridDark } },
  { id: 7, name: 'OpenAI', slug: 'openai', category: 'ia', logo: { claro: openai, escuro: openaiDark } },
  // PROPOSTA: os 4 conectores, na categoria "Conectores". Ids inventados.
  {
    id: 10, name: 'ENCOURT', slug: 'encourt', category: 'conectores', external_url: 'https://www.encourt.io',
    logo: { claro: encourt, escuro: encourtDark },
  },
  {
    id: 11, name: 'HubSpot', slug: 'hubspot', category: 'conectores', external_url: 'https://external.integrations.enspace.io',
    logo: { claro: hubspot, escuro: hubspotDark },
  },
  {
    id: 12, name: 'QuickBooks', slug: 'quickbooks', category: 'conectores', external_url: 'https://quickbooks.connector.enspace.io',
    logo: { claro: quickbooks, escuro: quickbooksDark },
  },
  {
    id: 13, name: 'Salesforce', slug: 'salesforce', category: 'conectores', external_url: 'https://salesforce.connector.enspace.io',
    logo: { claro: salesforce, escuro: salesforceDark },
  },
]

/** O que o workspace de exploração tinha instalado em 30/11/2026: nada. */
export const instaladas: number[] = []

/** Conectores cujo logo depende da aprovação no programa de parceiros (pergunta P2 do card). */
export const conectoresComLogoPendente: SlugDoConector[] = ['salesforce', 'quickbooks']

export function ehConector(slug: string): slug is SlugDoConector {
  return slug === 'encourt' || slug === 'hubspot' || slug === 'quickbooks' || slug === 'salesforce'
}

export function tipoDoApp(i: Integracao): TipoDoApp {
  if (ehConector(i.slug))
    return 'conector'
  return i.slug === 'word_plugin' ? 'plugin' : 'instalavel'
}
