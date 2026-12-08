<script setup lang="ts">
/**
 * Distribuição de tarefas por grupo: o sistema sorteia o responsável entre os membros ativos de um grupo de
 * membros do workspace, com a mesma quantidade para todos (diferença de no máximo 1 tarefa).
 *
 * Uma porta, 2 telas que se navegam por dentro (menu lateral e andaime "Ir para"):
 *   1. Tarefas › Rápidas: o atalho "N sem responsável", a seleção na tabela e a janela Distribuir (caso 1);
 *   2. o Spaceflow, nó "Analisar embargos": "Atribuir a" com os grupos e a distribuição deste nó (caso 2).
 * A regra é uma só (`distribuicao.ts`) e as 2 telas a usam.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import { textos } from './textos'
import { ID_DO_FLUXO, workspace } from './mocks'
import { type EstadoDaLista, useDistribuicao } from './estado'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import TelaTarefasRapidas from './_TelaTarefasRapidas.vue'
import TelaSpaceflow from './_TelaSpaceflow.vue'

import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'

definePageMeta({
  titulo: 'Distribuição de tarefas por grupo',
  descricao: 'O sistema sorteia o responsável entre os membros ativos de um grupo, com a mesma quantidade para todos. Pelo botão, nas Tarefas Rápidas (atalho das tarefas sem responsável, seleção na tabela e janela com prévia), e no fluxo, no "Atribuir a" do nó de tarefa do Spaceflow.',
  status: 'em-revisao',
  atualizado: '2026-12-07',
  tela: 'Tarefas Rápidas com a janela Distribuir e o nó de tarefa do Spaceflow',
})

const t = useTextos(textos)
useHead({ title: () => t.value.andaime.titulo })
const toast = useToast()
const { tela, estadoDaLista, distribuirAberto, noAberto, simular, restaurar } = useDistribuicao()
const visao = useState<'rapidas' | 'tabela'>('dist-visao', () => 'rapidas')
const soSemDono = useState('dist-so-sem-dono', () => false)

const trilha = computed(() => {
  const c = t.value.casca
  if (tela.value === 'spaceflow') return [workspace.name, c.configuracoes, c.dados, c.itens.spaceflows!, ID_DO_FLUXO]
  return [workspace.name, c.itens.tarefas!, c.itens.rapidas!]
})

function irPara(destino: 'tarefas' | 'semDono' | 'distribuir' | 'spaceflow' | 'no') {
  distribuirAberto.value = false
  noAberto.value = false
  estadoDaLista.value = 'normal'
  if (destino === 'spaceflow' || destino === 'no') {
    tela.value = 'spaceflow'
    if (destino === 'no') nextTick(() => setTimeout(() => { noAberto.value = true }, 200))
    return
  }
  tela.value = 'tarefas'
  soSemDono.value = destino !== 'tarefas'
  if (destino === 'distribuir') nextTick(() => setTimeout(() => { distribuirAberto.value = true }, 200))
}

const itensIrPara = computed<DropdownMenuItem[][]>(() => {
  const a = t.value.andaime.telas
  return [
    [
      { label: a.tarefas, icon: 'i-lucide-clipboard-check', onSelect: () => irPara('tarefas') },
      { label: a.semDono, icon: 'i-lucide-user-round-x', onSelect: () => irPara('semDono') },
      { label: a.distribuir, icon: 'i-lucide-shuffle', onSelect: () => irPara('distribuir') },
    ],
    [
      { label: a.spaceflow, icon: 'i-lucide-workflow', onSelect: () => irPara('spaceflow') },
      { label: a.no, icon: 'i-lucide-clipboard-plus', onSelect: () => irPara('no') },
    ],
  ]
})

const estados: EstadoDaLista[] = ['normal', 'carregando', 'erro', 'vazio']

function simularExecucao(n: number) {
  simular(n)
  toast.add({ title: t.value.andaime.simulou(n), icon: 'i-lucide-play', color: 'neutral' })
}
function voltarAoComeco() {
  restaurar()
  visao.value = 'rapidas'
  soSemDono.value = false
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
        <TelaSpaceflow v-if="tela === 'spaceflow'" key="spaceflow" :t="t" />
        <TelaTarefasRapidas v-else key="tarefas" :t="t" />
      </Transition>
    </CascaDoEnspace>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-[60] border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-2.5">
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.prototipo }}</span>
        <UDropdownMenu :items="itensIrPara" :content="{ side: 'top', align: 'start' }" :ui="{ content: 'w-72 z-[110]' }">
          <UButton :label="t.andaime.irPara" icon="i-lucide-map" trailing-icon="i-lucide-chevron-up" size="xs" color="neutral" variant="subtle" />
        </UDropdownMenu>
        <UButton :label="t.andaime.restaurar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="voltarAoComeco" />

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

        <USeparator orientation="vertical" class="mx-1 h-5" />
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.simular }}</span>
        <UButton :label="t.andaime.simular1" icon="i-lucide-play" size="xs" color="neutral" variant="subtle" @click="simularExecucao(1)" />
        <UButton :label="t.andaime.simular20" icon="i-lucide-fast-forward" size="xs" color="neutral" variant="subtle" @click="simularExecucao(20)" />

        <ControlesDePrototipo class="ml-auto" />

        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.porTras }}</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/distribuicao-de-tarefas"
          />
        </span>
      </div>
    </div>
  </div>
</template>
