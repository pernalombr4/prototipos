<script setup lang="ts">
/**
 * PROPOSTA. A porta da base de conhecimento: a lista de bases do workspace, no lugar do campo "Buscar Pergunta" da
 * tela de hoje. Título e descrição no padrão do Início, depois a barra, a tabela e o rodapé das listas do develop;
 * cada linha abre a base. O nome abre um cartão ao passar o mouse, como o membro na tela de Logs. A busca da barra acha entradas em todas as bases que o perfil vê.
 * Só aparecem as bases que o perfil vê; as outras viram 1 linha de aviso, sem nome.
 */
import type { Base, Perfil } from './mocks'
import { bases, entradas, nivelDe, pode, validadeDe } from './mocks'
import type { Textos } from './textos'
import BarraDaLista from './_BarraDaLista.vue'
import PassosDoPrimeiroAcesso from './_PassosDoPrimeiroAcesso.vue'
import TabelaPadrao from './_TabelaPadrao.vue'
import RodapeDaLista from './_RodapeDaLista.vue'

const props = defineProps<{ t: Textos, perfil: Perfil, estado: 'cheio' | 'vazio' | 'primeiro' | 'carregando' | 'erro' }>()
const toast = useToast()
const emit = defineEmits<{ abrir: [base: Base, filtro?: string], nova: [], configurar: [base: Base], perguntar: [base: Base], importar: [], excluir: [base: Base], recarregar: [], buscar: [] }>()

const visiveis = computed(() => props.estado === 'vazio' || props.estado === 'primeiro' ? [] : bases.value.filter(b => nivelDe(props.perfil, b) || temColecaoVisivel(b)))
function temColecaoVisivel(b: Base) {
  return b.colecoes.some(c => nivelDe(props.perfil, b, c.id))
}
const escondidas = computed(() => props.estado === 'vazio' || props.estado === 'primeiro' ? 0 : bases.value.length - visiveis.value.length)
const linhas = visiveis

function resumo(b: Base) {
  const doBase = entradas.value.filter(e => e.baseId === b.id)
  return {
    total: doBase.length,
    vencidas: doBase.filter(e => e.status === 'publicada' && validadeDe(e, b).estado === 'vencida').length,
    vencem: doBase.filter(e => e.status === 'publicada' && validadeDe(e, b).estado === 'vence').length,
    revisar: doBase.filter(e => e.status === 'rascunho' && (e.origem === 'ia' || e.origem === 'spaceflow')).length,
    atualizada: doBase.reduce((m, e) => e.atualizadaEm > m ? e.atualizadaEm : m, new Date(0)),
  }
}

const colunas = computed(() => [
  { key: 'acoes', label: props.t.bases.colunas.acoes },
  { key: 'nome', label: props.t.bases.colunas.nome, ordenavel: true, filtro: 'texto' as const },
  { key: 'colecoes', label: props.t.bases.colunas.colecoes, ordenavel: true, filtro: 'texto' as const },
  { key: 'entradas', label: props.t.bases.colunas.entradas, ordenavel: true, filtro: 'texto' as const },
  { key: 'atencao', label: props.t.bases.colunas.atencao, ajuda: props.t.bases.ajudaAtencao, filtro: 'opcoes' as const, opcoes: Object.entries(props.t.bases.atencaoOpcoes).map(([valor, rotulo]) => ({ valor, rotulo })) },
  { key: 'dono', label: props.t.bases.colunas.dono, ordenavel: true, filtro: 'texto' as const },
  { key: 'criada', label: props.t.bases.colunas.criada, ordenavel: true, filtro: 'data' as const },
  { key: 'atualizada', label: props.t.bases.colunas.atualizada, ordenavel: true, filtro: 'data' as const },
])

const pendencias = [
  { chave: 'vencidas', filtro: 'vencidas', icone: 'i-lucide-calendar-x', cor: 'text-error' },
  { chave: 'vencem', filtro: 'vencem', icone: 'i-lucide-calendar-clock', cor: 'text-warning' },
  { chave: 'revisar', filtro: 'rascunhos', icone: 'i-lucide-file-pen-line', cor: 'text-primary' },
] as const
function rotuloDa(chave: 'vencidas' | 'vencem' | 'revisar', n: number) {
  return chave === 'vencidas' ? props.t.bases.vencidas(n) : chave === 'vencem' ? props.t.bases.vencem(n) : props.t.bases.revisar(n)
}
function atencaoDe(b: Base) {
  const r = resumo(b)
  const itens = pendencias.filter(p => r[p.chave]).map(p => ({ ...p, n: r[p.chave] }))
  const total = itens.reduce((s, i) => s + i.n, 0)
  const cor = r.vencidas ? 'error' as const : r.vencem ? 'warning' as const : 'primary' as const
  return { itens, total, cor }
}

