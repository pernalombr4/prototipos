<script setup lang="ts">
/**
 * PROPOSTA (fase 2): a grade semanal do timesheet, cópia da "Minha planilha de
 * horas" do ClickUp (30/11/2026). Uma linha por tarefa, uma coluna por dia e o
 * total. Regras do ClickUp que ficam:
 * - digitar numa célula um valor MAIOR cria um lançamento da diferença
 *   (origem: digitado). Um valor MENOR não apaga nada sozinho: a linha se abre
 *   para a pessoa editar ou excluir o lançamento certo;
 * - o relógio com + no canto da célula (hover) abre o formulário completo
 *   naquele dia e naquela tarefa: é assim que se faz mais um lançamento sem
 *   mexer no total (o "Add entry" da célula do ClickUp);
 * - dia futuro também aceita lançamento, como no ClickUp;
 * - "+ Adicionar tarefa" põe uma linha vazia na semana. Não achou a tarefa?
 *   "+ Nova tarefa" no rodapé da lista abre o formulário de criação e já põe a
 *   tarefa criada na grade (o mesmo "+ Novo(a)" do campo de relacionamento do
 *   produto);
 * - o menu do lançamento: Alterar data, Mover para outra tarefa, Remover da
 *   tarefa, Excluir (com Desfazer).
 * Fase 3: o rodapé compara o dia com a jornada; semana enviada ou aprovada trava.
 *
 * Rodada 5: a grade serve a qualquer período (dia, semana, mês, ano, intervalo).
 * Até 14 dias, 1 coluna por dia, editável. Mais que isso, as colunas somam a
 * semana ou o mês, em leitura; o cabeçalho da coluna abre aquele período.
 */
import type { TarefaRapida } from './mocks'
import { pessoas } from './mocks'
import { useTimesheet } from './estado'
import FormularioDeTempo from './_FormularioDeTempo.vue'
import type { Coluna } from './tempo'
import { colunasDoPeriodo, diasDaSemana, diasEntre, duracao, inicioDaSemana, lerDuracao, mesmoDia, naColuna, rotuloDaColuna, somarDias } from './tempo'

const props = defineProps<{
  quem: number
  /** O período: de `inicio` até `fim` (fim fora). */
  inicio: Date
  fim: Date
  ocultarFds: boolean
  /** false: só leitura (timesheet de outra pessoa sem permissão de editar). */
  editavel: boolean
  /** Rodada 7, revisão do aprovador: o menu da linha aponta ajustes em vez de editar. */
  apontavel?: boolean
  /** Ajustes apontados por linha. Sem a prop, a grade lê os da semana devolvida. */
  apontadas?: Record<number, string>
  /** Abre todas as linhas já com os lançamentos à mostra (revisão). */
  expandirTudo?: boolean
}>()

const ts = useTimesheet()
const { t } = ts
const toast = useToast()
const SEM = 0

const emit = defineEmits<{ abrir: [coluna: Coluna], apontar: [tarefa: number], desapontar: [tarefa: number] }>()
/* Rodada 7: o nome da tarefa abre o painel da tarefa, como no ClickUp (index.vue fornece). */
const abrirTarefa = inject<((id: number) => void) | null>('abrirTarefa', null)

const fimDaSemana = computed(() => props.fim)
const dias = computed(() => colunasDoPeriodo(props.inicio, props.fim, props.ocultarFds))
const porDia = computed(() => dias.value.every(c => c.tipo === 'dia'))
const ehSemana = computed(() => props.inicio.getDay() === 1 && Math.round((props.fim.getTime() - props.inicio.getTime()) / 864e5) === 7)
const mostrarTotal = computed(() => dias.value.length > 1)
const colunasExtras = computed(() => (mostrarTotal.value ? 3 : 2))
const rotulo = (c: Coluna, i: number) => rotuloDaColuna(c, dias.value.slice(0, i).filter(x => x.tipo === c.tipo).length, t.value.locale, t.value.dias, t.value.periodo.semanaCurta)
const larguraDaTarefa = computed(() => (dias.value.length === 1 ? '' : dias.value.length === 2 ? 'w-[55%]' : dias.value.length >= 10 ? 'w-[24%]' : 'w-[34%]'))
const hoje = computed(() => new Date(ts.minutoAgora.value))
const futuro = (c: Coluna) => c.inicio > hoje.value && !naColuna(hoje.value, c)
const ehHoje = (c: Coluna) => naColuna(hoje.value, c)

