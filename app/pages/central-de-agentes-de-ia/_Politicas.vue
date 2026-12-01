<script setup lang="ts">
/**
 * PROPOSTA: os limites do workspace para todos os agentes. O agente pode
 * restringir mais, nunca liberar além (PESQUISA: Notion "Models Custom Agents
 * can use", Copilot Studio, Claude, ServiceNow).
 *
 * Rodada 5: cada assunto é uma faixa com o título à esquerda e os controles à
 * direita, no padrão de configurações do Nuxt UI (UFormField horizontal).
 * "Quem cria agentes" sai daqui: é a permissão de cargo "Gerenciar agentes"
 * (`ai::agents`), que o develop já tem. A faixa mostra quem tem e leva aos cargos.
 * O salvar fica no topo e só aparece quando algo mudou, como em Cargos.
 */
import type { Textos } from './textos'
import { modelos, ferramentas, nomeDoProvedor, iconeDoProvedor, provedoresEmOrdem } from './catalogo'
import { cargosQueGerenciamAgentes } from './mocks'
import { espera, usePoliticas } from './estado'

const props = defineProps<{ t: Textos }>()
const politicas = usePoliticas()
const toast = useToast()
const p = computed(() => props.t.politicas)

/* O que está salvo, para saber se há alteração e para descartar. */
const salvo = ref(JSON.stringify(politicas.value))
const alterado = computed(() => JSON.stringify(politicas.value) !== salvo.value)
function descartar() {
  politicas.value = JSON.parse(salvo.value)
}
const salvando = ref(false)
async function salvar() {
  salvando.value = true
  await espera(700)
  salvando.value = false
  salvo.value = JSON.stringify(politicas.value)
  toast.add({ title: p.value.salvo, icon: 'i-lucide-shield-check', color: 'success' })
}

/* Modelos, um provedor por linha. */
const porProvedor = computed(() => provedoresEmOrdem.map((pr) => {
  const itens = modelos.filter(m => m.provider === pr)
  const ligados = itens.filter(m => politicas.value.modelos.includes(m.id)).length
  const estado: boolean | 'indeterminate' = ligados === itens.length ? true : ligados === 0 ? false : 'indeterminate'
  return { pr, itens, estado }
}))
const liberados = computed(() => modelos.filter(m => politicas.value.modelos.includes(m.id)).length)
function alternarModelo(id: string, v: boolean) {
  politicas.value.modelos = v ? [...politicas.value.modelos, id] : politicas.value.modelos.filter(x => x !== id)
}
function alternarProvedor(itens: typeof modelos, ligar: boolean) {
  const ids = itens.map(m => m.id)
  const fora = politicas.value.modelos.filter(x => !ids.includes(x))
  politicas.value.modelos = ligar ? [...fora, ...ids] : fora
}
function liberarTodos() {
  politicas.value.modelos = modelos.map(m => m.id)
}

/* Ações dos agentes. */
const escritas = ferramentas.filter(f => f.efeito !== 'le')
const itensFerramentas = computed(() => escritas.map(f => ({ value: f.slug, label: props.t.ferramentas.nomes[f.slug] ?? f.slug })))

const limite = computed({
  get: () => politicas.value.limite ?? undefined,
  set: (v: number | undefined) => { politicas.value.limite = v ?? null },
})

/* A mesma linha de campo nas faixas de Ações e Consumo. */
const campoEmLinha = {
  root: 'flex-col gap-x-10 gap-y-2 px-4 py-4 sm:flex-row sm:items-center',
  wrapper: 'min-w-0 flex-1',
  description: 'mt-0.5 text-xs',
  container: 'w-full shrink-0 sm:w-[26rem]',
}
const entrada = (i: number) => ({ animationDelay: `${i * 50}ms` })
</script>

