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
    novoLancamento: string, adicionarLancamento: (dia: string) => string, vazioTitulo: string, vazioDescricao: string, minhasTarefas: string, registrarTempo: string
    semanaPassada: string, celulaCria: (dur: string) => string, celulaMenor: string
    menu: { alterarData: string, moverTarefa: string, removerTarefa: string, excluir: string }, excluirLinha: string
    confirmarExcluirLinha: Plural, colunas: { tarefa: string, nota: string, faturavel: string, origem: string, horario: string, duracao: string }
    pessoa: string, jornada: string, abrir: string, voltarEquipe: string, timesheetDe: (nome: string) => string
    somenteLeitura: string, semAcessoTitulo: string, semAcessoDescricao: string, enviar: string, retirarEnvio: string, reenviar: string, motivoDe: (aprovador: string, motivo: string) => string
    statusSemana: Record<'aberta' | 'enviada' | 'alteracoes' | 'aprovada' | 'parcial', string>, travadaAviso: string, aprovadaAviso: string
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
    semana: string, todasAsSemanas: string, enviadaEm: string, pontos: string, revisar: string, aprovarSelecionadas: Plural, aprovarSelecionados: string, statusDaFila: string
    selecionar: (nome: string) => string, selecionarTodas: string, aprovadasEmLote: Plural, acoes: string
    voltar: string, posicao: (i: number, n: number) => string, anterior: string, proxima: string
    enviadaPor: (nome: string, quando: string) => string, naoEnviada: string, reabrir: string, reaberta: (nome: string) => string
    atividade: string, ocultarAtividade: string, mostrarAtividade: string, semPontos: string, filaVazia: string
    regrasDosAlertas: string, regra: { diaVazio: string, semTarefa: string, editado: string, sobreposicao: string, acima: string }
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
    exibir: string, modoDeVer: string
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
    resultado: { pessoa: (a: string) => string, grupo: (a: string, g: string) => string, padrao: (a: string) => string, nenhum: string, conflito: (a: string, gs: string) => string }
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
    todo: string, d7: string, d14: string, d30: string, m3: string, m6: string, ultimoAno: string
    semanaPassada: string, mesPassado: string, diaUnico: string, modoIntervalo: string, limparData: string
    campoDoFiltro: string, periodoDoEnvio: string, escolher: string
  }
  ritmo: {
    aba: string, descricao: string, ritmos: Record<'diario' | 'semanal' | 'mensal' | 'lancamento', string>, ajudaRitmo: Record<'diario' | 'semanal' | 'mensal' | 'lancamento', string>, adjetivo: Record<'diario' | 'semanal' | 'mensal' | 'lancamento', string>, rotulo: Record<'diario' | 'semanal' | 'mensal' | 'lancamento', string>
    naoDefinido: string, naoDefinidoAjuda: string, livreCurto: string, livreAjuda: string, livreComLancamento: string
    padrao: string, padraoAjuda: string, semPadraoAviso: string, porGrupo: string, porGrupoAjuda: string, excecoesAjuda: string
    gruposVazio: string, ritmo: string, prazo: string, prazoAjuda: string, prazoDias: (n: number) => string, prazoHora: string
    valeAPartir: (data: string) => string, conflitos: (n: number) => string, conflitosAjuda: string, conflitoEm: (grupos: string) => string
    conflitoEnvio: string, conflitoAprovador: string, grupoQueVale: string, semEscolha: string
    rotuloLivre: (prazo: string | null) => string
    origem: { pessoa: string, grupo: (g: string) => string, padrao: string, nenhuma: string, conflito: (gs: string) => string }
    enviar: string, nadaAEnviar: string, modalTitulo: string, modalDescricao: Record<'diario' | 'semanal' | 'mensal' | 'lancamento' | 'livre', string>
    complementar: string, complementarAjuda: string, reenvio: string, reenvioAjuda: string, foraDoPrazo: string, prazoAte: (q: string) => string
    lancamentosN: (n: number) => string, de: string, ate: string, nadaNoIntervalo: string, timerFora: string, enviarN: (n: number) => string
    enviados: (n: number) => string, enviadoSozinho: string, saiuDoEnvio: string, rotuloLancamento: (dia: string, hora: string) => string
    tipo: Record<'dia' | 'semana' | 'mes' | 'lancamento' | 'intervalo', string>, travado: string, travadoAprovado: string, colunaEnvio: string
    avisoEnviado: string, avisoAprovado: string, avisoParcial: string, porEnviar: (n: number) => string, periodo: string, periodoAtual: string
    intervaloEscolhido: string, comPrazoDe: (r: string) => string, conflitoNaPessoa: string, todosOsPeriodos: string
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
  /** Fase 4 (rodada 12): o tempo no item. */
  item: {
    lista: {
      itens: string, visualizar: string, pesquisar: string, criadoEm: string, todoPeriodo: string, exportar: string, colunas: string
      filtros: string, configurar: string, novoRegistro: string, acoes: string, acoesDoItem: string, referencia: string, nome: string
      mostrando: (n: number) => string, porPagina: string, redimensionar: string, fecharItem: string, nenhum: string, colunasTitulo: string
    }
    tempo: { rotulo: string, ajuda: string, grupo: string }
    filtroTempo: {
      titulo: string, maior: string, menor: string, entre: string, horas: string, e: string, aplicar: string, limpar: string
      chip: (op: 'maior' | 'menor' | 'entre', a: string, b: string) => string, remover: string, operador: string
    }
    painel: {
      identificacao: string, origem: string, historico: string, id: string, status: string, emailSolicitante: string
      criadoEm: string, atualizadoEm: string, ativo: string, maisAcoes: string, expandir: string, recolher: string
    }
    pastas: {
      visaoGeral: string, comentarios: string, logs: string, tarefas: string, anexos: string, editar: string, ocultar: string, excluir: string
      opcoes: string, novaPasta: string, mais: (n: number) => string, maisRotulo: (n: number) => string, pesquisar: string, foraDaBarra: string
      aplicarOrdem: string, ordemDaCategoria: string, foraDoEscopo: (nome: string) => string, nome: string
    }
    tarefas: {
      tarefasRapidas: string, visualizar: string, novaTarefa: string, pesquisar: string, filtrosPorCampo: string, nenhumResultado: string
      semDescricao: string, mostrando: (n: number) => string, totalDoItem: string, verNoTimesheet: string, outrasTarefas: (dur: string) => string
      tempoDaTarefa: (dur: string) => string, maisAcoes: string
    }
    troca: {
      campo: string, buscar: string, nenhum: string, tituloTrocar: string, tituloTirar: string, descricao: string
      passam: (n: number, dur: string, ref: string) => string, ficamSemItem: (n: number, dur: string) => string
      continuamAprovados: (n: number, dur: string, ref: string) => string, continuamEnviados: (n: number, dur: string, ref: string) => string
      confirmarTrocar: string, confirmarTirar: string, trocado: (ref: string) => string, tirado: string, tirar: string
    }
    filtros: {
      agruparPor: string, tarefa: string, item: string, dia: string, categoria: string, semItem: string, buscarItem: string
      nenhumItem: string, limpar: string, abrirItem: (rot: string) => string, recolherGrupo: (rot: string) => string, todos: string
      lancamentoEm: (dia: string) => string
    }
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
    semanaAprovada: nome => `Envio de ${nome} aprovado.`,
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
    criar: 'Criar', nenhumaTarefa: 'Nenhuma tarefa encontrada.', novoLancamento: 'Novo lançamento', adicionarLancamento: dia => `Adicionar lançamento em ${dia}`, vazioTitulo: 'Nenhum tempo registrado neste período',
    vazioDescricao: 'Adicione tarefas à grade ou registre o tempo, com ou sem tarefa.', minhasTarefas: 'Adicionar minhas tarefas abertas',
    registrarTempo: 'Registrar tempo',
    semanaPassada: 'Repetir as tarefas da semana passada', celulaCria: dur => `Ao sair do campo, cria um lançamento de ${dur}.`,
    celulaMenor: 'Para reduzir o tempo do dia, edite ou exclua os lançamentos abaixo.',
    menu: { alterarData: 'Alterar data', moverTarefa: 'Mover para outra tarefa', removerTarefa: 'Remover da tarefa', excluir: 'Excluir lançamento' },
    excluirLinha: 'Excluir os lançamentos da linha',
    confirmarExcluirLinha: n => (n === 1 ? 'Excluir 1 lançamento desta tarefa nesta semana?' : `Excluir ${n} lançamentos desta tarefa nesta semana?`),
    colunas: { tarefa: 'Tarefa', nota: 'Nota', faturavel: 'Faturável', origem: 'Origem', horario: 'Horário', duracao: 'Duração' },
    pessoa: 'Pessoa', jornada: 'Jornada', abrir: 'Abrir', voltarEquipe: 'Voltar para a equipe',
    timesheetDe: nome => `Timesheet de ${nome}`, somenteLeitura: 'Você visualiza este timesheet sem editar.',
    semAcessoTitulo: 'Sem acesso ao timesheet da equipe',
    semAcessoDescricao: 'Ver o tempo de outras pessoas exige a permissão "Ver o timesheet da equipe" no seu cargo.',
    enviar: 'Enviar para aprovação', retirarEnvio: 'Retirar envio', reenviar: 'Reenviar para aprovação', motivoDe: (a, m) => `Pedido de ${a}: ${m}`,
    statusSemana: { aberta: 'Não enviado', enviada: 'Enviado', alteracoes: 'Alterações solicitadas', aprovada: 'Aprovado', parcial: 'Enviado em parte' },
    travadaAviso: 'Semana enviada. Os lançamentos ficam travados até a revisão.',
    aprovadaAviso: 'Semana aprovada. Somente o owner altera os lançamentos.',
    alteracoesAviso: 'Corrija os lançamentos e reenvie para aprovação.',
    timerRodandoNaoEnvia: 'Pare o timer antes de enviar a semana.', metaDoDia: (dur, meta) => `${dur} de ${meta}`,
    acimaDaJornada: 'Acima da jornada', semana: 'Semana', linhaAcoes: 'Ações da linha', novaData: 'Nova data', aplicar: 'Aplicar',
    rodandoAgora: 'Rodando agora',
    resumoSemana: 'Total da semana', resumoFaturavel: 'Faturável', resumoJornada: 'Jornada da semana', deMeta: (a, b) => `${a} de ${b}`, totalDoDia: 'Total do dia', semMeta: 'Sem jornada neste dia',
  },
  aprovacoes: {
    revisar: 'Revisar', alteracoes: 'Alterações solicitadas', aprovadas: 'Aprovados', todas: 'Todos', registrado: 'Registrado',
    jornada: 'Jornada', faturavel: 'Faturável', acima: 'Acima da jornada', aprovar: 'Aprovar', solicitar: 'Solicitar alterações',
    motivo: 'Motivo', motivoPlaceholder: 'Explique o que precisa ser ajustado', motivoObrigatorio: 'O motivo é obrigatório.',
    nenhuma: 'Nenhum envio nesta lista.', enviar: 'Enviar', aprovadorAvisa: 'A pessoa recebe o motivo por notificação.',
  },
  revisao: {
    semana: 'Semana', todasAsSemanas: 'Todo o período', enviadaEm: 'Enviado em', pontos: 'Alertas', revisar: 'Revisar',
    aprovarSelecionadas: n => (n === 1 ? 'Aprovar 1 envio' : `Aprovar ${n} envios`), aprovarSelecionados: 'Aprovar selecionados', statusDaFila: 'Status da fila',
    selecionar: nome => `Selecionar o envio de ${nome}`, selecionarTodas: 'Selecionar todos os envios para revisar',
    aprovadasEmLote: n => (n === 1 ? '1 envio aprovado.' : `${n} envios aprovados.`), acoes: 'Ações',
    voltar: 'Voltar para Aprovações', posicao: (i, n) => `${i} de ${n} para revisar`, anterior: 'Envio anterior na fila', proxima: 'Próximo envio na fila',
    enviadaPor: (nome, quando) => `Enviado por ${nome} em ${quando}`, naoEnviada: 'Período ainda não enviado.',
    reabrir: 'Reabrir envio', reaberta: nome => `Envio de ${nome} reaberto para edição.`,
    atividade: 'Atividade', ocultarAtividade: 'Ocultar atividade', mostrarAtividade: 'Mostrar atividade',
    semPontos: 'Nenhum alerta neste envio.', filaVazia: 'Todos os envios foram revisados.',
    regrasDosAlertas: 'Cada alerta é uma regra fixa, calculada sobre os lançamentos do envio:',
    regra: {
      diaVazio: 'Dia de trabalho sem lançamento: dia do período, até hoje, com jornada maior que zero e nenhum lançamento. Não vale para envio de 1 lançamento nem para envio complementar.',
      semTarefa: 'Lançamento sem tarefa: lançamento gravado sem tarefa vinculada.',
      editado: 'Lançamento editado: duração, horário ou tarefa alterados depois que o lançamento foi gravado.',
      sobreposicao: 'Horário sobreposto: 2 lançamentos da mesma pessoa com intervalos que se cruzam.',
      acima: 'Acima da jornada: total do envio maior que a soma da jornada dos dias do período. Não vale para envio de 1 lançamento nem para envio complementar.',
    },
    ponto: {
      diaVazio: dias => `Dia de trabalho sem lançamento: ${dias}.`,
      semTarefa: n => (n === 1 ? '1 lançamento sem tarefa.' : `${n} lançamentos sem tarefa.`),
      editado: n => (n === 1 ? '1 lançamento editado depois de gravado.' : `${n} lançamentos editados depois de gravados.`),
      sobreposicao: n => (n === 1 ? '1 lançamento com horário sobreposto.' : `${n} lançamentos com horário sobreposto.`),
      acima: dur => `${dur} acima da jornada do período.`,
    },
    abrirTarefa: 'Abrir tarefa', verLancamentos: 'Mostrar os lançamentos da linha',
    apontar: 'Apontar ajuste nesta linha', editarApontamento: 'Editar o ajuste apontado', removerApontamento: 'Remover o ajuste apontado',
    apontarTitulo: 'Apontar ajuste', apontarDescricao: tarefa => `O que precisa mudar em "${tarefa}".`,
    apontarPlaceholder: 'Descreva o ajuste desta linha', salvarApontamento: 'Salvar ajuste',
    apontadas: n => (n === 1 ? '1 linha com ajuste apontado' : `${n} linhas com ajuste apontado`),
    apontadaPeloAprovador: 'Ajuste pedido pelo aprovador',
    solicitarTitulo: 'Solicitar alterações e liberar o envio',
    solicitarExplica: nome => `Os lançamentos deste envio voltam a ser editáveis, e ${nome} recebe uma notificação com o pedido.`,
    oQueMudar: 'O que precisa mudar', oQueMudarAjuda: 'Obrigatório quando nenhuma linha tem ajuste apontado.',
    linhasApontadas: 'Linhas com ajuste apontado', nenhumaApontada: 'Nenhuma linha apontada. Aponte abaixo ou pelo menu de ações da linha na grade.',
    apontarNoModal: 'Apontar ajuste em uma linha', linha: 'Linha', escolhaLinha: 'Escolha a linha', ajusteDaLinha: 'O que ajustar nesta linha', adicionarAjuste: 'Adicionar ajuste', todasApontadas: 'Todas as linhas do envio já têm ajuste apontado.',
    obrigatorioSemLinha: 'Descreva o que precisa mudar ou aponte o ajuste numa linha.',
    comentarPlaceholder: 'Escreva um comentário', comentar: 'Comentar', semHistorico: 'Nenhuma atividade neste envio.', voce: 'Você',
    evento: {
      enviada: nome => `${nome} enviou para aprovação.`,
      reenviada: nome => `${nome} reenviou com as alterações.`,
      retirada: nome => `${nome} retirou o envio.`,
      alteracoes: nome => `${nome} solicitou alterações.`,
      aprovada: nome => `${nome} aprovou o envio.`,
      reaberta: nome => `${nome} reabriu o envio para edição.`,
      comentario: nome => `${nome} comentou.`,
    },
  },
  grade: {
    tarefaLocal: 'Tarefa / Item', lancamentosN: n => (n === 1 ? '1 lançamento' : `${n} lançamentos`), faturavel: 'Faturável', naoFaturavel: 'Não faturável', semItem: 'Sem item',
    filtroFaturavel: 'Status faturável', faturaveis: 'Somente faturáveis', naoFaturaveis: 'Somente não faturáveis', concluidas: 'Tarefas concluídas', ocultarConcluidas: 'Ocultar tarefas concluídas', exibir: 'Exibir', modoDeVer: 'Modo de exibição',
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
    aprovacaoDescricao: 'Quem aprova os envios de cada pessoa. O ritmo e o prazo do envio ficam na aba Envio.', prazo: 'Prazo semanal',
    aprovador: 'Aprovador', semAprovador: 'Sem aprovação', horasPorDia: 'Horas por dia', totalSemana: h => `${h}h por semana`,
    prazoSexta: 'Sexta-feira, 18:00',
    aprovadorPadrao: 'Aprovador padrão', aprovadorPadraoAjuda: 'Aprova os envios de quem não está em um grupo com regra nem tem exceção.',
    porGrupo: 'Por grupo', porGrupoAjuda: 'Todos os membros do grupo têm o mesmo aprovador.', adicionarGrupo: 'Adicionar grupo',
    membros: n => (n === 1 ? '1 membro' : `${n} membros`), excecoesAprovacaoAjuda: 'Para quem foge da regra do grupo ou do padrão.',
    excecoesJornadaAjuda: 'Para quem trabalha em outra jornada, como meio período.', adicionarPessoa: 'Adicionar pessoa',
    nenhumaExcecao: 'Nenhuma exceção.', buscar: 'Buscar pessoa',
    ordem: 'A exceção por pessoa vale primeiro; depois, a regra do grupo; depois, o aprovador padrão.',
    conferir: 'Conferir quem aprova', conferirPlaceholder: 'Escolha uma pessoa',
    resultado: {
      pessoa: a => `Aprovada por ${a}, por exceção.`, grupo: (a, g) => `Aprovada por ${a}, pela regra do grupo ${g}.`,
      padrao: a => `Aprovada por ${a}, pelo aprovador padrão.`, nenhum: 'Sem aprovação: o tempo não precisa ser enviado.',
      conflito: (a, gs) => `Qualquer um entre ${a} pode aprovar, até o owner escolher entre ${gs}.`,
    },
    proprio: nome => `${nome} é o aprovador padrão e não aprova o próprio envio. Adicione uma exceção para ${nome}.`, remover: 'Remover',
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
    todo: 'Todo o período', d7: 'Últimos 7 dias', d14: 'Últimos 14 dias', d30: 'Últimos 30 dias', m3: 'Últimos 3 meses', m6: 'Últimos 6 meses', ultimoAno: 'Último ano',
    semanaPassada: 'Semana passada', mesPassado: 'Mês passado', diaUnico: 'Dia único', modoIntervalo: 'Intervalo', limparData: 'Limpar data',
    campoDoFiltro: 'Campo usado no filtro de período', periodoDoEnvio: 'Período do envio', escolher: 'Escolher o período',
  },
  ritmo: {
    aba: 'Envio',
    descricao: 'Defina de quanto em quanto tempo cada pessoa envia o tempo para aprovação. A exceção por pessoa vale primeiro, depois a regra do grupo, depois o padrão.',
    ritmos: { diario: 'Diário', semanal: 'Semanal', mensal: 'Mensal', lancamento: 'A cada lançamento' },
    ajudaRitmo: {
      diario: 'Cada dia é enviado separadamente.',
      semanal: 'A semana, de segunda a domingo, é enviada de uma vez.',
      mensal: 'O mês inteiro é enviado de uma vez.',
      lancamento: 'Cada lançamento é enviado para aprovação assim que é salvo.',
    },
    adjetivo: { diario: 'diário', semanal: 'semanal', mensal: 'mensal', lancamento: 'a cada lançamento' },
    rotulo: { diario: 'Envio diário', semanal: 'Envio semanal', mensal: 'Envio mensal', lancamento: 'Envio a cada lançamento' },
    naoDefinido: 'Não definido',
    naoDefinidoAjuda: 'Quem não tiver regra escolhe o intervalo de envio, sem prazo.',
    livreCurto: 'Intervalo livre',
    livreAjuda: 'A pessoa envia o intervalo que quiser: 1 dia, alguns dias ou 1 lançamento. O ritmo passa a ser o prazo: o período inteiro precisa estar enviado até o fim do prazo.',
    livreComLancamento: 'O ritmo A cada lançamento já envia cada lançamento sozinho.',
    padrao: 'Padrão do workspace',
    padraoAjuda: 'Vale para quem não está em um grupo com regra nem tem exceção.',
    semPadraoAviso: 'Sem padrão, quem não estiver em um grupo com regra escolhe o intervalo de envio e não tem prazo: não recebe lembrete nem aparece como atrasado.',
    porGrupo: 'Por grupo',
    porGrupoAjuda: 'A regra do grupo substitui o padrão para os membros dele.',
    excecoesAjuda: 'A exceção vale acima do grupo e do padrão.',
    gruposVazio: 'Nenhum grupo com regra própria.',
    ritmo: 'Ritmo',
    prazo: 'Prazo do envio',
    prazoAjuda: 'Contado a partir do último dia de cada período. Não se aplica ao ritmo A cada lançamento.',
    prazoDias: n => (n === 0 ? 'No último dia do período' : n === 1 ? '1 dia útil depois' : `${n} dias úteis depois`),
    prazoHora: 'Hora do prazo',
    valeAPartir: d => `Vale a partir de ${d}. Os envios feitos antes não mudam.`,
    conflitos: n => `Pessoas em grupos com regras diferentes (${n})`,
    conflitosAjuda: 'Escolha o grupo que vale para cada pessoa. A escolha vale para o ritmo de envio e para o aprovador.',
    conflitoEm: gs => `Está em ${gs}`,
    conflitoEnvio: 'Ritmo',
    conflitoAprovador: 'Aprovador',
    grupoQueVale: 'Grupo que vale',
    semEscolha: 'Enquanto não houver escolha, vale o ritmo mais curto, e qualquer um dos aprovadores dos grupos pode aprovar.',
    rotuloLivre: p => (p ? `Intervalo livre, prazo ${p}` : 'Intervalo livre'),
    origem: {
      pessoa: 'Regra: exceção definida pelo owner para você.',
      grupo: g => `Regra do grupo ${g}.`,
      padrao: 'Regra: padrão do workspace.',
      nenhuma: 'Nenhuma regra se aplica: escolha o intervalo de envio. Não há prazo.',
      conflito: gs => `Você está em ${gs}, com regras diferentes. Até o owner escolher o grupo que vale, aplica-se o ritmo mais curto.`,
    },
    enviar: 'Enviar para aprovação',
    nadaAEnviar: 'Não há lançamento por enviar.',
    modalTitulo: 'Enviar para aprovação',
    modalDescricao: {
      diario: 'Seu ritmo é diário: cada dia vai em um envio.',
      semanal: 'Seu ritmo é semanal: cada semana vai em um envio.',
      mensal: 'Seu ritmo é mensal: cada mês vai em um envio.',
      lancamento: 'Seu ritmo é a cada lançamento. Estes lançamentos ficaram sem envio.',
      livre: 'Escolha o intervalo do envio. Vão os lançamentos ainda não enviados.',
    },
    complementar: 'Complementar',
    complementarAjuda: 'O período já tem envio. Estes lançamentos entraram depois e vão em um envio complementar.',
    reenvio: 'Reenvio',
    reenvioAjuda: 'Envio devolvido com pedido de alterações.',
    foraDoPrazo: 'Fora do prazo',
    prazoAte: q => `Prazo: ${q}`,
    lancamentosN: n => (n === 1 ? '1 lançamento' : `${n} lançamentos`),
    de: 'De',
    ate: 'Até',
    nadaNoIntervalo: 'Nenhum lançamento por enviar neste intervalo.',
    timerFora: 'O timer em andamento fica fora deste envio. Ao parar o timer, o tempo entra como não enviado.',
    enviarN: n => (n === 1 ? 'Enviar 1 período' : `Enviar ${n} períodos`),
    enviados: n => (n === 1 ? 'Envio feito. Os lançamentos enviados ficam travados até a aprovação.' : `${n} envios feitos. Os lançamentos enviados ficam travados até a aprovação.`),
    enviadoSozinho: 'Enviado para aprovação, conforme o ritmo a cada lançamento.',
    saiuDoEnvio: 'O lançamento saiu do envio, porque a nova data está fora do período enviado. Ele volta a não enviado.',
    rotuloLancamento: (d, h) => `Lançamento de ${d}, ${h}`,
    tipo: { dia: 'Dia', semana: 'Semana', mes: 'Mês', lancamento: 'Lançamento', intervalo: 'Intervalo' },
    travado: 'Enviado. Para alterar, retire o envio em Meus envios.',
    travadoAprovado: 'Aprovado. Somente o owner altera.',
    colunaEnvio: 'Envio',
    avisoEnviado: 'Os lançamentos deste período foram enviados e ficam travados até a aprovação. Tempo novo entra como não enviado.',
    avisoAprovado: 'Período aprovado. Tempo novo entra como não enviado e vai em um envio complementar.',
    avisoParcial: 'Parte deste período já foi enviada. Os lançamentos enviados ficam travados; os outros continuam editáveis.',
    porEnviar: n => (n === 1 ? '1 período por enviar' : `${n} períodos por enviar`),
    periodo: 'Período',
    periodoAtual: 'Período atual',
    intervaloEscolhido: 'Intervalo escolhido',
    comPrazoDe: r => `O prazo segue o ritmo ${r}.`,
    conflitoNaPessoa: 'Conflito entre grupos',
    todosOsPeriodos: 'Todos os períodos',
  },
  envios: {
    titulo: 'Meus envios', descricao: 'O status de cada envio seu e o que falta enviar.', abrir: 'Abrir', todas: 'Todos',
    paraCorrigir: 'Para corrigir', aguardando: 'Aguardando', aprovadas: 'Aprovados', naoEnviadas: 'Não enviados', corrigir: 'Corrigir', enviar: 'Enviar',
    devolvidaPor: (nome, quando) => `Devolvido por ${nome} em ${quando}`, aprovadaPor: (nome, quando) => `Aprovado por ${nome} em ${quando}`,
    enviadaEm: quando => `Enviado em ${quando}`, retiradaEm: quando => `Envio retirado em ${quando}`, reabertaPor: (nome, quando) => `Reaberto por ${nome} em ${quando}`,
    naoEnviada: 'Ainda não enviado', ajustesNasLinhas: 'Ajustes apontados nas linhas', acoes: 'Ações do envio', faturavel: 'faturável', diaDaBarra: (dia, dur) => `${dia}: ${dur}`,
    retirar: 'Retirar envio', retirado: 'Envio retirado. Os lançamentos voltaram a ser editáveis.',
    vazio: 'Nenhum envio nesta lista.', registrado: 'Registrado',
    devolvidas: n => (n === 1 ? '1 envio com alterações solicitadas' : `${n} envios com alterações solicitadas`),
    devolvidasDescricao: 'Corrija os lançamentos e reenvie para aprovação.', ver: 'Ver meus envios', semanaAtual: 'Semana atual',
  },
  item: {
    lista: {
      itens: 'Itens', visualizar: 'Visualizar', pesquisar: 'Pesquisar...', criadoEm: 'Criado em', todoPeriodo: 'Todo o período',
      exportar: 'Exportar', colunas: 'Colunas', filtros: 'Filtros', configurar: 'Configurações', novoRegistro: 'Novo registro',
      acoes: 'Ações', acoesDoItem: 'Ações do item', referencia: 'Referência', nome: 'Nome',
      mostrando: n => `Mostrando 1 a ${n} de ${n} resultados`, porPagina: '100 por página', redimensionar: 'Redimensionar o painel do item',
      fecharItem: 'Fechar o item', nenhum: 'Nenhum item corresponde ao filtro.', colunasTitulo: 'Colunas da visualização',
    },
    tempo: { rotulo: 'Tempo registrado', ajuda: 'Soma do tempo lançado nas tarefas ligadas a este item.', grupo: 'Timesheet' },
    filtroTempo: {
      titulo: 'Tempo registrado', maior: 'Maior que', menor: 'Menor que', entre: 'Entre', horas: 'Horas', e: 'e', aplicar: 'Aplicar',
      limpar: 'Limpar', operador: 'Condição',
      chip: (op, a, b) => (op === 'entre' ? `Tempo registrado entre ${a}h e ${b}h` : `Tempo registrado ${op === 'maior' ? 'maior que' : 'menor que'} ${a}h`),
      remover: 'Remover o filtro de tempo registrado',
    },
    painel: {
      identificacao: 'Identificação', origem: 'Origem', historico: 'Histórico', id: 'ID', status: 'Status', emailSolicitante: 'E-mail do solicitante',
      criadoEm: 'Criado em', atualizadoEm: 'Atualizado em', ativo: 'Ativo', maisAcoes: 'Mais ações', expandir: 'Expandir o painel', recolher: 'Recolher o painel',
    },
    pastas: {
      visaoGeral: 'Visão Geral', comentarios: 'Comentários', logs: 'Logs de Auditoria', tarefas: 'Tarefas', anexos: 'Anexos', editar: 'Editar',
      ocultar: 'Ocultar', excluir: 'Excluir', opcoes: 'Opções da pasta', novaPasta: 'Nova pasta', mais: n => `+${n}`,
      maisRotulo: n => (n === 1 ? 'Mais 1 pasta' : `Mais ${n} pastas`), pesquisar: 'Pesquisar pasta...', foraDaBarra: 'Fora da barra',
      aplicarOrdem: 'Aplicar minha ordem para todos', ordemDaCategoria: 'Usar ordem da categoria',
      foraDoEscopo: nome => `A pasta ${nome} não faz parte desta proposta.`, nome: 'Nome',
    },
    tarefas: {
      tarefasRapidas: 'Tarefas Rápidas', visualizar: 'Visualizar', novaTarefa: 'Nova tarefa', pesquisar: 'Pesquisar tarefas...',
      filtrosPorCampo: 'Filtros por campo', nenhumResultado: 'Nenhum resultado', semDescricao: 'Sem descrição',
      mostrando: n => `Mostrando 1 a ${n} de ${n} resultados`, totalDoItem: 'Tempo registrado no item', verNoTimesheet: 'Ver no timesheet',
      outrasTarefas: dur => `O total inclui ${dur} de lançamentos travados de tarefas que mudaram de item.`,
      tempoDaTarefa: dur => `Tempo registrado: ${dur}`, maisAcoes: 'Mais ações',
    },
    troca: {
      campo: 'Item', buscar: 'Buscar por nome ou referência', nenhum: 'Nenhum item encontrado.',
      tituloTrocar: 'Trocar o item da tarefa?', tituloTirar: 'Tirar o item da tarefa?',
      descricao: 'Os lançamentos da tarefa acompanham o item. O lançamento enviado ou aprovado continua no item em que estava.',
      passam: (n, dur, ref) => (n === 1 ? `1 lançamento (${dur}) passa para ${ref}.` : `${n} lançamentos (${dur}) passam para ${ref}.`),
      ficamSemItem: (n, dur) => (n === 1 ? `1 lançamento (${dur}) fica sem item.` : `${n} lançamentos (${dur}) ficam sem item.`),
      continuamAprovados: (n, dur, ref) => (n === 1 ? `1 lançamento aprovado (${dur}) continua em ${ref}.` : `${n} lançamentos aprovados (${dur}) continuam em ${ref}.`),
      continuamEnviados: (n, dur, ref) => (n === 1 ? `1 lançamento enviado (${dur}) continua em ${ref}.` : `${n} lançamentos enviados (${dur}) continuam em ${ref}.`),
      confirmarTrocar: 'Trocar o item', confirmarTirar: 'Tirar o item', trocado: ref => `Item da tarefa alterado para ${ref}.`,
      tirado: 'Item retirado da tarefa.', tirar: 'Tirar o item',
    },
    filtros: {
      agruparPor: 'Agrupar por', tarefa: 'Tarefa', item: 'Item', dia: 'Dia', categoria: 'Categoria', semItem: 'Sem item',
      buscarItem: 'Buscar por nome ou referência', nenhumItem: 'Nenhum item encontrado.', limpar: 'Limpar filtros',
      abrirItem: rot => `Abrir o item ${rot}`, recolherGrupo: rot => `Mostrar ou ocultar as linhas de ${rot}`, todos: 'Todos',
      lancamentoEm: dia => `Lançamento de ${dia}`,
    },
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
    semanaAprovada: nome => `${nome}'s submission approved.`,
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
    criar: 'Create', nenhumaTarefa: 'No tasks found.', novoLancamento: 'New entry', adicionarLancamento: dia => `Add entry on ${dia}`, vazioTitulo: 'No time tracked in this period',
    vazioDescricao: 'Add tasks to the grid or track time, with or without a task.', minhasTarefas: 'Add my open tasks',
    registrarTempo: 'Track time',
    semanaPassada: 'Repeat last week\'s tasks', celulaCria: dur => `When you leave the field, a ${dur} entry is created.`,
    celulaMenor: 'To reduce the day\'s time, edit or delete the entries below.',
    menu: { alterarData: 'Change date', moverTarefa: 'Move to another task', removerTarefa: 'Remove from task', excluir: 'Delete entry' },
    excluirLinha: 'Delete the row\'s entries',
    confirmarExcluirLinha: n => (n === 1 ? 'Delete 1 entry for this task this week?' : `Delete ${n} entries for this task this week?`),
    colunas: { tarefa: 'Task', nota: 'Note', faturavel: 'Billable', origem: 'Source', horario: 'Time', duracao: 'Duration' },
    pessoa: 'Person', jornada: 'Work schedule', abrir: 'Open', voltarEquipe: 'Back to team',
    timesheetDe: nome => `${nome}'s timesheet`, somenteLeitura: 'You can view this timesheet but not edit it.',
    semAcessoTitulo: 'No access to the team timesheet',
    semAcessoDescricao: 'Viewing other people\'s time requires the "View team timesheet" permission in your role.',
    enviar: 'Submit for approval', retirarEnvio: 'Withdraw submission', reenviar: 'Resubmit for approval', motivoDe: (a, m) => `Request from ${a}: ${m}`,
    statusSemana: { aberta: 'Not submitted', enviada: 'Submitted', alteracoes: 'Changes requested', aprovada: 'Approved', parcial: 'Partly submitted' },
    travadaAviso: 'Week submitted. Entries are locked until review.',
    aprovadaAviso: 'Week approved. Only the owner can change entries.',
    alteracoesAviso: 'Fix the entries and resubmit for approval.',
    timerRodandoNaoEnvia: 'Stop the timer before submitting the week.', metaDoDia: (dur, meta) => `${dur} of ${meta}`,
    acimaDaJornada: 'Over schedule', semana: 'Week', linhaAcoes: 'Row actions', novaData: 'New date', aplicar: 'Apply',
    rodandoAgora: 'Running now',
    resumoSemana: 'Week total', resumoFaturavel: 'Billable', resumoJornada: 'Weekly schedule', deMeta: (a, b) => `${a} of ${b}`, totalDoDia: 'Daily total', semMeta: 'No schedule on this day',
  },
  aprovacoes: {
    revisar: 'To review', alteracoes: 'Changes requested', aprovadas: 'Approved', todas: 'All', registrado: 'Tracked',
    jornada: 'Schedule', faturavel: 'Billable', acima: 'Over schedule', aprovar: 'Approve', solicitar: 'Request changes',
    motivo: 'Reason', motivoPlaceholder: 'Explain what needs to be adjusted', motivoObrigatorio: 'A reason is required.',
    nenhuma: 'No submissions in this list.', enviar: 'Send', aprovadorAvisa: 'The person receives the reason as a notification.',
  },
  revisao: {
    semana: 'Week', todasAsSemanas: 'All time', enviadaEm: 'Submitted on', pontos: 'Alerts', revisar: 'Review',
    aprovarSelecionadas: n => (n === 1 ? 'Approve 1 submission' : `Approve ${n} submissions`), aprovarSelecionados: 'Approve selected', statusDaFila: 'Queue status',
    selecionar: nome => `Select ${nome}'s submission`, selecionarTodas: 'Select all submissions to review',
    aprovadasEmLote: n => (n === 1 ? '1 submission approved.' : `${n} submissions approved.`), acoes: 'Actions',
    voltar: 'Back to Approvals', posicao: (i, n) => `${i} of ${n} to review`, anterior: 'Previous submission in the queue', proxima: 'Next submission in the queue',
    enviadaPor: (nome, quando) => `Submitted by ${nome} on ${quando}`, naoEnviada: 'Period not submitted yet.',
    reabrir: 'Reopen submission', reaberta: nome => `${nome}'s submission reopened for editing.`,
    atividade: 'Activity', ocultarAtividade: 'Hide activity', mostrarAtividade: 'Show activity',
    semPontos: 'No alerts in this submission.', filaVazia: 'Every submission has been reviewed.',
    regrasDosAlertas: 'Each alert is a fixed rule, calculated on the entries in the submission:',
    regra: {
      diaVazio: 'Workday without entries: a day in the period, up to today, with a schedule above zero and no entries. Does not apply to a single-entry submission or a complementary submission.',
      semTarefa: 'Entry without a task: an entry saved with no linked task.',
      editado: 'Edited entry: duration, time or task changed after the entry was saved.',
      sobreposicao: 'Overlapping time: 2 entries by the same person whose ranges cross.',
      acima: 'Over schedule: submission total greater than the sum of the schedule for the days in the period. Does not apply to a single-entry submission or a complementary submission.',
    },
    ponto: {
      diaVazio: dias => `Workday without entries: ${dias}.`,
      semTarefa: n => (n === 1 ? '1 entry without a task.' : `${n} entries without a task.`),
      editado: n => (n === 1 ? '1 entry edited after it was saved.' : `${n} entries edited after they were saved.`),
      sobreposicao: n => (n === 1 ? '1 entry with an overlapping time.' : `${n} entries with overlapping times.`),
      acima: dur => `${dur} over the schedule for the period.`,
    },
    abrirTarefa: 'Open task', verLancamentos: 'Show the entries in this row',
    apontar: 'Flag an adjustment on this row', editarApontamento: 'Edit the flagged adjustment', removerApontamento: 'Remove the flagged adjustment',
    apontarTitulo: 'Flag adjustment', apontarDescricao: tarefa => `What needs to change in "${tarefa}".`,
    apontarPlaceholder: 'Describe the adjustment for this row', salvarApontamento: 'Save adjustment',
    apontadas: n => (n === 1 ? '1 row with a flagged adjustment' : `${n} rows with flagged adjustments`),
    apontadaPeloAprovador: 'Adjustment requested by the approver',
    solicitarTitulo: 'Request changes and unlock the submission',
    solicitarExplica: nome => `The entries of this submission become editable again, and ${nome} receives a notification with the request.`,
    oQueMudar: 'What needs to change', oQueMudarAjuda: 'Required when no row has a flagged adjustment.',
    linhasApontadas: 'Rows with flagged adjustments', nenhumaApontada: 'No rows flagged. Flag one below or from the row actions menu in the grid.',
    apontarNoModal: 'Flag an adjustment on a row', linha: 'Row', escolhaLinha: 'Choose the row', ajusteDaLinha: 'What to adjust on this row', adicionarAjuste: 'Add adjustment', todasApontadas: 'Every row of the submission already has a flagged adjustment.',
    obrigatorioSemLinha: 'Describe what needs to change or flag the adjustment on a row.',
    comentarPlaceholder: 'Write a comment', comentar: 'Comment', semHistorico: 'No activity in this submission.', voce: 'You',
    evento: {
      enviada: nome => `${nome} submitted for approval.`,
      reenviada: nome => `${nome} resubmitted with the changes.`,
      retirada: nome => `${nome} withdrew the submission.`,
      alteracoes: nome => `${nome} requested changes.`,
      aprovada: nome => `${nome} approved the submission.`,
      reaberta: nome => `${nome} reopened the submission for editing.`,
      comentario: nome => `${nome} commented.`,
    },
  },
  grade: {
    tarefaLocal: 'Task / Item', lancamentosN: n => (n === 1 ? '1 entry' : `${n} entries`), faturavel: 'Billable', naoFaturavel: 'Non-billable', semItem: 'No item',
    filtroFaturavel: 'Billable status', faturaveis: 'Billable only', naoFaturaveis: 'Non-billable only', concluidas: 'Completed tasks', ocultarConcluidas: 'Hide completed tasks', exibir: 'Display', modoDeVer: 'View mode',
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
    aprovacaoDescricao: 'Who approves each person\'s submissions. The submission rhythm and deadline are in the Submission tab.', prazo: 'Weekly deadline',
    aprovador: 'Approver', semAprovador: 'No approval', horasPorDia: 'Hours per day', totalSemana: h => `${h}h per week`,
    prazoSexta: 'Friday, 6:00 PM',
    aprovadorPadrao: 'Default approver', aprovadorPadraoAjuda: 'Approves the submissions of anyone not in a group with a rule and without an exception.',
    porGrupo: 'By group', porGrupoAjuda: 'Every member of the group has the same approver.', adicionarGrupo: 'Add group',
    membros: n => (n === 1 ? '1 member' : `${n} members`), excecoesAprovacaoAjuda: 'For people outside the group rule or the default.',
    excecoesJornadaAjuda: 'For people on another schedule, such as part time.', adicionarPessoa: 'Add person',
    nenhumaExcecao: 'No exceptions.', buscar: 'Search person',
    ordem: 'The person exception applies first, then the group rule, then the default approver.',
    conferir: 'Check who approves', conferirPlaceholder: 'Choose a person',
    resultado: {
      pessoa: a => `Approved by ${a}, by exception.`, grupo: (a, g) => `Approved by ${a}, by the ${g} group rule.`,
      padrao: a => `Approved by ${a}, by the default approver.`, nenhum: 'No approval: time does not need to be submitted.',
      conflito: (a, gs) => `Any of ${a} can approve until the owner chooses between ${gs}.`,
    },
    proprio: nome => `${nome} is the default approver and cannot approve their own submission. Add an exception for ${nome}.`, remover: 'Remove',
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
    todo: 'The entire period', d7: 'Last 7 days', d14: 'Last 14 days', d30: 'Last 30 days', m3: 'Last 3 months', m6: 'Last 6 months', ultimoAno: 'Last year',
    semanaPassada: 'Last week', mesPassado: 'Last month', diaUnico: 'Single day', modoIntervalo: 'Range', limparData: 'Clear date',
    campoDoFiltro: 'Field used in the period filter', periodoDoEnvio: 'Submission period', escolher: 'Choose the period',
  },
  ritmo: {
    aba: 'Submission',
    descricao: 'Set how often each person submits time for approval. The person exception applies first, then the group rule, then the default.',
    ritmos: { diario: 'Daily', semanal: 'Weekly', mensal: 'Monthly', lancamento: 'Every entry' },
    ajudaRitmo: {
      diario: 'Each day is submitted separately.',
      semanal: 'The week, Monday to Sunday, is submitted at once.',
      mensal: 'The whole month is submitted at once.',
      lancamento: 'Each entry is submitted for approval as soon as it is saved.',
    },
    adjetivo: { diario: 'daily', semanal: 'weekly', mensal: 'monthly', lancamento: 'every entry' },
    rotulo: { diario: 'Daily submission', semanal: 'Weekly submission', mensal: 'Monthly submission', lancamento: 'Submission on every entry' },
    naoDefinido: 'Not set',
    naoDefinidoAjuda: 'People without a rule choose the submission range, with no deadline.',
    livreCurto: 'Free range',
    livreAjuda: 'The person submits any range: 1 day, a few days or 1 entry. The cadence becomes the deadline: the whole period must be submitted by the deadline.',
    livreComLancamento: 'The Every entry cadence already submits each entry on its own.',
    padrao: 'Workspace default',
    padraoAjuda: 'Applies to people who are not in a group with a rule and have no exception.',
    semPadraoAviso: 'Without a default, people outside groups with a rule choose the submission range and have no deadline: they get no reminder and never show as late.',
    porGrupo: 'By group',
    porGrupoAjuda: 'The group rule replaces the default for its members.',
    excecoesAjuda: 'The exception applies above the group and the default.',
    gruposVazio: 'No group with its own rule.',
    ritmo: 'Cadence',
    prazo: 'Submission deadline',
    prazoAjuda: 'Counted from the last day of each period. Does not apply to the Every entry cadence.',
    prazoDias: n => (n === 0 ? 'On the last day of the period' : n === 1 ? '1 business day after' : `${n} business days after`),
    prazoHora: 'Deadline time',
    valeAPartir: d => `Applies from ${d}. Earlier submissions do not change.`,
    conflitos: n => `People in groups with different rules (${n})`,
    conflitosAjuda: 'Choose the group that applies to each person. The choice applies to the submission cadence and to the approver.',
    conflitoEm: gs => `In ${gs}`,
    conflitoEnvio: 'Cadence',
    conflitoAprovador: 'Approver',
    grupoQueVale: 'Group that applies',
    semEscolha: 'Until a choice is made, the shortest cadence applies, and any of the group approvers can approve.',
    rotuloLivre: p => (p ? `Free range, ${p} deadline` : 'Free range'),
    origem: {
      pessoa: 'Rule: exception set by the owner for you.',
      grupo: g => `${g} group rule.`,
      padrao: 'Rule: workspace default.',
      nenhuma: 'No rule applies: choose the submission range. There is no deadline.',
      conflito: gs => `You are in ${gs}, with different rules. Until the owner chooses the group that applies, the shortest cadence applies.`,
    },
    enviar: 'Submit for approval',
    nadaAEnviar: 'There are no entries to submit.',
    modalTitulo: 'Submit for approval',
    modalDescricao: {
      diario: 'Your cadence is daily: each day goes in one submission.',
      semanal: 'Your cadence is weekly: each week goes in one submission.',
      mensal: 'Your cadence is monthly: each month goes in one submission.',
      lancamento: 'Your cadence is every entry. These entries were left without a submission.',
      livre: 'Choose the submission range. Entries not yet submitted are included.',
    },
    complementar: 'Supplementary',
    complementarAjuda: 'The period already has a submission. These entries came in later and go in a supplementary submission.',
    reenvio: 'Resubmission',
    reenvioAjuda: 'Submission returned with a change request.',
    foraDoPrazo: 'Past deadline',
    prazoAte: q => `Deadline: ${q}`,
    lancamentosN: n => (n === 1 ? '1 entry' : `${n} entries`),
    de: 'From',
    ate: 'To',
    nadaNoIntervalo: 'No entries to submit in this range.',
    timerFora: 'The running timer stays out of this submission. When you stop the timer, the time comes in as not submitted.',
    enviarN: n => (n === 1 ? 'Submit 1 period' : `Submit ${n} periods`),
    enviados: n => (n === 1 ? 'Submission sent. Submitted entries are locked until approval.' : `${n} submissions sent. Submitted entries are locked until approval.`),
    enviadoSozinho: 'Submitted for approval, following the every entry cadence.',
    saiuDoEnvio: 'The entry left the submission because the new date is outside the submitted period. It is back to not submitted.',
    rotuloLancamento: (d, h) => `Entry on ${d}, ${h}`,
    tipo: { dia: 'Day', semana: 'Week', mes: 'Month', lancamento: 'Entry', intervalo: 'Range' },
    travado: 'Submitted. To change it, withdraw the submission in My submissions.',
    travadoAprovado: 'Approved. Only the owner can change it.',
    colunaEnvio: 'Submission',
    avisoEnviado: 'The entries in this period were submitted and stay locked until approval. New time comes in as not submitted.',
    avisoAprovado: 'Period approved. New time comes in as not submitted and goes in a supplementary submission.',
    avisoParcial: 'Part of this period was already submitted. Submitted entries are locked; the others remain editable.',
    porEnviar: n => (n === 1 ? '1 period to submit' : `${n} periods to submit`),
    periodo: 'Period',
    periodoAtual: 'Current period',
    intervaloEscolhido: 'Chosen range',
    comPrazoDe: r => `The deadline follows the ${r} cadence.`,
    conflitoNaPessoa: 'Group conflict',
    todosOsPeriodos: 'All periods',
  },
  envios: {
    titulo: 'My submissions', descricao: 'The status of each of your submissions and what is left to submit.', abrir: 'Open', todas: 'All',
    paraCorrigir: 'To fix', aguardando: 'Pending', aprovadas: 'Approved', naoEnviadas: 'Not submitted', corrigir: 'Fix', enviar: 'Submit',
    devolvidaPor: (nome, quando) => `Returned by ${nome} on ${quando}`, aprovadaPor: (nome, quando) => `Approved by ${nome} on ${quando}`,
    enviadaEm: quando => `Submitted on ${quando}`, retiradaEm: quando => `Submission withdrawn on ${quando}`, reabertaPor: (nome, quando) => `Reopened by ${nome} on ${quando}`,
    naoEnviada: 'Not submitted yet', ajustesNasLinhas: 'Adjustments flagged on rows', acoes: 'Submission actions', faturavel: 'billable', diaDaBarra: (dia, dur) => `${dia}: ${dur}`,
    retirar: 'Withdraw submission', retirado: 'Submission withdrawn. The entries are editable again.',
    vazio: 'No submissions in this list.', registrado: 'Tracked',
    devolvidas: n => (n === 1 ? '1 submission with changes requested' : `${n} submissions with changes requested`),
    devolvidasDescricao: 'Fix the entries and resubmit for approval.', ver: 'View my submissions', semanaAtual: 'Current week',
  },
  item: {
    lista: {
      itens: 'Items', visualizar: 'View', pesquisar: 'Search...', criadoEm: 'Created at', todoPeriodo: 'All time',
      exportar: 'Export', colunas: 'Columns', filtros: 'Filters', configurar: 'Settings', novoRegistro: 'New record',
      acoes: 'Actions', acoesDoItem: 'Item actions', referencia: 'Reference', nome: 'Name',
      mostrando: n => `Showing 1 to ${n} of ${n} results`, porPagina: '100 per page', redimensionar: 'Resize the item panel',
      fecharItem: 'Close the item', nenhum: 'No item matches the filter.', colunasTitulo: 'View columns',
    },
    tempo: { rotulo: 'Tracked time', ajuda: 'Sum of the time tracked in the tasks linked to this item.', grupo: 'Timesheet' },
    filtroTempo: {
      titulo: 'Tracked time', maior: 'Greater than', menor: 'Less than', entre: 'Between', horas: 'Hours', e: 'and', aplicar: 'Apply',
      limpar: 'Clear', operador: 'Condition',
      chip: (op, a, b) => (op === 'entre' ? `Tracked time between ${a}h and ${b}h` : `Tracked time ${op === 'maior' ? 'greater than' : 'less than'} ${a}h`),
      remover: 'Remove the tracked time filter',
    },
    painel: {
      identificacao: 'Identification', origem: 'Origin', historico: 'History', id: 'ID', status: 'Status', emailSolicitante: 'Requester email',
      criadoEm: 'Created at', atualizadoEm: 'Updated at', ativo: 'Active', maisAcoes: 'More actions', expandir: 'Expand the panel', recolher: 'Collapse the panel',
    },
    pastas: {
      visaoGeral: 'Overview', comentarios: 'Comments', logs: 'Audit Logs', tarefas: 'Tasks', anexos: 'Attachments', editar: 'Edit',
      ocultar: 'Hide', excluir: 'Delete', opcoes: 'Folder options', novaPasta: 'New folder', mais: n => `+${n}`,
      maisRotulo: n => (n === 1 ? '1 more folder' : `${n} more folders`), pesquisar: 'Search folder...', foraDaBarra: 'Outside the bar',
      aplicarOrdem: 'Apply my order to everyone', ordemDaCategoria: 'Use the category order',
      foraDoEscopo: nome => `The ${nome} folder is not part of this proposal.`, nome: 'Name',
    },
    tarefas: {
      tarefasRapidas: 'Quick Tasks', visualizar: 'View', novaTarefa: 'New task', pesquisar: 'Search tasks...',
      filtrosPorCampo: 'Filters by field', nenhumResultado: 'No results', semDescricao: 'No description',
      mostrando: n => `Showing 1 to ${n} of ${n} results`, totalDoItem: 'Time tracked in the item', verNoTimesheet: 'View in timesheet',
      outrasTarefas: dur => `The total includes ${dur} of locked entries from tasks that changed items.`,
      tempoDaTarefa: dur => `Tracked time: ${dur}`, maisAcoes: 'More actions',
    },
    troca: {
      campo: 'Item', buscar: 'Search by name or reference', nenhum: 'No item found.',
      tituloTrocar: 'Change the task item?', tituloTirar: 'Remove the item from the task?',
      descricao: 'The task entries follow the item. A submitted or approved entry stays in the item it was in.',
      passam: (n, dur, ref) => (n === 1 ? `1 entry (${dur}) moves to ${ref}.` : `${n} entries (${dur}) move to ${ref}.`),
      ficamSemItem: (n, dur) => (n === 1 ? `1 entry (${dur}) is left without an item.` : `${n} entries (${dur}) are left without an item.`),
      continuamAprovados: (n, dur, ref) => (n === 1 ? `1 approved entry (${dur}) stays in ${ref}.` : `${n} approved entries (${dur}) stay in ${ref}.`),
      continuamEnviados: (n, dur, ref) => (n === 1 ? `1 submitted entry (${dur}) stays in ${ref}.` : `${n} submitted entries (${dur}) stay in ${ref}.`),
      confirmarTrocar: 'Change the item', confirmarTirar: 'Remove the item', trocado: ref => `Task item changed to ${ref}.`,
      tirado: 'Item removed from the task.', tirar: 'Remove the item',
    },
    filtros: {
      agruparPor: 'Group by', tarefa: 'Task', item: 'Item', dia: 'Day', categoria: 'Category', semItem: 'No item',
      buscarItem: 'Search by name or reference', nenhumItem: 'No item found.', limpar: 'Clear filters',
      abrirItem: rot => `Open the item ${rot}`, recolherGrupo: rot => `Show or hide the rows of ${rot}`, todos: 'All',
      lancamentoEm: dia => `Entry on ${dia}`,
    },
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
    semanaAprovada: nome => `Envío de ${nome} aprobado.`,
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
    criar: 'Crear', nenhumaTarefa: 'No se encontraron tareas.', novoLancamento: 'Nuevo registro', adicionarLancamento: dia => `Agregar registro el ${dia}`, vazioTitulo: 'No hay tiempo registrado en este período',
    vazioDescricao: 'Agregue tareas a la cuadrícula o registre el tiempo, con o sin tarea.', minhasTarefas: 'Agregar mis tareas abiertas',
    registrarTempo: 'Registrar tiempo',
    semanaPassada: 'Repetir las tareas de la semana pasada', celulaCria: dur => `Al salir del campo, se crea un registro de ${dur}.`,
    celulaMenor: 'Para reducir el tiempo del día, edite o elimine los registros de abajo.',
    menu: { alterarData: 'Cambiar fecha', moverTarefa: 'Mover a otra tarea', removerTarefa: 'Quitar de la tarea', excluir: 'Eliminar registro' },
    excluirLinha: 'Eliminar los registros de la fila',
    confirmarExcluirLinha: n => (n === 1 ? '¿Eliminar 1 registro de esta tarea en esta semana?' : `¿Eliminar ${n} registros de esta tarea en esta semana?`),
    colunas: { tarefa: 'Tarea', nota: 'Nota', faturavel: 'Facturable', origem: 'Origen', horario: 'Horario', duracao: 'Duración' },
    pessoa: 'Persona', jornada: 'Jornada', abrir: 'Abrir', voltarEquipe: 'Volver al equipo',
    timesheetDe: nome => `Timesheet de ${nome}`, somenteLeitura: 'Usted ve este timesheet sin editar.',
    semAcessoTitulo: 'Sin acceso al timesheet del equipo',
    semAcessoDescricao: 'Ver el tiempo de otras personas requiere el permiso "Ver el timesheet del equipo" en su cargo.',
    enviar: 'Enviar para aprobación', retirarEnvio: 'Retirar envío', reenviar: 'Reenviar para aprobación', motivoDe: (a, m) => `Solicitud de ${a}: ${m}`,
    statusSemana: { aberta: 'No enviado', enviada: 'Enviado', alteracoes: 'Cambios solicitados', aprovada: 'Aprobado', parcial: 'Enviado en parte' },
    travadaAviso: 'Semana enviada. Los registros quedan bloqueados hasta la revisión.',
    aprovadaAviso: 'Semana aprobada. Solo el owner modifica los registros.',
    alteracoesAviso: 'Corrija los registros y reenvíe para aprobación.',
    timerRodandoNaoEnvia: 'Detenga el temporizador antes de enviar la semana.', metaDoDia: (dur, meta) => `${dur} de ${meta}`,
    acimaDaJornada: 'Por encima de la jornada', semana: 'Semana', linhaAcoes: 'Acciones de la fila', novaData: 'Nueva fecha', aplicar: 'Aplicar',
    rodandoAgora: 'Corriendo ahora',
    resumoSemana: 'Total de la semana', resumoFaturavel: 'Facturable', resumoJornada: 'Jornada de la semana', deMeta: (a, b) => `${a} de ${b}`, totalDoDia: 'Total del día', semMeta: 'Sin jornada este día',
  },
  aprovacoes: {
    revisar: 'Revisar', alteracoes: 'Cambios solicitados', aprovadas: 'Aprobados', todas: 'Todos', registrado: 'Registrado',
    jornada: 'Jornada', faturavel: 'Facturable', acima: 'Por encima de la jornada', aprovar: 'Aprobar', solicitar: 'Solicitar cambios',
    motivo: 'Motivo', motivoPlaceholder: 'Explique qué debe ajustarse', motivoObrigatorio: 'El motivo es obligatorio.',
    nenhuma: 'Ningún envío en esta lista.', enviar: 'Enviar', aprovadorAvisa: 'La persona recibe el motivo por notificación.',
  },
  revisao: {
    semana: 'Semana', todasAsSemanas: 'Todo el período', enviadaEm: 'Enviado el', pontos: 'Alertas', revisar: 'Revisar',
    aprovarSelecionadas: n => (n === 1 ? 'Aprobar 1 envío' : `Aprobar ${n} envíos`), aprovarSelecionados: 'Aprobar seleccionados', statusDaFila: 'Estado de la cola',
    selecionar: nome => `Seleccionar el envío de ${nome}`, selecionarTodas: 'Seleccionar todos los envíos para revisar',
    aprovadasEmLote: n => (n === 1 ? '1 envío aprobado.' : `${n} envíos aprobados.`), acoes: 'Acciones',
    voltar: 'Volver a Aprobaciones', posicao: (i, n) => `${i} de ${n} para revisar`, anterior: 'Envío anterior en la cola', proxima: 'Siguiente envío en la cola',
    enviadaPor: (nome, quando) => `Enviado por ${nome} el ${quando}`, naoEnviada: 'Período aún no enviado.',
    reabrir: 'Reabrir envío', reaberta: nome => `Envío de ${nome} reabierto para edición.`,
    atividade: 'Actividad', ocultarAtividade: 'Ocultar actividad', mostrarAtividade: 'Mostrar actividad',
    semPontos: 'Ninguna alerta en este envío.', filaVazia: 'Todos los envíos fueron revisados.',
    regrasDosAlertas: 'Cada alerta es una regla fija, calculada sobre los registros del envío:',
    regra: {
      diaVazio: 'Día de trabajo sin registros: día del período, hasta hoy, con jornada mayor que cero y ningún registro. No se aplica al envío de 1 registro ni al envío complementario.',
      semTarefa: 'Registro sin tarea: registro guardado sin tarea vinculada.',
      editado: 'Registro editado: duración, horario o tarea modificados después de guardar el registro.',
      sobreposicao: 'Horario superpuesto: 2 registros de la misma persona con intervalos que se cruzan.',
      acima: 'Por encima de la jornada: total del envío mayor que la suma de la jornada de los días del período. No se aplica al envío de 1 registro ni al envío complementario.',
    },
    ponto: {
      diaVazio: dias => `Día de trabajo sin registros: ${dias}.`,
      semTarefa: n => (n === 1 ? '1 registro sin tarea.' : `${n} registros sin tarea.`),
      editado: n => (n === 1 ? '1 registro editado después de guardado.' : `${n} registros editados después de guardados.`),
      sobreposicao: n => (n === 1 ? '1 registro con horario superpuesto.' : `${n} registros con horario superpuesto.`),
      acima: dur => `${dur} por encima de la jornada del período.`,
    },
    abrirTarefa: 'Abrir tarea', verLancamentos: 'Mostrar los registros de la fila',
    apontar: 'Señalar un ajuste en esta fila', editarApontamento: 'Editar el ajuste señalado', removerApontamento: 'Quitar el ajuste señalado',
    apontarTitulo: 'Señalar ajuste', apontarDescricao: tarefa => `Qué debe cambiar en "${tarefa}".`,
    apontarPlaceholder: 'Describa el ajuste de esta fila', salvarApontamento: 'Guardar ajuste',
    apontadas: n => (n === 1 ? '1 fila con ajuste señalado' : `${n} filas con ajuste señalado`),
    apontadaPeloAprovador: 'Ajuste solicitado por el aprobador',
    solicitarTitulo: 'Solicitar cambios y desbloquear el envío',
    solicitarExplica: nome => `Los registros de este envío vuelven a ser editables, y ${nome} recibe una notificación con la solicitud.`,
    oQueMudar: 'Qué debe cambiar', oQueMudarAjuda: 'Obligatorio cuando ninguna fila tiene un ajuste señalado.',
    linhasApontadas: 'Filas con ajuste señalado', nenhumaApontada: 'Ninguna fila señalada. Señale abajo o desde el menú de acciones de la fila en la cuadrícula.',
    apontarNoModal: 'Señalar ajuste en una fila', linha: 'Fila', escolhaLinha: 'Elija la fila', ajusteDaLinha: 'Qué ajustar en esta fila', adicionarAjuste: 'Agregar ajuste', todasApontadas: 'Todas las filas del envío ya tienen un ajuste señalado.',
    obrigatorioSemLinha: 'Describa qué debe cambiar o señale el ajuste en una fila.',
    comentarPlaceholder: 'Escriba un comentario', comentar: 'Comentar', semHistorico: 'Ninguna actividad en este envío.', voce: 'Usted',
    evento: {
      enviada: nome => `${nome} envió para aprobación.`,
      reenviada: nome => `${nome} reenvió con los cambios.`,
      retirada: nome => `${nome} retiró el envío.`,
      alteracoes: nome => `${nome} solicitó cambios.`,
      aprovada: nome => `${nome} aprobó el envío.`,
      reaberta: nome => `${nome} reabrió el envío para edición.`,
      comentario: nome => `${nome} comentó.`,
    },
  },
  grade: {
    tarefaLocal: 'Tarea / Ítem', lancamentosN: n => (n === 1 ? '1 registro' : `${n} registros`), faturavel: 'Facturable', naoFaturavel: 'No facturable', semItem: 'Sin ítem',
    filtroFaturavel: 'Estado facturable', faturaveis: 'Solo facturables', naoFaturaveis: 'Solo no facturables', concluidas: 'Tareas completadas', ocultarConcluidas: 'Ocultar tareas completadas', exibir: 'Mostrar', modoDeVer: 'Modo de visualización',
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
    aprovacaoDescricao: 'Quién aprueba los envíos de cada persona. El ritmo y el plazo del envío están en la pestaña Envío.', prazo: 'Plazo semanal',
    aprovador: 'Aprobador', semAprovador: 'Sin aprobación', horasPorDia: 'Horas por día', totalSemana: h => `${h} h por semana`,
    prazoSexta: 'Viernes, 18:00',
    aprovadorPadrao: 'Aprobador predeterminado', aprovadorPadraoAjuda: 'Aprueba los envíos de quien no está en un grupo con regla ni tiene excepción.',
    porGrupo: 'Por grupo', porGrupoAjuda: 'Todos los miembros del grupo tienen el mismo aprobador.', adicionarGrupo: 'Agregar grupo',
    membros: n => (n === 1 ? '1 miembro' : `${n} miembros`), excecoesAprovacaoAjuda: 'Para quien queda fuera de la regla del grupo o del predeterminado.',
    excecoesJornadaAjuda: 'Para quien trabaja en otra jornada, como medio tiempo.', adicionarPessoa: 'Agregar persona',
    nenhumaExcecao: 'Ninguna excepción.', buscar: 'Buscar persona',
    ordem: 'La excepción por persona vale primero; después, la regla del grupo; después, el aprobador predeterminado.',
    conferir: 'Comprobar quién aprueba', conferirPlaceholder: 'Elija una persona',
    resultado: {
      pessoa: a => `Aprobada por ${a}, por excepción.`, grupo: (a, g) => `Aprobada por ${a}, por la regla del grupo ${g}.`,
      padrao: a => `Aprobada por ${a}, por el aprobador predeterminado.`, nenhum: 'Sin aprobación: el tiempo no necesita enviarse.',
      conflito: (a, gs) => `Cualquiera entre ${a} puede aprobar hasta que el owner elija entre ${gs}.`,
    },
    proprio: nome => `${nome} es el aprobador predeterminado y no aprueba su propio envío. Agregue una excepción para ${nome}.`, remover: 'Quitar',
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
    todo: 'Todo el período', d7: 'Últimos 7 días', d14: 'Últimos 14 días', d30: 'Últimos 30 días', m3: 'Últimos 3 meses', m6: 'Últimos 6 meses', ultimoAno: 'Último año',
    semanaPassada: 'Semana pasada', mesPassado: 'Mes pasado', diaUnico: 'Día único', modoIntervalo: 'Intervalo', limparData: 'Limpiar fecha',
    campoDoFiltro: 'Campo usado en el filtro de período', periodoDoEnvio: 'Período del envío', escolher: 'Elegir el período',
  },
  ritmo: {
    aba: 'Envío',
    descricao: 'Defina cada cuánto tiempo cada persona envía el tiempo para aprobación. La excepción por persona vale primero, después la regla del grupo, después el valor predeterminado.',
    ritmos: { diario: 'Diario', semanal: 'Semanal', mensal: 'Mensual', lancamento: 'En cada registro' },
    ajudaRitmo: {
      diario: 'Cada día se envía por separado.',
      semanal: 'La semana, de lunes a domingo, se envía de una vez.',
      mensal: 'El mes completo se envía de una vez.',
      lancamento: 'Cada registro se envía para aprobación en cuanto se guarda.',
    },
    adjetivo: { diario: 'diario', semanal: 'semanal', mensal: 'mensual', lancamento: 'en cada registro' },
    rotulo: { diario: 'Envío diario', semanal: 'Envío semanal', mensal: 'Envío mensual', lancamento: 'Envío en cada registro' },
    naoDefinido: 'Sin definir',
    naoDefinidoAjuda: 'Quien no tenga regla elige el intervalo de envío, sin plazo.',
    livreCurto: 'Intervalo libre',
    livreAjuda: 'La persona envía el intervalo que quiera: 1 día, algunos días o 1 registro. El ritmo pasa a ser el plazo: el período completo debe estar enviado al final del plazo.',
    livreComLancamento: 'El ritmo En cada registro ya envía cada registro por sí solo.',
    padrao: 'Predeterminado del workspace',
    padraoAjuda: 'Vale para quien no está en un grupo con regla ni tiene excepción.',
    semPadraoAviso: 'Sin valor predeterminado, quien no esté en un grupo con regla elige el intervalo de envío y no tiene plazo: no recibe recordatorio ni aparece como atrasado.',
    porGrupo: 'Por grupo',
    porGrupoAjuda: 'La regla del grupo sustituye el valor predeterminado para sus miembros.',
    excecoesAjuda: 'La excepción vale por encima del grupo y del valor predeterminado.',
    gruposVazio: 'Ningún grupo con regla propia.',
    ritmo: 'Ritmo',
    prazo: 'Plazo del envío',
    prazoAjuda: 'Se cuenta desde el último día de cada período. No se aplica al ritmo En cada registro.',
    prazoDias: n => (n === 0 ? 'El último día del período' : n === 1 ? '1 día hábil después' : `${n} días hábiles después`),
    prazoHora: 'Hora del plazo',
    valeAPartir: d => `Vale a partir del ${d}. Los envíos anteriores no cambian.`,
    conflitos: n => `Personas en grupos con reglas diferentes (${n})`,
    conflitosAjuda: 'Elija el grupo que vale para cada persona. La elección vale para el ritmo de envío y para el aprobador.',
    conflitoEm: gs => `Está en ${gs}`,
    conflitoEnvio: 'Ritmo',
    conflitoAprovador: 'Aprobador',
    grupoQueVale: 'Grupo que vale',
    semEscolha: 'Mientras no haya elección, vale el ritmo más corto, y cualquiera de los aprobadores de los grupos puede aprobar.',
    rotuloLivre: p => (p ? `Intervalo libre, plazo ${p}` : 'Intervalo libre'),
    origem: {
      pessoa: 'Regla: excepción definida por el owner para usted.',
      grupo: g => `Regla del grupo ${g}.`,
      padrao: 'Regla: valor predeterminado del workspace.',
      nenhuma: 'No se aplica ninguna regla: elija el intervalo de envío. No hay plazo.',
      conflito: gs => `Usted está en ${gs}, con reglas diferentes. Hasta que el owner elija el grupo que vale, se aplica el ritmo más corto.`,
    },
    enviar: 'Enviar para aprobación',
    nadaAEnviar: 'No hay registros por enviar.',
    modalTitulo: 'Enviar para aprobación',
    modalDescricao: {
      diario: 'Su ritmo es diario: cada día va en un envío.',
      semanal: 'Su ritmo es semanal: cada semana va en un envío.',
      mensal: 'Su ritmo es mensual: cada mes va en un envío.',
      lancamento: 'Su ritmo es en cada registro. Estos registros quedaron sin envío.',
      livre: 'Elija el intervalo del envío. Van los registros aún no enviados.',
    },
    complementar: 'Complementario',
    complementarAjuda: 'El período ya tiene envío. Estos registros entraron después y van en un envío complementario.',
    reenvio: 'Reenvío',
    reenvioAjuda: 'Envío devuelto con solicitud de cambios.',
    foraDoPrazo: 'Fuera de plazo',
    prazoAte: q => `Plazo: ${q}`,
    lancamentosN: n => (n === 1 ? '1 registro' : `${n} registros`),
    de: 'Desde',
    ate: 'Hasta',
    nadaNoIntervalo: 'Ningún registro por enviar en este intervalo.',
    timerFora: 'El temporizador en curso queda fuera de este envío. Al detenerlo, el tiempo entra como no enviado.',
    enviarN: n => (n === 1 ? 'Enviar 1 período' : `Enviar ${n} períodos`),
    enviados: n => (n === 1 ? 'Envío realizado. Los registros enviados quedan bloqueados hasta la aprobación.' : `${n} envíos realizados. Los registros enviados quedan bloqueados hasta la aprobación.`),
    enviadoSozinho: 'Enviado para aprobación, según el ritmo en cada registro.',
    saiuDoEnvio: 'El registro salió del envío, porque la nueva fecha está fuera del período enviado. Vuelve a no enviado.',
    rotuloLancamento: (d, h) => `Registro del ${d}, ${h}`,
    tipo: { dia: 'Día', semana: 'Semana', mes: 'Mes', lancamento: 'Registro', intervalo: 'Intervalo' },
    travado: 'Enviado. Para modificarlo, retire el envío en Mis envíos.',
    travadoAprovado: 'Aprobado. Solo el owner lo modifica.',
    colunaEnvio: 'Envío',
    avisoEnviado: 'Los registros de este período se enviaron y quedan bloqueados hasta la aprobación. El tiempo nuevo entra como no enviado.',
    avisoAprovado: 'Período aprobado. El tiempo nuevo entra como no enviado y va en un envío complementario.',
    avisoParcial: 'Parte de este período ya se envió. Los registros enviados quedan bloqueados; los demás siguen editables.',
    porEnviar: n => (n === 1 ? '1 período por enviar' : `${n} períodos por enviar`),
    periodo: 'Período',
    periodoAtual: 'Período actual',
    intervaloEscolhido: 'Intervalo elegido',
    comPrazoDe: r => `El plazo sigue el ritmo ${r}.`,
    conflitoNaPessoa: 'Conflicto entre grupos',
    todosOsPeriodos: 'Todos los períodos',
  },
  envios: {
    titulo: 'Mis envíos', descricao: 'El estado de cada uno de sus envíos y lo que falta enviar.', abrir: 'Abrir', todas: 'Todos',
    paraCorrigir: 'Para corregir', aguardando: 'En espera', aprovadas: 'Aprobados', naoEnviadas: 'No enviados', corrigir: 'Corregir', enviar: 'Enviar',
    devolvidaPor: (nome, quando) => `Devuelto por ${nome} el ${quando}`, aprovadaPor: (nome, quando) => `Aprobado por ${nome} el ${quando}`,
    enviadaEm: quando => `Enviado el ${quando}`, retiradaEm: quando => `Envío retirado el ${quando}`, reabertaPor: (nome, quando) => `Reabierto por ${nome} el ${quando}`,
    naoEnviada: 'Aún no enviado', ajustesNasLinhas: 'Ajustes señalados en las filas', acoes: 'Acciones del envío', faturavel: 'facturable', diaDaBarra: (dia, dur) => `${dia}: ${dur}`,
    retirar: 'Retirar envío', retirado: 'Envío retirado. Los registros vuelven a ser editables.',
    vazio: 'Ningún envío en esta lista.', registrado: 'Registrado',
    devolvidas: n => (n === 1 ? '1 envío con cambios solicitados' : `${n} envíos con cambios solicitados`),
    devolvidasDescricao: 'Corrija los registros y reenvíe para aprobación.', ver: 'Ver mis envíos', semanaAtual: 'Semana actual',
  },
  item: {
    lista: {
      itens: 'Ítems', visualizar: 'Visualizar', pesquisar: 'Buscar...', criadoEm: 'Creado el', todoPeriodo: 'Todo el período',
      exportar: 'Exportar', colunas: 'Columnas', filtros: 'Filtros', configurar: 'Configuración', novoRegistro: 'Nuevo registro',
      acoes: 'Acciones', acoesDoItem: 'Acciones del ítem', referencia: 'Referencia', nome: 'Nombre',
      mostrando: n => `Mostrando 1 a ${n} de ${n} resultados`, porPagina: '100 por página', redimensionar: 'Cambiar el tamaño del panel del ítem',
      fecharItem: 'Cerrar el ítem', nenhum: 'Ningún ítem coincide con el filtro.', colunasTitulo: 'Columnas de la vista',
    },
    tempo: { rotulo: 'Tiempo registrado', ajuda: 'Suma del tiempo registrado en las tareas vinculadas a este ítem.', grupo: 'Timesheet' },
    filtroTempo: {
      titulo: 'Tiempo registrado', maior: 'Mayor que', menor: 'Menor que', entre: 'Entre', horas: 'Horas', e: 'y', aplicar: 'Aplicar',
      limpar: 'Limpiar', operador: 'Condición',
      chip: (op, a, b) => (op === 'entre' ? `Tiempo registrado entre ${a}h y ${b}h` : `Tiempo registrado ${op === 'maior' ? 'mayor que' : 'menor que'} ${a}h`),
      remover: 'Quitar el filtro de tiempo registrado',
    },
    painel: {
      identificacao: 'Identificación', origem: 'Origen', historico: 'Historial', id: 'ID', status: 'Estado', emailSolicitante: 'Correo del solicitante',
      criadoEm: 'Creado el', atualizadoEm: 'Actualizado el', ativo: 'Activo', maisAcoes: 'Más acciones', expandir: 'Expandir el panel', recolher: 'Contraer el panel',
    },
    pastas: {
      visaoGeral: 'Visión General', comentarios: 'Comentarios', logs: 'Registros de Auditoría', tarefas: 'Tareas', anexos: 'Adjuntos', editar: 'Editar',
      ocultar: 'Ocultar', excluir: 'Eliminar', opcoes: 'Opciones de la carpeta', novaPasta: 'Nueva carpeta', mais: n => `+${n}`,
      maisRotulo: n => (n === 1 ? '1 carpeta más' : `${n} carpetas más`), pesquisar: 'Buscar carpeta...', foraDaBarra: 'Fuera de la barra',
      aplicarOrdem: 'Aplicar mi orden para todos', ordemDaCategoria: 'Usar el orden de la categoría',
      foraDoEscopo: nome => `La carpeta ${nome} no forma parte de esta propuesta.`, nome: 'Nombre',
    },
    tarefas: {
      tarefasRapidas: 'Tareas Rápidas', visualizar: 'Visualizar', novaTarefa: 'Nueva tarea', pesquisar: 'Buscar tareas...',
      filtrosPorCampo: 'Filtros por campo', nenhumResultado: 'Ningún resultado', semDescricao: 'Sin descripción',
      mostrando: n => `Mostrando 1 a ${n} de ${n} resultados`, totalDoItem: 'Tiempo registrado en el ítem', verNoTimesheet: 'Ver en el timesheet',
      outrasTarefas: dur => `El total incluye ${dur} de registros bloqueados de tareas que cambiaron de ítem.`,
      tempoDaTarefa: dur => `Tiempo registrado: ${dur}`, maisAcoes: 'Más acciones',
    },
    troca: {
      campo: 'Ítem', buscar: 'Buscar por nombre o referencia', nenhum: 'Ningún ítem encontrado.',
      tituloTrocar: '¿Cambiar el ítem de la tarea?', tituloTirar: '¿Quitar el ítem de la tarea?',
      descricao: 'Los registros de la tarea acompañan al ítem. El registro enviado o aprobado permanece en el ítem en el que estaba.',
      passam: (n, dur, ref) => (n === 1 ? `1 registro (${dur}) pasa a ${ref}.` : `${n} registros (${dur}) pasan a ${ref}.`),
      ficamSemItem: (n, dur) => (n === 1 ? `1 registro (${dur}) queda sin ítem.` : `${n} registros (${dur}) quedan sin ítem.`),
      continuamAprovados: (n, dur, ref) => (n === 1 ? `1 registro aprobado (${dur}) permanece en ${ref}.` : `${n} registros aprobados (${dur}) permanecen en ${ref}.`),
      continuamEnviados: (n, dur, ref) => (n === 1 ? `1 registro enviado (${dur}) permanece en ${ref}.` : `${n} registros enviados (${dur}) permanecen en ${ref}.`),
      confirmarTrocar: 'Cambiar el ítem', confirmarTirar: 'Quitar el ítem', trocado: ref => `Ítem de la tarea cambiado a ${ref}.`,
      tirado: 'Ítem quitado de la tarea.', tirar: 'Quitar el ítem',
    },
    filtros: {
      agruparPor: 'Agrupar por', tarefa: 'Tarea', item: 'Ítem', dia: 'Día', categoria: 'Categoría', semItem: 'Sin ítem',
      buscarItem: 'Buscar por nombre o referencia', nenhumItem: 'Ningún ítem encontrado.', limpar: 'Limpiar filtros',
      abrirItem: rot => `Abrir el ítem ${rot}`, recolherGrupo: rot => `Mostrar u ocultar las filas de ${rot}`, todos: 'Todos',
      lancamentoEm: dia => `Registro del ${dia}`,
    },
  },
}

export const textos: Record<Idioma, Textos> = { 'pt-BR': pt, en, es }
