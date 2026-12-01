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
 * Rodada 10: a lista é de envios, não de semanas. Cada linha é um envio (dia,
 * semana, mês, 1 lançamento ou intervalo) ou um período com lançamento por
 * enviar, no ritmo da pessoa.
 *
 * Rodada 10, ajuste (pedido da redatora em 2026-11-30: "parece muita
 * informação visual pra uma sidebar simples"): sai o desenho da rodada 9
 * (contadores, cartões por mês, barras por dia, motivo e ajustes no cartão) e
 * volta o modelo do ClickUp: abas de status com o número de cada uma e uma
 * tabela simples, 1 linha por envio, com o período, o registrado, o faturável e
 * o status. O ⋮ fica na 1ª coluna, com Abrir, Corrigir ou Enviar e Retirar
 * envio. O motivo da devolução fica no tooltip do status; os ajustes das linhas
 * aparecem na própria grade, ao abrir o envio.
 */
import type { StatusDaSemana } from './mocks'
import type { Envio, TipoDeEnvio } from './estado'
import { aprovadorDe, corDaSemana, EU, iconeDaSemana, useTimesheet } from './estado'
import { duracao } from './tempo'

const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ abrir: [inicio: Date, fim: Date], enviar: [] }>()
const ts = useTimesheet()
const { t } = ts
const toast = useToast()

interface Linha {
  chave: string
  inicio: Date
  fim: Date
  tipo: TipoDeEnvio
  lote: number[]
  status: StatusDaSemana
  complementar: boolean
  motivo: string
  ultimo?: Envio['historico'][number]
  prazo: Date | null
}
const linhas = computed(() => {
  const lista: Linha[] = ts.enviosDe(EU).map(([k, e]) => ({
    chave: k, inicio: e.inicio, fim: e.fim, tipo: e.tipo, lote: e.lote, status: e.status, complementar: e.complementar,
    motivo: e.motivo, ultimo: [...e.historico].reverse().find(x => x.tipo !== 'comentario'), prazo: null,
  }))
  for (const p of ts.periodosPendentes(EU).filter(x => !x.devolvido)) {
    lista.push({
      chave: p.chave, inicio: p.inicio, fim: p.fim, tipo: p.tipo, lote: p.lote, status: 'aberta', complementar: p.complementar,
      motivo: '', ultimo: undefined, prazo: p.tipo === 'lancamento' ? null : ts.prazoDe(EU, p.fim),
    })
  }
  return lista.sort((a, b) => b.inicio.getTime() - a.inicio.getTime() || Number(a.status !== 'aberta') - Number(b.status !== 'aberta')).map((c) => {
    const ids = new Set(c.lote)
    const ls = ts.lancamentos.value.filter(l => ids.has(l.id))
    return {
      ...c,
      registrado: ls.reduce((a, l) => a + ts.minutos(l), 0),
      faturavel: ls.filter(l => l.faturavel).reduce((a, l) => a + ts.minutos(l), 0),
      atrasado: !!c.prazo && c.prazo.getTime() < ts.agora.value,
    }
  })
})

/* ---------- abas de status, como no ClickUp ---------- */
const filtro = ref<'todas' | StatusDaSemana>('todas')
watch(aberto, (v) => { if (v) filtro.value = 'todas' })
const abas = computed(() => ([
  { value: 'todas', rotulo: t.value.envios.todas },
  { value: 'alteracoes', rotulo: t.value.envios.paraCorrigir },
  { value: 'enviada', rotulo: t.value.envios.aguardando },
  { value: 'aprovada', rotulo: t.value.envios.aprovadas },
  { value: 'aberta', rotulo: t.value.envios.naoEnviadas },
] as { value: 'todas' | StatusDaSemana, rotulo: string }[]).map(a => ({
  value: a.value,
  label: `${a.rotulo} (${linhas.value.filter(x => a.value === 'todas' || x.status === a.value).length})`,
})))
const lista = computed(() => linhas.value.filter(x => filtro.value === 'todas' || x.status === filtro.value))

const formatoQuando = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))
const formatoPrazo = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))
const aprovador = computed(() => ts.pessoaPorId(aprovadorDe(EU).aprovador)?.nome ?? '')
const quemFez = (id: number) => (id === EU ? t.value.revisao.voce : ts.pessoaPorId(id)?.nome ?? '')

