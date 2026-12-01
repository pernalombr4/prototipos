<script setup lang="ts">
/**
 * PROPOSTA (rodada 10): "Enviar para aprovação". O ClickUp só envia a semana
 * inteira. Aqui o envio segue o ritmo da pessoa (Configurações > Envio):
 * - diário, semanal ou mensal: a lista dos períodos com lançamento por enviar
 *   (só os que já começaram), todos marcados; cada período vira 1 envio.
 *   Período que já tem envio vai como complementar; envio devolvido, como
 *   reenvio;
 * - a cada lançamento: os lançamentos que ficaram sem envio (feitos antes de a
 *   regra valer, por exemplo). Os novos já saem sozinhos;
 * - intervalo livre: De e Até, com o resumo por dia do que vai. Com ritmo, o
 *   prazo do ritmo aparece em cada período.
 * O timer em andamento não impede o envio: o tempo dele fica de fora e entra
 * como não enviado quando o timer parar.
 */
import type { PeriodoPendente } from './estado'
import { EU, iconeDoStatus, ritmoDe, useTimesheet } from './estado'
import { dataDe, diasEntre, duracao, inicioDoDia, mesmoDia, paraInputData, somarDias } from './tempo'

const aberto = defineModel<boolean>('open', { default: false })
const props = withDefaults(defineProps<{ quem?: number }>(), { quem: EU })
const emit = defineEmits<{ enviado: [chaves: string[]] }>()
const ts = useTimesheet()
const { t } = ts
const toast = useToast()

const regra = computed(() => ritmoDe(props.quem))
const livre = computed(() => regra.value.livre)
const pendentes = computed(() => ts.periodosPendentes(props.quem))
/* No intervalo livre, a lista mostra só os envios devolvidos; o resto entra pelo De e Até. */
const naLista = computed(() => (livre.value ? pendentes.value.filter(p => p.devolvido) : pendentes.value))
const marcados = ref<string[]>([])
const hoje = computed(() => inicioDoDia(new Date(ts.agora.value)))
const de = ref('')
const ate = ref('')
watch(aberto, (v) => {
  if (!v) return
  marcados.value = naLista.value.map(p => p.chave)
  const primeiro = ts.naoEnviados(props.quem).find(l => l.inicio <= new Date(ts.agora.value))
  de.value = paraInputData(primeiro ? inicioDoDia(primeiro.inicio) : hoje.value)
  ate.value = paraInputData(hoje.value)
}, { immediate: true })
const marcar = (k: string, v: boolean | 'indeterminate') => (marcados.value = v ? [...marcados.value, k] : marcados.value.filter(x => x !== k))

/* ---------- intervalo livre ---------- */
const faixa = computed(() => {
  const a = dataDe(de.value || paraInputData(hoje.value), '00:00')
  const b = somarDias(dataDe(ate.value || paraInputData(hoje.value), '00:00'), 1)
  return { inicio: a, fim: b > a ? b : somarDias(a, 1) }
})
const doIntervalo = computed(() => ts.naoEnviados(props.quem, faixa.value.inicio, faixa.value.fim))
const diasDoIntervalo = computed(() => diasEntre(faixa.value.inicio, faixa.value.fim)
  .map((d) => {
    const ls = doIntervalo.value.filter(l => mesmoDia(l.inicio, d))
    return { dia: d, n: ls.length, min: ls.reduce((a, l) => a + ts.minutos(l), 0) }
  })
  .filter(x => x.n))
const totalDoIntervalo = computed(() => doIntervalo.value.reduce((a, l) => a + ts.minutos(l), 0))

/* ---------- prazo ---------- */
const formatoPrazo = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))
const formatoDia = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit' }))
const prazoDe = (p: PeriodoPendente) => (p.tipo === 'lancamento' ? null : ts.prazoDe(props.quem, p.fim))
const atrasado = (p: PeriodoPendente) => { const x = prazoDe(p); return !!x && !p.devolvido && x.getTime() < ts.agora.value }

const timerRodando = computed(() => !!ts.timerDe(props.quem))
const quantos = computed(() => marcados.value.length + (livre.value && doIntervalo.value.length ? 1 : 0))
const descricao = computed(() => {
  const r = regra.value
  const base = t.value.ritmo.modalDescricao[r.livre ? 'livre' : r.ritmo ?? 'livre']
  return r.livre && r.ritmo ? `${base} ${t.value.ritmo.comPrazoDe(t.value.ritmo.adjetivo[r.ritmo])}` : base
})

const enviando = ref(false)
async function enviar() {
  if (!quantos.value) return
  enviando.value = true
  await new Promise(r => setTimeout(r, 350))
  const fotos: ReturnType<typeof ts.fotoDoEnvio>[] = []
  const chaves: string[] = []
  // os devolvidos primeiro: eles levam o que entrou no intervalo deles depois
  for (const p of naLista.value.filter(x => marcados.value.includes(x.chave)).sort((a, b) => Number(b.devolvido) - Number(a.devolvido))) {
    fotos.push(ts.fotoDoEnvio(p.chave))
    const k = ts.enviar(props.quem, p.inicio, p.fim, { chave: p.chave, lote: p.devolvido ? undefined : p.lote })
    if (k !== p.chave) fotos.push({ k, e: undefined })
    chaves.push(k)
  }
  if (livre.value) {
    const ls = ts.naoEnviados(props.quem, faixa.value.inicio, faixa.value.fim)
    if (ls.length) {
      const base = `${props.quem}:${paraInputData(faixa.value.inicio)}:${paraInputData(faixa.value.fim)}`
      fotos.push(ts.fotoDoEnvio(base))
      const k = ts.enviar(props.quem, faixa.value.inicio, faixa.value.fim, { lote: ls.map(l => l.id) })
      if (k !== base) fotos.push({ k, e: undefined })
      chaves.push(k)
    }
  }
  enviando.value = false
  aberto.value = false
  toast.add({
    icon: 'i-lucide-send', color: 'success', title: t.value.ritmo.enviados(chaves.length),
    actions: [{ label: t.value.geral.desfazer, color: 'neutral', variant: 'outline', onClick: () => [...fotos].reverse().forEach(f => ts.restaurar(f)) }],
  })
  emit('enviado', chaves)
}
</script>