function avisos(b: Base) {
  const r = resumo(b)
  const lista = (['vencidas', 'vencem', 'revisar'] as const).filter(k => r[k])
  return lista.length ? lista : ['emDia']
}
function valor(b: Base, key: string): string | number | Date | string[] {
  if (key === 'atencao') return avisos(b)
  if (key === 'nome') return b.nome
  if (key === 'colecoes') return b.colecoes.length
  if (key === 'entradas') return resumo(b).total
  if (key === 'criada') return b.criadaEm
  if (key === 'dono') return b.dono
  if (key === 'atualizada') return resumo(b).atualizada
  return ''
}

function menuDe(b: Base) {
  const n = nivelDe(props.perfil, b)
  const m = props.t.base.menu
  const admin = pode(n, 'administrar')
  return [[
    ...(admin ? [{ label: m.editar, icon: 'i-lucide-pencil', onSelect: () => emit('configurar', b) }] : []),
    { label: props.t.bases.perguntar, icon: 'i-lucide-sparkles', onSelect: () => emit('perguntar', b) },
    ...(admin ? [{ label: m.lixeira, icon: 'i-lucide-trash-2', onSelect: () => emit('excluir', b) }] : []),
    { label: m.copiarLink, icon: 'i-lucide-link', onSelect: () => toast.add({ title: m.linkCopiado, color: 'success', icon: 'i-lucide-link' }) },
  ]]
}

