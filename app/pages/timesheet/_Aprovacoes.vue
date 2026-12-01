<script setup lang="ts">
/**
 * PROPOSTA (fase 3): a aba Aprovações, cópia da "Approvals" do ClickUp.
 * A semana tem 4 estados: não enviada, enviada, alterações solicitadas e
 * aprovada. Semana enviada ou aprovada trava os lançamentos (só o owner altera).
 * Rodada 6: o status e o motivo ficam guardados por pessoa e por semana.
 *
 * Rodada 7 (revista em tela no ClickUp, 30/11/2026): a lista é a fila de todas
 * as semanas, de qualquer data, como no ClickUp (filtro de período em vez de
 * navegar semana a semana). Colunas: pessoa e datas, enviada em, registrado
 * contra a jornada, faturável e, acréscimo do ENSPACE, os pontos para conferir.
 * A linha abre a página de revisão (_RevisaoDaSemana.vue). Ações na 1ª coluna,
 * no menu vertical; seleção em lote para aprovar várias de uma vez.
 *
 * Rodada 8 (o desenho do ClickUp): título grande, sub-abas sublinhadas com a
 * contagem, filtros em chip (pessoa e semana) e colunas separadas como as do
 * ClickUp: Registrado, Jornada, Faturável e Acima da jornada.
 *
 * Rodada 10: a fila é de envios, não de semanas. Cada linha é um envio (dia,
 * semana, mês, 1 lançamento ou intervalo) ou um período por enviar, no ritmo
 * de cada pessoa. O aprovador vê os envios em que ele foi gravado como
 * aprovador na hora do envio; o owner vê todos. O filtro de semana mostra os
 * envios que caem naquela semana. Envio de 1 lançamento e envio complementar
 * não têm jornada.
 *
 * Rodada 10, ajuste (pedido da redatora em 2026-11-30): a revisão abre dentro
 * da aba, no lugar da lista, e não mais em tela cheia. A coluna "Pontos para
 * conferir" vira "Alertas", com o "?" que mostra as 5 regras.
 *
 * Ajuste (redatora, 2026-12-01): a barra das listas do ENSPACE (_BarraDaLista),
 * a mesma das outras 2 abas: período, status da fila e Pessoa como filtros
 * discretos; os ícones do módulo e "Aprovar selecionados" à direita.
 * Antes, rodada 10, topo (aprovado pela redatora em 2026-12-01): as mesmas 3 linhas
 * de Meu timesheet. Linha 2: o período (começa em "Todo o período" e as setas
 * andam pelas semanas da fila), Exportar e "Aprovar selecionados". Linha 3: o
 * chip Pessoa e, à direita, o status da fila no mesmo seletor de Grade |
 * Lançamentos. Saem o título "Aprovações do timesheet", as sub-abas e o chip
 * Semana, porque o período da linha 2 já filtra a fila.
 */
import type { StatusDaSemana } from './mocks'
import { HOJE, iniciais, pessoas } from './mocks'
import type { Envio } from './estado'
import { aprovadorDe, corDaSemana, EU, iconeDaSemana, iconeDoPonto, useTimesheet } from './estado'
import PedirAlteracoes from './_PedirAlteracoes.vue'
import BarraDaLista from './_BarraDaLista.vue'
import PeriodoDaLista from './_PeriodoDaLista.vue'
import RevisaoDaSemana from './_RevisaoDaSemana.vue'
import { dataDe, diasEntre, duracao, inicioDoDia, paraInputData, somarDias } from './tempo'

defineSlots<{ modulo?: () => unknown }>()

const ts = useTimesheet()
const { t } = ts
const toast = useToast()

/* Quem eu aprovo: o owner vê todos; o aprovador, os envios gravados com ele. O próprio envio nunca. */
const escopo = computed(() => pessoas.filter(p => p.tipo !== 'viewer' && p.id !== EU))
const podeVer = (aprovadores: number[]) => ts.ehOwner.value || aprovadores.includes(EU)

