/**
 * A copy do protótipo de timesheet nos 3 idiomas do ENSPACE.
 *
 * Regra 33: nenhum texto de interface leva travessão. Registro formal e completo
 * (memória "texto de interface formal"). Número e plural saem daqui.
 * Rótulos copiados do develop (casca, painel, modal de visualização, extração)
 * ficam como o produto escreve, inclusive "DATAS" em caixa alta e a pílula de
 * status crua ("pending"), que é achado e não proposta.
 */
import type { Idioma } from '~/composables/useIdioma'

type Plural = (n: number) => string
type Dur2 = (a: string, b: string) => string

export interface Textos {
  locale: string
  workspace: string
  casca: {
    menuLateral: string, buscar: string, membro: string, modulos: string, configuracoes: string, ajuda: string, trilha: string
    recolherMenu: string, abrirMenu: string, voltar: string, avancar: string, recarregar: string, suporte: string
    notificacoes: string, idioma: string, tema: string, conta: string, novo: string, favoritar: string
    itens: Record<string, string>
  }
  geral: { semTarefa: string, desfazer: string, salvar: string, cancelar: string, fechar: string, excluir: string, editar: string, hoje: string, total: string, novo: string }
  status: Record<'pending' | 'working' | 'blocked' | 'completed', string>
  prioridade: Record<'low' | 'normal' | 'high' | 'urgent', string>
  toasts: {
    timerTrocado: Dur2, timerTrocadoDescricao: (tarefa: string) => string, timerParado: Dur2, registrado: Dur2
    excluido: (dur: string) => string, concluida: string, concluidaComTimer: Plural, relatorioNaFila: string
    relatorioNaFilaDescricao: string, visualizacaoSalva: (nome: string) => string, semanaEnviada: string, envioRetirado: string
    semanaAprovada: (nome: string) => string, alteracoesSolicitadas: (nome: string) => string, configSalva: string
    salvo: string, movido: (tarefa: string) => string, linhaExcluida: Plural, tarefaCriada: (nome: string) => string
  }
  timer: {
    rotulo: string, iniciar: string, parar: string, rodandoEm: (tarefa: string) => string, hoje: (dur: string) => string
    hojeDe: Dur2, lancamentosDeHoje: string, nenhumHoje: string, retomar: string, abrirTimesheet: string
    esquecidoTitulo: (dur: string) => string, esquecidoDescricao: string, ajustarFim: string, manter: string, descartar: string
    fimEm: string, semPermissao: string, descartado: string
  }
  form: {
    pessoa: string, duracaoPlaceholder: string, leitura: (dur: string) => string, mais24: string, naoEntendi: string
    tarefa: string, tarefaPlaceholder: string, buscarTarefa: string, data: string, inicio: string, fim: string, nota: string
    notaPlaceholder: string, faturavel: string, salvarAlteracoes: string, sobreposicao: (intervalo: string) => string
    fimAntesDoInicio: string, editando: string, voce: string, iniciarTimer: string, pararTimer: string
  }
  campo: {
    rotulo: string, iniciar: string, totalDaTarefa: string, lancamentos: string, registros: Plural, nenhum: string
    origem: { timer: string, manual: string, editado: string }, semPermissao: string, concluidaAberta: string
    acoesDoLancamento: string, abrirLancamentos: string, novidade: string, parar: string, semTempo: string
  }
  tarefas: {
    titulo: string, visualizar: string, pesquisar: string, criadoEm: string, todoPeriodo: string, filtrosPorCampo: string
    novaTarefa: string, extrair: string, alternarVista: string, arquivadas: string, lixeira: string, recolher: string
    nenhum: string, mostrando: (a: number, b: number, n: number) => string, porPagina: string, relatorioPadrao: string
    criado: string, vencimento: string, atrasada: string, editarVisualizacao: string, maisAcoes: string
    colunas: Record<'id' | 'name' | 'created_at' | 'due_date' | 'status' | 'assigned_to' | 'priority' | 'tempo' | 'collaborators' | 'external', string>
  }
  painel: {
    abas: { tarefa: string, item: string, comentarios: string, logs: string }, reference: string, detalhes: string, nome: string
    descricao: string, responsavel: string, colaboradores: string, prioridade: string, datas: string, vencimento: string
    vencimentoAjuda: string, vencimentoRegra: string, prazoFinal: string, prazoFinalAjuda: string, prazoFinalRegra: string
    semPrazo: string, salvarAlteracoes: string, guardarProgresso: string, concluirTarefa: string, acao: string
    concluidaPor: (nome: string, data: string) => string, concluidaLeitura: string, selecione: string
    origemSpaceflow: string, itemVinculado: string, aprovar: string, rejeitar: string, palavras: (p: number, c: number) => string
    fecharPainel: string
  }
  visualizacao: {
    titulo: string, nome: string, nomeAjuda: string, nomePlaceholder: string, descricao: string, descricaoPlaceholder: string
    icone: string, tipo: string, tabela: string, kanban: string, selecioneColunas: string, disponiveis: string
    selecionarTodos: string, selecionadas: Plural, agruparPor: string, ordenarPor: string, construtor: string, passeOMouse: string
    cabecalho: string, conteudo: string, tags: string, adicionarTag: string, selecionarCampo: string, usuario: string
    datas: string, filtros: string, visibilidade: string, previa: string, nomeObrigatorio: string, remover: string
  }
  exportacao: { formatoTitulo: string, formatoDescricao: string, excel: string, csv: string, dbf: string, gerando: string, colunaTimesheet: string }
  timesheet: {
    titulo: string, abas: { meu: string, equipe: string, aprovacoes: string }, exportar: string, configuracoes: string
    estaSemana: string, anterior: string, proxima: string, ocultarFds: string, grade: string, lancamentos: string
    faturavel: string, todos: string, sim: string, nao: string, origem: string, tarefa: string, total: string
    adicionarTarefa: string, buscarTarefa: string, novaTarefa: string, novaTarefaTitulo: string, criar: string, nenhumaTarefa: string
    novoLancamento: string, adicionarLancamento: (dia: string) => string, vazioTitulo: string, vazioDescricao: string, minhasTarefas: string
    semanaPassada: string, celulaCria: (dur: string) => string, celulaMenor: string
    menu: { alterarData: string, moverTarefa: string, removerTarefa: string, excluir: string }, excluirLinha: string
    confirmarExcluirLinha: Plural, colunas: { tarefa: string, nota: string, faturavel: string, origem: string, horario: string, duracao: string }
    pessoa: string, jornada: string, abrir: string, voltarEquipe: string, timesheetDe: (nome: string) => string
    somenteLeitura: string, semAcessoTitulo: string, semAcessoDescricao: string, enviar: string, retirarEnvio: string, reenviar: string, motivoDe: (aprovador: string, motivo: string) => string
    statusSemana: Record<'aberta' | 'enviada' | 'alteracoes' | 'aprovada', string>, travadaAviso: string, aprovadaAviso: string
    alteracoesAviso: string, timerRodandoNaoEnvia: string, metaDoDia: Dur2, acimaDaJornada: string, semana: string
    linhaAcoes: string, novaData: string, aplicar: string, rodandoAgora: string
    resumoSemana: string, resumoFaturavel: string, resumoJornada: string, deMeta: (a: string, b: string) => string
    totalDoDia: string, semMeta: string
  }
  aprovacoes: {
    revisar: string, alteracoes: string, aprovadas: string, todas: string, registrado: string, jornada: string, faturavel: string
    acima: string, aprovar: string, solicitar: string, motivo: string, motivoPlaceholder: string, motivoObrigatorio: string
    nenhuma: string, enviar: string, aprovadorAvisa: string
  }
  revisao: {
    semana: string, todasAsSemanas: string, enviadaEm: string, pontos: string, revisar: string, aprovarSelecionadas: Plural
    selecionar: (nome: string) => string, selecionarTodas: string, aprovadasEmLote: Plural, acoes: string
    voltar: string, posicao: (i: number, n: number) => string, anterior: string, proxima: string
    enviadaPor: (nome: string, quando: string) => string, naoEnviada: string, reabrir: string, reaberta: (nome: string) => string
    atividade: string, ocultarAtividade: string, mostrarAtividade: string, semPontos: string, filaVazia: string
    ponto: { diaVazio: (dias: string) => string, semTarefa: Plural, editado: Plural, sobreposicao: Plural, acima: (dur: string) => string }
    abrirTarefa: string, verLancamentos: string, apontar: string, editarApontamento: string, removerApontamento: string
    apontarTitulo: string, apontarDescricao: (tarefa: string) => string, apontarPlaceholder: string, salvarApontamento: string
    apontadas: Plural, apontadaPeloAprovador: string
    solicitarTitulo: string, solicitarExplica: (nome: string) => string, oQueMudar: string, oQueMudarAjuda: string
    linhasApontadas: string, nenhumaApontada: string, obrigatorioSemLinha: string
    apontarNoModal: string, linha: string, escolhaLinha: string, ajusteDaLinha: string, adicionarAjuste: string, todasApontadas: string
    comentarPlaceholder: string, comentar: string, semHistorico: string, voce: string
    evento: {
      enviada: (nome: string) => string, reenviada: (nome: string) => string, retirada: (nome: string) => string
      alteracoes: (nome: string) => string, aprovada: (nome: string) => string, reaberta: (nome: string) => string
      comentario: (nome: string) => string
    }
  }
  grade: {
    tarefaLocal: string, lancamentosN: Plural, faturavel: string, naoFaturavel: string, semItem: string
    filtroFaturavel: string, faturaveis: string, naoFaturaveis: string, concluidas: string, ocultarConcluidas: string
    ordem: string, ordens: { adicao: string, nome: string, tempo: string }
    irParaAtual: string, periodoDoTipo: string, descricao: string, inicio: string, fim: string, tempoRegistrado: string
    adicionarLancamento: string, pessoas: (n: number) => string, horasDe: (nome: string) => string
    capacidade: string, semComentarios: string, aprovacoesTitulo: string, mostrarDia: (dia: string) => string
  }
  config: {
    titulo: string, jornada: string, jornadaDescricao: string, padrao: string, excecoes: string, adicionarExcecao: string
    aprovacao: string, aprovacaoDescricao: string, prazo: string, aprovador: string, semAprovador: string, horasPorDia: string
    totalSemana: (h: number) => string, prazoSexta: string
    aprovadorPadrao: string, aprovadorPadraoAjuda: string, porGrupo: string, porGrupoAjuda: string, adicionarGrupo: string
    membros: (n: number) => string, excecoesAprovacaoAjuda: string, excecoesJornadaAjuda: string, adicionarPessoa: string
    nenhumaExcecao: string, buscar: string, ordem: string, conferir: string, conferirPlaceholder: string
    resultado: { pessoa: (a: string) => string, grupo: (a: string, g: string) => string, padrao: (a: string) => string, nenhum: string }
    proprio: (nome: string) => string, remover: string
    diasDeTrabalho: string, horasDiferentes: string, resumoJornada: (dia: number | null, semana: number) => string
    semDias: string, a: string, diasLongos: string[], prazoDia: string, prazoHora: string, editarJornada: (nome: string) => string
    excecoesVazio: string, gruposVazio: string, regraDoGrupo: string
  }
  dias: string[]
  periodo: {
    tipo: string, dia: string, semana: string, mes: string, ano: string, intervalo: string
    hoje: string, esteMes: string, esteAno: string, anterior: string, proximo: string, de: string, ate: string
    totalPeriodo: string, jornadaPeriodo: string, somaPorSemana: string, somaPorMes: string
    abrirColuna: (rotulo: string) => string, semanaCurta: string
  }
  envios: {
    titulo: string, descricao: string, abrir: string, todas: string, vazio: string, registrado: string
    devolvidas: (n: number) => string, devolvidasDescricao: string, ver: string, semanaAtual: string
    paraCorrigir: string, aguardando: string, aprovadas: string, naoEnviadas: string, corrigir: string, enviar: string
    devolvidaPor: (nome: string, quando: string) => string, aprovadaPor: (nome: string, quando: string) => string
    enviadaEm: (quando: string) => string, retiradaEm: (quando: string) => string, reabertaPor: (nome: string, quando: string) => string
    naoEnviada: string, ajustesNasLinhas: string, acoes: string, faturavel: string, diaDaBarra: (dia: string, dur: string) => string
    retirar: string, retirado: string
  }
}

