<script setup lang="ts">
/**
 * Categorias › Demandas, na visualização kanban "Quadro por status".
 *
 * CÓPIA do develop (2026-12-03, print develop-09): a barra com as
 * visualizações e "Visualizar", busca, "Criado em", "Todo o período", os
 * ícones e "Novo registro". O quadro é o `EnKanbanBoard` do SDK, com o menu
 * do cartão do SDK 0.21. O kanban do develop (rodada 2, print develop-12)
 * diz "Mover para" no menu do cartão; o SDK diz "Enviar para". O protótipo
 * troca o texto só neste quadro, pelo contexto de idioma do EnApp.
 *
 * PROPOSTA:
 *  - a coluna de uma opção que exige dado ganha o ícone de prancheta, com
 *    "Exige: <campos>" ao passar o mouse (lido da regra de cada campo);
 *  - soltar o cartão nela, ou "Mover para" no menu, abre a janela só com os
 *    campos que faltam; Cancelar devolve o cartão.
 */
import type { EnKanbanCardConfig, EnKanbanColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { EnUiContext } from '@be-enlighten/enspace-sdk-ui'
import type { InjectionKey } from 'vue'
import type { Textos } from './textos'
import type { CampoMock, Demanda } from './mocks'
import { useObrigatorioPorOpcao } from './estado'
import JanelaMover from './_JanelaMover.vue'
import FormularioDoItem from './_FormularioDoItem.vue'

const props = defineProps<{ t: Textos }>()

const { demandas, campo, exigidosPor, faltando, rotuloDaOpcao } = useObrigatorioPorOpcao()
const idioma = useIdioma()
const toast = useToast()

/* "Mover para", como no kanban do develop, só neste quadro (decisão 5). */
/* A chave é `Symbol.for('EnUiContext')` no SDK 0.21; importar a raiz do SDK puxa o módulo de IA. */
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

const COR: Record<string, EnKanbanColumn['colorScheme']> = { neutral: 'neutral', primary: 'primary', info: 'info', success: 'success', warning: 'warning', error: 'error' }

const colunas = computed<EnKanbanColumn[]>(() => (campo('status')?.options ?? []).map((o) => {
  const exige = exigidosPor('status', o.value)
  return {
    value: o.value,
    label: o.label,
    colorScheme: COR[o.colorScheme],
    ...(exige.length ? { icon: 'i-lucide-clipboard-pen', description: props.t.quadro.exige(exige.map(c => c.name)) } : {}),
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
const pendente = ref<{ item: Demanda, origem: string, destino: string, campos: CampoMock[], arrastou: boolean } | null>(null)

function gravar(id: number, mudanca: Partial<Demanda>) {
  demandas.value = demandas.value.map(d => d.id === id ? { ...d, ...mudanca, updated_at: new Date().toISOString() } : d)
}

function pedirMudanca(item: Demanda, destino: string, arrastou: boolean) {
  const atual = demandas.value.find(d => d.id === item.id)
  if (!atual || atual.status === destino) return
  const faltam = faltando(atual as unknown as Record<string, unknown>, 'status', destino)
  if (!faltam.length) {
    gravar(atual.id, { status: destino })
    toast.add({ title: props.t.quadro.movido(rotuloDaOpcao('status', destino) ?? destino), icon: 'i-lucide-check', color: 'success' })
    return
  }
  /* Arrasto: o cartão já fica na coluna nova enquanto a janela pede o dado. */
  if (arrastou) gravar(atual.id, { status: destino })
  pendente.value = { item: atual, origem: atual.status, destino, campos: faltam, arrastou }
  janela.value = true
}

function aoSoltar(item: Record<string, unknown>, _campo: string, valor: string) {
  pedirMudanca(item as unknown as Demanda, valor, true)
}

function aoEnviarPara(item: Record<string, unknown>, valor: string) {
  pedirMudanca(item as unknown as Demanda, valor, false)
}

function confirmar(valores: Record<string, string>) {
  const p = pendente.value
  if (!p) return
  gravar(p.item.id, { status: p.destino, ...valores })
  toast.add({ title: props.t.quadro.movido(rotuloDaOpcao('status', p.destino) ?? p.destino), icon: 'i-lucide-check', color: 'success' })
  pendente.value = null
}

function cancelar() {
  const p = pendente.value
  if (!p) return
  if (p.arrastou) gravar(p.item.id, { status: p.origem })
  toast.add({ title: props.t.quadro.devolvido, icon: 'i-lucide-undo-2', color: 'neutral' })
  pendente.value = null
}

/* ---------- editar ---------- */

const formulario = ref(false)
const emEdicao = ref<Demanda | null>(null)
function editar(item: Record<string, unknown>) {
  emEdicao.value = demandas.value.find(d => d.id === item.id) ?? null
  formulario.value = true
}
function salvarItem(d: Demanda) {
  gravar(d.id, d)
  toast.add({ title: props.t.item.salvo, icon: 'i-lucide-check', color: 'success' })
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
          storage-key="prototipo-campo-obrigatorio-por-opcao"
          :stagger-column-ms="60"
          :locale="idioma"
          :on-move-to="aoEnviarPara"
          :on-edit="editar"
          :on-open-page="editar"
          :on-trash-card="fora"
          @drop="aoSoltar"
          @card-click="editar"
        />
      </ClientOnly>
    </div>

    <JanelaMover
      v-model:open="janela"
      :t="t"
      :item="pendente?.item ?? null"
      :origem="pendente ? (rotuloDaOpcao('status', pendente.origem) ?? pendente.origem) : ''"
      :destino="pendente ? (rotuloDaOpcao('status', pendente.destino) ?? pendente.destino) : ''"
      :campos="pendente?.campos ?? []"
      @mover="confirmar"
      @cancelar="cancelar"
    />

    <FormularioDoItem v-model:open="formulario" :t="t" :item="emEdicao" @salvar="salvarItem" />
  </div>
</template>
