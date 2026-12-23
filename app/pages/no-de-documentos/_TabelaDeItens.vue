<script setup lang="ts">
/**
 * As colunas, os filtros e a ordem de uma tabela de itens (rodadas 4 e 6). Serve à planilha montada no nó e ao bloco de
 * tabela do texto montado no nó.
 */
import type { TabelaDeItens } from './nos'
import type { Textos } from './textos'
import { camposDeContratos } from './mocks'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import CampoDoNo from './_CampoDoNo.vue'
import FiltrosDeItens from './_FiltrosDeItens.vue'

const props = defineProps<{ t: Textos, erroFiltros?: string, erroColunas?: string }>()
const tabela = defineModel<TabelaDeItens>({ required: true })

const p = computed(() => props.t.proposta)
const colunas = computed(() => camposDeContratos.filter(c => c.tipo !== 'attachment').map(c => ({ value: c.slug, label: c.nome })))
const escopos = computed(() => (['all', 'some'] as const).map(v => ({ value: v, label: p.value.tabela.escopo[v].label, ajuda: p.value.tabela.escopo[v].ajuda })))
</script>

<template>
  <div class="grid grid-cols-12 gap-x-2 gap-y-5">
    <CampoDoNo :campo="{ label: p.tabela.categoria, ajuda: p.ajudas.categoria }" meia>
      <USelect v-model="tabela.category" :items="[{ value: 'contratos', label: t.categoria }]" class="w-full" />
    </CampoDoNo>
    <CampoDoNo :campo="{ label: p.tabela.itens, ajuda: p.ajudas.itens }" meia>
      <SelecaoComAjuda v-model="tabela.scope" :items="escopos" :rotulo-da-ajuda="p.ajudaDaOpcao" />
    </CampoDoNo>
    <UFormField v-if="tabela.scope === 'some'" :help="p.filtros.regra" :error="erroFiltros" :data-erro="!!erroFiltros" class="col-span-12" :ui="{ help: 'mt-1 text-xs', error: 'mt-1 text-xs' }">
      <FiltrosDeItens v-model="tabela.filters" :t="t" :textos="p.filtros" :invalido="!!erroFiltros" />
    </UFormField>
    <CampoDoNo :campo="{ label: p.tabela.colunas, ajuda: p.ajudas.colunas, instrucao: p.tabela.colunasInstrucao }" :erro="erroColunas" obrigatorio>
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
    </CampoDoNo>
    <CampoDoNo :campo="{ label: p.tabela.ordenar, ajuda: p.ajudas.ordenar }">
      <USelect v-model="tabela.sort" :items="colunas" class="w-full" />
    </CampoDoNo>
  </div>
</template>
