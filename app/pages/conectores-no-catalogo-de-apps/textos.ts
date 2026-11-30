/**
 * A copy do protótipo dos conectores no catálogo de Apps, nos 3 idiomas.
 *
 * Tudo o que não é dos conectores foi copiado do código do front em develop
 * (en-space@develop 23ba274c0, 28/11/2026): os i18n de SettingsIntegrationsCatalog,
 * SettingsIntegrationsAppCard, SettingsIntegrationsAppPage, SettingsSignatureProviderCard,
 * GuidedTour e as chaves `integrations.*` e `signatures.*` dos locales. A descrição
 * dos provedores de assinatura vem do en-signature e não é traduzida no produto.
 *
 * O que é proposta: `categorias.conectores`, `conectores`, `acoes.verConector`,
 * `acoes.abrirConector`, `compativelCom`, `pagina.abreEmNovaAba`, `pagina.ondeConfigura`, `status.emBreve`
 * e `pagina.emBreve` (rodada 1); `abas` e `areaConectores` (rodada 2). Textos dos conectores tirados do card do ENSPACE e traduzidos.
 *
 * Regra 33: nenhum texto de interface leva travessão.
 */
import type { Idioma } from '~/composables/useIdioma'

export type SlugDoConector = 'encourt' | 'hubspot' | 'quickbooks' | 'salesforce'
export type SlugDoApp = 'whatsapp_twilio' | 'word_plugin' | 'sendgrid' | 'openai'
export type Capacidade = 'configurator' | 'folders' | 'sync' | 'resend' | 'signing_urls' | 'cancel' | 'no_cancel' | 'webhook_account' | 'webhook_envelope'
export type Categoria = 'mensagem' | 'documentos' | 'emails' | 'ia' | 'conectores'

export interface Textos {
  locale: string
  casca: {
    menuLateral: string, buscar: string, membro: string, modulos: string, configuracoes: string, ajuda: string, trilha: string
    recolherMenu: string, abrirMenu: string, voltar: string, avancar: string, recarregar: string, suporte: string
    notificacoes: string, idioma: string, tema: string, conta: string, favoritar: string
    itens: Record<string, string>
  }
  trilha: { configuracoes: string, integracoes: string, apps: string }
  catalogo: {
    titulo: string, descricao: string, comoFunciona: string, credenciais: string, assinatura: string
    erroCarregar: string, erroDetalhe: string, tentarNovamente: string, vazio: string
  }
  status: { semCredencial: string, instalada: string, naoInstalada: string, legado: string, emBreve: string }
  acoes: {
    gerenciar: string, instalar: string, utilizarPlugin: string, verConector: string
    abrirConector: string, baixarManifesto: string, instalarIntegracao: string
  }
  capacidades: Record<Capacidade, string>
  tipoDeCredencial: Record<'jwt' | 'api_key', string>
  nenhumaCredencial: string
  compativelCom: string
  categorias: Record<Categoria, string>
  apps: Record<SlugDoApp, string>
  conectores: Record<SlugDoConector, { descricao: string, compativel: string }>
  pagina: {
    voltar: string, sobre: string, abreEmNovaAba: string, emBreve: string, ondeConfigura: string
    semPermissao: string
  }
  maquete: { provedor: string, instalar: string, manifesto: string }
  /** PROPOSTA da rodada 2: as 2 abas de Apps e a linha que explica a aba Conectores. */
  abas: { integracoes: string, conectores: string }
  areaConectores: string
}