/* Fora da visão por dia, a grade só soma: digitar e adicionar linha ficam na semana. */
const travadaBase = computed(() => !props.editavel || !porDia.value)
/* Rodada 6: a trava vale por semana. Num intervalo de 2 semanas, uma pode estar enviada e a outra não. */
const travadaNa = (c: Coluna) => travadaBase.value || (ts.faseAte('fase3') && !ts.ehOwner.value && ts.semanaTravada(props.quem, c.inicio))
const travada = computed(() => travadaBase.value || dias.value.every(c => travadaNa(c)))
/* Status de cada semana no cabeçalho das colunas de semana (visão Mês) */
const iconeDoStatus = { aberta: 'i-lucide-circle-dashed', enviada: 'i-lucide-clock', alteracoes: 'i-lucide-message-square-warning', aprovada: 'i-lucide-circle-check' } as const
const corDoStatus = { aberta: 'text-dimmed', enviada: 'text-info', alteracoes: 'text-warning', aprovada: 'text-success' } as const
const statusDaColuna = (c: Coluna) => ts.statusDa(props.quem, c.inicio)

const daSemana = computed(() => ts.lancamentos.value.filter(l => l.quem === props.quem && l.inicio >= props.inicio && l.inicio < props.fim))
const extras = ref<number[]>([])
watch(() => [props.inicio.getTime(), props.fim.getTime(), props.quem], () => (extras.value = []))

const linhas = computed(() => {
  const ids = new Set<number>(daSemana.value.map(l => l.tarefa ?? SEM))
  for (const e of extras.value) ids.add(e)
  const timer = ts.timerDe(props.quem)
  if (timer && timer.inicio < fimDaSemana.value) ids.add(timer.tarefa ?? SEM)
  return [...ids].sort((a, b) => (a === SEM ? 1 : b === SEM ? -1 : a - b))
})

const celula = (tarefa: number, c: Coluna) => daSemana.value
  .filter(l => (l.tarefa ?? SEM) === tarefa && naColuna(l.inicio, c))
  .reduce((a, l) => a + ts.minutos(l), 0)
const totalDaLinha = (tarefa: number) => daSemana.value.filter(l => (l.tarefa ?? SEM) === tarefa).reduce((a, l) => a + ts.minutos(l), 0)
const totalDoDia = (c: Coluna) => daSemana.value.filter(l => naColuna(l.inicio, c)).reduce((a, l) => a + ts.minutos(l), 0)
const metaDaColuna = (c: Coluna) => diasEntre(c.inicio, c.fim).reduce((a, d) => a + ts.jornadaNoDia(props.quem, d), 0)
const totalDaSemana = computed(() => daSemana.value.reduce((a, l) => a + ts.minutos(l), 0))
const rodandoNa = (tarefa: number) => {
  const x = ts.timerDe(props.quem)
  return !!x && (x.tarefa ?? SEM) === tarefa
}

/* ---------- edição da célula ---------- */
const rascunho = ref<Record<string, string>>({})
const focada = ref<{ chave: string, tarefa: number, dia: Coluna } | null>(null)
const chave = (tarefa: number, c: Coluna) => `${tarefa}-${c.inicio.getTime()}`

function aoFocar(tarefa: number, d: Coluna) {
  const k = chave(tarefa, d)
  const v = celula(tarefa, d)
  rascunho.value[k] = v ? duracao(v) : ''
  focada.value = { chave: k, tarefa, dia: d }
}
const diferencaFocada = computed(() => {
  const f = focada.value
  if (!f) return 0
  const novo = rascunho.value[f.chave]?.trim() ? lerDuracao(rascunho.value[f.chave]!) : 0
  return novo === null ? 0 : novo - celula(f.tarefa, f.dia)
})

const expandidas = ref<number[]>(props.expandirTudo ? [...linhas.value] : [])
const alternar = (tarefa: number) => (expandidas.value = expandidas.value.includes(tarefa) ? expandidas.value.filter(x => x !== tarefa) : [...expandidas.value, tarefa])
/* Rodada 7: na semana devolvida, a pessoa vê na própria linha o ajuste que o aprovador apontou. */
const notas = computed<Record<number, string>>(() => props.apontadas
  ?? (ehSemana.value && ts.statusDa(props.quem, props.inicio) === 'alteracoes' ? ts.apontamentosDa(props.quem, props.inicio) : {}))
function aoSair(tarefa: number, c: Coluna) {
  const d = c.inicio
  const k = chave(tarefa, c)
  const texto = rascunho.value[k] ?? ''
  focada.value = null
  delete rascunho.value[k]
  const novo = texto.trim() ? lerDuracao(texto) : 0
  if (novo === null) return
  const diff = novo - celula(tarefa, c)
  if (Math.abs(diff) < 0.5) return
  if (diff < 0) {
    if (!expandidas.value.includes(tarefa)) expandidas.value = [...expandidas.value, tarefa]
    toast.add({ icon: 'i-lucide-info', color: 'warning', title: t.value.timesheet.celulaMenor })
    return
  }
  // O lançamento novo começa onde o último do dia terminou (ou às 9:00) e não passa de agora.
  const doDia = daSemana.value.filter(l => mesmoDia(l.inicio, d)).sort((a, b) => b.fim.getTime() - a.fim.getTime())
  let inicio = doDia[0]?.fim ?? new Date(d.getFullYear(), d.getMonth(), d.getDate(), 9, 0)
  let fim = new Date(inicio.getTime() + diff * 60000)
  if (mesmoDia(d, hoje.value) && fim > hoje.value) { fim = hoje.value; inicio = new Date(fim.getTime() - diff * 60000) }
  ts.registrar({ quem: props.quem, tarefa: tarefa === SEM ? null : tarefa, inicio, fim, nota: '', faturavel: false })
}

