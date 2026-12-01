<script setup lang="ts">
/**
 * PROPOSTA (rodada 6): "Meus envios", as suas semanas com o status da
 * aprovação. Cópia da lista dos próprios envios do ClickUp (aba Approvals e
 * barra lateral de aprovações; central de ajuda, 30/11/2026): filtro por
 * status, o registrado contra a jornada e o status de cada semana.
 * O acréscimo do ENSPACE: a semana devolvida mostra o motivo do aprovador, e
 * "Abrir semana" leva direto à grade daquela semana.
 * Entram a semana atual e toda semana com lançamento ou com envio.
 *
 * Rodada 9: a barra lateral do ClickUp é uma tabela com as abas de status e
 * o "Retirar" no hover; tão simples quanto a nossa. O que o ENSPACE propõe:
 * - 4 contadores no topo (Para corrigir, Aguardando, Aprovadas, Não enviadas)
 *   que também filtram a lista;
 * - as semanas agrupadas por mês, cada uma num cartão com a cor do status na
 *   borda;
 * - o último passo da semana com quem e quando (enviada, devolvida, aprovada);
 * - 7 barras com as horas de cada dia contra a jornada, o total e o faturável;
 * - a semana devolvida mostra o motivo e os ajustes apontados nas linhas, com
 *   "Corrigir semana" em destaque;
 * - o botão do cartão muda com o status: Corrigir, Enviar ou Abrir; o menu ⋮
 *   tem Abrir e Retirar envio (o "Withdraw" do ClickUp).
 *
 * Rodada 10: a lista é de envios, não de semanas. Cada cartão é um envio (dia,
 * semana, mês, 1 lançamento ou intervalo) ou um período com lançamento por
 * enviar, no ritmo da pessoa. O envio complementar ganha a etiqueta; o período
 * por enviar mostra o prazo, e "Enviar" abre o envio. As barras seguem o
 * período: os dias da semana ou do intervalo, as semanas do mês; o envio de 1
 * dia ou de 1 lançamento não tem barra.
 */
import type { StatusDaSemana } from './mocks'
import type { Envio, TipoDeEnvio } from './estado'
import { aprovadorDe, corDaSemana, EU, iconeDaSemana, useTimesheet } from './estado'
import { colunasDoPeriodo, diasEntre, duracao, naColuna } from './tempo'

const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ abrir: [inicio: Date, fim: Date], enviar: [] }>()
const ts = useTimesheet()
const { t } = ts
const toast = useToast()

interface Cartao {
  chave: string
  inicio: Date
  fim: Date
  tipo: TipoDeEnvio
  lote: number[]
  status: StatusDaSemana
  complementar: boolean
  motivo: string
  apontamentos: Record<number, string>
  ultimo?: Envio['historico'][number]
  prazo: Date | null
}
const cartoes = computed(() => {
  const agoraD = new Date(ts.agora.value)
  const lista: Cartao[] = ts.enviosDe(EU).map(([k, e]) => ({
    chave: k, inicio: e.inicio, fim: e.fim, tipo: e.tipo, lote: e.lote, status: e.status, complementar: e.complementar,
    motivo: e.motivo, apontamentos: e.apontamentos, ultimo: [...e.historico].reverse().find(x => x.tipo !== 'comentario'), prazo: null,
  }))
  for (const p of ts.periodosPendentes(EU).filter(x => !x.devolvido)) {
    lista.push({
      chave: p.chave, inicio: p.inicio, fim: p.fim, tipo: p.tipo, lote: p.lote, status: 'aberta', complementar: p.complementar,
      motivo: '', apontamentos: {}, ultimo: undefined, prazo: p.tipo === 'lancamento' ? null : ts.prazoDe(EU, p.fim),
    })
  }
  return lista.sort((a, b) => b.inicio.getTime() - a.inicio.getTime() || Number(a.status !== 'aberta') - Number(b.status !== 'aberta')).map((c) => {
    const ids = new Set(c.lote)
    const ls = ts.lancamentos.value.filter(l => ids.has(l.id))
    const comBarras = c.tipo === 'semana' || c.tipo === 'mes' || (c.tipo === 'intervalo' && diasEntre(c.inicio, c.fim).length <= 14)
    const barras = comBarras
      ? colunasDoPeriodo(c.inicio, c.fim, false).map(col => ({
          col,
          min: ls.filter(l => naColuna(l.inicio, col)).reduce((a, l) => a + ts.minutos(l), 0),
          meta: diasEntre(col.inicio, col.fim).reduce((a, d) => a + ts.jornadaNoDia(EU, d), 0),
        }))
      : []
    const jornada = c.tipo === 'lancamento' || c.complementar ? 0 : diasEntre(c.inicio, c.fim).reduce((a, d) => a + ts.jornadaNoDia(EU, d), 0)
    return {
      ...c,
      atual: agoraD >= c.inicio && agoraD < c.fim && c.tipo !== 'lancamento',
      registrado: ls.reduce((a, l) => a + ts.minutos(l), 0),
      faturavel: ls.filter(l => l.faturavel).reduce((a, l) => a + ts.minutos(l), 0),
      jornada,
      barras,
      escala: Math.max(...barras.map(x => Math.max(x.meta, x.min)), 1),
      atrasado: !!c.prazo && c.prazo.getTime() < ts.agora.value,
    }
  })
})
/* ---------- contadores que filtram ---------- */
const contadores = computed(() => ([
  { status: 'alteracoes', rotulo: t.value.envios.paraCorrigir },
  { status: 'enviada', rotulo: t.value.envios.aguardando },
  { status: 'aprovada', rotulo: t.value.envios.aprovadas },
  { status: 'aberta', rotulo: t.value.envios.naoEnviadas },
] as { status: StatusDaSemana, rotulo: string }[]).map(c => ({ ...c, n: cartoes.value.filter(x => x.status === c.status).length })))
const filtro = ref<'todas' | StatusDaSemana>('todas')
const alternarFiltro = (s: StatusDaSemana) => (filtro.value = filtro.value === s ? 'todas' : s)
const lista = computed(() => cartoes.value.filter(x => filtro.value === 'todas' || x.status === filtro.value))
watch(aberto, (v) => { if (v) filtro.value = 'todas' })

