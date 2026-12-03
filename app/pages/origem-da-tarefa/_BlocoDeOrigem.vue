<script setup lang="ts">
/**
 * O bloco Origem, no topo do detalhe da tarefa. É o centro da proposta.
 *
 * Responde, nesta ordem, as 3 perguntas de quem recebe a tarefa:
 *  1. de onde veio (o fluxo, sempre pelo nome, mesmo sem acesso ou apagado);
 *  2. qual rodada do fluxo a criou (a execução, pela data e hora);
 *  3. por que existe e o que acontece ao concluir (a etapa, o item e o aviso).
 *
 * O link para o fluxo e para a execução só aparece para quem pode abrir.
 * Quem não pode vê o nome e a explicação, nunca um link que leva a erro.
 */
import type { Textos } from './textos'
import { preencher } from './textos'
import type { Origem } from './origem'
import { dataCurta, dataHora } from './origem'
import { pessoas } from './mocks'

const props = defineProps<{
  t: Textos
  idioma: string
  origem: Origem
  /** Status da tarefa: o aviso "o fluxo espera esta tarefa" só vale enquanto ela está aberta. */
  tarefaConcluida: boolean
}>()

const emit = defineEmits<{
  abrirFluxo: [id: number]
  verExecucao: [id: number]
  abrirItem: [reference: string]
}>()

const toast = useToast()

const corDoEstado = {
  'working': 'warning',
  'completed': 'success',
  'error': 'error',
  'fora-do-historico': 'neutral',
} as const

const gatilho = computed(() => {
  const o = props.origem
  if (o.tipo !== 'fluxo' || !o.gatilho) return null
  const g = props.t.origem.gatilhos
  switch (o.gatilho.tipo) {
    case 'manual': return preencher(g.manual, { pessoa: pessoas[o.gatilho.pessoa!]?.fullname ?? '' })
    case 'item-criado': return preencher(g.itemCriado, { categoria: o.gatilho.categoria! })
    case 'item-movido': return preencher(g.itemMovido, { categoria: o.gatilho.categoria!, etapa: o.gatilho.etapa! })
    default: return g.agendado
  }
})

/** O aviso de baixo: 1 só, o que mais importa para quem lê. */
const aviso = computed(() => {
  const o = props.origem
  if (o.tipo !== 'fluxo') return null
  if (o.fluxoApagado) return { cor: 'neutral' as const, icone: 'i-lucide-archive-x', texto: preencher(props.t.origem.apagado, { data: o.fluxoApagadoEm ? dataCurta(o.fluxoApagadoEm, props.idioma) : '' }) }
  if (!o.podeAbrir) return { cor: 'neutral' as const, icone: 'i-lucide-lock', texto: props.t.origem.semAcesso }
  if (o.execucaoEstado === 'fora-do-historico') return { cor: 'neutral' as const, icone: 'i-lucide-history', texto: props.t.origem.foraDoHistorico }
  if (o.execucaoEstado === 'error') return { cor: 'error' as const, icone: 'i-lucide-circle-alert', texto: props.t.origem.erroDepois }
  if (o.execucaoEstado === 'working' && !props.tarefaConcluida) return { cor: 'info' as const, icone: 'i-lucide-hourglass', texto: props.t.origem.aguardando }
  return null
})

const podeVerExecucao = computed(() =>
  props.origem.tipo === 'fluxo' && props.origem.podeAbrir && props.origem.execucaoEstado !== 'fora-do-historico',
)

async function copiar(codigo: string) {
  try {
    await navigator.clipboard?.writeText(codigo)
  }
  catch {
    // Sem permissão de área de transferência no navegador: o aviso sai igual.
  }
  toast.add({ title: props.t.origem.codigoCopiado, icon: 'i-lucide-copy', color: 'neutral' })
}
</script>

