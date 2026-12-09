<script setup lang="ts">
/**
 * PROPOSTA. Configurações › E-mails › Domínios: a lista.
 *
 * Usa a lista padrão das telas novas de Configurações (Integrações › Credenciais cadastradas no develop): título com
 * a descrição e "Como funciona" (o tour), a barra com a busca e "Adicionar domínio", a tabela padrão com a coluna
 * Ações em 1º, o menu ⋮ e o filtro em cada coluna (`_TabelaPadrao.vue`), e o rodapé com a paginação. Clicar no domínio abre a página dele (`_PaginaDoDominio.vue`).
 *
 * A coluna "Registros no DNS" diz, sem abrir o domínio, se o ENSPACE encontrou os registros: todos, quantos faltam ou
 * quantos estão com falha (rodada 4, no lugar do contador "X de 4 etapas").
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Dominio, EstadoDoDominio, RegistroDns } from './mocks'
import { caixas } from './mocks'
import type { Textos } from './textos'
import ComoFunciona from './_ComoFunciona.vue'
import BarraDaLista from './_BarraDaLista.vue'
import RodapeDaLista from './_RodapeDaLista.vue'
import TabelaPadrao from './_TabelaPadrao.vue'
import type { ColunaPadrao } from './_TabelaPadrao.vue'

const props = defineProps<{
  t: Textos
  dominios: Dominio[]
  estado: 'cheio' | 'vazio' | 'carregando' | 'erro'
  verificando: number | null
}>()

const emit = defineEmits<{
  adicionar: []
  abrir: [dominio: Dominio]
  ver: [dominio: Dominio]
  verificar: [dominio: Dominio]
  copiar: [dominio: Dominio]
  excluir: [dominio: Dominio]
  recarregar: []
}>()

const busca = ref('')
const filtros = ref<Record<string, unknown>>({})
const temFiltro = computed(() => Object.values(filtros.value).some(v => v !== undefined))
const tourAberto = ref(false)

const lista = computed(() => {
  if (props.estado !== 'cheio') return []
  const q = busca.value.trim().toLowerCase()
  return props.dominios.filter(d => !q || d.dominio.includes(q))
})
const filtradas = ref(0)
const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)
const caixasDo = (d: Dominio) => caixas.value.filter(c => c.dominioId === d.id).length
const dom = (row: Dominio) => row

const corDo: Record<EstadoDoDominio, 'success' | 'warning' | 'error'> = { verificado: 'success', pendente: 'warning', falhou: 'error' }
const iconeDo: Record<EstadoDoDominio, string> = { verificado: 'i-lucide-circle-check', pendente: 'i-lucide-clock', falhou: 'i-lucide-circle-alert' }
const protocoloDo = (reg: RegistroDns) => reg.grupo === 'dmarc' ? 'dmarc' : reg.nome.includes('_domainkey') ? 'dkim' : 'retorno'

const colunas = computed<ColunaPadrao[]>(() => {
  const c = props.t.dominios.colunas
  const estados: EstadoDoDominio[] = ['verificado', 'pendente', 'falhou']
  const contagens = [...new Set(props.dominios.map(caixasDo))].sort((x, y) => x - y)
  const a = props.t.r7.ajudaDominios
  return [
    { key: 'acoes', label: c.acoes },
    { key: 'dominio', label: c.dominio, ajuda: a.dominio, ordenavel: true, filtro: 'texto' },
    { key: 'estado', label: c.estado, ajuda: a.estado, ordenavel: true, filtro: 'opcoes', opcoes: estados.map(e => ({ valor: e, rotulo: props.t.dominios.estado[e] })) },
    { key: 'registros', label: props.t.r4.colunaRegistros, ajuda: a.registros, ordenavel: true, filtro: 'opcoes', opcoes: (['todos', 'faltam', 'falha'] as const).map(v => ({ valor: v, rotulo: props.t.r4.registrosEstado[v]! })) },
    { key: 'caixas', label: c.caixas, ajuda: a.caixas, ordenavel: true, filtro: 'opcoes', opcoes: contagens.map(n => ({ valor: String(n), rotulo: props.t.dominios.caixasN(n) })) },
    { key: 'conferidoEm', label: c.conferidoEm, ajuda: a.conferidoEm, ordenavel: true, filtro: 'data' },
  ]
})

function valorDa(d: Dominio, key: string) {
  if (key === 'registros') return registrosDo(d).situacao
  if (key === 'caixas') return String(caixasDo(d))
  if (key === 'conferidoEm') return d.conferidoEm
  return String(d[key as keyof Dominio] ?? '')
}

function registrosDo(d: Dominio) {
  const falha = d.registros.filter(x => x.estado === 'falhou').length
  const faltam = d.registros.filter(x => x.estado === 'pendente').length
  const situacao = falha ? 'falha' : faltam ? 'faltam' : 'todos'
  const rotulo = falha ? props.t.r4.comFalha(falha) : faltam ? props.t.r4.faltam(faltam) : props.t.r4.registrosEstado.todos!
  const cor = falha ? 'error' as const : faltam ? 'warning' as const : 'success' as const
  return { situacao, rotulo, cor }
}

const depois = (f: () => void) => () => { setTimeout(f, 160) }

function menuDo(d: Dominio): DropdownMenuItem[][] {
  const r = props.t.dominiosR3
  return [
    [
      { label: props.t.r5.irParaPagina, icon: 'i-lucide-external-link', onSelect: depois(() => emit('abrir', d)) },
      { label: props.t.r5.ver, icon: 'i-lucide-eye', onSelect: depois(() => emit('ver', d)) },
      { label: props.t.dominios.verificar, icon: 'i-lucide-refresh-cw', disabled: props.verificando === d.id, onSelect: () => emit('verificar', d) },
      { label: r.copiarRegistros, icon: 'i-lucide-copy', onSelect: () => emit('copiar', d) },
    ],
    [{ label: props.t.dominios.excluir, icon: 'i-lucide-trash-2', color: 'error', onSelect: depois(() => emit('excluir', d)) }],
  ]
}

const passosDoTour = computed(() => {
  const l = props.t.tour.lista
  return [
    { alvo: 'cabecalho', ...l[0]! },
    { alvo: 'criar', ...l[1]! },
    { alvo: 'tabela', titulo: l[2]!.titulo, texto: props.t.r4.tourLista },
  ]
})
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 pb-20">
    <UPageCard :title="t.dominios.titulo" :description="t.dominiosR3.descricao" variant="naked" orientation="horizontal" data-tour="cabecalho" :ui="{ container: 'lg:grid-cols-[1fr_auto]', wrapper: 'max-w-3xl' }">
      <UButton :label="t.dominiosR3.comoFunciona" icon="i-lucide-circle-help" color="neutral" variant="ghost" size="sm" class="justify-self-end" @click="tourAberto = true" />
    </UPageCard>

    <BarraDaLista v-model:busca="busca" :t="t" :placeholder="t.dominiosR3.buscar" :rotulo-criar="t.dominios.adicionar" :tem-filtro="temFiltro" @criar="emit('adicionar')" @limpar-filtros="filtros = {}" />

    <div data-tour="tabela">
      <div v-if="estado === 'erro'" class="flex flex-col items-center gap-2 rounded-md border border-default py-10 text-sm text-muted">
        <UIcon name="i-lucide-cloud-off" class="size-6 text-error" />
        {{ t.dominios.erro }}
        <UButton :label="t.dominios.tentarDeNovo" icon="i-lucide-rotate-cw" color="neutral" variant="outline" size="xs" @click="emit('recarregar')" />
      </div>
      <div v-else-if="estado === 'vazio'" class="mx-auto flex max-w-md flex-col items-center gap-2 rounded-md border border-dashed border-default py-10 text-center">
        <UIcon name="i-lucide-globe" class="size-8 text-info" />
        <p class="text-sm font-semibold text-highlighted">{{ t.dominios.vazioTitulo }}</p>
        <p class="px-6 text-sm text-muted">{{ t.dominiosR3.vazioTexto }}</p>
        <UButton class="mt-2" :label="t.dominios.adicionar" icon="i-lucide-plus" size="sm" @click="emit('adicionar')" />
      </div>
      <TabelaPadrao
        v-else
        :t="t"
        :colunas="colunas"
        :linhas="lista"
        :valor="valorDa"
        :carregando="estado === 'carregando'"
        v-model:filtros="filtros"
        @linha="d => emit('ver', d)"
        :vazio="t.lista.nenhumResultado"
        @filtradas="n => filtradas = n"
      >
        <template #cell-acoes="{ row }">
          <UDropdownMenu :items="menuDo(dom(row))" :content="{ align: 'start' }">
            <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="`${t.dominios.colunas.acoes}: ${dom(row).dominio}`" />
          </UDropdownMenu>
        </template>
        <template #cell-dominio="{ row }">
          <span class="flex items-center gap-2 py-0.5">
            <UIcon name="i-lucide-globe" class="size-4 shrink-0 text-muted" />
            <span class="font-medium text-highlighted">{{ dom(row).dominio }}</span>
          </span>
        </template>
        <template #cell-estado="{ row }">
          <UBadge
            :color="corDo[dom(row).estado]"
            variant="subtle"
            size="sm"
            :icon="verificando === dom(row).id ? 'i-lucide-loader-circle' : iconeDo[dom(row).estado]"
            :ui="{ leadingIcon: verificando === dom(row).id ? 'animate-spin' : '' }"
          >
            {{ t.dominios.estado[dom(row).estado] }}
          </UBadge>
        </template>
        <template #cell-registros="{ row }">
          <UPopover mode="hover" :open-delay="150" :content="{ side: 'bottom', align: 'start' }">
            <button type="button" class="inline-flex cursor-default items-center gap-1.5 text-xs underline decoration-dotted underline-offset-2" :class="`text-${registrosDo(dom(row)).cor}`">
              <UIcon :name="registrosDo(dom(row)).situacao === 'todos' ? 'i-lucide-check' : registrosDo(dom(row)).situacao === 'falha' ? 'i-lucide-x' : 'i-lucide-clock'" class="size-3.5" />
              {{ registrosDo(dom(row)).rotulo }}
            </button>
            <template #content>
              <div class="flex w-80 flex-col gap-2 p-3">
                <p class="text-xs text-muted">{{ t.r9.registrosResumo[registrosDo(dom(row)).situacao] }}</p>
                <ul class="flex flex-col divide-y divide-default">
                  <li v-for="reg in dom(row).registros" :key="reg.nome" class="flex items-center gap-2 py-1.5">
                    <span class="flex min-w-0 flex-1 flex-col">
                      <span class="text-xs font-medium text-highlighted">{{ t.r4.dominio.protocolos[protocoloDo(reg)]!.nome }}</span>
                      <code class="truncate text-xs text-muted">{{ reg.tipo }} {{ reg.nome }}</code>
                    </span>
                    <UBadge :color="corDo[reg.estado]" variant="subtle" size="sm" :icon="iconeDo[reg.estado]">{{ t.dominios.estado[reg.estado] }}</UBadge>
                  </li>
                </ul>
              </div>
            </template>
          </UPopover>
        </template>
        <template #cell-caixas="{ row }">{{ t.dominios.caixasN(caixasDo(dom(row))) }}</template>
        <template #cell-conferidoEm="{ row }">{{ quando(dom(row).conferidoEm) }}</template>
      </TabelaPadrao>
    </div>

    <RodapeDaLista :t="t" :total="filtradas" />

    <ComoFunciona v-model:open="tourAberto" :t="t" :passos="passosDoTour" />
  </div>
</template>
