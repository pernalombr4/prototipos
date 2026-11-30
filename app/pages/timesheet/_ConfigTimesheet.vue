<script setup lang="ts">
/**
 * PROPOSTA (fase 3): Configurações do timesheet, só para o owner, em 2 abas.
 * - Jornada (rodada 5, no modelo do "Cronograma de trabalho" do ClickUp): o
 *   padrão do workspace em dias de trabalho, horas por dia e resumo; as exceções
 *   por pessoa numa lista com o resumo de cada uma, editada na própria linha.
 * - Aprovação: escala para workspace com milhares de membros. Ninguém é
 *   listado pessoa por pessoa; o aprovador sai de 3 camadas:
 *     1. exceção por pessoa;
 *     2. regra do grupo (os grupos de Gestão de Membros);
 *     3. aprovador padrão.
 *   "Conferir quem aprova" diz, para qualquer pessoa, quem aprova e por qual
 *   regra. O aprovador padrão sem exceção própria gera aviso: ninguém aprova a
 *   própria semana.
 * Rodada 5: as 2 abas seguem o mesmo padrão de tela. Campos de topo lado a lado
 * e com a mesma largura; cada lista é uma caixa com as linhas, e a última linha
 * da caixa é o "Adicionar"; os selects das linhas têm a mesma largura.
 */
import type { Jornada, RegrasDeAprovacao } from './mocks'
import { grupos, iniciais, pessoas } from './mocks'
import { aprovadorDe, useTimesheet } from './estado'
import EditorDeJornada from './_EditorDeJornada.vue'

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
const versao = ref(0)
watch(aberto, (v) => {
  if (!v) return
  padrao.value = [...ts.jornada.value] as Jornada
  excecoes.value = JSON.parse(JSON.stringify(ts.jornadas.value))
  regras.value = JSON.parse(JSON.stringify(ts.aprovacao.value))
  conferido.value = undefined
  editando.value = null
  versao.value++
})

const membros = pessoas.filter(p => p.tipo !== 'viewer')
const nomeDe = (id: number) => pessoas.find(p => p.id === id)?.nome ?? ''

/* ---------- jornada ---------- */
const idsComExcecao = computed(() => Object.keys(excecoes.value).map(Number))
const semExcecao = computed(() => membros.filter(p => !excecoes.value[p.id]).map(p => ({ value: p.id, label: p.nome })))
const editando = ref<number | null>(null)
const novaExcecao = ref<number | undefined>()
watch(novaExcecao, (v) => {
  if (!v) return
  excecoes.value = { ...excecoes.value, [v]: [...padrao.value] as Jornada }
  editando.value = v
  novaExcecao.value = undefined
})
function removerExcecao(id: number) {
  excecoes.value = Object.fromEntries(Object.entries(excecoes.value).filter(([k]) => Number(k) !== id))
  if (editando.value === id) editando.value = null
}
/** "seg a sex", ou "seg, qua, sex" quando os dias não são seguidos. */
function resumoDosDias(j: Jornada) {
  const on = j.map((h, i) => (h > 0 ? i : -1)).filter(i => i >= 0)
  if (!on.length) return t.value.config.semDias
  const seguidos = on.every((d, k) => k === 0 || d === on[k - 1]! + 1)
  if (seguidos && on.length >= 3) return `${t.value.dias[on[0]!]} ${t.value.config.a} ${t.value.dias[on[on.length - 1]!]}`
  return on.map(i => t.value.dias[i]).join(', ')
}
function resumoDaJornada(j: Jornada) {
  const v = j.filter(h => h > 0)
  if (!v.length) return t.value.config.semDias
  return `${resumoDosDias(j)} · ${t.value.config.resumoJornada(new Set(v).size > 1 ? null : v[0]!, v.reduce((a, h) => a + h, 0))}`
}

/* ---------- aprovação ---------- */
const prazoDia = ref(4)
const prazoHora = ref('18:00')
const diasDoPrazo = computed(() => t.value.config.diasLongos.map((label, value) => ({ value, label })))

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
const grupoPorId = (id: string) => grupos.find(g => g.id === id)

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
  if (r.origem === 'grupo') return { texto: t.value.config.resultado.grupo(a, grupoPorId(r.grupo ?? '')?.nome ?? ''), icone: 'i-lucide-users-round' }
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