const pt: Textos = {
  locale: 'pt-BR',
  abas: { integracoes: 'Integrações', conectores: 'Conectores' },
  areaConectores: 'Os conectores ligam o ENSPACE a sistemas de parceiros. A instalação e a configuração de cada um acontecem no site do conector.',
  casca: {
    menuLateral: 'Menu do workspace', buscar: 'Buscar...', membro: 'Membro', modulos: 'Módulos', configuracoes: 'Configurações',
    ajuda: 'Ajuda', trilha: 'Trilha', recolherMenu: 'Recolher o menu', abrirMenu: 'Abrir o menu', voltar: 'Voltar',
    avancar: 'Avançar', recarregar: 'Recarregar', suporte: 'Suporte', notificacoes: 'Notificações', idioma: 'Idioma',
    tema: 'Tema', conta: 'Sua conta', favoritar: 'Favoritar',
    itens: {
      inicio: 'Início', spaceflows: 'Spaceflows', categorias: 'Categorias', tarefas: 'Tarefas', agenda: 'Agenda',
      relatorios: 'Relatórios', knowledge: 'Knowledge', assinaturas: 'Assinaturas', visaoGeral: 'Visão Geral',
      sistema: 'Sistema', estrutura: 'Estrutura', gestaoDeMembros: 'Gestão de Membros', interface: 'Interface',
      emails: 'E-mails', integracoes: 'Integrações', apps: 'Apps', credenciais: 'Credenciais', webhooks: 'Webhooks',
      agentesDeIa: 'Agentes de IA', logs: 'Logs', releases: 'Releases', documentacao: 'Documentação',
    },
  },
  trilha: { configuracoes: 'Configurações', integracoes: 'Integrações', apps: 'apps' },
  catalogo: {
    titulo: 'Integrações',
    descricao: 'Conecte o workspace às plataformas que a sua empresa usa. Abra uma integração para gerenciar as credenciais e a configuração.',
    comoFunciona: 'Como funciona',
    credenciais: 'Credenciais cadastradas',
    assinatura: 'Assinatura eletrônica',
    erroCarregar: 'Não foi possível carregar as integrações.',
    erroDetalhe: 'Request failed with status code 500',
    tentarNovamente: 'Tentar novamente',
    vazio: 'Nenhuma integração disponível.',
  },
  status: { semCredencial: 'Sem credencial', instalada: 'Instalada', naoInstalada: 'Não instalada', legado: 'Legado', emBreve: 'Em breve' },
  acoes: {
    gerenciar: 'Gerenciar', instalar: 'Instalar', utilizarPlugin: 'Utilizar plugin', verConector: 'Ver conector',
    abrirConector: 'Abrir conector', baixarManifesto: 'Baixar manifesto (.xml)', instalarIntegracao: 'Instalar integração',
  },
  capacidades: {
    configurator: 'Configurador', folders: 'Cofres', sync: 'Consulta de status', resend: 'Reenvio de e-mail',
    signing_urls: 'Links de assinatura', cancel: 'Cancela no provedor', no_cancel: 'Cancela só no ENSPACE',
    webhook_account: 'Webhook da conta', webhook_envelope: 'Webhook automático',
  },
  tipoDeCredencial: { jwt: 'JWT', api_key: 'API key' },
  nenhumaCredencial: 'Nenhuma credencial cadastrada',
  compativelCom: 'Compatível com',
  categorias: {
    mensagem: 'Canais de Mensagem', documentos: 'Documentos', emails: 'E-mails', ia: 'Inteligência Artificial', conectores: 'Conectores',
  },
  apps: {
    whatsapp_twilio: 'Twilio é uma empresa americana de comunicação em nuvem com sede em São Francisco, Califórnia, que fornece ferramentas de comunicação programáveis para fazer e receber chamadas telefônicas, enviar e receber mensagens de texto e executar outras funções de comunicação usando suas APIs de serviços da web.',
    word_plugin: 'O Plugin ENSPACE para Word conecta o documento aberto ao ambiente do ENSPACE, levando recursos de automação e criação de modelos diretamente para o Microsoft Word.\nA partir do painel lateral, você pode acessar sua conta, selecionar o workspace e utilizar os recursos já configurados no ENSPACE sem precisar alternar entre sistemas.\nPasso a passo para instalação:\n1. Clique no botão abaixo para baixar o arquivo de manifesto (.xml).\n2. Abra o Microsoft Word e acesse a guia superior "Inserir".\n3. Clique em "Suplementos" (ou "Meus Suplementos").\n4. Selecione a opção "Carregar Meu Suplemento" e envie o arquivo baixado.',
    sendgrid: 'A SendGrid é uma plataforma de destaque na entrega de e-mails, e nossa integração nativa permite que o envio de e-mails diretamente do Enspace utilizando a infraestrutura avançada da SendGrid. Isso inclui a opção de usar o domínio de e-mail da sua empresa como remetente. Com esta integração, você pode gerenciar seus contatos e utilizar templates de e-mail personalizados no Enspace, enquanto a SendGrid se encarrega da entrega confiável e eficiente, assegurando que seus e-mails sejam enviados com alta taxa de sucesso.',
    openai: 'A OpenAI leva a inteligência artificial de ponta para o seu negócio. Com seus avançados modelos de linguagem e soluções inovadoras de IA, a OpenAI pode transformar sua empresa ao fornecer respostas precisas, gerar conteúdo automatizado e muito mais.',
  },
  conectores: {
    encourt: {
      descricao: 'Monitora processos, publicações e intimações dos tribunais e entrega cada captura no ENSPACE, como item de uma categoria ou como execução de um Spaceflow.',
      compativel: 'Tribunais brasileiros e Domicílio Judicial Eletrônico',
    },
    hubspot: {
      descricao: 'Leva o negócio do HubSpot ao ENSPACE como contrato, com empresa, contatos, valores e o PDF do orçamento, e devolve ao negócio o documento assinado, a etapa e o status do contrato.',
      compativel: 'HubSpot (app do Marketplace)',
    },
    quickbooks: {
      descricao: 'Leva orçamentos, faturas, ordens de compra, contas a pagar, clientes e fornecedores do QuickBooks Online ao ENSPACE e devolve ao registro o arquivo assinado, o status e a nota interna.',
      compativel: 'QuickBooks Online',
    },
    salesforce: {
      descricao: 'Leva qualquer objeto do Salesforce ao ENSPACE como contrato, com os registros ligados e os arquivos, e devolve ao registro os campos, o documento assinado e o status do contrato.',
      compativel: 'Salesforce Enterprise, Unlimited, Performance e Developer',
    },
  },
  pagina: {
    voltar: 'Integrações',
    sobre: 'Sobre',
    abreEmNovaAba: 'Abre em uma nova aba',
    ondeConfigura: 'A instalação e a configuração deste conector acontecem no site dele, fora do ENSPACE.',
    emBreve: 'Este conector ainda não está disponível. O botão Abrir conector fica liberado quando ele for lançado.',
    semPermissao: 'Você não tem permissão para alterar esta integração.',
  },
  maquete: {
    provedor: 'A página do provedor não faz parte deste protótipo.',
    instalar: 'O formulário de instalação não faz parte deste protótipo.',
    manifesto: 'No produto, o botão baixa o arquivo manifest.xml.',
  },
}

