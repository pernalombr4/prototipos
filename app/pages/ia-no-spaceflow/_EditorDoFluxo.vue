<script setup lang="ts">
/**
 * O editor do fluxo, copiado do develop (print dev-03, 2026-12-05): a barra de ícones à esquerda (dados do fluxo,
 * etiquetas, gatilhos, agendamentos), o painel do fluxo, as abas, o paginador "1/5", Salvar, o botão de adicionar nó
 * e o botão flutuante do Beni sobre o minimapa (achado de passagem: ele cobre o minimapa; fica como está).
 *
 * PROPOSTA, e só isto:
 *  - o selo Desligado no fluxo novo, e "Criado com o Beni" quando foi o Beni que montou;
 *  - "Explicar com o Beni" no menu ⋮ do painel do fluxo;
 *  - "Pedir ao Beni" na barra das abas, com brilho e faísca no hover;
 *  - o ponto de "Alterações não salvas" no Salvar;
 *  - o chat do Beni encaixado à direita, com o canvas à vista (slot `beni`).
 */
import type { Textos } from './textos'
import AvatarDoBeni from './_AvatarDoBeni.vue'

const props = defineProps<{
  t: Textos
  nome: string
  numero: number
  versao: string
  ativo: boolean
  criadoComBeni: boolean
  gatilho: string
  /** Criado agora (fluxo novo) ou há dias. */
  novo: boolean
  naoSalvo: boolean
  beniAberto: boolean
  soLeitura: boolean
}>()
const emit = defineEmits<{
  alternarAtivo: [valor: boolean]
  explicar: []
  salvar: []
  abrirBeni: []
  paleta: []
}>()
const aba = defineModel<'editor' | 'execucoes'>('aba', { default: 'editor' })
const painelAberto = defineModel<boolean>('painel', { default: true })

const f = computed(() => props.t.fluxo)
const menu = computed(() => [[
  { label: f.value.menu.explicar, icon: 'i-lucide-sparkles', onSelect: () => emit('explicar') },
  { label: f.value.menu.duplicar, icon: 'i-lucide-copy' },
  { label: f.value.menu.excluir, icon: 'i-lucide-trash-2', color: 'error' as const },
]])
const trilho = computed(() => [
  { icone: 'i-lucide-file', rotulo: props.t.editor.painel.fluxo, ativo: true },
  { icone: 'i-lucide-tag', rotulo: props.t.editor.painel.etiquetas },
  { icone: 'i-lucide-zap', rotulo: props.t.editor.painel.gatilhos },
  { icone: 'i-lucide-calendar-plus', rotulo: props.t.editor.painel.agendamentos },
])
</script>