/* ---------- agrupado por mês ---------- */
const formatoMes = computed(() => new Intl.DateTimeFormat(t.value.locale, { month: 'long', year: 'numeric' }))
const grupos = computed(() => {
  const g: { mes: string, semanas: typeof lista.value }[] = []
  for (const x of lista.value) {
    const mes = formatoMes.value.format(x.inicio)
    const ultimo = g[g.length - 1]
    if (ultimo?.mes === mes) ultimo.semanas.push(x)
    else g.push({ mes, semanas: [x] })
  }
  return g
})

const formatoQuando = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))
const formatoDia = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit' }))
const formatoPrazo = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))
const formatoSemana = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit' }))
/** O rótulo curto de cada barra: a inicial do dia, ou o dia em que a semana começa. */
const rotuloDaBarra = (c: { inicio: Date, tipo: string }) => (c.tipo === 'dia' ? t.value.dias[(c.inicio.getDay() + 6) % 7]?.charAt(0) ?? '' : formatoSemana.value.format(c.inicio))
const aprovador = computed(() => ts.pessoaPorId(aprovadorDe(EU).aprovador)?.nome ?? '')
const quemFez = (id: number) => (id === EU ? t.value.revisao.voce : ts.pessoaPorId(id)?.nome ?? '')
const nomeDaLinha = (id: number) => ts.nomeDaTarefa(id || null)

/** O último passo da semana, em uma linha: quem e quando. */
function passo(x: Cartao) {
  const e = x.ultimo
  if (!e) return { icone: 'i-lucide-circle-dashed', cor: 'text-dimmed', texto: x.prazo ? t.value.ritmo.prazoAte(formatoPrazo.value.format(x.prazo)) : t.value.envios.naoEnviada }
  const q = formatoQuando.value.format(e.em)
  switch (e.tipo) {
    case 'enviada': case 'reenviada': return { icone: 'i-lucide-send', cor: 'text-info', texto: t.value.envios.enviadaEm(q) }
    case 'alteracoes': return { icone: 'i-lucide-message-square-warning', cor: 'text-warning', texto: t.value.envios.devolvidaPor(quemFez(e.quem), q) }
    case 'aprovada': return { icone: 'i-lucide-circle-check', cor: 'text-success', texto: t.value.envios.aprovadaPor(quemFez(e.quem), q) }
    case 'retirada': return { icone: 'i-lucide-undo-2', cor: 'text-muted', texto: t.value.envios.retiradaEm(q) }
    default: return { icone: 'i-lucide-lock-open', cor: 'text-muted', texto: t.value.envios.reabertaPor(quemFez(e.quem), q) }
  }
}
const borda = { aberta: 'border-l-accented', enviada: 'border-l-info', alteracoes: 'border-l-warning', aprovada: 'border-l-success' } as const
const fundoDoContador = { aberta: 'bg-elevated text-muted', enviada: 'bg-info/10 text-info', alteracoes: 'bg-warning/10 text-warning', aprovada: 'bg-success/10 text-success' } as const
const anelDoContador = { aberta: 'ring-accented', enviada: 'ring-info', alteracoes: 'ring-warning', aprovada: 'ring-success' } as const

