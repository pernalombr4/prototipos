<script setup lang="ts">
/**
 * A tela do item (Categorias › Demandas › <referência>).
 *
 * CÓPIA do develop (2026-12-05, prints develop-01 e develop-02): o painel da
 * esquerda com o ícone, a referência e ⋮, a referência da categoria, a chip
 * da categoria, Identificação (ID), Origem (Status Ativo, E-mail
 * solicitante) e Histórico (Criado em, Atualizado em); as abas Visão Geral,
 * Comentários, Logs de Auditoria, Tarefas (com o menu das visões), Anexos,
 * Emails Automáticos, Mail Box, Notas e Campos.
 * Aba Tarefas, visão Tarefas Rápidas: "+ Visualizar", a busca, Criado em,
 * Todo o período, os ícones, "+ Nova tarefa", "Filtros por campo", o quadro
 * com Pendente, Em andamento, Bloqueada e Concluída, o rodapé com a contagem
 * e "500 por página". Visão Tarefas Programadas: os chips e a tabela com
 * Ações, ID, Status da Tarefa, Status de SLA, Responsáveis, Tipo, Referência
 * do Item, Tarefa e Título. A Visão Geral é maquete: o formulário da
 * categoria, com o rodapé "Alterações não salvas" da tela do develop.
 *
 * PROPOSTA:
 *  - Salvar uma mudança que uma Regra de Tarefas cobra, com Tarefa Rápida
 *    aberta, abre a mesma janela do quadro, como "Salvar o item";
 *  - "Abrir as tarefas do item" guarda a mudança: no topo da aba Tarefas, o
 *    aviso "Mudança pendente" conta as Tarefas Rápidas liberadas e libera
 *    "Mover para <opção>" (ou "Salvar a mudança") quando nada mais segura o
 *    item. As Tarefas Programadas não contam (rodada 2).
 */
import type { EnKanbanCardConfig, EnKanbanColumn, EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Textos } from './textos'
import type { StatusRapida, TarefaProgramada, TarefaRapida } from './mocks'
import { COR_PROGRAMADA, STATUS_RAPIDA, categoria } from './mocks'
import { type AbaDoItem, type MudancaDoItem, useTarefasPorOpcao } from './estado'
import JanelaTarefas from './_JanelaTarefas.vue'

const props = defineProps<{ t: Textos }>()

const {
  itemAberto, abaDoItem, visao, pendente, campo, demanda, rotuloDaOpcao, tarefasDoItem, seguram,
  gravarItem, mudarRapida, mudarProgramada,
} = useTarefasPorOpcao()
const idioma = useIdioma()
const toast = useToast()

const item = computed(() => demanda(itemAberto.value)!)
const rotulo = (v: string) => rotuloDaOpcao('status', v) ?? v
const formato = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }))

function fora() {
  toast.add({ title: props.t.casca.foraDoPrototipo, icon: 'i-lucide-info', color: 'neutral' })
}

/* ---------- abas (cópia) ---------- */

const ABAS: { chave: AbaDoItem, icone: string }[] = [
  { chave: 'visaoGeral', icone: 'i-lucide-layers' },
  { chave: 'comentarios', icone: 'i-lucide-message-circle' },
  { chave: 'logs', icone: 'i-lucide-shield-check' },
  { chave: 'tarefas', icone: 'i-lucide-clipboard-check' },
  { chave: 'anexos', icone: 'i-lucide-paperclip' },
  { chave: 'emails', icone: 'i-lucide-mail' },
  { chave: 'mailbox', icone: 'i-lucide-mail' },
  { chave: 'notas', icone: 'i-lucide-file-text' },
  { chave: 'campos', icone: 'i-lucide-table' },
]

