<script setup lang="ts">
/**
 * O painel do plugin do ENSPACE dentro do Word.
 *
 * ⚠️ NADA AQUI É PROPOSTA, salvo a barra do documento no pé ("Chancelar" e "Salvar em um item") e a camada que ela
 * abre. O resto é
 * a casca do painel como ele é
 * hoje, copiada dos prints do tutorial do Word Plugin na doc (`en-docs`, Word › Assistentes de IA e playbooks e
 * Templates e blocos inteligentes, prints do Tango vistos em 05/12/2026; prints `hoje-01` a `hoje-03`):
 * - barra do painel do Office: "Enspace", "..." e fechar;
 * - linha do workspace: voltar (troca de workspace), ícone e nome do workspace, bandeira do idioma e menu;
 * - abas "Assistentes (IA)", "Templates" e "Tarefas", cada uma com o "?" (a aba Tarefas foi informada pela redatora em
 *   07/12/2026; não há print nem doc dela, então o conteúdo não foi copiado);
 * - Assistentes: "Conversa com IA" com o total, busca, cards ou lista, "Gerenciar Agentes" com "Abrir",
 *   "AGENTES ENSPACE" e o card do agente;
 * - Templates: total, busca, filtro de categoria "Todas", "Criar Template do Documento", o aviso "Atenção ao
 *   conteúdo" e os cards de template.
 *
 * Cor: o plugin de hoje usa o azul do produto como primária; aqui vale a primária do tema dos protótipos, como em
 * todas as cascas deste repositório. A bandeira troca o idioma do painel, como no plugin.
 */
import type { Textos } from './textos'
import type { Modo } from './_ChancelarOuSalvar.vue'

export type Aba = 'assistentes' | 'templates' | 'tarefas'

const props = defineProps<{
  t: Textos
  workspace: string
  /** Nome do documento aberto no Word e total de páginas, na barra do pé. */
  documento: string
  paginas: string
  /** Sem a barra do documento: como é hoje. */
  comSalvar: boolean
}>()

defineEmits<{ fechar: [] }>()

const aba = defineModel<Aba>('aba', { required: true })
/** A camada aberta por cima das abas: Chancelar ou Salvar em um item. */
const camada = defineModel<Modo | null>('camada', { required: true })
const idioma = useIdioma()

const bandeiras = { 'pt-BR': 'i-circle-flags-br', 'en': 'i-circle-flags-us', 'es': 'i-circle-flags-es' } as const
function trocarIdioma() {
  const ordem = ['pt-BR', 'en', 'es'] as const
  idioma.value = ordem[(ordem.indexOf(idioma.value) + 1) % ordem.length]!
}

const abas = computed(() => [
  { value: 'assistentes', label: props.t.painel.abas.assistentes, slot: 'assistentes' as const },
  { value: 'templates', label: props.t.painel.abas.templates, slot: 'templates' as const },
  { value: 'tarefas', label: props.t.painel.abas.tarefas, slot: 'tarefas' as const },
])

const emCards = ref(true)
</script>

