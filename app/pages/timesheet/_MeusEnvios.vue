<script setup lang="ts">
/**
 * PROPOSTA (rodada 6): "Meus envios", as suas semanas com o status da
 * aprovação. Cópia da lista dos próprios envios do ClickUp (aba Approvals e
 * barra lateral de aprovações; central de ajuda, 30/11/2026): filtro por
 * status, o registrado contra a jornada e o status de cada semana.
 * O acréscimo do ENSPACE: a semana devolvida mostra o motivo do aprovador, e
 * "Abrir semana" leva direto à grade daquela semana.
 * Entram a semana atual e toda semana com lançamento ou com envio.
 */
import type { StatusDaSemana } from './mocks'
import { aprovadorDe, EU, useTimesheet } from './estado'
import { dataDe, diasDaSemana, duracao, inicioDaSemana, paraInputData, somarDias } from './tempo'

const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ abrir: [segunda: Date] }>()
const ts = useTimesheet()
const { t } = ts

const atual = computed(() => inicioDaSemana(new Date(ts.agora.value)))
const semanas = computed(() => {
  const hoje = paraInputData(atual.value)
  const datas = new Set<string>([hoje])
  for (const k of Object.keys(ts.semanas.value)) {
    const [q, d] = k.split(':')
    if (Number(q) === EU && d) datas.add(d)
  }
  for (const l of ts.lancamentos.value) if (l.quem === EU) datas.add(paraInputData(inicioDaSemana(l.inicio)))
  return [...datas].filter(d => d <= hoje).sort().reverse().map((d) => {
    const seg = dataDe(d, '00:00')
    const fim = somarDias(seg, 7)
    const ls = ts.lancamentos.value.filter(l => l.quem === EU && l.inicio >= seg && l.inicio < fim)
    return {
      seg,
      atual: d === hoje,
      status: ts.statusDa(EU, seg),
      motivo: ts.motivoDa(EU, seg),
      registrado: ls.reduce((a, l) => a + ts.minutos(l), 0),
      jornada: diasDaSemana(seg).reduce((a, x) => a + ts.jornadaNoDia(EU, x), 0),
    }
  })
})

const ordem: StatusDaSemana[] = ['alteracoes', 'enviada', 'aprovada', 'aberta']
const filtro = ref<'todas' | StatusDaSemana>('todas')
const quantas = (s: StatusDaSemana) => semanas.value.filter(x => x.status === s).length
const filtros = computed(() => [
  { value: 'todas', label: `${t.value.envios.todas} (${semanas.value.length})` },
  ...ordem.filter(s => quantas(s)).map(s => ({ value: s, label: `${t.value.timesheet.statusSemana[s]} (${quantas(s)})` })),
])
const lista = computed(() => semanas.value.filter(x => filtro.value === 'todas' || x.status === filtro.value))
watch(aberto, (v) => { if (v) filtro.value = 'todas' })

const icone = { aberta: 'i-lucide-circle-dashed', enviada: 'i-lucide-clock', alteracoes: 'i-lucide-message-square-warning', aprovada: 'i-lucide-circle-check' } as const
const cor = { aberta: 'neutral', enviada: 'info', alteracoes: 'warning', aprovada: 'success' } as const
const formato = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: 'short' }))
const intervalo = (seg: Date) => `${formato.value.format(seg)} - ${formato.value.format(somarDias(seg, 6))}`
const aprovador = computed(() => ts.pessoaPorId(aprovadorDe(EU).aprovador)?.nome ?? '')
</script>

<template>
  <USlideover v-model:open="aberto" :title="t.envios.titulo" :description="t.envios.descricao" :ui="{ content: 'max-w-lg' }">
    <template #body>
      <div class="flex flex-col gap-4">
        <UTabs v-model="filtro" :items="filtros" :content="false" variant="pill" size="xs" :ui="{ list: 'flex-wrap h-auto' }" class="w-full" />

        <div class="flex flex-col divide-y divide-default overflow-hidden rounded-lg border border-default">
          <p v-if="!lista.length" class="px-4 py-6 text-center text-sm text-muted">{{ t.envios.vazio }}</p>
          <div
            v-for="(x, i) in lista"
            :key="x.seg.getTime()"
            class="flex animate-[entrada_.2s_ease-out_both] flex-col gap-2 px-4 py-3"
            :style="{ animationDelay: `${i * 30}ms` }"
          >
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-sm font-semibold tabular-nums text-highlighted">{{ intervalo(x.seg) }}</span>
              <UBadge v-if="x.atual" :label="t.envios.semanaAtual" color="neutral" variant="outline" size="sm" />
              <span class="flex-1" />
              <UBadge :label="t.timesheet.statusSemana[x.status]" :icon="icone[x.status]" :color="cor[x.status]" variant="subtle" size="md" />
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs text-muted">
                {{ t.envios.registrado }}
                <span class="font-medium tabular-nums" :class="x.registrado > x.jornada ? 'text-warning' : 'text-toned'">{{ duracao(x.registrado) }}</span>
                <span class="tabular-nums"> / {{ duracao(x.jornada) }}</span>
              </span>
              <span class="flex-1" />
              <UButton :label="t.envios.abrir" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" size="xs" @click="emit('abrir', x.seg)" />
            </div>
            <p v-if="x.status === 'alteracoes' && x.motivo" class="flex items-start gap-1.5 rounded-md bg-warning/10 px-2.5 py-2 text-xs text-toned">
              <UIcon name="i-lucide-message-square-warning" class="mt-px size-3.5 shrink-0 text-warning" />
              {{ t.timesheet.motivoDe(aprovador, x.motivo) }}
            </p>
          </div>
        </div>
      </div>
    </template>
  </USlideover>
</template>