const menuDaAba = computed<DropdownMenuItem[][]>(() => {
  const m = props.t.item.menuTarefas
  return [
    [
      { label: props.t.familia.rapida, icon: 'i-lucide-clipboard-check', onSelect: () => { visao.value = 'rapidas'; abaDoItem.value = 'tarefas' } },
      { label: props.t.familia.programada, icon: 'i-lucide-clipboard-check', onSelect: () => { visao.value = 'programadas'; abaDoItem.value = 'tarefas' } },
      { label: m.copiarLink, icon: 'i-lucide-link', onSelect: fora },
    ],
    [{ type: 'label', label: m.soParaMim }, { label: m.minimizar, icon: 'i-lucide-minimize-2', onSelect: fora }],
    [{ type: 'label', label: m.paraTodos }, { label: m.ocultar, icon: 'i-lucide-eye-off', onSelect: fora }],
  ]
})

/* ---------- Visão Geral (maquete) ---------- */

const form = ref({ ...item.value })
watch(item, (i) => { form.value = { ...i } })
const sujo = computed(() => (['title', 'status', 'tipo', 'prioridade'] as const).some(k => form.value[k] !== item.value[k]))
const opcoesDe = (ref: string) => (campo(ref)?.options ?? []).map(o => ({ label: o.label, value: o.value }))

const janela = ref(false)
const salvando = ref(false)

const CAMPOS_DA_REGRA = ['status', 'tipo', 'prioridade'] as const
/** Só o que o formulário mudou nos campos que uma regra pode ler. */
const mudancaDoForm = computed<MudancaDoItem>(() => Object.fromEntries(CAMPOS_DA_REGRA.filter(k => form.value[k] !== item.value[k]).map(k => [k, form.value[k]])))
const rotuloDe = (ref: string, v: string) => rotuloDaOpcao(ref, v) ?? v
const deParaDoForm = computed(() => {
  const ks = Object.keys(mudancaDoForm.value) as (keyof MudancaDoItem)[]
  return {
    de: ks.map(k => rotuloDe(k, item.value[k])).join(', '),
    para: ks.map(k => rotuloDe(k, form.value[k])).join(', '),
  }
})

async function salvar() {
  if (seguram(item.value.id, mudancaDoForm.value).tarefas.length) {
    janela.value = true
    return
  }
  salvando.value = true
  await new Promise(r => setTimeout(r, 400))
  gravarItem(item.value.id, { title: form.value.title, status: form.value.status, tipo: form.value.tipo, prioridade: form.value.prioridade })
  salvando.value = false
  toast.add({ title: props.t.item.salvo, icon: 'i-lucide-check', color: 'success' })
}

function moverPelaJanela() {
  gravarItem(item.value.id, { title: form.value.title, status: form.value.status, tipo: form.value.tipo, prioridade: form.value.prioridade })
  toast.add({ title: props.t.item.salvo, icon: 'i-lucide-check', color: 'success' })
}

function irParaTarefasPelaJanela() {
  pendente.value = { item: item.value.id, mudanca: { ...mudancaDoForm.value } }
  form.value = { ...item.value }
  abaDoItem.value = 'tarefas'
}

/* ---------- Mudança pendente (proposta) ---------- */

const pendenteAqui = computed(() => pendente.value?.item === item.value.id ? pendente.value : null)
const contagem = computed(() => {
  const p = pendenteAqui.value
  if (!p) return { total: 0, abertas: 0 }
  const abertas = seguram(item.value.id, p.mudanca).tarefas
  const visiveis = tarefasDoItem(item.value.id).filter(x => x.familia === 'rapida')
  const total = new Set([...visiveis, ...abertas].map(x => x.id)).size
  return { total, abertas: abertas.length }
})
const resumoPendente = computed(() => {
  const m = pendenteAqui.value?.mudanca ?? {}
  return (Object.keys(m) as (keyof MudancaDoItem)[]).map(k => props.t.tarefas.pendente.campoPara(campo(k)?.name ?? k, rotuloDe(k, m[k]!))).join(', ')
})
/* Só o Status: "Mover para <opção>", como no quadro; outra mudança: "Salvar a mudança". */
const acaoPendente = computed(() => {
  const m = pendenteAqui.value?.mudanca ?? {}
  const ks = Object.keys(m)
  return ks.length === 1 && m.status ? props.t.tarefas.pendente.mover(rotulo(m.status)) : props.t.tarefas.pendente.salvar
})
const movendoPendente = ref(false)

