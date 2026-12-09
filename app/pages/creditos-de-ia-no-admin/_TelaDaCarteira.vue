<script setup lang="ts">
/**
 * Detalhes da Carteira (/a/financial/wallets/:id; entity/wallets/view/one/Page.vue e forms/Update.vue,
 * develop, 2026-12-09). Igual a hoje: a barra "Carteira" com o menu de 3 pontos (Adicionar Transação,
 * Ver Transações), o selo de status, a lista Details (ID, Referência, Saldo, Proprietário, Criado em,
 * Atualizado em), a aba Data com Identificação e Status e o botão Salvar alterações, e a aba Transactions.
 *
 * O que muda (carteira ilimitada):
 * - o campo "Uso de créditos" na seção Status, com Créditos limitados e Uso ilimitado;
 * - salvar a troca de modo pede confirmação, com os workspaces que a carteira atende;
 * - na carteira ilimitada, o Saldo mostra o infinito, e a lista ganha Saldo registrado e Ilimitado desde.
 */
import type { TableColumn } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Selo, Detalhe } from './_BarraDaEntidade.vue'
import type { ModoDeUso, Transacao } from './mocks'
import { useCreditos } from './estado'
import { cabecalho, data, num } from './apoio'
import BarraDaEntidade from './_BarraDaEntidade.vue'
import TabelaDoAdmin from './_TabelaDoAdmin.vue'
import Confirmacao from './_Confirmacao.vue'

const props = defineProps<{ t: Textos, carteiraId: number }>()
const emit = defineEmits<{ abrirWorkspace: [id: number] }>()
const aba = defineModel<string>('aba', { default: 'data' })

const { carteira, workspace, transacoesDa, mudarModo } = useCreditos()
const toast = useToast()

const c = computed(() => carteira(props.carteiraId)!)
const ilimitada = computed(() => c.value.modo === 'ilimitado')
const tc = computed(() => props.t.carteira)
const tm = computed(() => props.t.modo)

const selos = computed<Selo[]>(() => [
  { color: c.value.status === 'active' ? 'success' : 'warning', label: c.value.status, icon: c.value.status === 'active' ? 'i-lucide-circle-check' : 'i-lucide-pause' },
  ...(ilimitada.value ? [{ color: 'primary', label: `∞ ${tm.value.selo}` } as Selo] : []),
])

const detalhes = computed<Detalhe[]>(() => {
  const a = tc.value.attr
  const l: Detalhe[] = [
    { label: a.id, value: `#${c.value.id}`, icon: 'i-lucide-hash' },
    { label: a.referencia, value: c.value.reference, icon: 'i-lucide-tag' },
    { label: a.saldo, value: ilimitada.value ? `∞ ${tm.value.saldoIlimitado}` : tc.value.creditos(num(c.value.balance ?? 0, props.t.locale)), icon: 'i-lucide-wallet' },
  ]
  if (ilimitada.value) {
    l.push({ label: tm.value.saldoRegistrado, value: tc.value.creditos(num(c.value.balance ?? 0, props.t.locale)), icon: 'i-lucide-scale' })
    if (c.value.ilimitadoDesde) l.push({ label: tm.value.desde, value: data(c.value.ilimitadoDesde, props.t.locale, true), icon: 'i-lucide-infinity' })
  }
  l.push(
    { label: a.proprietario, value: c.value.dono.email, icon: 'i-lucide-user' },
    { label: a.criadoEm, value: data(c.value.created_at, props.t.locale, true), icon: 'i-lucide-calendar-plus' },
    { label: a.atualizadoEm, value: data(c.value.updated_at, props.t.locale, true), icon: 'i-lucide-calendar-clock' },
  )
  return l
})

const abas = computed(() => [
  { value: 'data', label: tc.value.abas.data, icon: 'i-lucide-database', slot: 'data' as const },
  { value: 'transactions', label: tc.value.abas.transactions, icon: 'i-lucide-receipt', slot: 'transactions' as const },
])

/* Formulário */
const status = ref(c.value.status)
const modo = ref<ModoDeUso>(c.value.modo)
const opcoesStatus = computed(() => (['active', 'inactive', 'suspended'] as const).map(v => ({ value: v, label: tc.value.form.statusOpcoes[v] })))
const opcoesModo = computed(() => [
  { value: 'limitado', label: tm.value.limitado, description: tm.value.ajudaLimitado, icon: 'i-lucide-gauge' },
  { value: 'ilimitado', label: tm.value.ilimitado, description: tm.value.ajudaIlimitado, icon: 'i-lucide-infinity' },
])
const ajudaDoModo = computed(() => modo.value === 'ilimitado' ? tm.value.ajudaIlimitado : tm.value.ajudaLimitado)

const nomesDosWorkspaces = computed(() => c.value.workspaces.map(id => workspace(id)?.name ?? `#${id}`))
const confirmar = ref(false)
const salvando = ref(false)

const textoDaConfirmacao = computed(() => {
  if (modo.value === 'ilimitado') return c.value.workspaces.length ? tm.value.textoIlimitado(c.value.workspaces.length) : tm.value.textoIlimitadoSemWs
  return (c.value.balance ?? 0) < 1 ? tm.value.textoLimitadoBloqueia(num(c.value.balance ?? 0, props.t.locale)) : tm.value.textoLimitado
})

