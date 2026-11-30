<script setup lang="ts">
/**
 * PROPOSTA (fase 3): Configurações do timesheet, só para o owner, em 2 abas.
 * - Jornada: o padrão do workspace por dia da semana e as exceções por pessoa
 *   (só quem foge do padrão aparece na lista).
 * - Aprovação: escala para workspace com milhares de membros. Ninguém é
 *   listado pessoa por pessoa; o aprovador sai de 3 camadas:
 *     1. exceção por pessoa;
 *     2. regra do grupo (os grupos de Gestão de Membros);
 *     3. aprovador padrão.
 *   "Conferir quem aprova" diz, para qualquer pessoa, quem aprova e por qual
 *   regra. O aprovador padrão sem exceção própria gera aviso: ninguém aprova a
 *   própria semana.
 */
import type { Jornada, RegrasDeAprovacao } from './mocks'
import { grupos, pessoas } from './mocks'
import { aprovadorDe, useTimesheet } from './estado'

const aberto = defineModel<boolean>('open', { default: false })
const ts = useTimesheet()
const { t } = ts

const aba = ref<'jornada' | 'aprovacao'>('jornada')
const abas = computed(() => [
  { label: t.value.config.jornada, value: 'jornada', icon: 'i-lucide-calendar-clock' },
  { label: t.value.config.aprovacao, value: 'aprovacao', icon: 'i-lucide-badge-check' },
])

const padrao = ref<Jornada>([...ts.jornada.value] as Jornada)
const excecoes = ref<Record<number, Jornada>>({})
const regras = ref<RegrasDeAprovacao>({ padrao: 0, porGrupo: [], porPessoa: {} })
watch(aberto, (v) => {
  if (!v) return
  padrao.value = [...ts.jornada.value] as Jornada
  excecoes.value = JSON.parse(JSON.stringify(ts.jornadas.value))
  regras.value = JSON.parse(JSON.stringify(ts.aprovacao.value))
  conferido.value = undefined
})

const membros = pessoas.filter(p => p.tipo !== 'viewer')
const nomeDe = (id: number) => pessoas.find(p => p.id === id)?.nome ?? ''
const totalDa = (j: Jornada) => j.reduce((a, h) => a + h, 0)

/* ---------- jornada ---------- */
const semExcecao = computed(() => membros.filter(p => !excecoes.value[p.id]).map(p => ({ value: p.id, label: p.nome })))
const novaExcecao = ref<number | undefined>()
watch(novaExcecao, (v) => { if (v) { excecoes.value = { ...excecoes.value, [v]: [...padrao.value] as Jornada }; novaExcecao.value = undefined } })
function removerExcecao(id: number) {
  excecoes.value = Object.fromEntries(Object.entries(excecoes.value).filter(([k]) => Number(k) !== id))
}

/* ---------- aprovação ---------- */
/** Só owner e membro completo aprovam. */
const aprovadores = computed(() => membros.filter(p => p.tipo === 'owner' || p.tipo === 'full').map(p => ({ value: p.id, label: p.nome })))
const opcoesDeAprovador = computed(() => [{ value: 0, label: t.value.config.semAprovador }, ...aprovadores.value])

const gruposLivres = computed(() => grupos
  .filter(g => !regras.value.porGrupo.some(r => r.grupo === g.id))
  .map(g => ({ value: g.id, label: g.nome, suffix: t.value.config.membros(g.total) })))
const novoGrupo = ref<string | undefined>()
watch(novoGrupo, (v) => {
  if (!v) return
  regras.value.porGrupo = [...regras.value.porGrupo, { grupo: v, aprovador: regras.value.padrao }]
  novoGrupo.value = undefined
})

const pessoasLivres = computed(() => membros
  .filter(p => regras.value.porPessoa[p.id] === undefined)
  .map(p => ({ value: p.id, label: p.nome })))
const novaPessoa = ref<number | undefined>()
watch(novaPessoa, (v) => {
  if (!v) return
  regras.value.porPessoa = { ...regras.value.porPessoa, [v]: aprovadorDe(v, regras.value).aprovador }
  novaPessoa.value = undefined
})
function removerPessoa(id: number) {
  regras.value.porPessoa = Object.fromEntries(Object.entries(regras.value.porPessoa).filter(([k]) => Number(k) !== id))
}

/** O aprovador padrão também é membro: sem exceção, ele cairia no padrão e aprovaria a si mesmo. */
const padraoSemExcecao = computed(() => {
  const p = regras.value.padrao
  if (!p || regras.value.porPessoa[p] !== undefined) return null
  const r = aprovadorDe(p, regras.value)
  return r.origem === 'padrao' ? nomeDe(p) : null
})