const filtradas = ref(linhas.value.length)
const menuDaBarra = computed(() => props.perfil === 'owner' ? [[{ label: props.t.base.importarEntradas, icon: 'i-lucide-upload', onSelect: () => emit('importar') }]] : [])
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <div class="shrink-0 px-3 pb-3 pt-5 sm:px-4">
      <h1 class="truncate text-2xl font-bold tracking-tight text-highlighted">{{ t.bases.titulo }}</h1>
      <p class="mt-1 line-clamp-1 text-sm text-muted">{{ t.bases.descricao }}</p>
    </div>
    <BarraDaLista :t="t" :rotulo-busca="estado === 'cheio' ? t.bases.buscar : undefined" :rotulo-criar="perfil === 'owner' ? t.bases.nova : undefined" :menu="menuDaBarra" @buscar="emit('buscar')" @criar="emit('nova')" />

    <div class="min-h-0 flex-1 overflow-auto px-3 py-3 sm:px-4">
      <!-- Erro ao carregar -->
      <div v-if="estado === 'erro'" class="mx-auto mt-16 flex max-w-md flex-col items-center gap-3 text-center">
        <UIcon name="i-lucide-cloud-off" class="size-8 text-error" />
        <p class="font-medium text-highlighted">{{ t.bases.erroTitulo }}</p>
        <p class="text-sm text-muted">{{ t.bases.erroTexto }}</p>
        <UButton :label="t.bases.tentarDeNovo" icon="i-lucide-rotate-cw" color="neutral" variant="outline" @click="emit('recarregar')" />
      </div>

      <UEmpty
        v-else-if="estado === 'vazio' || estado === 'primeiro'"
        variant="naked"
        :class="estado === 'primeiro' ? 'mt-4' : 'mt-10'"
        :ui="{ header: 'max-w-md', description: 'text-pretty' }"
        icon="i-lucide-library-big"
        :title="estado === 'primeiro' ? t.estados.basesPrimeiroTitulo : t.bases.vazioTitulo"
        :description="estado === 'primeiro' ? t.estados.basesPrimeiroTexto : t.bases.vazioTexto"
        :actions="perfil === 'owner' ? [
          { label: t.bases.nova, icon: 'i-lucide-plus', onClick: () => emit('nova') },
          { label: t.bases.vazioImportar, icon: 'i-lucide-upload', color: 'neutral', variant: 'outline', onClick: () => emit('importar') },
        ] : undefined"
      >
        <template v-if="estado === 'primeiro'" #description>
          <PassosDoPrimeiroAcesso :texto="t.estados.basesPrimeiroTexto" :passos="t.estados.passosBases" />
        </template>
      </UEmpty>

      <div v-else class="flex flex-col gap-3">
        <TabelaPadrao
          :t="t"
          :colunas="colunas"
          :linhas="linhas"
          :valor="valor"
          :carregando="estado === 'carregando'"
          :vazio="t.lista.nenhumResultado"
          @filtradas="n => filtradas = n"
          @linha="b => emit('abrir', b)"
        >
          <template #cell-acoes="{ row }">
            <UDropdownMenu :items="menuDe(row)" :content="{ align: 'start' }">
              <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.lista.acoesDe(row.nome)" @click.stop />
            </UDropdownMenu>
          </template>
          <template #cell-nome="{ row }">
            <UPopover mode="hover" :open-delay="500" :content="{ align: 'start', side: 'bottom' }">
              <div class="-mx-2 flex min-w-0 max-w-md items-center gap-2.5 rounded-md p-2 transition-colors hover:bg-primary/20">
                <span class="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"><UIcon :name="row.icone" class="size-4" /></span>
                <span class="min-w-0">
                  <span class="block truncate font-medium text-highlighted">{{ row.nome }}</span>
                  <span class="block truncate text-xs text-muted">{{ row.descricao }}</span>
                </span>
              </div>
              <template #content>
                <div class="w-80 text-sm">
                  <div class="flex items-start gap-3 p-4">
                    <span class="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"><UIcon :name="row.icone" class="size-5" /></span>
                    <div class="min-w-0">
                      <p class="font-semibold text-highlighted">{{ row.nome }}</p>
                      <p class="mt-0.5 text-muted">{{ row.descricao }}</p>
                    </div>
                  </div>
                  <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-t border-default px-4 py-3 text-xs">
                    <dt class="text-muted">{{ t.bases.colunas.dono }}</dt><dd class="text-highlighted">{{ row.dono }}</dd>
                    <dt class="text-muted">{{ t.bases.colunas.colecoes }}</dt>
                    <dd class="text-highlighted">{{ row.colecoes.length ? row.colecoes.map((c: { nome: string }) => c.nome).join(', ') : t.bases.semColecoes }}</dd>
                    <dt class="text-muted">{{ t.bases.colunas.criada }}</dt><dd class="text-highlighted">{{ t.data(row.criadaEm) }}</dd>
                  </dl>
                </div>
              </template>
            </UPopover>
          </template>
          <template #cell-colecoes="{ row }"><span class="tabular-nums">{{ row.colecoes.length }}</span></template>
          <template #cell-entradas="{ row }"><span class="tabular-nums">{{ resumo(row).total }}</span></template>
          <template #cell-atencao="{ row }">
            <UPopover v-if="atencaoDe(row).total" mode="hover" :open-delay="200" :content="{ align: 'start', side: 'bottom' }">
              <UBadge :label="t.bases.pedemAtencao(atencaoDe(row).total)" :color="atencaoDe(row).cor" variant="soft" icon="i-lucide-circle-alert" class="cursor-default" />
              <template #content>
                <div class="w-80 p-2 text-sm">
                  <p class="px-2 pb-1 pt-1 text-xs font-medium text-muted">{{ t.bases.atencaoTitulo }}</p>
                  <button
                    v-for="i in atencaoDe(row).itens"
                    :key="i.chave"
                    type="button"
                    class="flex w-full items-start gap-2.5 rounded-md px-2 py-2 text-left transition-colors hover:bg-elevated"
                    @click.stop="emit('abrir', row, i.filtro)"
                  >
                    <UIcon :name="i.icone" class="mt-0.5 size-4 shrink-0" :class="i.cor" />
                    <span class="min-w-0 flex-1">
                      <span class="block font-medium text-highlighted">{{ rotuloDa(i.chave, i.n) }}</span>
                      <span class="block text-xs text-muted">{{ t.bases.atencaoAcao[i.chave] }}</span>
                    </span>
                    <UIcon name="i-lucide-chevron-right" class="mt-0.5 size-4 shrink-0 text-dimmed" />
                  </button>
                </div>
              </template>
            </UPopover>
            <span v-else class="flex items-center gap-1 text-xs text-muted"><UIcon name="i-lucide-check" class="size-3.5 text-success" />{{ t.bases.emDia }}</span>
          </template>
          <template #cell-dono="{ row }">
            <span class="flex items-center gap-2"><UAvatar :text="row.dono.split(' ').map((p: string) => p[0]).join('')" size="2xs" />{{ row.dono }}</span>
          </template>
          <template #cell-criada="{ row }"><span class="text-muted">{{ t.data(row.criadaEm) }}</span></template>
          <template #cell-atualizada="{ row }"><span class="text-muted">{{ t.data(resumo(row).atualizada) }}</span></template>
        </TabelaPadrao>

        <RodapeDaLista :t="t" :total="filtradas" :carregando="estado === 'carregando'" />

        <p v-if="escondidas" class="flex items-center gap-2 text-xs text-muted">
          <UIcon name="i-lucide-lock" class="size-3.5" />{{ t.bases.semAcesso(escondidas) }}
        </p>
      </div>
    </div>
  </div>
</template>