<template>
  <UModal v-model:open="aberto" :title="t.ritmo.modalTitulo" :description="descricao" :ui="{ content: 'sm:max-w-lg', footer: 'justify-end' }">
    <template #body>
      <div class="flex flex-col gap-4">
        <UAlert v-if="timerRodando" icon="i-lucide-timer" color="info" variant="subtle" :description="t.ritmo.timerFora" :ui="{ description: 'text-xs' }" />

        <!-- períodos por enviar (ou só os devolvidos, no intervalo livre) -->
        <ul v-if="naLista.length" class="flex flex-col divide-y divide-default overflow-hidden rounded-lg border border-default">
          <li v-for="(p, i) in naLista" :key="p.chave" class="flex animate-[entrada_.2s_ease-out_both] items-start gap-3 px-3 py-2.5" :style="{ animationDelay: `${i * 30}ms` }">
            <UCheckbox :model-value="marcados.includes(p.chave)" :aria-label="ts.rotuloDoEnvio(p)" class="mt-0.5" @update:model-value="(v) => marcar(p.chave, v)" />
            <div class="min-w-0 flex-1">
              <p class="flex flex-wrap items-center gap-1.5">
                <span class="text-sm font-medium text-highlighted">{{ ts.rotuloDoEnvio(p) }}</span>
                <UTooltip v-if="p.devolvido" :text="t.ritmo.reenvioAjuda">
                  <UBadge :label="t.ritmo.reenvio" :icon="iconeDoStatus.alteracoes" color="warning" variant="subtle" size="sm" />
                </UTooltip>
                <UTooltip v-else-if="p.complementar" :text="t.ritmo.complementarAjuda">
                  <UBadge :label="t.ritmo.complementar" icon="i-lucide-git-merge" color="info" variant="subtle" size="sm" />
                </UTooltip>
                <UBadge v-if="atrasado(p)" :label="t.ritmo.foraDoPrazo" icon="i-lucide-alarm-clock" color="error" variant="subtle" size="sm" />
              </p>
              <p class="mt-0.5 text-xs text-muted">
                {{ t.ritmo.lancamentosN(p.lote.length) }}<template v-if="prazoDe(p)"> · {{ t.ritmo.prazoAte(formatoPrazo.format(prazoDe(p)!)) }}</template>
              </p>
            </div>
            <span class="shrink-0 text-sm font-semibold tabular-nums text-highlighted">{{ duracao(p.minutos) }}</span>
          </li>
        </ul>

        <!-- intervalo livre -->
        <template v-if="livre">
          <div class="grid grid-cols-2 gap-3">
            <UFormField :label="t.ritmo.de" size="sm">
              <UInput v-model="de" type="date" :max="ate" size="sm" class="w-full" />
            </UFormField>
            <UFormField :label="t.ritmo.ate" size="sm">
              <UInput v-model="ate" type="date" :min="de" size="sm" class="w-full" />
            </UFormField>
          </div>
          <div v-if="diasDoIntervalo.length" class="flex animate-[entrada_.2s_ease-out] flex-col overflow-hidden rounded-lg border border-default">
            <div class="flex flex-col divide-y divide-default">
              <div v-for="d in diasDoIntervalo" :key="d.dia.getTime()" class="flex items-center gap-3 px-3 py-2 text-sm">
                <UIcon name="i-lucide-calendar" class="size-4 shrink-0 text-muted" />
                <span class="flex-1 first-letter:uppercase text-toned">{{ formatoDia.format(d.dia) }}</span>
                <span class="text-xs text-muted">{{ t.ritmo.lancamentosN(d.n) }}</span>
                <span class="w-16 text-right font-medium tabular-nums text-highlighted">{{ duracao(d.min) }}</span>
              </div>
            </div>
            <div class="flex items-center justify-between border-t border-default bg-elevated/50 px-3 py-2 text-sm">
              <span class="text-muted">{{ t.ritmo.lancamentosN(doIntervalo.length) }}</span>
              <span class="font-semibold tabular-nums text-highlighted">{{ duracao(totalDoIntervalo) }}</span>
            </div>
          </div>
          <p v-else class="rounded-lg border border-dashed border-default px-3 py-4 text-center text-xs text-muted">{{ t.ritmo.nadaNoIntervalo }}</p>
        </template>

        <UEmpty v-else-if="!naLista.length" icon="i-lucide-circle-check" :title="t.ritmo.nadaAEnviar" variant="naked" size="sm" class="py-6" />
      </div>
    </template>
    <template #footer>
      <UButton :label="t.geral.cancelar" color="neutral" variant="outline" @click="aberto = false" />
      <UButton
        :label="livre && !marcados.length ? t.ritmo.enviar : t.ritmo.enviarN(quantos)"
        icon="i-lucide-send"
        :loading="enviando"
        :disabled="!quantos"
        @click="enviar"
      />
    </template>
  </UModal>
</template>
