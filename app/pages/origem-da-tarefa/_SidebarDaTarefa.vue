<script setup lang="ts">
/**
 * A coluna da esquerda do detalhe da tarefa: a sidebar de entidade do develop.
 *
 * Cópia do develop em 03/12/2026: título "Tarefa", ícone, nome, referência do
 * item, selos de status e atraso, e a lista DETALHES (ID, Ticket, Responsável,
 * Vencimento, Prazo final, Concluída em, Criado em, Atualizado em). Recolhida,
 * vira uma coluna de ícones, e cada ícone abre o detalhe ao passar o mouse.
 *
 * Proposta, no padrão que a Tarefa Programada já usa ("Nome do Fluxo" e
 * "Etapa do Fluxo"):
 *  1. 3 itens novos depois de Ticket: Fluxo, Execução e Etapa do Fluxo;
 *  2. Fluxo e Execução viram link quando quem vê pode abrir; sem acesso, cadeado com a explicação;
 *  3. 1 aviso curto embaixo da lista, quando há o que dizer (o fluxo espera, sem acesso, apagado...).
 */
import type { Task } from '@be-enlighten/enspace-sdk-schemas'
import type { Textos } from './textos'
import { preencher } from './textos'
import type { Origem } from './origem'
import { dataCurta, dataHora } from './origem'
import { hoje as agora, itens, pessoas } from './mocks'

const props = defineProps<{
  t: Textos
  idioma: string
  tarefa: Task
  origem: Origem | null
  comoEHoje: boolean
  recolhida: boolean
}>()

const emit = defineEmits<{
  abrirFluxo: [id: number]
  verExecucao: [id: number]
}>()

const toast = useToast()

interface Detalhe {
  chave: string
  icone: string
  rotulo: string
  valor: string
  /** O que se copia; sem ele, copia o valor. */
  copia?: string
  /** Item da proposta: fora do modo "Como é hoje". */
  proposta?: boolean
  /** Link: só para quem pode abrir. */
  acao?: () => void
  acaoRotulo?: string
  /** Sem acesso: cadeado com a explicação. */
  cadeado?: string
  /** Texto curto depois do valor, em cinza ("apagado"). */
  nota?: string
  selo?: { label: string, color: 'neutral' | 'info' | 'success' | 'warning' | 'error' }
}

const status = computed(() => props.tarefa.status as 'pending' | 'working' | 'blocked' | 'completed')
const concluida = computed(() => status.value === 'completed')
const atrasada = computed(() => !concluida.value && !!props.tarefa.due_date && (props.tarefa.due_date as Date) < agora)

const item = computed(() => props.tarefa.item ? itens[props.tarefa.item as number] ?? null : null)
const fluxo = computed(() => !props.comoEHoje && props.origem?.tipo === 'fluxo' ? props.origem : null)

/** Os selos: o develop mostra o status cru ("pending"). A proposta não mexe nisso; o achado está no DECISOES. */
const selos = computed(() => {
  const lista: { label: string, color: 'neutral' | 'error' }[] = [{ label: status.value, color: 'neutral' }]
  if (atrasada.value) lista.push({ label: props.t.painel.atrasada, color: 'error' })
  return lista
})

const corDoEstado = { 'working': 'warning', 'completed': 'success', 'error': 'error', 'fora-do-historico': 'neutral' } as const

const quando = (d: unknown) => d ? dataHora(d as Date, props.idioma) : '-'

