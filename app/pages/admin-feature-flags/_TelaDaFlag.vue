<script setup lang="ts">
/**
 * A tela da flag: barra lateral da entidade e abas (entity/features/view/one/Page.vue e
 * shared/Tabs.vue, develop, 2026-12-02). É a mesma na gaveta da lista (barra recolhida) e na
 * página "Feature Details" (barra aberta).
 *
 * O que muda:
 * - selos: sai "Habilitada/Desabilitada"; entram o valor no ambiente, quem pode mudar e o porte;
 * - detalhes: sai "Oculta"; o Valor Padrão vira "Valor inicial para o usuário" (só quando o usuário
 *   escolhe); entra a data de virada, quando há;
 * - menu de 3 pontos: "Habilitar Feature/Desabilitar Feature" vira "Ligar no ambiente" ou "Desligar
 *   no ambiente", com a mesma confirmação do formulário;
 * - abas: entram Workspaces, logo depois de Dados, e Histórico, no fim. As de hoje ficam na ordem.
 *
 * Traduções, Estatísticas, Preferências e Feedbacks não mudam: aparecem só os rótulos, para mostrar
 * onde as abas novas entram, e o conteúdo é o aviso de que ficam como estão.
 */
import type { DropdownMenuItem, TabsItem } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Selo, Detalhe } from './_BarraDaEntidade.vue'
import { data, opcoesDeAmbiente, opcoesDeNiveis, opcoesDePorte } from './apoio'
import { niveisDe, useFlags } from './estado'
import { workspaces } from './mocks'
import BarraDaEntidade from './_BarraDaEntidade.vue'
import AbaDados from './_AbaDados.vue'
import AbaWorkspaces from './_AbaWorkspaces.vue'
import AbaHistorico from './_AbaHistorico.vue'
import Confirmacao from './_Confirmacao.vue'

const props = defineProps<{ t: Textos, flagId: number, marcarNovo: boolean, recolhida?: boolean }>()
const emit = defineEmits<{ abrirWorkspace: [id: number] }>()
const aba = defineModel<string>('aba', { default: 'dados' })

const { flag, lista, mudarAmbiente } = useFlags()
const toast = useToast()
const f = computed(() => flag(props.flagId)!)

const selos = computed<Selo[]>(() => {
  const t = props.t
  const e = opcoesDeAmbiente(t).find(o => o.value === (f.value.ambiente ? 'on' : 'off'))!
  const nv = opcoesDeNiveis(t).find(o => o.value === niveisDe(f.value))!
  const p = opcoesDePorte(t).find(o => o.value === f.value.porte)!
  return [
    { color: ({ alpha: 'warning', beta: 'info', experimental: 'error', stable: 'success' } as const)[f.value.status], label: t.feature.status[f.value.status] },
    { color: ({ low: 'success', medium: 'warning', high: 'error' } as const)[f.value.risk], label: t.feature.riscoBadge(t.feature.risco[f.value.risk]) },
    { color: e.color, label: `${t.ambiente.titulo}: ${e.label}`, icon: e.icon, novo: true },
    { color: nv.color, label: nv.label, icon: nv.icon, novo: true },
    { color: p.color, label: `${t.porte.titulo}: ${p.label}`, novo: true },
  ]
})

const detalhes = computed<Detalhe[]>(() => {
  const t = props.t
  const d: Detalhe[] = [
    { label: t.feature.attr.id, value: `#${f.value.id}`, icon: 'i-lucide-hash' },
    { label: t.feature.attr.chave, value: f.value.key, icon: 'i-lucide-key' },
    { label: t.feature.attr.criadoEm, value: data(f.value.created_at, t.locale, true), icon: 'i-lucide-calendar-plus' },
  ]
  if (f.value.porUsuario) {
    d.splice(2, 0, { label: t.inicial.titulo, value: f.value.default_value ? t.inicial.on : t.inicial.off, icon: 'i-lucide-user', novo: true })
  }
  if (f.value.virada && !f.value.ambiente) {
    d.push({ label: t.virada.titulo, value: `${data(f.value.virada, t.locale, true)} (UTC−3)`, icon: 'i-lucide-calendar-clock', novo: true })
  }
  return d
})

/* Ligar ou desligar no ambiente pelo menu, com a mesma confirmação do formulário. */
const confirmarTroca = ref(false)
const ligados = computed(() => lista.value.filter(l => l.flagId === props.flagId && l.ligada).length)
const desligados = computed(() => lista.value.filter(l => l.flagId === props.flagId && !l.ligada).length)
const itemDaTroca = computed(() => f.value.ambiente
  ? props.t.confirmar.ambienteOff(f.value.porWorkspace ? ligados.value : 0)
  : props.t.confirmar.ambienteOn(f.value.porWorkspace ? workspaces.length - desligados.value : workspaces.length))
const acoes = computed<DropdownMenuItem[][]>(() => [[
  f.value.ambiente
    ? { label: props.t.acaoFlag.desligar, icon: 'i-lucide-power-off', color: 'warning', onSelect: () => { confirmarTroca.value = true } }
    : { label: props.t.acaoFlag.ligar, icon: 'i-lucide-toggle-right', color: 'success', onSelect: () => { confirmarTroca.value = true } },
]])
function trocarAmbiente() {
  mudarAmbiente(props.flagId, !f.value.ambiente)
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
          <AbaWorkspaces :t="t" :flag-id="flagId" :marcar-novo="marcarNovo" @abrir-workspace="(id) => emit('abrirWorkspace', id)" @ir-para-dados="aba = 'dados'" />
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
      v-model:open="confirmarTroca"
      :titulo="f.ambiente ? t.confirmar.desligarTitulo : t.confirmar.ligarTitulo"
      :texto="t.confirmar.texto"
      :itens="[itemDaTroca]"
      :cor="f.ambiente ? 'error' : 'primary'"
      :confirmar="t.confirmar.confirmar"
      :cancelar="t.confirmar.cancelar"
      @confirmado="trocarAmbiente"
    />
  </div>
</template>
