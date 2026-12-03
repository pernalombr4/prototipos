<script setup lang="ts">
/**
 * A tela da flag: barra lateral da entidade e abas (entity/features/view/one/Page.vue e
 * shared/Tabs.vue, develop, 2026-12-02). É a mesma na gaveta da lista (barra recolhida) e na
 * página "Feature Details" (barra aberta).
 *
 * O que muda:
 * - selos: sai "Habilitada/Desabilitada"; entram o estado no ambiente e o porte;
 * - detalhes: sai "Oculta"; entra a data de virada, quando há;
 * - menu de 3 pontos: "Habilitar Feature/Desabilitar Feature" vira "Desligar a flag" (com a mesma
 *   confirmação do formulário) ou, com a flag desligada, "Mudar o estado" (abre a aba Dados);
 * - abas: entram Workspaces, logo depois de Dados, e Histórico, no fim. As de hoje ficam na ordem.
 *
 * Traduções, Estatísticas, Preferências e Feedbacks não mudam: aparecem só os rótulos, para mostrar
 * onde as abas novas entram, e o conteúdo é o aviso de que ficam como estão.
 */
import type { DropdownMenuItem, TabsItem } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Selo, Detalhe } from './_BarraDaEntidade.vue'
import { data, opcoesDeEstado, opcoesDePorte } from './apoio'
import { useFlags } from './estado'
import BarraDaEntidade from './_BarraDaEntidade.vue'
import AbaDados from './_AbaDados.vue'
import AbaWorkspaces from './_AbaWorkspaces.vue'
import AbaHistorico from './_AbaHistorico.vue'
import Confirmacao from './_Confirmacao.vue'

const props = defineProps<{ t: Textos, flagId: number, marcarNovo: boolean, recolhida?: boolean }>()
const emit = defineEmits<{ abrirWorkspace: [id: number] }>()
const aba = defineModel<string>('aba', { default: 'dados' })

const { flag, lista, mudarEstado } = useFlags()
const toast = useToast()
const f = computed(() => flag(props.flagId)!)

const selos = computed<Selo[]>(() => {
  const t = props.t
  const e = opcoesDeEstado(t).find(o => o.value === f.value.estado)!
  const p = opcoesDePorte(t).find(o => o.value === f.value.porte)!
  return [
    { color: ({ alpha: 'warning', beta: 'info', experimental: 'error', stable: 'success' } as const)[f.value.status], label: t.feature.status[f.value.status] },
    { color: ({ low: 'success', medium: 'warning', high: 'error' } as const)[f.value.risk], label: t.feature.riscoBadge(t.feature.risco[f.value.risk]) },
    { color: e.color, label: e.label, icon: e.icon, novo: true },
    { color: p.color, label: `${t.porte.titulo}: ${p.label}`, novo: true },
  ]
})

const detalhes = computed<Detalhe[]>(() => {
  const t = props.t
  const d: Detalhe[] = [
    { label: t.feature.attr.id, value: `#${f.value.id}`, icon: 'i-lucide-hash' },
    { label: t.feature.attr.chave, value: f.value.key, icon: 'i-lucide-key' },
    { label: t.feature.attr.padrao, value: f.value.default_value ? t.tabela.sim : t.tabela.nao, icon: 'i-lucide-toggle-right' },
    { label: t.feature.attr.criadoEm, value: data(f.value.created_at, t.locale, true), icon: 'i-lucide-calendar-plus' },
  ]
  if (f.value.virada && f.value.estado !== 'on') {
    d.push({ label: t.virada.titulo, value: `${data(f.value.virada, t.locale, true)} (UTC−3)`, icon: 'i-lucide-calendar-clock', novo: true })
  }
  return d
})

const confirmarDesligar = ref(false)
const ligados = computed(() => lista.value.filter(l => l.flagId === props.flagId && l.ligada).length)
const acoes = computed<DropdownMenuItem[][]>(() => [[
  f.value.estado === 'off'
    ? { label: props.t.acaoFlag.mudar, icon: 'i-lucide-toggle-right', color: 'success', onSelect: () => { aba.value = 'dados' } }
    : { label: props.t.acaoFlag.desligar, icon: 'i-lucide-power-off', color: 'warning', onSelect: () => { confirmarDesligar.value = true } },
]])
function desligar() {
  mudarEstado(props.flagId, 'off')
  toast.add({ title: props.t.feature.form.sucesso, color: 'success', icon: 'i-lucide-circle-check' })
}

