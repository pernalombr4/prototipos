<script setup lang="ts">
/**
 * Campo obrigatório por opção: onde e como o admin diz quais campos cada
 * opção do Status exige.
 *
 * Uma porta, 2 telas que se navegam por dentro (andaime "Ir para"):
 *   1. Campos de Demandas, com a gaveta do campo aberta: a seção nova
 *      "Quando é obrigatório" em Regras e Condições, abaixo de Validações
 *      Básicas com Obrigatório marcado (Motivo do cancelamento), e o
 *      resumo "Exige" nas opções do Status (aba Definição);
 *   2. o quadro de Demandas: o sinal na coluna, a janela "Mover para" ao
 *      soltar o cartão e no "Mover para", e o formulário do item.
 */
import type { Component } from 'vue'
import type { DropdownMenuItem } from '@nuxt/ui'
import { textos } from './textos'
import { categoria, workspace } from './mocks'
import { type Tela, useObrigatorioPorOpcao } from './estado'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import TelaCampos from './_TelaCampos.vue'
import TelaQuadro from './_TelaQuadro.vue'

import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'

definePageMeta({
  titulo: 'Campo obrigatório por opção',
  descricao: 'A regra mora no campo: com Obrigatório marcado em Validações Básicas, "Só em algumas opções" escolhe um campo de opções, como Status, e as opções que exigem o campo. O Status mostra o resumo "Exige", e o kanban pede o dado numa janela ao soltar o cartão.',
  status: 'em-revisao',
  atualizado: '2026-12-03',
  tela: 'Campos da categoria (gaveta do campo) e quadro kanban de itens',
})

const t = useTextos(textos)
useHead({ title: () => t.value.andaime.titulo })
const { tela, gaveta, aba, rotulo, cenario, aplicarCenario, restaurar } = useObrigatorioPorOpcao()

const telas: Record<Tela, Component> = { campos: TelaCampos, quadro: TelaQuadro }

const trilha = computed(() => {
  const c = t.value.casca
  return tela.value === 'campos'
    ? [workspace.name, c.configuracoes, c.dados, c.itens.estruturaCategorias, categoria.reference, c.campos].map(String)
    : [workspace.name, c.itens.categorias, categoria.reference].map(String)
})

/* ---------- andaime ---------- */

function irParaCampo(ref: string, a: '0' | '3') {
  tela.value = 'campos'
  gaveta.value = ref
  aba.value = a
}

const irPara = computed<DropdownMenuItem[][]>(() => [[
  { label: t.value.andaime.telas.motivo, icon: 'i-lucide-clipboard-pen', onSelect: () => irParaCampo('motivo_cancelamento', '3') },
  { label: t.value.andaime.telas.bloqueio, icon: 'i-lucide-clipboard-pen', onSelect: () => irParaCampo('motivo_bloqueio', '3') },
  { label: t.value.andaime.telas.status, icon: 'i-lucide-list', onSelect: () => irParaCampo('status', '0') },
  { label: t.value.andaime.telas.quadro, icon: 'i-lucide-columns-3', onSelect: () => { gaveta.value = null; tela.value = 'quadro' } },
]])

type Chave = 'conflito' | 'renomear' | 'remover'
const cenarios = computed(() => (['conflito', 'renomear', 'remover'] as Chave[]).map(k => ({ k, l: t.value.andaime.cenario[k] })))

function alternar(k: Chave) {
  cenario.value = { ...cenario.value, [k]: !cenario.value[k] }
  aplicarCenario()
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
        <component :is="telas[tela]" :key="tela" :t="t" />
      </Transition>
    </CascaDoEnspace>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-[60] border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-2.5">
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.prototipo }}</span>
        <UDropdownMenu :items="irPara" :content="{ side: 'top', align: 'start' }" :ui="{ content: 'w-80 z-[110]' }">
          <UButton :label="t.andaime.irPara" icon="i-lucide-map" trailing-icon="i-lucide-chevron-up" size="xs" color="neutral" variant="subtle" />
        </UDropdownMenu>

        <span class="mx-1 h-5 w-px bg-accented" aria-hidden="true" />
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.rotulo }}</span>
        <UTooltip v-for="(r, i) in t.andaime.rotulos" :key="r" :text="t.andaime.rotuloAjuda[i]">
          <UButton
            :label="r"
            size="xs"
            :color="rotulo === i ? 'primary' : 'neutral'"
            :variant="rotulo === i ? 'solid' : 'subtle'"
            class="transition-transform hover:-translate-y-0.5"
            @click="rotulo = i as 0 | 1 | 2"
          />
        </UTooltip>

        <span class="mx-1 h-5 w-px bg-accented" aria-hidden="true" />
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.cenarios }}</span>
        <UButton
          v-for="c in cenarios"
          :key="c.k"
          :label="c.l"
          size="xs"
          :icon="cenario[c.k] ? 'i-lucide-square-check' : 'i-lucide-square'"
          :color="cenario[c.k] ? 'warning' : 'neutral'"
          :variant="cenario[c.k] ? 'soft' : 'subtle'"
          @click="alternar(c.k)"
        />
        <UButton :label="t.andaime.cenario.restaurar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="restaurar" />

        <ControlesDePrototipo class="ml-auto" />

        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.porTras }}</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/campo-obrigatorio-por-opcao"
          />
        </span>
      </div>
    </div>
  </div>
</template>