async function moverPendente() {
  const p = pendenteAqui.value
  if (!p || contagem.value.abertas) return
  movendoPendente.value = true
  await new Promise(r => setTimeout(r, 450))
  gravarItem(item.value.id, { ...p.mudanca })
  movendoPendente.value = false
  toast.add({ title: p.mudanca.status && Object.keys(p.mudanca).length === 1 ? props.t.quadro.movido(rotulo(p.mudanca.status)) : props.t.item.salvo, icon: 'i-lucide-check', color: 'success' })
  pendente.value = null
}

/* ---------- Tarefas Rápidas (cópia) ---------- */

const rapidas = computed(() => tarefasDoItem(item.value.id).filter((x): x is TarefaRapida => x.familia === 'rapida'))
const programadas = computed(() => tarefasDoItem(item.value.id).filter((x): x is TarefaProgramada => x.familia === 'programada'))

const ICONE_DA_COLUNA: Record<StatusRapida, string> = {
  pending: 'i-lucide-circle-ellipsis',
  working: 'i-lucide-chart-pie',
  blocked: 'i-lucide-circle-pause',
  completed: 'i-lucide-circle-check',
}
/* Aguardando com a ampulheta, como no develop; os outros 3 ícones são do protótipo (o item do develop só tinha 1 tarefa Aguardando). */
const ICONE_PROGRAMADA: Record<TarefaProgramada['work_status'], string> = {
  waiting: 'i-lucide-hourglass',
  working: 'i-lucide-chart-pie',
  complete: 'i-lucide-circle-check',
  removed: 'i-lucide-circle-x',
}
const COR_DA_COLUNA: Record<StatusRapida, EnKanbanColumn['colorScheme']> = { pending: 'info', working: 'warning', blocked: 'error', completed: 'success' }

const colunasRapidas = computed<EnKanbanColumn[]>(() => STATUS_RAPIDA.map(s => ({
  value: s,
  label: props.t.statusRapida[s]!,
  icon: ICONE_DA_COLUNA[s],
  colorScheme: COR_DA_COLUNA[s],
})))

const cartaoRapida = computed<EnKanbanCardConfig>(() => ({
  header: '{{name}}',
  content: '{{descricao}}',
  tags: [{ refId: 'priority', name: 'Prioridade', options: (['low', 'normal', 'high', 'urgent'] as const).map(p => ({ label: props.t.prioridade[p], value: p, colorScheme: 'info' })) }],
  createdAtField: { refId: 'created_at', name: 'Criado em' },
}))

const cartoesRapidas = computed(() => rapidas.value.map(x => ({ ...x, descricao: props.t.tarefas.semDescricao })))

function moverRapida(x: Record<string, unknown>, valor: string) {
  const antes = rapidas.value.find(r => r.id === x.id)
  if (!antes || antes.status === valor) return
  mudarRapida(antes.id, valor as StatusRapida)
  if (valor === 'completed') toast.add({ title: props.t.tarefas.concluida(antes.name), icon: 'i-lucide-check', color: 'success' })
}

/* ---------- Tarefas Programadas (cópia) ---------- */

const colunasProgramadas = computed<EnTableColumn[]>(() => {
  const c = props.t.tarefas.colunas
  return [
    { key: 'id', label: c.id },
    { key: 'status', label: c.status },
    { key: 'sla', label: c.sla },
    { key: 'responsavel', label: c.responsaveis },
    { key: 'tipo', label: c.tipo },
    { key: 'referencia', label: c.referencia },
    { key: 'name', label: c.tarefa },
    { key: 'titulo', label: c.titulo },
  ]
})

