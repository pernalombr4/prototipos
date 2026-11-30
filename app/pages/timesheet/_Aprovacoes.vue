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
 */
import type { StatusDaSemana } from './mocks'
import { iniciais, pessoas } from './mocks'
import { aprovadorDe, corDaSemana, EU, iconeDaSemana, iconeDoPonto, useTimesheet } from './estado'
import PedirAlteracoes from './_PedirAlteracoes.vue'
import RevisaoDaSemana from './_RevisaoDaSemana.vue'
import { dataDe, diasDaSemana, duracao, inicioDaSemana, paraInputData, somarDias } from './tempo'

const ts = useTimesheet()
const { t } = ts
const toast = useToast()

/* Quem eu aprovo: o owner vê todos; o aprovador, quem a regra liga a ele. A própria semana nunca. */
const escopo = computed(() => pessoas.filter(p => p.tipo !== 'viewer' && p.id !== EU && (ts.ehOwner.value || aprovadorDe(p.id).aprovador === EU)))
const atual = computed(() => paraInputData(inicioDaSemana(new Date(ts.agora.value))))

const todas = computed(() => {
  const chaves = new Set<string>(escopo.value.map(p => `${p.id}:${atual.value}`))
  for (const k of Object.keys(ts.semanas.value)) if (escopo.value.some(p => `${p.id}` === k.split(':')[0])) chaves.add(k)
  return [...chaves].filter(k => k.split(':')[1]! <= atual.value).map((chave) => {
    const quem = Number(chave.split(':')[0])
    const seg = dataDe(chave.split(':')[1]!, '00:00')
    const fim = somarDias(seg, 7)
    const ls = ts.lancamentos.value.filter(l => l.quem === quem && l.inicio >= seg && l.inicio < fim)
    return {
      chave, quem, seg,
      nome: ts.pessoaPorId(quem)?.nome ?? '',
      status: ts.statusDa(quem, seg) as StatusDaSemana,
      enviadaEm: ts.enviadaEm(quem, seg),
      registrado: ls.reduce((a, l) => a + ts.minutos(l), 0),
      faturavel: ls.filter(l => l.faturavel).reduce((a, l) => a + ts.minutos(l), 0),
      jornada: diasDaSemana(seg).reduce((a, d) => a + ts.jornadaNoDia(quem, d), 0),
      pontos: ts.pontosDaSemana(quem, seg),
    }
  }).sort((a, b) => b.seg.getTime() - a.seg.getTime() || a.nome.localeCompare(b.nome))
})

/* ---------- filtros: status (sub-abas do ClickUp) e semana ---------- */
type Filtro = 'revisar' | 'alteracoes' | 'aprovadas' | 'todas'
const filtro = ref<Filtro>('revisar')
const alvo: Record<Filtro, StatusDaSemana[]> = { revisar: ['enviada'], alteracoes: ['alteracoes'], aprovadas: ['aprovada'], todas: ['aberta', 'enviada', 'alteracoes', 'aprovada'] }
const semana = ref('todas')
const formatoCurto = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: 'short' }))
const intervalo = (seg: Date) => `${formatoCurto.value.format(seg)} - ${formatoCurto.value.format(somarDias(seg, 6))}`
const semanas = computed(() => [
  { value: 'todas', label: t.value.revisao.todasAsSemanas },
  ...[...new Set(todas.value.map(x => paraInputData(x.seg)))].map(d => ({ value: d, label: intervalo(dataDe(d, '00:00')) })),
])
const daSemana = computed(() => todas.value.filter(x => semana.value === 'todas' || paraInputData(x.seg) === semana.value))
const quantas = (f: Filtro) => daSemana.value.filter(x => alvo[f].includes(x.status)).length
const filtros = computed(() => (['revisar', 'alteracoes', 'aprovadas', 'todas'] as Filtro[]).map(f => ({ value: f, label: `${t.value.aprovacoes[f]} (${quantas(f)})` })))
const linhas = computed(() => daSemana.value.filter(x => alvo[filtro.value].includes(x.status)))

/* A fila da revisão: as semanas enviadas, na ordem da lista. */
const fila = computed(() => todas.value.filter(x => x.status === 'enviada').map(x => x.chave))
const aberta = ref<string | null>(null)
watch(() => ts.fase.value, () => (aberta.value = null))

/* ---------- seleção e aprovação em lote ---------- */
const selecionadas = ref<string[]>([])
watch([filtro, semana], () => (selecionadas.value = []))
watch(fila, f => (selecionadas.value = selecionadas.value.filter(k => f.includes(k))))
const selecionaveis = computed(() => linhas.value.filter(x => x.status === 'enviada').map(x => x.chave))
const todasMarcadas = computed({
  get: () => (selecionaveis.value.length && selecionaveis.value.every(k => selecionadas.value.includes(k)) ? true : selecionadas.value.length ? 'indeterminate' as const : false),
  set: (v: boolean | 'indeterminate') => (selecionadas.value = v ? [...selecionaveis.value] : []),
})
const marcar = (k: string, v: boolean | 'indeterminate') => (selecionadas.value = v ? [...selecionadas.value, k] : selecionadas.value.filter(x => x !== k))