function linha(chave: string, e: Envio) {
  const ls = ts.lancamentosDoEnvio(chave)
  const semJornada = e.tipo === 'lancamento' || e.complementar
  return {
    chave, quem: e.quem, inicio: e.inicio, fim: e.fim, tipo: e.tipo, complementar: e.complementar,
    nome: ts.pessoaPorId(e.quem)?.nome ?? '',
    rotulo: ts.rotuloDoEnvio(e),
    status: e.status as StatusDaSemana,
    enviadaEm: ts.enviadaEm(chave),
    registrado: ls.reduce((a, l) => a + ts.minutos(l), 0),
    faturavel: ls.filter(l => l.faturavel).reduce((a, l) => a + ts.minutos(l), 0),
    jornada: semJornada ? 0 : diasEntre(e.inicio, e.fim).reduce((a, d) => a + ts.jornadaNoDia(e.quem, d), 0),
    pontos: ts.pontosDoEnvio(chave),
  }
}
const todas = computed(() => {
  const r: ReturnType<typeof linha>[] = []
  for (const p of escopo.value) {
    for (const [k, e] of ts.enviosDe(p.id)) if (podeVer(e.aprovadores)) r.push(linha(k, e))
    if (podeVer(aprovadorDe(p.id).aprovadores)) for (const x of ts.periodosPendentes(p.id).filter(y => !y.devolvido)) r.push(linha(x.chave, ts.envioPor(x.chave)))
  }
  return r.sort((a, b) => b.inicio.getTime() - a.inicio.getTime() || a.nome.localeCompare(b.nome))
})

/* ---------- filtros: status (sub-abas do ClickUp) e semana ---------- */
type Filtro = 'revisar' | 'alteracoes' | 'aprovadas' | 'todas'
const filtro = ref<Filtro>('revisar')
const alvo: Record<Filtro, StatusDaSemana[]> = { revisar: ['enviada'], alteracoes: ['alteracoes'], aprovadas: ['aprovada'], todas: ['aberta', 'enviada', 'alteracoes', 'aprovada'] }
/*
 * Ajuste (redatora, 2026-12-01): o filtro de período do produto, como em Tarefas Rápidas e na Central de agentes.
 * Começa em "Todo o período"; os períodos prontos contam a partir de hoje. O campo escolhe o que a data filtra:
 * "Enviado em" (a data do envio) ou "Período do envio" (o envio entra quando o período dele cruza o filtro).
 */