const en: Textos = {
  locale: 'en',
  abas: { integracoes: 'Integrations', conectores: 'Connectors' },
  areaConectores: 'Connectors link ENSPACE to partner systems. Each one is installed and configured on the connector’s own site.',
  casca: {
    menuLateral: 'Workspace menu', buscar: 'Search...', membro: 'Member', modulos: 'Modules', configuracoes: 'Settings',
    ajuda: 'Help', trilha: 'Breadcrumb', recolherMenu: 'Collapse menu', abrirMenu: 'Open menu', voltar: 'Back',
    avancar: 'Forward', recarregar: 'Reload', suporte: 'Support', notificacoes: 'Notifications', idioma: 'Language',
    tema: 'Theme', conta: 'Your account', favoritar: 'Add to favorites',
    itens: {
      inicio: 'Home', spaceflows: 'Spaceflows', categorias: 'Categories', tarefas: 'Tasks', agenda: 'Calendar',
      relatorios: 'Reports', knowledge: 'Knowledge', assinaturas: 'Signatures', visaoGeral: 'Overview',
      sistema: 'System', estrutura: 'Structure', gestaoDeMembros: 'Member management', interface: 'Interface',
      emails: 'Emails', integracoes: 'Integrations', apps: 'Apps', credenciais: 'Credentials', webhooks: 'Webhooks',
      agentesDeIa: 'AI agents', logs: 'Logs', releases: 'Releases', documentacao: 'Documentation',
    },
  },
  trilha: { configuracoes: 'Settings', integracoes: 'Integrations', apps: 'apps' },
  catalogo: {
    titulo: 'Integrations',
    descricao: 'Connect the workspace to the platforms your company uses. Open an integration to manage its credentials and setup.',
    comoFunciona: 'How it works',
    credenciais: 'Registered credentials',
    assinatura: 'E-signature',
    erroCarregar: 'Could not load the integrations.',
    erroDetalhe: 'Request failed with status code 500',
    tentarNovamente: 'Try again',
    vazio: 'No integration available.',
  },
  status: { semCredencial: 'No credential', instalada: 'Installed', naoInstalada: 'Not installed', legado: 'Legacy', emBreve: 'Coming soon' },
  acoes: {
    gerenciar: 'Manage', instalar: 'Install', utilizarPlugin: 'Use plugin', verConector: 'View connector',
    abrirConector: 'Open connector', baixarManifesto: 'Download manifest (.xml)', instalarIntegracao: 'Install integration',
  },
  capacidades: {
    configurator: 'Configurator', folders: 'Safes', sync: 'Status check', resend: 'Email resend',
    signing_urls: 'Signing links', cancel: 'Cancels on provider', no_cancel: 'Cancels only in ENSPACE',
    webhook_account: 'Account webhook', webhook_envelope: 'Automatic webhook',
  },
  tipoDeCredencial: { jwt: 'JWT', api_key: 'API key' },
  nenhumaCredencial: 'No registered credentials',
  compativelCom: 'Works with',
  categorias: {
    mensagem: 'Message Channels', documentos: 'Documents', emails: 'Emails', ia: 'Artificial Intelligence', conectores: 'Connectors',
  },
  apps: {
    whatsapp_twilio: 'Twilio is an American cloud communications company based in San Francisco, California, that provides programmable communication tools to make and receive phone calls, send and receive text messages, and perform other communication functions using its web service APIs.',
    word_plugin: 'The ENSPACE Word Plugin connects the open document to the ENSPACE environment, bringing automation and template creation tools directly into Microsoft Word.\nFrom the side panel, you can access your account, select a workspace, and use your configured resources without switching systems.\nInstallation steps:\n1. Click the button below to download the manifest file (.xml).\n2. Open Microsoft Word and go to the top "Insert" tab.\n3. Click on "Add-ins" (or "My Add-ins").\n4. Select "Upload My Add-in" and choose the downloaded file.',
    sendgrid: 'SendGrid is a leading email delivery platform, and our native integration allows sending emails directly from Enspace using SendGrid\'s advanced infrastructure. This includes the option to use your company\'s email domain as the sender. With this integration, you can manage your contacts and use custom email templates in Enspace, while SendGrid takes care of reliable and efficient delivery, ensuring your emails are sent with a high success rate.',
    openai: 'OpenAI brings cutting-edge artificial intelligence to your business. With its advanced language models and innovative AI solutions, OpenAI can transform your company by providing accurate answers, generating automated content, and much more.',
  },
  conectores: {
    encourt: {
      descricao: 'Monitors court cases, publications and summons and delivers each capture to ENSPACE, as an item of a category or as a Spaceflow run.',
      compativel: 'Brazilian courts and the Electronic Judicial Domicile',
    },
    hubspot: {
      descricao: 'Brings the HubSpot deal to ENSPACE as a contract, with company, contacts, amounts and the quote PDF, and returns the signed document, the stage and the contract status to the deal.',
      compativel: 'HubSpot (Marketplace app)',
    },
    quickbooks: {
      descricao: 'Brings estimates, invoices, purchase orders, bills, customers and vendors from QuickBooks Online to ENSPACE and returns the signed file, the status and the internal note to the record.',
      compativel: 'QuickBooks Online',
    },
    salesforce: {
      descricao: 'Brings any Salesforce object to ENSPACE as a contract, with the related records and files, and returns the fields, the signed document and the contract status to the record.',
      compativel: 'Salesforce Enterprise, Unlimited, Performance and Developer',
    },
  },
  pagina: {
    voltar: 'Integrations',
    sobre: 'About',
    abreEmNovaAba: 'Opens in a new tab',
    ondeConfigura: 'This connector is installed and configured on its own website, outside ENSPACE.',
    emBreve: 'This connector is not available yet. The Open connector button is enabled when it launches.',
    semPermissao: 'You do not have permission to change this integration.',
  },
  maquete: {
    provedor: 'The provider page is not part of this prototype.',
    instalar: 'The installation form is not part of this prototype.',
    manifesto: 'In the product, the button downloads the manifest.xml file.',
  },
}

