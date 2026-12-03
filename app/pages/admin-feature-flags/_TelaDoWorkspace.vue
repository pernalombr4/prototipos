<script setup lang="ts">
/**
 * Tela do workspace no admin ("Detalhes do Workspace"), copiada de
 * entity/workspaces/view/one/Page.vue e shared/Tabs.vue (develop, 2026-12-02) e de /a/workspaces/34.
 *
 * Igual a hoje: barra lateral "Workspaces" (o rótulo da entidade sai no plural no admin), selo de
 * status em inglês ("active"), detalhes ID, Referência, Criado em, Proprietário, Última interação e
 * Carteira, e as abas Data, Members, Logs e Statistics, em inglês.
 *
 * O que muda: a aba "Funcionalidades", no fim (RF112).
 *
 * Data, Members, Logs e Statistics não mudam: aparecem só os rótulos, e o conteúdo é o aviso de que
 * ficam como estão.
 */
import type { TabsItem } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Selo, Detalhe } from './_BarraDaEntidade.vue'
import { workspaces } from './mocks'
import { data } from './apoio'
import BarraDaEntidade from './_BarraDaEntidade.vue'
import AbaFuncionalidades from './_AbaFuncionalidades.vue'

const props = defineProps<{ t: Textos, workspaceId: number, marcarNovo: boolean }>()
const emit = defineEmits<{ abrirFlag: [id: number] }>()
const aba = defineModel<string>('aba', { default: 'funcionalidades' })

const w = computed(() => workspaces.find(x => x.id === props.workspaceId)!)
const p = computed(() => props.t.wsPagina)

const selos = computed<Selo[]>(() => [{
  color: w.value.status === 'active' ? 'success' : w.value.status === 'blocked' ? 'error' : 'neutral',
  label: w.value.status,
  icon: w.value.status === 'active' ? 'i-lucide-circle-check' : w.value.status === 'blocked' ? 'i-lucide-lock' : 'i-lucide-circle',
}])
const detalhes = computed<Detalhe[]>(() => [
  { label: p.value.attr.id, value: `#${w.value.id}`, icon: 'i-lucide-hash' },
  { label: p.value.attr.referencia, value: w.value.reference, icon: 'i-lucide-ticket' },
  { label: p.value.attr.criadoEm, value: data(w.value.created_at, props.t.locale, true), icon: 'i-lucide-calendar-plus' },
  { label: p.value.attr.proprietario, value: w.value.owner, icon: 'i-lucide-user-check' },
  { label: p.value.attr.ultima, value: data('2026-12-02T14:31:00-03:00', props.t.locale, true), icon: 'i-lucide-clock' },
  { label: p.value.attr.carteira, value: p.value.creditos(w.value.credits), icon: 'i-lucide-wallet' },
])

const abas = computed<TabsItem[]>(() => [
  { value: 'data', label: p.value.abas.data, icon: 'i-lucide-database', slot: 'igual' as const },
  { value: 'members', label: p.value.abas.members, icon: 'i-lucide-users', slot: 'igual' as const },
  { value: 'logs', label: p.value.abas.logs, icon: 'i-lucide-activity', slot: 'igual' as const },
  { value: 'stats', label: p.value.abas.stats, icon: 'i-lucide-chart-column', slot: 'igual' as const },
  {
    value: 'funcionalidades', label: p.value.abas.funcionalidades, icon: 'i-lucide-toggle-left', slot: 'funcionalidades' as const,
    badge: props.marcarNovo ? { label: props.t.casca.novo, variant: 'soft', size: 'sm' } : undefined,
  },
])
</script>

<template>
  <div class="flex h-full py-2 pl-3">
    <div class="min-w-0 shrink-0 overflow-y-auto pt-2" style="width: clamp(18rem, 36%, 37.5rem)">
      <BarraDaEntidade
        :entidade="p.singleTitle"
        :detalhes-titulo="p.detalhes"
        :icone="w.icon ?? 'i-lucide-briefcase'"
        :titulo="w.name"
        :subtitulo="w.description || p.semDescricao"
        :selos="selos"
        :detalhes="detalhes"
        :acoes="[[{ label: w.status === 'blocked' ? 'Desbloquear' : 'Bloquear', icon: 'i-lucide-lock', color: 'warning' }]]"
      />
    </div>
    <div class="group ml-2 flex w-4 shrink-0 items-center justify-center py-4 lg:w-6" aria-hidden="true">
      <div class="h-full w-0.5 rounded-full bg-elevated/60 transition-colors group-hover:bg-primary/50" />
    </div>
    <div class="min-w-0 flex-1 overflow-auto p-4">
      <UTabs v-model="aba" :items="abas" variant="link" class="w-full" :ui="{ content: 'pt-4', list: 'overflow-x-auto', trigger: 'shrink-0' }">
        <template #igual>
          <UEmpty icon="i-lucide-panel-top-dashed" :title="t.casca.abaIgual" variant="naked" class="py-12" />
        </template>
        <template #funcionalidades>
          <AbaFuncionalidades :t="t" :workspace-id="workspaceId" :marcar-novo="marcarNovo" @abrir-flag="(id) => emit('abrirFlag', id)" />
        </template>
      </UTabs>
    </div>
  </div>
</template>
