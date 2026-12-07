/**
 * A copy da tela do Spaceflow deste protótipo, nos 3 idiomas do ENSPACE.
 *
 * - `editor`, `fluxo`, `paleta`, `nos`, `modal`, `crud` e `atualizar`: cópia do develop via protótipo
 *   `nos-de-dados-do-spaceflow` (2026-12-05), com a caixa como está lá. Nada aqui é proposta;
 * - `fluxoExemplo`: o nome e o resumo de cada nó do fluxo de exemplo (dado do protótipo, inventado);
 * - `regras`: PROPOSTA, a seção "Bloqueio por tarefas" do nó Atualizar.
 *
 * Sem travessão em nada que aparece na tela (regra 33). Texto formal.
 */
import type { Idioma } from '~/composables/useIdioma'

type Rotulo = { label: string, ajuda?: string }
type NoDoDesenho = { t: string, d: string }

const pt = {
  locale: 'pt-BR',
  editor: {
    abas: { editor: 'Editor', execucoes: 'Execuções', versoes: 'Versões', comentarios: 'Comentários', logs: 'Logs' },
    adicionarNo: 'Adicionar Nó', zoomMais: 'Aproximar', zoomMenos: 'Afastar', ajustar: 'Ajustar à tela', organizar: 'Organizar',
    recolherPainel: 'Recolher o painel do fluxo', abrirPainel: 'Abrir o painel do fluxo', mais: 'Mais opções', salvar: 'Salvar',
  },
  fluxo: {
    nome: 'Demanda aprovada vai para produção',
    ativo: 'Ativo', controle: 'CONTROLE', identificacao: 'IDENTIFICAÇÃO', referencia: 'REFERÊNCIA', detalhes: 'DETALHES',
    gatilho: 'GATILHO', historico: 'HISTÓRICO', criadoEm: 'CRIADO EM', atualizadoEm: 'ATUALIZADO EM',
    haDias: (n: number) => `há ${n} dias`,
    tipoDoGatilho: 'Item atualizado',
  },
  paleta: {
    titulo: 'Nós Disponíveis',
    descricao: 'Arraste e solte nós no canvas para construir seu fluxo de trabalho. Conecte-os ligando saídas com entradas.',
    pesquisar: 'Pesquisar nós...',
    fechar: 'Fechar',
    grupos: { triggers: 'Triggers', acoes: 'Ações', ia: 'I.A.', logica: 'Lógica e Controle', documentacao: 'Documentação', integracoes: 'Integrações' },
    emBreve: 'Em Breve',
    dica: 'Dica:',
    dicaTexto: 'Conecte os nós arrastando da saída para a entrada para criar seu fluxo de trabalho de automação.',
    nos: {
      formulario: { t: 'Formulário', d: 'Dispara um formulário. Respostas guiam os passos.' },
      aprovacao: { t: 'Aprovação', d: 'Pede aprovar/rejeitar antes de continuar.' },
      tarefa: { t: 'Tarefa', d: 'Cria tarefa manual com prazo e responsável.' },
      email: { t: 'E-mail', d: 'Envia e-mails automáticos para avisos/confirmações.' },
      crud: { t: 'Operações CRUD', d: 'Crie, edite ou exclua registros no banco.' },
      comparacao: { t: 'Notificação de Comparação', d: 'Envia uma notificação de comparação.' },
      condicionais: { t: 'Condicionais', d: 'Direciona o fluxo por regras, status ou respostas.' },
      rotas: { t: 'Rotas', d: 'Direciona o fluxo por caminhos conforme condições.' },
      mesclar: { t: 'Mesclar', d: 'Une vários caminhos em um único fluxo.' },
      atraso: { t: 'Atraso', d: 'Atrasa o fluxo por um período de tempo especificado.' },
      fim: { t: 'Fim', d: 'Marca o encerramento do fluxo. Após essa etapa, nenhuma ação adicional será executada.' },
      loop: { t: 'Loop', d: 'Repete ações até uma condição ser atendida.' },
      iterador: { t: 'Iterador', d: 'Percorre itens e executa ações para cada um.' },
      agregador: { t: 'Agregador', d: 'Agrega dados de itens para usar em decisões ou saídas.' },
    } as Record<string, NoDoDesenho>,
  },
  nos: { ok: 'OK' },
  fluxoExemplo: {
    gatilho: { t: 'Start', d: 'Quando o Status de uma demanda mudar para Aprovada para deploy' },
    atualizar: { t: 'Levar para produção', d: 'Atualizar: Status recebe Em produção.' },
    fim: { t: 'End', d: 'Marca o encerramento do fluxo.' },
  } as Record<string, NoDoDesenho>,
  categoria: 'Demandas',
  modal: {
    nomeDoNo: 'Nome do Nó', ajudaNome: 'Nome que identifica o nó no fluxo.',
    modoDeExecucao: 'Modo de Execução', automatico: 'Automático',
    categoria: 'Categoria de Referência', acao: 'Ação',
    fechar: 'Fechar', cancelar: 'Cancelar', salvarEFechar: 'Salvar e fechar', modificado: 'Modificado',
    entrada: 'ENTRADA', saida: 'SAÍDA', variaveisDeEntrada: 'Variáveis de Entrada', variaveisDeSaida: 'Variáveis de Saída',
    arrasteAsVariaveis: 'Arraste as variáveis para os campos que deseja configurar.',
    filtrar: 'Filtrar por nome ou chave...', recolher: 'Recolher', gatilho: '(gatilho)',
    sobreAOpcao: 'Sobre esta opção', remover: 'Remover', campo: 'Campo', valor: 'Valor', item: 'Item',
  },
  crud: {
    acoes: { criar: 'Criar', lerUm: 'Ler um item', lerVarios: 'Ler vários itens', atualizar: 'Atualizar', excluir: 'Excluir' },
  },
  atualizar: {
    item: 'Item de referência',
    camposDaAcao: 'Campos da Ação',
    adicionarCampo: 'Adicionar campo',
  },
  /* PROPOSTA */
  regras: {
    titulo: 'Bloqueio por tarefas',
    quando: 'Quando uma regra de bloqueio segurar o item',
    opcoes: {
      falhar: {
        label: 'Falhar o nó',
        ajuda: 'O nó não grava o item e a execução termina com erro. O log lista as tarefas abertas, com o nome, o status e o responsável de cada uma.',
      },
      ignorar: {
        label: 'Ignorar a regra neste nó',
        ajuda: 'O nó grava o item mesmo com tarefa aberta. O log da execução registra que a regra foi ignorada.',
      },
    } as Record<'falhar' | 'ignorar', Rotulo>,
    ondeConfigurar: 'Configure as regras em',
    ondeConfigurarLink: 'Tarefas Rápidas › Regras',
    acionada: 'Este nó pode acionar a regra',
    porque: (campo: string, opcao: string) => `Os Campos da Ação levam ${campo} para ${opcao}.`,
  },
}

