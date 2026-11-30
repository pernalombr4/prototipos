<script setup lang="ts">
/**
 * PROPOSTA (fase 3): Configurações do timesheet, só para o owner.
 * - Jornada de trabalho: horas esperadas por dia da semana, o padrão do
 *   workspace e as exceções por pessoa (meio período). Alimenta a meta do dia
 *   no timer, o rodapé da grade, a coluna Jornada da equipe e as aprovações.
 * - Aprovação: quem aprova a semana de cada pessoa e o prazo de envio.
 */
import type { Jornada } from './mocks'
import { aprovadorDe, pessoas } from './mocks'
import { useTimesheet } from './estado'

const aberto = defineModel<boolean>('open', { default: false })
const ts = useTimesheet()
const { t } = ts

const padrao = ref<Jornada>([...ts.jornada.value] as Jornada)
const excecoes = ref<Record<number, Jornada>>({})
const aprovadores = ref<Record<number, number>>({})
watch(aberto, (v) => {
  if (!v) return
  padrao.value = [...ts.jornada.value] as Jornada
  excecoes.value = JSON.parse(JSON.stringify(ts.jornadas.value))
  aprovadores.value = { ...aprovadorDe }
})

const membros = pessoas.filter(p => p.tipo !== 'viewer')
const semExcecao = computed(() => membros.filter(p => !excecoes.value[p.id]).map(p => ({ value: p.id, label: p.nome })))
const novaExcecao = ref<number | undefined>()
watch(novaExcecao, (v) => { if (v) { excecoes.value = { ...excecoes.value, [v]: [...padrao.value] as Jornada }; novaExcecao.value = undefined } })
const totalDa = (j: Jornada) => j.reduce((a, h) => a + h, 0)
const opcoesDeAprovador = computed(() => [{ value: 0, label: t.value.config.semAprovador }, ...membros.filter(p => p.tipo === 'owner' || p.tipo === 'full').map(p => ({ value: p.id, label: p.nome }))])

const salvando = ref(false)
async function salvar() {
  salvando.value = true
  await new Promise(r => setTimeout(r, 400))
  ts.jornada.value = [...padrao.value] as Jornada
  ts.jornadas.value = { ...excecoes.value }
  salvando.value = false
  aberto.value = false
  useToast().add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.configSalva })
}
</script>

<template>
  <USlideover v-model:open="aberto" :title="t.config.titulo" :ui="{ content: 'max-w-xl' }">
    <template #body>
      <div class="flex flex-col gap-6">
        <section class="flex flex-col gap-3">
          <div>
            <p class="text-sm font-semibold text-highlighted">{{ t.config.jornada }}</p>
            <p class="text-xs text-muted">{{ t.config.jornadaDescricao }}</p>
          </div>
          <div class="rounded-lg border border-default p-3">
            <p class="mb-2 flex items-center text-xs font-medium text-toned">
              {{ t.config.padrao }}
              <span class="ml-auto text-muted">{{ t.config.totalSemana(totalDa(padrao)) }}</span>
            </p>
            <div class="grid grid-cols-7 gap-1.5">
              <UFormField v-for="(_, i) in padrao" :key="i" :label="t.dias[i]" size="xs" :ui="{ label: 'uppercase' }">
                <UInput v-model.number="padrao[i]" type="number" min="0" max="24" size="xs" :aria-label="`${t.config.horasPorDia}, ${t.dias[i]}`" />
              </UFormField>
            </div>
          </div>

          <p class="text-xs font-medium text-toned">{{ t.config.excecoes }}</p>
          <div v-for="(j, id) in excecoes" :key="id" class="animate-[entrada_.2s_ease-out] rounded-lg border border-default p-3">
            <p class="mb-2 flex items-center gap-2 text-xs font-medium text-highlighted">
              {{ pessoas.find(p => p.id === Number(id))?.nome }}
              <span class="ml-auto font-normal text-muted">{{ t.config.totalSemana(totalDa(j)) }}</span>
              <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.visualizacao.remover" @click="excecoes = Object.fromEntries(Object.entries(excecoes).filter(([k]) => k !== String(id)))" />
            </p>
            <div class="grid grid-cols-7 gap-1.5">
              <UInput v-for="(_, i) in j" :key="i" v-model.number="j[i]" type="number" min="0" max="24" size="xs" :aria-label="`${t.config.horasPorDia}, ${t.dias[i]}`" />
            </div>
          </div>
          <USelectMenu v-model="novaExcecao" :items="semExcecao" value-key="value" icon="i-lucide-plus" :placeholder="t.config.adicionarExcecao" size="sm" variant="outline" class="w-64" />
        </section>

        <USeparator />

        <section class="flex flex-col gap-3">
          <div>
            <p class="text-sm font-semibold text-highlighted">{{ t.config.aprovacao }}</p>
            <p class="text-xs text-muted">{{ t.config.aprovacaoDescricao }}</p>
          </div>
          <UFormField :label="t.config.prazo" size="sm">
            <UInput :model-value="t.config.prazoSexta" size="sm" icon="i-lucide-calendar-clock" class="w-56" />
          </UFormField>
          <div class="flex flex-col divide-y divide-default rounded-lg border border-default">
            <div v-for="p in membros.filter(x => x.tipo !== 'owner')" :key="p.id" class="flex items-center gap-3 px-3 py-2">
              <span class="flex-1 truncate text-sm text-highlighted">{{ p.nome }}</span>
              <USelect v-model="aprovadores[p.id]" :items="opcoesDeAprovador" size="xs" class="w-48" :aria-label="`${t.config.aprovador}: ${p.nome}`" />
            </div>
          </div>
        </section>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.geral.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton :label="t.geral.salvar" :loading="salvando" @click="salvar" />
      </div>
    </template>
  </USlideover>
</template>
