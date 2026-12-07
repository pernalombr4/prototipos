<script setup lang="ts">
/**
 * PROPOSTA. A lista de regras de peso: pontos base, uma linha por regra
 * (campo, condição, valor e peso) e os limites opcionais do total.
 *
 * O mesmo editor serve à configuração do workspace e ao nó do Spaceflow; muda
 * só a lista de campos (da tarefa e do item ligado, ou as variáveis do fluxo).
 *
 * Forma: as 3 seções têm o mesmo cabeçalho (título e ajuda) e os campos de
 * número (base, mínimo, máximo) seguem a mesma grade de 3 colunas, com a mesma
 * largura. A linha de regra usa colunas proporcionais, sem largura fixa.
 */
import type { CampoDaRegra, ConfiguracaoDePontuacao, Operador, Regra } from './mocks'
import type { Textos } from './textos'
import { novaRegraId, operadoresPorTipo } from './mocks'
import { regraCompleta } from './pontuacao'
import { caminho, comSinal, segmento } from './rotulos'
import SeletorDeCampo from './_SeletorDeCampo.vue'

const props = defineProps<{
  t: Textos
  campos: CampoDaRegra[]
  somenteLeitura?: boolean
}>()
const config = defineModel<ConfiguracaoDePontuacao>({ required: true })

const campoDe = (r: Regra) => props.campos.find(c => c.chave === r.campo)

function operadores(r: Regra) {
  const c = campoDe(r)
  return (c ? operadoresPorTipo[c.tipo] : operadoresPorTipo.opcao).map(o => ({ label: props.t.op[o], value: o }))
}
function opcoes(r: Regra) {
  return (campoDe(r)?.opcoes ?? []).map(o => ({ label: segmento(o.rotulo, props.t), value: o.valor }))
}

function atualizar(id: number, mudanca: Partial<Regra>) {
  config.value = { ...config.value, regras: config.value.regras.map(r => r.id === id ? { ...r, ...mudanca } : r) }
}
function trocarCampo(r: Regra, chave: string) {
  const novo = props.campos.find(c => c.chave === chave)!
  const ops = operadoresPorTipo[novo.tipo]
  atualizar(r.id, { campo: chave, caminhoSalvo: undefined, operador: ops.includes(r.operador) ? r.operador : ops[0]!, valor: null })
}
function trocarOperador(r: Regra, op: Operador) {
  const valor = op === 'entre' ? (r.valor && !Array.isArray(r.valor) ? [String(r.valor)] : r.valor) : Array.isArray(r.valor) ? (r.valor[0] ?? null) : r.valor
  atualizar(r.id, { operador: op, valor: op === 'vazio' || op === 'preenchido' ? null : valor })
}
function adicionar() {
  config.value = { ...config.value, regras: [...config.value.regras, { id: novaRegraId(), campo: null, operador: 'igual', valor: null, peso: 1 }] }
}
function remover(id: number) {
  config.value = { ...config.value, regras: config.value.regras.filter(r => r.id !== id) }
}
const tetoInvalido = computed(() => config.value.piso !== null && config.value.teto !== null && config.value.teto < config.value.piso)
defineExpose({ tetoInvalido })
const uid = useId()
</script>

