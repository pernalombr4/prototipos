<script setup lang="ts">
/**
 * PROPOSTA (rodada 6): a lista de seleção em árvore das Políticas, a mesma
 * para Modelos liberados e Ferramentas liberadas (pedido da redatora em
 * 2026-12-01: aninhar na vertical, com o grupo fechado num chevron, e marcar
 * todos pela caixa do cabeçalho em vez do botão "Liberar todos").
 *
 * Do protótipo permissoes-de-cargos vieram o cabeçalho de grupo com caixa e
 * o contador "2/3" e a caixa no cabeçalho que marca tudo. A matriz de várias
 * ações por linha não veio: aqui cada linha é só liberada ou não.
 */
export interface ItemDaArvore { id: string, rotulo: string, ajuda?: string }
export interface GrupoDaArvore { chave: string, rotulo: string, icone: string, itens: ItemDaArvore[] }

const props = defineProps<{
  grupos: GrupoDaArvore[]
  colunaNome: string
  colunaDetalhe: string
  rotuloTodos: string
  rotuloAbrir: (grupo: string) => string
  /** Texto da busca: abre os grupos com resultado e esconde o resto. */
  busca?: string
  vazio?: string
  /** Itens que ficam sempre marcados, com a caixa travada (o modelo padrão do workspace). */
  travados?: string[]
  /** A contagem de liberados, na base da tabela, como nas outras tabelas (pedido da redatora em 2026-12-01). */
  base?: string
  /** Grupos que começam abertos (a aba Skills do agente abre os que têm skill ligada). */
  abertosNoInicio?: string[]
}>()
const selecionados = defineModel<string[]>({ required: true })

const normal = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const visiveis = computed(() => {
  const q = normal(props.busca?.trim() ?? '')
  if (!q) return props.grupos
  return props.grupos
    .map(g => ({ ...g, itens: normal(g.rotulo).includes(q) ? g.itens : g.itens.filter(i => normal(`${i.rotulo} ${i.ajuda ?? ''}`).includes(q)) }))
    .filter(g => g.itens.length)
})

const abertos = ref(new Set<string>(props.abertosNoInicio ?? []))
const aberto = (g: string) => abertos.value.has(g) || !!props.busca?.trim()
function alternarGrupo(g: string) {
  const s = new Set(abertos.value)
  if (s.has(g)) s.delete(g)
  else s.add(g)
  abertos.value = s
}

type Estado = boolean | 'indeterminate'
function estadoDe(ids: string[]): Estado {
  const n = ids.filter(id => selecionados.value.includes(id)).length
  return n === ids.length ? true : n === 0 ? false : 'indeterminate'
}
const travado = (id: string) => !!props.travados?.includes(id)
function definir(ids: string[], ligar: boolean) {
  const mexe = ids.filter(id => !travado(id))
  const fora = selecionados.value.filter(x => !mexe.includes(x))
  selecionados.value = ligar ? [...fora, ...mexe] : fora
}
const todos = computed(() => props.grupos.flatMap(g => g.itens.map(i => i.id)))
const idsDe = (g: GrupoDaArvore) => g.itens.map(i => i.id)
const marcadosDe = (g: GrupoDaArvore) => g.itens.filter(i => selecionados.value.includes(i.id)).length
</script>

<template>
  <div class="overflow-hidden rounded-lg border border-default">
    <!-- Cabeçalho: a caixa marca ou desmarca tudo -->
    <div class="grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-2 border-b border-default bg-elevated/50 px-3 py-2 text-sm font-medium text-muted">
      <span />
      <span class="flex items-center gap-3">
        <UCheckbox :model-value="estadoDe(todos)" :aria-label="rotuloTodos" @update:model-value="v => definir(todos, v === true)" />
        {{ colunaNome }}
      </span>
      <span class="pr-1">{{ colunaDetalhe }}</span>
    </div>

    <p v-if="!visiveis.length" class="px-4 py-6 text-center text-sm text-muted">{{ vazio }}</p>

    <div class="divide-y divide-default">
    <div v-for="g in visiveis" :key="g.chave">
      <!-- Grupo: chevron, caixa do grupo inteiro e o contador -->
      <div class="grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-2 px-3 py-2 transition-colors hover:bg-elevated/40">
        <UButton
          :icon="aberto(g.chave) ? 'i-lucide-chevron-down' : 'i-lucide-chevron-right'"
          color="neutral"
          variant="ghost"
          size="xs"
          :aria-expanded="aberto(g.chave)"
          :aria-label="rotuloAbrir(g.rotulo)"
          @click="alternarGrupo(g.chave)"
        />
        <span class="flex min-w-0 items-center gap-3">
          <UCheckbox :model-value="estadoDe(idsDe(g))" :aria-label="g.rotulo" @update:model-value="v => definir(idsDe(g), v === true)" />
          <button type="button" class="flex min-w-0 items-center gap-2 text-left" @click="alternarGrupo(g.chave)">
            <UIcon :name="g.icone" class="size-4 shrink-0 text-muted" />
            <span class="truncate text-sm font-medium text-highlighted">{{ g.rotulo }}</span>
            <UBadge :label="`${marcadosDe(g)}/${g.itens.length}`" :color="marcadosDe(g) ? 'primary' : 'neutral'" variant="subtle" size="sm" class="tabular-nums" />
          </button>
        </span>
        <span />
      </div>

      <!-- Itens do grupo, um abaixo do outro -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <ul v-if="aberto(g.chave)" class="pb-1.5">
          <li
            v-for="i in g.itens"
            :key="i.id"
            class="group grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-2 px-3 py-1.5 transition-colors hover:bg-elevated/40"
          >
            <span />
            <span class="flex min-w-0 items-start gap-3 pl-7">
              <UCheckbox
                :model-value="selecionados.includes(i.id)"
                :label="i.rotulo"
                :description="i.ajuda"
                :disabled="travado(i.id)"
                :ui="{ label: 'font-normal text-default', description: 'text-xs' }"
                @update:model-value="v => definir([i.id], v === true)"
              />
            </span>
            <span class="flex items-center justify-end gap-2 pr-1">
              <slot name="detalhe" :item="i" />
            </span>
          </li>
        </ul>
      </Transition>
    </div>
    </div>

    <!-- A base, no lugar da base das tabelas de itens -->
    <p v-if="base" class="border-t border-default bg-elevated px-3 py-3 text-sm tabular-nums text-muted">{{ base }}</p>
  </div>
</template>