function aprovarChaves(chaves: string[]) {
  const fotos = chaves.map((k) => {
    const x = todas.value.find(y => y.chave === k)!
    const f = ts.fotoDaSemana(x.quem, x.seg)
    ts.definirStatus(x.quem, x.seg, 'aprovada')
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
function pedirAlteracoes(motivo: string) {
  const x = pedindoDe.value
  if (!x) return
  ts.definirStatus(x.quem, x.seg, 'alteracoes', motivo, {})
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
  <RevisaoDaSemana
    v-if="aberta"
    :key="aberta"
    :chave="aberta"
    :fila="fila"
    class="animate-[entrada_.25s_ease-out]"
    @fechar="aberta = null"
    @ir="(k) => (aberta = k)"
  />

  <div v-else class="flex flex-col gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <UTabs v-model="filtro" :items="filtros" :content="false" variant="pill" size="xs" class="w-fit" />
      <USelect v-model="semana" :items="semanas" icon="i-lucide-calendar-range" size="sm" class="w-52" :aria-label="t.revisao.semana" />
      <span class="flex-1" />
      <UButton
        v-if="selecionadas.length"
        :label="t.revisao.aprovarSelecionadas(selecionadas.length)"
        icon="i-lucide-check-check"
        color="success"
        size="sm"
        class="animate-[entrada_.2s_ease-out]"
        @click="aprovarChaves([...selecionadas])"
      />
    </div>

    <div class="overflow-x-auto rounded-lg border border-default">
      <table class="w-full min-w-[56rem] text-sm">
        <thead class="bg-elevated/50 text-xs text-muted">
          <tr>
            <th class="w-20 px-3 py-2 text-left font-medium">
              <span class="flex items-center gap-2">
                <UCheckbox v-if="selecionaveis.length" v-model="todasMarcadas" :aria-label="t.revisao.selecionarTodas" />
                <span class="sr-only">{{ t.revisao.acoes }}</span>
              </span>
            </th>
            <th class="px-3 py-2 text-left font-medium">{{ t.timesheet.pessoa }}</th>
            <th class="px-3 py-2 text-left font-medium">{{ t.revisao.enviadaEm }}</th>
            <th class="px-3 py-2 text-right font-medium">{{ t.aprovacoes.registrado }} / {{ t.aprovacoes.jornada }}</th>
            <th class="px-3 py-2 text-right font-medium">{{ t.aprovacoes.faturavel }}</th>
            <th class="px-3 py-2 text-left font-medium">{{ t.revisao.pontos }}</th>
            <th v-if="filtro === 'todas'" class="px-3 py-2 text-left font-medium">{{ t.timesheet.semana }}</th>
            <th class="px-3 py-2" />
          </tr>
        </thead>
        <tbody>
          <tr v-if="!linhas.length">
            <td :colspan="filtro === 'todas' ? 8 : 7" class="px-3 py-10">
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
            class="group animate-[entrada_.2s_ease-out_both] cursor-pointer border-t border-default transition-colors hover:bg-elevated/40"
            :class="selecionadas.includes(x.chave) ? 'bg-primary/5' : ''"
            :style="{ animationDelay: `${i * 30}ms` }"
            tabindex="0"
            @click="aberta = x.chave"
            @keydown.enter="aberta = x.chave"
          >
            <!-- Ações primeiro (seleção e menu vertical) -->
            <td class="px-3 py-2" @click.stop>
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
            <td class="px-3 py-2">
              <span class="flex items-center gap-2.5">
                <UAvatar :text="iniciais(x.nome)" size="xs" />
                <span class="min-w-0">
                  <span class="block max-w-64 truncate font-medium text-highlighted">{{ x.nome }}</span>
                  <span class="block text-xs tabular-nums text-muted">{{ intervalo(x.seg) }}</span>
                </span>
              </span>
            </td>
            <td class="whitespace-nowrap px-3 py-2 tabular-nums" :class="x.enviadaEm ? 'text-toned' : 'text-dimmed'">{{ x.enviadaEm ? formatoQuando.format(x.enviadaEm) : '-' }}</td>
            <td class="px-3 py-2 text-right">
              <span class="tabular-nums" :class="x.registrado > x.jornada ? 'font-medium text-warning' : 'text-highlighted'">{{ duracao(x.registrado) }}</span>
              <span class="tabular-nums text-muted"> / {{ duracao(x.jornada) }}</span>
              <UProgress
                :model-value="Math.min(x.registrado, x.jornada)"
                :max="x.jornada || 1"
                :color="x.registrado > x.jornada ? 'warning' : x.registrado >= x.jornada ? 'success' : 'primary'"
                size="2xs"
                class="ml-auto mt-1 w-24"
              />
            </td>
            <td class="px-3 py-2 text-right tabular-nums text-muted">{{ duracao(x.faturavel) }}</td>
            <td class="px-3 py-2">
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
            <td v-if="filtro === 'todas'" class="px-3 py-2">
              <UBadge :label="t.timesheet.statusSemana[x.status]" :icon="iconeDaSemana[x.status]" :color="corDaSemana[x.status]" variant="subtle" size="sm" />
            </td>
            <td class="px-3 py-2 text-right">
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

    <PedirAlteracoes v-model:open="pedindo" :nome="pedindoDe?.nome ?? ''" :apontadas="{}" @confirmar="pedirAlteracoes" />
  </div>
</template>
