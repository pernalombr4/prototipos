<script setup lang="ts">
/**
 * A tela de Tarefas Rápidas, copiada do develop (teste-ux, 30/11/2026, print
 * `evidencias/hoje-quadro.jpg`): aba "Tarefas Rápidas" e "+ Visualizar"; barra
 * com Pesquisar tarefas..., Criado em, Todo o período, os ícones (extrair
 * relatório, colunas, arquivadas, lixeira), "+ Nova tarefa" e recolher;
 * "Filtros por campo"; 4 raias; rodapé com a contagem, "500 por página" e a
 * paginação.
 *
 * O que muda (PROPOSTA):
 * 1. o tempo da tarefa aparece como tag do cartão quando a visualização pede
 *    (não há total no pé da raia: o tempo é da tarefa);
 * 2. a visualização em tabela ganha a coluna "Tempo registrado", com o campo
 *    de timer dentro da célula;
 * 3. a extração do "Relatório Padrão" sai com a coluna reservada "Timesheet",
 *    a soma do tempo gravado de cada tarefa, sempre, em qualquer visualização.
 */
import type { EnKanbanCardConfig, EnKanbanColumn, EnKanbanFieldRef, EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { CampoDeColuna, TarefaRapida, Visualizacao } from './mocks'
import { HOJE, iniciais, pessoaPorId, pessoas } from './mocks'
import { useTimesheet } from './estado'
import { duracao } from './tempo'
import CampoTempo from './_CampoTempo.vue'
import ModalDeVisualizacao from './_ModalDeVisualizacao.vue'

const emit = defineEmits<{ abrir: [id: number] }>()

const ts = useTimesheet()
const { t } = ts
const idioma = useIdioma()
const toast = useToast()

/* ---------- visualizações ---------- */
const ativa = ref('padrao')
const vis = computed(() => ts.visualizacoes.value.find(v => v.id === ativa.value) ?? ts.visualizacoes.value[0]!)
const modalAberto = ref(false)
const editando = ref<Visualizacao | null>(null)
function novaVisualizacao() { editando.value = null; modalAberto.value = true }
function editarVisualizacao() { editando.value = vis.value; modalAberto.value = true }
function salvarVisualizacao(v: Visualizacao) {
  const existe = ts.visualizacoes.value.some(x => x.id === v.id)
  ts.visualizacoes.value = existe ? ts.visualizacoes.value.map(x => (x.id === v.id ? { ...v, nome: x.id === 'padrao' ? '' : v.nome } : x)) : [...ts.visualizacoes.value, v]
  ativa.value = v.id
  toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.visualizacaoSalva(v.nome) })
}

/* ---------- busca ---------- */
const busca = ref('')
const visiveis = computed(() => {
  const q = busca.value.trim().toLowerCase()
  return ts.tarefas.value.filter(x => !q || x.name.toLowerCase().includes(q))
})

/* ---------- quadro ---------- */
const corDoStatus = { pending: 'info', working: 'warning', blocked: 'error', completed: 'success' } as const
const colunasDoQuadro = computed<EnKanbanColumn[]>(() =>
  (['pending', 'working', 'blocked', 'completed'] as const).map(s => ({ value: s, label: t.value.status[s], colorScheme: corDoStatus[s] })))

/** O texto da tag de tempo: o total no minuto, com marca de "rodando" quando há timer na tarefa. */
function tagDeTempo(x: TarefaRapida) {
  const total = ts.totalDaTarefa(x.id, ts.minutoAgora.value)
  if (total < 0.5) return null
  const rodando = ts.timers.value.some(y => y.tarefa === x.id)
  return `${duracao(total)}${rodando ? '|r' : ''}`
}

const cartoes = computed(() => visiveis.value.map((x) => {
  const p = pessoaPorId(x.assigned_to)
  return {
    id: x.id,
    name: x.name,
    description: x.description ?? '',
    status: x.status,
    priority: x.priority,
    assigned_to: x.assigned_to,
    created_at: x.created_at.toISOString(),
    due_date: x.due_date?.toISOString() ?? null,
    responsavel: p ? { id: p.id, fullname: p.nome } : null,
    tempo: vis.value.tags.includes('tempo') ? tagDeTempo(x) : null,
  }
}))