const es: Textos = {
  locale: 'es',
  abas: { integracoes: 'Integraciones', conectores: 'Conectores' },
  areaConectores: 'Los conectores vinculan ENSPACE con sistemas de socios. La instalación y la configuración de cada uno se realizan en el sitio del conector.',
  casca: {
    menuLateral: 'Menú del workspace', buscar: 'Buscar...', membro: 'Miembro', modulos: 'Módulos', configuracoes: 'Configuración',
    ajuda: 'Ayuda', trilha: 'Ruta', recolherMenu: 'Contraer el menú', abrirMenu: 'Abrir el menú', voltar: 'Volver',
    avancar: 'Avanzar', recarregar: 'Recargar', suporte: 'Soporte', notificacoes: 'Notificaciones', idioma: 'Idioma',
    tema: 'Tema', conta: 'Su cuenta', favoritar: 'Agregar a favoritos',
    itens: {
      inicio: 'Inicio', spaceflows: 'Spaceflows', categorias: 'Categorías', tarefas: 'Tareas', agenda: 'Agenda',
      relatorios: 'Informes', knowledge: 'Knowledge', assinaturas: 'Firmas', visaoGeral: 'Visión general',
      sistema: 'Sistema', estrutura: 'Estructura', gestaoDeMembros: 'Gestión de miembros', interface: 'Interfaz',
      emails: 'Correos', integracoes: 'Integraciones', apps: 'Apps', credenciais: 'Credenciales', webhooks: 'Webhooks',
      agentesDeIa: 'Agentes de IA', logs: 'Logs', releases: 'Releases', documentacao: 'Documentación',
    },
  },
  trilha: { configuracoes: 'Configuración', integracoes: 'Integraciones', apps: 'apps' },
  catalogo: {
    titulo: 'Integraciones',
    descricao: 'Conecte el workspace a las plataformas que usa su empresa. Abra una integración para gestionar sus credenciales y configuración.',
    comoFunciona: 'Cómo funciona',
    credenciais: 'Credenciales registradas',
    assinatura: 'Firma electrónica',
    erroCarregar: 'No fue posible cargar las integraciones.',
    erroDetalhe: 'Request failed with status code 500',
    tentarNovamente: 'Reintentar',
    vazio: 'No hay integraciones disponibles.',
  },
  status: { semCredencial: 'Sin credencial', instalada: 'Instalada', naoInstalada: 'No instalada', legado: 'Legado', emBreve: 'Próximamente' },
  acoes: {
    gerenciar: 'Gestionar', instalar: 'Instalar', utilizarPlugin: 'Utilizar complemento', verConector: 'Ver conector',
    abrirConector: 'Abrir conector', baixarManifesto: 'Descargar manifiesto (.xml)', instalarIntegracao: 'Instalar integración',
  },
  capacidades: {
    configurator: 'Configurador', folders: 'Cofres', sync: 'Consulta de estado', resend: 'Reenvío de correo',
    signing_urls: 'Enlaces de firma', cancel: 'Cancela en el proveedor', no_cancel: 'Cancela solo en ENSPACE',
    webhook_account: 'Webhook de la cuenta', webhook_envelope: 'Webhook automático',
  },
  tipoDeCredencial: { jwt: 'JWT', api_key: 'API key' },
  nenhumaCredencial: 'Ninguna credencial registrada',
  compativelCom: 'Compatible con',
  categorias: {
    mensagem: 'Canales de Mensajería', documentos: 'Documentos', emails: 'Correos Electrónicos', ia: 'Inteligencia Artificial', conectores: 'Conectores',
  },
  apps: {
    whatsapp_twilio: 'Twilio es una empresa estadounidense de comunicaciones en la nube con sede en San Francisco, California, que proporciona herramientas de comunicación programables para hacer y recibir llamadas telefónicas, enviar y recibir mensajes de texto y realizar otras funciones de comunicación utilizando sus API de servicios web.',
    word_plugin: 'El Plugin ENSPACE para Word conecta el documento abierto con el entorno de ENSPACE, llevando herramientas de automatización y creación de plantillas directamente a Microsoft Word.\nDesde el panel lateral, puede acceder a su cuenta, seleccionar el workspace y utilizar los recursos configurados sin necesidad de cambiar de sistema.\nPaso a paso para la instalación:\n1. Haga clic en el botón de abajo para descargar el archivo de manifiesto (.xml).\n2. Abra Microsoft Word y vaya a la pestaña superior "Insertar".\n3. Haga clic en "Complementos" (o "Mis complementos").\n4. Seleccione la opción "Cargar mi complemento" y elija el archivo descargado.',
    sendgrid: 'SendGrid es una plataforma destacada en la entrega de correos electrónicos, y nuestra integración nativa permite el envío de correos electrónicos directamente desde Enspace utilizando la infraestructura avanzada de SendGrid. Esto incluye la opción de usar el dominio de correo electrónico de su empresa como remitente. Con esta integración, puede gestionar sus contactos y utilizar plantillas de correo electrónico personalizadas en Enspace, mientras SendGrid se encarga de la entrega confiable y eficiente, asegurando que sus correos electrónicos se envíen con una alta tasa de éxito.',
    openai: 'OpenAI lleva la inteligencia artificial de vanguardia a su negocio. Con sus modelos de lenguaje avanzados y soluciones innovadoras de IA, OpenAI puede transformar su empresa al proporcionar respuestas precisas, generar contenido automatizado y mucho más.',
  },
  conectores: {
    encourt: {
      descricao: 'Monitorea procesos, publicaciones y notificaciones de los tribunales y entrega cada captura en ENSPACE, como ítem de una categoría o como ejecución de un Spaceflow.',
      compativel: 'Tribunales brasileños y Domicilio Judicial Electrónico',
    },
    hubspot: {
      descricao: 'Lleva el negocio de HubSpot a ENSPACE como contrato, con empresa, contactos, valores y el PDF del presupuesto, y devuelve al negocio el documento firmado, la etapa y el estado del contrato.',
      compativel: 'HubSpot (app del Marketplace)',
    },
    quickbooks: {
      descricao: 'Lleva presupuestos, facturas, órdenes de compra, cuentas por pagar, clientes y proveedores de QuickBooks Online a ENSPACE y devuelve al registro el archivo firmado, el estado y la nota interna.',
      compativel: 'QuickBooks Online',
    },
    salesforce: {
      descricao: 'Lleva cualquier objeto de Salesforce a ENSPACE como contrato, con los registros vinculados y los archivos, y devuelve al registro los campos, el documento firmado y el estado del contrato.',
      compativel: 'Salesforce Enterprise, Unlimited, Performance y Developer',
    },
  },
  pagina: {
    voltar: 'Integraciones',
    sobre: 'Acerca de',
    abreEmNovaAba: 'Se abre en una nueva pestaña',
    ondeConfigura: 'La instalación y la configuración de este conector se realizan en su propio sitio, fuera de ENSPACE.',
    emBreve: 'Este conector todavía no está disponible. El botón Abrir conector se habilita cuando se lance.',
    semPermissao: 'No tiene permiso para modificar esta integración.',
  },
  maquete: {
    provedor: 'La página del proveedor no forma parte de este prototipo.',
    instalar: 'El formulario de instalación no forma parte de este prototipo.',
    manifesto: 'En el producto, el botón descarga el archivo manifest.xml.',
  },
}

export const textos: Record<Idioma, Textos> = { 'pt-BR': pt, en, es }
