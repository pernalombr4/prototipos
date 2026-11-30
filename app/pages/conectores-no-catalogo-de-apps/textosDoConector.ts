/**
 * Textos da maquete da tela do conector (o site do conector, fora do ENSPACE), nos 3 idiomas.
 *
 * Copiados da tela publicada em 30/11/2026 (`salesforce.connector.enspace.io` e
 * `external.integrations.enspace.io`, print em `evidencias/conector-salesforce-onde-fica.jpg`). A tela do
 * QuickBooks não abre (o domínio aguarda DNS): os textos dela seguem o modelo do HubSpot, com
 * a lista tirada da descrição do card, e estão marcados como INVENÇÃO DO PROTÓTIPO.
 *
 * O que é proposta (tarefa 1 do card): `ambiente` inteiro e `rodapeComAmbiente`.
 * Regra 33: nenhum texto de interface leva travessão.
 */
import type { Idioma } from '~/composables/useIdioma'

export type ConectorComTela = 'hubspot' | 'quickbooks' | 'salesforce'

export interface TextosDoConector {
  lema: [string, string, string]
  titulo: Record<ConectorComTela, string>
  descricao: Record<ConectorComTela, string>
  pode: Record<ConectorComTela, string[]>
  nunca: Record<ConectorComTela, string>
  salesforce: {
    rotulo: string, ajuda: string, producao: string, sandbox: string, dominio: string
    dicaProducao: string, dicaSandbox: string, dicaDominio: string, appProprio: string
  }
  ambiente: {
    rotulo: string, ajuda: string, compartilhado: string, dedicado: string
    dicaCompartilhado: string, dicaDedicado: string, preenchido: string, erro: string
  }
  conectar: Record<ConectorComTela, string>
  rodape: Record<ConectorComTela, string>
  /** {sistema} e {ambiente} trocados na tela. */
  rodapeComAmbiente: string
  documentacao: string
  direitos: string
  maquete: string
}

const pt: TextosDoConector = {
  lema: ['Connect', 'Map', 'Sync'],
  titulo: { hubspot: 'Conecte o HubSpot ao ENSPACE', quickbooks: 'Conecte o QuickBooks ao ENSPACE', salesforce: 'Conecte o Salesforce ao ENSPACE' },
  descricao: {
    hubspot: 'Negócios que chegam à etapa definida viram itens no ENSPACE, com os campos mapeados.',
    quickbooks: 'Orçamentos, faturas e ordens de compra do QuickBooks viram itens no ENSPACE, com os campos mapeados.',
    salesforce: 'Registros do Salesforce viram itens no ENSPACE, com os campos que você escolher, quando o vendedor pedir ou quando uma regra do seu Salesforce mandar.',
  },
  pode: {
    hubspot: ['Ler negócios, funis e etapas', 'Ler empresas, contatos, orçamentos e itens de linha associados', 'Ler os proprietários dos negócios', 'Ser avisado quando um negócio mudar de etapa'],
    quickbooks: ['Ler orçamentos, faturas, ordens de compra e contas a pagar', 'Ler clientes e fornecedores', 'Manter a conexão ativa sem pedir login de novo'],
    salesforce: ['Ler a estrutura da sua org: objetos, campos e relações, inclusive os personalizados', 'Ler os registros enviados e os registros ligados a eles (conta, contatos, orçamentos, arquivos)', 'Manter a conexão ativa sem pedir login de novo'],
  },
  nunca: {
    hubspot: 'Nunca apaga negócios, contatos ou outros registros do HubSpot',
    quickbooks: 'Nunca apaga nada no QuickBooks',
    salesforce: 'Nunca apaga nada no Salesforce',
  },
  salesforce: {
    rotulo: 'Onde fica o seu Salesforce',
    ajuda: 'Produção para a conta normal da empresa (e contas Developer); Sandbox para ambientes de teste; Domínio próprio se a empresa usa um endereço “My Domain”.',
    producao: 'Produção',
    sandbox: 'Sandbox (teste)',
    dominio: 'Domínio próprio',
    dicaProducao: 'Entrar por login.salesforce.com (contas de produção e Developer).',
    dicaSandbox: 'Entrar por test.salesforce.com.',
    dicaDominio: 'Use o endereço “My Domain” da sua empresa.',
    appProprio: 'Sua empresa usa um app de login próprio no Salesforce?',
  },
  ambiente: {
    rotulo: 'Onde fica o seu ENSPACE',
    ajuda: 'Compartilhado para quem entra por be.enspace.io; Dedicado se a sua empresa tem um endereço próprio do ENSPACE.',
    compartilhado: 'Compartilhado',
    dedicado: 'Dedicado',
    dicaCompartilhado: 'Entrar por be.enspace.io.',
    dicaDedicado: 'Use o endereço pelo qual a sua empresa entra no ENSPACE.',
    preenchido: 'Preenchido com o ambiente de onde você veio.',
    erro: 'Informe um endereço do ENSPACE, como suaempresa.enspace.io.',
  },
  conectar: { hubspot: 'Conectar com HubSpot', quickbooks: 'Conectar com QuickBooks', salesforce: 'Conectar com Salesforce' },
  rodape: {
    hubspot: 'Você escolhe a conta no HubSpot e autoriza. Depois, entra com o seu usuário do ENSPACE.',
    quickbooks: 'Você entra no QuickBooks e autoriza. Depois, entra com o seu usuário do ENSPACE.',
    salesforce: 'Você entra no Salesforce e autoriza. Depois, entra com o seu usuário do ENSPACE.',
  },
  rodapeComAmbiente: 'Você entra no {sistema} e autoriza. Depois, entra com o seu usuário do ENSPACE em {ambiente}.',
  documentacao: 'Documentação: como configurar e usar o conector',
  direitos: '© 2026 Enspace. All rights reserved.',
  maquete: 'No conector, o botão abre o login do {sistema} e depois o login do ENSPACE em {ambiente}.',
}