/* O mesmo desenho para toda lista das 2 abas */
const caixa = 'flex flex-col divide-y divide-default overflow-hidden rounded-lg border border-default'
const linha = 'flex animate-[entrada_.2s_ease-out] items-center gap-3 px-3 py-2.5'
const selectDaLinha = 'w-44 shrink-0 sm:w-56'
</script>

<template>
  <USlideover v-model:open="aberto" :title="t.config.titulo" :ui="{ content: 'max-w-2xl', body: 'pt-0 sm:pt-0' }">
    <template #body>
      <UTabs v-model="aba" :items="abas" variant="link" size="sm" :content="false" class="sticky top-0 z-10 -mx-4 mb-5 bg-default px-4 sm:-mx-6 sm:px-6" />

      <!-- JORNADA -->
      <div v-if="aba === 'jornada'" :key="`j-${versao}`" class="flex animate-[entrada_.2s_ease-out] flex-col gap-7">
        <p class="text-xs text-muted">{{ t.config.jornadaDescricao }}</p>

        <section class="flex flex-col gap-3">
          <h3 class="text-sm font-semibold text-highlighted">{{ t.config.padrao }}</h3>
          <div class="rounded-lg border border-default p-4">
            <EditorDeJornada v-model="padrao" />
          </div>
        </section>

        <section class="flex flex-col gap-3">
          <div>
            <h3 class="text-sm font-semibold text-highlighted">{{ t.config.excecoes }}</h3>
            <p class="text-xs text-muted">{{ t.config.excecoesJornadaAjuda }}</p>
          </div>
          <div :class="caixa">
            <div v-for="id in idsComExcecao" :key="id" class="animate-[entrada_.2s_ease-out]">
              <div :class="linha">
                <UAvatar :text="iniciais(nomeDe(id))" size="xs" />
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-sm text-highlighted">{{ nomeDe(id) }}</span>
                  <span class="block truncate text-xs text-muted">{{ resumoDaJornada(excecoes[id]!) }}</span>
                </span>
                <UButton
                  :icon="editando === id ? 'i-lucide-chevron-up' : 'i-lucide-pencil'"
                  :label="t.geral.editar"
                  color="neutral"
                  variant="outline"
                  size="sm"
                  :aria-expanded="editando === id"
                  :aria-label="t.config.editarJornada(nomeDe(id))"
                  @click="editando = editando === id ? null : id"
                />
                <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="`${t.config.remover}: ${nomeDe(id)}`" @click="removerExcecao(id)" />
              </div>
              <div v-if="editando === id" class="animate-[entrada_.2s_ease-out] border-t border-default bg-elevated/30 px-4 py-4">
                <EditorDeJornada v-model="excecoes[id]!" :pessoa="nomeDe(id)" />
              </div>
            </div>
            <p v-if="!idsComExcecao.length" class="px-3 py-3 text-xs text-muted">{{ t.config.excecoesVazio }}</p>
            <div class="px-1.5 py-1">
              <USelectMenu v-model="novaExcecao" :items="semExcecao" value-key="value" icon="i-lucide-plus" :placeholder="t.config.adicionarPessoa" :search-input="{ placeholder: t.config.buscar }" size="sm" variant="ghost" class="w-full" />
            </div>
          </div>
        </section>
      </div>

      <!-- APROVAÇÃO -->
      <div v-else :key="`a-${versao}`" class="flex animate-[entrada_.2s_ease-out] flex-col gap-7">
        <p class="text-xs text-muted">{{ t.config.aprovacaoDescricao }}</p>

        <!-- prazo e 3. padrão: lado a lado, mesma largura -->
        <section class="flex flex-col gap-3">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <UFormField :label="t.config.prazo" size="sm">
              <UFieldGroup size="sm" class="w-full">
                <USelect v-model="prazoDia" :items="diasDoPrazo" icon="i-lucide-calendar-clock" class="min-w-0 flex-1" :aria-label="t.config.prazoDia" />
                <UInput v-model="prazoHora" type="time" class="w-28 shrink-0" :aria-label="t.config.prazoHora" />
              </UFieldGroup>
            </UFormField>
            <UFormField :label="t.config.aprovadorPadrao" size="sm">
              <USelectMenu v-model="regras.padrao" :items="opcoesDeAprovador" value-key="value" icon="i-lucide-building-2" :search-input="{ placeholder: t.config.buscar }" size="sm" class="w-full" />
            </UFormField>
          </div>
          <p class="text-xs text-muted">{{ t.config.aprovadorPadraoAjuda }}</p>
          <UAlert v-if="padraoSemExcecao" icon="i-lucide-triangle-alert" color="warning" variant="subtle" :description="t.config.proprio(padraoSemExcecao)" :ui="{ description: 'text-xs' }" />
        </section>

        <!-- 2. grupo -->
        <section class="flex flex-col gap-3">
          <div>
            <h3 class="text-sm font-semibold text-highlighted">{{ t.config.porGrupo }}</h3>
            <p class="text-xs text-muted">{{ t.config.porGrupoAjuda }}</p>
          </div>
          <div :class="caixa">
            <div v-for="(r, i) in regras.porGrupo" :key="r.grupo" :class="linha">
              <UAvatar icon="i-lucide-users-round" size="xs" />
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm text-highlighted">{{ grupoPorId(r.grupo)?.nome }}</span>
                <span class="block text-xs text-muted">{{ t.config.membros(grupoPorId(r.grupo)?.total ?? 0) }}</span>
              </span>
              <USelectMenu v-model="r.aprovador" :items="opcoesDeAprovador" value-key="value" :search-input="{ placeholder: t.config.buscar }" size="sm" :class="selectDaLinha" :aria-label="`${t.config.aprovador}: ${grupoPorId(r.grupo)?.nome}`" />
              <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="`${t.config.remover}: ${grupoPorId(r.grupo)?.nome}`" @click="regras.porGrupo = regras.porGrupo.filter((_, k) => k !== i)" />
            </div>
            <p v-if="!regras.porGrupo.length" class="px-3 py-3 text-xs text-muted">{{ t.config.gruposVazio }}</p>
            <div class="px-1.5 py-1">
              <USelectMenu v-model="novoGrupo" :items="gruposLivres" value-key="value" icon="i-lucide-plus" :placeholder="t.config.adicionarGrupo" size="sm" variant="ghost" class="w-full" />
            </div>
          </div>
        </section>

        <!-- 1. pessoa -->
        <section class="flex flex-col gap-3">
          <div>
            <h3 class="text-sm font-semibold text-highlighted">{{ t.config.excecoes }}</h3>
            <p class="text-xs text-muted">{{ t.config.excecoesAprovacaoAjuda }}</p>
          </div>
          <div :class="caixa">
            <div v-for="(_, id) in regras.porPessoa" :key="id" :class="linha">
              <UAvatar :text="iniciais(nomeDe(Number(id)))" size="xs" />
              <span class="min-w-0 flex-1 truncate text-sm text-highlighted">{{ nomeDe(Number(id)) }}</span>
              <USelectMenu v-model="regras.porPessoa[Number(id)]" :items="opcoesDeAprovador.filter(o => o.value !== Number(id))" value-key="value" :search-input="{ placeholder: t.config.buscar }" size="sm" :class="selectDaLinha" :aria-label="`${t.config.aprovador}: ${nomeDe(Number(id))}`" />
              <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="`${t.config.remover}: ${nomeDe(Number(id))}`" @click="removerPessoa(Number(id))" />
            </div>
            <p v-if="!Object.keys(regras.porPessoa).length" class="px-3 py-3 text-xs text-muted">{{ t.config.nenhumaExcecao }}</p>
            <div class="px-1.5 py-1">
              <USelectMenu v-model="novaPessoa" :items="pessoasLivres" value-key="value" icon="i-lucide-plus" :placeholder="t.config.adicionarPessoa" :search-input="{ placeholder: t.config.buscar }" size="sm" variant="ghost" class="w-full" />
            </div>
          </div>
        </section>

        <!-- Conferir -->
        <section class="flex flex-col gap-3 rounded-lg bg-elevated/50 p-4">
          <p class="flex items-center gap-1.5 text-xs text-muted"><UIcon name="i-lucide-info" class="size-3.5 shrink-0" />{{ t.config.ordem }}</p>
          <div class="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
            <USelectMenu v-model="conferido" :items="membros.map(p => ({ value: p.id, label: p.nome }))" value-key="value" icon="i-lucide-search" :placeholder="t.config.conferir" :search-input="{ placeholder: t.config.buscar }" size="sm" class="w-full" />
            <p v-if="resultado" class="flex animate-[entrada_.2s_ease-out] items-center gap-1.5 text-sm text-highlighted" aria-live="polite">
              <UIcon :name="resultado.icone" class="size-4 shrink-0 text-primary" />{{ resultado.texto }}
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
