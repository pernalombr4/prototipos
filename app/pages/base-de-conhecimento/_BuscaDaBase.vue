<script setup lang="ts">
/**
 * PROPOSTA. A busca da base, no mesmo componente da busca do en-docs (paleta do Nuxt UI, aqui o UDashboardSearch,
 * porque o protótipo não tem @nuxt/content). Acha pelo título, pelos campos e pelo texto da entrada, enquanto se
 * digita; agrupa por coleção dentro de 1 base e por base na lista de bases. A primeira linha leva o termo ao BENI.
 */
import type { CommandPaletteGroup, CommandPaletteItem } from '@nuxt/ui'
import type { Base, Entrada, Perfil } from './mocks'
import { entradas, nivelDe, pode, textoSimples } from './mocks'
import type { Textos } from './textos'
import AvatarDoBeni from './_AvatarDoBeni.vue'

const props = defineProps<{ t: Textos, bases: Base[], perfil: Perfil }>()
const aberta = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ abrirEntrada: [entrada: Entrada], perguntar: [termo: string] }>()
const termo = ref('')
watch(aberta, (v) => { if (v) termo.value = '' })

const umaBase = computed(() => props.bases.length === 1)

const visiveis = computed(() => entradas.value.filter((e) => {
  const b = props.bases.find(x => x.id === e.baseId)
  if (!b) return false
  const n = nivelDe(props.perfil, b, e.colecaoId)
  return !!n && (pode(n, 'editar') || e.status === 'publicada')
}))

const resumoDo = (html: string) => textoSimples(html.split('</p>').filter(p => !p.includes('{{')).join('</p>')) || textoSimples(html)

function item(e: Entrada): CommandPaletteItem {
  return {
    label: e.titulo,
    suffix: Object.values(e.campos).filter(Boolean).slice(0, 2).join(' · '),
    description: resumoDo(e.corpo),
    icon: e.status === 'arquivada' ? 'i-lucide-archive' : 'i-lucide-file-text',
    onSelect: () => { aberta.value = false; emit('abrirEntrada', e) },
  }
}

const semAcento = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const algumaContem = computed(() => {
  const q = semAcento(termo.value.trim())
  return !q || visiveis.value.some(e => [e.titulo, ...Object.values(e.campos).filter(Boolean).map(String), textoSimples(e.corpo)].some(c => semAcento(c ?? '').includes(q)))
})

const grupos = computed<CommandPaletteGroup[]>(() => {
  if (!algumaContem.value) return []
  const beni: CommandPaletteGroup = {
    id: 'beni',
    ignoreFilter: true,
    items: termo.value.trim()
      ? [{ label: props.t.busca.perguntar(termo.value.trim()), description: props.t.busca.perguntarAjuda, slot: 'beni' as const, onSelect: () => { aberta.value = false; emit('perguntar', termo.value.trim()) } }]
      : [],
  }
  const pares = umaBase.value
    ? [...props.bases[0]!.colecoes.map(c => ({ id: `c${c.id}`, label: c.nome, f: (e: Entrada) => e.colecaoId === c.id })), { id: 'sem', label: props.t.base.semColecao, f: (e: Entrada) => e.colecaoId === null }]
    : props.bases.map(b => ({ id: `b${b.id}`, label: b.nome, f: (e: Entrada) => e.baseId === b.id }))
  return [beni, ...pares.map(p => ({ id: p.id, label: p.label, items: visiveis.value.filter(p.f).map(item) })).filter(g => g.items.length)]
})
</script>

<template>
  <UDashboardSearch
    v-model:open="aberta"
    v-model:search-term="termo"
    :groups="grupos"
    :color-mode="false"
    shortcut="/"
    :placeholder="umaBase ? t.busca.phBase(bases[0]!.nome) : t.busca.phTodas"
    :fuse="{ resultLimit: 8, fuseOptions: { keys: ['label', 'suffix', 'description'], threshold: 0.3, ignoreLocation: true } }"
    :ui="{ itemDescription: 'line-clamp-1' }"
  >
    <template #beni-leading>
      <AvatarDoBeni tamanho="md" />
    </template>
    <template #empty="{ searchTerm }">
      <div class="flex flex-col items-center gap-3 py-8 text-center">
        <p class="text-sm text-muted">{{ t.busca.nada(searchTerm) }}</p>
        <UButton :label="t.busca.perguntarCurto" color="neutral" variant="outline" size="sm" @click="aberta = false; emit('perguntar', searchTerm)">
          <template #leading><AvatarDoBeni tamanho="sm" /></template>
        </UButton>
      </div>
    </template>
  </UDashboardSearch>
</template>
