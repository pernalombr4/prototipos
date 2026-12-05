<script setup lang="ts">
/**
 * Tarefas concluídas por opção: o item só vai para uma opção marcada (como
 * "Em produção") com as tarefas da aba Tarefas concluídas.
 *
 * Uma porta, 3 telas que se navegam por dentro (menu lateral, cartão do
 * quadro e andaime "Ir para"):
 *   1. Campos de Demandas, com a gaveta do campo Status aberta: o bloco novo
 *      "Exige as tarefas do item concluídas" em Regras e Condições e o resumo
 *      "Exige: Tarefas concluídas" nas opções (aba Definição);
 *   2. o quadro de Demandas: o sinal na coluna e a janela das tarefas abertas
 *      ao soltar o cartão ou no "Mover para";
 *   3. a tela da demanda: a aba Tarefas, com a mudança pendente no topo, e a
 *      Visão Geral, onde Salvar com o Status novo abre a mesma janela.
 */
import type { Component } from 'vue'
import type { DropdownMenuItem } from '@nuxt/ui'
import { textos } from './textos'
import { categoria, workspace } from './mocks'
import { type Aba, type Tela, useTarefasPorOpcao } from './estado'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import TelaCampos from './_TelaCampos.vue'
import TelaQuadro from './_TelaQuadro.vue'
import TelaDoItem from './_TelaDoItem.vue'

import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'

definePageMeta({
  titulo: 'Tarefas concluídas por opção',
  descricao: 'O campo de opções, como Status, diz quais opções exigem as tarefas do item concluídas e quais status de tarefa liberam. No quadro e na tela do item, mover com tarefa aberta abre a janela com as tarefas que faltam, para concluir ali ou na aba Tarefas.',
  status: 'em-revisao',
  atualizado: '2026-12-05',
  tela: 'Campos da categoria (gaveta do campo), quadro kanban de itens e tela do item (aba Tarefas)',
})

const t = useTextos(textos)
useHead({ title: () => t.value.andaime.titulo })
const { tela, gaveta, aba, demanda, itemAberto, abrirItem, restaurar } = useTarefasPorOpcao()

const telas: Record<Tela, Component> = { campos: TelaCampos, quadro: TelaQuadro, item: TelaDoItem }

const trilha = computed(() => {
  const c = t.value.casca
  if (tela.value === 'campos') return [workspace.name, c.configuracoes, c.dados, c.itens.estruturaCategorias, categoria.reference, c.campos].map(String)
  if (tela.value === 'item') return [workspace.name, c.itens.categorias, categoria.reference, demanda(itemAberto.value)?.reference ?? ''].map(String)
  return [workspace.name, c.itens.categorias, categoria.reference].map(String)
})

/* ---------- andaime ---------- */

function irParaCampo(a: Aba) {
  tela.value = 'campos'
  gaveta.value = 'status'
  aba.value = a
}

const irPara = computed<DropdownMenuItem[][]>(() => [[
  { label: t.value.andaime.telas.regra, icon: 'i-lucide-list-checks', onSelect: () => irParaCampo('3') },
  { label: t.value.andaime.telas.opcoes, icon: 'i-lucide-list', onSelect: () => irParaCampo('0') },
  { label: t.value.andaime.telas.quadro, icon: 'i-lucide-columns-3', onSelect: () => { gaveta.value = null; tela.value = 'quadro' } },
  { label: t.value.andaime.telas.item, icon: 'i-lucide-clipboard-check', onSelect: () => { gaveta.value = null; abrirItem(4109, 'tarefas') } },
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
        <component :is="telas[tela]" :key="tela === 'item' ? `item-${itemAberto}` : tela" :t="t" />
      </Transition>
    </CascaDoEnspace>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-[60] border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-2.5">
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.prototipo }}</span>
        <UDropdownMenu :items="irPara" :content="{ side: 'top', align: 'start' }" :ui="{ content: 'w-80 z-[110]' }">
          <UButton :label="t.andaime.irPara" icon="i-lucide-map" trailing-icon="i-lucide-chevron-up" size="xs" color="neutral" variant="subtle" />
        </UDropdownMenu>
        <UButton :label="t.andaime.restaurar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="restaurar" />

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
