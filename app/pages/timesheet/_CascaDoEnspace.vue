<script setup lang="ts">
/**
 * A casca do ENSPACE, copiada da tela de develop.
 *
 * ⚠️ NADA AQUI É PROPOSTA, com DUAS exceções marcadas abaixo:
 * 1. o espaço do timer na barra do topo, entre Suporte e o sino (slot `timer`);
 * 2. o subitem "Timesheet" dentro de Tarefas (só a partir da fase 2).
 * Menu lateral, barra do topo, trilha e atalhos são a reprodução do que o
 * produto já tem. Se outra coisa estiver diferente do develop, é defeito de
 * cópia, não sugestão de mudança.
 *
 * Referência: `https://develop.enspace.io/workspaces/teste-ux/tasks/quick`,
 * visitada em 30/11/2026 (print `evidencias/hoje-quadro.jpg`). O grupo Tarefas
 * com Painel (selo Novo), Agendadas e Rápidas veio da casca do protótipo
 * `dashboards` (develop, 27/11/2026). "Módulos > Assinaturas" aparece neste
 * workspace. O topo do develop, da esquerda para a direita: CTRL B, estrela,
 * bandeira, tema, Suporte, sino com contador e avatar (`WorkspaceHeaderEnd.vue`,
 * que também tem o chat de IA, ausente neste workspace).
 *
 * Na implementação isto é o `EnLayout` com os slots preenchidos. O timer entra
 * no `WorkspaceHeaderEnd.vue`, entre o suporte e o sino.
 *
 * Rodada 12 (fase 4): Categorias abre as categorias do workspace do mock
 * (Contratos, Fornecedores, Reembolsos), como o menu do develop lista as
 * categorias de cada workspace. É dado do mock, não proposta.
 */
import type { Tela } from './estado'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  workspace: string
  slug: string
  trilha: string[]
  tela: Tela
  /** Fase 2 em diante: o subitem Timesheet aparece. */
  comTimesheet: boolean
  /** Fase 4: as categorias do workspace, dentro de Categorias. */
  categorias?: { id: string, nome: string, icone: string }[]
  categoriaAtiva?: string
}>()

const emit = defineEmits<{ navegar: [tela: Tela], categoria: [id: string] }>()

interface Filho { chave: string, icone: string, tela?: Tela, novo?: boolean, proposta?: boolean, rotulo?: string, categoria?: string }
interface ItemDeMenu { chave: string, icone: string, expansivel?: boolean, filhos?: Filho[], externo?: boolean }

const membro = computed<ItemDeMenu[]>(() => [
  { chave: 'inicio', icone: 'i-lucide-house' },
  { chave: 'spaceflows', icone: 'i-lucide-workflow' },
  {
    chave: 'categorias',
    icone: 'i-lucide-layout-grid',
    expansivel: true,
    filhos: (props.categorias ?? []).map(c => ({ chave: `categoria-${c.id}`, icone: c.icone, tela: 'categoria' as Tela, rotulo: c.nome, categoria: c.id })),
  },
  {
    chave: 'tarefas',
    icone: 'i-lucide-file-check',
    expansivel: true,
    filhos: [
      { chave: 'painel', icone: 'i-lucide-calendar-check-2', novo: true },
      { chave: 'agendadas', icone: 'i-lucide-calendar-clock' },
      { chave: 'rapidas', icone: 'i-lucide-clipboard-check', tela: 'tarefas' },
      // PROPOSTA (fase 2): a página do timesheet mora junto das tarefas rápidas,
      // porque o tempo é registrado nelas.
      ...(props.comTimesheet ? [{ chave: 'timesheet', icone: 'i-lucide-timer', tela: 'timesheet' as Tela, novo: true, proposta: true }] : []),
    ],
  },
  { chave: 'agenda', icone: 'i-lucide-calendar-days' },
  { chave: 'relatorios', icone: 'i-lucide-file-down' },
  { chave: 'knowledge', icone: 'i-lucide-table-2', expansivel: true },
])

const modulos: ItemDeMenu[] = [{ chave: 'assinaturas', icone: 'i-lucide-signature' }]

