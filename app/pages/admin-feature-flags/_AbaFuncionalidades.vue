<script setup lang="ts">
/**
 * NOVO. Aba Features da tela do workspace (RF112 e, na rodada 7, RF123): as flags em que o workspace
 * está na lista, o estado de cada uma e o controle da lista por aqui.
 *
 * Segue a aba Members de hoje, que reusa a tabela da lista com o filtro fixo do workspace, e a aba
 * Workspaces da flag, que é o mesmo controle visto do outro lado:
 * - "Incluir features", no topo à direita, abre o modal com as flags que mudam por workspace, estão no
 *   código e ainda não têm este workspace na lista, e o estado delas aqui;
 * - a coluna Ações vem primeiro, com o menu de 3 pontos (ligar ou desligar neste workspace, abrir a
 *   flag, tirar da lista); o clique direito na linha abre o mesmo menu;
 * - ligar, desligar e tirar pedem confirmação, como na aba Workspaces da flag;
 * - flag fora do código: a linha fica só para leitura, sem o menu.
 * Além do valor na lista, mostra quem pode mudar a flag, o valor no ambiente e o que vale para os
 * membros pela regra de resolução (sem o valor forçado de cada usuário).
 */
import type { DropdownMenuItem, TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import { workspaces } from './mocks'
import { ajudaDaColuna, cabecalho, iconesDosNiveis, opcoesDeAmbiente } from './apoio'
import { niveisDe, useFlags, valeParaOsMembros } from './estado'
import TabelaDoAdmin from './_TabelaDoAdmin.vue'
import Confirmacao from './_Confirmacao.vue'

const props = defineProps<{ t: Textos, workspaceId: number, marcarNovo: boolean }>()
const emit = defineEmits<{ abrirFlag: [id: number] }>()

const { flags, flagsDoWorkspace, incluir, trocar, tirar } = useFlags()
const toast = useToast()
type Linha = ReturnType<typeof flagsDoWorkspace>[number]

const ws = computed(() => workspaces.find(w => w.id === props.workspaceId)!)
const naLista = computed(() => flagsDoWorkspace(props.workspaceId))
const busca = ref('')
const linhas = computed(() => {
  const q = busca.value.trim().toLowerCase()
  return naLista.value.filter(l => !q || l.flag.name.toLowerCase().includes(q) || l.flag.key.includes(q))
})
const ordem = ref([{ id: 'flag', desc: false }])

/* ---------- troca e retirada, com confirmação ---------- */
const pedido = ref<{ tipo: 'trocar' | 'tirar', linha: Linha } | null>(null)
const abrirConfirmacao = ref(false)
function pedir(tipo: 'trocar' | 'tirar', linha: Linha) {
  pedido.value = { tipo, linha }
  abrirConfirmacao.value = true
}
const conf = computed(() => {
  const p = pedido.value
  const t = props.t
  if (!p) return { titulo: '', texto: '' }
  const ref = ws.value.reference
  if (p.tipo === 'trocar') return { titulo: t.funcionalidades.trocarTitulo(!p.linha.ligada, p.linha.flag.name), texto: t.abaWs.trocarTexto(!p.linha.ligada, ref) }
  return { titulo: t.funcionalidades.tirarTitulo(p.linha.flag.name), texto: t.abaWs.tirarTexto(ref, p.linha.flag.ambiente ? t.ambiente.on : t.ambiente.off) }
})
function confirmado() {
  const p = pedido.value!
  const nome = p.linha.flag.name
  if (p.tipo === 'trocar') {
    const ligava = p.linha.ligada
    trocar(p.linha.flagId, props.workspaceId)
    toast.add({ title: ligava ? props.t.funcionalidades.okDesligada(nome) : props.t.funcionalidades.okLigada(nome), color: 'success', icon: 'i-lucide-circle-check' })
  }
  else {
    tirar(p.linha.flagId, props.workspaceId)
    toast.add({ title: props.t.funcionalidades.okTirada(nome), color: 'success', icon: 'i-lucide-circle-check' })
  }
}

function acoes(l: Linha): DropdownMenuItem[][] {
  return [
    [
      l.ligada
        ? { label: props.t.abaWs.desligar, icon: 'i-lucide-toggle-left', onSelect: () => pedir('trocar', l) }
        : { label: props.t.abaWs.ligar, icon: 'i-lucide-toggle-right', onSelect: () => pedir('trocar', l) },
      { label: props.t.funcionalidades.abrir, icon: 'i-lucide-external-link', onSelect: () => emit('abrirFlag', l.flagId) },
    ],
    [{ label: props.t.abaWs.tirar, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => pedir('tirar', l) }],
  ]
}
const alvo = ref<Linha>()
const menuDoClique = computed(() => alvo.value && !alvo.value.flag.foraDoCodigoEm ? acoes(alvo.value) : [[]])

const UBadge = resolveComponent('UBadge')
const UIcon = resolveComponent('UIcon')
const UTooltip = resolveComponent('UTooltip')
const UButton = resolveComponent('UButton')
const UDropdownMenu = resolveComponent('UDropdownMenu')

const columns = computed<TableColumn<Linha>[]>(() => {
  const t = props.t
  const ambientes = opcoesDeAmbiente(t)
  return [
    {
      id: 'acoes', size: 64,
      header: () => h('span', { class: 'whitespace-nowrap' }, t.tabela.acoes),
      /* Na flag fora do código, a linha fica só para leitura: sem o menu de ações. */
      cell: ({ row }) => row.original.flag.foraDoCodigoEm
        ? h(UTooltip, { text: t.codigo.selo }, () => h(UIcon, { 'name': 'i-lucide-archive', 'class': 'ml-1.5 size-4 text-dimmed', 'aria-label': t.codigo.selo }))
        : h(UDropdownMenu, { items: acoes(row.original) }, () => h(UButton, {
            'icon': 'i-lucide-ellipsis-vertical', 'color': 'neutral', 'variant': 'ghost', 'size': 'xs',
            'aria-label': `${t.tabela.acoes}: ${row.original.flag.name}`,
            'onClick': (e: Event) => e.stopPropagation(),
          })),
    },
    {
      id: 'flag', accessorFn: l => l.flag.name, size: 230,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.flag, { ajuda: t.ajudas.funcionalidades.flag }),
      cell: ({ row }) => h('div', { class: 'flex min-w-0 items-center gap-2' }, [
        h(UIcon, { name: row.original.flag.icon, class: 'size-4 shrink-0 text-primary' }),
        h('div', { class: 'min-w-0' }, [
          h('p', { class: 'truncate font-medium text-highlighted' }, row.original.flag.name),
          h('p', { class: 'truncate font-mono text-xs text-muted' }, row.original.flag.key),
        ]),
      ]),
    },
    {
      id: 'niveis', accessorFn: l => niveisDe(l.flag), size: 150,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.niveis, { ajuda: t.ajudas.funcionalidades.niveis }),
      cell: ({ row }) => {
        const nv = niveisDe(row.original.flag)
        return h(UTooltip, { text: t.niveis[nv] }, () => h('span', { 'class': 'inline-flex', 'aria-label': t.niveis[nv] }, [iconesDosNiveis(t, nv)]))
      },
    },
    {
      id: 'noWorkspace', accessorFn: l => l.ligada, size: 140,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.noWorkspace, { ajuda: t.ajudas.funcionalidades.noWorkspace }),
      cell: ({ row }) => h(UBadge, {
        color: row.original.ligada ? 'success' : 'neutral', variant: 'subtle', size: 'sm',
        icon: row.original.ligada ? 'i-lucide-toggle-right' : 'i-lucide-toggle-left',
        label: row.original.ligada ? t.abaWs.ligada : t.abaWs.desligada,
      }),
    },
    {
      id: 'ambiente', accessorFn: l => l.flag.ambiente, size: 150,
      header: ({ column }) => cabecalho(column, t.funcionalidades.col.ambiente, { ajuda: t.ajudas.funcionalidades.ambiente }),
      cell: ({ row }) => {
        const o = ambientes.find(x => x.value === (row.original.flag.ambiente ? 'on' : 'off'))!
        return h(UBadge, { color: o.color, variant: 'subtle', size: 'sm', icon: o.icon, label: o.label })
      },
    },
    {
      id: 'vale', size: 260,
      header: () => h('span', { class: 'flex items-center gap-1' }, [
        t.funcionalidades.col.vale,
        ajudaDaColuna(t.funcionalidades.valeAjuda),
      ]),
      cell: ({ row }) => {
        const { valor, listaNaoVale } = valeParaOsMembros(row.original.flag, row.original.ligada)
        const icone = { on: 'i-lucide-circle-check', off: 'i-lucide-circle-minus', usuarioOn: 'i-lucide-user-check', usuarioOff: 'i-lucide-user' }[valor]
        return h('div', { class: 'flex flex-col items-start gap-0.5' }, [
          h('span', { class: ['flex items-center gap-1.5 text-sm', valor === 'off' ? 'text-muted' : 'text-success'] }, [
            h(UIcon, { name: icone, class: 'size-4 shrink-0' }),
            t.funcionalidades.vale[valor],
          ]),
          valor === 'usuarioOn' || valor === 'usuarioOff'
            ? h('span', { class: 'pl-5.5 text-xs text-muted' }, valor === 'usuarioOn' ? t.inicial.on : t.inicial.off)
            : null,
          listaNaoVale
            ? h('span', { class: 'flex items-center gap-1 text-xs text-warning' }, [
                h(UIcon, { name: 'i-lucide-triangle-alert', class: 'size-3.5 shrink-0' }),
                t.funcionalidades.listaNaoVale,
              ])
            : null,
        ])
      },
    },
  ]
})