/* ---------- linhas ---------- */
const opcoesDeTarefa = computed(() => ts.tarefas.value
  .filter(x => !linhas.value.includes(x.id) && (ts.ehOwner.value || ts.participa(x, props.quem)))
  .map(x => ({ value: x.id, label: x.name })))
const novaLinha = ref<number | undefined>()
watch(novaLinha, (v) => { if (v) { extras.value = [...extras.value, v]; novaLinha.value = undefined } })

/* "+ Nova tarefa": o formulário de criação da tarefa rápida, com o que foi buscado como nome */
const buscaTarefa = ref('')
const seletorAberto = ref(false)
const criando = ref(false)
const salvandoTarefa = ref(false)
const nova = ref({ name: '', description: '', assigned_to: props.quem as number | undefined, priority: 'normal' as TarefaRapida['priority'], due: '', finalDue: '' })
const opcoesDePessoa = computed(() => pessoas.filter(p => p.tipo !== 'viewer').map(p => ({ value: p.id, label: p.nome })))
const prioridades = computed(() => (['low', 'normal', 'high', 'urgent'] as const).map(p => ({ value: p, label: t.value.prioridade[p] })))
function abrirCriacao() {
  nova.value = { name: buscaTarefa.value.trim(), description: '', assigned_to: props.quem, priority: 'normal', due: '', finalDue: '' }
  seletorAberto.value = false
  criando.value = true
}
async function criarTarefa() {
  if (nova.value.name.trim().length < 2) return
  salvandoTarefa.value = true
  await new Promise(r => setTimeout(r, 350))
  const x = ts.criarTarefa({
    name: nova.value.name.trim(), description: nova.value.description, assigned_to: nova.value.assigned_to ?? null,
    priority: nova.value.priority, due_date: nova.value.due ? new Date(`${nova.value.due}T18:00`) : null,
  } as Pick<TarefaRapida, 'name' | 'description' | 'assigned_to' | 'priority' | 'due_date'>)
  extras.value = [...extras.value, x.id]
  salvandoTarefa.value = false
  criando.value = false
  buscaTarefa.value = ''
}

/* Mais um lançamento na célula: o formulário completo, com o dia e a tarefa da célula */
const celulaAberta = ref<string | null>(null)
const lancamentosDaCelula = (tarefa: number, c: Coluna) => daSemana.value
  .filter(l => (l.tarefa ?? SEM) === tarefa && naColuna(l.inicio, c))
  .sort((a, b) => a.inicio.getTime() - b.inicio.getTime())

function minhasAbertas() {
  extras.value = [...new Set([...extras.value, ...ts.tarefas.value.filter(x => x.status !== 'completed' && ts.participa(x, props.quem)).map(x => x.id)])]
}
function repetirSemanaPassada() {
  const segunda = inicioDaSemana(props.inicio)
  const ini = somarDias(segunda, -7)
  const ids = ts.lancamentos.value.filter(l => l.quem === props.quem && l.inicio >= ini && l.inicio < segunda && l.tarefa).map(l => l.tarefa!)
  extras.value = [...new Set([...extras.value, ...ids])]
}

function excluirLinha(tarefa: number) {
  const removidos = daSemana.value.filter(l => (l.tarefa ?? SEM) === tarefa)
  const ids = new Set(removidos.map(l => l.id))
  ts.lancamentos.value = ts.lancamentos.value.filter(l => !ids.has(l.id))
  extras.value = extras.value.filter(x => x !== tarefa)
  toast.add({
    icon: 'i-lucide-trash-2', title: t.value.toasts.linhaExcluida(removidos.length),
    actions: [{ label: t.value.geral.desfazer, color: 'neutral', variant: 'outline', onClick: () => { ts.lancamentos.value = [...ts.lancamentos.value, ...removidos] } }],
  })
}
const acoesDaLinha = (tarefa: number) => {
  const abrir = tarefa !== SEM && abrirTarefa ? [{ label: t.value.revisao.abrirTarefa, icon: 'i-lucide-panel-right-open', onSelect: () => abrirTarefa(tarefa) }] : []
  if (props.apontavel) {
    return [abrir, [
      { label: notas.value[tarefa] ? t.value.revisao.editarApontamento : t.value.revisao.apontar, icon: 'i-lucide-message-square-warning', onSelect: () => emit('apontar', tarefa) },
      ...(notas.value[tarefa] ? [{ label: t.value.revisao.removerApontamento, icon: 'i-lucide-x', onSelect: () => emit('desapontar', tarefa) }] : []),
    ]].filter(g => g.length)
  }
  return [abrir, [
    { label: t.value.timesheet.excluirLinha, icon: 'i-lucide-trash-2', color: 'error' as const, disabled: !totalDaLinha(tarefa), onSelect: () => excluirLinha(tarefa) },
  ]].filter(g => g.length)
}