async function salvar() {
  if (modo.value !== c.value.modo) {
    confirmar.value = true
    return
  }
  salvando.value = true
  await new Promise(r => setTimeout(r, 450))
  c.value.status = status.value
  salvando.value = false
  toast.add({ title: tc.value.form.sucesso, color: 'success', icon: 'i-lucide-circle-check' })
}
function aplicarModo() {
  c.value.status = status.value
  mudarModo(c.value.id, modo.value)
  toast.add({ title: tc.value.form.sucesso, color: 'success', icon: 'i-lucide-circle-check' })
}

/* Transações */
const ordemTr = ref([{ id: 'data', desc: true }])
const colunasTr = computed<TableColumn<Transacao>[]>(() => {
  const k = tc.value.tr.col
  return [
    { accessorKey: 'id', header: ({ column }) => cabecalho(column, k.id), cell: ({ row }) => h('span', { class: 'text-muted' }, `#${row.original.id}`) },
    { accessorKey: 'tipo', header: ({ column }) => cabecalho(column, k.type), cell: ({ row }) => h(resolveComponent('UBadge'), { label: tc.value.tr.tipo[row.original.tipo], color: row.original.tipo === 'credit' ? 'success' : 'error', variant: 'subtle', size: 'sm' }) },
    { accessorKey: 'valor', header: ({ column }) => cabecalho(column, k.amount), cell: ({ row }) => h('span', { class: ['font-mono text-sm', row.original.tipo === 'credit' ? 'text-success' : 'text-error'] }, tc.value.tr.valor(row.original.tipo, num(row.original.valor, props.t.locale))) },
    { accessorKey: 'descricao', header: k.description, cell: ({ row }) => h('span', { class: 'line-clamp-2 whitespace-normal text-sm text-toned' }, row.original.descricao) },
    { accessorKey: 'data', header: ({ column }) => cabecalho(column, k.date), cell: ({ row }) => h('span', { class: 'text-sm text-toned' }, data(row.original.data, props.t.locale)) },
  ]
})
</script>

<template>
  <div class="flex h-full py-2 pl-3">
    <div class="min-w-0 shrink-0 overflow-y-auto pt-2" style="width: clamp(18rem, 36%, 37.5rem)">
      <BarraDaEntidade
        :entidade="tc.singleTitle"
        :detalhes-titulo="tc.detalhes"
        icone="i-lucide-wallet"
        :titulo="c.name"
        :subtitulo="c.reference"
        :selos="selos"
        :detalhes="detalhes"
        :acoes="[[{ label: tc.menu.adicionar, icon: 'i-lucide-plus' }, { label: tc.menu.ver, icon: 'i-lucide-list', onSelect: () => { aba = 'transactions' } }]]"
      />
    </div>
    <div class="group ml-2 flex w-4 shrink-0 items-center justify-center py-4 lg:w-6" aria-hidden="true">
      <div class="h-full w-0.5 rounded-full bg-elevated/60 transition-colors group-hover:bg-primary/50" />
    </div>
    <div class="min-w-0 flex-1 overflow-auto p-4">
      <UTabs v-model="aba" :items="abas" variant="link" class="w-full" :ui="{ content: 'pt-4' }">
        <template #data>
          <form class="space-y-6" @submit.prevent="salvar">
            <section class="space-y-3">
              <h3 class="text-sm font-semibold text-highlighted">
                {{ tc.form.identificacao }}
              </h3>
              <UFormField :label="tc.form.nome">
                <UInput :model-value="c.name" icon="i-lucide-wallet" class="w-full" />
              </UFormField>
              <UFormField :label="tc.form.referencia">
                <UInput :model-value="c.reference" icon="i-lucide-tag" class="w-full" />
              </UFormField>
            </section>
            <section class="space-y-3">
              <h3 class="text-sm font-semibold text-highlighted">
                {{ tc.form.status }}
              </h3>
              <div class="grid gap-4 md:grid-cols-2">
                <UFormField :label="tc.form.status" required>
                  <USelect v-model="status" :items="opcoesStatus" class="w-full" />
                </UFormField>
                <UFormField :label="tm.campo" :help="ajudaDoModo" required>
                  <USelect
                    v-model="modo"
                    :items="opcoesModo"
                    :icon="modo === 'ilimitado' ? 'i-lucide-infinity' : 'i-lucide-gauge'"
                    class="w-full"
                    :ui="{ content: 'min-w-80', itemDescription: 'whitespace-normal' }"
                  />
                </UFormField>
              </div>
            </section>
            <div class="flex justify-end">
              <UButton type="submit" :label="tc.form.salvar" :loading="salvando" />
            </div>
          </form>
        </template>
        <template #transactions>
          <TabelaDoAdmin
            v-model:ordem="ordemTr"
            :t="t"
            :columns="colunasTr"
            :data="transacoesDa(c.id)"
            :busca-ph="tc.tr.buscar"
            :mostrar-data="false"
            :mostrar-rodape="false"
            dentro-de-aba
          >
            <template #barra-direita>
              <UButton :label="tc.tr.nova" icon="i-lucide-plus" size="sm" />
            </template>
          </TabelaDoAdmin>
        </template>
      </UTabs>
    </div>

    <Confirmacao
      v-model:open="confirmar"
      :titulo="modo === 'ilimitado' ? tm.tituloIlimitado : tm.tituloLimitado"
      :texto="textoDaConfirmacao"
      :itens="nomesDosWorkspaces"
      :detalhe="modo === 'ilimitado' ? tm.detalheIlimitado : undefined"
      :confirmar="modo === 'ilimitado' ? tm.confirmarIlimitado : tm.confirmarLimitado"
      :cancelar="t.tabela.cancelar"
      :cor="modo === 'ilimitado' ? 'primary' : 'warning'"
      @confirmado="aplicarModo"
    />
  </div>
</template>