const tagsDoCartao = computed<EnKanbanFieldRef[]>(() => vis.value.tags.flatMap((c): EnKanbanFieldRef[] => {
  if (c === 'priority') {
    return [{ refId: 'priority', name: t.value.tarefas.colunas.priority, options: (['low', 'normal', 'high', 'urgent'] as const).map(p => ({ value: p, label: t.value.prioridade[p], colorScheme: p === 'urgent' ? 'error' : p === 'high' ? 'warning' : p === 'normal' ? 'success' : 'neutral' })) }]
  }
  if (c === 'status') return [{ refId: 'status', name: t.value.tarefas.colunas.status, options: colunasDoQuadro.value.map(s => ({ value: s.value, label: s.label, colorScheme: s.colorScheme })) }]
  if (c === 'assigned_to') return [{ refId: 'assigned_to', name: t.value.tarefas.colunas.assigned_to, options: pessoas.map(p => ({ value: p.id, label: p.nome, icon: 'i-lucide-user' })) }]
  if (c === 'tempo') {
    // O SDK só aceita tag de opção: as opções nascem dos valores. No produto, a
    // duração precisa ser um tipo aceito nas tags (ver DECISOES.md).
    const valores = [...new Set(cartoes.value.map(x => x.tempo).filter(Boolean) as string[])]
    return [{
      refId: 'tempo',
      name: t.value.campo.rotulo,
      options: valores.map(v => ({ value: v, label: v.replace('|r', ''), icon: 'i-lucide-timer', colorScheme: v.endsWith('|r') ? 'primary' : 'neutral' })),
    }]
  }
  return []
}))

const cartao = computed<EnKanbanCardConfig>(() => ({
  header: 'name',
  content: 'description',
  tags: tagsDoCartao.value,
  dueDateField: { refId: 'due_date', name: t.value.tarefas.colunas.due_date },
  createdAtField: { refId: 'created_at', name: t.value.tarefas.colunas.created_at },
  userField: { refId: 'responsavel', name: t.value.tarefas.colunas.assigned_to },
}))

/* ---------- tabela ---------- */
interface Linha extends Record<string, unknown> { id: number, tarefa: TarefaRapida }
const linhas = computed<Linha[]>(() => visiveis.value.map(x => ({ id: x.id, tarefa: x })))
const colunasDaTabela = computed<EnTableColumn[]>(() => vis.value.colunas.map((c: CampoDeColuna) => ({ key: c, label: t.value.tarefas.colunas[c] })))
const formatoData = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit', year: 'numeric' }))

/* ---------- extração ---------- */
const formatoAberto = ref(false)
const gerando = ref<string | null>(null)
const previaAberta = ref(false)
const itensDeExtracao = computed(() => [[{ label: t.value.tarefas.relatorioPadrao, icon: 'i-lucide-file-spreadsheet', onSelect: () => (formatoAberto.value = true) }]])
async function extrair(formato: string) {
  gerando.value = formato
  await new Promise(r => setTimeout(r, 700))
  gerando.value = null
  formatoAberto.value = false
  toast.add({
    icon: 'i-lucide-file-check', color: 'success', title: t.value.toasts.relatorioNaFila, description: t.value.toasts.relatorioNaFilaDescricao,
    duration: 15000,
    actions: [{ label: 'Ver as colunas (andaime)', color: 'neutral', variant: 'outline', onClick: () => { previaAberta.value = true } }],
  })
}