const linhasProgramadas = computed(() => programadas.value.map(x => ({ ...x, status: x.work_status, referencia: item.value.reference, titulo: '-' }) as Record<string, unknown>))

function menuProgramada(linha: Record<string, unknown>): DropdownMenuItem[][] {
  return [[{
    label: props.t.tarefas.abrirTarefa,
    icon: 'i-lucide-arrow-up-right',
    onSelect: () => {
      const x = programadas.value.find(p => p.id === linha.id)
      if (!x || x.work_status === 'complete' || x.work_status === 'removed') return
      mudarProgramada(x.id, 'complete')
      toast.add({ title: props.t.tarefas.concluida(x.name), description: props.t.tarefas.maquete, icon: 'i-lucide-check', color: 'success' })
    },
  }]]
}

const chips = computed(() => [
  { rotulo: props.t.tarefas.sobResponsabilidade, icone: 'i-lucide-filter', cor: 'info' as const },
  { rotulo: props.t.tarefas.tarefasAbertas, icone: 'i-lucide-hourglass', cor: 'warning' as const },
  { rotulo: props.t.tarefas.tarefasInternas, icone: 'i-lucide-link', cor: 'success' as const },
])

const quantos = computed(() => visao.value === 'rapidas' ? rapidas.value.length : programadas.value.length)
</script>