const en: TextosDoConector = {
  lema: ['Connect', 'Map', 'Sync'],
  titulo: { hubspot: 'Connect HubSpot to ENSPACE', quickbooks: 'Connect QuickBooks to ENSPACE', salesforce: 'Connect Salesforce to ENSPACE' },
  descricao: {
    hubspot: 'Deals that reach the chosen stage become items in ENSPACE, with the mapped fields.',
    quickbooks: 'QuickBooks estimates, invoices and purchase orders become items in ENSPACE, with the mapped fields.',
    salesforce: 'Salesforce records become items in ENSPACE, with the fields you choose, when the sales rep asks or when a rule in your Salesforce says so.',
  },
  pode: {
    hubspot: ['Read deals, pipelines and stages', 'Read associated companies, contacts, quotes and line items', 'Read deal owners', 'Be notified when a deal changes stage'],
    quickbooks: ['Read estimates, invoices, purchase orders and bills', 'Read customers and vendors', 'Keep the connection active without asking for login again'],
    salesforce: ['Read your org structure: objects, fields and relationships, including custom ones', 'Read the records sent and the records linked to them (account, contacts, quotes, files)', 'Keep the connection active without asking for login again'],
  },
  nunca: {
    hubspot: 'Never deletes deals, contacts or other HubSpot records',
    quickbooks: 'Never deletes anything in QuickBooks',
    salesforce: 'Never deletes anything in Salesforce',
  },
  salesforce: {
    rotulo: 'Where your Salesforce is',
    ajuda: 'Production for the company’s regular account (and Developer accounts); Sandbox for test environments; Custom domain if the company uses a “My Domain” address.',
    producao: 'Production',
    sandbox: 'Sandbox (test)',
    dominio: 'Custom domain',
    dicaProducao: 'Sign in through login.salesforce.com (production and Developer accounts).',
    dicaSandbox: 'Sign in through test.salesforce.com.',
    dicaDominio: 'Use your company’s “My Domain” address.',
    appProprio: 'Does your company use its own login app in Salesforce?',
  },
  ambiente: {
    rotulo: 'Where your ENSPACE is',
    ajuda: 'Shared if you sign in through be.enspace.io; Dedicated if your company has its own ENSPACE address.',
    compartilhado: 'Shared',
    dedicado: 'Dedicated',
    dicaCompartilhado: 'Sign in through be.enspace.io.',
    dicaDedicado: 'Use the address your company uses to sign in to ENSPACE.',
    preenchido: 'Filled in with the environment you came from.',
    erro: 'Enter an ENSPACE address, such as yourcompany.enspace.io.',
  },
  conectar: { hubspot: 'Connect with HubSpot', quickbooks: 'Connect with QuickBooks', salesforce: 'Connect with Salesforce' },
  rodape: {
    hubspot: 'You choose the HubSpot account and authorize it. Then you sign in with your ENSPACE user.',
    quickbooks: 'You sign in to QuickBooks and authorize it. Then you sign in with your ENSPACE user.',
    salesforce: 'You sign in to Salesforce and authorize it. Then you sign in with your ENSPACE user.',
  },
  rodapeComAmbiente: 'You sign in to {sistema} and authorize it. Then you sign in with your ENSPACE user at {ambiente}.',
  documentacao: 'Documentation: how to set up and use the connector',
  direitos: '© 2026 Enspace. All rights reserved.',
  maquete: 'In the connector, the button opens the {sistema} login and then the ENSPACE login at {ambiente}.',
}