const pt: Textos = {
  locale: 'pt-BR',
  workspace: 'Operações Alfa',
  casca: {
    menuLateral: 'Menu do workspace', buscar: 'Buscar...', membro: 'Membro', modulos: 'Módulos', configuracoes: 'Configurações',
    ajuda: 'Ajuda', trilha: 'Trilha', recolherMenu: 'Recolher o menu', abrirMenu: 'Abrir o menu', voltar: 'Voltar',
    avancar: 'Avançar', recarregar: 'Recarregar', suporte: 'Suporte', notificacoes: 'Notificações', idioma: 'Idioma',
    tema: 'Tema', conta: 'Sua conta', novo: 'Novo', favoritar: 'Favoritar',
    itens: {
      inicio: 'Início', spaceflows: 'Spaceflows', categorias: 'Categorias', tarefas: 'Tarefas', painel: 'Painel',
      agendadas: 'Agendadas', rapidas: 'Rápidas', timesheet: 'Timesheet', agenda: 'Agenda', relatorios: 'Relatórios',
      knowledge: 'Knowledge', assinaturas: 'Assinaturas', visaoGeral: 'Visão Geral', sistema: 'Sistema', estrutura: 'Estrutura',
      gestaoDeMembros: 'Gestão de Membros', interface: 'Interface', emails: 'E-mails', integracoes: 'Integrações',
      agentesDeIa: 'Agentes de IA', logs: 'Logs', releases: 'Releases', documentacao: 'Documentação',
    },
  },
  geral: { semTarefa: 'Sem tarefa', desfazer: 'Desfazer', salvar: 'Salvar', cancelar: 'Cancelar', fechar: 'Fechar', excluir: 'Excluir', editar: 'Editar', hoje: 'Hoje', total: 'Total', novo: 'Novo' },
  status: { pending: 'Pendente', working: 'Em andamento', blocked: 'Bloqueada', completed: 'Concluída' },
  prioridade: { low: 'Baixa', normal: 'Normal', high: 'Alta', urgent: 'Urgente' },
  toasts: {
    timerTrocado: (tarefa, dur) => `Timer de "${tarefa}" parado: ${dur} registrados.`,
    timerTrocadoDescricao: tarefa => `O timer agora conta para "${tarefa}".`,
    timerParado: (dur, tarefa) => `${dur} registrados em "${tarefa}".`,
    registrado: (dur, tarefa) => `${dur} registrados em "${tarefa}".`,
    excluido: dur => `Lançamento de ${dur} excluído.`,
    concluida: 'Tarefa concluída.',
    concluidaComTimer: n => (n === 1 ? 'O timer que estava rodando nela foi parado e registrado.' : `Os ${n} timers que estavam rodando nela foram parados e registrados.`),
    relatorioNaFila: 'Relatório na fila.',
    relatorioNaFilaDescricao: 'O arquivo fica disponível em Relatórios assim que for gerado.',
    visualizacaoSalva: nome => `Visualização "${nome}" salva.`,
    semanaEnviada: 'Semana enviada para aprovação.',
    envioRetirado: 'Envio retirado. A semana voltou a ficar aberta.',
    semanaAprovada: nome => `Semana de ${nome} aprovada.`,
    alteracoesSolicitadas: nome => `Alterações solicitadas a ${nome}.`,
    configSalva: 'Configurações salvas.',
    salvo: 'Lançamento atualizado.',
    movido: tarefa => `Lançamento movido para "${tarefa}".`,
    linhaExcluida: n => (n === 1 ? '1 lançamento excluído.' : `${n} lançamentos excluídos.`),
    tarefaCriada: nome => `Tarefa "${nome}" criada.`,
  },
  timer: {
    rotulo: 'Registrar tempo', iniciar: 'Iniciar timer', parar: 'Parar timer',
    rodandoEm: tarefa => `Timer rodando em ${tarefa}`,
    hoje: dur => `Hoje: ${dur}`, hojeDe: (dur, meta) => `Hoje: ${dur} de ${meta}`,
    lancamentosDeHoje: 'Lançamentos de hoje', nenhumHoje: 'Nenhum tempo registrado hoje.', retomar: 'Retomar',
    abrirTimesheet: 'Abrir meu timesheet',
    esquecidoTitulo: dur => `O timer está rodando há ${dur}.`,
    esquecidoDescricao: 'Confira se ele ficou ligado sem querer antes de gravar.',
    ajustarFim: 'Ajustar o fim', manter: 'Manter', descartar: 'Descartar', fimEm: 'Termina às',
    semPermissao: 'Seu tipo de membro permite apenas leitura. Registrar tempo exige outro tipo de membro.',
    descartado: 'Timer descartado sem registro.',
  },
  form: {
    pessoa: 'Registrar para', duracaoPlaceholder: 'Digite o tempo (ex.: 3h 20m) ou inicie o timer',
    leitura: dur => `Será registrado como ${dur}.`, mais24: 'Mais de 24 horas. Confira o valor antes de salvar.',
    naoEntendi: 'Formato não reconhecido. Use 3h 20m, 1:30 ou 45m.', tarefa: 'Tarefa',
    tarefaPlaceholder: 'Selecionar tarefa (opcional)', buscarTarefa: 'Buscar tarefa rápida', data: 'Data', inicio: 'Início',
    fim: 'Fim', nota: 'Nota', notaPlaceholder: 'Descreva o que foi feito (opcional)', faturavel: 'Faturável',
    salvarAlteracoes: 'Salvar alterações',
    sobreposicao: intervalo => `O intervalo coincide com outro lançamento (${intervalo}). O registro pode ser salvo mesmo assim.`,
    fimAntesDoInicio: 'O fim precisa ser depois do início.',
    editando: 'Editando lançamento', voce: 'Você', iniciarTimer: 'Iniciar timer', pararTimer: 'Parar timer',
  },
  campo: {
    rotulo: 'Tempo registrado', iniciar: 'Iniciar', totalDaTarefa: 'Total da tarefa', lancamentos: 'Lançamentos',
    registros: n => (n === 1 ? '1 lançamento' : `${n} lançamentos`), nenhum: 'Nenhum tempo registrado nesta tarefa.',
    origem: { timer: 'Registrado pelo timer', manual: 'Digitado', editado: 'Editado depois de gravado' },
    semPermissao: 'Somente o criador, o Responsável e os colaboradores registram tempo nesta tarefa.',
    concluidaAberta: 'A tarefa está concluída. O tempo continua aberto para registro e correção.',
    acoesDoLancamento: 'Ações do lançamento', abrirLancamentos: 'Abrir o tempo registrado', novidade: 'Novo', parar: 'Parar', semTempo: 'Nenhum tempo registrado',
  },
  tarefas: {
    titulo: 'Tarefas Rápidas', visualizar: 'Visualizar', pesquisar: 'Pesquisar tarefas...', criadoEm: 'Criado em',
    todoPeriodo: 'Todo o período', filtrosPorCampo: 'Filtros por campo', novaTarefa: 'Nova tarefa', extrair: 'Extrair relatório',
    alternarVista: 'Alternar visualização', arquivadas: 'Arquivadas', lixeira: 'Lixeira', recolher: 'Recolher filtros',
    nenhum: 'Nenhum Resultado', mostrando: (a, b, n) => `Mostrando ${a} a ${b} de ${n} resultados`, porPagina: '500 por página',
    relatorioPadrao: 'Relatório Padrão', criado: 'Criado:', vencimento: 'Vencimento:', atrasada: 'Atrasada',
    editarVisualizacao: 'Editar visualização', maisAcoes: 'Mais ações',
    colunas: { id: 'ID', name: 'Nome', created_at: 'Criada em', due_date: 'Vencimento', status: 'Status', assigned_to: 'Responsável', priority: 'Prioridade', tempo: 'Tempo registrado', collaborators: 'Colaboradores', external: 'Responsável externo' },
  },
  painel: {
    abas: { tarefa: 'Tarefa', item: 'Item', comentarios: 'Comentários', logs: 'Logs de Auditoria' }, reference: 'Reference',
    detalhes: 'Detalhes da tarefa', nome: 'Nome', descricao: 'Descrição', responsavel: 'Responsável', colaboradores: 'Colaboradores',
    prioridade: 'Prioridade', datas: 'DATAS', vencimento: 'Vencimento', vencimentoAjuda: 'Data planejada para a conclusão da tarefa.',
    vencimentoRegra: 'Depois desta data, a tarefa é marcada como atrasada.', prazoFinal: 'Prazo final',
    prazoFinalAjuda: 'Data em que a tarefa precisa estar concluída, como um prazo legal ou contratual.',
    prazoFinalRegra: 'O prazo final deve ser igual ou posterior ao vencimento e não altera o atraso.', semPrazo: 'Sem prazo final',
    salvarAlteracoes: 'Salvar alterações', guardarProgresso: 'Guardar progresso', concluirTarefa: 'Concluir tarefa', acao: 'Ação',
    concluidaPor: (nome, data) => `Tarefa concluída por ${nome} em ${data}.`,
    concluidaLeitura: 'O que foi preenchido aparece em modo leitura.', selecione: 'Por favor, selecione',
    origemSpaceflow: 'Criada pelo Spaceflow', itemVinculado: 'Item vinculado', aprovar: 'Aprovar', rejeitar: 'Rejeitar',
    palavras: (p, c) => `${p} palavras · ${c} caracteres`, fecharPainel: 'Fechar painel',
  },
  visualizacao: {
    titulo: 'Nova Visualização', nome: 'Nome da Visualização', nomeAjuda: 'Defina um nome claro e descritivo para esta visualização.',
    nomePlaceholder: 'Digite o nome da visualização', descricao: 'Descrição', descricaoPlaceholder: 'Descrição opcional para esta visualização',
    icone: 'Ícone', tipo: 'Tipo de Visualização', tabela: 'Tabela', kanban: 'Kanban',
    selecioneColunas: 'Selecione as colunas desejadas. O preview mostra como ficará.', disponiveis: 'CAMPOS DISPONÍVEIS',
    selecionarTodos: 'Selecionar todos', selecionadas: n => `COLUNAS SELECIONADAS (${n})`, agruparPor: 'Agrupar por',
    ordenarPor: 'Ordenar por', construtor: 'CONSTRUTOR VISUAL DE CARTÃO', passeOMouse: 'Passe o mouse em cada seção para configurar',
    cabecalho: 'Definir Campo Do Cabeçalho...', conteudo: 'Definir campo do conteúdo...', tags: 'Tags', adicionarTag: 'Adicionar tag',
    selecionarCampo: 'Selecionar campo', usuario: 'Definir campo de utilizador', datas: 'Definir campos de data',
    filtros: 'Filtros', visibilidade: 'Visibilidade', previa: 'Prévia do cartão', nomeObrigatorio: 'Informe o nome da visualização.',
    remover: 'Remover',
  },
  exportacao: { formatoTitulo: 'Formato de extração', formatoDescricao: 'Escolha um formato para extrair o relatório', excel: 'Excel', csv: 'CSV', dbf: 'DBF', gerando: 'Gerando', colunaTimesheet: 'Timesheet (horas)' },
  timesheet: {
    titulo: 'Timesheet', abas: { meu: 'Meu timesheet', equipe: 'Timesheet da equipe', aprovacoes: 'Aprovações' },
    exportar: 'Exportar', configuracoes: 'Configurações', estaSemana: 'Esta semana', anterior: 'Semana anterior',
    proxima: 'Próxima semana', ocultarFds: 'Ocultar fins de semana', grade: 'Grade', lancamentos: 'Lançamentos',
    faturavel: 'Faturável', todos: 'Todos', sim: 'Sim', nao: 'Não', origem: 'Origem', tarefa: 'Tarefa', total: 'Total',
    adicionarTarefa: 'Adicionar tarefa', buscarTarefa: 'Buscar tarefa rápida', novaTarefa: 'Nova tarefa', novaTarefaTitulo: 'Nova tarefa rápida',
    criar: 'Criar', nenhumaTarefa: 'Nenhuma tarefa encontrada.', novoLancamento: 'Novo lançamento', adicionarLancamento: dia => `Adicionar lançamento em ${dia}`, vazioTitulo: 'Nenhum tempo registrado nesta semana',
    vazioDescricao: 'Registre pelo timer do topo ou adicione tarefas à grade.', minhasTarefas: 'Adicionar minhas tarefas abertas',
    semanaPassada: 'Repetir as tarefas da semana passada', celulaCria: dur => `Ao sair do campo, cria um lançamento de ${dur}.`,
    celulaMenor: 'Para reduzir o tempo do dia, edite ou exclua os lançamentos abaixo.',
    menu: { alterarData: 'Alterar data', moverTarefa: 'Mover para outra tarefa', removerTarefa: 'Remover da tarefa', excluir: 'Excluir lançamento' },
    excluirLinha: 'Excluir os lançamentos da semana',
    confirmarExcluirLinha: n => (n === 1 ? 'Excluir 1 lançamento desta tarefa nesta semana?' : `Excluir ${n} lançamentos desta tarefa nesta semana?`),
    colunas: { tarefa: 'Tarefa', nota: 'Nota', faturavel: 'Faturável', origem: 'Origem', horario: 'Horário', duracao: 'Duração' },
    pessoa: 'Pessoa', jornada: 'Jornada', abrir: 'Abrir', voltarEquipe: 'Voltar para a equipe',
    timesheetDe: nome => `Timesheet de ${nome}`, somenteLeitura: 'Você visualiza este timesheet sem editar.',
    semAcessoTitulo: 'Sem acesso ao timesheet da equipe',
    semAcessoDescricao: 'Ver o tempo de outras pessoas exige a permissão "Ver o timesheet da equipe" no seu cargo.',
    enviar: 'Enviar para aprovação', retirarEnvio: 'Retirar envio', reenviar: 'Reenviar para aprovação', motivoDe: (a, m) => `Pedido de ${a}: ${m}`,
    statusSemana: { aberta: 'Não enviada', enviada: 'Enviada', alteracoes: 'Alterações solicitadas', aprovada: 'Aprovada' },
    travadaAviso: 'Semana enviada. Os lançamentos ficam travados até a revisão.',
    aprovadaAviso: 'Semana aprovada. Somente o owner altera os lançamentos.',
    alteracoesAviso: 'Ajuste os lançamentos e envie a semana de novo.',
    timerRodandoNaoEnvia: 'Pare o timer antes de enviar a semana.', metaDoDia: (dur, meta) => `${dur} de ${meta}`,
    acimaDaJornada: 'Acima da jornada', semana: 'Semana', linhaAcoes: 'Ações da linha', novaData: 'Nova data', aplicar: 'Aplicar',
    rodandoAgora: 'Rodando agora',
    resumoSemana: 'Total da semana', resumoFaturavel: 'Faturável', resumoJornada: 'Jornada da semana', deMeta: (a, b) => `${a} de ${b}`, totalDoDia: 'Total do dia', semMeta: 'Sem jornada neste dia',
  },
  aprovacoes: {
    revisar: 'Revisar', alteracoes: 'Alterações solicitadas', aprovadas: 'Aprovadas', todas: 'Todas', registrado: 'Registrado',
    jornada: 'Jornada', faturavel: 'Faturável', acima: 'Acima da jornada', aprovar: 'Aprovar', solicitar: 'Solicitar alterações',
    motivo: 'Motivo', motivoPlaceholder: 'Explique o que precisa ser ajustado', motivoObrigatorio: 'O motivo é obrigatório.',
    nenhuma: 'Nenhuma semana nesta lista.', enviar: 'Enviar', aprovadorAvisa: 'A pessoa recebe o motivo por notificação.',
  },
  revisao: {
    semana: 'Semana', todasAsSemanas: 'Todas as semanas', enviadaEm: 'Enviada em', pontos: 'Pontos para conferir', revisar: 'Revisar',
    aprovarSelecionadas: n => (n === 1 ? 'Aprovar 1 semana' : `Aprovar ${n} semanas`),
    selecionar: nome => `Selecionar a semana de ${nome}`, selecionarTodas: 'Selecionar todas as semanas para revisar',
    aprovadasEmLote: n => (n === 1 ? '1 semana aprovada.' : `${n} semanas aprovadas.`), acoes: 'Ações',
    voltar: 'Aprovações', posicao: (i, n) => `${i} de ${n} para revisar`, anterior: 'Semana anterior na fila', proxima: 'Próxima semana na fila',
    enviadaPor: (nome, quando) => `Enviada por ${nome} em ${quando}`, naoEnviada: 'Semana ainda não enviada.',
    reabrir: 'Reabrir semana', reaberta: nome => `Semana de ${nome} reaberta para edição.`,
    atividade: 'Atividade', ocultarAtividade: 'Ocultar atividade', mostrarAtividade: 'Mostrar atividade',
    semPontos: 'Nenhum ponto para conferir.', filaVazia: 'Todas as semanas enviadas foram revisadas.',
    ponto: {
      diaVazio: dias => `Dia de trabalho sem lançamento: ${dias}.`,
      semTarefa: n => (n === 1 ? '1 lançamento sem tarefa.' : `${n} lançamentos sem tarefa.`),
      editado: n => (n === 1 ? '1 lançamento editado depois de gravado.' : `${n} lançamentos editados depois de gravados.`),
      sobreposicao: n => (n === 1 ? '1 lançamento com horário sobreposto.' : `${n} lançamentos com horário sobreposto.`),
      acima: dur => `${dur} acima da jornada da semana.`,
    },
    abrirTarefa: 'Abrir tarefa', verLancamentos: 'Mostrar os lançamentos da linha',
    apontar: 'Apontar ajuste nesta linha', editarApontamento: 'Editar o ajuste apontado', removerApontamento: 'Remover o ajuste apontado',
    apontarTitulo: 'Apontar ajuste', apontarDescricao: tarefa => `O que precisa mudar em "${tarefa}".`,
    apontarPlaceholder: 'Descreva o ajuste desta linha', salvarApontamento: 'Salvar ajuste',
    apontadas: n => (n === 1 ? '1 linha com ajuste apontado' : `${n} linhas com ajuste apontado`),
    apontadaPeloAprovador: 'Ajuste pedido pelo aprovador',
    solicitarTitulo: 'Solicitar alterações e liberar a semana',
    solicitarExplica: nome => `Os lançamentos desta semana voltam a ser editáveis, e ${nome} recebe uma notificação com o pedido.`,
    oQueMudar: 'O que precisa mudar', oQueMudarAjuda: 'Obrigatório quando nenhuma linha tem ajuste apontado.',
    linhasApontadas: 'Linhas com ajuste apontado', nenhumaApontada: 'Nenhuma linha apontada. Aponte abaixo ou pelo menu de ações da linha na grade.',
    apontarNoModal: 'Apontar ajuste em uma linha', linha: 'Linha', escolhaLinha: 'Escolha a linha', ajusteDaLinha: 'O que ajustar nesta linha', adicionarAjuste: 'Adicionar ajuste', todasApontadas: 'Todas as linhas da semana já têm ajuste apontado.',
    obrigatorioSemLinha: 'Descreva o que precisa mudar ou aponte o ajuste numa linha.',
    comentarPlaceholder: 'Escreva um comentário', comentar: 'Comentar', semHistorico: 'Nenhuma atividade nesta semana.', voce: 'Você',
    evento: {
      enviada: nome => `${nome} enviou a semana para aprovação.`,
      reenviada: nome => `${nome} reenviou a semana com as alterações.`,
      retirada: nome => `${nome} retirou o envio.`,
      alteracoes: nome => `${nome} solicitou alterações.`,
      aprovada: nome => `${nome} aprovou a semana.`,
      reaberta: nome => `${nome} reabriu a semana para edição.`,
      comentario: nome => `${nome} comentou.`,
    },
  },
  grade: {
    tarefaLocal: 'Tarefa / Item', lancamentosN: n => (n === 1 ? '1 lançamento' : `${n} lançamentos`), faturavel: 'Faturável', naoFaturavel: 'Não faturável', semItem: 'Sem item',
    filtroFaturavel: 'Status faturável', faturaveis: 'Somente faturáveis', naoFaturaveis: 'Somente não faturáveis', concluidas: 'Tarefas concluídas', ocultarConcluidas: 'Ocultar tarefas concluídas',
    ordem: 'Ordenar', ordens: { adicao: 'Data de adição', nome: 'Nome da tarefa', tempo: 'Tempo registrado' },
    irParaAtual: 'Ir para o período atual', periodoDoTipo: 'Tipo de período', descricao: 'Descrição', inicio: 'Início', fim: 'Fim', tempoRegistrado: 'Tempo registrado',
    adicionarLancamento: 'Adicionar lançamento', pessoas: n => `Pessoas (${n})`, horasDe: nome => `Horas de ${nome}`,
    capacidade: 'Jornada', semComentarios: 'Nenhum comentário nesta semana. Escreva abaixo para registrar uma observação.', aprovacoesTitulo: 'Aprovações do timesheet',
    mostrarDia: dia => `Mostrar ou ocultar os lançamentos de ${dia}`,
  },
  config: {
    titulo: 'Configurações do timesheet', jornada: 'Jornada de trabalho',
    jornadaDescricao: 'Horas esperadas por dia. A meta do dia, a coluna Jornada e a aprovação usam estes valores.',
    padrao: 'Padrão do workspace', excecoes: 'Exceções por pessoa', adicionarExcecao: 'Adicionar exceção', aprovacao: 'Aprovação',
    aprovacaoDescricao: 'Quem aprova a semana de cada pessoa e até quando a semana deve ser enviada.', prazo: 'Prazo semanal',
    aprovador: 'Aprovador', semAprovador: 'Sem aprovação', horasPorDia: 'Horas por dia', totalSemana: h => `${h}h por semana`,
    prazoSexta: 'Sexta-feira, 18:00',
    aprovadorPadrao: 'Aprovador padrão', aprovadorPadraoAjuda: 'Aprova a semana de quem não está num grupo com regra nem tem exceção.',
    porGrupo: 'Por grupo', porGrupoAjuda: 'Todos os membros do grupo têm o mesmo aprovador.', adicionarGrupo: 'Adicionar grupo',
    membros: n => (n === 1 ? '1 membro' : `${n} membros`), excecoesAprovacaoAjuda: 'Para quem foge da regra do grupo ou do padrão.',
    excecoesJornadaAjuda: 'Para quem trabalha em outra jornada, como meio período.', adicionarPessoa: 'Adicionar pessoa',
    nenhumaExcecao: 'Nenhuma exceção.', buscar: 'Buscar pessoa',
    ordem: 'A exceção por pessoa vale primeiro; depois, a regra do grupo; depois, o aprovador padrão.',
    conferir: 'Conferir quem aprova', conferirPlaceholder: 'Escolha uma pessoa',
    resultado: {
      pessoa: a => `Aprovada por ${a}, por exceção.`, grupo: (a, g) => `Aprovada por ${a}, pela regra do grupo ${g}.`,
      padrao: a => `Aprovada por ${a}, pelo aprovador padrão.`, nenhum: 'Sem aprovação: a semana não precisa ser enviada.',
    },
    proprio: nome => `${nome} é o aprovador padrão e não aprova a própria semana. Adicione uma exceção para ${nome}.`, remover: 'Remover',
    diasDeTrabalho: 'Dias de trabalho', horasDiferentes: 'Horas diferentes em cada dia',
    resumoJornada: (d, w) => d === null ? `${w}h por semana` : `${d}h por dia · ${w}h por semana`,
    semDias: 'Nenhum dia de trabalho selecionado.', a: 'a',
    diasLongos: ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado', 'Domingo'],
    prazoDia: 'Dia do prazo', prazoHora: 'Hora do prazo', editarJornada: n => `Editar a jornada de ${n}`,
    excecoesVazio: 'Nenhuma exceção. Todos seguem o padrão do workspace.', gruposVazio: 'Nenhuma regra por grupo.', regraDoGrupo: 'Aprovador do grupo',
  },
  dias: ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'],
  periodo: {
    tipo: 'Período', dia: 'Dia', semana: 'Semana', mes: 'Mês', ano: 'Ano', intervalo: 'Intervalo personalizado',
    hoje: 'Hoje', esteMes: 'Este mês', esteAno: 'Este ano', anterior: 'Período anterior', proximo: 'Próximo período', de: 'De', ate: 'Até',
    totalPeriodo: 'Total do período', jornadaPeriodo: 'Jornada do período',
    somaPorSemana: 'Neste período, cada coluna soma uma semana. Para registrar tempo, abra a semana pelo cabeçalho da coluna.',
    somaPorMes: 'Neste período, cada coluna soma um mês. Para ver as semanas, abra o mês pelo cabeçalho da coluna.',
    abrirColuna: r => `Abrir ${r}`, semanaCurta: 'Sem.',
  },
  envios: {
    titulo: 'Meus envios', descricao: 'O status de cada semana sua na aprovação.', abrir: 'Abrir semana', todas: 'Todas',
    paraCorrigir: 'Para corrigir', aguardando: 'Aguardando', aprovadas: 'Aprovadas', naoEnviadas: 'Não enviadas', corrigir: 'Corrigir semana', enviar: 'Enviar semana',
    devolvidaPor: (nome, quando) => `Devolvida por ${nome} em ${quando}`, aprovadaPor: (nome, quando) => `Aprovada por ${nome} em ${quando}`,
    enviadaEm: quando => `Enviada em ${quando}`, retiradaEm: quando => `Envio retirado em ${quando}`, reabertaPor: (nome, quando) => `Reaberta por ${nome} em ${quando}`,
    naoEnviada: 'Ainda não enviada', ajustesNasLinhas: 'Ajustes apontados nas linhas', acoes: 'Ações da semana', faturavel: 'faturável', diaDaBarra: (dia, dur) => `${dia}: ${dur}`,
    retirar: 'Retirar envio', retirado: 'Envio retirado. A semana voltou a ser editável.',
    vazio: 'Nenhuma semana nesta lista.', registrado: 'Registrado',
    devolvidas: n => (n === 1 ? '1 semana com alterações solicitadas' : `${n} semanas com alterações solicitadas`),
    devolvidasDescricao: 'Corrija os lançamentos e reenvie a semana para aprovação.', ver: 'Ver meus envios', semanaAtual: 'Semana atual',
  },
}

