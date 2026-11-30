<script setup lang="ts">
/**
 * O modal "Nova Visualização" das tarefas rápidas, copiado do develop
 * (teste-ux, 30/11/2026, prints `evidencias/hoje-nova-visualizacao.jpg`,
 * `hoje-construtor-de-cartao.jpg` e `hoje-tags-do-cartao.jpg`): Nome, Descrição,
 * Ícone, Tipo (Tabela ou Kanban); na tabela, campos disponíveis e colunas
 * selecionadas; no kanban, o construtor visual do cartão com Tags, que hoje
 * oferece Status, Responsável, Responsável externo, Colaboradores e Prioridade.
 *
 * PROPOSTA: "Tempo registrado" entra nas duas listas, com o selo Novo. No
 * produto, as tags só aceitam campo de opção (EnlDropdown ou radioButton): a
 * duração pede um tipo novo aceito nas tags do cartão e no `EnKanbanBoard`.
 */
import type { CampoDeColuna, CampoDeTag, Visualizacao } from './mocks'
import { useTimesheet } from './estado'

const props = defineProps<{ visualizacao: Visualizacao | null }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ salvar: [v: Visualizacao] }>()

const ts = useTimesheet()
const { t } = ts

const icones = ['i-lucide-clipboard-check', 'i-lucide-timer', 'i-lucide-table-2', 'i-lucide-list-checks', 'i-lucide-kanban', 'i-lucide-star']
const nome = ref('')
const descricao = ref('')
const icone = ref(icones[1]!)
const tipo = ref<'kanban' | 'tabela'>('kanban')
const tags = ref<CampoDeTag[]>([])
const colunas = ref<CampoDeColuna[]>([])
const tentouSalvar = ref(false)

watch(aberto, (v) => {
  if (!v) return
  const x = props.visualizacao
  nome.value = x?.nome ?? ''
  descricao.value = ''
  icone.value = x?.icone ?? icones[1]!
  tipo.value = x?.tipo ?? 'kanban'
  tags.value = [...(x?.tags ?? ['priority'])]
  colunas.value = [...(x?.colunas.length ? x.colunas : ['id', 'name', 'status', 'assigned_to', 'due_date'] as CampoDeColuna[])]
  tentouSalvar.value = false
})

const camposDeColuna: CampoDeColuna[] = ['id', 'name', 'created_at', 'due_date', 'status', 'assigned_to', 'priority', 'tempo']
const camposDeTag: CampoDeTag[] = ['status', 'assigned_to', 'external', 'collaborators', 'priority', 'tempo']
const rotuloDaTag = (c: CampoDeTag) => t.value.tarefas.colunas[c]

function alternarColuna(c: CampoDeColuna, v: boolean | 'indeterminate') {
  colunas.value = v ? [...colunas.value, c] : colunas.value.filter(x => x !== c)
}
const todasMarcadas = computed(() => camposDeColuna.every(c => colunas.value.includes(c)))

const tagsAbertas = ref(false)
function adicionarTag(c: CampoDeTag) {
  if (!tags.value.includes(c)) tags.value = [...tags.value, c]
  tagsAbertas.value = false
}

/* Prévia do cartão com valores de exemplo */
const exemploDaTag: Record<CampoDeTag, { label: string, icon?: string, color: 'neutral' | 'warning' | 'primary' | 'info' }> = {
  status: { label: 'Em andamento', color: 'warning' },
  assigned_to: { label: 'Bruna Tavares', icon: 'i-lucide-user', color: 'neutral' },
  external: { label: 'fornecedor@exemplo.com', icon: 'i-lucide-user-round', color: 'neutral' },
  collaborators: { label: 'Débora Lins', icon: 'i-lucide-users', color: 'neutral' },
  priority: { label: 'Alta', color: 'warning' },
  tempo: { label: '2h 30m', icon: 'i-lucide-timer', color: 'primary' },
}

const salvando = ref(false)
async function salvar() {
  tentouSalvar.value = true
  if (!nome.value.trim()) return
  salvando.value = true
  await new Promise(r => setTimeout(r, 400))
  emit('salvar', {
    id: props.visualizacao?.id ?? `v${Date.now()}`,
    nome: nome.value.trim(),
    tipo: tipo.value,
    icone: icone.value,
    tags: tipo.value === 'kanban' ? tags.value : [],
    colunas: tipo.value === 'tabela' ? camposDeColuna.filter(c => colunas.value.includes(c)) : [],
  })
  salvando.value = false
  aberto.value = false
}
</script>