const es: TextosDoConector = {
  lema: ['Connect', 'Map', 'Sync'],
  titulo: { hubspot: 'Conecte HubSpot a ENSPACE', quickbooks: 'Conecte QuickBooks a ENSPACE', salesforce: 'Conecte Salesforce a ENSPACE' },
  descricao: {
    hubspot: 'Los negocios que llegan a la etapa definida se convierten en ítems en ENSPACE, con los campos mapeados.',
    quickbooks: 'Los presupuestos, facturas y órdenes de compra de QuickBooks se convierten en ítems en ENSPACE, con los campos mapeados.',
    salesforce: 'Los registros de Salesforce se convierten en ítems en ENSPACE, con los campos que usted elija, cuando el vendedor lo pida o cuando una regla de su Salesforce lo indique.',
  },
  pode: {
    hubspot: ['Leer negocios, embudos y etapas', 'Leer empresas, contactos, presupuestos y artículos de línea asociados', 'Leer los propietarios de los negocios', 'Recibir aviso cuando un negocio cambie de etapa'],
    quickbooks: ['Leer presupuestos, facturas, órdenes de compra y cuentas por pagar', 'Leer clientes y proveedores', 'Mantener la conexión activa sin pedir inicio de sesión de nuevo'],
    salesforce: ['Leer la estructura de su org: objetos, campos y relaciones, incluidos los personalizados', 'Leer los registros enviados y los registros vinculados a ellos (cuenta, contactos, presupuestos, archivos)', 'Mantener la conexión activa sin pedir inicio de sesión de nuevo'],
  },
  nunca: {
    hubspot: 'Nunca elimina negocios, contactos ni otros registros de HubSpot',
    quickbooks: 'Nunca elimina nada en QuickBooks',
    salesforce: 'Nunca elimina nada en Salesforce',
  },
  salesforce: {
    rotulo: 'Dónde está su Salesforce',
    ajuda: 'Producción para la cuenta habitual de la empresa (y cuentas Developer); Sandbox para entornos de prueba; Dominio propio si la empresa usa una dirección “My Domain”.',
    producao: 'Producción',
    sandbox: 'Sandbox (prueba)',
    dominio: 'Dominio propio',
    dicaProducao: 'Iniciar sesión por login.salesforce.com (cuentas de producción y Developer).',
    dicaSandbox: 'Iniciar sesión por test.salesforce.com.',
    dicaDominio: 'Use la dirección “My Domain” de su empresa.',
    appProprio: '¿Su empresa usa una app de inicio de sesión propia en Salesforce?',
  },
  ambiente: {
    rotulo: 'Dónde está su ENSPACE',
    ajuda: 'Compartido si inicia sesión por be.enspace.io; Dedicado si su empresa tiene una dirección propia de ENSPACE.',
    compartilhado: 'Compartido',
    dedicado: 'Dedicado',
    dicaCompartilhado: 'Iniciar sesión por be.enspace.io.',
    dicaDedicado: 'Use la dirección con la que su empresa inicia sesión en ENSPACE.',
    preenchido: 'Completado con el entorno del que usted vino.',
    erro: 'Ingrese una dirección de ENSPACE, como suempresa.enspace.io.',
  },
  conectar: { hubspot: 'Conectar con HubSpot', quickbooks: 'Conectar con QuickBooks', salesforce: 'Conectar con Salesforce' },
  rodape: {
    hubspot: 'Usted elige la cuenta de HubSpot y autoriza. Después, inicia sesión con su usuario de ENSPACE.',
    quickbooks: 'Usted inicia sesión en QuickBooks y autoriza. Después, inicia sesión con su usuario de ENSPACE.',
    salesforce: 'Usted inicia sesión en Salesforce y autoriza. Después, inicia sesión con su usuario de ENSPACE.',
  },
  rodapeComAmbiente: 'Usted inicia sesión en {sistema} y autoriza. Después, inicia sesión con su usuario de ENSPACE en {ambiente}.',
  documentacao: 'Documentación: cómo configurar y usar el conector',
  direitos: '© 2026 Enspace. All rights reserved.',
  maquete: 'En el conector, el botón abre el inicio de sesión de {sistema} y después el de ENSPACE en {ambiente}.',
}

export const textosDoConector: Record<Idioma, TextosDoConector> = { 'pt-BR': pt, en, es }
