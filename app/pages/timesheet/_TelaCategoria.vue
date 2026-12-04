<script setup lang="ts">
/**
 * Fase 4 (rodada 12): Categorias › <categoria>, com o item aberto na gaveta.
 *
 * ⚠️ A casca desta tela NÃO É PROPOSTA. A listagem e a gaveta "Item em painel
 * lateral" foram copiadas de pasta-de-apontamentos (`index.vue`, rodada 4),
 * que copiou o develop em 12/11/2026: o fundo é a listagem da categoria; o
 * clique na linha abre o item à direita, numa gaveta redimensionável (de 400 a
 * 1400 px), com o painel de informações, a barra de pastas e a pasta aberta;
 * o Esc e o clique fora fecham.
 *
 * O que é proposta está nos componentes: a coluna, a ordenação e o filtro de
 * "Tempo registrado" na listagem; o campo no painel de informações; o tempo e
 * o "Ver no timesheet" na pasta Tarefas.
 */
import type { PastaDaBarra } from './_BarraDePastas.vue'
import { itensDoWorkspace } from './mocks'
import { useTimesheet } from './estado'
import { categoriaPorId, itemPorId, useItens } from './itens'
import BarraDePastas from './_BarraDePastas.vue'
import ListaDaCategoria from './_ListaDaCategoria.vue'
import PainelDoItem from './_PainelDoItem.vue'
import PastaTarefas from './_PastaTarefas.vue'
import VisaoGeralDoItem from './_VisaoGeralDoItem.vue'

const ts = useTimesheet()
const { t } = ts
const it = useItens()

const categoria = computed(() => categoriaPorId(it.categoriaAberta.value) ?? categoriaPorId('contratos')!)
const itens = computed(() => itensDoWorkspace.filter(i => i.categoria === categoria.value.id))
const item = computed(() => itemPorId(it.itemAberto.value))
const aberto = computed({ get: () => !!item.value, set: (v) => { if (!v) it.itemAberto.value = null } })
function abrir(id: number) {
  it.itemAberto.value = id
  it.pastaDoItem.value = 'visao-geral'
  painelRecolhido.value = false
}

const pastas = computed<PastaDaBarra[]>(() => [
  { id: 'visao-geral', nome: t.value.item.pastas.visaoGeral, icone: 'i-lucide-layers' },
  { id: 'comentarios', nome: t.value.item.pastas.comentarios, icone: 'i-lucide-message-circle' },
  { id: 'logs', nome: t.value.item.pastas.logs, icone: 'i-lucide-shield-check' },
  { id: 'tarefas', nome: t.value.item.pastas.tarefas, icone: 'i-lucide-clipboard-check' },
  { id: 'anexos', nome: t.value.item.pastas.anexos, icone: 'i-lucide-paperclip' },
])
const nomeDaAtiva = computed(() => pastas.value.find(p => p.id === it.pastaDoItem.value)?.nome ?? '')
const painelRecolhido = ref(false)

/* ---------- gaveta (cópia) ---------- */
const largura = ref(900)
const limitar = (w: number) => Math.round(Math.min(Math.max(w, 400), Math.min(1400, window.innerWidth - 80)))
function redimensionar(e: MouseEvent) {
  e.preventDefault()
  const mover = (ev: MouseEvent) => { largura.value = limitar(window.innerWidth - ev.clientX) }
  const soltar = () => {
    window.removeEventListener('mousemove', mover)
    window.removeEventListener('mouseup', soltar)
  }
  window.addEventListener('mousemove', mover)
  window.addEventListener('mouseup', soltar)
}
function tecla(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault()
    largura.value = limitar(largura.value + (e.key === 'ArrowLeft' ? 40 : -40))
  }
}
function esc(e: KeyboardEvent) {
  if (e.key !== 'Escape' || !aberto.value) return
  if (document.querySelector('[role="dialog"][data-state="open"], [role="menu"], [role="listbox"]')) return
  aberto.value = false
}
onMounted(() => {
  largura.value = limitar(largura.value)
  window.addEventListener('keydown', esc)
})
onBeforeUnmount(() => window.removeEventListener('keydown', esc))
</script>

<template>
  <div class="relative flex min-h-0 flex-1 flex-col">
    <ListaDaCategoria
      :key="categoria.id"
      :t="t"
      :categoria="categoria"
      :itens="itens"
      :tempo-de="it.tempoDoItem"
      :selecionado="it.itemAberto.value"
      @abrir="abrir"
    />

    <Transition enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-150" leave-to-class="opacity-0">
      <div v-if="aberto" class="fixed inset-x-0 bottom-0 top-11 z-30 bg-default/60" aria-hidden="true" @click="aberto = false" />
    </Transition>

    <Transition enter-active-class="transition-transform duration-200 ease-out" enter-from-class="translate-x-full" leave-active-class="transition-transform duration-150 ease-in" leave-to-class="translate-x-full">
      <div
        v-if="item"
        role="dialog"
        :aria-label="item.reference"
        class="fixed bottom-[3.25rem] right-0 top-11 z-30 flex min-h-0 border-l border-default bg-muted pl-4 shadow-xl"
        :style="{ width: `${largura}px` }"
      >
        <!-- Alça de largura, como no develop -->
        <div
          role="separator"
          aria-orientation="vertical"
          tabindex="0"
          :aria-label="t.item.lista.redimensionar"
          :aria-valuenow="largura"
          aria-valuemin="400"
          aria-valuemax="1400"
          class="group absolute inset-y-0 left-0 z-10 w-1 cursor-ew-resize transition-colors hover:bg-primary focus-visible:bg-primary focus-visible:outline-none"
          @mousedown="redimensionar"
          @keydown="tecla"
        >
          <span class="absolute inset-y-0 left-0 w-4 -translate-x-1.5" />
          <span class="absolute left-0 top-1/2 h-12 w-1 -translate-y-1/2 rounded-full bg-accented transition-colors group-hover:bg-primary" />
        </div>
        <PainelDoItem v-model:recolhido="painelRecolhido" :t="t" :item="item" :minutos="it.tempoDoItem(item.id)" />
        <section class="flex min-w-0 flex-1 flex-col bg-default">
          <BarraDePastas v-model:ativa="it.pastaDoItem.value" :t="t" :pastas="pastas" />
          <div class="min-h-0 flex-1 overflow-y-auto">
            <Transition
              mode="out-in"
              enter-active-class="transition duration-150 ease-out"
              enter-from-class="opacity-0 translate-y-1"
              leave-active-class="transition duration-75 ease-in"
              leave-to-class="opacity-0"
            >
              <PastaTarefas v-if="it.pastaDoItem.value === 'tarefas'" :key="`tarefas-${item.id}`" :t="t" :item="item.id" />
              <VisaoGeralDoItem v-else-if="it.pastaDoItem.value === 'visao-geral'" :key="`vg-${item.id}`" :t="t" :item="item" />
              <div v-else :key="it.pastaDoItem.value" class="flex h-full items-center justify-center p-8 text-center">
                <p class="max-w-sm text-sm text-muted">{{ t.item.pastas.foraDoEscopo(nomeDaAtiva) }}</p>
              </div>
            </Transition>
          </div>
        </section>
      </div>
    </Transition>
  </div>
</template>