const detalhes = computed<Detalhe[]>(() => {
  const s = props.t.sidebar
  const lista: Detalhe[] = [
    { chave: 'id', icone: 'i-lucide-hash', rotulo: s.id, valor: `#${props.tarefa.id}` },
    { chave: 'ticket', icone: 'i-lucide-tag', rotulo: s.ticket, valor: item.value?.reference ?? '-' },
  ]

  const o = fluxo.value
  if (o) {
    lista.push({
      chave: 'fluxo',
      icone: 'i-lucide-workflow',
      rotulo: s.fluxo,
      valor: o.fluxoNome,
      proposta: true,
      acao: o.podeAbrir && !o.fluxoApagado ? () => emit('abrirFluxo', o.fluxoId) : undefined,
      acaoRotulo: preencher(props.t.origem.abrirFluxo, { fluxo: o.fluxoNome }),
      cadeado: !o.podeAbrir && !o.fluxoApagado ? props.t.origem.semAcesso : undefined,
      nota: o.fluxoApagado ? s.apagado : undefined,
    })
    lista.push({
      chave: 'execucao',
      icone: 'i-lucide-play',
      rotulo: s.execucao,
      valor: dataHora(o.execucaoInicio, props.idioma),
      copia: o.execucaoReferencia,
      proposta: true,
      acao: o.podeAbrir && o.execucaoEstado !== 'fora-do-historico' ? () => emit('verExecucao', o.execucaoId) : undefined,
      acaoRotulo: props.t.origem.verExecucao,
      cadeado: !o.podeAbrir && !o.fluxoApagado ? props.t.origem.semAcesso : undefined,
      selo: { label: props.t.origem.estados[o.execucaoEstado], color: corDoEstado[o.execucaoEstado] },
    })
    lista.push({ chave: 'etapa', icone: 'i-lucide-layers-3', rotulo: s.etapa, valor: o.no.etapa, proposta: true })
  }

  lista.push(
    { chave: 'responsavel', icone: 'i-lucide-user', rotulo: s.responsavel, valor: pessoas[props.tarefa.assigned_to as number]?.fullname ?? '-' },
    { chave: 'vencimento', icone: 'i-lucide-calendar-clock', rotulo: s.vencimento, valor: quando(props.tarefa.due_date) },
    { chave: 'prazo', icone: 'i-lucide-flag', rotulo: s.prazoFinal, valor: '-' },
    { chave: 'concluida', icone: 'i-lucide-calendar-check', rotulo: s.concluidaEm, valor: quando(props.tarefa.completed_at) },
    { chave: 'criado', icone: 'i-lucide-calendar-plus', rotulo: s.criadoEm, valor: quando(props.tarefa.created_at) },
    { chave: 'atualizado', icone: 'i-lucide-calendar-clock', rotulo: s.atualizadoEm, valor: quando(props.tarefa.updated_at ?? props.tarefa.created_at) },
  )
  return lista
})

/** O aviso embaixo da lista: 1 só, o que mais importa para quem lê. */
const aviso = computed(() => {
  const o = fluxo.value
  if (!o) return null
  if (o.fluxoApagado) return { cor: 'neutral' as const, icone: 'i-lucide-archive-x', texto: preencher(props.t.origem.apagado, { data: o.fluxoApagadoEm ? dataCurta(o.fluxoApagadoEm, props.idioma) : '' }) }
  if (!o.podeAbrir) return { cor: 'neutral' as const, icone: 'i-lucide-lock', texto: props.t.origem.semAcesso }
  if (o.execucaoEstado === 'fora-do-historico') return { cor: 'neutral' as const, icone: 'i-lucide-history', texto: props.t.origem.foraDoHistorico }
  if (o.execucaoEstado === 'error') return { cor: 'error' as const, icone: 'i-lucide-circle-alert', texto: props.t.origem.erroDepois }
  if (o.execucaoEstado === 'working' && !concluida.value) return { cor: 'info' as const, icone: 'i-lucide-hourglass', texto: props.t.origem.aguardando }
  return null
})

async function copiar(d: Detalhe) {
  try {
    await navigator.clipboard?.writeText(d.copia ?? d.valor)
  }
  catch {
    // Sem permissão de área de transferência no navegador: o aviso sai igual.
  }
  toast.add({ title: `${props.t.sidebar.copiar}: ${d.rotulo}`, icon: 'i-lucide-copy', color: 'neutral' })
}
</script>