/* ---------- menu do lançamento ---------- */
const formatoDia = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit' }))
const formatoHora = computed(() => new Intl.DateTimeFormat(t.value.locale, { hour: '2-digit', minute: '2-digit' }))
function acoesDoLancamento(id: number) {
  const l = ts.lancamentos.value.find(x => x.id === id)!
  return [[
    {
      label: t.value.timesheet.menu.alterarData, icon: 'i-lucide-calendar',
      children: diasDaSemana(inicioDaSemana(l.inicio)).filter(d => !mesmoDia(d, l.inicio)).map(d => ({
        label: formatoDia.value.format(d),
        onSelect: () => {
          const desloc = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - new Date(l.inicio.getFullYear(), l.inicio.getMonth(), l.inicio.getDate()).getTime()
          ts.atualizar(l.id, { inicio: new Date(l.inicio.getTime() + desloc), fim: new Date(l.fim.getTime() + desloc) })
          toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.salvo })
        },
      })),
    },
    {
      label: t.value.timesheet.menu.moverTarefa, icon: 'i-lucide-move-right',
      children: ts.tarefas.value.filter(x => x.id !== l.tarefa && (ts.ehOwner.value || ts.participa(x, props.quem))).map(x => ({
        label: x.name,
        onSelect: () => { ts.atualizar(l.id, { tarefa: x.id }); toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.movido(x.name) }) },
      })),
    },
    { label: t.value.timesheet.menu.removerTarefa, icon: 'i-lucide-unlink', disabled: !l.tarefa, onSelect: () => ts.atualizar(l.id, { tarefa: null }) },
  ], [
    { label: t.value.timesheet.menu.excluir, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => ts.excluir(l.id) },
  ]]
}

/* ---------- resumo e meta ---------- */
const faturavelDaSemana = computed(() => daSemana.value.filter(l => l.faturavel).reduce((a, l) => a + ts.minutos(l), 0))
const metaDaSemana = computed(() => diasEntre(props.inicio, props.fim).reduce((a, d) => a + ts.jornadaNoDia(props.quem, d), 0))
const comJornada = computed(() => ts.faseAte('fase3'))
function corDaMeta(v: number, meta: number) {
  if (!meta) return v ? 'warning' as const : 'neutral' as const
  return v > meta ? 'warning' as const : v >= meta ? 'success' as const : 'primary' as const
}
const lancamentosDaLinha = (tarefa: number) => daSemana.value
  .filter(x => (x.tarefa ?? SEM) === tarefa)
  .sort((a, b) => a.inicio.getTime() - b.inicio.getTime())