type Campo = 'enviadaEm' | 'periodo'
const campoData = ref<Campo>('enviadaEm')
const itensCampo = computed(() => [
  { value: 'enviadaEm', label: t.value.revisao.enviadaEm, icon: 'i-lucide-calendar' },
  { value: 'periodo', label: t.value.periodo.periodoDoEnvio, icon: 'i-lucide-calendar-range' },
])
type Atalho = 'todo' | 'd7' | 'd14' | 'd30' | 'm3' | 'm6' | 'ultimoAno'
const atalho = ref<Atalho | null>('todo')
/* a faixa vale de inicio (inclusive) a fim (exclusive); null é todo o período */
const faixa = ref<{ inicio: Date, fim: Date } | null>(null)
const amanha = () => somarDias(inicioDoDia(HOJE), 1)
function escolherAtalho(k: string) {
  const a = k as Atalho
  atalho.value = a
  const dias: Partial<Record<Atalho, number>> = { d7: 7, d14: 14, d30: 30 }
  const meses: Partial<Record<Atalho, number>> = { m3: 3, m6: 6, ultimoAno: 12 }
  if (a === 'todo') faixa.value = null
  else if (dias[a]) faixa.value = { inicio: somarDias(amanha(), -dias[a]!), fim: amanha() }
  else { const h = inicioDoDia(HOJE); faixa.value = { inicio: new Date(h.getFullYear(), h.getMonth() - meses[a]!, h.getDate()), fim: amanha() } }
}
function escolherDia(v: string) {
  atalho.value = null
  const d = dataDe(v, '00:00')
  faixa.value = { inicio: d, fim: somarDias(d, 1) }
}
function escolherIntervalo(de: string, ate: string) {
  atalho.value = null
  const a = dataDe(de, '00:00')
  const b = dataDe(ate, '00:00')
  faixa.value = a <= b ? { inicio: a, fim: somarDias(b, 1) } : { inicio: b, fim: somarDias(a, 1) }
}
const atalhosAprov = computed(() => (['todo', 'd7', 'd14', 'd30', 'm3', 'm6', 'ultimoAno'] as Atalho[]).map(k => ({ chave: k, label: t.value.periodo[k], ativo: atalho.value === k })))
const formatoData = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: 'short', year: 'numeric' }))
const rotuloFaixa = computed(() => {
  if (!faixa.value) return t.value.periodo.todo
  if (atalho.value) return t.value.periodo[atalho.value]
  const ult = somarDias(faixa.value.fim, -1)
  return paraInputData(ult) === paraInputData(faixa.value.inicio) ? formatoData.value.format(ult) : `${formatoData.value.format(faixa.value.inicio)} - ${formatoData.value.format(ult)}`
})
const deFaixa = computed(() => paraInputData(faixa.value?.inicio ?? somarDias(amanha(), -7)))
const ateFaixa = computed(() => paraInputData(somarDias(faixa.value?.fim ?? amanha(), -1)))
const naFaixa = (x: { inicio: Date, fim: Date, enviadaEm: Date | null }) => {
  const f = faixa.value
  if (!f) return true
  if (campoData.value === 'enviadaEm') return !!x.enviadaEm && x.enviadaEm >= f.inicio && x.enviadaEm < f.fim
  return x.inicio < f.fim && x.fim > f.inicio
}
/* Rodada 8: o chip Pessoa, como o "Proprietário da planilha de horas" do ClickUp */
const quemFiltro = ref<number[]>([])
const itensPessoa = computed(() => [escopo.value.map(p => ({
  label: p.nome, type: 'checkbox' as const, checked: quemFiltro.value.includes(p.id),
  onUpdateChecked: (v: boolean) => (quemFiltro.value = v ? [...quemFiltro.value, p.id] : quemFiltro.value.filter(x => x !== p.id)),
  onSelect: (e: Event) => e.preventDefault(),
}))])
const rotuloPessoa = computed(() => (quemFiltro.value.length === 1 ? ts.pessoaPorId(quemFiltro.value[0]!)?.nome ?? '' : quemFiltro.value.length ? `${t.value.timesheet.pessoa} (${quemFiltro.value.length})` : t.value.timesheet.pessoa))
const daSemana = computed(() => todas.value.filter(x => naFaixa(x) && (!quemFiltro.value.length || quemFiltro.value.includes(x.quem))))
const quantas = (f: Filtro) => daSemana.value.filter(x => alvo[f].includes(x.status)).length
const filtros = computed(() => (['revisar', 'alteracoes', 'aprovadas', 'todas'] as Filtro[]).map(f => ({ value: f, label: t.value.aprovacoes[f], n: quantas(f) })))
const rotuloFiltro = computed(() => { const f = filtros.value.find(x => x.value === filtro.value)!; return `${f.label} (${f.n})` })
const itensFiltro = computed(() => [filtros.value.map(f => ({ label: `${f.label} (${f.n})`, type: 'checkbox' as const, checked: filtro.value === f.value, onUpdateChecked: () => (filtro.value = f.value) }))])
const linhas = computed(() => daSemana.value.filter(x => alvo[filtro.value].includes(x.status)))

/* A fila da revisão: as semanas enviadas, na ordem da lista. */
const fila = computed(() => todas.value.filter(x => x.status === 'enviada').map(x => x.chave))
const aberta = ref<string | null>(null)
watch(() => ts.fase.value, () => (aberta.value = null))

