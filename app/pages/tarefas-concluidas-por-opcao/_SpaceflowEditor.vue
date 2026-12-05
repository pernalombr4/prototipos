<script setup lang="ts">
/**
 * Cópia do develop via protótipo `nos-de-dados-do-spaceflow` (`_EditorDoSpaceflow.vue`, versão "Como é hoje", print
 * dev-01), em 2026-12-05. NADA AQUI É PROPOSTA.
 *
 * O editor do Spaceflow: painel do fluxo à esquerda (nome, versão, Ativo, CONTROLE, IDENTIFICAÇÃO, DETALHES e
 * HISTÓRICO), as abas (só Editor responde), a área de montagem e a paleta "Nós Disponíveis".
 * Ficou de fora tudo o que era proposta do vizinho: FUSO DO FLUXO, a seção EXECUÇÃO, a aba Execuções funcionando,
 * o Iterador ativo e o nó Operações de tarefas na paleta.
 */
import type { PainelDoSpaceflow } from './mocksSpaceflow'
import type { Textos } from './textosSpaceflow'
import { DESENHO, REFERENCIA_DO_FLUXO, VERSAO_DO_FLUXO } from './mocksSpaceflow'
import SpaceflowArea from './_SpaceflowArea.vue'

const props = defineProps<{ t: Textos }>()
const emit = defineEmits<{ abrir: [painel: PainelDoSpaceflow] }>()

const paletaAberta = ref(false)
const painelRecolhido = ref(false)

/* ---------- paleta (como no develop) ---------- */
const grupos = computed(() => {
  const g = props.t.paleta.grupos
  return [
    { chave: 'triggers', nome: g.triggers, n: 1, icone: 'i-lucide-zap', cor: 'bg-sky-400' },
    { chave: 'acoes', nome: g.acoes, n: 6, icone: 'i-lucide-play', cor: 'bg-blue-800' },
    { chave: 'ia', nome: g.ia, n: 4, icone: 'i-lucide-sparkles', cor: 'bg-emerald-300' },
    { chave: 'logica', nome: g.logica, n: 8, icone: 'i-lucide-git-fork', cor: 'bg-amber-500' },
    { chave: 'documentacao', nome: g.documentacao, n: 1, icone: 'i-lucide-file-text', cor: 'bg-teal-400' },
    { chave: 'integracoes', nome: g.integracoes, n: 2, icone: 'i-lucide-blend', cor: 'bg-cyan-400' },
  ]
})
const grupoAberto = ref<string[]>(['acoes'])
function alternar(chave: string) {
  grupoAberto.value = grupoAberto.value.includes(chave) ? grupoAberto.value.filter(x => x !== chave) : [...grupoAberto.value, chave]
}
const busca = ref('')

interface ItemDaPaleta { chave: string, icone: string, emBreve?: boolean }
const itens: Record<string, ItemDaPaleta[]> = {
  acoes: [
    { chave: 'formulario', icone: 'i-lucide-clipboard-list' },
    { chave: 'aprovacao', icone: 'i-lucide-thumbs-up' },
    { chave: 'tarefa', icone: 'i-lucide-square-check' },
    { chave: 'email', icone: 'i-lucide-mail' },
    { chave: 'crud', icone: 'i-lucide-database' },
    { chave: 'comparacao', icone: 'i-lucide-git-compare' },
  ],
  logica: [
    { chave: 'condicionais', icone: 'i-lucide-split' },
    { chave: 'rotas', icone: 'i-lucide-route' },
    { chave: 'mesclar', icone: 'i-lucide-merge' },
    { chave: 'atraso', icone: 'i-lucide-clock' },
    { chave: 'fim', icone: 'i-lucide-circle-dot' },
    { chave: 'loop', icone: 'i-lucide-repeat-2', emBreve: true },
    { chave: 'iterador', icone: 'i-lucide-list', emBreve: true },
    { chave: 'agregador', icone: 'i-lucide-layers', emBreve: true },
  ],
}
function visiveis(chave: string) {
  const f = busca.value.trim().toLowerCase()
  return (itens[chave] ?? []).filter(i => !f || props.t.paleta.nos[i.chave]!.t.toLowerCase().includes(f))
}
</script>