<template>
  <div class="pb-10 pt-5">
    <!-- Título e salvar: o botão só aparece quando há alteração -->
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 class="text-base font-semibold text-highlighted">{{ p.titulo }}</h1>
        <p class="mt-0.5 text-sm text-muted">{{ p.subtitulo }}</p>
      </div>
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="translate-y-1 opacity-0"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0"
      >
        <div v-if="alterado" key="pendente" class="flex items-center gap-2">
          <span class="flex items-center gap-1.5 text-xs text-warning">
            <span class="size-1.5 rounded-full bg-warning animate-[pulso-suave_1.6s_ease-in-out_infinite]" />{{ p.pendente }}
          </span>
          <UButton :label="p.descartar" color="neutral" variant="ghost" size="sm" @click="descartar" />
          <UButton :label="p.salvar" icon="i-lucide-save" size="sm" :loading="salvando" @click="salvar" />
        </div>
        <span v-else key="salvo" class="flex h-8 items-center gap-1.5 text-xs text-dimmed">
          <UIcon name="i-lucide-check" class="size-3.5" />{{ p.tudoSalvo }}
        </span>
      </Transition>
    </div>

    <div class="mt-6 divide-y divide-default">
      <!-- Quem cria e edita: a permissão de cargo -->
      <section class="grid gap-x-12 gap-y-3 pb-7 lg:grid-cols-[17rem_minmax(0,1fr)] animate-[entrada_300ms_ease-out_both]" :style="entrada(0)">
        <div>
          <h2 class="text-sm font-semibold text-highlighted">{{ p.acesso }}</h2>
          <p class="mt-1 text-sm text-muted">{{ p.acessoAjuda }}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="inline-flex items-center gap-1.5 rounded-md border border-default px-2.5 py-1.5 text-sm">
            <UIcon name="i-lucide-crown" class="size-4 text-primary" />
            <span class="font-medium text-highlighted">{{ p.owner }}</span>
            <span class="text-xs text-dimmed">{{ p.sempre }}</span>
          </span>
          <span v-for="c in cargosQueGerenciamAgentes" :key="c.nome" class="inline-flex items-center gap-1.5 rounded-md border border-default px-2.5 py-1.5 text-sm">
            <UIcon name="i-lucide-users" class="size-4 text-muted" />
            <span class="font-medium text-highlighted">{{ c.nome }}</span>
            <span class="text-xs text-dimmed">{{ p.pessoas(c.pessoas) }}</span>
          </span>
          <UButton :label="p.abrirCargos" icon="i-lucide-external-link" color="neutral" variant="outline" size="sm" to="/permissoes-de-cargos" target="_blank" class="ml-auto" />
        </div>
      </section>

      <!-- Modelos: um provedor por linha, com a caixa do provedor inteiro -->
      <section class="grid gap-x-12 gap-y-3 py-7 lg:grid-cols-[17rem_minmax(0,1fr)] animate-[entrada_300ms_ease-out_both]" :style="entrada(1)">
        <div>
          <h2 class="text-sm font-semibold text-highlighted">{{ p.modelos }}</h2>
          <p class="mt-1 text-sm text-muted">{{ p.modelosAjuda }}</p>
          <p class="mt-3 text-xs font-medium tabular-nums text-highlighted">{{ p.modelosContagem(liberados, modelos.length) }}</p>
          <UButton v-if="liberados < modelos.length" :label="p.liberarTodos" icon="i-lucide-check-check" color="neutral" variant="outline" size="xs" class="mt-2" @click="liberarTodos" />
        </div>
        <div class="divide-y divide-default rounded-lg border border-default">
          <div v-for="g in porProvedor" :key="g.pr" class="grid items-center gap-x-6 gap-y-2 px-4 py-2.5 transition-colors hover:bg-elevated/40 sm:grid-cols-[11rem_minmax(0,1fr)]">
            <UCheckbox
              :model-value="g.estado"
              :aria-label="p.todosDe(nomeDoProvedor[g.pr])"
              :ui="{ label: 'flex items-center gap-1.5 font-medium text-highlighted' }"
              @update:model-value="(v) => alternarProvedor(g.itens, v === true)"
            >
              <template #label>
                <UIcon :name="iconeDoProvedor[g.pr]" class="size-3.5 text-muted" />{{ nomeDoProvedor[g.pr] }}
              </template>
            </UCheckbox>
            <div class="flex flex-wrap gap-x-5 gap-y-1.5">
              <UCheckbox
                v-for="m in g.itens"
                :key="m.id"
                :model-value="politicas.modelos.includes(m.id)"
                :label="m.name"
                :ui="{ label: 'font-normal text-default' }"
                @update:model-value="(v) => alternarModelo(m.id, !!v)"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Ações dos agentes -->
      <section class="grid gap-x-12 gap-y-3 py-7 lg:grid-cols-[17rem_minmax(0,1fr)] animate-[entrada_300ms_ease-out_both]" :style="entrada(2)">
        <div>
          <h2 class="text-sm font-semibold text-highlighted">{{ p.acoes }}</h2>
          <p class="mt-1 text-sm text-muted">{{ p.acoesAjuda }}</p>
        </div>
        <div class="divide-y divide-default rounded-lg border border-default">
          <UFormField :label="p.ferramentas" :description="p.ferramentasAjuda" orientation="horizontal" :ui="campoEmLinha">
            <USelectMenu v-model="politicas.bloqueadas" :items="itensFerramentas" value-key="value" multiple :placeholder="p.ferramentasPlaceholder" icon="i-lucide-shield-off" class="w-full" />
          </UFormField>
          <UFormField :label="p.confirmacaoObrigatoria" :description="p.confirmacaoObrigatoriaAjuda" orientation="horizontal" :ui="{ ...campoEmLinha, container: 'shrink-0 sm:w-[26rem] flex sm:justify-end' }">
            <USwitch v-model="politicas.confirmacaoObrigatoria" :aria-label="p.confirmacaoObrigatoria" />
          </UFormField>
          <UFormField :label="p.dominios" :description="p.dominiosAjuda" orientation="horizontal" :ui="campoEmLinha">
            <UInputTags v-model="politicas.dominios" :placeholder="p.dominiosPlaceholder" icon="i-lucide-at-sign" class="w-full" />
          </UFormField>
        </div>
      </section>

      <!-- Consumo -->
      <section class="grid gap-x-12 gap-y-3 pt-7 lg:grid-cols-[17rem_minmax(0,1fr)] animate-[entrada_300ms_ease-out_both]" :style="entrada(3)">
        <div>
          <h2 class="text-sm font-semibold text-highlighted">{{ p.consumo }}</h2>
          <p class="mt-1 text-sm text-muted">{{ p.consumoAjuda }}</p>
        </div>
        <div class="rounded-lg border border-default">
          <UFormField :label="p.limite" :description="p.limiteAjuda" orientation="horizontal" :ui="campoEmLinha">
            <div class="flex items-center gap-2">
              <UInputNumber v-model="limite" :placeholder="p.limitePlaceholder" :step="1000" :min="0" class="w-44" />
              <span class="text-sm text-muted">{{ p.porMes }}</span>
            </div>
          </UFormField>
        </div>
      </section>
    </div>
  </div>
</template>