const configuracoes: ItemDeMenu[] = [
  { chave: 'visaoGeral', icone: 'i-lucide-circle-gauge' },
  { chave: 'sistema', icone: 'i-lucide-settings' },
  { chave: 'estrutura', icone: 'i-lucide-database', expansivel: true },
  { chave: 'gestaoDeMembros', icone: 'i-lucide-contact' },
  { chave: 'interface', icone: 'i-lucide-compass', expansivel: true },
  { chave: 'emails', icone: 'i-lucide-mail', expansivel: true },
  { chave: 'integracoes', icone: 'i-lucide-plug', expansivel: true },
  { chave: 'agentesDeIa', icone: 'i-lucide-cpu' },
  { chave: 'logs', icone: 'i-lucide-activity' },
]

const ajuda: ItemDeMenu[] = [
  { chave: 'releases', icone: 'i-lucide-copy' },
  { chave: 'documentacao', icone: 'i-lucide-file-text', externo: true },
]

const grupos = computed(() => [
  { titulo: props.t.casca.membro, itens: membro.value },
  { titulo: props.t.casca.modulos, itens: modulos },
  { titulo: props.t.casca.configuracoes, itens: configuracoes },
  { titulo: props.t.casca.ajuda, itens: ajuda },
])

/* Tarefas abre com a tela: o item ativo fica à vista. */
const abertos = ref<string[]>(['tarefas'])
watch(() => props.tela, (x) => { if (x === 'categoria' && !abertos.value.includes('categorias')) abertos.value = [...abertos.value, 'categorias'] }, { immediate: true })
const ativo = (f: Filho) => !!f.tela && f.tela === props.tela && (!f.categoria || f.categoria === props.categoriaAtiva)
function navegarPara(f: Filho) {
  if (f.categoria) emit('categoria', f.categoria)
  else if (f.tela) emit('navegar', f.tela)
}
function alternar(chave: string) {
  abertos.value = abertos.value.includes(chave) ? abertos.value.filter(x => x !== chave) : [...abertos.value, chave]
}
const menuRecolhido = ref(false)
</script>