/** A 2ª linha do período: o tipo e o último passo (ou o prazo, no período por enviar). */
function detalhe(x: Linha) {
  const tipo = t.value.ritmo.tipo[x.tipo] + (x.complementar ? ` · ${t.value.ritmo.complementar}` : '')
  const e = x.ultimo
  if (!e) return `${tipo} · ${x.prazo ? t.value.ritmo.prazoAte(formatoPrazo.value.format(x.prazo)) : t.value.envios.naoEnviada}`
  const q = formatoQuando.value.format(e.em)
  switch (e.tipo) {
    case 'enviada': case 'reenviada': return `${tipo} · ${t.value.envios.enviadaEm(q)}`
    case 'alteracoes': return `${tipo} · ${t.value.envios.devolvidaPor(quemFez(e.quem), q)}`
    case 'aprovada': return `${tipo} · ${t.value.envios.aprovadaPor(quemFez(e.quem), q)}`
    case 'retirada': return `${tipo} · ${t.value.envios.retiradaEm(q)}`
    default: return `${tipo} · ${t.value.envios.reabertaPor(quemFez(e.quem), q)}`
  }
}

/* ---------- ações da linha ---------- */
function retirar(k: string) {
  ts.definirStatus(k, 'aberta')
  toast.add({ icon: 'i-lucide-undo-2', title: t.value.envios.retirado })
}
const acoes = (x: Linha) => [[
  { label: t.value.envios.abrir, icon: 'i-lucide-arrow-right', onSelect: () => emit('abrir', x.inicio, x.fim) },
  ...(x.status === 'alteracoes' ? [{ label: t.value.envios.corrigir, icon: 'i-lucide-pencil-line', onSelect: () => emit('abrir', x.inicio, x.fim) }] : []),
  ...(x.status === 'aberta' ? [{ label: t.value.envios.enviar, icon: 'i-lucide-send', onSelect: () => emit('enviar') }] : []),
  ...(x.status === 'enviada' ? [{ label: t.value.envios.retirar, icon: 'i-lucide-undo-2', onSelect: () => retirar(x.chave) }] : []),
]]
</script>

<template>
  <USlideover v-model:open="aberto" :title="t.envios.titulo" :description="t.envios.descricao" :ui="{ content: 'max-w-2xl', body: 'sm:p-5' }">
    <template #body>
      <div class="flex flex-col gap-4">
        <UTabs v-model="filtro" :items="abas" variant="link" size="sm" :content="false" />

        <p v-if="!lista.length" class="rounded-lg border border-dashed border-default px-4 py-8 text-center text-sm text-muted">{{ t.envios.vazio }}</p>

        <div v-else class="overflow-hidden rounded-lg border border-default">
          <table class="w-full table-fixed text-sm">
            <thead class="bg-elevated/50 text-xs text-muted">
              <tr>
                <th class="w-10 px-2 py-2"><span class="sr-only">{{ t.envios.acoes }}</span></th>
                <th class="px-2 py-2 text-left font-normal">{{ t.ritmo.periodo }}</th>
                <th class="w-24 px-2 py-2 text-right font-normal">{{ t.envios.registrado }}</th>
                <th class="w-20 px-2 py-2 text-right font-normal">{{ t.aprovacoes.faturavel }}</th>
                <th class="w-44 px-2 py-2 text-left font-normal">{{ t.tarefas.colunas.status }}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-default">
              <tr
                v-for="(x, i) in lista"
                :key="x.chave"
                class="animate-[entrada_.2s_ease-out_both] cursor-pointer transition-colors hover:bg-elevated/50"
                :style="{ animationDelay: `${i * 25}ms` }"
                @click="emit('abrir', x.inicio, x.fim)"
              >
                <td class="px-2 py-2.5" @click.stop>
                  <UDropdownMenu :items="acoes(x)" :content="{ align: 'start' }">
                    <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.envios.acoes" />
                  </UDropdownMenu>
                </td>
                <td class="px-2 py-2.5">
                  <span class="flex items-center gap-1.5">
                    <span class="truncate font-medium tabular-nums text-highlighted">{{ ts.rotuloDoEnvio(x) }}</span>
                    <UTooltip v-if="x.atrasado" :text="t.ritmo.foraDoPrazo">
                      <UIcon name="i-lucide-alarm-clock" class="size-3.5 shrink-0 text-error" :aria-label="t.ritmo.foraDoPrazo" />
                    </UTooltip>
                  </span>
                  <span class="block truncate text-xs text-muted" :title="detalhe(x)">{{ detalhe(x) }}</span>
                </td>
                <td class="whitespace-nowrap px-2 py-2.5 text-right tabular-nums text-highlighted">{{ duracao(x.registrado) }}</td>
                <td class="whitespace-nowrap px-2 py-2.5 text-right tabular-nums text-toned">{{ duracao(x.faturavel) }}</td>
                <td class="px-2 py-2.5">
                  <UTooltip :text="x.status === 'alteracoes' && x.motivo ? t.timesheet.motivoDe(aprovador, x.motivo) : t.timesheet.statusSemana[x.status]" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                    <UBadge :label="t.timesheet.statusSemana[x.status]" :icon="iconeDaSemana[x.status]" :color="corDaSemana[x.status]" variant="subtle" size="sm" class="whitespace-nowrap" />
                  </UTooltip>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>
  </USlideover>
</template>
