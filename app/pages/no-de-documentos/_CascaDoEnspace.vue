<script setup lang="ts">
/**
 * A casca do ENSPACE, copiada da tela de develop.
 *
 * ⚠️ NADA AQUI É PROPOSTA. Menu lateral, barra do topo e trilha reproduzem o que o produto já tem, para o nó e a
 * tarefa serem avaliados no lugar onde vivem. Se algo estiver diferente do develop, é defeito de cópia.
 *
 * Referência: `<BASE_URL>/workspaces/teste-ux/settings/data/workflows/524` e `.../tasks/quick`, visitadas em
 * 03/12/2026 (print dev-01). Partiu da casca dos protótipos `no-de-atraso` e `origem-da-tarefa`, com o menu de hoje:
 * Relatórios em Membro e o grupo Módulos com Assinaturas. Item por item no BRIEFING.md.
 *
 * Na implementação isto é o `EnLayout` com os slots `sidebar-header`, `sidebar-default`, `navbar-leading`,
 * `navbar-title` e `navbar-trailing`.
 */
import { carimboPersonalizado } from './mocks'
import type { Textos } from './textos'
import MarcaDoNovo from './_MarcaDoNovo.vue'

const props = defineProps<{
  t: Textos
  workspace: string
  slug: string
  /** Entrada acesa: Spaceflow (Configurações › Estrutura), Rápidas (Membro › Tarefas) ou Chancelas (rodada 9). */
  ativo: 'spaceflow' | 'rapidas' | 'chancelas'
  /** A trilha depois do nome do workspace; o último é a página aberta. */
  trilha: (string | number)[]
  /** ANDAIME: marca Chancelas, a única entrada do menu que é proposta. */
  marcar?: boolean
}>()

/** O protótipo navega pelo menu entre as 3 telas da jornada; as outras entradas não fazem nada. */
const emit = defineEmits<{ ir: [chave: string] }>()

interface ItemDeMenu {
  chave: string
  icone: string
  expansivel?: boolean
  filhos?: { chave: string, icone: string }[]
  externo?: boolean
}

const membro: ItemDeMenu[] = [
  { chave: 'inicio', icone: 'i-lucide-house' },
  { chave: 'spaceflows', icone: 'i-lucide-workflow' },
  { chave: 'categorias', icone: 'i-lucide-layout-grid', expansivel: true },
  {
    chave: 'tarefas', icone: 'i-lucide-file-text', expansivel: true,
    filhos: [{ chave: 'agendadas', icone: 'i-lucide-calendar-check' }, { chave: 'rapidas', icone: 'i-lucide-clipboard-list' }],
  },
  { chave: 'agenda', icone: 'i-lucide-calendar-days' },
  { chave: 'relatorios', icone: 'i-lucide-file-chart-column' },
  { chave: 'knowledge', icone: 'i-lucide-table-2', expansivel: true },
]

const modulos: ItemDeMenu[] = [{ chave: 'assinaturas', icone: 'i-lucide-signature' }]

const configuracoes = computed<ItemDeMenu[]>(() => [
  { chave: 'visaoGeral', icone: 'i-lucide-circle-gauge' },
  { chave: 'sistema', icone: 'i-lucide-settings' },
  {
    chave: 'estrutura', icone: 'i-lucide-database', expansivel: true,
    filhos: [
      { chave: 'categorias', icone: 'i-lucide-layout-grid' },
      { chave: 'listas', icone: 'i-lucide-list-checks' },
      { chave: 'spaceflow', icone: 'i-lucide-network' },
    ],
  },
  { chave: 'gestaoDeMembros', icone: 'i-lucide-contact' },
  // PROPOSTA (rodadas 9 e 19): o cadastro de chancelas do workspace, só com o carimbo personalizado ligado.
  ...(carimboPersonalizado.value ? [{ chave: 'chancelas', icone: 'i-lucide-stamp' }] : []),
  { chave: 'interface', icone: 'i-lucide-panels-top-left', expansivel: true },
  { chave: 'emails', icone: 'i-lucide-mail', expansivel: true },
  { chave: 'integracoes', icone: 'i-lucide-plug', expansivel: true },
  { chave: 'agentesDeIa', icone: 'i-lucide-bot' },
  { chave: 'logs', icone: 'i-lucide-activity' },
])

const ajuda: ItemDeMenu[] = [
  { chave: 'releases', icone: 'i-lucide-package' },
  { chave: 'documentacao', icone: 'i-lucide-book-marked', externo: true },
]

const grupos = computed(() => [
  { titulo: props.t.casca.membro, itens: membro },
  { titulo: props.t.casca.modulos, itens: modulos },
  { titulo: props.t.casca.configuracoes, itens: configuracoes.value },
  { titulo: props.t.casca.ajuda, itens: ajuda },
])