/* ---------- incluir ---------- */
/*
 * Só entram as flags que mudam por workspace e ainda estão no código. Na flag que não muda por
 * workspace, incluir não mudaria nada para os membros; quem precisa disso troca "Quem pode mudar" na
 * aba Dados da flag.
 */
const incluindo = ref(false)
const escolhidas = ref<number[]>([])
const ligadaNasNovas = ref<'on' | 'off'>('on')
const gravando = ref(false)
const disponiveis = computed(() => flags.value
  .filter(f => f.porWorkspace && !f.foraDoCodigoEm && !naLista.value.some(l => l.flagId === f.id))
  .map(f => ({
    value: f.id,
    label: f.name,
    key: f.key,
    description: `${f.key} · ${props.t.ambiente.titulo}: ${f.ambiente ? props.t.ambiente.on : props.t.ambiente.off}`,
    icon: f.icon,
  })))
const semMudarPorWorkspace = computed(() => flags.value.filter(f => !f.porWorkspace && !f.foraDoCodigoEm).length)

function abrirIncluir() {
  escolhidas.value = []
  ligadaNasNovas.value = 'on'
  incluindo.value = true
}
async function confirmarInclusao() {
  gravando.value = true
  await new Promise(r => setTimeout(r, 450))
  gravando.value = false
  const q = escolhidas.value.length
  for (const id of escolhidas.value) incluir(id, [props.workspaceId], ligadaNasNovas.value === 'on')
  incluindo.value = false
  toast.add({ title: props.t.funcionalidades.okIncluidas(q), color: 'success', icon: 'i-lucide-circle-check' })
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 class="flex items-center gap-2 text-lg font-semibold text-highlighted">
          {{ t.funcionalidades.titulo }}
          <UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" />
        </h3>
        <p class="text-sm text-muted">
          {{ t.funcionalidades.explica }}
        </p>
      </div>
      <UButton :label="t.funcionalidades.incluir" icon="i-lucide-plus" color="primary" @click="abrirIncluir" />
    </div>

    <UEmpty
      v-if="!naLista.length"
      icon="i-lucide-toggle-left"
      :title="t.funcionalidades.vazioTitulo"
      :description="t.funcionalidades.vazioTexto"
      :actions="[{ label: t.funcionalidades.incluir, icon: 'i-lucide-plus', color: 'primary', variant: 'outline', onClick: abrirIncluir }]"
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
          @select="(l: Linha) => emit('abrirFlag', l.flagId)"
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

    <UModal v-model:open="incluindo" :title="t.funcionalidades.incluir" :description="t.funcionalidades.incluirDescricao(ws.reference)" :ui="{ footer: 'justify-end' }">
      <template #body>
        <div class="space-y-5">
          <UFormField
            :label="t.funcionalidades.incluirCampo"
            :hint="escolhidas.length ? t.funcionalidades.escolhidas(escolhidas.length) : t.funcionalidades.disponiveis(disponiveis.length)"
            :help="semMudarPorWorkspace ? t.funcionalidades.soPorWorkspace(semMudarPorWorkspace) : undefined"
          >
            <UInputMenu
              v-model="escolhidas"
              :items="disponiveis"
              value-key="value"
              label-key="label"
              description-key="description"
              :filter-fields="['label', 'key']"
              multiple
              :reset-search-term-on-select="false"
              icon="i-lucide-search"
              :placeholder="t.funcionalidades.incluirBuscar"
              class="w-full"
              :ui="{ content: 'max-h-72' }"
            >
              <template #empty>
                <span class="text-sm text-muted">{{ t.funcionalidades.semResultado }}</span>
              </template>
            </UInputMenu>
          </UFormField>
          <UFormField :label="t.funcionalidades.incluirEstado">
            <URadioGroup
              v-model="ligadaNasNovas"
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
        <UButton :label="t.funcionalidades.botao(escolhidas.length)" icon="i-lucide-plus" :disabled="!escolhidas.length" :loading="gravando" @click="confirmarInclusao" />
      </template>
    </UModal>
  </div>
</template>
