<script setup lang="ts">
/**
 * NOVO. Aba Workspaces da tela da flag (RF104 a RF109).
 *
 * Segue o padrão das abas de lista do admin (a aba Members do workspace usa a mesma tabela da
 * lista): título, a tabela do admin com busca e, à direita, a ação "Incluir workspaces".
 * A coluna Ações vem primeiro, com o menu de 3 pontos; o clique direito na linha abre o mesmo menu,
 * como nas listas do admin.
 *
 * A frase do topo diz o que a lista faz pelo valor no ambiente: com o ambiente ligado, desliga; com o
 * ambiente desligado, liga.
 *
 * Rodada 11: a flag que não muda por workspace não tem lista. A aba mostra só a explicação e o atalho
 * para a aba Dados, sem tabela e sem "Incluir workspaces". O menu de cada linha ganha "Ver o
 * histórico", que abre a aba Histórico filtrada pelo workspace.
 */
import type { DropdownMenuItem, TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import { workspaces } from './mocks'
import { cabecalho, data } from './apoio'
import { useFlags } from './estado'
import TabelaDoAdmin from './_TabelaDoAdmin.vue'
import Confirmacao from './_Confirmacao.vue'

const props = defineProps<{ t: Textos, flagId: number, marcarNovo: boolean }>()
const emit = defineEmits<{ abrirWorkspace: [id: number], irParaDados: [], verHistorico: [referencia: string] }>()

const { flag, workspacesDaFlag, incluir, trocar, tirar } = useFlags()
const toast = useToast()

const f = computed(() => flag(props.flagId)!)
const busca = ref('')
const ordem = ref([{ id: 'incluidoEm', desc: true }])

type Linha = ReturnType<typeof workspacesDaFlag>[number]
const naLista = computed(() => workspacesDaFlag(props.flagId))
const linhas = computed(() => {
  const q = busca.value.trim().toLowerCase()
  return naLista.value.filter(l => !q || l.ws.name.toLowerCase().includes(q) || l.ws.reference.includes(q))
})

/* ---------- troca e retirada, com confirmação ---------- */
const pedido = ref<{ tipo: 'trocar' | 'tirar', linha: Linha } | null>(null)
const abrirConfirmacao = ref(false)
function pedir(tipo: 'trocar' | 'tirar', linha: Linha) {
  pedido.value = { tipo, linha }
  abrirConfirmacao.value = true
}
const conf = computed(() => {
  const p = pedido.value
  if (!p) return { titulo: '', texto: '' }
  const ref = p.linha.ws.reference
  if (p.tipo === 'trocar') return { titulo: props.t.abaWs.trocarTitulo(!p.linha.ligada, ref), texto: props.t.abaWs.trocarTexto(!p.linha.ligada, ref) }
  return { titulo: props.t.abaWs.tirarTitulo(ref), texto: props.t.abaWs.tirarTexto(ref, f.value.ambiente ? props.t.ambiente.on : props.t.ambiente.off) }
})
function confirmado() {
  const p = pedido.value!
  const ref = p.linha.ws.reference
  if (p.tipo === 'trocar') {
    trocar(props.flagId, p.linha.workspaceId)
    toast.add({ title: p.linha.ligada ? props.t.abaWs.okDesligada(ref) : props.t.abaWs.okLigada(ref), color: 'success', icon: 'i-lucide-circle-check' })
  }
  else {
    tirar(props.flagId, p.linha.workspaceId)
    toast.add({ title: props.t.abaWs.okTirado(ref), color: 'success', icon: 'i-lucide-circle-check' })
  }
}

function acoes(l: Linha): DropdownMenuItem[][] {
  return [
    [
      l.ligada
        ? { label: props.t.abaWs.desligar, icon: 'i-lucide-toggle-left', onSelect: () => pedir('trocar', l) }
        : { label: props.t.abaWs.ligar, icon: 'i-lucide-toggle-right', onSelect: () => pedir('trocar', l) },
      { label: props.t.abaWs.abrir, icon: 'i-lucide-external-link', onSelect: () => emit('abrirWorkspace', l.workspaceId) },
      { label: props.t.historico.linha.verHistorico, icon: 'i-lucide-history', onSelect: () => emit('verHistorico', l.ws.reference) },
    ],
    [{ label: props.t.abaWs.tirar, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => pedir('tirar', l) }],
  ]
}
const alvo = ref<Linha>()
const menuDoClique = computed(() => alvo.value && !f.value.foraDoCodigoEm ? acoes(alvo.value) : [[]])

const UBadge = resolveComponent('UBadge')
const UAvatar = resolveComponent('UAvatar')
const UButton = resolveComponent('UButton')
const UDropdownMenu = resolveComponent('UDropdownMenu')

const columns = computed<TableColumn<Linha>[]>(() => {
  const t = props.t
  return [
    {
      id: 'acoes', size: 64,
      header: () => h('span', { class: 'whitespace-nowrap' }, t.tabela.acoes),
      /* Na flag fora do código, a lista fica só para leitura: sem o menu de ações. */
      cell: ({ row }) => f.value.foraDoCodigoEm ? null : h(UDropdownMenu, { items: acoes(row.original) }, () => h(UButton, {
        'icon': 'i-lucide-ellipsis-vertical', 'color': 'neutral', 'variant': 'ghost', 'size': 'xs',
        'aria-label': `${t.tabela.acoes}: ${row.original.ws.name}`,
        'onClick': (e: Event) => e.stopPropagation(),
      })),
    },
    {
      id: 'nome', accessorFn: l => l.ws.name, size: 300,
      header: ({ column }) => cabecalho(column, t.abaWs.col.nome, { ajuda: t.ajudas.abaWs.nome }),
      cell: ({ row }) => h('div', { class: 'flex min-w-0 items-center gap-2' }, [
        h(UAvatar, { icon: row.original.ws.icon ?? 'i-lucide-briefcase', size: 'sm', class: 'shrink-0' }),
        h('span', { class: 'truncate font-medium text-highlighted', title: row.original.ws.name }, row.original.ws.name),
      ]),
    },
    {
      id: 'referencia', accessorFn: l => l.ws.reference, size: 170,
      header: ({ column }) => cabecalho(column, t.abaWs.col.referencia, { ajuda: t.ajudas.abaWs.referencia }),
      cell: ({ row }) => h('span', { class: 'font-mono text-xs text-muted' }, row.original.ws.reference),
    },
    {
      id: 'estado', accessorFn: l => l.ligada, size: 130,
      header: ({ column }) => cabecalho(column, t.abaWs.col.estado, { ajuda: t.ajudas.abaWs.estado }),
      cell: ({ row }) => h(UBadge, {
        color: row.original.ligada ? 'success' : 'neutral', variant: 'subtle', size: 'sm',
        icon: row.original.ligada ? 'i-lucide-toggle-right' : 'i-lucide-toggle-left',
        label: row.original.ligada ? t.abaWs.ligada : t.abaWs.desligada,
      }),
    },
    {
      id: 'membros', accessorFn: l => l.ws.members_count, size: 100,
      header: ({ column }) => cabecalho(column, t.abaWs.col.membros, { ajuda: t.ajudas.abaWs.membros }),
      cell: ({ row }) => h('span', { class: 'text-sm text-toned' }, String(row.original.ws.members_count ?? 0)),
    },
    {
      accessorKey: 'incluidoEm', size: 190,
      header: ({ column }) => cabecalho(column, t.abaWs.col.incluidoEm, { ajuda: t.ajudas.abaWs.incluidoEm }),
      cell: ({ row }) => h('div', { class: 'leading-tight' }, [
        h('p', { class: 'text-sm text-toned' }, data(row.original.incluidoEm, t.locale, true)),
        h('p', { class: 'text-xs text-muted' }, row.original.incluidoPor),
      ]),
    },
  ]
})

/* ---------- incluir ---------- */
const incluindo = ref(false)
const escolhidos = ref<number[]>([])
const ligadaNosNovos = ref<'on' | 'off'>('on')
const gravando = ref(false)
const foraDaLista = computed(() => workspaces
  .filter(w => !naLista.value.some(l => l.workspaceId === w.id)) // RF106
  .map(w => ({ value: w.id, label: w.name, description: w.reference, icon: w.icon ?? 'i-lucide-briefcase', reference: w.reference })))

function abrirIncluir() {
  escolhidos.value = []
  ligadaNosNovos.value = 'on'
  incluindo.value = true
}
async function confirmarInclusao() {
  gravando.value = true
  await new Promise(r => setTimeout(r, 450))
  gravando.value = false
  const q = escolhidos.value.length
  incluir(props.flagId, escolhidos.value, ligadaNosNovos.value === 'on')
  incluindo.value = false
  toast.add({ title: props.t.abaWs.okIncluidos(q), color: 'success', icon: 'i-lucide-circle-check' })
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 class="flex items-center gap-2 text-lg font-semibold text-highlighted">
          {{ t.abaWs.titulo }}
          <UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" />
        </h3>
        <p v-if="f.porWorkspace" class="text-sm text-muted">
          {{ t.abaWs.explica[f.ambiente ? 'on' : 'off'] }}
          <template v-if="f.porUsuario">
            {{ t.abaWs.explicaUsuario }}
          </template>
        </p>
      </div>
      <UButton v-if="!f.foraDoCodigoEm && f.porWorkspace" :label="t.abaWs.incluir" icon="i-lucide-plus" color="primary" @click="abrirIncluir" />
    </div>

    <UEmpty
      v-if="!f.porWorkspace && !naLista.length"
      icon="i-lucide-globe"
      :title="t.abaWs.avisoTitulo"
      :description="f.foraDoCodigoEm ? t.codigo.vazioFora : t.abaWs.avisoTexto"
      :actions="f.foraDoCodigoEm ? [] : [{ label: t.abaWs.avisoAcao, icon: 'i-lucide-database', color: 'neutral', variant: 'outline', onClick: () => emit('irParaDados') }]"
      variant="naked"
      class="py-12"
    />
    <UEmpty
      v-else-if="!naLista.length"
      icon="i-lucide-building-2"
      :title="t.abaWs.vazioTitulo"
      :description="f.foraDoCodigoEm ? t.codigo.vazioFora : t.abaWs.vazioTexto"
      :actions="f.foraDoCodigoEm ? [] : [{ label: t.abaWs.incluir, icon: 'i-lucide-plus', color: 'primary', variant: 'outline', onClick: abrirIncluir }]"
      variant="naked"
      class="py-12"
    />
    <UContextMenu v-else :items="menuDoClique">
      <div>
        <TabelaDoAdmin
          v-model:busca="busca"
          v-model:ordem="ordem"
          :t="t"
          :columns="columns"
          :data="linhas"
          :busca-ph="t.abaWs.buscar"
          :mostrar-data="false"
          dentro-de-aba
          @select="(l: Linha) => emit('abrirWorkspace', l.workspaceId)"
          @contexto="(l: Linha) => alvo = l"
        />
      </div>
    </UContextMenu>

    <Confirmacao
      v-model:open="abrirConfirmacao"
      :titulo="conf.titulo"
      :texto="conf.texto"
      :cor="pedido?.tipo === 'tirar' ? 'error' : 'primary'"
      :confirmar="t.confirmar.confirmar"
      :cancelar="t.confirmar.cancelar"
      @confirmado="confirmado"
    />

    <UModal v-model:open="incluindo" :title="t.incluir.titulo" :description="t.incluir.descricao" :ui="{ footer: 'justify-end' }">
      <template #body>
        <div class="space-y-5">
          <UFormField :label="t.incluir.campo" :hint="escolhidos.length ? t.incluir.escolhidos(escolhidos.length) : t.incluir.disponiveis(foraDaLista.length)">
            <UInputMenu
              v-model="escolhidos"
              :items="foraDaLista"
              value-key="value"
              label-key="label"
              description-key="description"
              :filter-fields="['label', 'reference']"
              multiple
              :reset-search-term-on-select="false"
              icon="i-lucide-search"
              :placeholder="t.incluir.buscar"
              class="w-full"
              :ui="{ content: 'max-h-72' }"
            >
              <template #empty>
                <span class="text-sm text-muted">{{ t.incluir.semResultado }}</span>
              </template>
            </UInputMenu>
          </UFormField>
          <UFormField :label="t.incluir.estado">
            <URadioGroup
              v-model="ligadaNosNovos"
              orientation="horizontal"
              variant="card"
              :items="[
                { value: 'on', label: t.abaWs.ligada },
                { value: 'off', label: t.abaWs.desligada },
              ]"
            />
          </UFormField>
        </div>
      </template>
      <template #footer>
        <UButton :label="t.confirmar.cancelar" color="neutral" variant="outline" :disabled="gravando" @click="incluindo = false" />
        <UButton :label="t.incluir.botao(escolhidos.length)" icon="i-lucide-plus" :disabled="!escolhidos.length" :loading="gravando" @click="confirmarInclusao" />
      </template>
    </UModal>
  </div>
</template>