/* ---------- ações do cartão ---------- */
function retirar(k: string) {
  ts.definirStatus(k, 'aberta')
  toast.add({ icon: 'i-lucide-undo-2', title: t.value.envios.retirado })
}
const acoes = (x: Cartao) => [[
  { label: t.value.envios.abrir, icon: 'i-lucide-arrow-right', onSelect: () => emit('abrir', x.inicio, x.fim) },
  ...(x.status === 'enviada' ? [{ label: t.value.envios.retirar, icon: 'i-lucide-undo-2', onSelect: () => retirar(x.chave) }] : []),
]]
</script>

<template>
  <USlideover v-model:open="aberto" :title="t.envios.titulo" :description="t.envios.descricao" :ui="{ content: 'max-w-xl', body: 'sm:p-5' }">
    <template #body>
      <div class="flex flex-col gap-5">
        <!-- PROPOSTA (rodada 9): os contadores que também filtram -->
        <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <button
            v-for="c in contadores"
            :key="c.status"
            type="button"
            class="flex flex-col items-start gap-2 rounded-lg border border-default p-3 text-left transition-[box-shadow,background-color] hover:bg-elevated/50 focus-visible:outline-2 focus-visible:outline-primary"
            :class="filtro === c.status ? `ring-2 ${anelDoContador[c.status]}` : ''"
            :aria-pressed="filtro === c.status"
            @click="alternarFiltro(c.status)"
          >
            <span class="grid size-7 place-items-center rounded-full" :class="fundoDoContador[c.status]">
              <UIcon :name="iconeDaSemana[c.status]" class="size-4" />
            </span>
            <span class="text-2xl font-semibold leading-none tabular-nums" :class="c.n ? 'text-highlighted' : 'text-dimmed'">{{ c.n }}</span>
            <span class="text-xs text-muted">{{ c.rotulo }}</span>
          </button>
        </div>

        <p v-if="!lista.length" class="rounded-lg border border-dashed border-default px-4 py-8 text-center text-sm text-muted">{{ t.envios.vazio }}</p>

        <section v-for="g in grupos" :key="g.mes" class="flex flex-col gap-2.5">
          <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ g.mes }}</h3>
          <article
            v-for="(x, i) in g.semanas"
            :key="x.chave"
            class="flex animate-[entrada_.2s_ease-out_both] flex-col gap-3 rounded-lg border border-l-4 border-default p-4 transition-shadow hover:shadow-sm"
            :class="[borda[x.status], x.status === 'alteracoes' ? 'bg-warning/5' : '']"
            :style="{ animationDelay: `${i * 35}ms` }"
          >
            <!-- topo: ações, datas, status -->
            <div class="flex items-start gap-1.5">
              <UDropdownMenu :items="acoes(x)" :content="{ align: 'start' }">
                <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.envios.acoes" class="-ml-1.5 shrink-0" />
              </UDropdownMenu>
              <div class="min-w-0 flex-1">
                <p class="flex flex-wrap items-center gap-2">
                  <span class="text-base font-semibold tabular-nums text-highlighted">{{ ts.rotuloDoEnvio(x) }}</span>
                  <UBadge :label="t.ritmo.tipo[x.tipo]" color="neutral" variant="soft" size="sm" />
                  <UBadge v-if="x.atual" :label="t.ritmo.periodoAtual" color="neutral" variant="outline" size="sm" />
                  <UTooltip v-if="x.complementar" :text="t.ritmo.complementarAjuda">
                    <UBadge :label="t.ritmo.complementar" icon="i-lucide-git-merge" color="info" variant="subtle" size="sm" />
                  </UTooltip>
                  <UBadge v-if="x.atrasado" :label="t.ritmo.foraDoPrazo" icon="i-lucide-alarm-clock" color="error" variant="subtle" size="sm" />
                </p>
                <p class="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                  <UIcon :name="passo(x).icone" class="size-3.5 shrink-0" :class="passo(x).cor" />{{ passo(x).texto }}
                </p>
              </div>
              <UBadge :label="t.timesheet.statusSemana[x.status]" :icon="iconeDaSemana[x.status]" :color="corDaSemana[x.status]" variant="subtle" class="shrink-0" />
            </div>

            <!-- as horas: as barras do período, o total e o faturável -->
            <div class="flex items-end gap-5">
              <div v-if="x.barras.length" class="flex flex-1 items-end gap-1.5" role="img" :aria-label="x.barras.map(d => t.envios.diaDaBarra(formatoDia.format(d.col.inicio), duracao(d.min))).join(', ')">
                <UTooltip v-for="(d, j) in x.barras" :key="j" :text="t.envios.diaDaBarra(formatoDia.format(d.col.inicio), d.meta ? t.timesheet.deMeta(duracao(d.min), duracao(d.meta)) : duracao(d.min))">
                  <span class="flex min-w-0 flex-1 flex-col items-center gap-1">
                    <span class="relative block h-10 w-full overflow-hidden rounded-sm" :class="d.meta ? 'bg-elevated' : 'bg-elevated/40'">
                      <span
                        class="absolute inset-x-0 bottom-0 rounded-sm transition-[height] duration-500"
                        :class="d.meta && d.min > d.meta ? 'bg-warning' : x.status === 'aprovada' ? 'bg-success/70' : 'bg-primary/70'"
                        :style="{ height: `${Math.round((Math.min(d.min, x.escala) / x.escala) * 100)}%` }"
                      />
                    </span>
                    <span class="truncate text-[10px] uppercase text-dimmed">{{ rotuloDaBarra(d.col) }}</span>
                  </span>
                </UTooltip>
              </div>
              <p v-else class="flex-1 text-xs text-muted">{{ t.ritmo.lancamentosN(x.lote.length) }}</p>
              <div class="shrink-0 text-right">
                <p class="tabular-nums">
                  <span class="text-xl font-semibold" :class="x.jornada && x.registrado > x.jornada ? 'text-warning' : 'text-highlighted'">{{ duracao(x.registrado) }}</span>
                  <span v-if="x.jornada" class="text-sm text-muted"> / {{ duracao(x.jornada) }}</span>
                </p>
                <p class="mt-0.5 flex items-center justify-end gap-1 text-xs text-muted">
                  <UIcon name="i-lucide-dollar-sign" class="size-3.5 text-success" />
                  <span class="tabular-nums">{{ duracao(x.faturavel) }}</span> {{ t.envios.faturavel }}
                </p>
              </div>
            </div>
            <UProgress
              v-if="x.jornada"
              :model-value="Math.min(x.registrado, x.jornada || x.registrado)"
              :max="x.jornada || 1"
              :color="x.jornada && x.registrado > x.jornada ? 'warning' : x.status === 'aprovada' ? 'success' : 'primary'"
              size="2xs"
            />

            <!-- semana devolvida: o motivo e os ajustes das linhas -->
            <div v-if="x.status === 'alteracoes'" class="flex flex-col gap-2 rounded-md border border-warning/30 bg-default px-3 py-2.5">
              <p v-if="x.motivo" class="flex items-start gap-1.5 text-sm text-toned">
                <UIcon name="i-lucide-quote" class="mt-0.5 size-3.5 shrink-0 text-warning" />
                <span>{{ t.timesheet.motivoDe(aprovador, x.motivo) }}</span>
              </p>
              <div v-if="Object.keys(x.apontamentos).length">
                <p class="text-xs font-medium text-muted">{{ t.envios.ajustesNasLinhas }}</p>
                <ul class="mt-1 flex flex-col gap-1">
                  <li v-for="(nota, id) in x.apontamentos" :key="id" class="flex items-start gap-1.5 text-xs">
                    <UIcon name="i-lucide-message-square-warning" class="mt-px size-3.5 shrink-0 text-warning" />
                    <span class="text-toned"><span class="font-medium text-highlighted" :class="Number(id) ? '' : 'italic'">{{ nomeDaLinha(Number(id)) }}</span>: {{ nota }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- o botão muda com o status -->
            <div class="flex justify-end">
              <UButton v-if="x.status === 'alteracoes'" :label="t.envios.corrigir" icon="i-lucide-pencil-line" color="warning" size="sm" @click="emit('abrir', x.inicio, x.fim)" />
              <UButton v-else-if="x.status === 'aberta'" :label="t.envios.enviar" icon="i-lucide-send" size="sm" @click="emit('enviar')" />
              <UButton v-else :label="t.envios.abrir" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" size="sm" @click="emit('abrir', x.inicio, x.fim)" />
            </div>
          </article>
        </section>
      </div>
    </template>
  </USlideover>
</template>