<template>
  <UModal
    v-model:open="aberto"
    :title="visualizacao ? t.tarefas.editarVisualizacao : t.visualizacao.titulo"
    :ui="{ content: 'sm:max-w-3xl', body: 'sm:p-5' }"
  >
    <template #body>
      <div class="flex flex-col gap-4">
        <UFormField :label="t.visualizacao.nome" :description="t.visualizacao.nomeAjuda" required :error="tentouSalvar && !nome.trim() ? t.visualizacao.nomeObrigatorio : undefined" size="sm">
          <UInput v-model="nome" :placeholder="t.visualizacao.nomePlaceholder" size="sm" class="w-full" autofocus />
        </UFormField>
        <UFormField :label="t.visualizacao.descricao" size="sm">
          <UTextarea v-model="descricao" :placeholder="t.visualizacao.descricaoPlaceholder" :rows="2" size="sm" class="w-full" />
        </UFormField>
        <div class="grid grid-cols-[auto_1fr] gap-4">
          <UFormField :label="t.visualizacao.icone" required size="sm">
            <div class="flex gap-1">
              <UButton
                v-for="i in icones"
                :key="i"
                :icon="i"
                size="sm"
                :color="icone === i ? 'primary' : 'neutral'"
                :variant="icone === i ? 'soft' : 'ghost'"
                :aria-pressed="icone === i"
                :aria-label="i.replace('i-lucide-', '')"
                @click="icone = i"
              />
            </div>
          </UFormField>
          <UFormField :label="t.visualizacao.tipo" required size="sm">
            <UFieldGroup size="sm">
              <UButton icon="i-lucide-table-2" :label="t.visualizacao.tabela" :color="tipo === 'tabela' ? 'primary' : 'neutral'" :variant="tipo === 'tabela' ? 'soft' : 'outline'" @click="tipo = 'tabela'" />
              <UButton icon="i-lucide-kanban" :label="t.visualizacao.kanban" :color="tipo === 'kanban' ? 'primary' : 'neutral'" :variant="tipo === 'kanban' ? 'soft' : 'outline'" @click="tipo = 'kanban'" />
            </UFieldGroup>
          </UFormField>
        </div>

        <!-- Tabela: colunas -->
        <div v-if="tipo === 'tabela'" class="flex animate-[entrada_.2s_ease-out] flex-col gap-2">
          <p class="text-xs text-muted">{{ t.visualizacao.selecioneColunas }}</p>
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-lg border border-default">
              <div class="flex items-center justify-between border-b border-default px-3 py-2">
                <span class="text-xs font-semibold tracking-wide text-muted">{{ t.visualizacao.disponiveis }}</span>
                <UCheckbox :model-value="todasMarcadas" :label="t.visualizacao.selecionarTodos" size="xs" @update:model-value="(v) => (colunas = v ? [...camposDeColuna] : [])" />
              </div>
              <ul class="flex flex-col p-1.5">
                <li v-for="c in camposDeColuna" :key="c" class="flex items-center gap-2 rounded-md px-1.5 py-1 hover:bg-elevated" :class="c === 'tempo' ? 'bg-primary/5' : ''">
                  <UCheckbox :model-value="colunas.includes(c)" :label="t.tarefas.colunas[c]" size="sm" class="flex-1" @update:model-value="(v) => alternarColuna(c, v)" />
                  <UBadge v-if="c === 'tempo'" :label="t.campo.novidade" color="primary" variant="subtle" size="xs" />
                </li>
              </ul>
            </div>
            <div class="rounded-lg border border-default">
              <div class="border-b border-default px-3 py-2">
                <span class="text-xs font-semibold tracking-wide text-muted">{{ t.visualizacao.selecionadas(colunas.length) }}</span>
              </div>
              <ul class="flex flex-col p-1.5">
                <li v-for="c in camposDeColuna.filter(x => colunas.includes(x))" :key="c" class="flex animate-[entrada_.15s_ease-out] items-center gap-2 rounded-md px-1.5 py-1 hover:bg-elevated">
                  <UIcon name="i-lucide-grip-vertical" class="size-3.5 text-dimmed" />
                  <span class="flex-1 text-sm">{{ t.tarefas.colunas[c] }}</span>
                  <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="`${t.visualizacao.remover}: ${t.tarefas.colunas[c]}`" @click="alternarColuna(c, false)" />
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Kanban: construtor do cartão -->
        <div v-else class="flex animate-[entrada_.2s_ease-out] flex-col gap-2">
          <p class="text-xs font-semibold tracking-wide text-muted">{{ t.visualizacao.construtor }}</p>
          <p class="text-xs text-muted">{{ t.visualizacao.passeOMouse }}</p>
          <div class="mx-auto flex w-full max-w-sm flex-col gap-2 rounded-lg border border-default bg-default p-3 shadow-sm">
            <div class="rounded-md border border-dashed border-default px-2 py-1 text-sm font-semibold text-highlighted hover:border-primary">{{ t.tarefas.colunas.name }}</div>
            <div class="rounded-md border border-dashed border-default px-2 py-1 text-xs text-muted hover:border-primary">{{ t.painel.descricao }}</div>
            <!-- Tags -->
            <div class="flex flex-wrap items-center gap-1 rounded-md border border-dashed border-primary/50 px-2 py-1.5">
              <span class="mr-1 text-xs text-muted">{{ t.visualizacao.tags }}</span>
              <UBadge
                v-for="c in tags"
                :key="c"
                :label="exemploDaTag[c].label"
                :icon="exemploDaTag[c].icon"
                :color="exemploDaTag[c].color"
                variant="subtle"
                size="sm"
                class="animate-[entrada_.2s_ease-out]"
              >
                <template #trailing>
                  <button type="button" class="ml-0.5 rounded hover:bg-accented" :aria-label="`${t.visualizacao.remover}: ${rotuloDaTag(c)}`" @click="tags = tags.filter(x => x !== c)">
                    <UIcon name="i-lucide-x" class="size-3" />
                  </button>
                </template>
              </UBadge>
              <UPopover v-model:open="tagsAbertas" :ui="{ content: 'w-60 p-1' }">
                <UButton icon="i-lucide-plus" :label="t.visualizacao.adicionarTag" color="neutral" variant="ghost" size="xs" />
                <template #content>
                  <p class="px-2 py-1.5 text-xs font-semibold text-muted">{{ t.visualizacao.selecionarCampo }}</p>
                  <button
                    v-for="c in camposDeTag"
                    :key="c"
                    type="button"
                    class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-elevated disabled:opacity-50"
                    :class="c === 'tempo' ? 'text-primary' : 'text-toned'"
                    :disabled="tags.includes(c)"
                    @click="adicionarTag(c)"
                  >
                    <UIcon :name="c === 'tempo' ? 'i-lucide-timer' : 'i-lucide-tag'" class="size-4" />
                    <span class="flex-1">{{ rotuloDaTag(c) }}</span>
                    <UBadge v-if="c === 'tempo'" :label="t.campo.novidade" color="primary" variant="subtle" size="xs" />
                    <UIcon v-if="tags.includes(c)" name="i-lucide-check" class="size-4" />
                  </button>
                </template>
              </UPopover>
            </div>
            <div class="flex items-center justify-between gap-2">
              <div class="rounded-md border border-dashed border-default px-2 py-1 text-xs text-muted">{{ t.visualizacao.usuario }}</div>
              <div class="rounded-md border border-dashed border-default px-2 py-1 text-xs text-muted">{{ t.visualizacao.datas }}</div>
            </div>
          </div>
        </div>

        <div class="flex flex-col divide-y divide-default rounded-lg border border-default">
          <div class="flex items-center gap-2 px-3 py-2 text-sm text-toned"><UIcon name="i-lucide-filter" class="size-4" />{{ t.visualizacao.filtros }}<UIcon name="i-lucide-chevron-down" class="ml-auto size-4 text-muted" /></div>
          <div class="flex items-center gap-2 px-3 py-2 text-sm text-toned"><UIcon name="i-lucide-eye" class="size-4" />{{ t.visualizacao.visibilidade }}<UIcon name="i-lucide-chevron-down" class="ml-auto size-4 text-muted" /></div>
        </div>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.geral.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton :label="t.geral.salvar" :loading="salvando" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