<template>
  <div class="flex min-h-0 flex-1">
    <!-- Barra de ícones (cópia do develop) -->
    <nav class="flex w-12 shrink-0 flex-col items-center gap-1 border-r border-default py-2">
      <UTooltip v-for="(r, i) in trilho" :key="r.icone" :text="r.rotulo" :content="{ side: 'right' }">
        <UButton
          :icon="r.icone"
          color="neutral"
          :variant="i === 0 && painelAberto ? 'soft' : 'ghost'"
          size="sm"
          :class="i === 0 ? 'rounded-full' : ''"
          :aria-label="r.rotulo"
          :aria-pressed="i === 0 ? painelAberto : undefined"
          @click="i === 0 && (painelAberto = !painelAberto)"
        />
      </UTooltip>
    </nav>

    <!-- Painel do fluxo (cópia do develop; os selos Desligado e Criado com o Beni são proposta) -->
    <Transition enter-active-class="transition-[opacity,transform] duration-200 ease-out" enter-from-class="-translate-x-2 opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
      <aside v-if="painelAberto" class="hidden w-56 shrink-0 flex-col border-r border-default bg-default md:flex" :aria-label="t.editor.painel.fluxo">
        <div class="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-3 text-xs">
          <div class="flex items-start gap-2">
            <span class="flex size-10 shrink-0 items-center justify-center rounded-full border border-default text-muted">
              <UIcon name="i-lucide-file" class="size-5" />
            </span>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-semibold leading-tight text-highlighted">{{ nome }}</p>
              <p class="mt-0.5 font-mono text-muted">{{ versao }}</p>
              <div class="mt-1 flex flex-wrap gap-1">
                <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="scale-90 opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                  <UBadge v-if="ativo" key="a" color="success" variant="outline" size="sm" icon="i-lucide-circle-check">{{ f.ativo }}</UBadge>
                  <UBadge v-else key="d" color="neutral" variant="outline" size="sm" icon="i-lucide-circle-pause">{{ f.desligado }}</UBadge>
                </Transition>
                <UBadge v-if="criadoComBeni" color="primary" variant="subtle" size="sm" icon="i-lucide-sparkles">{{ f.criadoComBeni }}</UBadge>
              </div>
            </div>
            <UDropdownMenu :items="menu" :content="{ align: 'start' }">
              <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="f.mais" />
            </UDropdownMenu>
          </div>

          <div class="space-y-1.5">
            <p class="font-semibold tracking-wider text-muted">• {{ f.controle }}</p>
            <div class="flex items-center gap-2 rounded-md border border-default px-2 py-1.5">
              <UIcon :name="ativo ? 'i-lucide-circle-check' : 'i-lucide-circle-pause'" class="size-3.5" :class="ativo ? 'text-success' : 'text-muted'" />
              <span class="flex-1 text-sm text-default">{{ ativo ? f.ativo : f.desligado }}</span>
              <USwitch :model-value="ativo" size="sm" :disabled="soLeitura" :aria-label="f.ativo" @update:model-value="v => emit('alternarAtivo', !!v)" />
            </div>
          </div>

          <div class="space-y-1.5">
            <p class="font-semibold tracking-wider text-muted">• {{ f.identificacao }}</p>
            <div class="rounded-md border border-default px-2 py-1.5">
              <p class="text-[10px] tracking-wider text-muted">{{ f.referencia }}</p>
              <p class="text-sm font-medium text-default">{{ numero }}</p>
            </div>
          </div>

          <div class="space-y-1.5">
            <p class="font-semibold tracking-wider text-muted">• {{ f.detalhes }}</p>
            <div class="rounded-md border border-default px-2 py-1.5">
              <p class="text-[10px] tracking-wider text-muted">{{ f.gatilho }}</p>
              <p class="text-sm font-medium text-default">{{ f.gatilhos[gatilho] ?? gatilho }}</p>
            </div>
          </div>

          <div class="space-y-1.5">
            <p class="font-semibold tracking-wider text-muted">• {{ f.historico }}</p>
            <div class="divide-y divide-(--ui-border) rounded-md border border-default">
              <div class="px-2 py-1.5">
                <p class="text-[10px] tracking-wider text-muted">{{ f.criadoEm }}</p>
                <p class="text-sm font-medium text-default">{{ novo ? f.agora : f.haDias(12) }}</p>
              </div>
              <div class="px-2 py-1.5">
                <p class="text-[10px] tracking-wider text-muted">{{ f.atualizadoEm }}</p>
                <p class="text-sm font-medium text-default">{{ novo || naoSalvo ? f.agora : f.haDias(2) }}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </Transition>

    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Abas do editor (cópia do develop; "Pedir ao Beni" e o ponto do Salvar são proposta) -->
      <div class="flex h-11 shrink-0 items-center gap-1 border-b border-default px-3">
        <UButton icon="i-lucide-git-fork" :label="t.editor.abas.editor" :color="aba === 'editor' ? 'primary' : 'neutral'" variant="ghost" size="xs" @click="aba = 'editor'" />
        <UButton icon="i-lucide-play" :label="t.editor.abas.execucoes" :color="aba === 'execucoes' ? 'primary' : 'neutral'" variant="ghost" size="xs" @click="aba = 'execucoes'" />
        <UButton icon="i-lucide-history" :label="t.editor.abas.versoes" color="neutral" variant="ghost" size="xs" class="hidden lg:inline-flex" />
        <UButton icon="i-lucide-message-circle" :label="t.editor.abas.comentarios" color="neutral" variant="ghost" size="xs" class="hidden lg:inline-flex" />
        <UButton icon="i-lucide-scroll-text" :label="t.editor.abas.logs" color="neutral" variant="ghost" size="xs" class="hidden lg:inline-flex" />

        <!-- PROPOSTA: no hover, um brilho atravessa o botão e a faísca gira (parado com movimento reduzido) -->
        <UButton
          color="primary"
          :variant="beniAberto ? 'soft' : 'outline'"
          size="xs"
          class="group relative ml-auto overflow-hidden"
          :aria-pressed="beniAberto"
          @click="emit('abrirBeni')"
        >
          <UIcon name="i-lucide-sparkles" class="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-[20deg] motion-safe:group-hover:scale-125" />
          <span>{{ t.editor.pedirAoBeni }}</span>
          <span aria-hidden="true" class="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-primary/25 to-transparent opacity-0 group-hover:opacity-100 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:translate-x-[300%]" />
        </UButton>
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <UButton icon="i-lucide-chevron-left" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.anterior" />
        <span class="text-xs text-muted">1/5</span>
        <UButton icon="i-lucide-chevron-right" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.proximo" />
        <UTooltip :text="naoSalvo ? t.editor.naoSalvo : t.editor.salvar">
          <UChip :show="naoSalvo" color="warning" size="sm" inset>
            <UButton icon="i-lucide-save" color="neutral" variant="ghost" size="xs" :disabled="soLeitura" :aria-label="naoSalvo ? `${t.editor.salvar}: ${t.editor.naoSalvo}` : t.editor.salvar" @click="emit('salvar')" />
          </UChip>
        </UTooltip>
      </div>

      <div class="flex min-h-0 flex-1">
        <div class="relative flex min-h-0 min-w-0 flex-1">
          <slot v-if="aba === 'execucoes'" name="execucoes" />
          <template v-else>
            <slot />
            <!-- Adicionar nó (cópia do develop) -->
            <UTooltip :text="t.editor.adicionarNo">
              <UButton icon="i-lucide-blocks" size="lg" class="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full" :aria-label="t.editor.adicionarNo" @click="emit('paleta')" />
            </UTooltip>
            <!-- Botão flutuante do Beni (cópia do develop, por cima do minimapa): o do EnAiChatsSharedFloat, o Beni de
                 64 px com sombra e sem contorno, que cresce no hover. Aqui ele abre o chat encaixado. -->
            <Transition enter-active-class="transition duration-200" enter-from-class="scale-75 opacity-0" leave-active-class="transition duration-100" leave-to-class="scale-75 opacity-0">
              <UTooltip v-if="!beniAberto" :text="t.editor.abrirBeni">
                <button
                  type="button"
                  class="absolute bottom-10 right-10 z-20 block cursor-pointer drop-shadow-lg transition-transform hover:scale-105 active:scale-95 focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  :aria-label="t.editor.abrirBeni"
                  @click="emit('abrirBeni')"
                >
                  <AvatarDoBeni tamanho="lg" />
                </button>
              </UTooltip>
            </Transition>
          </template>
        </div>
        <slot name="beni" />
      </div>
    </div>
  </div>
</template>