/* ---------- seleção e aprovação em lote ---------- */
const selecionadas = ref<string[]>([])
watch([filtro, faixa, campoData, quemFiltro], () => (selecionadas.value = []))
watch(fila, f => (selecionadas.value = selecionadas.value.filter(k => f.includes(k))))
const selecionaveis = computed(() => linhas.value.filter(x => x.status === 'enviada').map(x => x.chave))
const todasMarcadas = computed({
  get: () => (selecionaveis.value.length && selecionaveis.value.every(k => selecionadas.value.includes(k)) ? true : selecionadas.value.length ? 'indeterminate' as const : false),
  set: (v: boolean | 'indeterminate') => (selecionadas.value = v ? [...selecionaveis.value] : []),
})
const marcar = (k: string, v: boolean | 'indeterminate') => (selecionadas.value = v ? [...selecionadas.value, k] : selecionadas.value.filter(x => x !== k))

function aprovarChaves(chaves: string[]) {
  const fotos = chaves.map((k) => {
    const f = ts.fotoDoEnvio(k)
    ts.definirStatus(k, 'aprovada')
    return f
  })
  const unica = chaves.length === 1 ? todas.value.find(y => y.chave === chaves[0])?.nome : null
  toast.add({
    icon: 'i-lucide-circle-check', color: 'success',
    title: unica ? t.value.toasts.semanaAprovada(unica) : t.value.revisao.aprovadasEmLote(chaves.length),
    actions: [{ label: t.value.geral.desfazer, color: 'neutral', variant: 'outline', onClick: () => fotos.forEach(f => ts.restaurar(f)) }],
  })
  selecionadas.value = []
}

/* ---------- pedir alterações direto da lista ---------- */
const pedindoDe = ref<(typeof todas.value)[number] | null>(null)
const pedindo = computed({ get: () => !!pedindoDe.value, set: (v) => { if (!v) pedindoDe.value = null } })
/* Rodada 9: o pedido feito da lista também aponta ajuste por linha, no próprio modal */
const apontadasDoPedido = ref<Record<number, string>>({})
watch(pedindoDe, () => (apontadasDoPedido.value = {}))
function pedirAlteracoes(motivo: string) {
  const x = pedindoDe.value
  if (!x) return
  ts.definirStatus(x.chave, 'alteracoes', motivo, apontadasDoPedido.value)
  toast.add({ icon: 'i-lucide-message-square-warning', color: 'warning', title: t.value.toasts.alteracoesSolicitadas(x.nome) })
}

const acoes = (x: (typeof todas.value)[number]) => [
  [{ label: x.status === 'enviada' ? t.value.revisao.revisar : t.value.envios.abrir, icon: 'i-lucide-arrow-right', onSelect: () => (aberta.value = x.chave) }],
  ...(x.status === 'enviada'
    ? [[
        { label: t.value.aprovacoes.aprovar, icon: 'i-lucide-check', onSelect: () => aprovarChaves([x.chave]) },
        { label: t.value.aprovacoes.solicitar, icon: 'i-lucide-message-square-warning', onSelect: () => (pedindoDe.value = x) },
      ]]
    : []),
]
const formatoQuando = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))
</script>

