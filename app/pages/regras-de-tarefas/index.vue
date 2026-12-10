<script setup lang="ts">
/**
 * Regras de tarefas: 1 protótipo para 2 demandas que moram no mesmo lugar, as Tarefas Rápidas.
 *
 *  - Pontuação de tarefas: pontos nas Tarefas Rápidas (épico 1: selo no cartão, coluna na tabela, campo na
 *    criação e no painel, totalizador por raia, visualização Por pontos; épico 2: regras de pontuação do
 *    workspace e os 3 modos de pontuar do nó Criar tarefa rápida no Spaceflow);
 *  - Bloqueio por tarefas: o item só recebe certos valores de campo (como Status "Em produção") com as Tarefas
 *    Rápidas dele liberadas; janela no quadro e na tela do item; opção da regra no nó Atualizar do Spaceflow.
 *
 * Os 2 protótipos nasceram separados (pontuacao-de-tarefas e tarefas-concluidas-por-opcao) e viraram 1 em
 * 2026-12-07, a pedido da redatora. As regras das 2 demandas ficam no mesmo painel, aberto pelo botão Regras
 * da barra das Tarefas Rápidas, com as abas Pontuação e Bloqueio por tarefas. A lista de Tarefas Rápidas é 1 só.
 *
 * Uma porta, 5 telas que se navegam por dentro (menu lateral, cartões, quadro e andaime "Ir para"):
 *   1. Tarefas › Rápidas, com o botão Regras;
 *   2. o quadro de Demandas, com a janela das Tarefas Rápidas que seguram o item;
 *   3. a tela da demanda, aba Tarefas e Visão Geral;
 *   4. o Spaceflow, nó Atualizar (bloqueio por tarefas);
 *   5. o Spaceflow, nó Criar tarefa rápida (pontuação).
 */
import type { Component } from 'vue'
import type { DropdownMenuItem } from '@nuxt/ui'
import { textos } from './textos'
import { textos as textosPontos } from './textosPontos'
import { categoria, workspace } from './mocks'
import { ID_DO_FLUXO } from './mocksSpaceflow'
import { type Epico, type EstadoDaLista, type Tela, useTarefasPorOpcao } from './estado'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import TelaTarefasRapidas from './_TelaTarefasRapidas.vue'
import TelaQuadro from './_TelaQuadro.vue'
import TelaDoItem from './_TelaDoItem.vue'
import TelaSpaceflow from './_TelaSpaceflow.vue'
import NoCriarTarefa from './_NoCriarTarefa.vue'

import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'

definePageMeta({
  titulo: 'Regras de tarefas',
  descricao: '2 demandas nas Tarefas Rápidas, com as regras no mesmo painel. Pontuação: pontos no cartão, na tabela, no painel e na criação, totalizador por raia e regras de peso do workspace e do nó Criar tarefa rápida. Bloqueio por tarefas: o item de uma categoria só recebe certos valores de campo com as Tarefas Rápidas dele liberadas; o quadro, a tela do item e o nó Atualizar seguram a gravação.',
  status: 'em-revisao',
  atualizado: '2026-12-07',
  tela: 'Tarefas Rápidas com o painel Regras (pontuação e bloqueio por tarefas), quadro de Demandas, tela do item e 2 nós do Spaceflow',
})

const t = useTextos(textos)
const tp = useTextos(textosPontos)
useHead({ title: () => t.value.andaime.titulo })
const {
  tela, regrasAbertas, regraAberta, abaDasRegras, regrasDePontos, administra, epico, comPontos, comBloqueio, estadoDaLista,
  demanda, itemAberto, abrirItem, restaurar, totalizadorNoQuadro, mostrarCalculos,
} = useTarefasPorOpcao()

type EstadoDosCalculos = 'com' | 'sem' | 'desligados'
const estadoDosCalculos = computed<EstadoDosCalculos>(() => !mostrarCalculos.value ? 'desligados' : Object.values(totalizadorNoQuadro.value).some(l => l.length) ? 'com' : 'sem')
function definirCalculos(estado: EstadoDosCalculos) {
  mostrarCalculos.value = estado !== 'desligados'
  if (estado === 'com') totalizadorNoQuadro.value = Object.fromEntries(['pending', 'working', 'blocked', 'completed'].map(c => [c, [{ campo: 'points', operacao: 'soma' as const }]]))
  if (estado === 'sem') totalizadorNoQuadro.value = {}
}

const telas: Record<Exclude<Tela, 'spaceflow' | 'spaceflowPontos'>, Component> = { tarefas: TelaTarefasRapidas, quadro: TelaQuadro, item: TelaDoItem }

const trilha = computed(() => {
  const c = t.value.casca
  if (tela.value === 'tarefas') return [workspace.name, c.itens.tarefas, c.itens.rapidas].map(String)
  if (tela.value === 'item') return [workspace.name, c.itens.categorias, categoria.reference, demanda(itemAberto.value)?.reference ?? ''].map(String)
  if (tela.value === 'spaceflow') return [workspace.name, c.configuracoes, c.dados, c.itens.spaceflows, ID_DO_FLUXO].map(String)
  if (tela.value === 'spaceflowPontos') return [workspace.name, c.configuracoes, c.dados, c.itens.spaceflows, tp.value.trilhaFluxo[1]].map(String)
  return [workspace.name, c.itens.categorias, categoria.reference].map(String)
})