const en: Textos = {
  locale: 'en',
  workspace: 'Alfa Operations',
  casca: {
    menuLateral: 'Workspace menu', buscar: 'Search...', membro: 'Member', modulos: 'Modules', configuracoes: 'Settings',
    ajuda: 'Help', trilha: 'Breadcrumb', recolherMenu: 'Collapse menu', abrirMenu: 'Open menu', voltar: 'Back',
    avancar: 'Forward', recarregar: 'Reload', suporte: 'Support', notificacoes: 'Notifications', idioma: 'Language',
    tema: 'Theme', conta: 'Your account', novo: 'New', favoritar: 'Add to favorites',
    itens: {
      inicio: 'Home', spaceflows: 'Spaceflows', categorias: 'Categories', tarefas: 'Tasks', painel: 'Dashboard',
      agendadas: 'Scheduled', rapidas: 'Quick', timesheet: 'Timesheet', agenda: 'Calendar', relatorios: 'Reports',
      knowledge: 'Knowledge', assinaturas: 'Signatures', visaoGeral: 'Overview', sistema: 'System', estrutura: 'Structure',
      gestaoDeMembros: 'Member management', interface: 'Interface', emails: 'Emails', integracoes: 'Integrations',
      agentesDeIa: 'AI agents', logs: 'Logs', releases: 'Releases', documentacao: 'Documentation',
    },
  },
  geral: { semTarefa: 'No task', desfazer: 'Undo', salvar: 'Save', cancelar: 'Cancel', fechar: 'Close', excluir: 'Delete', editar: 'Edit', hoje: 'Today', total: 'Total', novo: 'New' },
  status: { pending: 'Pending', working: 'In progress', blocked: 'Blocked', completed: 'Completed' },
  prioridade: { low: 'Low', normal: 'Normal', high: 'High', urgent: 'Urgent' },
  toasts: {
    timerTrocado: (tarefa, dur) => `Timer for "${tarefa}" stopped: ${dur} tracked.`,
    timerTrocadoDescricao: tarefa => `The timer now counts for "${tarefa}".`,
    timerParado: (dur, tarefa) => `${dur} tracked on "${tarefa}".`,
    registrado: (dur, tarefa) => `${dur} tracked on "${tarefa}".`,
    excluido: dur => `${dur} entry deleted.`,
    concluida: 'Task completed.',
    concluidaComTimer: n => (n === 1 ? 'The timer running on it was stopped and saved.' : `The ${n} timers running on it were stopped and saved.`),
    relatorioNaFila: 'Report queued.',
    relatorioNaFilaDescricao: 'The file becomes available in Reports once it is generated.',
    visualizacaoSalva: nome => `View "${nome}" saved.`,
    semanaEnviada: 'Week submitted for approval.',
    envioRetirado: 'Submission withdrawn. The week is open again.',
    semanaAprovada: nome => `${nome}'s week approved.`,
    alteracoesSolicitadas: nome => `Changes requested from ${nome}.`,
    configSalva: 'Settings saved.',
    salvo: 'Entry updated.',
    movido: tarefa => `Entry moved to "${tarefa}".`,
    linhaExcluida: n => (n === 1 ? '1 entry deleted.' : `${n} entries deleted.`),
    tarefaCriada: nome => `Task "${nome}" created.`,
  },
  timer: {
    rotulo: 'Track time', iniciar: 'Start timer', parar: 'Stop timer',
    rodandoEm: tarefa => `Timer running on ${tarefa}`,
    hoje: dur => `Today: ${dur}`, hojeDe: (dur, meta) => `Today: ${dur} of ${meta}`,
    lancamentosDeHoje: 'Today\'s entries', nenhumHoje: 'No time tracked today.', retomar: 'Resume',
    abrirTimesheet: 'Open my timesheet',
    esquecidoTitulo: dur => `The timer has been running for ${dur}.`,
    esquecidoDescricao: 'Check whether it was left on by mistake before saving.',
    ajustarFim: 'Adjust end time', manter: 'Keep', descartar: 'Discard', fimEm: 'Ends at',
    semPermissao: 'Your member type is read only. Tracking time requires another member type.',
    descartado: 'Timer discarded without an entry.',
  },
  form: {
    pessoa: 'Track for', duracaoPlaceholder: 'Enter time (e.g. 3h 20m) or start the timer',
    leitura: dur => `Will be tracked as ${dur}.`, mais24: 'More than 24 hours. Check the value before saving.',
    naoEntendi: 'Format not recognized. Use 3h 20m, 1:30 or 45m.', tarefa: 'Task',
    tarefaPlaceholder: 'Select task (optional)', buscarTarefa: 'Search quick task', data: 'Date', inicio: 'Start',
    fim: 'End', nota: 'Note', notaPlaceholder: 'Describe the work done (optional)', faturavel: 'Billable',
    salvarAlteracoes: 'Save changes',
    sobreposicao: intervalo => `This range overlaps another entry (${intervalo}). The entry can still be saved.`,
    fimAntesDoInicio: 'The end must be after the start.',
    editando: 'Editing entry', voce: 'You', iniciarTimer: 'Start timer', pararTimer: 'Stop timer',
  },
  campo: {
    rotulo: 'Time tracked', iniciar: 'Start', totalDaTarefa: 'Task total', lancamentos: 'Entries',
    registros: n => (n === 1 ? '1 entry' : `${n} entries`), nenhum: 'No time tracked on this task.',
    origem: { timer: 'Tracked by timer', manual: 'Typed', editado: 'Edited after saving' },
    semPermissao: 'Only the creator, the assignee and the collaborators track time on this task.',
    concluidaAberta: 'The task is completed. Time remains open for tracking and correction.',
    acoesDoLancamento: 'Entry actions', abrirLancamentos: 'Open tracked time', novidade: 'New', parar: 'Stop', semTempo: 'No time tracked',
  },
  tarefas: {
    titulo: 'Quick Tasks', visualizar: 'View', pesquisar: 'Search tasks...', criadoEm: 'Created on',
    todoPeriodo: 'All time', filtrosPorCampo: 'Field filters', novaTarefa: 'New task', extrair: 'Export report',
    alternarVista: 'Switch view', arquivadas: 'Archived', lixeira: 'Trash', recolher: 'Collapse filters',
    nenhum: 'No results', mostrando: (a, b, n) => `Showing ${a} to ${b} of ${n} results`, porPagina: '500 per page',
    relatorioPadrao: 'Standard report', criado: 'Created:', vencimento: 'Due:', atrasada: 'Overdue',
    editarVisualizacao: 'Edit view', maisAcoes: 'More actions',
    colunas: { id: 'ID', name: 'Name', created_at: 'Created on', due_date: 'Due date', status: 'Status', assigned_to: 'Assignee', priority: 'Priority', tempo: 'Time tracked', collaborators: 'Collaborators', external: 'External assignee' },
  },
  painel: {
    abas: { tarefa: 'Task', item: 'Item', comentarios: 'Comments', logs: 'Audit logs' }, reference: 'Reference',
    detalhes: 'Task details', nome: 'Name', descricao: 'Description', responsavel: 'Assignee', colaboradores: 'Collaborators',
    prioridade: 'Priority', datas: 'DATES', vencimento: 'Due date', vencimentoAjuda: 'Planned date for completing the task.',
    vencimentoRegra: 'After this date, the task is marked as overdue.', prazoFinal: 'Deadline',
    prazoFinalAjuda: 'Date by which the task must be completed, such as a legal or contractual deadline.',
    prazoFinalRegra: 'The deadline must be on or after the due date and does not change the overdue status.', semPrazo: 'No deadline',
    salvarAlteracoes: 'Save changes', guardarProgresso: 'Save progress', concluirTarefa: 'Complete task', acao: 'Action',
    concluidaPor: (nome, data) => `Task completed by ${nome} on ${data}.`,
    concluidaLeitura: 'The submitted content is shown in read-only mode.', selecione: 'Please select',
    origemSpaceflow: 'Created by Spaceflow', itemVinculado: 'Linked item', aprovar: 'Approve', rejeitar: 'Reject',
    palavras: (p, c) => `${p} words · ${c} characters`, fecharPainel: 'Close panel',
  },
  visualizacao: {
    titulo: 'New View', nome: 'View name', nomeAjuda: 'Give this view a clear, descriptive name.',
    nomePlaceholder: 'Enter the view name', descricao: 'Description', descricaoPlaceholder: 'Optional description for this view',
    icone: 'Icon', tipo: 'View type', tabela: 'Table', kanban: 'Kanban',
    selecioneColunas: 'Select the columns you want. The preview shows the result.', disponiveis: 'AVAILABLE FIELDS',
    selecionarTodos: 'Select all', selecionadas: n => `SELECTED COLUMNS (${n})`, agruparPor: 'Group by',
    ordenarPor: 'Sort by', construtor: 'VISUAL CARD BUILDER', passeOMouse: 'Hover over each section to configure',
    cabecalho: 'Set header field...', conteudo: 'Set content field...', tags: 'Tags', adicionarTag: 'Add tag',
    selecionarCampo: 'Select field', usuario: 'Set user field', datas: 'Set date fields',
    filtros: 'Filters', visibilidade: 'Visibility', previa: 'Card preview', nomeObrigatorio: 'Enter the view name.',
    remover: 'Remove',
  },
  exportacao: { formatoTitulo: 'Export format', formatoDescricao: 'Choose a format to export the report', excel: 'Excel', csv: 'CSV', dbf: 'DBF', gerando: 'Generating', colunaTimesheet: 'Timesheet (hours)' },
  timesheet: {
    titulo: 'Timesheet', abas: { meu: 'My timesheet', equipe: 'Team timesheet', aprovacoes: 'Approvals' },
    exportar: 'Export', configuracoes: 'Settings', estaSemana: 'This week', anterior: 'Previous week',
    proxima: 'Next week', ocultarFds: 'Hide weekends', grade: 'Grid', lancamentos: 'Entries',
    faturavel: 'Billable', todos: 'All', sim: 'Yes', nao: 'No', origem: 'Source', tarefa: 'Task', total: 'Total',
    adicionarTarefa: 'Add task', buscarTarefa: 'Search quick task', novaTarefa: 'New task', novaTarefaTitulo: 'New quick task',
    criar: 'Create', nenhumaTarefa: 'No tasks found.', novoLancamento: 'New entry', adicionarLancamento: dia => `Add entry on ${dia}`, vazioTitulo: 'No time tracked this week',
    vazioDescricao: 'Track with the top bar timer or add tasks to the grid.', minhasTarefas: 'Add my open tasks',
    semanaPassada: 'Repeat last week\'s tasks', celulaCria: dur => `When you leave the field, a ${dur} entry is created.`,
    celulaMenor: 'To reduce the day\'s time, edit or delete the entries below.',
    menu: { alterarData: 'Change date', moverTarefa: 'Move to another task', removerTarefa: 'Remove from task', excluir: 'Delete entry' },
    excluirLinha: 'Delete this week\'s entries',
    confirmarExcluirLinha: n => (n === 1 ? 'Delete 1 entry for this task this week?' : `Delete ${n} entries for this task this week?`),
    colunas: { tarefa: 'Task', nota: 'Note', faturavel: 'Billable', origem: 'Source', horario: 'Time', duracao: 'Duration' },
    pessoa: 'Person', jornada: 'Work schedule', abrir: 'Open', voltarEquipe: 'Back to team',
    timesheetDe: nome => `${nome}'s timesheet`, somenteLeitura: 'You can view this timesheet but not edit it.',
    semAcessoTitulo: 'No access to the team timesheet',
    semAcessoDescricao: 'Viewing other people\'s time requires the "View team timesheet" permission in your role.',
    enviar: 'Submit for approval', retirarEnvio: 'Withdraw submission', reenviar: 'Resubmit for approval', motivoDe: (a, m) => `Request from ${a}: ${m}`,
    statusSemana: { aberta: 'Not submitted', enviada: 'Submitted', alteracoes: 'Changes requested', aprovada: 'Approved' },
    travadaAviso: 'Week submitted. Entries are locked until review.',
    aprovadaAviso: 'Week approved. Only the owner can change entries.',
    alteracoesAviso: 'Adjust the entries and submit the week again.',
    timerRodandoNaoEnvia: 'Stop the timer before submitting the week.', metaDoDia: (dur, meta) => `${dur} of ${meta}`,
    acimaDaJornada: 'Over schedule', semana: 'Week', linhaAcoes: 'Row actions', novaData: 'New date', aplicar: 'Apply',
    rodandoAgora: 'Running now',
    resumoSemana: 'Week total', resumoFaturavel: 'Billable', resumoJornada: 'Weekly schedule', deMeta: (a, b) => `${a} of ${b}`, totalDoDia: 'Daily total', semMeta: 'No schedule on this day',
  },
  aprovacoes: {
    revisar: 'To review', alteracoes: 'Changes requested', aprovadas: 'Approved', todas: 'All', registrado: 'Tracked',
    jornada: 'Schedule', faturavel: 'Billable', acima: 'Over schedule', aprovar: 'Approve', solicitar: 'Request changes',
    motivo: 'Reason', motivoPlaceholder: 'Explain what needs to be adjusted', motivoObrigatorio: 'A reason is required.',
    nenhuma: 'No weeks in this list.', enviar: 'Send', aprovadorAvisa: 'The person receives the reason as a notification.',
  },
  revisao: {
    semana: 'Week', todasAsSemanas: 'All weeks', enviadaEm: 'Submitted on', pontos: 'Points to check', revisar: 'Review',
    aprovarSelecionadas: n => (n === 1 ? 'Approve 1 week' : `Approve ${n} weeks`),
    selecionar: nome => `Select ${nome}'s week`, selecionarTodas: 'Select all weeks to review',
    aprovadasEmLote: n => (n === 1 ? '1 week approved.' : `${n} weeks approved.`), acoes: 'Actions',
    voltar: 'Approvals', posicao: (i, n) => `${i} of ${n} to review`, anterior: 'Previous week in the queue', proxima: 'Next week in the queue',
    enviadaPor: (nome, quando) => `Submitted by ${nome} on ${quando}`, naoEnviada: 'Week not submitted yet.',
    reabrir: 'Reopen week', reaberta: nome => `${nome}'s week reopened for editing.`,
    atividade: 'Activity', ocultarAtividade: 'Hide activity', mostrarAtividade: 'Show activity',
    semPontos: 'No points to check.', filaVazia: 'Every submitted week has been reviewed.',
    ponto: {
      diaVazio: dias => `Workday without entries: ${dias}.`,
      semTarefa: n => (n === 1 ? '1 entry without a task.' : `${n} entries without a task.`),
      editado: n => (n === 1 ? '1 entry edited after it was saved.' : `${n} entries edited after they were saved.`),
      sobreposicao: n => (n === 1 ? '1 entry with an overlapping time.' : `${n} entries with overlapping times.`),
      acima: dur => `${dur} over the weekly schedule.`,
    },
    abrirTarefa: 'Open task', verLancamentos: 'Show the entries in this row',
    apontar: 'Flag an adjustment on this row', editarApontamento: 'Edit the flagged adjustment', removerApontamento: 'Remove the flagged adjustment',
    apontarTitulo: 'Flag adjustment', apontarDescricao: tarefa => `What needs to change in "${tarefa}".`,
    apontarPlaceholder: 'Describe the adjustment for this row', salvarApontamento: 'Save adjustment',
    apontadas: n => (n === 1 ? '1 row with a flagged adjustment' : `${n} rows with flagged adjustments`),
    apontadaPeloAprovador: 'Adjustment requested by the approver',
    solicitarTitulo: 'Request changes and unlock the week',
    solicitarExplica: nome => `The entries of this week become editable again, and ${nome} receives a notification with the request.`,
    oQueMudar: 'What needs to change', oQueMudarAjuda: 'Required when no row has a flagged adjustment.',
    linhasApontadas: 'Rows with flagged adjustments', nenhumaApontada: 'No rows flagged. Flag one below or from the row actions menu in the grid.',
    apontarNoModal: 'Flag an adjustment on a row', linha: 'Row', escolhaLinha: 'Choose the row', ajusteDaLinha: 'What to adjust on this row', adicionarAjuste: 'Add adjustment', todasApontadas: 'Every row of the week already has a flagged adjustment.',
    obrigatorioSemLinha: 'Describe what needs to change or flag the adjustment on a row.',
    comentarPlaceholder: 'Write a comment', comentar: 'Comment', semHistorico: 'No activity this week.', voce: 'You',
    evento: {
      enviada: nome => `${nome} submitted the week for approval.`,
      reenviada: nome => `${nome} resubmitted the week with the changes.`,
      retirada: nome => `${nome} withdrew the submission.`,
      alteracoes: nome => `${nome} requested changes.`,
      aprovada: nome => `${nome} approved the week.`,
      reaberta: nome => `${nome} reopened the week for editing.`,
      comentario: nome => `${nome} commented.`,
    },
  },
  grade: {
    tarefaLocal: 'Task / Item', lancamentosN: n => (n === 1 ? '1 entry' : `${n} entries`), faturavel: 'Billable', naoFaturavel: 'Non-billable', semItem: 'No item',
    filtroFaturavel: 'Billable status', faturaveis: 'Billable only', naoFaturaveis: 'Non-billable only', concluidas: 'Completed tasks', ocultarConcluidas: 'Hide completed tasks',
    ordem: 'Sort', ordens: { adicao: 'Date added', nome: 'Task name', tempo: 'Time tracked' },
    irParaAtual: 'Go to the current period', periodoDoTipo: 'Period type', descricao: 'Description', inicio: 'Start', fim: 'End', tempoRegistrado: 'Time tracked',
    adicionarLancamento: 'Add entry', pessoas: n => `People (${n})`, horasDe: nome => `${nome}'s hours`,
    capacidade: 'Schedule', semComentarios: 'No comments on this week. Write below to record a note.', aprovacoesTitulo: 'Timesheet approvals',
    mostrarDia: dia => `Show or hide the entries of ${dia}`,
  },
  config: {
    titulo: 'Timesheet settings', jornada: 'Work schedule',
    jornadaDescricao: 'Expected hours per day. The daily goal, the Schedule column and approvals use these values.',
    padrao: 'Workspace default', excecoes: 'Exceptions per person', adicionarExcecao: 'Add exception', aprovacao: 'Approval',
    aprovacaoDescricao: 'Who approves each person\'s week and when the week must be submitted.', prazo: 'Weekly deadline',
    aprovador: 'Approver', semAprovador: 'No approval', horasPorDia: 'Hours per day', totalSemana: h => `${h}h per week`,
    prazoSexta: 'Friday, 6:00 PM',
    aprovadorPadrao: 'Default approver', aprovadorPadraoAjuda: 'Approves the week of anyone not in a group with a rule and without an exception.',
    porGrupo: 'By group', porGrupoAjuda: 'Every member of the group has the same approver.', adicionarGrupo: 'Add group',
    membros: n => (n === 1 ? '1 member' : `${n} members`), excecoesAprovacaoAjuda: 'For people outside the group rule or the default.',
    excecoesJornadaAjuda: 'For people on another schedule, such as part time.', adicionarPessoa: 'Add person',
    nenhumaExcecao: 'No exceptions.', buscar: 'Search person',
    ordem: 'The person exception applies first, then the group rule, then the default approver.',
    conferir: 'Check who approves', conferirPlaceholder: 'Choose a person',
    resultado: {
      pessoa: a => `Approved by ${a}, by exception.`, grupo: (a, g) => `Approved by ${a}, by the ${g} group rule.`,
      padrao: a => `Approved by ${a}, by the default approver.`, nenhum: 'No approval: the week does not need to be submitted.',
    },
    proprio: nome => `${nome} is the default approver and cannot approve their own week. Add an exception for ${nome}.`, remover: 'Remove',
    diasDeTrabalho: 'Working days', horasDiferentes: 'Different hours on each day',
    resumoJornada: (d, w) => d === null ? `${w}h per week` : `${d}h per day · ${w}h per week`,
    semDias: 'No working day selected.', a: 'to',
    diasLongos: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    prazoDia: 'Deadline day', prazoHora: 'Deadline time', editarJornada: n => `Edit the schedule of ${n}`,
    excecoesVazio: 'No exceptions. Everyone follows the workspace default.', gruposVazio: 'No group rules.', regraDoGrupo: 'Group approver',
  },
  dias: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  periodo: {
    tipo: 'Period', dia: 'Day', semana: 'Week', mes: 'Month', ano: 'Year', intervalo: 'Custom range',
    hoje: 'Today', esteMes: 'This month', esteAno: 'This year', anterior: 'Previous period', proximo: 'Next period', de: 'From', ate: 'To',
    totalPeriodo: 'Period total', jornadaPeriodo: 'Period schedule',
    somaPorSemana: 'In this period, each column adds up one week. To track time, open the week from the column header.',
    somaPorMes: 'In this period, each column adds up one month. To see the weeks, open the month from the column header.',
    abrirColuna: r => `Open ${r}`, semanaCurta: 'Wk',
  },
  envios: {
    titulo: 'My submissions', descricao: 'The approval status of each of your weeks.', abrir: 'Open week', todas: 'All',
    paraCorrigir: 'To fix', aguardando: 'Pending', aprovadas: 'Approved', naoEnviadas: 'Not submitted', corrigir: 'Fix week', enviar: 'Submit week',
    devolvidaPor: (nome, quando) => `Returned by ${nome} on ${quando}`, aprovadaPor: (nome, quando) => `Approved by ${nome} on ${quando}`,
    enviadaEm: quando => `Submitted on ${quando}`, retiradaEm: quando => `Submission withdrawn on ${quando}`, reabertaPor: (nome, quando) => `Reopened by ${nome} on ${quando}`,
    naoEnviada: 'Not submitted yet', ajustesNasLinhas: 'Adjustments flagged on rows', acoes: 'Week actions', faturavel: 'billable', diaDaBarra: (dia, dur) => `${dia}: ${dur}`,
    retirar: 'Withdraw submission', retirado: 'Submission withdrawn. The week is editable again.',
    vazio: 'No weeks in this list.', registrado: 'Tracked',
    devolvidas: n => (n === 1 ? '1 week with changes requested' : `${n} weeks with changes requested`),
    devolvidasDescricao: 'Fix the entries and resubmit the week for approval.', ver: 'View my submissions', semanaAtual: 'Current week',
  },
}