<template>
  <div class="flex flex-col">
    <!-- Ajuste (redatora, 01/12/2026): a barra das listas do ENSPACE, a mesma de Meu timesheet e da equipe. À esquerda,
         o período e os filtros discretos (o status da fila vira "Revisar (3)", como o "Todos (8)" da Central de agentes);
         à direita, os ícones do módulo e "Aprovar selecionados", cheio e pequeno. -->
    <BarraDaLista v-if="!aberta" :rotulo="t.timesheet.abas.aprovacoes">
      <!-- o filtro de data do produto: o campo ("Enviado em") e o período ("Todo o período"), com o ponto vermelho e o X -->
      <USelectMenu
        v-model="campoData"
        :items="itensCampo"
        value-key="value"
        :search-input="false"
        color="neutral"
        variant="ghost"
        size="sm"
        :icon="campoData === 'enviadaEm' ? 'i-lucide-calendar' : 'i-lucide-calendar-range'"
        class="cursor-pointer text-dimmed data-[state=open]:bg-elevated"
        :content="{ align: 'start' }"
        :ui="{ content: 'min-w-60' }"
        :aria-label="t.periodo.campoDoFiltro"
      >
        <template #content-bottom>
          <p class="border-t border-default px-2.5 py-1.5 text-xs text-dimmed">{{ t.periodo.campoDoFiltro }}</p>
        </template>
      </USelectMenu>
      <PeriodoDaLista
        :rotulo="rotuloFaixa"
        :atalhos="atalhosAprov"
        :com-filtro="!!faixa"
        :dia="ateFaixa"
        :de="deFaixa"
        :ate="ateFaixa"
        :inicial-no-dia="!!faixa && !atalho && deFaixa === ateFaixa"
        :textos="{ periodo: t.periodo.tipo, diaUnico: t.periodo.diaUnico, intervalo: t.periodo.modoIntervalo, de: t.periodo.de, ate: t.periodo.ate, dia: t.periodo.dia, limpar: t.periodo.limparData }"
        @atalho="escolherAtalho"
        @dia="escolherDia"
        @intervalo="escolherIntervalo"
        @limpar="escolherAtalho('todo')"
      />
      <USeparator orientation="vertical" class="mx-1 h-5" />
      <UDropdownMenu :items="itensFiltro" :content="{ align: 'start' }">
        <UButton :label="rotuloFiltro" icon="i-lucide-layers" trailing-icon="i-lucide-chevron-down" color="neutral" variant="ghost" size="sm" class="text-dimmed" :aria-label="`${t.revisao.statusDaFila}: ${rotuloFiltro}`" />
      </UDropdownMenu>
      <UDropdownMenu :items="itensPessoa" :content="{ align: 'start' }">
        <UButton :label="rotuloPessoa" icon="i-lucide-user" trailing-icon="i-lucide-chevron-down" color="neutral" variant="ghost" size="sm" :class="quemFiltro.length ? 'text-highlighted' : 'text-dimmed'" />
      </UDropdownMenu>
      <template #direita>
        <slot name="modulo" />
        <UButton
          :label="selecionadas.length ? t.revisao.aprovarSelecionadas(selecionadas.length) : t.revisao.aprovarSelecionados"
          icon="i-lucide-check-check"
          size="sm"
          class="ml-1"
          :disabled="!selecionadas.length"
          @click="aprovarChaves([...selecionadas])"
        />
      </template>
    </BarraDaLista>

    <div class="mx-auto flex w-full max-w-[120rem] flex-col gap-5 px-4 pb-6 pt-5 sm:px-6 lg:px-8">
    <!-- Rodada 10, ajuste: a revisão abre dentro da aba, no lugar da lista, como a pessoa aberta no Timesheet da equipe (sai a tela cheia da rodada 8) -->
    <RevisaoDaSemana
      v-if="aberta"
      :key="aberta"
      :chave="aberta"
      :fila="fila"
      class="animate-[entrada_.25s_ease-out]"
      @fechar="aberta = null"
      @ir="(k) => (aberta = k)"
    />
    <template v-else>
    <div class="overflow-hidden rounded-lg border border-default">
      <div class="overflow-x-auto">
        <table class="w-full min-w-[64rem] text-sm">
          <thead>
            <tr class="border-b border-default text-xs text-muted">
              <th class="w-20 px-3 py-3 text-left font-normal">
                <span class="flex items-center gap-2">
                  <UCheckbox v-if="selecionaveis.length" v-model="todasMarcadas" :aria-label="t.revisao.selecionarTodas" />
                  <span class="sr-only">{{ t.revisao.acoes }}</span>
                </span>
              </th>
              <th class="px-3 py-3 text-left font-normal">{{ t.timesheet.pessoa }}</th>
              <th class="px-3 py-3 text-left font-normal">{{ t.revisao.enviadaEm }}</th>
              <th class="px-3 py-3 text-left font-normal">{{ t.aprovacoes.registrado }}</th>
              <th class="px-3 py-3 text-left font-normal">{{ t.aprovacoes.jornada }}</th>
              <th class="px-3 py-3 text-left font-normal">{{ t.aprovacoes.faturavel }}</th>
              <th class="px-3 py-3 text-left font-normal">{{ t.aprovacoes.acima }}</th>
              <th class="px-3 py-3 text-left font-normal">
                <span class="flex items-center gap-1">
                  {{ t.revisao.pontos }}
                  <UTooltip :ui="{ content: 'h-auto max-w-96 py-2' }">
                    <UIcon name="i-lucide-circle-help" class="size-3.5 cursor-help text-dimmed" :aria-label="t.revisao.regrasDosAlertas" />
                    <template #content>
                      <div class="flex flex-col">
                        <p class="text-xs font-medium">{{ t.revisao.regrasDosAlertas }}</p>
                        <ul class="mt-1.5 flex flex-col gap-1.5 text-xs">
                          <li v-for="(r, k) in t.revisao.regra" :key="k" class="flex items-start gap-1.5">
                            <UIcon :name="iconeDoPonto[k]" class="mt-px size-3.5 shrink-0" />{{ r }}
                          </li>
                        </ul>
                      </div>
                    </template>
                  </UTooltip>
                </span>
              </th>
              <th v-if="filtro === 'todas'" class="px-3 py-3 text-left font-normal">{{ t.ritmo.colunaEnvio }}</th>
              <th class="px-3 py-3" />
            </tr>
          </thead>
          <tbody>
            <tr v-if="!linhas.length">
              <td :colspan="filtro === 'todas' ? 10 : 9" class="px-3 py-12">
                <UEmpty
                  :icon="filtro === 'revisar' ? 'i-lucide-circle-check' : 'i-lucide-inbox'"
                  :title="filtro === 'revisar' ? t.revisao.filaVazia : t.aprovacoes.nenhuma"
                  variant="naked"
                  size="sm"
                />
              </td>
            </tr>
            <tr
              v-for="(x, i) in linhas"
              :key="x.chave"
              class="group animate-[entrada_.2s_ease-out_both] cursor-pointer border-b border-default transition-colors last:border-b-0 hover:bg-elevated/30"
              :class="selecionadas.includes(x.chave) ? 'bg-primary/5' : ''"
              :style="{ animationDelay: `${i * 30}ms` }"
              tabindex="0"
              @click="aberta = x.chave"
              @keydown.enter="aberta = x.chave"
            >
              <!-- Ações primeiro (seleção e menu vertical) -->
              <td class="px-3 py-3" @click.stop>
                <span class="flex items-center gap-1.5">
                  <UCheckbox
                    v-if="x.status === 'enviada'"
                    :model-value="selecionadas.includes(x.chave)"
                    :aria-label="t.revisao.selecionar(x.nome)"
                    @update:model-value="(v) => marcar(x.chave, v)"
                  />
                  <span v-else-if="selecionaveis.length" class="w-4" />
                  <UDropdownMenu :items="acoes(x)" :content="{ align: 'start' }">
                    <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.revisao.acoes" />
                  </UDropdownMenu>
                </span>
              </td>
              <td class="px-3 py-3">
                <span class="flex items-center gap-2.5">
                  <UAvatar :text="iniciais(x.nome)" size="sm" />
                  <span class="min-w-0">
                    <span class="block max-w-72 truncate font-medium text-highlighted">{{ x.nome }}</span>
                    <span class="flex flex-wrap items-center gap-1.5 text-xs tabular-nums text-muted">
                      {{ x.rotulo }}
                      <UBadge :label="t.ritmo.tipo[x.tipo]" color="neutral" variant="soft" size="xs" />
                      <UTooltip v-if="x.complementar" :text="t.ritmo.complementarAjuda">
                        <UBadge :label="t.ritmo.complementar" icon="i-lucide-git-merge" color="info" variant="subtle" size="xs" />
                      </UTooltip>
                    </span>
                  </span>
                </span>
              </td>
              <td class="whitespace-nowrap px-3 py-3 tabular-nums" :class="x.enviadaEm ? 'text-toned' : 'text-dimmed'">{{ x.enviadaEm ? formatoQuando.format(x.enviadaEm) : '-' }}</td>
              <td class="px-3 py-3">
                <span class="block font-semibold tabular-nums text-highlighted">{{ duracao(x.registrado) }}</span>
                <UProgress
                  v-if="x.jornada"
                  :model-value="Math.min(x.registrado, x.jornada)"
                  :max="x.jornada || 1"
                  :color="x.registrado > x.jornada ? 'warning' : x.registrado >= x.jornada ? 'success' : 'primary'"
                  size="2xs"
                  class="mt-1 w-24"
                />
              </td>
              <td class="px-3 py-3 tabular-nums" :class="x.jornada ? 'text-toned' : 'text-dimmed'">{{ x.jornada ? duracao(x.jornada) : '-' }}</td>
              <td class="px-3 py-3 tabular-nums text-toned">{{ duracao(x.faturavel) }}</td>
              <td class="px-3 py-3 tabular-nums" :class="x.jornada && x.registrado > x.jornada ? 'font-medium text-warning' : 'text-dimmed'">{{ x.jornada && x.registrado > x.jornada ? duracao(x.registrado - x.jornada) : '-' }}</td>
              <td class="px-3 py-3">
                <UTooltip v-if="x.pontos.length" :ui="{ content: 'h-auto max-w-80 py-1.5' }">
                  <UBadge :label="String(x.pontos.length)" icon="i-lucide-scan-search" color="warning" variant="subtle" size="sm" />
                  <template #content>
                    <ul class="flex flex-col gap-1 text-xs">
                      <li v-for="p in x.pontos" :key="p.tipo" class="flex items-start gap-1.5">
                        <UIcon :name="iconeDoPonto[p.tipo]" class="mt-px size-3.5 shrink-0" />{{ ts.descreverPonto(p) }}
                      </li>
                    </ul>
                  </template>
                </UTooltip>
                <span v-else class="text-dimmed">-</span>
              </td>
              <td v-if="filtro === 'todas'" class="px-3 py-3">
                <UBadge :label="t.timesheet.statusSemana[x.status]" :icon="iconeDaSemana[x.status]" :color="corDaSemana[x.status]" variant="subtle" size="sm" />
              </td>
              <td class="px-3 py-3 text-right">
                <UButton
                  :label="x.status === 'enviada' ? t.revisao.revisar : t.envios.abrir"
                  trailing-icon="i-lucide-arrow-right"
                  color="neutral"
                  variant="outline"
                  size="xs"
                  @click.stop="aberta = x.chave"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </template>

    <PedirAlteracoes
      v-if="pedindoDe"
      v-model:open="pedindo"
      :nome="pedindoDe.nome"
      :apontadas="apontadasDoPedido"
      :quem="pedindoDe.quem"
      :lancamentos="ts.lancamentosDoEnvio(pedindoDe.chave)"
      @remover="(id) => { const { [id]: _, ...resto } = apontadasDoPedido; apontadasDoPedido = resto }"
      @apontar="(id, txt) => (apontadasDoPedido = { ...apontadasDoPedido, [id]: txt })"
      @confirmar="pedirAlteracoes"
    />
    </div>
  </div>
</template>