/** ANDAIME: as colunas fixas do relatório padrão de tarefas (report-models.js) e a nova. */
const email = (id?: number | null) => {
  const p = pessoaPorId(id)
  if (!p) return ''
  const [a, ...r] = p.nome.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(' ')
  return `${a}.${r.at(-1)}@exemplo.com`
}
const colunasDoRelatorio: { rotulo: string, valor: (x: TarefaRapida) => string }[] = [
  { rotulo: 'ID', valor: x => String(x.id) },
  { rotulo: 'Nome', valor: x => x.name },
  { rotulo: 'Criada em', valor: x => x.created_at.toLocaleDateString('pt-BR') },
  { rotulo: 'Vencimento', valor: x => x.due_date?.toLocaleDateString('pt-BR') ?? '' },
  { rotulo: 'Status', valor: x => x.status },
  { rotulo: 'Responsável', valor: x => email(x.assigned_to) },
  { rotulo: 'Colaboradores', valor: x => (x.collaborators ?? []).map(email).join(', ') },
  { rotulo: 'Tipo', valor: x => x.type },
  { rotulo: 'Referência', valor: x => x.reference.slice(0, 8) },
  { rotulo: 'Grupo', valor: () => '' },
  { rotulo: 'Prioridade', valor: x => x.priority },
  { rotulo: 'Pontos', valor: () => '' },
  { rotulo: 'Execução', valor: x => (x.node_execution ? `EX${x.node_execution}` : '') },
  { rotulo: 'Item', valor: x => x.itemNome ?? '' },
  { rotulo: 'Concluída em', valor: x => x.completed_at?.toLocaleDateString('pt-BR') ?? '' },
  { rotulo: 'Concluída por', valor: x => email(x.completed_by) },
  { rotulo: 'Criador', valor: x => email(x.creator) },
  { rotulo: 'Tarefa externa', valor: () => '' },
]
/** A coluna reservada: soma do tempo gravado, em horas decimais. O timer rodando entra quando para. */
const horasGravadas = (x: TarefaRapida) => {
  const m = ts.lancamentosDaTarefa(x.id).reduce((a, l) => a + ts.minutos(l), 0)
  return (m / 60).toLocaleString(t.value.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <!-- Abas de visualização (cópia; as salvas são exemplo) -->
    <div class="flex items-center gap-1 overflow-x-auto border-b border-default px-3 py-2">
      <template v-for="v in ts.visualizacoes.value" :key="v.id">
        <UButton
          :icon="v.icone"
          :label="v.nome || t.tarefas.titulo"
          size="sm"
          :color="ativa === v.id ? 'primary' : 'neutral'"
          :variant="ativa === v.id ? 'soft' : 'ghost'"
          class="shrink-0"
          @click="ativa = v.id"
        />
      </template>
      <UTooltip :text="t.tarefas.editarVisualizacao">
        <UButton icon="i-lucide-settings-2" color="neutral" variant="ghost" size="sm" :aria-label="t.tarefas.editarVisualizacao" class="shrink-0" @click="editarVisualizacao" />
      </UTooltip>
      <USeparator orientation="vertical" class="mx-1 h-5" />
      <UButton icon="i-lucide-plus" :label="t.tarefas.visualizar" size="sm" color="neutral" variant="ghost" class="shrink-0" @click="novaVisualizacao" />
    </div>

    <!-- Barra (cópia) -->
    <div class="flex flex-wrap items-center gap-3 border-b border-default px-4 py-2.5">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.tarefas.pesquisar" variant="none" size="sm" class="w-56" />
      <span class="flex items-center gap-1.5 text-sm text-muted"><UIcon name="i-lucide-calendar" class="size-4" />{{ t.tarefas.criadoEm }}</span>
      <span class="flex items-center gap-1.5 text-sm text-muted"><UIcon name="i-lucide-arrow-down-up" class="size-4" />{{ t.tarefas.todoPeriodo }}</span>
      <div class="ml-auto flex items-center gap-1">
        <UDropdownMenu :items="itensDeExtracao" :content="{ align: 'end' }">
          <UButton icon="i-lucide-file-down" color="neutral" variant="ghost" size="sm" :aria-label="t.tarefas.extrair" />
        </UDropdownMenu>
        <UButton icon="i-lucide-columns-2" color="neutral" variant="ghost" size="sm" :aria-label="t.tarefas.alternarVista" />
        <UButton icon="i-lucide-archive" color="neutral" variant="ghost" size="sm" :aria-label="t.tarefas.arquivadas" />
        <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="sm" :aria-label="t.tarefas.lixeira" />
        <UButton icon="i-lucide-plus" :label="t.tarefas.novaTarefa" color="primary" variant="soft" size="sm" class="ml-1" />
        <UButton icon="i-lucide-chevrons-up" color="neutral" variant="ghost" size="sm" :aria-label="t.tarefas.recolher" />
      </div>
    </div>
    <p class="border-b border-default px-4 py-2 text-sm text-highlighted">{{ t.tarefas.filtrosPorCampo }}</p>

    <div class="min-h-0 flex-1 overflow-auto">
      <!-- Quadro -->
      <div v-if="vis.tipo === 'kanban'" :key="`k-${vis.id}`" class="animate-[entrada_.25s_ease-out] p-4">
        <ClientOnly>
          <EnKanbanBoard
            :data="cartoes"
            :card-map="cartao"
            :columns="colunasDoQuadro"
            group-by="status"
            primary-key="id"
            done-status="completed"
            :stagger-column-ms="60"
            :locale="idioma"
            @card-click="(c) => emit('abrir', Number((c as { id: number }).id))"
          />
        </ClientOnly>
      </div>

      <!-- Tabela -->
      <div v-else :key="`t-${vis.id}`" class="animate-[entrada_.25s_ease-out]">
        <EnTable :columns="colunasDaTabela" :rows="linhas" :locale="idioma" @row-click="(r) => emit('abrir', (r as Linha).id)">
          <template #cell-id="{ row }">
            <span class="text-sm text-muted">{{ (row as Linha).id }}</span>
          </template>
          <template #cell-name="{ row }">
            <span class="block max-w-96 truncate text-sm font-medium text-highlighted">{{ (row as Linha).tarefa.name }}</span>
          </template>
          <template #cell-created_at="{ row }">
            <span class="text-sm text-toned">{{ formatoData.format((row as Linha).tarefa.created_at) }}</span>
          </template>
          <template #cell-due_date="{ row }">
            <span v-if="(row as Linha).tarefa.due_date" class="text-sm" :class="(row as Linha).tarefa.due_date! < HOJE && (row as Linha).tarefa.status !== 'completed' ? 'text-error' : 'text-toned'">
              {{ formatoData.format((row as Linha).tarefa.due_date!) }}
            </span>
            <span v-else class="text-sm text-dimmed">-</span>
          </template>
          <template #cell-status="{ row }">
            <UBadge :label="t.status[(row as Linha).tarefa.status]" :color="corDoStatus[(row as Linha).tarefa.status]" variant="subtle" size="sm" />
          </template>
          <template #cell-assigned_to="{ row }">
            <span v-if="pessoaPorId((row as Linha).tarefa.assigned_to)" class="flex items-center gap-2">
              <UAvatar :text="iniciais(pessoaPorId((row as Linha).tarefa.assigned_to)!.nome)" size="2xs" />
              <span class="truncate text-sm">{{ pessoaPorId((row as Linha).tarefa.assigned_to)!.nome }}</span>
            </span>
          </template>
          <template #cell-priority="{ row }">
            <span class="text-sm text-toned">{{ t.prioridade[(row as Linha).tarefa.priority] }}</span>
          </template>
          <template #cell-tempo="{ row }">
            <CampoTempo :tarefa="(row as Linha).tarefa" compacto />
          </template>
        </EnTable>
      </div>
    </div>

    <!-- Rodapé (cópia) -->
    <div class="flex items-center gap-3 border-t border-default px-4 py-2 text-xs text-muted">
      <span>{{ t.tarefas.mostrando(visiveis.length ? 1 : 0, visiveis.length, visiveis.length) }}</span>
      <span class="ml-auto">{{ t.tarefas.porPagina }}</span>
      <UPagination :total="visiveis.length" :items-per-page="500" size="xs" />
    </div>

    <!-- Formato de extração (cópia do modal do develop) -->
    <UModal v-model:open="formatoAberto" :title="t.exportacao.formatoTitulo" :description="t.exportacao.formatoDescricao" :ui="{ content: 'sm:max-w-md' }">
      <template #body>
        <div class="grid grid-cols-3 gap-2">
          <UButton
            v-for="f in [{ id: 'xlsx', rotulo: t.exportacao.excel, icone: 'i-lucide-file-spreadsheet' }, { id: 'csv', rotulo: t.exportacao.csv, icone: 'i-lucide-file-text' }, { id: 'dbf', rotulo: t.exportacao.dbf, icone: 'i-lucide-database' }]"
            :key="f.id"
            :icon="f.icone"
            :label="f.rotulo"
            color="neutral"
            variant="outline"
            size="lg"
            class="flex-col justify-center py-4"
            :loading="gerando === f.id"
            :disabled="!!gerando && gerando !== f.id"
            @click="extrair(f.id)"
          />
        </div>
      </template>
    </UModal>

    <!-- ANDAIME: as colunas que o arquivo traz. Não é tela do produto. -->
    <UModal v-model:open="previaAberta" title="Colunas do relatório padrão (andaime de protótipo)" :ui="{ content: 'sm:max-w-6xl' }">
      <template #body>
        <p class="mb-3 text-sm text-toned">
          As 18 colunas de hoje vêm do back e não mudam. A coluna nova, <strong>{{ t.exportacao.colunaTimesheet }}</strong>, é reservada (fixa à direita nesta prévia; no arquivo, é a última coluna): sai sempre,
          também na extração pelo quadro e na visualização em tabela sem a coluna Tempo registrado. É a soma do tempo gravado da tarefa, de todas as pessoas, em horas decimais
          para a planilha somar. O timer que está rodando entra quando para.
        </p>
        <div class="overflow-x-auto rounded-lg border border-default">
          <table class="w-max min-w-full text-xs">
            <thead class="bg-elevated/60">
              <tr>
                <th v-for="c in colunasDoRelatorio" :key="c.rotulo" class="whitespace-nowrap px-2.5 py-2 text-left font-semibold text-toned">{{ c.rotulo }}</th>
                <th class="sticky right-0 whitespace-nowrap border-l border-primary/40 bg-elevated px-2.5 py-2 text-left font-semibold text-primary">{{ t.exportacao.colunaTimesheet }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="x in visiveis" :key="x.id" class="border-t border-default">
                <td v-for="c in colunasDoRelatorio" :key="c.rotulo" class="max-w-48 truncate whitespace-nowrap px-2.5 py-1.5 text-toned">{{ c.valor(x) }}</td>
                <td class="sticky right-0 whitespace-nowrap border-l border-primary/40 bg-default px-2.5 py-1.5 text-right font-semibold tabular-nums text-primary">{{ horasGravadas(x) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </UModal>

    <ModalDeVisualizacao v-model:open="modalAberto" :visualizacao="editando" @salvar="salvarVisualizacao" />
  </div>
</template>