<template>
  <!-- ─────────────── Recolhida: coluna de ícones (cópia do develop) ─────────────── -->
  <div v-if="recolhida" class="flex h-full min-h-0 flex-col items-center gap-3 overflow-y-auto px-2 py-3">
    <UAvatar icon="i-lucide-clipboard-list" size="lg" class="shrink-0" />

    <div class="flex flex-col items-center gap-2">
      <UTooltip v-for="s in selos" :key="s.label" :text="s.label">
        <span class="size-2 rounded-full" :class="s.color === 'error' ? 'bg-error/70' : 'bg-accented'" />
      </UTooltip>
    </div>

    <USeparator class="w-full" />

    <div class="flex flex-1 flex-col items-center gap-2 space-y-6">
      <UPopover v-for="d in detalhes" :key="d.chave" mode="hover">
        <UButton
          :icon="d.icone"
          color="neutral"
          variant="ghost"
          size="sm"
          :aria-label="d.rotulo"
          :class="d.proposta ? 'text-primary' : ''"
        />
        <template #content>
          <div class="max-w-72 p-2">
            <div class="flex items-start gap-3">
              <UIcon :name="d.icone" class="mt-0.5 size-4 shrink-0 text-muted" />
              <div class="min-w-0 flex-1">
                <p class="text-xs text-muted">
                  {{ d.rotulo }}
                </p>
                <ULink
                  v-if="d.acao"
                  as="button"
                  class="text-left text-sm font-medium text-primary underline-offset-4 hover:underline"
                  :aria-label="d.acaoRotulo"
                  @click="d.acao()"
                >
                  {{ d.valor }}
                </ULink>
                <p v-else class="text-sm font-medium">
                  {{ d.valor }}
                  <span v-if="d.nota" class="font-normal text-muted">({{ d.nota }})</span>
                </p>
              </div>
            </div>
          </div>
        </template>
      </UPopover>
    </div>
  </div>

  <!-- ─────────────── Aberta (cópia do develop, com os 3 itens da proposta) ─────────────── -->
  <div v-else class="flex h-full min-h-0 flex-col overflow-y-auto">
    <div class="flex flex-col space-y-4 p-4">
      <div class="flex flex-1 flex-col items-center space-y-3 pt-2 text-center">
        <span class="w-full text-start text-sm font-semibold text-highlighted">{{ t.sidebar.tarefa }}</span>
        <USeparator />
        <UUser
          :name="tarefa.name"
          :description="item?.reference ?? '-'"
          orientation="vertical"
          :avatar="{ icon: 'i-lucide-clipboard-list' }"
          size="2xl"
          :ui="{ root: 'items-center justify-center', description: 'text-xs' }"
        />
        <div class="flex flex-wrap items-center justify-center gap-2">
          <UBadge v-for="s in selos" :key="s.label" :label="s.label" :color="s.color" variant="subtle" size="sm" />
        </div>
      </div>

      <USeparator />

      <div class="flex-1 space-y-3">
        <span class="text-xs font-semibold uppercase tracking-wide text-highlighted">{{ t.sidebar.detalhes }}</span>

        <div class="space-y-3">
          <div
            v-for="d in detalhes"
            :key="d.chave"
            class="group flex items-start gap-3"
            :style="d.proposta ? 'animation: entrada .3s ease-out both' : undefined"
          >
            <UIcon :name="d.icone" class="mt-0.5 size-4 shrink-0" :class="d.proposta ? 'text-primary' : 'text-muted'" />
            <div class="min-w-0 flex-1">
              <p class="text-xs text-muted">
                {{ d.rotulo }}
              </p>
              <div class="flex items-center gap-1.5">
                <ULink
                  v-if="d.acao"
                  as="button"
                  class="truncate text-left text-sm font-medium text-highlighted underline decoration-dotted underline-offset-4 hover:text-primary"
                  :aria-label="d.acaoRotulo"
                  :title="d.valor"
                  @click="d.acao()"
                >
                  {{ d.valor }}
                </ULink>
                <p v-else class="truncate text-sm font-medium" :class="d.nota ? 'text-muted' : ''" :title="d.valor">
                  {{ d.valor }}
                  <span v-if="d.nota" class="font-normal">({{ d.nota }})</span>
                </p>

                <UTooltip v-if="d.cadeado" :text="d.cadeado" :content="{ side: 'right' }" :ui="{ content: 'h-auto max-w-64 whitespace-normal py-1.5' }">
                  <UIcon name="i-lucide-lock" class="size-3.5 shrink-0 text-muted" :aria-label="d.cadeado" />
                </UTooltip>

                <UButton
                  v-if="d.valor && d.valor !== '-'"
                  icon="i-lucide-copy"
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  square
                  class="shrink-0 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                  :aria-label="`${t.sidebar.copiar}: ${d.rotulo}`"
                  @click="copiar(d)"
                />
              </div>
              <UBadge v-if="d.selo" :label="d.selo.label" :color="d.selo.color" variant="subtle" size="sm" class="mt-1" />
            </div>
          </div>
        </div>

        <!-- PROPOSTA: o aviso, no lugar do slot after-details -->
        <UAlert
          v-if="aviso"
          :icon="aviso.icone"
          :color="aviso.cor"
          variant="subtle"
          :description="aviso.texto"
          :ui="{ root: 'p-2.5 gap-2', icon: 'size-4', description: 'text-xs' }"
          style="animation: entrada .3s ease-out both"
        />
      </div>
    </div>
  </div>
</template>
