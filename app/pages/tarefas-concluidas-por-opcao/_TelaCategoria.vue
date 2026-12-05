<script setup lang="ts">
/**
 * Configurações › Dados › Categorias › Demandas: a página da categoria, com os cartões de configuração.
 *
 * CÓPIA do develop (2026-12-05, print develop-03, categoria "leve" do workspace de exploração): o
 * cabeçalho com voltar e o nome, e os 11 cartões em 4 colunas, na ordem do develop, cada um com
 * ícone, título, descrição e o botão de seta que abre a seção.
 *
 * PROPOSTA, e só ela: o 12º cartão, "Regras de Tarefas", no espaço vazio da 3ª linha, depois de
 * Status. Os outros cartões não mudam de lugar.
 */
import type { Textos } from './textos'
import { useTarefasPorOpcao } from './estado'

const props = defineProps<{ t: Textos }>()
const { tela } = useTarefasPorOpcao()
const toast = useToast()

const CARTOES: { chave: string, icone: string }[] = [
  { chave: 'campos', icone: 'i-lucide-text-cursor-input' },
  { chave: 'formularios', icone: 'i-lucide-table-properties' },
  { chave: 'fluxos', icone: 'i-lucide-workflow' },
  { chave: 'pastas', icone: 'i-lucide-folder' },
  { chave: 'relatorios', icone: 'i-lucide-chart-line' },
  { chave: 'condicionais', icone: 'i-lucide-list-filter' },
  { chave: 'templates', icone: 'i-lucide-file-text' },
  { chave: 'notificacoes', icone: 'i-lucide-bell' },
  { chave: 'responsabilidade', icone: 'i-lucide-shield-user' },
  { chave: 'execucoes', icone: 'i-lucide-calendar' },
  { chave: 'status', icone: 'i-lucide-tag' },
  { chave: 'regrasDeTarefas', icone: 'i-lucide-list-checks' },
]

function abrir(chave: string) {
  if (chave === 'regrasDeTarefas') tela.value = 'regras'
  else toast.add({ title: props.t.casca.foraDoPrototipo, icon: 'i-lucide-info', color: 'neutral' })
}
</script>

<template>
  <div class="px-6 py-5">
    <!-- Cabeçalho (cópia) -->
    <div class="mb-5 flex items-center gap-3">
      <UButton icon="i-lucide-arrow-left" color="primary" variant="ghost" :aria-label="t.casca.voltar" />
      <h1 class="text-2xl font-bold text-highlighted">{{ t.categoria.titulo }}</h1>
    </div>

    <!-- Cartões (cópia; o 12º é a proposta) -->
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <div
        v-for="(c, i) in CARTOES"
        :key="c.chave"
        class="flex animate-[entrada_.3s_ease-out_both] flex-col rounded-lg border border-default bg-default transition-shadow hover:shadow-sm"
        :style="{ animationDelay: `${i * 25}ms` }"
      >
        <div class="flex items-center gap-3 border-b border-default px-4 py-3">
          <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-elevated">
            <UIcon :name="c.icone" class="size-4 text-toned" />
          </span>
          <span class="text-sm font-semibold text-highlighted">{{ t.categoria.cartoes[c.chave]![0] }}</span>
        </div>
        <p class="min-h-18 flex-1 px-4 py-4 text-sm text-default">{{ t.categoria.cartoes[c.chave]![1] }}</p>
        <div class="border-t border-default px-4 py-2.5">
          <UButton
            icon="i-lucide-arrow-right"
            color="neutral"
            variant="soft"
            size="sm"
            :aria-label="`${t.categoria.acessar}: ${t.categoria.cartoes[c.chave]![0]}`"
            @click="abrir(c.chave)"
          />
        </div>
      </div>
    </div>
  </div>
</template>