<template>
  <div class="flex min-h-[calc(100vh-4rem)]">
    <!-- Painel da esquerda (cópia do develop) -->
    <aside class="hidden w-60 shrink-0 flex-col gap-4 overflow-y-auto border-r border-default p-4 md:flex">
      <div class="flex items-start gap-3">
        <span class="flex size-11 shrink-0 items-center justify-center rounded-full border border-default text-muted">
          <UIcon name="i-lucide-file" class="size-5" />
        </span>
        <div class="min-w-0 flex-1">
          <p class="break-all text-sm font-semibold text-highlighted">{{ item.reference }}</p>
          <p class="font-mono text-xs text-muted">{{ categoria.reference }}</p>
        </div>
        <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.regras.colunas.acoes" @click="fora" />
      </div>
      <UBadge :label="categoria.name" icon="i-lucide-cloud" color="neutral" variant="outline" size="sm" class="self-start" />

      <dl class="flex flex-col gap-4 text-sm">
        <div>
          <dt class="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">• {{ t.item.painel.identificacao }}</dt>
          <dd class="flex items-start gap-2 rounded-md border border-default px-2.5 py-2">
            <UIcon name="i-lucide-hash" class="mt-0.5 size-3.5 text-muted" />
            <span><span class="block text-[10px] uppercase text-muted">{{ t.item.painel.id }}</span><span class="font-medium text-highlighted">{{ item.id }}</span></span>
          </dd>
        </div>
        <div>
          <dt class="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">• {{ t.item.painel.origem }}</dt>
          <dd class="flex flex-col divide-y divide-default rounded-md border border-default">
            <span class="flex items-start gap-2 px-2.5 py-2">
              <UIcon name="i-lucide-activity" class="mt-0.5 size-3.5 text-muted" />
              <span><span class="block text-[10px] uppercase text-muted">{{ t.item.painel.status }}</span><span class="font-medium text-highlighted">{{ t.item.painel.ativo }}</span></span>
            </span>
            <span class="flex items-start gap-2 px-2.5 py-2">
              <UIcon name="i-lucide-mail" class="mt-0.5 size-3.5 text-muted" />
              <span class="min-w-0"><span class="block text-[10px] uppercase text-muted">{{ t.item.painel.solicitante }}</span><span class="block truncate font-medium text-highlighted">{{ item.solicitante }}</span></span>
            </span>
          </dd>
        </div>
        <div>
          <dt class="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">• {{ t.item.painel.historico }}</dt>
          <dd class="flex flex-col divide-y divide-default rounded-md border border-default">
            <span class="flex items-start gap-2 px-2.5 py-2">
              <UIcon name="i-lucide-calendar" class="mt-0.5 size-3.5 text-muted" />
              <span><span class="block text-[10px] uppercase text-muted">{{ t.item.painel.criado }}</span><span class="font-medium text-highlighted">{{ formato.format(new Date(item.created_at)) }}</span></span>
            </span>
            <span class="flex items-start gap-2 px-2.5 py-2">
              <UIcon name="i-lucide-calendar-check" class="mt-0.5 size-3.5 text-muted" />
              <span><span class="block text-[10px] uppercase text-muted">{{ t.item.painel.atualizado }}</span><span class="font-medium text-highlighted">{{ formato.format(new Date(item.updated_at)) }}</span></span>
            </span>
          </dd>
        </div>
      </dl>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Abas (cópia) -->
      <nav class="flex items-center gap-1 overflow-x-auto border-b border-default px-3" role="tablist">
        <template v-for="a in ABAS" :key="a.chave">
          <button
            type="button"
            role="tab"
            :aria-selected="abaDoItem === a.chave"
            class="flex shrink-0 items-center gap-1.5 border-b-2 px-2.5 py-2.5 text-sm transition-colors"
            :class="abaDoItem === a.chave ? 'border-primary text-primary' : 'border-transparent text-toned hover:text-highlighted'"
            @click="abaDoItem = a.chave"
          >
            <UIcon :name="a.icone" class="size-4" />
            {{ t.item.abas[a.chave] }}
          </button>
          <UDropdownMenu v-if="a.chave === 'tarefas'" :items="menuDaAba" :content="{ align: 'start' }">
            <UButton icon="i-lucide-chevron-down" color="neutral" variant="ghost" size="xs" class="-ml-1" :aria-label="t.item.abas.tarefas" />
          </UDropdownMenu>
        </template>
      </nav>

      <Transition mode="out-in" enter-active-class="transition-opacity duration-150" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-100" leave-to-class="opacity-0">
        <!-- Visão Geral (maquete do formulário) -->
        <div v-if="abaDoItem === 'visaoGeral'" key="visao" class="flex flex-1 flex-col">
          <div class="mx-auto grid w-full max-w-3xl grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            <UFormField :label="campo('titulo')!.name" required class="sm:col-span-2">
              <UInput v-model="form.title" class="w-full" />
            </UFormField>
            <UFormField :label="campo('status')!.name" required>
              <USelect v-model="form.status" :items="opcoesDe('status')" class="w-full" />
            </UFormField>
            <UFormField :label="campo('tipo')!.name">
              <USelect v-model="form.tipo" :items="opcoesDe('tipo')" class="w-full" />
            </UFormField>
            <UFormField :label="campo('prioridade')!.name">
              <URadioGroup v-model="form.prioridade" :items="opcoesDe('prioridade')" orientation="horizontal" />
            </UFormField>
            <UFormField :label="campo('responsavel_produto')!.name">
              <UInput :model-value="item.responsavel" icon="i-lucide-user" class="w-full" />
            </UFormField>
          </div>
          <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-150" leave-to-class="opacity-0 translate-y-2">
            <div v-if="sujo" class="sticky bottom-16 mx-auto mt-auto flex w-full max-w-3xl items-center gap-2 rounded-lg border border-default bg-elevated px-4 py-2.5 shadow-sm">
              <UIcon name="i-lucide-circle-alert" class="size-4 text-warning" />
              <span class="text-sm text-toned">{{ t.item.alteracoes }}</span>
              <span class="ml-auto flex gap-2">
                <UButton :label="t.item.sairSemSalvar" color="neutral" variant="ghost" size="sm" @click="form = { ...item }" />
                <UButton :label="t.item.salvar" size="sm" :loading="salvando" @click="salvar" />
              </span>
            </div>
          </Transition>
        </div>

        <!-- Tarefas -->
        <div v-else-if="abaDoItem === 'tarefas'" key="tarefas" class="flex flex-1 flex-col">
          <!-- PROPOSTA: a mudança que a janela guardou -->
          <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
            <div v-if="pendenteAqui" class="mx-3 mt-3 flex flex-wrap items-center gap-3 rounded-lg border px-4 py-3 transition-colors duration-300" :class="contagem.abertas ? 'border-warning/40 bg-warning/5' : 'border-success/40 bg-success/5'">
              <UIcon :name="contagem.abertas ? 'i-lucide-list-checks' : 'i-lucide-circle-check'" class="size-5 shrink-0" :class="contagem.abertas ? 'text-warning' : 'text-success'" />
              <div class="min-w-0 flex-1">
                <p class="text-sm font-medium text-highlighted">{{ t.tarefas.pendente.titulo(resumoPendente) }}</p>
                <p class="text-xs text-toned">
                  {{ contagem.abertas ? t.tarefas.pendente.descricao(contagem.total - contagem.abertas, contagem.total) : t.tarefas.pendente.pronta }}
                </p>
                <UProgress :model-value="contagem.total - contagem.abertas" :max="contagem.total || 1" size="xs" :color="contagem.abertas ? 'warning' : 'success'" class="mt-2 max-w-sm" />
              </div>
              <UTooltip :text="t.janela.moverAjuda" :disabled="!contagem.abertas">
                <UButton :label="acaoPendente" icon="i-lucide-move-right" size="sm" :color="contagem.abertas ? 'neutral' : 'primary'" :variant="contagem.abertas ? 'subtle' : 'solid'" :disabled="!!contagem.abertas" :loading="movendoPendente" @click="moverPendente" />
              </UTooltip>
              <UButton :label="t.tarefas.pendente.descartar" color="neutral" variant="ghost" size="sm" @click="pendente = null" />
            </div>
          </Transition>

          <!-- Visões (cópia) -->
          <div class="flex items-center gap-2 border-b border-default px-3 py-2">
            <UButton :label="visao === 'rapidas' ? t.familia.rapida : t.familia.programada" icon="i-lucide-clipboard-check" color="primary" variant="soft" size="sm" class="max-w-40" :ui="{ label: 'truncate' }" />
            <USeparator orientation="vertical" class="h-5" />
            <UButton :label="t.tarefas.visualizar" icon="i-lucide-plus" color="neutral" variant="ghost" size="sm" @click="fora" />
          </div>

          <!-- Ferramentas (cópia) -->
          <div class="flex items-center gap-4 border-b border-default px-3 py-2">
            <UInput icon="i-lucide-search" :placeholder="visao === 'rapidas' ? t.tarefas.pesquisar : t.tarefas.busca" variant="none" size="sm" class="w-48" />
            <span class="flex items-center gap-1.5 text-xs text-muted"><UIcon name="i-lucide-calendar" class="size-4" />{{ t.tarefas.criadoEm }}</span>
            <span class="flex items-center gap-1.5 text-xs text-muted"><UIcon name="i-lucide-arrow-up-down" class="size-4" />{{ t.tarefas.todoOPeriodo }}</span>
            <span class="ml-auto flex items-center gap-1">
              <UButton icon="i-lucide-file-down" color="neutral" variant="ghost" size="xs" aria-label="Exportar" @click="fora" />
              <UButton icon="i-lucide-columns-2" color="neutral" variant="ghost" size="xs" aria-label="Colunas" @click="fora" />
              <UButton v-if="visao === 'rapidas'" icon="i-lucide-archive" color="neutral" variant="ghost" size="xs" aria-label="Arquivadas" @click="fora" />
              <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="xs" aria-label="Lixeira" @click="fora" />
              <UButton v-if="visao === 'rapidas'" :label="t.tarefas.novaTarefa" icon="i-lucide-plus" color="primary" variant="soft" size="xs" class="ml-1" @click="fora" />
              <UButton icon="i-lucide-chevron-up" color="neutral" variant="ghost" size="xs" aria-label="Recolher" />
            </span>
          </div>

          <div class="flex flex-wrap items-center gap-2 px-3 py-2">
            <UButton :label="visao === 'rapidas' ? t.tarefas.filtrosPorCampo : t.tarefas.filtrosDeCampo" icon="i-lucide-list-filter" color="neutral" variant="outline" size="xs" @click="fora" />
            <template v-if="visao === 'programadas'">
              <UBadge v-for="c in chips" :key="c.rotulo" :label="c.rotulo" :icon="c.icone" :color="c.cor" variant="outline" size="md" />
            </template>
          </div>

          <div class="min-h-0 flex-1 overflow-x-auto px-3 pb-3">
            <ClientOnly v-if="visao === 'rapidas'">
              <EnKanbanBoard
                :data="cartoesRapidas"
                :card-map="cartaoRapida"
                :columns="colunasRapidas"
                group-by="status"
                primary-key="id"
                storage-key="prototipo-tarefas-do-item"
                :stagger-column-ms="60"
                :locale="idioma"
                :on-move-to="moverRapida"
                :on-edit="fora"
                :on-open-page="fora"
                :on-trash-card="fora"
                @drop="(x: Record<string, unknown>, _c: string, v: string) => moverRapida(x, v)"
                @card-click="fora"
              />
            </ClientOnly>

            <EnTable v-else :columns="colunasProgramadas" :rows="linhasProgramadas" :locale="idioma">
              <template #actions="{ row }">
                <UDropdownMenu :items="menuProgramada(row)" :content="{ align: 'start' }">
                  <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.regras.colunas.acoes" />
                </UDropdownMenu>
              </template>
              <template #cell-status="{ row }">
                <UBadge :label="t.statusProgramada[(row as TarefaProgramada & { status: string }).status]" :color="COR_PROGRAMADA[(row as TarefaProgramada).work_status]" variant="subtle" size="sm" :icon="ICONE_PROGRAMADA[(row as TarefaProgramada).work_status]" />
              </template>
              <template #cell-sla="{ row }">
                <UBadge :label="t.tarefas.sla[(row as TarefaProgramada).sla]" :color="(row as TarefaProgramada).sla === 'atrasado' ? 'error' : 'success'" variant="subtle" size="sm" />
              </template>
              <template #cell-referencia="{ row }">
                <UBadge :label="String((row as Record<string, unknown>).referencia)" color="info" variant="soft" size="sm" />
              </template>
            </EnTable>
          </div>

          <!-- Rodapé (cópia) -->
          <div class="flex items-center gap-3 border-t border-default px-4 py-2 text-xs text-toned">
            <span>{{ t.tarefas.mostrando(quantos) }}</span>
            <span class="ml-auto rounded-md border border-default px-2 py-1">{{ t.tarefas.porPagina(visao === 'rapidas' ? 500 : 100) }}</span>
            <span class="flex gap-1">
              <UButton icon="i-lucide-chevrons-left" color="neutral" variant="outline" size="xs" aria-label="Primeira" />
              <UButton icon="i-lucide-chevron-left" color="neutral" variant="outline" size="xs" aria-label="Anterior" />
              <UButton label="1" size="xs" />
              <UButton icon="i-lucide-chevron-right" color="neutral" variant="outline" size="xs" aria-label="Próxima" />
              <UButton icon="i-lucide-chevrons-right" color="neutral" variant="outline" size="xs" aria-label="Última" />
            </span>
          </div>
        </div>

        <div v-else key="fora" class="p-6 text-sm text-muted">{{ t.item.abaFora }}</div>
      </Transition>
    </div>

    <JanelaTarefas
      v-model:open="janela"
      :t="t"
      :item="item"
      :mudanca="mudancaDoForm"
      modo="salvar"
      :origem-rotulo="deParaDoForm.de"
      :destino-rotulo="deParaDoForm.para"
      @mover="moverPelaJanela"
      @cancelar="() => {}"
      @abrir-tarefas="irParaTarefasPelaJanela"
    />
  </div>
</template>
