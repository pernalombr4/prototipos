<script setup lang="ts">
/**
 * Detalhes do Workspace (/a/workspaces/:id; entity/workspaces/view/one/Page.vue, develop, 2026-12-09).
 *
 * Igual a hoje: a barra "Workspaces" (rótulo no plural, como no admin), o selo "active", os detalhes ID,
 * Referência, Criado em, Proprietário, Última interação e Carteira, o menu com Bloquear e as abas Data,
 * Members, Logs e Statistics. Essas abas aparecem só com o rótulo.
 *
 * O que muda:
 * - a aba Plano, no fim (assinatura, cotas do período e a carteira que paga o excedente);
 * - o detalhe Plano, com o nome do plano e a próxima renovação;
 * - o detalhe Carteira mostra o infinito quando a carteira é ilimitada.
 */
import type { TabsItem } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Selo, Detalhe } from './_BarraDaEntidade.vue'
import { useCreditos } from './estado'
import { data, num } from './apoio'
import BarraDaEntidade from './_BarraDaEntidade.vue'
import AbaPlano from './_AbaPlano.vue'

const props = defineProps<{ t: Textos, workspaceId: number, estadoCotas: 'normal' | 'carregando' | 'erro' }>()
const emit = defineEmits<{ abrirCarteira: [id: number], tentarDeNovo: [] }>()
const aba = defineModel<string>('aba', { default: 'data' })

const { workspace, carteira, assinaturaDoWorkspace, plano } = useCreditos()
const w = computed(() => workspace(props.workspaceId)!)
const cart = computed(() => carteira(w.value.carteira))
const a = computed(() => assinaturaDoWorkspace(props.workspaceId))
const tw = computed(() => props.t.workspace)

const selos = computed<Selo[]>(() => [{ color: 'success', label: w.value.status, icon: 'i-lucide-circle-check' }])
const detalhes = computed<Detalhe[]>(() => {
  const x = tw.value.attr
  return [
    { label: x.id, value: `#${w.value.id}`, icon: 'i-lucide-hash' },
    { label: x.referencia, value: w.value.reference, icon: 'i-lucide-ticket' },
    { label: x.criadoEm, value: data(w.value.created_at, props.t.locale, true), icon: 'i-lucide-calendar-plus' },
    { label: x.proprietario, value: cart.value?.dono.email ?? '-', icon: 'i-lucide-user-check' },
    { label: x.ultima, value: data(w.value.ultimaInteracao, props.t.locale, true), icon: 'i-lucide-clock' },
    { label: x.carteira, value: cart.value?.modo === 'ilimitado' ? `∞ ${props.t.modo.saldoIlimitado}` : props.t.carteira.creditos(num(cart.value?.balance ?? 0, props.t.locale)), icon: 'i-lucide-wallet' },
    { label: x.plano, value: a.value ? `${plano(a.value.plano)!.name} · ${props.t.plano.renovacao.toLowerCase()} ${data(a.value.current_period_end, props.t.locale)}` : tw.value.semPlano, icon: 'i-lucide-package' },
  ]
})

const abas = computed<TabsItem[]>(() => [
  { value: 'data', label: tw.value.abas.data, icon: 'i-lucide-database', slot: 'igual' as const },
  { value: 'members', label: tw.value.abas.members, icon: 'i-lucide-users', slot: 'igual' as const },
  { value: 'logs', label: tw.value.abas.logs, icon: 'i-lucide-activity', slot: 'igual' as const },
  { value: 'stats', label: tw.value.abas.stats, icon: 'i-lucide-chart-column', slot: 'igual' as const },
  { value: 'plano', label: tw.value.abas.plano, icon: 'i-lucide-package', slot: 'plano' as const },
])
</script>

<template>
  <div class="flex h-full py-2 pl-3">
    <div class="min-w-0 shrink-0 overflow-y-auto pt-2" style="width: clamp(18rem, 36%, 37.5rem)">
      <BarraDaEntidade
        :entidade="tw.singleTitle"
        :detalhes-titulo="tw.detalhes"
        icone="i-lucide-briefcase"
        :titulo="w.name"
        :subtitulo="tw.semDescricao"
        :selos="selos"
        :detalhes="detalhes"
        :acoes="[[{ label: tw.bloquear, icon: 'i-lucide-lock', color: 'warning' }]]"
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
        <template #plano>
          <AbaPlano :t="t" :workspace-id="workspaceId" :estado-cotas="estadoCotas" @abrir-carteira="(id) => emit('abrirCarteira', id)" @tentar-de-novo="emit('tentarDeNovo')" />
        </template>
      </UTabs>
    </div>
  </div>
</template>
