<script setup lang="ts">
/**
 * Categorias › Demandas, na visualização kanban "Quadro por status".
 *
 * CÓPIA do quadro do protótipo `campo-obrigatorio-por-opcao` (develop,
 * 2026-12-03): a barra com as visualizações e "Visualizar", busca, "Criado
 * em", "Todo o período", os ícones e "Novo registro". O quadro é o
 * `EnKanbanBoard` do SDK, com o menu do cartão do SDK 0.21 e o texto "Mover
 * para" do kanban do develop.
 *
 * PROPOSTA:
 *  - a coluna de uma opção que aparece numa Regra de Tarefas ativa ganha o
 *    ícone de lista com marcas, com o nome da regra ao passar o mouse;
 *  - soltar o cartão nela, ou "Mover para" no menu, com tarefa aberta, abre a
 *    janela das tarefas (`_JanelaTarefas.vue`); sem tarefa aberta, move direto;
 *  - Cancelar devolve o cartão; "Abrir as tarefas do item" devolve o cartão,
 *    guarda a mudança e abre a aba Tarefas do item.
 */
import type { EnKanbanCardConfig, EnKanbanColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { EnUiContext } from '@be-enlighten/enspace-sdk-ui'
import type { InjectionKey } from 'vue'
import type { Textos } from './textos'
import type { Demanda } from './mocks'
import { useTarefasPorOpcao } from './estado'
import JanelaTarefas from './_JanelaTarefas.vue'

const props = defineProps<{ t: Textos }>()

const { demandas, campo, regrasDaOpcao, seguram, rotuloDaOpcao, gravarItem, abrirItem, pendente } = useTarefasPorOpcao()
const idioma = useIdioma()
const toast = useToast()

/* "Mover para", como no kanban do develop, só neste quadro. */
const EnUiContextKey: InjectionKey<EnUiContext> = Symbol.for('EnUiContext')
const contexto = inject(EnUiContextKey, undefined)
if (contexto) {
  provide(EnUiContextKey, {
    locale: contexto.locale,
    overrides: computed(() => {
      const base = contexto.overrides.value ?? {}
      return {
        ...base,
        'pt-BR': { ...base['pt-BR'], kanban: { ...base['pt-BR']?.kanban, moveTo: 'Mover para' } },
      }
    }),
  })
}

const colunas = computed<EnKanbanColumn[]>(() => (campo('status')?.options ?? []).map((o) => {
  const regras = regrasDaOpcao('status', o.value)
  return {
    value: o.value,
    label: o.label,
    colorScheme: o.colorScheme,
    ...(regras.length ? { icon: 'i-lucide-list-checks', description: props.t.quadro.exige(regras.map(r => r.nome).join(' · ')) } : {}),
  }
}))

const opcoesDe = (ref: string) => (campo(ref)?.options ?? []).map(o => ({ label: o.label, value: o.value, colorScheme: o.colorScheme }))

const cartao = computed<EnKanbanCardConfig>(() => ({
  header: '{{title}}',
  content: '{{reference}}',
  tags: [
    { refId: 'tipo', name: 'Tipo', options: opcoesDe('tipo') },
    { refId: 'prioridade', name: 'Prioridade', options: opcoesDe('prioridade') },
  ],
  userField: { refId: 'responsavel', name: 'Responsável de produto' },
}))

const cartoes = computed(() => demandas.value.map(d => ({ ...d, responsavel: { fullname: d.responsavel, name: d.responsavel } })))

/* ---------- mover ---------- */

const janela = ref(false)
const pedido = ref<{ item: Demanda, origem: string, destino: string, arrastou: boolean } | null>(null)
const rotulo = (v: string) => rotuloDaOpcao('status', v) ?? v

function pedirMudanca(item: Demanda, destino: string, arrastou: boolean) {
  const atual = demandas.value.find(d => d.id === item.id)
  if (!atual || atual.status === destino) return
  if (!seguram(atual.id, { status: destino }).tarefas.length) {
    gravarItem(atual.id, { status: destino })
    toast.add({ title: props.t.quadro.movido(rotulo(destino)), icon: 'i-lucide-check', color: 'success' })
    return
  }
  /* Arrasto: o cartão fica na coluna nova enquanto a janela está aberta, como no vizinho. */
  if (arrastou) gravarItem(atual.id, { status: destino })
  pedido.value = { item: atual, origem: atual.status, destino, arrastou }
  janela.value = true
}

function aoSoltar(item: Record<string, unknown>, _campo: string, valor: string) {
  pedirMudanca(item as unknown as Demanda, valor, true)
}

function aoEnviarPara(item: Record<string, unknown>, valor: string) {
  pedirMudanca(item as unknown as Demanda, valor, false)
}

function confirmar() {
  const p = pedido.value
  if (!p) return
  gravarItem(p.item.id, { status: p.destino })
  toast.add({ title: props.t.quadro.movido(rotulo(p.destino)), icon: 'i-lucide-check', color: 'success' })
  pedido.value = null
}

function devolver() {
  const p = pedido.value
  if (p?.arrastou) gravarItem(p.item.id, { status: p.origem })
}

function cancelar() {
  if (!pedido.value) return
  devolver()
  toast.add({ title: props.t.quadro.devolvido, icon: 'i-lucide-undo-2', color: 'neutral' })
  pedido.value = null
}

function irParaTarefas() {
  const p = pedido.value
  if (!p) return
  devolver()
  pendente.value = { item: p.item.id, mudanca: { status: p.destino } }
  pedido.value = null
  abrirItem(p.item.id, 'tarefas')
}

function abrir(item: Record<string, unknown>) {
  abrirItem(item.id as number, 'visaoGeral')
}

function fora() {
  toast.add({ title: props.t.casca.foraDoPrototipo, icon: 'i-lucide-info', color: 'neutral' })
}

const visoes = computed(() => [
  { chave: 'itens', rotulo: props.t.quadro.visoes.itens, icone: 'i-lucide-table' },
  { chave: 'quadro', rotulo: props.t.quadro.visoes.quadro, icone: 'i-lucide-columns-3' },
  { chave: 'urgentes', rotulo: props.t.quadro.visoes.urgentes, icone: 'i-lucide-table' },
])
</script>

<template>
  <div class="flex min-h-[calc(100vh-4rem)] flex-col">
    <!-- Barra de visualizações (cópia) -->
    <div class="flex items-center gap-1 overflow-x-auto border-b border-default px-3 py-1.5">
      <UButton
        v-for="v in visoes"
        :key="v.chave"
        :label="v.rotulo"
        :icon="v.icone"
        size="sm"
        color="neutral"
        :variant="v.chave === 'quadro' ? 'soft' : 'ghost'"
        :class="v.chave === 'quadro' ? 'font-semibold' : ''"
        @click="v.chave !== 'quadro' && fora()"
      />
      <USeparator orientation="vertical" class="mx-1 h-5" />
      <UButton :label="t.quadro.visualizar" icon="i-lucide-plus" size="sm" color="neutral" variant="ghost" @click="fora" />
    </div>

    <!-- Barra de ferramentas (cópia) -->
    <div class="flex items-center gap-4 px-4 py-2">
      <UInput icon="i-lucide-search" :placeholder="t.quadro.pesquisar" variant="none" size="sm" class="w-56" />
      <span class="flex items-center gap-1.5 text-xs text-muted"><UIcon name="i-lucide-calendar" class="size-4" />{{ t.quadro.criadoEm }}</span>
      <span class="flex items-center gap-1.5 text-xs text-muted"><UIcon name="i-lucide-arrow-up-down" class="size-4" />{{ t.quadro.todoOPeriodo }}</span>
      <span class="ml-auto flex items-center gap-1">
        <UButton icon="i-lucide-file-down" color="neutral" variant="ghost" size="xs" aria-label="Exportar" />
        <UButton icon="i-lucide-columns-2" color="neutral" variant="ghost" size="xs" aria-label="Colunas" />
        <UButton icon="i-lucide-sliders-horizontal" color="neutral" variant="ghost" size="xs" aria-label="Filtros" />
        <UButton icon="i-lucide-settings" color="neutral" variant="ghost" size="xs" aria-label="Configurar" />
        <UButton :label="t.quadro.novoRegistro" icon="i-lucide-plus" size="xs" color="neutral" variant="outline" class="ml-1" />
      </span>
    </div>

    <div class="min-h-0 flex-1 overflow-x-auto px-4 pb-4">
      <ClientOnly>
        <EnKanbanBoard
          :data="cartoes"
          :card-map="cartao"
          :columns="colunas"
          group-by="status"
          primary-key="id"
          storage-key="prototipo-tarefas-concluidas-por-opcao"
          :stagger-column-ms="60"
          :locale="idioma"
          :on-move-to="aoEnviarPara"
          :on-edit="abrir"
          :on-open-page="abrir"
          :on-trash-card="fora"
          @drop="aoSoltar"
          @card-click="abrir"
        />
      </ClientOnly>
    </div>

    <JanelaTarefas
      v-model:open="janela"
      :t="t"
      :item="pedido?.item ?? null"
      :mudanca="{ status: pedido?.destino ?? '' }"
      modo="mover"
      :origem-rotulo="pedido ? rotulo(pedido.origem) : ''"
      :destino-rotulo="pedido ? rotulo(pedido.destino) : ''"
      @mover="confirmar"
      @cancelar="cancelar"
      @abrir-tarefas="irParaTarefas"
    />
  </div>
</template>
