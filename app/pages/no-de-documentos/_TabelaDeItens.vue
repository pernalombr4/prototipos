<script setup lang="ts">
/**
 * As colunas, os filtros e a ordem de uma tabela de itens (rodadas 4 e 6). Serve à planilha montada no nó e ao bloco de
 * tabela do texto montado no nó.
 */
import type { TabelaDeItens } from './nos'
import type { Textos } from './textos'
import { camposDeContratos } from './mocks'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import FiltrosDeItens from './_FiltrosDeItens.vue'

const props = defineProps<{ t: Textos, erroFiltros?: string, erroColunas?: string }>()
const tabela = defineModel<TabelaDeItens>({ required: true })

const p = computed(() => props.t.proposta)
const colunas = computed(() => camposDeContratos.filter(c => c.tipo !== 'attachment').map(c => ({ value: c.slug, label: c.nome })))
const escopos = computed(() => (['all', 'some'] as const).map(v => ({ value: v, label: p.value.tabela.escopo[v].label, ajuda: p.value.tabela.escopo[v].ajuda })))
</script>

<template>
  <div class="space-y-4">
    <div class="grid gap-4 sm:grid-cols-2">
      <UFormField :label="p.tabela.categoria">
        <template #hint><AjudaDoCampo :texto="p.ajudas.categoria" /></template>
        <USelect v-model="tabela.category" :items="[{ value: 'contratos', label: t.categoria }]" class="w-full" />
      </UFormField>
      <UFormField :label="p.tabela.itens">
        <template #hint><AjudaDoCampo :texto="p.ajudas.itens" /></template>
        <SelecaoComAjuda v-model="tabela.scope" :items="escopos" :rotulo-da-ajuda="p.ajudaDaOpcao" />
      </UFormField>
    </div>
    <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
      <UFormField v-if="tabela.scope === 'some'" :help="p.filtros.regra" :error="erroFiltros" :data-erro="!!erroFiltros">
        <FiltrosDeItens v-model="tabela.filters" :t="t" :textos="p.filtros" :invalido="!!erroFiltros" />
      </UFormField>
    </Transition>
    <UFormField :label="p.tabela.colunas" :help="p.tabela.colunasInstrucao" :error="erroColunas" :data-erro="!!erroColunas" required>
      <template #hint><AjudaDoCampo :texto="p.ajudas.colunas" /></template>
      <USelectMenu v-model="tabela.columns" :items="colunas" value-key="value" multiple :placeholder="p.tabela.colunasPlaceholder" class="w-full">
        <template #content-bottom>
          <div class="flex items-center justify-between gap-2 border-t border-default p-1.5">
            <span class="pl-1.5 text-xs text-muted">{{ p.tabela.selecionadas(tabela.columns.length, colunas.length) }}</span>
            <div class="flex gap-1">
              <UButton :label="p.tabela.limpar" icon="i-lucide-x" size="xs" color="neutral" variant="ghost" :disabled="!tabela.columns.length" @click="tabela.columns = []" />
              <UButton :label="p.tabela.selecionarTodos" icon="i-lucide-check-check" size="xs" color="neutral" variant="outline" :disabled="tabela.columns.length === colunas.length" @click="tabela.columns = colunas.map(c => c.value)" />
            </div>
          </div>
        </template>
      </USelectMenu>
    </UFormField>
    <UFormField :label="p.tabela.ordenar">
      <template #hint><AjudaDoCampo :texto="p.ajudas.ordenar" /></template>
      <USelect v-model="tabela.sort" :items="colunas" class="w-full" />
    </UFormField>
  </div>
</template>