<template>
  <section
    class="rounded-lg border border-default bg-elevated/30"
    aria-labelledby="titulo-origem"
    style="animation: entrada .25s ease-out both"
  >
    <header class="flex items-center gap-2 border-b border-default px-4 py-2.5">
      <UIcon name="i-lucide-git-fork" class="size-4 text-muted" />
      <h3 id="titulo-origem" class="text-sm font-semibold text-highlighted">
        {{ t.origem.titulo }}
      </h3>
    </header>

    <!-- ─────────────── Criada por fluxo ─────────────── -->
    <div v-if="origem.tipo === 'fluxo'" class="space-y-4 p-4">
      <!-- 1. O fluxo -->
      <div class="flex items-start gap-3">
        <span
          class="flex size-9 shrink-0 items-center justify-center rounded-md"
          :class="origem.fluxoApagado ? 'bg-elevated text-dimmed' : 'bg-primary/10 text-primary'"
        >
          <UIcon :name="origem.fluxoIcone" class="size-4.5" />
        </span>
        <div class="min-w-0 flex-1">
          <p class="text-xs text-muted">
            {{ t.origem.criadaPeloFluxo }}
          </p>
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
            <ULink
              v-if="origem.podeAbrir"
              as="button"
              class="text-left text-sm font-semibold text-highlighted underline-offset-4 hover:text-primary hover:underline"
              :aria-label="preencher(t.origem.abrirFluxo, { fluxo: origem.fluxoNome })"
              @click="emit('abrirFluxo', origem.fluxoId)"
            >
              {{ origem.fluxoNome }}
              <UIcon name="i-lucide-arrow-up-right" class="ml-0.5 inline size-3.5 align-[-2px] text-muted" />
            </ULink>
            <span
              v-else
              class="text-sm font-semibold"
              :class="origem.fluxoApagado ? 'text-muted' : 'text-highlighted'"
            >
              {{ origem.fluxoNome }}
            </span>

            <UBadge
              v-if="origem.fluxoApagado"
              :label="t.origem.apagadoRotulo"
              icon="i-lucide-archive-x"
              color="neutral"
              variant="subtle"
              size="sm"
            />
            <UBadge
              v-else-if="!origem.podeAbrir"
              :label="t.origem.semAcessoRotulo"
              icon="i-lucide-lock"
              color="neutral"
              variant="subtle"
              size="sm"
            />
          </div>
        </div>
      </div>

      <!-- 2. A execução -->
      <div class="flex items-start gap-3">
        <span class="flex size-9 shrink-0 items-center justify-center rounded-md bg-elevated text-muted">
          <UIcon name="i-lucide-play" class="size-4" />
        </span>
        <div class="min-w-0 flex-1">
          <p class="text-xs text-muted">
            {{ t.origem.execucao }}
          </p>
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span class="text-sm font-medium text-highlighted">
              {{ preencher(t.origem.execucaoDe, { data: dataHora(origem.execucaoInicio, idioma) }) }}
            </span>
            <UBadge
              :label="t.origem.estados[origem.execucaoEstado]"
              :color="corDoEstado[origem.execucaoEstado]"
              variant="subtle"
              size="sm"
            />
          </div>
          <div class="mt-1 flex items-center gap-1">
            <code class="truncate font-mono text-xs text-muted">{{ origem.execucaoReferencia }}</code>
            <UTooltip :text="t.origem.copiarCodigo">
              <UButton
                icon="i-lucide-copy"
                color="neutral"
                variant="ghost"
                size="xs"
                :aria-label="t.origem.copiarCodigo"
                @click="copiar(origem.execucaoReferencia)"
              />
            </UTooltip>
          </div>
        </div>
        <UButton
          v-if="podeVerExecucao"
          :label="t.origem.verExecucao"
          trailing-icon="i-lucide-arrow-right"
          color="primary"
          variant="soft"
          size="sm"
          class="shrink-0"
          @click="emit('verExecucao', origem.execucaoId)"
        />
      </div>

      <!-- 3. O resto que explica a tarefa -->
      <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-default pt-3 text-sm">
        <dt class="text-muted">
          {{ t.origem.etapa }}
        </dt>
        <dd class="text-default">
          {{ origem.no.etapa }}
        </dd>

        <template v-if="origem.item">
          <dt class="text-muted">
            {{ t.origem.item }}
          </dt>
          <dd>
            <ULink
              as="button"
              class="text-left text-default underline-offset-4 hover:text-primary hover:underline"
              @click="emit('abrirItem', origem.item.reference)"
            >
              <span class="font-mono text-xs text-muted">{{ origem.item.reference }}</span>
              {{ origem.item.titulo }}
              <span class="text-muted">· {{ origem.item.categoria }}</span>
            </ULink>
          </dd>
        </template>

        <template v-if="gatilho">
          <dt class="text-muted">
            {{ t.origem.disparo }}
          </dt>
          <dd class="text-default">
            {{ gatilho }}
          </dd>
        </template>
      </dl>

      <UAlert
        v-if="aviso"
        :icon="aviso.icone"
        :color="aviso.cor"
        variant="subtle"
        :description="aviso.texto"
        :ui="{ description: 'text-sm' }"
      />
    </div>

    <!-- ─────────────── Criada à mão ─────────────── -->
    <div v-else class="flex items-center gap-3 p-4">
      <UAvatar :text="pessoas[origem.criador]?.iniciais" size="sm" />
      <div class="min-w-0">
        <p class="text-xs text-muted">
          {{ t.origem.manualTitulo }}
        </p>
        <p class="text-sm text-highlighted">
          {{ preencher(t.origem.manual, { pessoa: pessoas[origem.criador]?.fullname ?? '', data: dataHora(origem.criadaEm, idioma) }) }}
        </p>
      </div>
    </div>
  </section>
</template>