export type Textos = typeof pt

const en: Textos = {
  locale: 'en',
  editor: {
    abas: { editor: 'Editor', execucoes: 'Executions', versoes: 'Versions', comentarios: 'Comments', logs: 'Logs' },
    adicionarNo: 'Add Node', zoomMais: 'Zoom in', zoomMenos: 'Zoom out', ajustar: 'Fit to screen', organizar: 'Arrange',
    recolherPainel: 'Collapse the flow panel', abrirPainel: 'Open the flow panel', mais: 'More options', salvar: 'Save',
  },
  fluxo: {
    nome: 'Approved request goes to production',
    ativo: 'Active', controle: 'CONTROL', identificacao: 'IDENTIFICATION', referencia: 'REFERENCE', detalhes: 'DETAILS',
    gatilho: 'TRIGGER', historico: 'HISTORY', criadoEm: 'CREATED', atualizadoEm: 'UPDATED',
    haDias: (n: number) => `${n} days ago`,
    tipoDoGatilho: 'Item updated',
  },
  paleta: {
    titulo: 'Available Nodes',
    descricao: 'Drag and drop nodes onto the canvas to build your workflow. Connect them by linking outputs to inputs.',
    pesquisar: 'Search nodes...',
    fechar: 'Close',
    grupos: { triggers: 'Triggers', acoes: 'Actions', ia: 'A.I.', logica: 'Logic and Control', documentacao: 'Documentation', integracoes: 'Integrations' },
    emBreve: 'Coming Soon',
    dica: 'Tip:',
    dicaTexto: 'Connect nodes by dragging from an output to an input to build your automation workflow.',
    nos: {
      formulario: { t: 'Form', d: 'Triggers a form. Answers guide the steps.' },
      aprovacao: { t: 'Approval', d: 'Asks to approve/reject before continuing.' },
      tarefa: { t: 'Task', d: 'Creates a manual task with due date and assignee.' },
      email: { t: 'Email', d: 'Sends automatic emails for notices/confirmations.' },
      crud: { t: 'CRUD Operations', d: 'Create, edit or delete records in the database.' },
      comparacao: { t: 'Comparison Notification', d: 'Sends a comparison notification.' },
      condicionais: { t: 'Conditionals', d: 'Routes the flow by rules, status or answers.' },
      rotas: { t: 'Routes', d: 'Routes the flow along paths based on conditions.' },
      mesclar: { t: 'Merge', d: 'Joins several paths into a single flow.' },
      atraso: { t: 'Delay', d: 'Delays the flow for a specified period of time.' },
      fim: { t: 'End', d: 'Marks the end of the flow. After this step, no further action runs.' },
      loop: { t: 'Loop', d: 'Repeats actions until a condition is met.' },
      iterador: { t: 'Iterator', d: 'Goes through items and runs actions for each one.' },
      agregador: { t: 'Aggregator', d: 'Aggregates item data for decisions or outputs.' },
    },
  },
  nos: { ok: 'OK' },
  fluxoExemplo: {
    gatilho: { t: 'Start', d: 'When the Status of a request changes to Aprovada para deploy' },
    atualizar: { t: 'Move to production', d: 'Update: Status receives Em produção.' },
    fim: { t: 'End', d: 'Marks the end of the flow.' },
  },
  categoria: 'Demandas',
  modal: {
    nomeDoNo: 'Node Name', ajudaNome: 'Name that identifies the node in the flow.',
    modoDeExecucao: 'Execution Mode', automatico: 'Automatic',
    categoria: 'Reference Type', acao: 'Action',
    fechar: 'Close', cancelar: 'Cancel', salvarEFechar: 'Save and close', modificado: 'Modified',
    entrada: 'INPUT', saida: 'OUTPUT', variaveisDeEntrada: 'Input Variables', variaveisDeSaida: 'Output Variables',
    arrasteAsVariaveis: 'Drag the variables into the fields you want to configure.',
    filtrar: 'Filter by name or key...', recolher: 'Collapse', gatilho: '(trigger)',
    sobreAOpcao: 'About this option', remover: 'Remove', campo: 'Field', valor: 'Value', item: 'Item',
  },
  crud: {
    acoes: { criar: 'Create', lerUm: 'Read one item', lerVarios: 'Read many items', atualizar: 'Update', excluir: 'Delete' },
  },
  atualizar: {
    item: 'Reference item',
    camposDaAcao: 'Action Fields',
    adicionarCampo: 'Add field',
  },
  regras: {
    titulo: 'Task lock',
    quando: 'When a task lock rule holds the item',
    opcoes: {
      falhar: {
        label: 'Fail the node',
        ajuda: 'The node does not save the item and the execution ends with an error. The log lists the open tasks, with the name, status and assignee of each one.',
      },
      ignorar: {
        label: 'Ignore the rule in this node',
        ajuda: 'The node saves the item even with an open task. The execution log records that the rule was ignored.',
      },
    },
    ondeConfigurar: 'Configure the rules in',
    ondeConfigurarLink: 'Quick Tasks › Rules',
    acionada: 'This node can trigger the rule',
    porque: (campo: string, opcao: string) => `The Action Fields set ${campo} to ${opcao}.`,
  },
}