<template>
  <div class="space-y-5">
    <section :aria-labelledby="`${uid}-base`">
      <h3 :id="`${uid}-base`" class="text-sm font-semibold text-highlighted">{{ t.regras.base }}</h3>
      <p class="mb-3 text-xs text-muted">{{ t.regras.baseAjuda }}</p>
      <div class="grid gap-4 sm:grid-cols-3">
        <UInputNumber
          :model-value="config.base"
          :min="0"
          :step="1"
          :disabled="somenteLeitura"
          size="sm"
          class="w-full"
          :aria-labelledby="`${uid}-base`"
          @update:model-value="v => config = { ...config, base: Math.trunc(v ?? 0) }"
        />
      </div>
    </section>

    <USeparator />

    <section :aria-labelledby="`${uid}-lista`">
      <h3 :id="`${uid}-lista`" class="text-sm font-semibold text-highlighted">{{ t.regras.lista }} <span class="font-normal text-muted">({{ config.regras.length }})</span></h3>
      <p class="mb-3 text-xs text-muted">{{ t.regras.ordemNaoImporta }} {{ t.regras.pesoAjuda }}</p>

      <div class="hidden grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,3fr)_minmax(0,2fr)_2rem] gap-2 px-1 pb-1 text-xs font-medium text-muted md:grid">
        <span>{{ t.regras.campo }}</span><span>{{ t.regras.condicao }}</span><span>{{ t.regras.valor }}</span><span>{{ t.regras.peso }}</span><span class="sr-only">{{ t.regras.acoes }}</span>
      </div>

      <UEmpty
        v-if="!config.regras.length"
        icon="i-lucide-list-plus"
        size="sm"
        :title="t.regras.vazioTitulo"
        :description="t.regras.vazioDescricao(config.base)"
        class="rounded-lg border border-dashed border-default py-6"
      />

      <TransitionGroup
        tag="ul"
        class="space-y-2"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-1"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0"
      >
        <li
          v-for="(r, i) in config.regras"
          :key="r.id"
          class="rounded-lg border p-2 transition-colors md:border-transparent md:p-1 md:hover:bg-elevated/50"
          :class="!campoDe(r) && r.caminhoSalvo ? 'border-error/40 bg-error/5 md:border-error/30' : 'border-default'"
        >
          <div class="grid grid-cols-2 items-start gap-2 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,3fr)_minmax(0,2fr)_2rem]">
            <div class="col-span-2 md:col-span-1">
              <SeletorDeCampo
                :t="t"
                :campos="campos"
                :model-value="r.campo"
                :caminho-salvo="r.caminhoSalvo"
                :desabilitado="somenteLeitura"
                @update:model-value="c => trocarCampo(r, c)"
              />
            </div>
            <USelect
              :model-value="r.operador"
              :items="operadores(r)"
              size="sm"
              class="w-full"
              :disabled="somenteLeitura || !campoDe(r)"
              :aria-label="t.regras.condicaoDaRegra(i + 1)"
              @update:model-value="(op: Operador) => trocarOperador(r, op)"
            />
            <div>
              <span v-if="r.operador === 'vazio' || r.operador === 'preenchido'" class="flex h-8 items-center px-2 text-xs text-muted">{{ t.regras.semValor }}</span>
              <UInputNumber
                v-else-if="campoDe(r)?.tipo === 'numero'"
                :model-value="typeof r.valor === 'number' ? r.valor : undefined"
                size="sm"
                class="w-full"
                :disabled="somenteLeitura"
                :placeholder="t.regras.digiteNumero"
                :aria-label="t.regras.valorDaRegra(i + 1)"
                @update:model-value="v => atualizar(r.id, { valor: v ?? null })"
              />
              <USelectMenu
                v-else-if="r.operador === 'entre'"
                :model-value="Array.isArray(r.valor) ? r.valor : []"
                :items="opcoes(r)"
                value-key="value"
                multiple
                size="sm"
                class="w-full"
                :disabled="somenteLeitura || !campoDe(r)"
                :placeholder="t.regras.selecionarValores"
                :search-input="false"
                :aria-label="t.regras.valorDaRegra(i + 1)"
                @update:model-value="(v: string[]) => atualizar(r.id, { valor: v })"
              />
              <USelect
                v-else
                :model-value="typeof r.valor === 'string' ? r.valor : undefined"
                :items="opcoes(r)"
                size="sm"
                class="w-full"
                :disabled="somenteLeitura || !campoDe(r)"
                :placeholder="t.regras.selecionarValor"
                :aria-label="t.regras.valorDaRegra(i + 1)"
                @update:model-value="(v: string) => atualizar(r.id, { valor: v })"
              />
            </div>
            <UInputNumber
              :model-value="r.peso"
              :step="1"
              size="sm"
              class="w-full"
              :disabled="somenteLeitura"
              :format-options="{ signDisplay: 'exceptZero' }"
              :aria-label="t.regras.pesoDaRegra(i + 1)"
              :ui="{ base: r.peso < 0 ? 'text-error font-medium' : r.peso > 0 ? 'text-success font-medium' : '' }"
              @update:model-value="v => atualizar(r.id, { peso: Math.trunc(v ?? 0) })"
            />
            <UTooltip :text="t.regras.removerRegra(i + 1)">
              <UButton
                icon="i-lucide-trash-2"
                color="neutral"
                variant="ghost"
                size="sm"
                :disabled="somenteLeitura"
                :aria-label="t.regras.removerRegra(i + 1)"
                @click="remover(r.id)"
              />
            </UTooltip>
          </div>
          <p v-if="!campoDe(r) && r.caminhoSalvo" class="mt-1.5 flex items-start gap-1.5 px-1 text-xs text-error" role="alert">
            <UIcon name="i-lucide-triangle-alert" class="mt-0.5 size-3.5 shrink-0" />
            {{ t.regras.campoRemovido(caminho(r.caminhoSalvo, t)) }}
          </p>
          <p v-else-if="!regraCompleta(r)" class="mt-1.5 flex items-start gap-1 px-1 text-xs text-toned"><UIcon name="i-lucide-triangle-alert" class="mt-0.5 size-3.5 shrink-0 text-warning" />{{ t.regras.regraIncompleta }}</p>
          <p v-else class="sr-only">{{ t.regras.pesoLido(comSinal(r.peso)) }}</p>
        </li>
      </TransitionGroup>

      <UButton
        v-if="!somenteLeitura"
        :label="t.regras.adicionar"
        icon="i-lucide-plus"
        color="neutral"
        variant="outline"
        size="sm"
        class="mt-3"
        @click="adicionar"
      />
    </section>

    <USeparator />

    <section :aria-labelledby="`${uid}-limites`">
      <h3 :id="`${uid}-limites`" class="text-sm font-semibold text-highlighted">{{ t.regras.limites }}</h3>
      <p class="mb-3 text-xs text-muted">{{ t.regras.limitesAjuda }}</p>
      <div class="grid gap-4 sm:grid-cols-3">
        <UFormField :label="t.regras.piso">
          <UInputNumber
            v-model.optional="config.piso"
            :min="0"
            :step="1"
            size="sm"
            class="w-full"
            :disabled="somenteLeitura"
            :placeholder="t.regras.semLimite"
          />
        </UFormField>
        <UFormField :label="t.regras.teto" :error="tetoInvalido ? t.regras.tetoMenor : undefined">
          <UInputNumber
            v-model.optional="config.teto"
            :min="0"
            :step="1"
            size="sm"
            class="w-full"
            :disabled="somenteLeitura"
            :placeholder="t.regras.semLimite"
          />
        </UFormField>
      </div>
    </section>
  </div>
</template>
