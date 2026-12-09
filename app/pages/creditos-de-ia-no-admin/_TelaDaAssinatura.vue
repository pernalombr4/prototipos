<script setup lang="ts">
/**
 * Detalhes da Assinatura (/a/subscriptions/:id, develop, 2026-12-09). Igual a hoje: a barra com o título
 * que sai como chave crua ("entities.subscriptions.singleTitle"), "Assinatura #n", a referência, o selo
 * de status e os detalhes (ID, Referência, Workspace, Plano atual, Início, Início do período, Fim do
 * período, Plano pendente, Cancelada em, Terminada em, Criado em). À direita, o aviso de que a assinatura
 * se gerencia pelo workspace.
 *
 * O que muda: o aviso ganha o botão "Abrir workspace", que leva à aba Plano, e as cotas do período
 * aparecem abaixo dele.
 */
import type { Textos } from './textos'
import type { Selo, Detalhe } from './_BarraDaEntidade.vue'
import { useCreditos } from './estado'
import { data } from './apoio'
import BarraDaEntidade from './_BarraDaEntidade.vue'
import CotasDoPeriodo from './_CotasDoPeriodo.vue'

const props = defineProps<{ t: Textos, assinaturaId: number, estadoCotas: 'normal' | 'carregando' | 'erro' }>()
const emit = defineEmits<{ abrirWorkspace: [id: number], tentarDeNovo: [] }>()
const { assinaturas, workspace, plano } = useCreditos()

const a = computed(() => assinaturas.value.find(x => x.id === props.assinaturaId)!)
const ta = computed(() => props.t.assinatura)
const d = (iso?: string | null) => iso ? data(iso, props.t.locale, true) : '-'

const selos = computed<Selo[]>(() => [{ color: a.value.status === 'active' ? 'success' : 'warning', label: props.t.plano.statusOpcoes[a.value.status], icon: 'i-lucide-circle-check' }])
const detalhes = computed<Detalhe[]>(() => {
  const x = ta.value.attr
  return [
    { label: x.id, value: `#${a.value.id}`, icon: 'i-lucide-hash' },
    { label: x.referencia, value: a.value.reference, icon: 'i-lucide-tag' },
    { label: x.workspace, value: workspace(a.value.workspace)?.name ?? '-', icon: 'i-lucide-briefcase' },
    { label: x.planoAtual, value: plano(a.value.plano)!.name, icon: 'i-lucide-package' },
    { label: x.inicio, value: d(a.value.started_at), icon: 'i-lucide-play' },
    { label: x.inicioPeriodo, value: d(a.value.current_period_start), icon: 'i-lucide-calendar' },
    { label: x.fimPeriodo, value: d(a.value.current_period_end), icon: 'i-lucide-calendar-check' },
    { label: x.pendente, value: a.value.planoPendente ? plano(a.value.planoPendente)!.name : '-', icon: 'i-lucide-arrow-down' },
    { label: x.canceladaEm, value: '-', icon: 'i-lucide-ban' },
    { label: x.terminadaEm, value: '-', icon: 'i-lucide-circle-stop' },
    { label: x.criadoEm, value: d(a.value.created_at), icon: 'i-lucide-calendar-plus' },
  ]
})
</script>

<template>
  <div class="flex h-full py-2 pl-3">
    <div class="min-w-0 shrink-0 overflow-y-auto pt-2" style="width: clamp(18rem, 36%, 37.5rem)">
      <BarraDaEntidade
        :entidade="ta.singleTitle"
        :detalhes-titulo="t.carteira.detalhes"
        icone="i-lucide-credit-card"
        :titulo="ta.titulo(a.id)"
        :subtitulo="a.reference"
        :selos="selos"
        :detalhes="detalhes"
        :acoes="[]"
      />
    </div>
    <div class="group ml-2 flex w-4 shrink-0 items-center justify-center py-4 lg:w-6" aria-hidden="true">
      <div class="h-full w-0.5 rounded-full bg-elevated/60 transition-colors group-hover:bg-primary/50" />
    </div>
    <div class="min-w-0 flex-1 space-y-6 overflow-auto p-4">
      <div class="flex flex-wrap items-center justify-center gap-3 rounded-lg border border-default p-6 text-sm text-muted">
        <UIcon name="i-lucide-info" class="size-4" />
        <span>{{ ta.aviso }}</span>
        <UButton :label="ta.abrirWorkspace" icon="i-lucide-briefcase" size="sm" color="neutral" variant="outline" @click="emit('abrirWorkspace', a.workspace)" />
      </div>
      <CotasDoPeriodo :t="t" :workspace-id="a.workspace" :estado="estadoCotas" @tentar-de-novo="emit('tentarDeNovo')" />
    </div>
  </div>
</template>