const conferido = ref<number | undefined>()
const resultado = computed(() => {
  if (!conferido.value) return null
  const r = aprovadorDe(conferido.value, regras.value)
  const a = nomeDe(r.aprovador)
  if (r.origem === 'pessoa') return { texto: t.value.config.resultado.pessoa(a), icone: 'i-lucide-user-round' }
  if (r.origem === 'grupo') return { texto: t.value.config.resultado.grupo(a, grupos.find(g => g.id === r.grupo)?.nome ?? ''), icone: 'i-lucide-users-round' }
  if (r.origem === 'padrao') return { texto: t.value.config.resultado.padrao(a), icone: 'i-lucide-building-2' }
  return { texto: t.value.config.resultado.nenhum, icone: 'i-lucide-circle-slash' }
})

const salvando = ref(false)
async function salvar() {
  salvando.value = true
  await new Promise(r => setTimeout(r, 400))
  ts.jornada.value = [...padrao.value] as Jornada
  ts.jornadas.value = { ...excecoes.value }
  ts.aprovacao.value = JSON.parse(JSON.stringify(regras.value))
  salvando.value = false
  aberto.value = false
  useToast().add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.configSalva })
}
</script>

<template>
  <USlideover v-model:open="aberto" :title="t.config.titulo" :ui="{ content: 'max-w-xl', body: 'pt-0 sm:pt-0' }">
    <template #body>
      <UTabs v-model="aba" :items="abas" variant="link" size="sm" :content="false" class="sticky top-0 z-10 -mx-4 mb-5 bg-default px-4 sm:-mx-6 sm:px-6" />

      <!-- JORNADA -->
      <div v-if="aba === 'jornada'" class="flex animate-[entrada_.2s_ease-out] flex-col gap-6">
        <p class="text-xs text-muted">{{ t.config.jornadaDescricao }}</p>

        <section class="flex flex-col gap-2">
          <p class="flex items-center text-sm font-semibold text-highlighted">
            {{ t.config.padrao }}
            <span class="ml-auto text-xs font-normal text-muted">{{ t.config.totalSemana(totalDa(padrao)) }}</span>
          </p>
          <div class="grid grid-cols-7 gap-1.5 rounded-lg border border-default p-3">
            <UFormField v-for="(_, i) in padrao" :key="i" :label="t.dias[i]" size="xs" :ui="{ label: 'uppercase' }">
              <UInput v-model.number="padrao[i]" type="number" min="0" max="24" size="xs" :aria-label="`${t.config.horasPorDia}, ${t.dias[i]}`" />
            </UFormField>
          </div>
        </section>

        <section class="flex flex-col gap-2">
          <div>
            <p class="text-sm font-semibold text-highlighted">{{ t.config.excecoes }}</p>
            <p class="text-xs text-muted">{{ t.config.excecoesJornadaAjuda }}</p>
          </div>
          <div v-if="Object.keys(excecoes).length" class="flex flex-col divide-y divide-default rounded-lg border border-default">
            <div v-for="(j, id) in excecoes" :key="id" class="flex animate-[entrada_.2s_ease-out] flex-col gap-2 p-3">
              <p class="flex items-center gap-2 text-sm text-highlighted">
                <UIcon name="i-lucide-user-round" class="size-4 text-muted" />
                {{ nomeDe(Number(id)) }}
                <span class="ml-auto text-xs text-muted">{{ t.config.totalSemana(totalDa(j)) }}</span>
                <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="`${t.config.remover}: ${nomeDe(Number(id))}`" @click="removerExcecao(Number(id))" />
              </p>
              <div class="grid grid-cols-7 gap-1.5">
                <UInput v-for="(_, i) in j" :key="i" v-model.number="j[i]" type="number" min="0" max="24" size="xs" :aria-label="`${t.config.horasPorDia}, ${t.dias[i]}, ${nomeDe(Number(id))}`" />
              </div>
            </div>
          </div>
          <USelectMenu v-model="novaExcecao" :items="semExcecao" value-key="value" icon="i-lucide-plus" :placeholder="t.config.adicionarPessoa" :search-input="{ placeholder: t.config.buscar }" size="sm" variant="outline" class="w-64" />
        </section>
      </div>

      <!-- APROVAÇÃO -->
      <div v-else class="flex animate-[entrada_.2s_ease-out] flex-col gap-6">
        <p class="text-xs text-muted">{{ t.config.aprovacaoDescricao }}</p>

        <UFormField :label="t.config.prazo" size="sm">
          <UInput :model-value="t.config.prazoSexta" size="sm" icon="i-lucide-calendar-clock" class="w-56" />
        </UFormField>

        <!-- 3. padrão -->
        <UFormField :label="t.config.aprovadorPadrao" :description="t.config.aprovadorPadraoAjuda" size="sm">
          <USelectMenu v-model="regras.padrao" :items="opcoesDeAprovador" value-key="value" icon="i-lucide-building-2" :search-input="{ placeholder: t.config.buscar }" size="sm" class="w-64" />
        </UFormField>
        <UAlert v-if="padraoSemExcecao" icon="i-lucide-triangle-alert" color="warning" variant="subtle" :description="t.config.proprio(padraoSemExcecao)" :ui="{ description: 'text-xs' }" class="-mt-3" />

        <!-- 2. grupo -->
        <section class="flex flex-col gap-2">
          <div>
            <p class="text-sm font-semibold text-highlighted">{{ t.config.porGrupo }}</p>
            <p class="text-xs text-muted">{{ t.config.porGrupoAjuda }}</p>
          </div>
          <div v-if="regras.porGrupo.length" class="flex flex-col divide-y divide-default rounded-lg border border-default">
            <div v-for="(r, i) in regras.porGrupo" :key="r.grupo" class="flex animate-[entrada_.2s_ease-out] items-center gap-3 px-3 py-2">
              <UIcon name="i-lucide-users-round" class="size-4 shrink-0 text-muted" />
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm text-highlighted">{{ grupos.find(g => g.id === r.grupo)?.nome }}</span>
                <span class="block text-xs text-muted">{{ t.config.membros(grupos.find(g => g.id === r.grupo)?.total ?? 0) }}</span>
              </span>
              <USelectMenu v-model="r.aprovador" :items="opcoesDeAprovador" value-key="value" :search-input="{ placeholder: t.config.buscar }" size="xs" class="w-44" :aria-label="`${t.config.aprovador}: ${grupos.find(g => g.id === r.grupo)?.nome}`" />
              <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.config.remover" @click="regras.porGrupo = regras.porGrupo.filter((_, k) => k !== i)" />
            </div>
          </div>
          <USelectMenu v-model="novoGrupo" :items="gruposLivres" value-key="value" icon="i-lucide-plus" :placeholder="t.config.adicionarGrupo" size="sm" variant="outline" class="w-64" />
        </section>

        <!-- 1. pessoa -->
        <section class="flex flex-col gap-2">
          <div>
            <p class="text-sm font-semibold text-highlighted">{{ t.config.excecoes }}</p>
            <p class="text-xs text-muted">{{ t.config.excecoesAprovacaoAjuda }}</p>
          </div>
          <div v-if="Object.keys(regras.porPessoa).length" class="flex flex-col divide-y divide-default rounded-lg border border-default">
            <div v-for="(a, id) in regras.porPessoa" :key="id" class="flex animate-[entrada_.2s_ease-out] items-center gap-3 px-3 py-2">
              <UIcon name="i-lucide-user-round" class="size-4 shrink-0 text-muted" />
              <span class="min-w-0 flex-1 truncate text-sm text-highlighted">{{ nomeDe(Number(id)) }}</span>
              <USelectMenu v-model="regras.porPessoa[Number(id)]" :items="opcoesDeAprovador.filter(o => o.value !== Number(id))" value-key="value" :search-input="{ placeholder: t.config.buscar }" size="xs" class="w-44" :aria-label="`${t.config.aprovador}: ${nomeDe(Number(id))}`" />
              <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="`${t.config.remover}: ${nomeDe(Number(id))}`" @click="removerPessoa(Number(id))" />
            </div>
          </div>
          <p v-else class="text-xs text-dimmed">{{ t.config.nenhumaExcecao }}</p>
          <USelectMenu v-model="novaPessoa" :items="pessoasLivres" value-key="value" icon="i-lucide-plus" :placeholder="t.config.adicionarPessoa" :search-input="{ placeholder: t.config.buscar }" size="sm" variant="outline" class="w-64" />
        </section>

        <!-- Conferir -->
        <section class="flex flex-col gap-2 rounded-lg bg-elevated/50 p-3">
          <p class="flex items-center gap-1.5 text-xs text-muted"><UIcon name="i-lucide-info" class="size-3.5" />{{ t.config.ordem }}</p>
          <div class="flex flex-wrap items-center gap-3">
            <USelectMenu v-model="conferido" :items="membros.map(p => ({ value: p.id, label: p.nome }))" value-key="value" icon="i-lucide-search" :placeholder="t.config.conferir" :search-input="{ placeholder: t.config.buscar }" size="sm" class="w-60" />
            <p v-if="resultado" class="flex animate-[entrada_.2s_ease-out] items-center gap-1.5 text-sm text-highlighted" aria-live="polite">
              <UIcon :name="resultado.icone" class="size-4 text-primary" />{{ resultado.texto }}
            </p>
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
