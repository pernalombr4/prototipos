/**
 * A copy do protótipo Origem da tarefa nos 3 idiomas do ENSPACE.
 *
 * Regra 33: nenhum texto de interface leva travessão.
 * Marcadores entre chaves ({fluxo}, {data}) são trocados na tela.
 */
import type { Idioma } from '~/composables/useIdioma'

export interface Textos {
  casca: {
    menuLateral: string
    buscar: string
    membro: string
    modulos: string
    configuracoes: string
    ajuda: string
    trilha: string
    recolherMenu: string
    abrirMenu: string
    voltar: string
    avancar: string
    recarregar: string
    suporte: string
    notificacoes: string
    idioma: string
    tema: string
    conta: string
    itens: Record<string, string>
  }

  workspace: string
  trilhaTarefas: string
  trilhaRapidas: string
  trilhaSpaceflows: string
  trilhaExecucoes: string

  quadro: {
    aba: string
    visualizar: string
    buscar: string
    origem: string
    todas: string
    manuais: string
    grupoFluxos: string
    colunas: Record<'pending' | 'working' | 'blocked' | 'completed', string>
    nenhumResultado: string
    mostrando: string
    criadaPeloFluxo: string
    criadaAMao: string
  }


  /* a barra do quadro e os Filtros por campo (cópia do develop) */
  barra: {
    criadoEm: string
    todoPeriodo: string
    novaTarefa: string
    exportar: string
    colunas: string
    arquivadas: string
    lixeira: string
    filtrosPorCampo: string
    filtrosDescricao: string
    campos: string[]
    fluxoDeOrigem: string
    porPagina: string
    limpar: string
  }

  /* a sidebar de detalhes da tarefa (cópia do develop, com os itens da proposta) */
  sidebar: {
    tarefa: string
    detalhes: string
    id: string
    ticket: string
    responsavel: string
    vencimento: string
    prazoFinal: string
    concluidaEm: string
    criadoEm: string
    atualizadoEm: string
    fluxo: string
    execucao: string
    etapa: string
    expandir: string
    recolher: string
    copiar: string
    apagado: string
  }

  form: {
    colaboradores: string
    prioridade: string
    datas: string
    porFavorSelecione: string
    abaItem: string
    palavras: string
  }

  vazio: { titulo: string, descricao: string, limpar: string }
  erro: { titulo: string, descricao: string, tentar: string }

  status: Record<'pending' | 'working' | 'blocked' | 'completed', string>
  prioridade: Record<'low' | 'normal' | 'high' | 'urgent', string>

  painel: {
    abaTarefa: string
    abaComentarios: string
    abaLogs: string
    vencimento: string
    referencia: string
    detalhes: string
    nome: string
    descricao: string
    responsavel: string
    salvar: string
    guardar: string
    concluir: string
    fechar: string
    atrasada: string
    semComentarios: string
  }

  origem: {
    titulo: string
    criadaPeloFluxo: string
    abrirFluxo: string
    execucao: string
    execucaoDe: string
    verExecucao: string
    estados: Record<'working' | 'completed' | 'error' | 'fora-do-historico', string>
    etapa: string
    item: string
    disparo: string
    gatilhos: { manual: string, itemCriado: string, itemMovido: string, agendado: string }
    aguardando: string
    erroDepois: string
    semAcessoRotulo: string
    semAcesso: string
    apagadoRotulo: string
    apagado: string
    foraDoHistorico: string
    copiarCodigo: string
    codigoCopiado: string
    manualTitulo: string
    manual: string
    abreEm: string
  }

  logs: {
    fluxoCriou: string
    execucaoDe: string
    criouHoje: string
    viaWorkflow: string
    criou: string
    mudouStatus: string
    concluiu: string
    agora: string
  }

  execucao: {
    abaFluxo: string
    abaDetalhes: string
    abaComentarios: string
    abaLogs: string
    nosExecutados: string
    caminhoExecutado: string
    naoExecutado: string
    iniciadoEm: string
    atualizadoEm: string
    tarefaCriada: string
    abrirTarefa: string
    responsavel: string
    statusDaTarefa: string
    conexoes: string
    configuracao: string
    jsonEntrada: string
    jsonSaida: string
    noEstados: Record<'completed' | 'working' | 'pending', string>
    voltarParaTarefas: string
    tarefaApagada: string
  }
}

