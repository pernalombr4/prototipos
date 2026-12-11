<script setup lang="ts">
/**
 * PROPOSTA. A porta da base de conhecimento: a lista de bases do workspace, no lugar do campo "Buscar Pergunta" da
 * tela de hoje. Usa a barra, a tabela e o rodapé das listas novas do develop; cada linha abre a base.
 * Só aparecem as bases que o perfil vê; as outras viram 1 linha de aviso, sem nome.
 */
import type { Base, Perfil } from './mocks'
import { bases, entradas, iaLe, nivelDe, pode, validadeDe } from './mocks'
import type { Textos } from './textos'
import BarraDaLista from './_BarraDaLista.vue'
import TabelaPadrao from './_TabelaPadrao.vue'
import RodapeDaLista from './_RodapeDaLista.vue'

const props = defineProps<{ t: Textos, perfil: Perfil, estado: 'cheio' | 'vazio' | 'carregando' | 'erro' }>()
const emit = defineEmits<{ abrir: [base: Base], nova: [], configurar: [base: Base], perguntar: [base: Base], importar: [], excluir: [base: Base], recarregar: [] }>()

const busca = ref('')
const visiveis = computed(() => props.estado === 'vazio' ? [] : bases.value.filter(b => nivelDe(props.perfil, b) || temColecaoVisivel(b)))
function temColecaoVisivel(b: Base) {
  return b.colecoes.some(c => nivelDe(props.perfil, b, c.id))
}
const escondidas = computed(() => props.estado === 'vazio' ? 0 : bases.value.length - visiveis.value.length)
const linhas = computed(() => {
  const q = busca.value.trim().toLowerCase()
  return visiveis.value.filter(b => !q || `${b.nome} ${b.descricao}`.toLowerCase().includes(q))
})

function resumo(b: Base) {
  const doBase = entradas.value.filter(e => e.baseId === b.id)
  return {
    total: doBase.length,
    vencidas: doBase.filter(e => e.status === 'publicada' && validadeDe(e, b).estado === 'vencida').length,
    rascunhosIa: doBase.filter(e => e.status === 'rascunho' && e.origem === 'ia').length,
    erros: doBase.flatMap(e => e.anexos).filter(a => a.status === 'falhou').length,
    ia: doBase.filter(e => iaLe(e, b)).length,
    atualizada: doBase.reduce((m, e) => e.atualizadaEm > m ? e.atualizadaEm : m, new Date(0)),
  }
}

const colunas = computed(() => [
  { key: 'acoes', label: props.t.bases.colunas.acoes },
  { key: 'nome', label: props.t.bases.colunas.nome, ordenavel: true, filtro: 'texto' as const },
  { key: 'entradas', label: props.t.bases.colunas.entradas, ordenavel: true },
  { key: 'atencao', label: props.t.bases.colunas.atencao, ajuda: props.t.bases.ajudaAtencao },
  { key: 'ia', label: props.t.bases.colunas.ia, ajuda: props.t.bases.ajudaIa },
  { key: 'dono', label: props.t.bases.colunas.dono, ordenavel: true, filtro: 'texto' as const },
  { key: 'atualizada', label: props.t.bases.colunas.atualizada, ordenavel: true, filtro: 'data' as const },
])

function valor(b: Base, key: string): string | number | Date {
  if (key === 'nome') return b.nome
  if (key === 'entradas') return resumo(b).total
  if (key === 'dono') return b.dono
  if (key === 'atualizada') return resumo(b).atualizada
  return ''
}

function menuDe(b: Base) {
  const n = nivelDe(props.perfil, b)
  return [[
    { label: props.t.bases.abrir, icon: 'i-lucide-arrow-up-right', onSelect: () => emit('abrir', b) },
    { label: props.t.bases.perguntar, icon: 'i-lucide-sparkles', onSelect: () => emit('perguntar', b) },
    ...(pode(n, 'administrar') ? [{ label: props.t.bases.configurar, icon: 'i-lucide-settings-2', onSelect: () => emit('configurar', b) }] : []),
  ], ...(pode(n, 'administrar') ? [[{ label: props.t.bases.excluir, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => emit('excluir', b) }]] : [])]
}

const filtradas = ref(linhas.value.length)
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <div class="flex shrink-0 items-start justify-between gap-4 px-4 pb-3 pt-4">
      <div class="min-w-0">
        <h1 class="text-lg font-semibold text-highlighted">{{ t.bases.titulo }}</h1>
        <p class="mt-0.5 max-w-2xl text-sm text-muted">{{ t.bases.descricao }}</p>
      </div>
    </div>

    <BarraDaLista v-model:busca="busca" :t="t" :placeholder="t.bases.buscar" :rotulo-criar="perfil === 'owner' ? t.bases.nova : undefined" @criar="emit('nova')" />

    <div class="min-h-0 flex-1 overflow-auto px-3 py-3 sm:px-4">
      <!-- Erro ao carregar -->
      <div v-if="estado === 'erro'" class="mx-auto mt-16 flex max-w-md flex-col items-center gap-3 text-center">
        <UIcon name="i-lucide-cloud-off" class="size-8 text-error" />
        <p class="font-medium text-highlighted">{{ t.bases.erroTitulo }}</p>
        <p class="text-sm text-muted">{{ t.bases.erroTexto }}</p>
        <UButton :label="t.bases.tentarDeNovo" icon="i-lucide-rotate-cw" color="neutral" variant="outline" @click="emit('recarregar')" />
      </div>

      <!-- Vazio -->
      <div v-else-if="estado === 'vazio'" class="mx-auto mt-16 flex max-w-lg flex-col items-center gap-3 text-center">
        <span class="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary"><UIcon name="i-lucide-library-big" class="size-6" /></span>
        <p class="font-medium text-highlighted">{{ t.bases.vazioTitulo }}</p>
        <p class="text-sm text-muted">{{ t.bases.vazioTexto }}</p>
        <div class="flex flex-wrap justify-center gap-2">
          <UButton :label="t.bases.nova" icon="i-lucide-plus" @click="emit('nova')" />
          <UButton :label="t.bases.vazioImportar" icon="i-lucide-import" color="neutral" variant="outline" @click="emit('importar')" />
        </div>
      </div>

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
              <UBadge v-if="resumo(row).vencidas" :label="t.bases.vencidas(resumo(row).vencidas)" color="error" variant="soft" size="sm" icon="i-lucide-calendar-x" />
              <UBadge v-if="resumo(row).rascunhosIa" :label="t.bases.rascunhosIa(resumo(row).rascunhosIa)" color="primary" variant="soft" size="sm" icon="i-lucide-sparkles" />
              <UBadge v-if="resumo(row).erros" :label="t.bases.arquivosComErro(resumo(row).erros)" color="warning" variant="soft" size="sm" icon="i-lucide-file-warning" />
              <span v-if="!resumo(row).vencidas && !resumo(row).rascunhosIa && !resumo(row).erros" class="flex items-center gap-1 text-xs text-muted"><UIcon name="i-lucide-check" class="size-3.5 text-success" />{{ t.bases.emDia }}</span>
            </div>
          </template>
          <template #cell-ia="{ row }">
            <span v-if="row.ia.ativa" class="flex items-center gap-1.5 text-sm tabular-nums"><UIcon name="i-lucide-bot" class="size-4 text-primary" />{{ t.bases.iaLe(resumo(row).ia, resumo(row).total) }}</span>
            <span v-else class="text-sm text-muted">{{ t.bases.iaDesligada }}</span>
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
