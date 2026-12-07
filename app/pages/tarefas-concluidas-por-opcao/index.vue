<script setup lang="ts">
/**
 * Tarefas concluídas por regra: o item só recebe certos valores de campo (como
 * Status "Em produção") com as Tarefas Rápidas concluídas.
 *
 * Uma porta, 4 telas que se navegam por dentro (menu lateral, cartões, quadro
 * e andaime "Ir para"):
 *   1. Tarefas › Rápidas, com o botão Regras, que abre o painel "Regras das
 *      Tarefas Rápidas": a lista e a regra de retenção, com a categoria, os
 *      grupos de condições (e, ou) e o que libera o item (rodada 3: a regra
 *      saiu da categoria, que não tem ligação com tarefa);
 *   2. o quadro de Demandas: o sinal na coluna e a janela das Tarefas Rápidas
 *      abertas ao soltar o cartão ou no "Mover para";
 *   3. a tela da demanda: a aba Tarefas, com a mudança pendente no topo, e a
 *      Visão Geral, onde Salvar abre a mesma janela;
 *   4. o Spaceflow: a opção da regra no nó Atualizar.
 */
import type { Component } from 'vue'
import type { DropdownMenuItem } from '@nuxt/ui'
import { textos } from './textos'
import { categoria, workspace } from './mocks'
import { ID_DO_FLUXO } from './mocksSpaceflow'
import { type Tela, useTarefasPorOpcao } from './estado'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import TelaTarefasRapidas from './_TelaTarefasRapidas.vue'
import TelaQuadro from './_TelaQuadro.vue'
import TelaDoItem from './_TelaDoItem.vue'
import TelaSpaceflow from './_TelaSpaceflow.vue'

import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'

definePageMeta({
  titulo: 'Tarefas concluídas por regra',
  descricao: 'As Tarefas Rápidas ganham regras de retenção: grupos de condições de campo (e, ou) que o item de uma categoria só recebe com as Tarefas Rápidas dele liberadas. No quadro e na tela do item, gravar com tarefa aberta abre a janela com as tarefas que faltam; no Spaceflow, o nó Atualizar escolhe falhar ou ignorar a regra.',
  status: 'em-revisao',
  atualizado: '2026-12-07',
  tela: 'Tarefas Rápidas com o painel Regras, quadro kanban de itens, tela do item (aba Tarefas) e nó Atualizar do Spaceflow',
})

const t = useTextos(textos)
useHead({ title: () => t.value.andaime.titulo })
const { tela, regrasAbertas, regraAberta, demanda, itemAberto, abrirItem, restaurar } = useTarefasPorOpcao()

const telas: Record<Exclude<Tela, 'spaceflow'>, Component> = { tarefas: TelaTarefasRapidas, quadro: TelaQuadro, item: TelaDoItem }

const trilha = computed(() => {
  const c = t.value.casca
  if (tela.value === 'tarefas') return [workspace.name, c.itens.tarefas, c.itens.rapidas].map(String)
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
function irPara_(destino: Tela, regras = false, regra: number | null = null) {
  regrasAbertas.value = regras
  regraAberta.value = regra
  tela.value = destino
}
function irParaSpaceflow() {
  irPara_('spaceflow')
  nextTick(() => setTimeout(() => spaceflow.value?.abrirAtualizar?.(), 250))
}

const irPara = computed<DropdownMenuItem[][]>(() => [[
  { label: t.value.andaime.telas.tarefas, icon: 'i-lucide-clipboard-check', onSelect: () => irPara_('tarefas') },
  { label: t.value.andaime.telas.regras, icon: 'i-lucide-list-checks', onSelect: () => irPara_('tarefas', true) },
  { label: t.value.andaime.telas.regra, icon: 'i-lucide-pencil', onSelect: () => irPara_('tarefas', true, 1) },
  { label: t.value.andaime.telas.quadro, icon: 'i-lucide-columns-3', onSelect: () => irPara_('quadro') },
  { label: t.value.andaime.telas.item, icon: 'i-lucide-file', onSelect: () => { irPara_('item'); abrirItem(4109, 'tarefas') } },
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