/** Linha de apoio sob o nome: status e item ligado (ou "Spaceflow"). */
function apoio(tarefa: number) {
  const x = ts.tarefaPorId(tarefa)
  if (!x) return ''
  return [t.value.status[x.status as keyof typeof t.value.status], x.itemNome ?? (x.node_execution ? 'Spaceflow' : '')].filter(Boolean).join(' · ')
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <!-- Resumo da semana -->
    <div class="grid gap-3" :class="comJornada ? 'sm:grid-cols-3' : 'sm:grid-cols-2'">
      <div class="rounded-lg border border-default px-4 py-3">
        <p class="text-xs text-muted">{{ ehSemana ? t.timesheet.resumoSemana : t.periodo.totalPeriodo }}</p>
        <p class="mt-0.5 text-xl font-semibold tabular-nums text-highlighted">{{ duracao(totalDaSemana) }}</p>
      </div>
      <div class="rounded-lg border border-default px-4 py-3">
        <p class="flex items-center gap-1 text-xs text-muted"><UIcon name="i-lucide-circle-dollar-sign" class="size-3.5 text-success" />{{ t.timesheet.resumoFaturavel }}</p>
        <p class="mt-0.5 text-xl font-semibold tabular-nums text-highlighted">{{ duracao(faturavelDaSemana) }}</p>
      </div>
      <div v-if="comJornada" class="rounded-lg border border-default px-4 py-3">
        <p class="text-xs text-muted">{{ ehSemana ? t.timesheet.resumoJornada : t.periodo.jornadaPeriodo }}</p>
        <p class="mt-0.5 text-xl font-semibold tabular-nums text-highlighted">
          {{ duracao(totalDaSemana) }} <span class="text-sm font-normal text-muted">/ {{ duracao(metaDaSemana) }}</span>
        </p>
        <UProgress :model-value="Math.min(totalDaSemana, metaDaSemana)" :max="metaDaSemana || 1" :color="corDaMeta(totalDaSemana, metaDaSemana)" size="2xs" class="mt-2" />
      </div>
    </div>

    <!-- PROPOSTA (rodada 5): fora da visão por dia, as colunas somam -->
    <p v-if="!porDia" class="-mb-1 flex items-center gap-1.5 text-xs text-muted">
      <UIcon name="i-lucide-info" class="size-3.5 shrink-0" />{{ dias[0]?.tipo === 'mes' ? t.periodo.somaPorMes : t.periodo.somaPorSemana }}
    </p>
    <div class="overflow-x-auto rounded-lg border border-default">
      <table class="w-full table-fixed text-sm" :style="{ minWidth: `${Math.max(36, 18 + dias.length * 4.5)}rem` }">
        <colgroup>
          <col :class="larguraDaTarefa">
          <col v-for="d in dias" :key="d.inicio.getTime()" :class="dias.length === 1 ? 'w-48' : ''">
          <col v-if="mostrarTotal" class="w-24">
          <col class="w-10">
        </colgroup>
        <thead>
          <tr class="border-b border-default text-xs text-muted">
            <th class="px-4 py-2.5 text-left font-medium">{{ t.timesheet.tarefa }}</th>
            <th v-for="(d, ci) in dias" :key="d.inicio.getTime()" class="px-1 py-2.5 text-center font-medium">
              <span v-if="d.tipo === 'dia'" class="inline-flex items-baseline gap-1 rounded-full px-2 py-0.5" :class="ehHoje(d) ? 'bg-primary/15 text-primary' : ''">
                <span class="uppercase">{{ rotulo(d, ci).cima }}</span>
                <span class="font-semibold">{{ rotulo(d, ci).baixo }}</span>
              </span>
              <!-- semana ou mês: o cabeçalho abre aquele período -->
              <UTooltip v-else :text="t.periodo.abrirColuna(`${rotulo(d, ci).cima} ${rotulo(d, ci).baixo}`) + (d.tipo === 'semana' && comJornada ? ` · ${t.timesheet.statusSemana[statusDaColuna(d)]}` : '')">
                <button
                  type="button"
                  class="inline-flex flex-col items-center rounded-md px-2 py-0.5 leading-tight transition-colors hover:bg-elevated hover:text-highlighted focus-visible:outline-2 focus-visible:outline-primary"
                  :class="ehHoje(d) ? 'bg-primary/15 text-primary' : ''"
                  @click="emit('abrir', d)"
                >
                  <span class="flex items-center gap-1 uppercase">
                    {{ rotulo(d, ci).cima }}
                    <!-- PROPOSTA (rodada 6): o status de envio da semana -->
                    <UIcon
                      v-if="d.tipo === 'semana' && comJornada"
                      :name="iconeDoStatus[statusDaColuna(d)]"
                      class="size-3.5 shrink-0"
                      :class="corDoStatus[statusDaColuna(d)]"
                      :aria-label="t.timesheet.statusSemana[statusDaColuna(d)]"
                    />
                  </span>
                  <span class="text-[11px] font-semibold tabular-nums">{{ rotulo(d, ci).baixo }}</span>
                </button>
              </UTooltip>
            </th>
            <th v-if="mostrarTotal" class="px-4 py-2.5 text-right font-medium">{{ t.timesheet.total }}</th>
            <th />
          </tr>
        </thead>
        <tbody class="divide-y divide-default">
          <template v-for="(tarefa, i) in linhas" :key="tarefa">
            <tr
              class="group animate-[entrada_.2s_ease-out_both] transition-colors"
              :class="notas[tarefa] ? 'bg-warning/5 hover:bg-warning/10' : 'hover:bg-elevated/40'"
              :style="{ animationDelay: `${i * 25}ms` }"
            >
              <td class="px-4 py-2">
                <div class="flex w-full min-w-0 items-start gap-2">
                  <button
                    type="button"
                    class="mt-0.5 shrink-0 rounded text-muted transition-colors hover:text-highlighted focus-visible:outline-2 focus-visible:outline-primary"
                    :aria-expanded="expandidas.includes(tarefa)"
                    :aria-label="t.revisao.verLancamentos"
                    @click="alternar(tarefa)"
                  >
                    <UIcon name="i-lucide-chevron-right" class="block size-4 transition-transform duration-200" :class="expandidas.includes(tarefa) ? 'rotate-90' : ''" />
                  </button>
                  <span class="min-w-0 flex-1">
                    <span class="flex min-w-0 items-center gap-1.5">
                      <!-- PROPOSTA (rodada 7): o nome abre a tarefa, como no ClickUp; "sem tarefa" só abre os lançamentos -->
                      <button
                        type="button"
                        class="truncate text-left transition-colors"
                        :class="tarefa === SEM || !abrirTarefa ? (tarefa === SEM ? 'italic text-muted' : 'font-medium text-highlighted') : 'font-medium text-highlighted hover:text-primary hover:underline'"
                        @click="tarefa === SEM || !abrirTarefa ? alternar(tarefa) : abrirTarefa(tarefa)"
                      >
                        {{ tarefa === SEM ? t.geral.semTarefa : ts.nomeDaTarefa(tarefa) }}
                      </button>
                      <span v-if="rodandoNa(tarefa)" class="size-1.5 shrink-0 animate-[pulso-suave_1.6s_ease-in-out_infinite] rounded-full bg-primary" :aria-label="t.timesheet.rodandoAgora" />
                    </span>
                    <span v-if="tarefa !== SEM" class="mt-0.5 flex items-center gap-1 truncate text-xs text-muted">
                      <UIcon v-if="ts.tarefaPorId(tarefa)?.status === 'completed'" name="i-lucide-circle-check" class="size-3 shrink-0 text-success" />
                      {{ apoio(tarefa) }}
                    </span>
                    <!-- PROPOSTA (rodada 7): o ajuste apontado pelo aprovador, na própria linha -->
                    <span v-if="notas[tarefa]" class="mt-1 flex animate-[entrada_.2s_ease-out] items-start gap-1.5 text-xs text-warning">
                      <UIcon name="i-lucide-message-square-warning" class="mt-px size-3.5 shrink-0" :aria-label="t.revisao.apontadaPeloAprovador" />
                      <span class="line-clamp-2 text-toned">{{ notas[tarefa] }}</span>
                    </span>
                  </span>
                </div>
              </td>
              <td v-for="d in dias" :key="d.inicio.getTime()" class="group/celula relative px-1.5 py-2 text-center">
                <span v-if="travadaNa(d)" class="block py-1.5 tabular-nums" :class="celula(tarefa, d) ? 'text-highlighted' : ''">
                  {{ celula(tarefa, d) ? duracao(celula(tarefa, d)) : '' }}
                </span>
                <input
                  v-else
                  :value="rascunho[chave(tarefa, d)] ?? (celula(tarefa, d) ? duracao(celula(tarefa, d)) : '')"
                  class="h-8 w-full rounded-md border border-transparent pr-0 text-center transition-[padding] group-hover/celula:pr-6 tabular-nums text-highlighted outline-none transition-colors placeholder:text-transparent hover:border-default hover:placeholder:text-dimmed focus:border-primary focus:bg-default focus:placeholder:text-transparent"
                  :class="celula(tarefa, d) ? 'bg-elevated/70 font-medium' : 'bg-transparent group-hover:bg-elevated/40'"
                  placeholder="0h"
                  :aria-label="`${tarefa === SEM ? t.geral.semTarefa : ts.nomeDaTarefa(tarefa)}, ${formatoDia.format(d.inicio)}`"
                  @focus="aoFocar(tarefa, d)"
                  @input="(e) => (rascunho[chave(tarefa, d)] = (e.target as HTMLInputElement).value)"
                  @blur="aoSair(tarefa, d)"
                  @keydown.enter="(e) => (e.target as HTMLInputElement).blur()"
                >
                <!-- PROPOSTA: mais um lançamento no dia, sem mexer no total -->
                <UPopover
                  v-if="!travadaNa(d)"
                  :open="celulaAberta === chave(tarefa, d)"
                  :content="{ align: 'center', sideOffset: 6, collisionPadding: 8 }"
                  :ui="{ content: 'flex w-[24rem] max-w-[calc(100vw-1rem)] flex-col overflow-hidden' }"
                  @update:open="(v: boolean) => (celulaAberta = v ? chave(tarefa, d) : null)"
                >
                  <UTooltip :text="t.timesheet.novoLancamento">
                    <UButton
                      icon="i-lucide-clock-plus"
                      color="neutral"
                      variant="ghost"
                      size="xs"
                      :aria-label="t.timesheet.adicionarLancamento(formatoDia.format(d.inicio))"
                      class="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 transition-opacity focus-visible:opacity-100 group-hover/celula:opacity-100"
                      :class="celulaAberta === chave(tarefa, d) ? 'opacity-100' : ''"
                    />
                  </UTooltip>
                  <template #content>
                    <div class="flex max-h-[min(var(--reka-popover-content-available-height,80vh),40rem)] flex-col overflow-y-auto text-left">
                      <div class="flex items-center gap-2 border-b border-default px-4 py-3">
                        <UIcon name="i-lucide-clock-plus" class="size-4 text-primary" />
                        <span class="min-w-0 flex-1">
                          <span class="block text-sm font-semibold text-highlighted">{{ t.timesheet.novoLancamento }}</span>
                          <span class="block truncate text-xs text-muted">{{ formatoDia.format(d.inicio) }} · {{ tarefa === SEM ? t.geral.semTarefa : ts.nomeDaTarefa(tarefa) }}</span>
                        </span>
                        <span v-if="celula(tarefa, d)" class="text-sm font-semibold tabular-nums text-highlighted">{{ duracao(celula(tarefa, d)) }}</span>
                      </div>
                      <ul v-if="lancamentosDaCelula(tarefa, d).length" class="flex flex-col gap-0.5 border-b border-default px-4 py-2">
                        <li v-for="l in lancamentosDaCelula(tarefa, d)" :key="l.id" class="flex items-center gap-2 text-xs">
                          <UIcon :name="l.editado ? 'i-lucide-pencil-line' : l.origem === 'timer' ? 'i-lucide-timer' : 'i-lucide-keyboard'" class="size-3.5 shrink-0 text-muted" :aria-label="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]" />
                          <span class="shrink-0 tabular-nums text-toned">{{ formatoHora.format(l.inicio) }}-{{ formatoHora.format(l.fim) }}</span>
                          <span class="min-w-0 flex-1 truncate text-muted">{{ l.nota }}</span>
                          <span class="shrink-0 tabular-nums text-highlighted">{{ duracao(ts.minutos(l)) }}</span>
                        </li>
                      </ul>
                      <div class="p-4">
                        <FormularioDeTempo
                          :key="chave(tarefa, d)"
                          :tarefa="tarefa === SEM ? null : tarefa"
                          :data-inicial="d.inicio"
                          :quem-inicial="quem"
                          @salvo="celulaAberta = null"
                        />
                      </div>
                    </div>
                  </template>
                </UPopover>
              </td>
              <td v-if="mostrarTotal" class="whitespace-nowrap px-4 py-2 text-right font-semibold tabular-nums text-highlighted">{{ duracao(totalDaLinha(tarefa)) }}</td>
              <td class="pr-2 text-right">
                <UDropdownMenu v-if="!travada || apontavel" :items="acoesDaLinha(tarefa)" :content="{ align: 'end' }">
                  <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.timesheet.linhaAcoes" class="opacity-60 group-hover:opacity-100" />
                </UDropdownMenu>
              </td>
            </tr>

            <!-- Lançamentos da linha: a duração fica na coluna do dia dele -->
            <template v-if="expandidas.includes(tarefa)">
              <tr v-if="!lancamentosDaLinha(tarefa).length" class="bg-elevated/20">
                <td :colspan="dias.length + colunasExtras" class="py-2 pl-10 text-xs text-muted">{{ t.campo.nenhum }}</td>
              </tr>
              <tr v-for="l in lancamentosDaLinha(tarefa)" :key="l.id" class="animate-[entrada_.2s_ease-out] bg-elevated/20 text-xs">
                <td class="py-1.5 pl-10 pr-4">
                  <span class="flex min-w-0 items-center gap-2">
                    <UIcon :name="l.editado ? 'i-lucide-pencil-line' : l.origem === 'timer' ? 'i-lucide-timer' : 'i-lucide-keyboard'" class="size-3.5 shrink-0 text-muted" :aria-label="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]" />
                    <span class="shrink-0 tabular-nums text-toned">{{ formatoHora.format(l.inicio) }}-{{ formatoHora.format(l.fim) }}</span>
                    <span class="min-w-0 truncate text-muted">{{ l.nota }}</span>
                    <UIcon v-if="l.faturavel" name="i-lucide-circle-dollar-sign" class="size-3.5 shrink-0 text-success" :aria-label="t.form.faturavel" />
                  </span>
                </td>
                <td v-for="d in dias" :key="d.inicio.getTime()" class="px-1.5 py-1.5 text-center tabular-nums">
                  <span v-if="naColuna(l.inicio, d)" class="text-highlighted">{{ duracao(ts.minutos(l)) }}</span>
                </td>
                <td v-if="mostrarTotal" />
                <td class="pr-2 text-right">
                  <UDropdownMenu v-if="!travada && ts.podeEditar(l)" :items="acoesDoLancamento(l.id)" :content="{ align: 'end' }">
                    <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.campo.acoesDoLancamento" />
                  </UDropdownMenu>
                </td>
              </tr>
            </template>
          </template>

          <tr v-if="!linhas.length">
            <td :colspan="dias.length + colunasExtras" class="px-3 py-8">
              <UEmpty
                icon="i-lucide-calendar-range"
                :title="t.timesheet.vazioTitulo"
                :description="t.timesheet.vazioDescricao"
                :actions="travada ? [] : [
                  { label: t.timesheet.minhasTarefas, icon: 'i-lucide-list-plus', color: 'neutral', variant: 'outline', onClick: minhasAbertas },
                  { label: t.timesheet.semanaPassada, icon: 'i-lucide-repeat', color: 'neutral', variant: 'ghost', onClick: repetirSemanaPassada },
                ]"
                size="sm"
              />
            </td>
          </tr>

          <tr v-if="!travada">
            <td :colspan="dias.length + colunasExtras" class="px-3 py-1.5">
              <USelectMenu
                v-model="novaLinha"
                v-model:open="seletorAberto"
                v-model:search-term="buscaTarefa"
                :items="opcoesDeTarefa"
                value-key="value"
                size="sm"
                icon="i-lucide-plus"
                variant="ghost"
                :placeholder="t.timesheet.adicionarTarefa"
                :search-input="{ placeholder: t.timesheet.buscarTarefa }"
                class="w-60"
              >
                <template #empty>
                  {{ t.timesheet.nenhumaTarefa }}
                </template>
                <!-- O mesmo rodapé do campo de relacionamento do produto: "+ Novo(a)" abre o formulário de criação -->
                <template #content-bottom>
                  <div class="flex border-t border-default p-2">
                    <UButton icon="i-lucide-plus" :label="t.timesheet.novaTarefa" color="success" size="xs" @click="abrirCriacao" />
                  </div>
                </template>
              </USelectMenu>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr class="border-t border-default bg-elevated/40">
            <td class="px-4 py-2.5 text-xs font-medium text-muted">{{ porDia ? t.timesheet.totalDoDia : t.timesheet.total }}</td>
            <td v-for="d in dias" :key="d.inicio.getTime()" class="px-2 py-2.5 text-center">
              <span class="block text-sm font-semibold tabular-nums" :class="totalDoDia(d) ? 'text-highlighted' : 'text-dimmed'">{{ futuro(d) && !totalDoDia(d) ? '' : duracao(totalDoDia(d)) }}</span>
              <UTooltip
                v-if="comJornada"
                :text="metaDaColuna(d) ? t.timesheet.deMeta(duracao(totalDoDia(d)), duracao(metaDaColuna(d))) : t.timesheet.semMeta"
              >
                <UProgress
                  :model-value="Math.min(totalDoDia(d), metaDaColuna(d) || totalDoDia(d))"
                  :max="metaDaColuna(d) || 1"
                  :color="corDaMeta(totalDoDia(d), metaDaColuna(d))"
                  size="2xs"
                  class="mx-auto mt-1.5 w-12"
                />
              </UTooltip>
            </td>
            <td v-if="mostrarTotal" class="whitespace-nowrap px-4 py-2.5 text-right text-base font-bold tabular-nums text-highlighted">{{ duracao(totalDaSemana) }}</td>
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
    <!-- PROPOSTA: o formulário de criação da tarefa rápida, aberto pelo "+ Nova tarefa" -->
    <UModal v-model:open="criando" :title="t.timesheet.novaTarefaTitulo" :ui="{ footer: 'justify-end' }">
      <template #body>
        <form class="grid grid-cols-1 gap-4 sm:grid-cols-2" @submit.prevent="criarTarefa">
          <UFormField :label="t.painel.nome" required size="sm" class="sm:col-span-2">
            <UInput v-model="nova.name" size="sm" class="w-full" autofocus />
          </UFormField>
          <UFormField :label="t.painel.descricao" size="sm" class="sm:col-span-2">
            <UTextarea v-model="nova.description" :rows="3" size="sm" class="w-full" />
          </UFormField>
          <UFormField :label="t.painel.responsavel" size="sm" class="sm:col-span-2">
            <USelectMenu v-model="nova.assigned_to" :items="opcoesDePessoa" value-key="value" size="sm" class="w-full" :search-input="{ placeholder: t.config.buscar }" />
          </UFormField>
          <UFormField :label="t.painel.prioridade" size="sm" class="sm:col-span-2">
            <USelect v-model="nova.priority" :items="prioridades" size="sm" class="w-full" />
          </UFormField>
          <UFormField :label="t.painel.vencimento" size="sm">
            <UInput v-model="nova.due" type="date" size="sm" class="w-full" />
          </UFormField>
          <UFormField :label="t.painel.prazoFinal" size="sm">
            <UInput v-model="nova.finalDue" type="date" size="sm" class="w-full" />
          </UFormField>
        </form>
      </template>
      <template #footer>
        <UButton :label="t.geral.cancelar" color="neutral" variant="outline" size="sm" @click="criando = false" />
        <UButton :label="t.timesheet.criar" icon="i-lucide-plus" size="sm" :loading="salvandoTarefa" :disabled="nova.name.trim().length < 2" @click="criarTarefa" />
      </template>
    </UModal>

    <p class="-mt-2 min-h-4 text-xs text-muted" aria-live="polite">
      <template v-if="diferencaFocada > 0.5">{{ t.timesheet.celulaCria(duracao(diferencaFocada)) }}</template>
      <template v-else-if="diferencaFocada < -0.5"><span class="text-warning">{{ t.timesheet.celulaMenor }}</span></template>
    </p>
  </div>
</template>