<template>
  <aside class="flex w-[340px] shrink-0 flex-col border-l border-default bg-default" :aria-label="t.painel.titulo">
    <!-- barra do painel do Office -->
    <div class="flex h-10 shrink-0 items-center gap-1 px-3">
      <span class="text-sm font-medium text-highlighted">{{ t.painel.titulo }}</span>
      <UButton icon="i-lucide-ellipsis" size="xs" color="neutral" variant="ghost" class="ml-auto" :aria-label="t.painel.maisOpcoes" />
      <UButton icon="i-lucide-x" size="xs" color="neutral" variant="ghost" :aria-label="t.painel.fechar" @click="$emit('fechar')" />
    </div>

    <!-- workspace -->
    <div class="flex h-14 shrink-0 items-center gap-2 border-b border-default px-2">
      <UButton icon="i-lucide-chevron-left" size="xs" color="neutral" variant="ghost" :aria-label="t.painel.trocarWorkspace" />
      <span class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-inverted">
        <UIcon name="i-lucide-landmark" class="size-5" />
      </span>
      <span class="min-w-0 flex-1 truncate text-base font-semibold text-highlighted">{{ workspace }}</span>
      <UTooltip :text="t.painel.idioma">
        <button
          type="button"
          class="flex size-7 items-center justify-center rounded-full ring-2 ring-success/60 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-primary"
          :aria-label="t.painel.idioma"
          @click="trocarIdioma"
        >
          <UIcon :name="bandeiras[idioma]" class="size-6" />
        </button>
      </UTooltip>
      <UButton icon="i-lucide-ellipsis-vertical" size="xs" color="neutral" variant="ghost" :aria-label="t.painel.menu" />
    </div>

    <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-x-3" leave-active-class="transition duration-150 ease-in" leave-to-class="opacity-0 -translate-x-3">
    <!-- PROPOSTA: a camada Chancelar ou Salvar em um item, por cima das abas -->
    <section v-if="comSalvar && camada" key="camada" class="flex min-h-0 flex-1 flex-col" :aria-label="t.painel.titulos[camada]">
      <div class="flex h-11 shrink-0 items-center gap-1 border-b border-default px-2">
        <UButton icon="i-lucide-arrow-left" :label="t.painel.voltar" size="xs" color="neutral" variant="ghost" @click="camada = null" />
        <span class="mx-1 h-4 w-px bg-(--ui-border)" />
        <h3 class="truncate text-sm font-semibold text-highlighted">{{ t.painel.titulos[camada] }}</h3>
      </div>
      <div class="min-h-0 flex-1 overflow-y-auto">
        <slot name="salvar" />
      </div>
    </section>

    <UTabs
      v-else
      key="abas"
      v-model="aba"
      :items="abas"
      variant="link"
      color="primary"
      size="sm"
      :ui="{ root: 'min-h-0 flex-1 gap-0', list: 'px-1 shrink-0', trigger: 'flex-1 justify-center gap-1 px-1', label: 'whitespace-nowrap overflow-visible', content: 'min-h-0 flex-1 overflow-y-auto' }"
    >
      <template #trailing="{ item }">
        <UTooltip :text="t.painel.ajudaDasAbas[item.value as Aba]">
          <UIcon name="i-lucide-circle-help" class="size-3.5 text-dimmed" />
        </UTooltip>
      </template>

      <!-- CASCA: Assistentes (IA) -->
      <template #assistentes>
        <div class="space-y-3 p-3">
          <div class="flex items-center gap-1.5">
            <h3 class="text-base font-bold text-highlighted">{{ t.assistentes.titulo }}</h3>
            <UTooltip :text="t.assistentes.ajuda">
              <UIcon name="i-lucide-circle-help" class="size-3.5 text-dimmed" />
            </UTooltip>
            <UBadge label="1" size="sm" color="neutral" variant="soft" class="ml-auto" />
          </div>
          <div class="flex gap-2">
            <UInput :placeholder="t.assistentes.pesquisar" icon="i-lucide-search" size="sm" class="flex-1" />
            <UFieldGroup size="sm">
              <UButton icon="i-lucide-layout-grid" :variant="emCards ? 'solid' : 'outline'" :color="emCards ? 'primary' : 'neutral'" :aria-label="t.assistentes.cards" @click="emCards = true" />
              <UButton icon="i-lucide-list" :variant="!emCards ? 'solid' : 'outline'" :color="!emCards ? 'primary' : 'neutral'" :aria-label="t.assistentes.lista" @click="emCards = false" />
            </UFieldGroup>
          </div>
          <div class="flex items-center gap-3 rounded-lg border border-default p-3">
            <span class="flex size-8 shrink-0 items-center justify-center rounded-md bg-elevated">
              <UIcon name="i-lucide-settings" class="size-4 text-muted" />
            </span>
            <div class="min-w-0 flex-1">
              <p class="text-xs font-medium text-highlighted">{{ t.assistentes.gerenciar }}</p>
              <p class="truncate text-[11px] text-muted">{{ t.assistentes.gerenciarDescricao }}</p>
            </div>
            <UButton :label="t.assistentes.abrir" icon="i-lucide-external-link" size="xs" color="neutral" variant="outline" />
          </div>
          <p class="text-[11px] font-medium uppercase tracking-wide text-muted">{{ t.assistentes.agentesEnspace }}</p>
          <div class="flex w-36 items-start gap-2 rounded-lg border border-default p-2">
            <span class="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-inverted">
              <UIcon name="i-lucide-bot" class="size-4" />
            </span>
            <div class="min-w-0">
              <p class="text-xs font-semibold text-highlighted">{{ t.assistentes.revisor }}</p>
              <p class="break-all text-[10px] text-muted">{{ t.assistentes.revisorChave }}</p>
            </div>
          </div>
        </div>
      </template>

      <!-- CASCA: Templates -->
      <template #templates>
        <div class="space-y-3 p-3">
          <div class="flex items-center">
            <h3 class="text-base font-bold text-highlighted">{{ t.templates.titulo }}</h3>
            <UBadge :label="String(t.templates.modelos.length)" size="sm" color="neutral" variant="soft" class="ml-auto" />
          </div>
          <div class="flex gap-2">
            <UInput :placeholder="t.templates.pesquisar" icon="i-lucide-search" size="sm" class="min-w-0 flex-1" />
            <USelect :model-value="t.templates.todas" :items="[t.templates.todas]" size="sm" class="w-24" :aria-label="t.templates.titulo" />
          </div>
          <div class="flex items-center gap-3 rounded-lg border border-dashed border-primary/50 bg-primary/5 p-3">
            <UIcon name="i-lucide-file-plus-2" class="size-5 shrink-0 text-primary" />
            <div class="min-w-0">
              <p class="text-xs font-medium text-primary">{{ t.templates.criar }}</p>
              <p class="truncate text-[11px] text-muted">{{ t.templates.criarDescricao }}</p>
            </div>
          </div>
          <UAlert :title="t.templates.atencao" :description="t.templates.atencaoTexto" icon="i-lucide-triangle-alert" color="error" variant="subtle" />
          <div v-for="m in t.templates.modelos" :key="m.nome" class="rounded-lg border border-default p-3">
            <div class="flex items-start gap-2">
              <p class="flex-1 text-sm font-semibold text-highlighted">{{ m.nome }}</p>
              <UBadge :label="m.categoria" size="sm" color="neutral" variant="solid" />
            </div>
            <p class="mt-1 text-xs text-muted">{{ m.descricao }}</p>
            <div class="mt-2 flex text-[11px] text-dimmed">
              <span>{{ t.templates.variaveis(m.variaveis) }}</span>
              <span class="ml-auto">{{ t.templates.atualizado(m.data) }}</span>
            </div>
          </div>
        </div>
      </template>

      <!-- CASCA: Tarefas (sem print: só o lugar) -->
      <template #tarefas>
        <p class="m-3 rounded-lg border border-dashed border-default p-4 text-center text-xs text-muted">{{ t.painel.tarefasFora }}</p>
      </template>
    </UTabs>
    </Transition>

    <!-- PROPOSTA: a barra do documento, no pé do painel, em todas as abas -->
    <div v-if="comSalvar && !camada" class="shrink-0 space-y-2 border-t border-default bg-elevated/60 px-3 py-2.5">
      <div class="flex items-center gap-2.5">
        <UIcon name="i-lucide-file-text" class="size-5 shrink-0 text-info" />
        <div class="min-w-0 flex-1">
          <p class="truncate text-xs font-medium text-highlighted">{{ documento }}</p>
          <p class="text-[11px] text-toned">{{ paginas }}</p>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <UTooltip :text="t.painel.chancelarAjuda">
          <UButton :label="t.painel.chancelar" icon="i-lucide-stamp" size="sm" color="primary" variant="outline" block @click="camada = 'chancelar'" />
        </UTooltip>
        <UTooltip :text="t.painel.salvarAjuda">
          <UButton :label="t.painel.salvarNoItem" icon="i-lucide-upload" size="sm" color="neutral" variant="outline" block @click="camada = 'salvar'" />
        </UTooltip>
      </div>
    </div>
  </aside>
</template>