const es: Textos = {
  locale: 'es',
  workspace: 'Operaciones Alfa',
  casca: {
    menuLateral: 'Menú del workspace', buscar: 'Buscar...', membro: 'Miembro', modulos: 'Módulos', configuracoes: 'Configuración',
    ajuda: 'Ayuda', trilha: 'Ruta', recolherMenu: 'Contraer el menú', abrirMenu: 'Abrir el menú', voltar: 'Volver',
    avancar: 'Avanzar', recarregar: 'Recargar', suporte: 'Soporte', notificacoes: 'Notificaciones', idioma: 'Idioma',
    tema: 'Tema', conta: 'Su cuenta', novo: 'Nuevo', favoritar: 'Agregar a favoritos',
    itens: {
      inicio: 'Inicio', spaceflows: 'Spaceflows', categorias: 'Categorías', tarefas: 'Tareas', painel: 'Panel',
      agendadas: 'Programadas', rapidas: 'Rápidas', timesheet: 'Timesheet', agenda: 'Agenda', relatorios: 'Informes',
      knowledge: 'Knowledge', assinaturas: 'Firmas', visaoGeral: 'Visión general', sistema: 'Sistema', estrutura: 'Estructura',
      gestaoDeMembros: 'Gestión de miembros', interface: 'Interfaz', emails: 'Correos', integracoes: 'Integraciones',
      agentesDeIa: 'Agentes de IA', logs: 'Logs', releases: 'Releases', documentacao: 'Documentación',
    },
  },
  geral: { semTarefa: 'Sin tarea', desfazer: 'Deshacer', salvar: 'Guardar', cancelar: 'Cancelar', fechar: 'Cerrar', excluir: 'Eliminar', editar: 'Editar', hoje: 'Hoy', total: 'Total', novo: 'Nuevo' },
  status: { pending: 'Pendiente', working: 'En curso', blocked: 'Bloqueada', completed: 'Completada' },
  prioridade: { low: 'Baja', normal: 'Normal', high: 'Alta', urgent: 'Urgente' },
  toasts: {
    timerTrocado: (tarefa, dur) => `Temporizador de "${tarefa}" detenido: ${dur} registrados.`,
    timerTrocadoDescricao: tarefa => `El temporizador ahora cuenta para "${tarefa}".`,
    timerParado: (dur, tarefa) => `${dur} registrados en "${tarefa}".`,
    registrado: (dur, tarefa) => `${dur} registrados en "${tarefa}".`,
    excluido: dur => `Registro de ${dur} eliminado.`,
    concluida: 'Tarea completada.',
    concluidaComTimer: n => (n === 1 ? 'El temporizador que corría en ella se detuvo y se registró.' : `Los ${n} temporizadores que corrían en ella se detuvieron y se registraron.`),
    relatorioNaFila: 'Informe en cola.',
    relatorioNaFilaDescricao: 'El archivo estará disponible en Informes en cuanto se genere.',
    visualizacaoSalva: nome => `Vista "${nome}" guardada.`,
    semanaEnviada: 'Semana enviada para aprobación.',
    envioRetirado: 'Envío retirado. La semana volvió a quedar abierta.',
    semanaAprovada: nome => `Semana de ${nome} aprobada.`,
    alteracoesSolicitadas: nome => `Cambios solicitados a ${nome}.`,
    configSalva: 'Configuración guardada.',
    salvo: 'Registro actualizado.',
    movido: tarefa => `Registro movido a "${tarefa}".`,
    linhaExcluida: n => (n === 1 ? '1 registro eliminado.' : `${n} registros eliminados.`),
    tarefaCriada: nome => `Tarea "${nome}" creada.`,
  },
  timer: {
    rotulo: 'Registrar tiempo', iniciar: 'Iniciar temporizador', parar: 'Detener temporizador',
    rodandoEm: tarefa => `Temporizador corriendo en ${tarefa}`,
    hoje: dur => `Hoy: ${dur}`, hojeDe: (dur, meta) => `Hoy: ${dur} de ${meta}`,
    lancamentosDeHoje: 'Registros de hoy', nenhumHoje: 'No hay tiempo registrado hoy.', retomar: 'Reanudar',
    abrirTimesheet: 'Abrir mi timesheet',
    esquecidoTitulo: dur => `El temporizador lleva ${dur} corriendo.`,
    esquecidoDescricao: 'Confirme si quedó encendido por error antes de guardar.',
    ajustarFim: 'Ajustar el fin', manter: 'Mantener', descartar: 'Descartar', fimEm: 'Termina a las',
    semPermissao: 'Su tipo de miembro solo permite lectura. Registrar tiempo requiere otro tipo de miembro.',
    descartado: 'Temporizador descartado sin registro.',
  },
  form: {
    pessoa: 'Registrar para', duracaoPlaceholder: 'Escriba el tiempo (ej.: 3h 20m) o inicie el temporizador',
    leitura: dur => `Se registrará como ${dur}.`, mais24: 'Más de 24 horas. Revise el valor antes de guardar.',
    naoEntendi: 'Formato no reconocido. Use 3h 20m, 1:30 o 45m.', tarefa: 'Tarea',
    tarefaPlaceholder: 'Seleccionar tarea (opcional)', buscarTarefa: 'Buscar tarea rápida', data: 'Fecha', inicio: 'Inicio',
    fim: 'Fin', nota: 'Nota', notaPlaceholder: 'Describa lo realizado (opcional)', faturavel: 'Facturable',
    salvarAlteracoes: 'Guardar cambios',
    sobreposicao: intervalo => `El intervalo coincide con otro registro (${intervalo}). El registro se puede guardar de todos modos.`,
    fimAntesDoInicio: 'El fin debe ser posterior al inicio.',
    editando: 'Editando registro', voce: 'Usted', iniciarTimer: 'Iniciar temporizador', pararTimer: 'Detener temporizador',
  },
  campo: {
    rotulo: 'Tiempo registrado', iniciar: 'Iniciar', totalDaTarefa: 'Total de la tarea', lancamentos: 'Registros',
    registros: n => (n === 1 ? '1 registro' : `${n} registros`), nenhum: 'No hay tiempo registrado en esta tarea.',
    origem: { timer: 'Registrado con temporizador', manual: 'Escrito a mano', editado: 'Editado después de guardar' },
    semPermissao: 'Solo el creador, el responsable y los colaboradores registran tiempo en esta tarea.',
    concluidaAberta: 'La tarea está completada. El tiempo sigue abierto para registro y corrección.',
    acoesDoLancamento: 'Acciones del registro', abrirLancamentos: 'Abrir el tiempo registrado', novidade: 'Nuevo', parar: 'Detener', semTempo: 'Sin tiempo registrado',
  },
  tarefas: {
    titulo: 'Tareas Rápidas', visualizar: 'Visualizar', pesquisar: 'Buscar tareas...', criadoEm: 'Creado el',
    todoPeriodo: 'Todo el período', filtrosPorCampo: 'Filtros por campo', novaTarefa: 'Nueva tarea', extrair: 'Exportar informe',
    alternarVista: 'Cambiar vista', arquivadas: 'Archivadas', lixeira: 'Papelera', recolher: 'Contraer filtros',
    nenhum: 'Ningún resultado', mostrando: (a, b, n) => `Mostrando ${a} a ${b} de ${n} resultados`, porPagina: '500 por página',
    relatorioPadrao: 'Informe estándar', criado: 'Creado:', vencimento: 'Vencimiento:', atrasada: 'Atrasada',
    editarVisualizacao: 'Editar vista', maisAcoes: 'Más acciones',
    colunas: { id: 'ID', name: 'Nombre', created_at: 'Creada el', due_date: 'Vencimiento', status: 'Estado', assigned_to: 'Responsable', priority: 'Prioridad', tempo: 'Tiempo registrado', collaborators: 'Colaboradores', external: 'Responsable externo' },
  },
  painel: {
    abas: { tarefa: 'Tarea', item: 'Ítem', comentarios: 'Comentarios', logs: 'Registros de auditoría' }, reference: 'Reference',
    detalhes: 'Detalles de la tarea', nome: 'Nombre', descricao: 'Descripción', responsavel: 'Responsable', colaboradores: 'Colaboradores',
    prioridade: 'Prioridad', datas: 'FECHAS', vencimento: 'Vencimiento', vencimentoAjuda: 'Fecha prevista para completar la tarea.',
    vencimentoRegra: 'Después de esta fecha, la tarea se marca como atrasada.', prazoFinal: 'Plazo final',
    prazoFinalAjuda: 'Fecha en que la tarea debe estar completada, como un plazo legal o contractual.',
    prazoFinalRegra: 'El plazo final debe ser igual o posterior al vencimiento y no cambia el atraso.', semPrazo: 'Sin plazo final',
    salvarAlteracoes: 'Guardar cambios', guardarProgresso: 'Guardar progreso', concluirTarefa: 'Completar tarea', acao: 'Acción',
    concluidaPor: (nome, data) => `Tarea completada por ${nome} el ${data}.`,
    concluidaLeitura: 'Lo que se completó aparece en modo lectura.', selecione: 'Seleccione',
    origemSpaceflow: 'Creada por Spaceflow', itemVinculado: 'Ítem vinculado', aprovar: 'Aprobar', rejeitar: 'Rechazar',
    palavras: (p, c) => `${p} palabras · ${c} caracteres`, fecharPainel: 'Cerrar panel',
  },
  visualizacao: {
    titulo: 'Nueva Vista', nome: 'Nombre de la vista', nomeAjuda: 'Defina un nombre claro y descriptivo para esta vista.',
    nomePlaceholder: 'Escriba el nombre de la vista', descricao: 'Descripción', descricaoPlaceholder: 'Descripción opcional para esta vista',
    icone: 'Ícono', tipo: 'Tipo de vista', tabela: 'Tabla', kanban: 'Kanban',
    selecioneColunas: 'Seleccione las columnas deseadas. La vista previa muestra el resultado.', disponiveis: 'CAMPOS DISPONIBLES',
    selecionarTodos: 'Seleccionar todos', selecionadas: n => `COLUMNAS SELECCIONADAS (${n})`, agruparPor: 'Agrupar por',
    ordenarPor: 'Ordenar por', construtor: 'CONSTRUCTOR VISUAL DE TARJETA', passeOMouse: 'Pase el mouse por cada sección para configurar',
    cabecalho: 'Definir campo del encabezado...', conteudo: 'Definir campo del contenido...', tags: 'Etiquetas', adicionarTag: 'Agregar etiqueta',
    selecionarCampo: 'Seleccionar campo', usuario: 'Definir campo de usuario', datas: 'Definir campos de fecha',
    filtros: 'Filtros', visibilidade: 'Visibilidad', previa: 'Vista previa de la tarjeta', nomeObrigatorio: 'Indique el nombre de la vista.',
    remover: 'Quitar',
  },
  exportacao: { formatoTitulo: 'Formato de exportación', formatoDescricao: 'Elija un formato para exportar el informe', excel: 'Excel', csv: 'CSV', dbf: 'DBF', gerando: 'Generando', colunaTimesheet: 'Timesheet (horas)' },
  timesheet: {
    titulo: 'Timesheet', abas: { meu: 'Mi timesheet', equipe: 'Timesheet del equipo', aprovacoes: 'Aprobaciones' },
    exportar: 'Exportar', configuracoes: 'Configuración', estaSemana: 'Esta semana', anterior: 'Semana anterior',
    proxima: 'Semana siguiente', ocultarFds: 'Ocultar fines de semana', grade: 'Cuadrícula', lancamentos: 'Registros',
    faturavel: 'Facturable', todos: 'Todos', sim: 'Sí', nao: 'No', origem: 'Origen', tarefa: 'Tarea', total: 'Total',
    adicionarTarefa: 'Agregar tarea', buscarTarefa: 'Buscar tarea rápida', novaTarefa: 'Nueva tarea', novaTarefaTitulo: 'Nueva tarea rápida',
    criar: 'Crear', nenhumaTarefa: 'No se encontraron tareas.', novoLancamento: 'Nuevo registro', adicionarLancamento: dia => `Agregar registro el ${dia}`, vazioTitulo: 'No hay tiempo registrado esta semana',
    vazioDescricao: 'Registre con el temporizador de la barra superior o agregue tareas a la cuadrícula.', minhasTarefas: 'Agregar mis tareas abiertas',
    semanaPassada: 'Repetir las tareas de la semana pasada', celulaCria: dur => `Al salir del campo, se crea un registro de ${dur}.`,
    celulaMenor: 'Para reducir el tiempo del día, edite o elimine los registros de abajo.',
    menu: { alterarData: 'Cambiar fecha', moverTarefa: 'Mover a otra tarea', removerTarefa: 'Quitar de la tarea', excluir: 'Eliminar registro' },
    excluirLinha: 'Eliminar los registros de la semana',
    confirmarExcluirLinha: n => (n === 1 ? '¿Eliminar 1 registro de esta tarea en esta semana?' : `¿Eliminar ${n} registros de esta tarea en esta semana?`),
    colunas: { tarefa: 'Tarea', nota: 'Nota', faturavel: 'Facturable', origem: 'Origen', horario: 'Horario', duracao: 'Duración' },
    pessoa: 'Persona', jornada: 'Jornada', abrir: 'Abrir', voltarEquipe: 'Volver al equipo',
    timesheetDe: nome => `Timesheet de ${nome}`, somenteLeitura: 'Usted ve este timesheet sin editar.',
    semAcessoTitulo: 'Sin acceso al timesheet del equipo',
    semAcessoDescricao: 'Ver el tiempo de otras personas requiere el permiso "Ver el timesheet del equipo" en su cargo.',
    enviar: 'Enviar para aprobación', retirarEnvio: 'Retirar envío', reenviar: 'Reenviar para aprobación', motivoDe: (a, m) => `Solicitud de ${a}: ${m}`,
    statusSemana: { aberta: 'No enviada', enviada: 'Enviada', alteracoes: 'Cambios solicitados', aprovada: 'Aprobada' },
    travadaAviso: 'Semana enviada. Los registros quedan bloqueados hasta la revisión.',
    aprovadaAviso: 'Semana aprobada. Solo el owner modifica los registros.',
    alteracoesAviso: 'Ajuste los registros y envíe la semana de nuevo.',
    timerRodandoNaoEnvia: 'Detenga el temporizador antes de enviar la semana.', metaDoDia: (dur, meta) => `${dur} de ${meta}`,
    acimaDaJornada: 'Por encima de la jornada', semana: 'Semana', linhaAcoes: 'Acciones de la fila', novaData: 'Nueva fecha', aplicar: 'Aplicar',
    rodandoAgora: 'Corriendo ahora',
    resumoSemana: 'Total de la semana', resumoFaturavel: 'Facturable', resumoJornada: 'Jornada de la semana', deMeta: (a, b) => `${a} de ${b}`, totalDoDia: 'Total del día', semMeta: 'Sin jornada este día',
  },
  aprovacoes: {
    revisar: 'Revisar', alteracoes: 'Cambios solicitados', aprovadas: 'Aprobadas', todas: 'Todas', registrado: 'Registrado',
    jornada: 'Jornada', faturavel: 'Facturable', acima: 'Por encima de la jornada', aprovar: 'Aprobar', solicitar: 'Solicitar cambios',
    motivo: 'Motivo', motivoPlaceholder: 'Explique qué debe ajustarse', motivoObrigatorio: 'El motivo es obligatorio.',
    nenhuma: 'Ninguna semana en esta lista.', enviar: 'Enviar', aprovadorAvisa: 'La persona recibe el motivo por notificación.',
  },
  revisao: {
    semana: 'Semana', todasAsSemanas: 'Todas las semanas', enviadaEm: 'Enviada el', pontos: 'Puntos para revisar', revisar: 'Revisar',
    aprovarSelecionadas: n => (n === 1 ? 'Aprobar 1 semana' : `Aprobar ${n} semanas`),
    selecionar: nome => `Seleccionar la semana de ${nome}`, selecionarTodas: 'Seleccionar todas las semanas para revisar',
    aprovadasEmLote: n => (n === 1 ? '1 semana aprobada.' : `${n} semanas aprobadas.`), acoes: 'Acciones',
    voltar: 'Aprobaciones', posicao: (i, n) => `${i} de ${n} para revisar`, anterior: 'Semana anterior en la cola', proxima: 'Siguiente semana en la cola',
    enviadaPor: (nome, quando) => `Enviada por ${nome} el ${quando}`, naoEnviada: 'Semana aún no enviada.',
    reabrir: 'Reabrir semana', reaberta: nome => `Semana de ${nome} reabierta para edición.`,
    atividade: 'Actividad', ocultarAtividade: 'Ocultar actividad', mostrarAtividade: 'Mostrar actividad',
    semPontos: 'Ningún punto para revisar.', filaVazia: 'Todas las semanas enviadas fueron revisadas.',
    ponto: {
      diaVazio: dias => `Día de trabajo sin registros: ${dias}.`,
      semTarefa: n => (n === 1 ? '1 registro sin tarea.' : `${n} registros sin tarea.`),
      editado: n => (n === 1 ? '1 registro editado después de guardado.' : `${n} registros editados después de guardados.`),
      sobreposicao: n => (n === 1 ? '1 registro con horario superpuesto.' : `${n} registros con horario superpuesto.`),
      acima: dur => `${dur} por encima de la jornada semanal.`,
    },
    abrirTarefa: 'Abrir tarea', verLancamentos: 'Mostrar los registros de la fila',
    apontar: 'Señalar un ajuste en esta fila', editarApontamento: 'Editar el ajuste señalado', removerApontamento: 'Quitar el ajuste señalado',
    apontarTitulo: 'Señalar ajuste', apontarDescricao: tarefa => `Qué debe cambiar en "${tarefa}".`,
    apontarPlaceholder: 'Describa el ajuste de esta fila', salvarApontamento: 'Guardar ajuste',
    apontadas: n => (n === 1 ? '1 fila con ajuste señalado' : `${n} filas con ajuste señalado`),
    apontadaPeloAprovador: 'Ajuste solicitado por el aprobador',
    solicitarTitulo: 'Solicitar cambios y desbloquear la semana',
    solicitarExplica: nome => `Los registros de esta semana vuelven a ser editables, y ${nome} recibe una notificación con la solicitud.`,
    oQueMudar: 'Qué debe cambiar', oQueMudarAjuda: 'Obligatorio cuando ninguna fila tiene un ajuste señalado.',
    linhasApontadas: 'Filas con ajuste señalado', nenhumaApontada: 'Ninguna fila señalada. Señale abajo o desde el menú de acciones de la fila en la cuadrícula.',
    apontarNoModal: 'Señalar ajuste en una fila', linha: 'Fila', escolhaLinha: 'Elija la fila', ajusteDaLinha: 'Qué ajustar en esta fila', adicionarAjuste: 'Agregar ajuste', todasApontadas: 'Todas las filas de la semana ya tienen un ajuste señalado.',
    obrigatorioSemLinha: 'Describa qué debe cambiar o señale el ajuste en una fila.',
    comentarPlaceholder: 'Escriba un comentario', comentar: 'Comentar', semHistorico: 'Ninguna actividad en esta semana.', voce: 'Usted',
    evento: {
      enviada: nome => `${nome} envió la semana para aprobación.`,
      reenviada: nome => `${nome} reenvió la semana con los cambios.`,
      retirada: nome => `${nome} retiró el envío.`,
      alteracoes: nome => `${nome} solicitó cambios.`,
      aprovada: nome => `${nome} aprobó la semana.`,
      reaberta: nome => `${nome} reabrió la semana para edición.`,
      comentario: nome => `${nome} comentó.`,
    },
  },
  grade: {
    tarefaLocal: 'Tarea / Ítem', lancamentosN: n => (n === 1 ? '1 registro' : `${n} registros`), faturavel: 'Facturable', naoFaturavel: 'No facturable', semItem: 'Sin ítem',
    filtroFaturavel: 'Estado facturable', faturaveis: 'Solo facturables', naoFaturaveis: 'Solo no facturables', concluidas: 'Tareas completadas', ocultarConcluidas: 'Ocultar tareas completadas',
    ordem: 'Ordenar', ordens: { adicao: 'Fecha de adición', nome: 'Nombre de la tarea', tempo: 'Tiempo registrado' },
    irParaAtual: 'Ir al período actual', periodoDoTipo: 'Tipo de período', descricao: 'Descripción', inicio: 'Inicio', fim: 'Fin', tempoRegistrado: 'Tiempo registrado',
    adicionarLancamento: 'Agregar registro', pessoas: n => `Personas (${n})`, horasDe: nome => `Horas de ${nome}`,
    capacidade: 'Jornada', semComentarios: 'No hay comentarios en esta semana. Escriba abajo para registrar una observación.', aprovacoesTitulo: 'Aprobaciones del timesheet',
    mostrarDia: dia => `Mostrar u ocultar los registros de ${dia}`,
  },
  config: {
    titulo: 'Configuración del timesheet', jornada: 'Jornada de trabajo',
    jornadaDescricao: 'Horas esperadas por día. La meta del día, la columna Jornada y la aprobación usan estos valores.',
    padrao: 'Predeterminado del workspace', excecoes: 'Excepciones por persona', adicionarExcecao: 'Agregar excepción', aprovacao: 'Aprobación',
    aprovacaoDescricao: 'Quién aprueba la semana de cada persona y hasta cuándo debe enviarse.', prazo: 'Plazo semanal',
    aprovador: 'Aprobador', semAprovador: 'Sin aprobación', horasPorDia: 'Horas por día', totalSemana: h => `${h} h por semana`,
    prazoSexta: 'Viernes, 18:00',
    aprovadorPadrao: 'Aprobador predeterminado', aprovadorPadraoAjuda: 'Aprueba la semana de quien no está en un grupo con regla ni tiene excepción.',
    porGrupo: 'Por grupo', porGrupoAjuda: 'Todos los miembros del grupo tienen el mismo aprobador.', adicionarGrupo: 'Agregar grupo',
    membros: n => (n === 1 ? '1 miembro' : `${n} miembros`), excecoesAprovacaoAjuda: 'Para quien queda fuera de la regla del grupo o del predeterminado.',
    excecoesJornadaAjuda: 'Para quien trabaja en otra jornada, como medio tiempo.', adicionarPessoa: 'Agregar persona',
    nenhumaExcecao: 'Ninguna excepción.', buscar: 'Buscar persona',
    ordem: 'La excepción por persona vale primero; después, la regla del grupo; después, el aprobador predeterminado.',
    conferir: 'Comprobar quién aprueba', conferirPlaceholder: 'Elija una persona',
    resultado: {
      pessoa: a => `Aprobada por ${a}, por excepción.`, grupo: (a, g) => `Aprobada por ${a}, por la regla del grupo ${g}.`,
      padrao: a => `Aprobada por ${a}, por el aprobador predeterminado.`, nenhum: 'Sin aprobación: la semana no necesita enviarse.',
    },
    proprio: nome => `${nome} es el aprobador predeterminado y no aprueba su propia semana. Agregue una excepción para ${nome}.`, remover: 'Quitar',
    diasDeTrabalho: 'Días de trabajo', horasDiferentes: 'Horas distintas en cada día',
    resumoJornada: (d, w) => d === null ? `${w} h por semana` : `${d} h por día · ${w} h por semana`,
    semDias: 'Ningún día de trabajo seleccionado.', a: 'a',
    diasLongos: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
    prazoDia: 'Día del plazo', prazoHora: 'Hora del plazo', editarJornada: n => `Editar la jornada de ${n}`,
    excecoesVazio: 'Ninguna excepción. Todos siguen el predeterminado del workspace.', gruposVazio: 'Ninguna regla por grupo.', regraDoGrupo: 'Aprobador del grupo',
  },
  dias: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'],
  periodo: {
    tipo: 'Período', dia: 'Día', semana: 'Semana', mes: 'Mes', ano: 'Año', intervalo: 'Rango personalizado',
    hoje: 'Hoy', esteMes: 'Este mes', esteAno: 'Este año', anterior: 'Período anterior', proximo: 'Período siguiente', de: 'Desde', ate: 'Hasta',
    totalPeriodo: 'Total del período', jornadaPeriodo: 'Jornada del período',
    somaPorSemana: 'En este período, cada columna suma una semana. Para registrar tiempo, abra la semana desde el encabezado de la columna.',
    somaPorMes: 'En este período, cada columna suma un mes. Para ver las semanas, abra el mes desde el encabezado de la columna.',
    abrirColuna: r => `Abrir ${r}`, semanaCurta: 'Sem.',
  },
  envios: {
    titulo: 'Mis envíos', descricao: 'El estado de aprobación de cada una de sus semanas.', abrir: 'Abrir semana', todas: 'Todas',
    paraCorrigir: 'Para corregir', aguardando: 'En espera', aprovadas: 'Aprobadas', naoEnviadas: 'No enviadas', corrigir: 'Corregir semana', enviar: 'Enviar semana',
    devolvidaPor: (nome, quando) => `Devuelta por ${nome} el ${quando}`, aprovadaPor: (nome, quando) => `Aprobada por ${nome} el ${quando}`,
    enviadaEm: quando => `Enviada el ${quando}`, retiradaEm: quando => `Envío retirado el ${quando}`, reabertaPor: (nome, quando) => `Reabierta por ${nome} el ${quando}`,
    naoEnviada: 'Aún no enviada', ajustesNasLinhas: 'Ajustes señalados en las filas', acoes: 'Acciones de la semana', faturavel: 'facturable', diaDaBarra: (dia, dur) => `${dia}: ${dur}`,
    retirar: 'Retirar envío', retirado: 'Envío retirado. La semana vuelve a ser editable.',
    vazio: 'Ninguna semana en esta lista.', registrado: 'Registrado',
    devolvidas: n => (n === 1 ? '1 semana con cambios solicitados' : `${n} semanas con cambios solicitados`),
    devolvidasDescricao: 'Corrija los registros y reenvíe la semana para aprobación.', ver: 'Ver mis envíos', semanaAtual: 'Semana actual',
  },
}

export const textos: Record<Idioma, Textos> = { 'pt-BR': pt, en, es }