<template>
  <div class="flex h-dvh overflow-hidden bg-default">
    <!-- ───────────────── Menu lateral (cópia do develop) ───────────────── -->
    <aside
      class="relative hidden shrink-0 flex-col border-r border-default bg-elevated/40 transition-[width] duration-200 lg:flex"
      :class="menuRecolhido ? 'w-14' : 'w-52'"
      :aria-label="t.casca.menuLateral"
    >
      <button type="button" class="flex items-center gap-2 px-3 py-3 text-left transition-colors hover:bg-elevated">
        <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
          {{ workspace.slice(0, 2).toUpperCase() }}
        </span>
        <span v-if="!menuRecolhido" class="min-w-0 flex-1">
          <span class="block truncate text-sm font-semibold text-highlighted">{{ workspace }}</span>
          <span class="block truncate text-xs text-muted">{{ slug }}</span>
        </span>
        <UIcon v-if="!menuRecolhido" name="i-lucide-chevron-down" class="size-4 shrink-0 text-muted" />
      </button>

      <button type="button" class="mx-2 mb-2 flex items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-elevated">
        <UIcon name="i-lucide-search" class="size-4 shrink-0 text-toned" />
        <template v-if="!menuRecolhido">
          <span class="flex-1 text-sm text-toned">{{ t.casca.buscar }}</span>
          <UKbd value="ctrl" size="sm" />
          <UKbd value="K" size="sm" />
        </template>
      </button>

      <nav class="min-h-0 flex-1 overflow-y-auto pb-4">
        <template v-for="(grupo, i) in grupos" :key="i">
          <p v-if="!menuRecolhido" class="px-4 pb-1 pt-4 text-xs font-medium text-muted">
            {{ grupo.titulo }}
          </p>
          <div v-else class="mx-3 my-3 border-t border-default" />

          <template v-for="item in grupo.itens" :key="item.chave">
            <button
              type="button"
              class="flex w-full items-center gap-2.5 px-4 py-1.5 text-left text-toned transition-colors hover:bg-elevated"
              :aria-expanded="item.expansivel ? abertos.includes(item.chave) : undefined"
              @click="item.expansivel && alternar(item.chave)"
            >
              <UIcon :name="item.icone" class="size-4 shrink-0" />
              <template v-if="!menuRecolhido">
                <span class="flex-1 truncate text-sm">{{ t.casca.itens[item.chave] }}</span>
                <UIcon v-if="item.externo" name="i-lucide-arrow-up-right" class="size-3 shrink-0 text-dimmed" />
                <UIcon
                  v-else-if="item.expansivel"
                  :name="abertos.includes(item.chave) ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
                  class="size-4 shrink-0 text-muted"
                />
              </template>
            </button>

            <template v-if="!menuRecolhido && item.filhos && abertos.includes(item.chave)">
              <button
                v-for="filho in item.filhos"
                :key="filho.chave"
                type="button"
                class="flex w-full items-center gap-2.5 py-1.5 pl-10 pr-4 text-left transition-colors"
                :class="[
                  ativo(filho) ? 'bg-primary/10 font-medium text-primary' : 'text-toned hover:bg-elevated',
                  filho.proposta ? 'animate-[entrada_.3s_ease-out]' : '',
                ]"
                :aria-current="ativo(filho) ? 'page' : undefined"
                @click="navegarPara(filho)"
              >
                <UIcon :name="filho.icone" class="size-4 shrink-0" />
                <span class="truncate text-sm">{{ filho.rotulo ?? t.casca.itens[filho.chave] }}</span>
                <UBadge v-if="filho.novo" :label="t.casca.novo" color="primary" variant="subtle" size="xs" class="ml-auto shrink-0" />
              </button>
            </template>
          </template>
        </template>
      </nav>

      <button
        type="button"
        class="absolute -right-3 top-1/2 z-10 flex size-6 items-center justify-center rounded-full border border-default bg-default text-muted shadow-sm transition-colors hover:text-highlighted"
        :aria-label="menuRecolhido ? t.casca.abrirMenu : t.casca.recolherMenu"
        @click="menuRecolhido = !menuRecolhido"
      >
        <UIcon :name="menuRecolhido ? 'i-lucide-chevron-right' : 'i-lucide-chevron-left'" class="size-3.5" />
      </button>
    </aside>

    <!-- ───────────────── Coluna da direita ───────────────── -->
    <div class="flex min-w-0 flex-1 flex-col">
      <header class="flex h-11 shrink-0 items-center gap-1 border-b border-default px-2">
        <UButton icon="i-lucide-panel-left" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.recolherMenu" @click="menuRecolhido = !menuRecolhido" />
        <UButton icon="i-lucide-arrow-left" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.voltar" />
        <UButton icon="i-lucide-arrow-right" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.avancar" />
        <UButton icon="i-lucide-rotate-cw" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.recarregar" />
        <UButton icon="i-lucide-house" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.itens.inicio" />

        <div class="mx-2 flex min-w-0 flex-1 items-center gap-2 rounded-md bg-elevated/60 px-3 py-1.5">
          <UIcon name="i-lucide-git-branch" class="size-3.5 shrink-0 text-muted" />
          <nav class="flex min-w-0 items-center gap-1.5 text-xs" :aria-label="t.casca.trilha">
            <span class="truncate text-toned">{{ workspace }}</span>
            <template v-for="(parte, i) in trilha" :key="i">
              <UIcon name="i-lucide-chevron-right" class="size-3 shrink-0 text-dimmed" />
              <span class="truncate" :class="i === trilha.length - 1 ? 'font-medium text-highlighted' : 'text-toned'">{{ parte }}</span>
            </template>
          </nav>
          <span class="ml-auto flex shrink-0 items-center gap-1">
            <UKbd value="ctrl" size="sm" />
            <UKbd value="B" size="sm" />
            <UIcon name="i-lucide-star" class="ml-1 size-3.5 text-muted" :aria-label="t.casca.favoritar" />
          </span>
        </div>

        <div class="flex shrink-0 items-center gap-1">
          <UButton icon="i-circle-flags-br" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.idioma" />
          <UButton icon="i-lucide-sun" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.tema" />
          <UButton icon="i-lucide-life-buoy" :label="t.casca.suporte" color="neutral" variant="ghost" size="xs" />
          <!-- PROPOSTA: o timer global, entre Suporte e o sino -->
          <slot name="timer" />
          <UChip text="99+" color="error" size="3xl" :ui="{ base: 'text-[9px] px-1' }">
            <UButton icon="i-lucide-bell" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.notificacoes" />
          </UChip>
          <UChip color="success" size="sm" inset>
            <UAvatar size="xs" text="MJ" :alt="t.casca.conta" />
          </UChip>
        </div>
      </header>

      <div class="flex min-h-0 flex-1 flex-col">
        <slot />
      </div>
    </div>
  </div>
</template>