<template>
  <div class="flex min-h-0 flex-1">
    <!-- Painel do fluxo (cópia do develop) -->
    <aside
      class="relative hidden shrink-0 flex-col border-r border-default bg-default transition-[width] duration-200 md:flex"
      :class="painelRecolhido ? 'w-0' : 'w-60'"
    >
      <div v-if="!painelRecolhido" class="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-3 text-xs">
        <div class="flex items-start gap-2">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full border border-default text-muted">
            <UIcon name="i-lucide-file" class="size-5" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold leading-tight text-highlighted">{{ t.fluxo.nome }}</p>
            <p class="mt-0.5 font-mono text-muted">{{ VERSAO_DO_FLUXO }}</p>
            <UBadge color="success" variant="outline" size="sm" icon="i-lucide-circle-check" class="mt-1">{{ t.fluxo.ativo }}</UBadge>
          </div>
          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.mais" />
        </div>

        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.fluxo.controle }}</p>
          <div class="flex items-center gap-2 rounded-md border border-default px-2 py-1.5">
            <UIcon name="i-lucide-circle-check" class="size-3.5 text-success" />
            <span class="flex-1 text-sm text-default">{{ t.fluxo.ativo }}</span>
            <USwitch :model-value="true" size="sm" :aria-label="t.fluxo.ativo" />
          </div>
        </div>

        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.fluxo.identificacao }}</p>
          <div class="rounded-md border border-default px-2 py-1.5">
            <p class="text-[10px] tracking-wider text-muted">{{ t.fluxo.referencia }}</p>
            <p class="break-all text-sm font-medium text-default">{{ REFERENCIA_DO_FLUXO }}</p>
          </div>
        </div>

        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.fluxo.detalhes }}</p>
          <div class="rounded-md border border-default px-2 py-1.5">
            <p class="text-[10px] tracking-wider text-muted">{{ t.fluxo.gatilho }}</p>
            <p class="text-sm font-medium text-default">{{ t.fluxo.tipoDoGatilho }}</p>
          </div>
        </div>

        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.fluxo.historico }}</p>
          <div class="divide-y divide-(--ui-border) rounded-md border border-default">
            <div class="px-2 py-1.5">
              <p class="text-[10px] tracking-wider text-muted">{{ t.fluxo.criadoEm }}</p>
              <p class="text-sm font-medium text-default">{{ t.fluxo.haDias(41) }}</p>
            </div>
            <div class="px-2 py-1.5">
              <p class="text-[10px] tracking-wider text-muted">{{ t.fluxo.atualizadoEm }}</p>
              <p class="text-sm font-medium text-default">{{ t.fluxo.haDias(3) }}</p>
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        class="absolute -right-3 top-1/2 z-10 flex size-6 items-center justify-center rounded-full border border-default bg-default text-muted shadow-sm transition-colors hover:text-highlighted"
        :aria-label="painelRecolhido ? t.editor.abrirPainel : t.editor.recolherPainel"
        @click="painelRecolhido = !painelRecolhido"
      >
        <UIcon :name="painelRecolhido ? 'i-lucide-chevron-right' : 'i-lucide-chevron-left'" class="size-3.5" />
      </button>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Abas do editor (cópia do develop; só Editor responde) -->
      <div class="flex h-11 shrink-0 items-center gap-1 border-b border-default px-3">
        <UButton icon="i-lucide-git-fork" :label="t.editor.abas.editor" color="primary" variant="ghost" size="xs" />
        <UButton icon="i-lucide-play" :label="t.editor.abas.execucoes" color="neutral" variant="ghost" size="xs" />
        <UButton icon="i-lucide-history" :label="t.editor.abas.versoes" color="neutral" variant="ghost" size="xs" />
        <UButton icon="i-lucide-message-circle" :label="t.editor.abas.comentarios" color="neutral" variant="ghost" size="xs" />
        <UButton icon="i-lucide-scroll-text" :label="t.editor.abas.logs" color="neutral" variant="ghost" size="xs" />
        <UButton icon="i-lucide-save" color="neutral" variant="ghost" size="xs" class="ml-auto" :aria-label="t.editor.salvar" />
      </div>

      <div class="relative flex min-h-0 flex-1">
        <SpaceflowArea :t="t" :desenho="DESENHO" :nomes="t.fluxoExemplo" :zoom-inicial="0.85" @abrir="p => emit('abrir', p)" />

        <!-- Abre a paleta de nós (cópia do develop) -->
        <UTooltip v-if="!paletaAberta" :text="t.editor.adicionarNo">
          <UButton icon="i-lucide-blocks" color="primary" size="lg" class="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full" :aria-label="t.editor.adicionarNo" @click="paletaAberta = true" />
        </UTooltip>

        <!-- Paleta "Nós Disponíveis" (cópia do develop, print dev-01) -->
        <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="translate-x-6 opacity-0" leave-active-class="transition duration-150" leave-to-class="translate-x-6 opacity-0">
          <aside v-if="paletaAberta" class="absolute inset-y-0 right-0 z-20 flex w-80 flex-col border-l border-default bg-default shadow-lg" :aria-label="t.paleta.titulo">
            <div class="flex items-start gap-2 px-4 pt-4">
              <UIcon name="i-lucide-layout-grid" class="mt-0.5 size-5 text-primary" />
              <h3 class="flex-1 text-base font-semibold text-highlighted">{{ t.paleta.titulo }}</h3>
              <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.paleta.fechar" @click="paletaAberta = false" />
            </div>
            <p class="px-4 pt-2 text-xs text-muted">{{ t.paleta.descricao }}</p>
            <div class="px-4 pb-3 pt-3">
              <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.paleta.pesquisar" size="sm" class="w-44" />
            </div>
            <div class="min-h-0 flex-1 overflow-y-auto border-t border-default">
              <div v-for="g in grupos" :key="g.chave" class="border-b border-default">
                <button type="button" class="relative flex w-full items-center gap-2 px-4 py-2.5 text-left transition-colors hover:bg-elevated" :aria-expanded="grupoAberto.includes(g.chave)" @click="alternar(g.chave)">
                  <span class="absolute inset-y-0 left-0 w-1" :class="g.cor" />
                  <UIcon :name="g.icone" class="size-4 text-muted" />
                  <span class="text-sm font-semibold text-highlighted">{{ g.nome }}</span>
                  <UBadge color="neutral" variant="outline" size="sm">{{ g.n }}</UBadge>
                  <UIcon :name="grupoAberto.includes(g.chave) ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="ml-auto size-4 text-muted" />
                </button>
                <div v-if="grupoAberto.includes(g.chave) && itens[g.chave]" class="space-y-0.5 px-3 pb-3">
                  <template v-for="i in visiveis(g.chave)" :key="i.chave">
                    <!-- Em Breve: inativo -->
                    <div v-if="i.emBreve" class="flex cursor-not-allowed items-start gap-3 rounded-md px-3 py-2 opacity-50">
                      <UIcon :name="i.icone" class="mt-1 size-4 text-muted" />
                      <span class="min-w-0">
                        <span class="flex items-center gap-1.5 text-sm font-medium text-highlighted">
                          {{ t.paleta.nos[i.chave]!.t }}
                          <span class="rounded border border-default px-1 text-[10px] font-normal text-muted">{{ t.paleta.emBreve }}</span>
                        </span>
                        <span class="block text-xs text-muted">{{ t.paleta.nos[i.chave]!.d }}</span>
                      </span>
                    </div>
                    <div v-else class="flex cursor-grab items-start gap-3 rounded-md px-3 py-2 transition-colors hover:bg-elevated">
                      <UIcon :name="i.icone" class="mt-1 size-4 text-primary" />
                      <span class="min-w-0">
                        <span class="block text-sm font-medium text-highlighted">{{ t.paleta.nos[i.chave]!.t }}</span>
                        <span class="block text-xs text-muted">{{ t.paleta.nos[i.chave]!.d }}</span>
                      </span>
                    </div>
                  </template>
                </div>
              </div>
            </div>
            <p class="flex gap-2 border-t border-default px-4 py-3 text-xs text-muted">
              <UIcon name="i-lucide-lightbulb" class="size-4 shrink-0 text-warning" />
              <span><strong class="text-highlighted">{{ t.paleta.dica }}</strong> {{ t.paleta.dicaTexto }}</span>
            </p>
          </aside>
        </Transition>
      </div>
    </div>
  </div>
</template>
