<script setup lang="ts">
/**
 * Tarefas concluídas por regra: o item só recebe certos valores de campo (como
 * Status "Em produção") com as Tarefas Rápidas concluídas.
 *
 * Uma porta, 5 telas que se navegam por dentro (menu lateral, cartões, quadro
 * e andaime "Ir para"):
 *   1. a página da categoria Demandas, com o cartão novo "Regras de Tarefas";
 *   2. as Regras de Tarefas: a lista e a gaveta da regra, com os grupos de
 *      condições (e, ou) e o que libera o item;
 *   3. o quadro de Demandas: o sinal na coluna e a janela das Tarefas Rápidas
 *      abertas ao soltar o cartão ou no "Mover para";
 *   4. a tela da demanda: a aba Tarefas, com a mudança pendente no topo, e a
 *      Visão Geral, onde Salvar abre a mesma janela;
 *   5. o Spaceflow: a opção da regra no nó Atualizar.
 */
import type { Component } from 'vue'
import type { DropdownMenuItem } from '@nuxt/ui'
import { textos } from './textos'
import { categoria, workspace } from './mocks'
import { ID_DO_FLUXO } from './mocksSpaceflow'
import { type Tela, useTarefasPorOpcao } from './estado'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import TelaCategoria from './_TelaCategoria.vue'
import TelaRegras from './_TelaRegras.vue'
import TelaQuadro from './_TelaQuadro.vue'
import TelaDoItem from './_TelaDoItem.vue'
import TelaSpaceflow from './_TelaSpaceflow.vue'

import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'

definePageMeta({
  titulo: 'Tarefas concluídas por regra',
  descricao: 'A categoria ganha Regras de Tarefas: grupos de condições de campo (e, ou) que o item só recebe com as Tarefas Rápidas liberadas. No quadro e na tela do item, gravar com tarefa aberta abre a janela com as tarefas que faltam; no Spaceflow, o nó Atualizar escolhe falhar ou ignorar a regra.',
  status: 'em-revisao',
  atualizado: '2026-12-05',
  tela: 'Página da categoria, Regras de Tarefas (lista e gaveta), quadro kanban de itens, tela do item (aba Tarefas) e nó Atualizar do Spaceflow',
})

const t = useTextos(textos)
useHead({ title: () => t.value.andaime.titulo })
const { tela, regraAberta, demanda, itemAberto, abrirItem, restaurar } = useTarefasPorOpcao()

const telas: Record<Exclude<Tela, 'spaceflow'>, Component> = { categoria: TelaCategoria, regras: TelaRegras, quadro: TelaQuadro, item: TelaDoItem }

const trilha = computed(() => {
  const c = t.value.casca
  const config = [workspace.name, c.configuracoes, c.dados, c.itens.estruturaCategorias, categoria.reference]
  if (tela.value === 'categoria') return config.map(String)
  if (tela.value === 'regras') return [...config, t.value.regras.titulo].map(String)
  if (tela.value === 'item') return [workspace.name, c.itens.categorias, categoria.reference, demanda(itemAberto.value)?.reference ?? ''].map(String)
  if (tela.value === 'spaceflow') return [workspace.name, c.configuracoes, c.dados, c.itens.spaceflows, ID_DO_FLUXO].map(String)
  return [workspace.name, c.itens.categorias, categoria.reference].map(String)
})

/* ---------- andaime ---------- */

const spaceflow = ref<{ abrirAtualizar?: () => void, reiniciar?: () => void } | null>(null)
function voltarAoComeco() {
  restaurar()
  spaceflow.value?.reiniciar?.()
}
function irParaSpaceflow() {
  regraAberta.value = null
  tela.value = 'spaceflow'
  nextTick(() => setTimeout(() => spaceflow.value?.abrirAtualizar?.(), 250))
}

const irPara = computed<DropdownMenuItem[][]>(() => [[
  { label: t.value.andaime.telas.categoria, icon: 'i-lucide-layout-grid', onSelect: () => { regraAberta.value = null; tela.value = 'categoria' } },
  { label: t.value.andaime.telas.regras, icon: 'i-lucide-list-checks', onSelect: () => { regraAberta.value = null; tela.value = 'regras' } },
  { label: t.value.andaime.telas.regra, icon: 'i-lucide-pencil', onSelect: () => { tela.value = 'regras'; regraAberta.value = 1 } },
  { label: t.value.andaime.telas.quadro, icon: 'i-lucide-columns-3', onSelect: () => { regraAberta.value = null; tela.value = 'quadro' } },
  { label: t.value.andaime.telas.item, icon: 'i-lucide-clipboard-check', onSelect: () => { regraAberta.value = null; abrirItem(4109, 'tarefas') } },
  { label: t.value.andaime.telas.spaceflow, icon: 'i-lucide-workflow', onSelect: irParaSpaceflow },
]])
</script>

<template>
  <div>
    <CascaDoEnspace :t="t" :trilha="trilha">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <TelaSpaceflow v-if="tela === 'spaceflow'" key="spaceflow" ref="spaceflow" />
        <component :is="telas[tela]" v-else :key="tela === 'item' ? `item-${itemAberto}` : tela" :t="t" />
      </Transition>
    </CascaDoEnspace>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-[60] border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-2.5">
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.prototipo }}</span>
        <UDropdownMenu :items="irPara" :content="{ side: 'top', align: 'start' }" :ui="{ content: 'w-80 z-[110]' }">
          <UButton :label="t.andaime.irPara" icon="i-lucide-map" trailing-icon="i-lucide-chevron-up" size="xs" color="neutral" variant="subtle" />
        </UDropdownMenu>
        <UButton :label="t.andaime.restaurar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="voltarAoComeco" />

        <ControlesDePrototipo class="ml-auto" />

        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.porTras }}</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/tarefas-concluidas-por-opcao"
          />
        </span>
      </div>
    </div>
  </div>
</template>
