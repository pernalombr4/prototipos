<script setup lang="ts">
/**
 * NOVO. Aba Histórico da tela da flag (parte 4: RF301 a RF304; e a virada pelo "Sistema", RF405).
 *
 * Do mais recente ao mais antigo, com quem, quando, nível, alvo e o antes e depois. O filtro por
 * nível usa os botões do filtro de escolha do admin, na barra da tabela. Toda mudança feita no
 * protótipo (aba Dados, aba Workspaces, menu da flag) entra aqui na hora.
 */
import type { TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Nivel, Registro } from './mocks'
import { ajudaDaColuna, cabecalho, data } from './apoio'
import { ADMIN_DE_AMBIENTES, useFlags } from './estado'
import TabelaDoAdmin from './_TabelaDoAdmin.vue'

const props = defineProps<{ t: Textos, flagId: number, marcarNovo: boolean }>()
const { historico } = useFlags()

const nivel = ref<Nivel>()
const ordem = ref([{ id: 'quando', desc: true }])
const linhas = computed(() => historico.value
  .filter(r => r.flagId === props.flagId)
  .filter(r => !nivel.value || r.nivel === nivel.value))

const coresDoNivel = { ambiente: 'primary', workspace: 'info', usuario: 'warning' } as const
const iconesDoNivel = { ambiente: 'i-lucide-globe', workspace: 'i-lucide-building-2', usuario: 'i-lucide-user' } as const

function valor(r: Registro, v: string | null) {
  const t = props.t
  if (v === null) return r.nivel === 'workspace' ? t.historico.foraDaLista : t.historico.semValor
  const [grupo, chave] = v.split('.') as [string, string]
  if (grupo === 'ambiente') return chave === 'on' ? t.ambiente.on : t.ambiente.off
  if (grupo === 'niveis') return t.niveis[chave as 'nenhum' | 'workspace' | 'usuario' | 'ambos']
  if (grupo === 'inicial') return chave === 'on' ? t.inicial.on : t.inicial.off
  if (grupo === 'ws') return chave === 'ligada' ? t.abaWs.ligada : t.abaWs.desligada
  if (grupo === 'porte') return t.porte[chave as 'large' | 'medium' | 'small']
  if (grupo === 'pref') return t.historico.pref[chave as 'forcadaLigada' | 'forcadaDesligada']
  if (grupo === 'tipo') return t.tipo.opcoes[chave as 'lancamento' | 'exigeAcao' | 'beta' | 'operacao'].label
  if (/^\d{4}-\d{2}-\d{2}T/.test(v)) return data(v, t.locale, true)
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return data(`${v}T12:00`, t.locale)
  return v
}

function alvo(r: Registro) {
  if (r.alvo.startsWith('alvo.')) return props.t.historico.alvo[r.alvo.slice(5) as keyof Textos['historico']['alvo']]
  return r.alvo
}

const UBadge = resolveComponent('UBadge')
const UIcon = resolveComponent('UIcon')
const UAvatar = resolveComponent('UAvatar')

const columns = computed<TableColumn<Registro>[]>(() => {
  const t = props.t
  return [
    {
      accessorKey: 'quando', size: 160,
      header: ({ column }) => cabecalho(column, t.historico.col.quando, { ajuda: t.ajudas.historico.quando }),
      cell: ({ row }) => h('span', { class: 'text-sm text-toned' }, data(row.original.quando, t.locale, true)),
    },
    {
      accessorKey: 'quem', size: 180,
      header: ({ column }) => cabecalho(column, t.historico.col.quem, { ajuda: t.ajudas.historico.quem }),
      cell: ({ row }) => {
        const quem = row.original.quem
        const icone = quem === 'Sistema' ? 'i-lucide-bot' : quem === ADMIN_DE_AMBIENTES ? 'i-lucide-server' : 'i-lucide-user-round'
        const nome = quem === 'Sistema' ? t.historico.sistema : quem === ADMIN_DE_AMBIENTES ? t.historico.adminDeAmbientes : quem
        return h('div', { class: 'flex items-center gap-2' }, [
          h(UAvatar, { icon: icone, size: 'xs' }),
          h('span', { class: 'text-sm text-highlighted' }, nome),
        ])
      },
    },
    {
      accessorKey: 'nivel', size: 140,
      header: ({ column }) => cabecalho(column, t.historico.col.nivel, { ajuda: t.ajudas.historico.nivel }),
      cell: ({ row }) => h(UBadge, { color: coresDoNivel[row.original.nivel], variant: 'subtle', size: 'sm', icon: iconesDoNivel[row.original.nivel], label: t.historico.nivel[row.original.nivel] }),
    },
    {
      id: 'alvo', size: 220,
      header: () => h('span', { class: 'flex items-center gap-1' }, [t.historico.col.alvo, ajudaDaColuna(t.ajudas.historico.alvo)]),
      cell: ({ row }) => h('span', {
        class: row.original.nivel === 'ambiente' ? 'text-sm text-toned' : 'font-mono text-xs text-toned',
        title: alvo(row.original),
      }, alvo(row.original)),
    },
    {
      id: 'mudanca', size: 300,
      header: () => h('span', { class: 'flex items-center gap-1' }, [t.historico.col.mudanca, ajudaDaColuna(t.ajudas.historico.mudanca)]),
      cell: ({ row }) => h('div', { class: 'flex flex-wrap items-center gap-1.5 text-sm' }, [
        h('span', { class: row.original.antes === null ? 'text-dimmed' : 'text-muted line-through decoration-dimmed' }, valor(row.original, row.original.antes)),
        h(UIcon, { 'name': 'i-lucide-arrow-right', 'class': 'size-3.5 text-dimmed', 'aria-hidden': 'true' }),
        h('span', { class: row.original.depois === null ? 'text-dimmed' : 'font-medium text-highlighted' }, valor(row.original, row.original.depois)),
      ]),
    },
  ]
})

const niveis: (Nivel | undefined)[] = [undefined, 'ambiente', 'workspace', 'usuario']
</script>

<template>
  <div class="space-y-4">
    <h3 class="flex items-center gap-2 text-lg font-semibold text-highlighted">
      {{ t.historico.titulo }}
      <UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" />
    </h3>
    <TabelaDoAdmin
      v-model:ordem="ordem"
      :t="t"
      :columns="columns"
      :data="linhas"
      :mostrar-busca="false"
      :mostrar-data="false"
      :vazio="t.historico.vazio"
      dentro-de-aba
    >
      <template #barra-esquerda>
        <UFieldGroup size="xs" orientation="horizontal" :aria-label="t.historico.col.nivel">
          <UButton
            v-for="n in niveis"
            :key="n ?? 'todos'"
            :label="n ? t.historico.nivel[n] : t.historico.nivel.todos"
            :icon="n ? iconesDoNivel[n] : 'i-lucide-list'"
            size="xs"
            :variant="nivel === n ? 'solid' : 'ghost'"
            :color="nivel === n ? (n ? coresDoNivel[n] : 'primary') : 'neutral'"
            @click="nivel = n"
          />
        </UFieldGroup>
      </template>
    </TabelaDoAdmin>
  </div>
</template>