/* ---------- andaime ---------- */

const spaceflow = ref<{ abrirAtualizar?: () => void, reiniciar?: () => void } | null>(null)
function voltarAoComeco() {
  restaurar()
  spaceflow.value?.reiniciar?.()
}
function irPara_(destino: Tela, regras = false, regra: number | null = null, aba?: 'retencao' | 'pontuacao') {
  abaDasRegras.value = aba ?? (comPontos.value ? 'pontuacao' : 'retencao')
  regrasAbertas.value = regras
  regraAberta.value = regra
  tela.value = destino
}
function irParaSpaceflow() {
  irPara_('spaceflow')
  nextTick(() => setTimeout(() => spaceflow.value?.abrirAtualizar?.(), 250))
}

const irPara = computed<DropdownMenuItem[][]>(() => {
  const a = t.value.andaime.telas
  return [
    [
      { label: a.tarefas, icon: 'i-lucide-clipboard-check', onSelect: () => irPara_('tarefas') },
    ],
    [
      { label: a.regras, icon: 'i-lucide-list-checks', disabled: !comBloqueio.value, onSelect: () => irPara_('tarefas', true, null, 'retencao') },
      { label: a.regra, icon: 'i-lucide-pencil', disabled: !comBloqueio.value, onSelect: () => irPara_('tarefas', true, 1, 'retencao') },
      { label: a.quadro, icon: 'i-lucide-columns-3', disabled: !comBloqueio.value, onSelect: () => irPara_('quadro') },
      { label: a.item, icon: 'i-lucide-file', disabled: !comBloqueio.value, onSelect: () => { irPara_('item'); abrirItem(4109, 'tarefas') } },
      { label: a.spaceflow, icon: 'i-lucide-workflow', disabled: !comBloqueio.value, onSelect: irParaSpaceflow },
    ],
    [
      { label: a.pontos, icon: 'i-lucide-gauge', disabled: !comPontos.value, onSelect: () => irPara_('tarefas', true, null, 'pontuacao') },
      { label: a.spaceflowPontos, icon: 'i-lucide-clipboard-plus', disabled: !comPontos.value, onSelect: () => irPara_('spaceflowPontos') },
    ],
  ]
})

const estados: EstadoDaLista[] = ['normal', 'carregando', 'erro', 'vazio']

/* Épico: cada um mostra só as telas dele; a tela que sai do épico escolhido volta para as Tarefas Rápidas. */
const epicos: Epico[] = ['pontos', 'bloqueio', 'ambos']
const telasDoBloqueio: Tela[] = ['quadro', 'item', 'spaceflow']
function trocarEpico(e: Epico) {
  epico.value = e
  if ((e === 'pontos' && telasDoBloqueio.includes(tela.value)) || (e === 'bloqueio' && tela.value === 'spaceflowPontos')) irPara_('tarefas')
}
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
        <NoCriarTarefa
          v-else-if="tela === 'spaceflowPontos'"
          key="spaceflowPontos"
          :t="tp"
          :regras-do-workspace="regrasDePontos"
          :com-regras-do-workspace="comPontos"
          @ver-regras="irPara_('tarefas', true, null, 'pontuacao')"
        />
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

        <USeparator orientation="vertical" class="mx-1 h-5" />
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.epico }}</span>
        <UButton
          v-for="e in epicos"
          :key="e"
          :label="t.andaime.epicos[e]"
          size="xs"
          :color="epico === e ? 'primary' : 'neutral'"
          :variant="epico === e ? 'solid' : 'subtle'"
          @click="trocarEpico(e)"
        />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.papel }}</span>
        <UButton :label="t.andaime.administra" size="xs" :color="administra ? 'primary' : 'neutral'" :variant="administra ? 'solid' : 'subtle'" @click="administra = true" />
        <UButton :label="t.andaime.membro" size="xs" :color="!administra ? 'primary' : 'neutral'" :variant="!administra ? 'solid' : 'subtle'" @click="administra = false" />
        <template v-if="tela === 'tarefas' && comPontos">
          <USeparator orientation="vertical" class="mx-1 h-5" />
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.calculos }}</span>
          <UButton
            v-for="e in (['com', 'sem', 'desligados'] as const)"
            :key="e"
            :label="t.andaime.estadosDosCalculos[e]"
            size="xs"
            :color="estadoDosCalculos === e ? 'primary' : 'neutral'"
            :variant="estadoDosCalculos === e ? 'solid' : 'subtle'"
            @click="definirCalculos(e)"
          />
        </template>
        <template v-if="tela === 'tarefas'">
          <USeparator orientation="vertical" class="mx-1 h-5" />
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.lista }}</span>
          <UButton
            v-for="e in estados"
            :key="e"
            :label="t.andaime.estados[e]"
            size="xs"
            :color="estadoDaLista === e ? 'primary' : 'neutral'"
            :variant="estadoDaLista === e ? 'solid' : 'subtle'"
            @click="estadoDaLista = e"
          />
        </template>

        <ControlesDePrototipo class="ml-auto" />

        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.porTras }}</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/regras-de-tarefas"
          />
        </span>
      </div>
    </div>
  </div>
</template>