const abas = computed<TabsItem[]>(() => {
  const t = props.t
  const novo = props.marcarNovo ? { label: t.casca.novo, variant: 'soft' as const, size: 'sm' as const } : undefined
  const qtd = lista.value.filter(l => l.flagId === props.flagId).length
  return [
    { value: 'dados', label: t.feature.abas.dados, icon: 'i-lucide-database', slot: 'dados' as const },
    { value: 'workspaces', label: t.feature.abas.workspaces, icon: 'i-lucide-building-2', slot: 'workspaces' as const, badge: novo ?? (qtd ? { label: String(qtd), color: 'neutral', variant: 'subtle', size: 'sm' } : undefined) },
    { value: 'traducoes', label: t.feature.abas.traducoes, icon: 'i-lucide-languages', slot: 'igual' as const },
    { value: 'estatisticas', label: t.feature.abas.estatisticas, icon: 'i-lucide-chart-column', slot: 'igual' as const },
    { value: 'preferencias', label: t.feature.abas.preferencias, icon: 'i-lucide-users', slot: 'igual' as const },
    { value: 'feedbacks', label: t.feature.abas.feedbacks, icon: 'i-lucide-message-square', slot: 'igual' as const },
    { value: 'historico', label: t.feature.abas.historico, icon: 'i-lucide-history', slot: 'historico' as const, badge: novo },
  ]
})
</script>

<template>
  <div class="flex h-full py-2 pl-3">
    <div
      class="min-w-0 shrink-0 overflow-y-auto pt-2 transition-[width] duration-200"
      :style="{ width: recolhida ? '3rem' : 'clamp(18rem, 36%, 37.5rem)' }"
    >
      <BarraDaEntidade
        :entidade="t.feature.singleTitle"
        :detalhes-titulo="t.feature.detalhes"
        :icone="f.icon"
        :titulo="f.name"
        :subtitulo="f.description || t.feature.semDescricao"
        :selos="selos"
        :detalhes="detalhes"
        :acoes="acoes"
        :recolhida="recolhida"
        :rotulo-novo="marcarNovo ? t.casca.novo : false"
      />
    </div>

    <div class="group ml-2 flex w-4 shrink-0 items-center justify-center py-4 lg:w-6" aria-hidden="true">
      <div class="h-full w-0.5 rounded-full bg-elevated/60 transition-colors group-hover:bg-primary/50" />
    </div>

    <div class="min-w-0 flex-1 overflow-auto p-4">
      <UTabs v-model="aba" :items="abas" variant="link" class="w-full" :ui="{ content: 'pt-4', list: 'overflow-x-auto', trigger: 'shrink-0' }">
        <template #dados>
          <AbaDados :t="t" :flag-id="flagId" :marcar-novo="marcarNovo" />
        </template>
        <template #workspaces>
          <AbaWorkspaces :t="t" :flag-id="flagId" :marcar-novo="marcarNovo" @abrir-workspace="(id) => emit('abrirWorkspace', id)" />
        </template>
        <template #historico>
          <AbaHistorico :t="t" :flag-id="flagId" :marcar-novo="marcarNovo" />
        </template>
        <template #igual>
          <UEmpty icon="i-lucide-panel-top-dashed" :title="t.casca.abaIgual" variant="naked" class="py-12" />
        </template>
      </UTabs>
    </div>

    <Confirmacao
      v-model:open="confirmarDesligar"
      :titulo="t.confirmar.offTitulo"
      :texto="t.confirmar.off(ligados)"
      :detalhe="t.confirmar.detalhe(t.estado[f.estado], t.estado.off)"
      cor="error"
      :confirmar="t.confirmar.confirmar"
      :cancelar="t.confirmar.cancelar"
      @confirmado="desligar"
    />
  </div>
</template>