export const textos: Record<Idioma, Textos> = {
  'pt-BR': {
    casca: {
      menuLateral: 'Menu do workspace',
      buscar: 'Buscar...',
      membro: 'Membro',
      modulos: 'Módulos',
      configuracoes: 'Configurações',
      ajuda: 'Ajuda',
      trilha: 'Trilha',
      recolherMenu: 'Recolher o menu',
      abrirMenu: 'Abrir o menu',
      voltar: 'Voltar',
      avancar: 'Avançar',
      recarregar: 'Recarregar',
      suporte: 'Suporte',
      notificacoes: 'Notificações',
      idioma: 'Idioma',
      tema: 'Tema',
      conta: 'Sua conta',
      itens: {
        inicio: 'Início', spaceflows: 'Spaceflows', categorias: 'Categorias',
        tarefas: 'Tarefas', agendadas: 'Agendadas', rapidas: 'Rápidas',
        agenda: 'Agenda', relatorios: 'Relatórios', knowledge: 'Knowledge',
        assinaturas: 'Assinaturas', visaoGeral: 'Visão Geral',
        sistema: 'Sistema', estrutura: 'Estrutura', gestaoDeMembros: 'Gestão de Membros',
        interface: 'Interface', emails: 'E-mails', integracoes: 'Integrações',
        agentesDeIa: 'Agentes de IA', logs: 'Logs',
        releases: 'Releases', documentacao: 'Documentação',
      },
    },

    workspace: 'Atendimento',
    trilhaTarefas: 'Tarefas',
    trilhaRapidas: 'Rápidas',
    trilhaSpaceflows: 'Spaceflows',
    trilhaExecucoes: 'Execuções',

    quadro: {
      aba: 'Tarefas Rápidas',
      visualizar: 'Visualizar',
      buscar: 'Pesquisar tarefas...',
      origem: 'Origem',
      todas: 'Todas as origens',
      manuais: 'Criadas à mão',
      grupoFluxos: 'Criadas por fluxo',
      colunas: { pending: 'Pendente', working: 'Em andamento', blocked: 'Bloqueada', completed: 'Concluída' },
      nenhumResultado: 'Nenhum Resultado',
      mostrando: 'Mostrando 1 a {n} de {n} resultados',
      criadaPeloFluxo: 'Criada pelo fluxo {fluxo}',
      criadaAMao: 'Criada à mão',
    },

    barra: {
      criadoEm: 'Criado em',
      todoPeriodo: 'Todo o período',
      novaTarefa: 'Nova tarefa',
      exportar: 'Exportar',
      colunas: 'Colunas',
      arquivadas: 'Arquivadas',
      lixeira: 'Lixeira',
      filtrosPorCampo: 'Filtros por campo',
      filtrosDescricao: 'Os mesmos filtros da tabela: refinam quais tarefas aparecem no quadro.',
      campos: ['Nome', 'Criada em', 'Vencimento', 'Prazo final', 'Status', 'Responsável', 'Prioridade', 'Descrição'],
      fluxoDeOrigem: 'Fluxo de origem',
      porPagina: '500 por página',
      limpar: 'Limpar',
    },
    sidebar: {
      tarefa: 'Tarefa',
      detalhes: 'Detalhes',
      id: 'ID',
      ticket: 'Ticket',
      responsavel: 'Responsável',
      vencimento: 'Vencimento',
      prazoFinal: 'Prazo final',
      concluidaEm: 'Concluída em',
      criadoEm: 'Criado em',
      atualizadoEm: 'Atualizado em',
      fluxo: 'Fluxo',
      execucao: 'Execução',
      etapa: 'Etapa do Fluxo',
      expandir: 'Expandir painel',
      recolher: 'Recolher painel',
      copiar: 'Copiar',
      apagado: 'apagado',
    },
    form: {
      colaboradores: 'Colaboradores',
      prioridade: 'Prioridade',
      datas: 'Datas',
      porFavorSelecione: 'Por favor, selecione',
      abaItem: 'Item',
      palavras: '{p} palavras · {c} caracteres',
    },
    vazio: {
      titulo: 'Nenhuma tarefa com esta origem',
      descricao: 'Nenhuma tarefa sua veio deste fluxo. Escolha outra origem ou veja todas.',
      limpar: 'Ver todas as origens',
    },
    erro: {
      titulo: 'Não foi possível carregar as tarefas',
      descricao: 'A conexão caiu antes de a lista chegar. Suas tarefas não foram alteradas.',
      tentar: 'Tentar de novo',
    },

    status: { pending: 'Pendente', working: 'Em andamento', blocked: 'Bloqueada', completed: 'Concluída' },
    prioridade: { low: 'Baixa', normal: 'Normal', high: 'Alta', urgent: 'Urgente' },

    painel: {
      abaTarefa: 'Tarefa',
      abaComentarios: 'Comentários',
      abaLogs: 'Logs de Auditoria',
      vencimento: 'Vencimento',
      referencia: 'Reference',
      detalhes: 'Detalhes da tarefa',
      nome: 'Nome',
      descricao: 'Descrição',
      responsavel: 'Responsável',
      salvar: 'Salvar alterações',
      guardar: 'Guardar progresso',
      concluir: 'Concluir tarefa',
      fechar: 'Fechar',
      atrasada: 'Atrasada',
      semComentarios: 'Nenhum comentário nesta tarefa.',
    },

    origem: {
      titulo: 'Origem',
      criadaPeloFluxo: 'Criada pelo fluxo',
      abrirFluxo: 'Abrir o fluxo {fluxo}',
      execucao: 'Execução',
      execucaoDe: 'Execução de {data}',
      verExecucao: 'Ver execução',
      estados: {
        'working': 'Em andamento',
        'completed': 'Concluída',
        'error': 'Com erro',
        'fora-do-historico': 'Fora do histórico',
      },
      etapa: 'Etapa',
      item: 'Item',
      disparo: 'Disparada por',
      gatilhos: {
        manual: '{pessoa}, pelo botão Executar',
        itemCriado: 'Novo item em {categoria}',
        itemMovido: 'Item movido para {etapa}, em {categoria}',
        agendado: 'Agendamento do fluxo',
      },
      aguardando: 'O fluxo espera esta tarefa. Ao concluir, ele segue para a próxima etapa.',
      erroDepois: 'O fluxo parou com erro numa etapa depois desta. A tarefa não muda.',
      semAcessoRotulo: 'Sem acesso',
      semAcesso: 'Você vê o nome para saber de onde a tarefa veio. Para abrir o fluxo e a execução, peça acesso a quem administra o workspace.',
      apagadoRotulo: 'Fluxo apagado',
      apagado: 'O fluxo foi apagado em {data}. A tarefa guarda o nome dele e a execução que a criou.',
      foraDoHistorico: 'Esta execução saiu do histórico do fluxo. A data e o código ficam aqui para consulta.',
      copiarCodigo: 'Copiar o código da execução',
      codigoCopiado: 'Código da execução copiado',
      manualTitulo: 'Criada à mão',
      manual: 'Criada por {pessoa} em {data}',
      abreEm: 'No produto, abre {destino}',
    },

    logs: {
      fluxoCriou: 'O fluxo {fluxo} criou esta tarefa',
      execucaoDe: 'Execução de {data}, disparada por {gatilho}',
      criouHoje: '{pessoa} criou uma Tarefa',
      viaWorkflow: 'via Workflow',
      criou: 'Criou',
      mudouStatus: '{pessoa} mudou o status para {status}',
      concluiu: '{pessoa} concluiu a tarefa',
      agora: 'agora mesmo',
    },

    execucao: {
      abaFluxo: 'Fluxo de Execução',
      abaDetalhes: 'Detalhes',
      abaComentarios: 'Comentários',
      abaLogs: 'Logs',
      nosExecutados: '{n}/{total} nós executados',
      caminhoExecutado: 'Caminho executado',
      naoExecutado: 'Não executado',
      iniciadoEm: 'Iniciado em',
      atualizadoEm: 'Atualizado em',
      tarefaCriada: 'Tarefa criada',
      abrirTarefa: 'Abrir a tarefa',
      responsavel: 'Responsável',
      statusDaTarefa: 'Status da tarefa',
      conexoes: 'Conexões',
      configuracao: 'Configuração',
      jsonEntrada: 'JSON bruto, entrada',
      jsonSaida: 'JSON bruto, saída',
      noEstados: { completed: 'Concluído', working: 'Em execução', pending: 'Aguardando' },
      voltarParaTarefas: 'Voltar para Tarefas Rápidas',
      tarefaApagada: 'A tarefa criada por esta etapa foi apagada.',
    },
  },

  'en': {
    casca: {
      menuLateral: 'Workspace menu',
      buscar: 'Search...',
      membro: 'Member',
      modulos: 'Modules',
      configuracoes: 'Settings',
      ajuda: 'Help',
      trilha: 'Breadcrumb',
      recolherMenu: 'Collapse menu',
      abrirMenu: 'Open menu',
      voltar: 'Back',
      avancar: 'Forward',
      recarregar: 'Reload',
      suporte: 'Support',
      notificacoes: 'Notifications',
      idioma: 'Language',
      tema: 'Theme',
      conta: 'Your account',
      itens: {
        inicio: 'Home', spaceflows: 'Spaceflows', categorias: 'Categories',
        tarefas: 'Tasks', agendadas: 'Scheduled', rapidas: 'Quick',
        agenda: 'Calendar', relatorios: 'Reports', knowledge: 'Knowledge',
        assinaturas: 'Signatures', visaoGeral: 'Overview',
        sistema: 'System', estrutura: 'Structure', gestaoDeMembros: 'Member Management',
        interface: 'Interface', emails: 'Emails', integracoes: 'Integrations',
        agentesDeIa: 'AI Agents', logs: 'Logs',
        releases: 'Releases', documentacao: 'Documentation',
      },
    },

    workspace: 'Customer Service',
    trilhaTarefas: 'Tasks',
    trilhaRapidas: 'Quick',
    trilhaSpaceflows: 'Spaceflows',
    trilhaExecucoes: 'Executions',

    quadro: {
      aba: 'Quick Tasks',
      visualizar: 'View',
      buscar: 'Search tasks...',
      origem: 'Source',
      todas: 'All sources',
      manuais: 'Created by hand',
      grupoFluxos: 'Created by a flow',
      colunas: { pending: 'Pending', working: 'In progress', blocked: 'Blocked', completed: 'Completed' },
      nenhumResultado: 'No results',
      mostrando: 'Showing 1 to {n} of {n} results',
      criadaPeloFluxo: 'Created by the flow {fluxo}',
      criadaAMao: 'Created by hand',
    },

    barra: {
      criadoEm: 'Created at',
      todoPeriodo: 'All time',
      novaTarefa: 'New task',
      exportar: 'Export',
      colunas: 'Columns',
      arquivadas: 'Archived',
      lixeira: 'Trash',
      filtrosPorCampo: 'Field filters',
      filtrosDescricao: 'The same filters as the table: they narrow which tasks show on the board.',
      campos: ['Name', 'Created at', 'Due date', 'Final deadline', 'Status', 'Assignee', 'Priority', 'Description'],
      fluxoDeOrigem: 'Source flow',
      porPagina: '500 per page',
      limpar: 'Clear',
    },
    sidebar: {
      tarefa: 'Task',
      detalhes: 'Details',
      id: 'ID',
      ticket: 'Ticket',
      responsavel: 'Assigned To',
      vencimento: 'Due date',
      prazoFinal: 'Final deadline',
      concluidaEm: 'Completed At',
      criadoEm: 'Created At',
      atualizadoEm: 'Updated At',
      fluxo: 'Flow',
      execucao: 'Execution',
      etapa: 'Flow Step',
      expandir: 'Expand panel',
      recolher: 'Collapse panel',
      copiar: 'Copy',
      apagado: 'deleted',
    },
    form: {
      colaboradores: 'Collaborators',
      prioridade: 'Priority',
      datas: 'Dates',
      porFavorSelecione: 'Please select',
      abaItem: 'Item',
      palavras: '{p} words · {c} characters',
    },
    vazio: {
      titulo: 'No tasks from this source',
      descricao: 'None of your tasks came from this flow. Pick another source or see all.',
      limpar: 'See all sources',
    },
    erro: {
      titulo: 'Could not load the tasks',
      descricao: 'The connection dropped before the list arrived. Your tasks were not changed.',
      tentar: 'Try again',
    },

    status: { pending: 'Pending', working: 'In progress', blocked: 'Blocked', completed: 'Completed' },
    prioridade: { low: 'Low', normal: 'Normal', high: 'High', urgent: 'Urgent' },

    painel: {
      abaTarefa: 'Task',
      abaComentarios: 'Comments',
      abaLogs: 'Audit Logs',
      vencimento: 'Due',
      referencia: 'Reference',
      detalhes: 'Task details',
      nome: 'Name',
      descricao: 'Description',
      responsavel: 'Assignee',
      salvar: 'Save changes',
      guardar: 'Save progress',
      concluir: 'Complete task',
      fechar: 'Close',
      atrasada: 'Overdue',
      semComentarios: 'No comments on this task.',
    },

    origem: {
      titulo: 'Source',
      criadaPeloFluxo: 'Created by the flow',
      abrirFluxo: 'Open the flow {fluxo}',
      execucao: 'Execution',
      execucaoDe: 'Execution on {data}',
      verExecucao: 'View execution',
      estados: {
        'working': 'In progress',
        'completed': 'Completed',
        'error': 'Failed',
        'fora-do-historico': 'Out of history',
      },
      etapa: 'Step',
      item: 'Item',
      disparo: 'Started by',
      gatilhos: {
        manual: '{pessoa}, with the Run button',
        itemCriado: 'New item in {categoria}',
        itemMovido: 'Item moved to {etapa}, in {categoria}',
        agendado: 'Flow schedule',
      },
      aguardando: 'The flow is waiting for this task. When you complete it, the flow moves to the next step.',
      erroDepois: 'The flow stopped with an error at a later step. This task does not change.',
      semAcessoRotulo: 'No access',
      semAcesso: 'You see the name so you know where the task came from. To open the flow and the execution, ask a workspace admin for access.',
      apagadoRotulo: 'Flow deleted',
      apagado: 'The flow was deleted on {data}. The task keeps its name and the execution that created it.',
      foraDoHistorico: 'This execution is no longer in the flow history. The date and code stay here for reference.',
      copiarCodigo: 'Copy the execution code',
      codigoCopiado: 'Execution code copied',
      manualTitulo: 'Created by hand',
      manual: 'Created by {pessoa} on {data}',
      abreEm: 'In the product, opens {destino}',
    },

    logs: {
      fluxoCriou: 'The flow {fluxo} created this task',
      execucaoDe: 'Execution on {data}, started by {gatilho}',
      criouHoje: '{pessoa} created a Task',
      viaWorkflow: 'via Workflow',
      criou: 'Created',
      mudouStatus: '{pessoa} changed the status to {status}',
      concluiu: '{pessoa} completed the task',
      agora: 'just now',
    },

    execucao: {
      abaFluxo: 'Execution Flow',
      abaDetalhes: 'Details',
      abaComentarios: 'Comments',
      abaLogs: 'Logs',
      nosExecutados: '{n}/{total} nodes executed',
      caminhoExecutado: 'Executed path',
      naoExecutado: 'Not executed',
      iniciadoEm: 'Started at',
      atualizadoEm: 'Updated at',
      tarefaCriada: 'Task created',
      abrirTarefa: 'Open the task',
      responsavel: 'Assignee',
      statusDaTarefa: 'Task status',
      conexoes: 'Connections',
      configuracao: 'Configuration',
      jsonEntrada: 'Raw JSON, input',
      jsonSaida: 'Raw JSON, output',
      noEstados: { completed: 'Completed', working: 'Running', pending: 'Waiting' },
      voltarParaTarefas: 'Back to Quick Tasks',
      tarefaApagada: 'The task created by this step was deleted.',
    },
  },

  'es': {
    casca: {
      menuLateral: 'Menú del workspace',
      buscar: 'Buscar...',
      membro: 'Miembro',
      modulos: 'Módulos',
      configuracoes: 'Configuración',
      ajuda: 'Ayuda',
      trilha: 'Ruta',
      recolherMenu: 'Contraer el menú',
      abrirMenu: 'Abrir el menú',
      voltar: 'Volver',
      avancar: 'Avanzar',
      recarregar: 'Recargar',
      suporte: 'Soporte',
      notificacoes: 'Notificaciones',
      idioma: 'Idioma',
      tema: 'Tema',
      conta: 'Tu cuenta',
      itens: {
        inicio: 'Inicio', spaceflows: 'Spaceflows', categorias: 'Categorías',
        tarefas: 'Tareas', agendadas: 'Programadas', rapidas: 'Rápidas',
        agenda: 'Agenda', relatorios: 'Informes', knowledge: 'Knowledge',
        assinaturas: 'Firmas', visaoGeral: 'Visión General',
        sistema: 'Sistema', estrutura: 'Estructura', gestaoDeMembros: 'Gestión de Miembros',
        interface: 'Interfaz', emails: 'Correos', integracoes: 'Integraciones',
        agentesDeIa: 'Agentes de IA', logs: 'Logs',
        releases: 'Releases', documentacao: 'Documentación',
      },
    },

    workspace: 'Atención',
    trilhaTarefas: 'Tareas',
    trilhaRapidas: 'Rápidas',
    trilhaSpaceflows: 'Spaceflows',
    trilhaExecucoes: 'Ejecuciones',

    quadro: {
      aba: 'Tareas Rápidas',
      visualizar: 'Visualizar',
      buscar: 'Buscar tareas...',
      origem: 'Origen',
      todas: 'Todos los orígenes',
      manuais: 'Creadas a mano',
      grupoFluxos: 'Creadas por un flujo',
      colunas: { pending: 'Pendiente', working: 'En curso', blocked: 'Bloqueada', completed: 'Completada' },
      nenhumResultado: 'Ningún resultado',
      mostrando: 'Mostrando 1 a {n} de {n} resultados',
      criadaPeloFluxo: 'Creada por el flujo {fluxo}',
      criadaAMao: 'Creada a mano',
    },

    barra: {
      criadoEm: 'Creado el',
      todoPeriodo: 'Todo el período',
      novaTarefa: 'Nueva tarea',
      exportar: 'Exportar',
      colunas: 'Columnas',
      arquivadas: 'Archivadas',
      lixeira: 'Papelera',
      filtrosPorCampo: 'Filtros por campo',
      filtrosDescricao: 'Los mismos filtros de la tabla: definen qué tareas aparecen en el tablero.',
      campos: ['Nombre', 'Creada el', 'Vencimiento', 'Plazo final', 'Estado', 'Responsable', 'Prioridad', 'Descripción'],
      fluxoDeOrigem: 'Flujo de origen',
      porPagina: '500 por página',
      limpar: 'Limpiar',
    },
    sidebar: {
      tarefa: 'Tarea',
      detalhes: 'Detalles',
      id: 'ID',
      ticket: 'Ticket',
      responsavel: 'Asignado a',
      vencimento: 'Vencimiento',
      prazoFinal: 'Plazo final',
      concluidaEm: 'Completada en',
      criadoEm: 'Creado en',
      atualizadoEm: 'Actualizado en',
      fluxo: 'Flujo',
      execucao: 'Ejecución',
      etapa: 'Etapa del Flujo',
      expandir: 'Expandir panel',
      recolher: 'Contraer panel',
      copiar: 'Copiar',
      apagado: 'eliminado',
    },
    form: {
      colaboradores: 'Colaboradores',
      prioridade: 'Prioridad',
      datas: 'Fechas',
      porFavorSelecione: 'Por favor, seleccione',
      abaItem: 'Ítem',
      palavras: '{p} palabras · {c} caracteres',
    },
    vazio: {
      titulo: 'Ninguna tarea con este origen',
      descricao: 'Ninguna de tus tareas vino de este flujo. Elige otro origen o mira todas.',
      limpar: 'Ver todos los orígenes',
    },
    erro: {
      titulo: 'No fue posible cargar las tareas',
      descricao: 'La conexión se cayó antes de que llegara la lista. Tus tareas no cambiaron.',
      tentar: 'Intentar de nuevo',
    },

    status: { pending: 'Pendiente', working: 'En curso', blocked: 'Bloqueada', completed: 'Completada' },
    prioridade: { low: 'Baja', normal: 'Normal', high: 'Alta', urgent: 'Urgente' },

    painel: {
      abaTarefa: 'Tarea',
      abaComentarios: 'Comentarios',
      abaLogs: 'Logs de Auditoría',
      vencimento: 'Vencimiento',
      referencia: 'Reference',
      detalhes: 'Detalles de la tarea',
      nome: 'Nombre',
      descricao: 'Descripción',
      responsavel: 'Responsable',
      salvar: 'Guardar cambios',
      guardar: 'Guardar progreso',
      concluir: 'Completar tarea',
      fechar: 'Cerrar',
      atrasada: 'Atrasada',
      semComentarios: 'Ningún comentario en esta tarea.',
    },

    origem: {
      titulo: 'Origen',
      criadaPeloFluxo: 'Creada por el flujo',
      abrirFluxo: 'Abrir el flujo {fluxo}',
      execucao: 'Ejecución',
      execucaoDe: 'Ejecución del {data}',
      verExecucao: 'Ver ejecución',
      estados: {
        'working': 'En curso',
        'completed': 'Completada',
        'error': 'Con error',
        'fora-do-historico': 'Fuera del historial',
      },
      etapa: 'Etapa',
      item: 'Ítem',
      disparo: 'Iniciada por',
      gatilhos: {
        manual: '{pessoa}, con el botón Ejecutar',
        itemCriado: 'Nuevo ítem en {categoria}',
        itemMovido: 'Ítem movido a {etapa}, en {categoria}',
        agendado: 'Programación del flujo',
      },
      aguardando: 'El flujo espera esta tarea. Al completarla, sigue a la próxima etapa.',
      erroDepois: 'El flujo se detuvo con error en una etapa posterior. Esta tarea no cambia.',
      semAcessoRotulo: 'Sin acceso',
      semAcesso: 'Ves el nombre para saber de dónde vino la tarea. Para abrir el flujo y la ejecución, pide acceso a quien administra el workspace.',
      apagadoRotulo: 'Flujo eliminado',
      apagado: 'El flujo fue eliminado el {data}. La tarea guarda su nombre y la ejecución que la creó.',
      foraDoHistorico: 'Esta ejecución salió del historial del flujo. La fecha y el código quedan aquí para consulta.',
      copiarCodigo: 'Copiar el código de la ejecución',
      codigoCopiado: 'Código de la ejecución copiado',
      manualTitulo: 'Creada a mano',
      manual: 'Creada por {pessoa} el {data}',
      abreEm: 'En el producto, abre {destino}',
    },

    logs: {
      fluxoCriou: 'El flujo {fluxo} creó esta tarea',
      execucaoDe: 'Ejecución del {data}, iniciada por {gatilho}',
      criouHoje: '{pessoa} creó una Tarea',
      viaWorkflow: 'via Workflow',
      criou: 'Creó',
      mudouStatus: '{pessoa} cambió el estado a {status}',
      concluiu: '{pessoa} completó la tarea',
      agora: 'ahora mismo',
    },

    execucao: {
      abaFluxo: 'Flujo de Ejecución',
      abaDetalhes: 'Detalles',
      abaComentarios: 'Comentarios',
      abaLogs: 'Logs',
      nosExecutados: '{n}/{total} nodos ejecutados',
      caminhoExecutado: 'Camino ejecutado',
      naoExecutado: 'No ejecutado',
      iniciadoEm: 'Iniciado el',
      atualizadoEm: 'Actualizado el',
      tarefaCriada: 'Tarea creada',
      abrirTarefa: 'Abrir la tarea',
      responsavel: 'Responsable',
      statusDaTarefa: 'Estado de la tarea',
      conexoes: 'Conexiones',
      configuracao: 'Configuración',
      jsonEntrada: 'JSON bruto, entrada',
      jsonSaida: 'JSON bruto, salida',
      noEstados: { completed: 'Completado', working: 'En ejecución', pending: 'Esperando' },
      voltarParaTarefas: 'Volver a Tareas Rápidas',
      tarefaApagada: 'La tarea creada por esta etapa fue eliminada.',
    },
  },
}

/** Troca {chave} pelo valor. */
export function preencher(modelo: string, valores: Record<string, string | number>) {
  return modelo.replace(/\{(\w+)\}/g, (_, k) => String(valores[k] ?? `{${k}}`))
}