const es: Textos = {
  locale: 'es',
  editor: {
    abas: { editor: 'Editor', execucoes: 'Ejecuciones', versoes: 'Versiones', comentarios: 'Comentarios', logs: 'Logs' },
    adicionarNo: 'Agregar Nodo', zoomMais: 'Acercar', zoomMenos: 'Alejar', ajustar: 'Ajustar a la pantalla', organizar: 'Organizar',
    recolherPainel: 'Contraer el panel del flujo', abrirPainel: 'Abrir el panel del flujo', mais: 'Más opciones', salvar: 'Guardar',
  },
  fluxo: {
    nome: 'Demanda aprobada pasa a producción',
    ativo: 'Activo', controle: 'CONTROL', identificacao: 'IDENTIFICACIÓN', referencia: 'REFERENCIA', detalhes: 'DETALLES',
    gatilho: 'DISPARADOR', historico: 'HISTORIAL', criadoEm: 'CREADO', atualizadoEm: 'ACTUALIZADO',
    haDias: (n: number) => `hace ${n} días`,
    tipoDoGatilho: 'Ítem actualizado',
  },
  paleta: {
    titulo: 'Nodos Disponibles',
    descricao: 'Arrastra y suelta nodos en el canvas para construir tu flujo de trabajo. Conéctalos uniendo salidas con entradas.',
    pesquisar: 'Buscar nodos...',
    fechar: 'Cerrar',
    grupos: { triggers: 'Disparadores', acoes: 'Acciones', ia: 'I.A.', logica: 'Lógica y Control', documentacao: 'Documentación', integracoes: 'Integraciones' },
    emBreve: 'Próximamente',
    dica: 'Consejo:',
    dicaTexto: 'Conecta los nodos arrastrando de la salida a la entrada para crear tu flujo de automatización.',
    nos: {
      formulario: { t: 'Formulario', d: 'Dispara un formulario. Las respuestas guían los pasos.' },
      aprovacao: { t: 'Aprobación', d: 'Pide aprobar/rechazar antes de continuar.' },
      tarefa: { t: 'Tarea', d: 'Crea una tarea manual con plazo y responsable.' },
      email: { t: 'Correo', d: 'Envía correos automáticos para avisos/confirmaciones.' },
      crud: { t: 'Operaciones CRUD', d: 'Crea, edita o elimina registros en la base.' },
      comparacao: { t: 'Notificación de Comparación', d: 'Envía una notificación de comparación.' },
      condicionais: { t: 'Condicionales', d: 'Dirige el flujo por reglas, estado o respuestas.' },
      rotas: { t: 'Rutas', d: 'Dirige el flujo por caminos según condiciones.' },
      mesclar: { t: 'Unir', d: 'Une varios caminos en un solo flujo.' },
      atraso: { t: 'Retraso', d: 'Retrasa el flujo por un período de tiempo especificado.' },
      fim: { t: 'Fin', d: 'Marca el fin del flujo. Después de esta etapa, no se ejecuta ninguna otra acción.' },
      loop: { t: 'Loop', d: 'Repite acciones hasta que se cumpla una condición.' },
      iterador: { t: 'Iterador', d: 'Recorre ítems y ejecuta acciones para cada uno.' },
      agregador: { t: 'Agregador', d: 'Agrega datos de ítems para usar en decisiones o salidas.' },
    },
  },
  nos: { ok: 'OK' },
  fluxoExemplo: {
    gatilho: { t: 'Start', d: 'Cuando el Status de una demanda cambie a Aprovada para deploy' },
    atualizar: { t: 'Pasar a producción', d: 'Actualizar: Status recibe Em produção.' },
    fim: { t: 'End', d: 'Marca el fin del flujo.' },
  },
  categoria: 'Demandas',
  modal: {
    nomeDoNo: 'Nombre del Nodo', ajudaNome: 'Nombre que identifica el nodo en el flujo.',
    modoDeExecucao: 'Modo de Ejecución', automatico: 'Automático',
    categoria: 'Categoría de Referencia', acao: 'Acción',
    fechar: 'Cerrar', cancelar: 'Cancelar', salvarEFechar: 'Guardar y cerrar', modificado: 'Modificado',
    entrada: 'ENTRADA', saida: 'SALIDA', variaveisDeEntrada: 'Variables de Entrada', variaveisDeSaida: 'Variables de Salida',
    arrasteAsVariaveis: 'Arrastra las variables a los campos que quieres configurar.',
    filtrar: 'Filtrar por nombre o clave...', recolher: 'Contraer', gatilho: '(disparador)',
    sobreAOpcao: 'Sobre esta opción', remover: 'Quitar', campo: 'Campo', valor: 'Valor', item: 'Ítem',
  },
  crud: {
    acoes: { criar: 'Crear', lerUm: 'Leer un ítem', lerVarios: 'Leer varios ítems', atualizar: 'Actualizar', excluir: 'Eliminar' },
  },
  atualizar: {
    item: 'Ítem de referencia',
    camposDaAcao: 'Campos de la Acción',
    adicionarCampo: 'Agregar campo',
  },
  regras: {
    titulo: 'Bloqueo por tareas',
    quando: 'Cuando una regla de bloqueo retenga el ítem',
    opcoes: {
      falhar: {
        label: 'Hacer fallar el nodo',
        ajuda: 'El nodo no guarda el ítem y la ejecución termina con error. El log lista las tareas abiertas, con el nombre, el estado y el responsable de cada una.',
      },
      ignorar: {
        label: 'Ignorar la regla en este nodo',
        ajuda: 'El nodo guarda el ítem aunque haya una tarea abierta. El log de la ejecución registra que la regla fue ignorada.',
      },
    },
    ondeConfigurar: 'Configure las reglas en',
    ondeConfigurarLink: 'Tareas Rápidas › Reglas',
    acionada: 'Este nodo puede activar la regla',
    porque: (campo: string, opcao: string) => `Los Campos de la Acción llevan ${campo} a ${opcao}.`,
  },
}

export const textos: Record<Idioma, Textos> = { 'pt-BR': pt, 'en': en, 'es': es }