/** O produto abre a seção da tela que está aberta. */
const abertoDe = (a: string) => a === 'spaceflow' ? ['estrutura'] : a === 'rapidas' ? ['tarefas'] : []
const abertos = ref<string[]>(abertoDe(props.ativo))
watch(() => props.ativo, a => { abertos.value = abertoDe(a) })

function alternar(chave: string) {
  abertos.value = abertos.value.includes(chave) ? abertos.value.filter(x => x !== chave) : [...abertos.value, chave]
}

const menuRecolhido = ref(false)

/** Em tela baixa, Chancelas fica fora da vista, e a marca não seria notada. */
const menu = ref<HTMLElement | null>(null)
async function mostrarOQueENovo() {
  await nextTick()
  const linha = menu.value?.querySelector<HTMLElement>('[data-menu=chancelas]')
  if (!menu.value || !linha) return
  const sobra = linha.getBoundingClientRect().bottom + 24 - (window.innerHeight - ALTURA_DA_BARRA)
  if (sobra > 0) menu.value.scrollBy({ top: sobra, behavior: 'smooth' })
}
/** A barra do protótipo, fixa na base, cobre o fim do menu. */
const ALTURA_DA_BARRA = 120
onMounted(() => { if (props.marcar) mostrarOQueENovo() })
watch(() => props.marcar, (v) => { if (v) mostrarOQueENovo() })
</script>

<template>
  <div class="flex h-dvh overflow-hidden bg-default">
    <!-- Menu lateral (cópia do develop) -->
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

      <nav ref="menu" class="min-h-0 flex-1 overflow-y-auto pb-4">
        <template v-for="(grupo, i) in grupos" :key="i">
          <p v-if="!menuRecolhido" class="px-4 pb-1 pt-4 text-xs font-medium text-muted">{{ grupo.titulo }}</p>
          <div v-else class="mx-3 my-3 border-t border-default" />

          <template v-for="item in grupo.itens" :key="item.chave">
            <button
              type="button"
              class="relative flex w-full items-center gap-2.5 px-4 py-1.5 text-left transition-colors"
              :data-menu="item.chave"
              :class="[item.chave === ativo ? 'bg-primary/10 font-medium text-primary' : 'hover:bg-elevated', marcar && !menuRecolhido && item.chave === 'chancelas' && 'pb-7']"
              :aria-current="item.chave === ativo ? 'page' : undefined"
              :aria-expanded="item.expansivel ? abertos.includes(item.chave) : undefined"
              @click="item.expansivel ? alternar(item.chave) : emit('ir', item.chave)"
            >
              <MarcaDoNovo v-if="marcar && item.chave === 'chancelas'" :rotulo="t.r13.canvas.marca.tela" :sem-rotulo="menuRecolhido" icone="i-lucide-arrow-up" lugar="bottom-1 left-8" class="inset-x-1.5 inset-y-0" />
              <UIcon :name="item.icone" class="size-4 shrink-0" :class="item.chave === ativo ? 'text-primary' : 'text-toned'" />
              <template v-if="!menuRecolhido">
                <span class="flex-1 truncate text-sm" :class="item.chave === ativo ? 'text-primary' : 'text-toned'">{{ t.casca.itens[item.chave] }}</span>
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
                :class="filho.chave === ativo ? 'bg-primary/10 font-medium text-primary' : 'text-toned hover:bg-elevated'"
                :aria-current="filho.chave === ativo ? 'page' : undefined"
                @click="emit('ir', filho.chave)"
              >
                <UIcon :name="filho.icone" class="size-4 shrink-0" />
                <span class="truncate text-sm">{{ t.casca.itens[filho.chave] }}</span>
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

    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Barra do topo (cópia do develop) -->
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
            <UIcon name="i-lucide-star" class="ml-1 size-3.5 text-muted" />
          </span>
        </div>

        <div class="flex shrink-0 items-center gap-1">
          <UButton icon="i-circle-flags-br" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.idioma" />
          <UButton icon="i-lucide-sun" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.tema" />
          <UButton icon="i-lucide-life-buoy" :label="t.casca.suporte" color="neutral" variant="ghost" size="xs" />
          <UButton icon="i-lucide-bell" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.notificacoes" />
          <UChip color="success" size="sm" inset>
            <UAvatar size="xs" text="RM" :alt="t.casca.conta" />
          </UChip>
        </div>
      </header>

      <div class="flex min-h-0 flex-1 flex-col">
        <slot />
      </div>
    </div>
  </div>
</template>
