<script setup lang="ts">
/**
 * PROPOSTA. A porta da base de conhecimento: a lista de bases do workspace, no lugar do campo "Buscar Pergunta" da
 * tela de hoje. Usa a barra, a tabela e o rodapé das listas do develop, sem título acima da barra (como Credenciais,
 * Logs e Assinaturas); cada linha abre a base. A busca da barra acha entradas em todas as bases que o perfil vê.
 * Só aparecem as bases que o perfil vê; as outras viram 1 linha de aviso, sem nome.
 */
import type { Base, Perfil } from './mocks'
import { bases, entradas, nivelDe, pode, validadeDe } from './mocks'
import type { Textos } from './textos'
import BarraDaLista from './_BarraDaLista.vue'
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
  { key: 'entradas', label: props.t.bases.colunas.entradas, ordenavel: true, filtro: 'texto' as const },
  { key: 'atencao', label: props.t.bases.colunas.atencao, ajuda: props.t.bases.ajudaAtencao, filtro: 'opcoes' as const, opcoes: Object.entries(props.t.bases.atencaoOpcoes).map(([valor, rotulo]) => ({ valor, rotulo })) },
  { key: 'dono', label: props.t.bases.colunas.dono, ordenavel: true, filtro: 'texto' as const },
  { key: 'atualizada', label: props.t.bases.colunas.atualizada, ordenavel: true, filtro: 'data' as const },
])

function avisos(b: Base) {
  const r = resumo(b)
  const lista = (['vencidas', 'vencem', 'revisar'] as const).filter(k => r[k])
  return lista.length ? lista : ['emDia']
}
function valor(b: Base, key: string): string | number | Date | string[] {
  if (key === 'atencao') return avisos(b)
  if (key === 'nome') return b.nome
  if (key === 'entradas') return resumo(b).total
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
        class="mt-10"
        icon="i-lucide-library-big"
        :title="estado === 'primeiro' ? t.estados.basesPrimeiroTitulo : t.bases.vazioTitulo"
        :description="estado === 'primeiro' ? t.estados.basesPrimeiroTexto : t.bases.vazioTexto"
        :actions="perfil === 'owner' ? [
          { label: t.bases.nova, icon: 'i-lucide-plus', onClick: () => emit('nova') },
          { label: t.bases.vazioImportar, icon: 'i-lucide-upload', color: 'neutral', variant: 'outline', onClick: () => emit('importar') },
        ] : undefined"
      >
        <template v-if="estado === 'primeiro'" #description>
          <p>{{ t.estados.basesPrimeiroTexto }}</p>
          <ol class="mx-auto mt-3 flex max-w-md list-decimal flex-col gap-1.5 pl-5 text-left text-toned">
            <li v-for="p in t.estados.passosBases" :key="p">{{ p }}</li>
          </ol>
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
            <div class="flex min-w-0 max-w-md items-start gap-2.5 py-1">
              <span class="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"><UIcon :name="row.icone" class="size-4" /></span>
              <span class="min-w-0">
                <span class="block truncate font-medium text-highlighted">{{ row.nome }}</span>
                <span class="block truncate text-xs text-muted">{{ row.descricao }}</span>
                <span class="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-dimmed">
                  <span v-if="row.colecoes.length">{{ t.bases.colecoes(row.colecoes.length) }}</span>
                  <UBadge v-if="row.legada" :label="t.bases.legada" color="neutral" variant="soft" size="sm" />
                </span>
              </span>
            </div>
          </template>
          <template #cell-entradas="{ row }"><span class="tabular-nums">{{ resumo(row).total }}</span></template>
          <template #cell-atencao="{ row }">
            <div class="flex flex-wrap gap-1">
              <UButton v-if="resumo(row).vencidas" :label="t.bases.vencidas(resumo(row).vencidas)" color="error" variant="soft" size="xs" icon="i-lucide-calendar-x" @click.stop="emit('abrir', row, 'vencidas')" />
              <UButton v-if="resumo(row).vencem" :label="t.bases.vencem(resumo(row).vencem)" color="warning" variant="soft" size="xs" icon="i-lucide-calendar-clock" @click.stop="emit('abrir', row, 'vencem')" />
              <UButton v-if="resumo(row).revisar" :label="t.bases.revisar(resumo(row).revisar)" color="primary" variant="soft" size="xs" icon="i-lucide-file-pen-line" @click.stop="emit('abrir', row, 'rascunhos')" />
              <span v-if="!resumo(row).vencidas && !resumo(row).vencem && !resumo(row).revisar" class="flex items-center gap-1 text-xs text-muted"><UIcon name="i-lucide-check" class="size-3.5 text-success" />{{ t.bases.emDia }}</span>
            </div>
          </template>
          <template #cell-dono="{ row }">
            <span class="flex items-center gap-2"><UAvatar :text="row.dono.split(' ').map((p: string) => p[0]).join('')" size="2xs" />{{ row.dono }}</span>
          </template>
          <template #cell-atualizada="{ row }"><span class="text-muted">{{ t.data(resumo(row).atualizada) }}</span></template>
        </TabelaPadrao>

        <RodapeDaLista :t="t" :total="filtradas" />

        <p v-if="escondidas" class="flex items-center gap-2 text-xs text-muted">
          <UIcon name="i-lucide-lock" class="size-3.5" />{{ t.bases.semAcesso(escondidas) }}
        </p>
      </div>
    </div>
  </div>
</template>
