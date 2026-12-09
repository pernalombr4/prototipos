<script setup lang="ts">
/**
 * Configurações › E-mails › Caixas de E-mail.
 *
 * ⚠️ A lista é cópia do develop (prints dev-01 a dev-04): botão "Novo E-mail" no topo à direita, cartão com ícone e
 * título "Caixa de Triagem", busca, filtro, atualizar, "ID ↓", colunas Ações (botão ▾), Email, Nome e Criado em,
 * paginação e "Mostrando...". O menu da linha só tem "Deletar", com a confirmação "Você realmente quer fazer isso?".
 * O título "Caixa de Triagem" e o vazio "Nenhum(a) Caixa de Triagem Encontrado." ficam como estão (achados da casca).
 *
 * PROPOSTA (só na versão Proposta):
 *  1. o bloco "Remetente padrão do workspace", acima da lista, com o seletor e o aviso quando o domínio dele não
 *     está verificado;
 *  2. a coluna "Envio", com a situação da caixa (recebe e envia, domínio pendente, domínio com falha, só recebe), e o
 *     selo "Remetente padrão" na linha da caixa padrão;
 *  3. no menu da linha, antes de Deletar: "Usar como remetente padrão", "Ver como receber" e "Ver domínio".
 */
import type { DropdownMenuItem, TableColumn } from '@nuxt/ui'
import type { CaixaDeEmail, SituacaoDeEnvio } from './mocks'
import { REMETENTE_ENSPACE, dominioDa, remetentePadrao, situacaoDe } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  caixas: CaixaDeEmail[]
  versao: 'hoje' | 'proposta'
  estado: 'cheio' | 'vazio' | 'carregando' | 'erro'
}>()

const emit = defineEmits<{
  novaCaixa: []
  verDominio: [id: number]
  comoReceber: [caixa: CaixaDeEmail]
  deletar: [caixa: CaixaDeEmail]
  recarregar: []
}>()

const toast = useToast()
const proposta = computed(() => props.versao === 'proposta')
const lista = computed(() => props.estado === 'cheio' ? props.caixas : [])

const data = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short' }).format(d)

const colunas = computed<TableColumn<CaixaDeEmail>[]>(() => {
  const c = props.t.caixas.colunas
  return [
    { id: 'acoes', header: c.acoes },
    { accessorKey: 'email', header: c.email },
    { accessorKey: 'name', header: c.nome },
    ...(proposta.value ? [{ id: 'envio', header: c.envio }] : []),
    { accessorKey: 'created_at', header: c.criadoEm },
  ]
})

/* ---------- PROPOSTA: situação de envio ---------- */

const corDa: Record<SituacaoDeEnvio, 'success' | 'warning' | 'error' | 'neutral'> = { envia: 'success', pendente: 'warning', falhou: 'error', soRecebe: 'neutral' }
const iconeDa: Record<SituacaoDeEnvio, string> = { envia: 'i-lucide-send', pendente: 'i-lucide-clock', falhou: 'i-lucide-circle-alert', soRecebe: 'i-lucide-inbox' }

/* ---------- PROPOSTA: remetente padrão ---------- */

const itensDoPadrao = computed(() => {
  const r = props.t.remetente
  return [
    [
      { type: 'label' as const, label: r.grupoEnspace },
      { value: 0, label: `${r.enspace} <${REMETENTE_ENSPACE}>`, icon: 'i-lucide-server' },
    ],
    [
      { type: 'label' as const, label: r.grupoCaixas },
      ...props.caixas.filter(c => c.dominioId !== null).map(c => ({
        value: c.id, label: `${c.name} <${c.email}>`, icon: 'i-lucide-inbox', situacao: situacaoDe(c),
        disabled: situacaoDe(c) !== 'envia' && remetentePadrao.value !== c.id,
      })),
    ],
  ]
})

const padraoSelecionado = computed({
  get: () => remetentePadrao.value ?? 0,
  set: (v: number) => definirPadrao(v === 0 ? null : v),
})

function definirPadrao(id: number | null) {
  remetentePadrao.value = id
  const caixa = props.caixas.find(c => c.id === id)
  toast.add({ title: props.t.caixas.proposta.toastPadrao(caixa ? caixa.name : props.t.remetente.enspace), color: 'success', icon: 'i-lucide-circle-check' })
}

const caixaPadrao = computed(() => props.caixas.find(c => c.id === remetentePadrao.value) ?? null)
const padraoBloqueado = computed(() => {
  const c = caixaPadrao.value
  if (!c) return null
  const s = situacaoDe(c)
  return s === 'pendente' || s === 'falhou' ? dominioDa(c) : null
})

/* ---------- menu da linha ---------- */

/** A camada abre depois que o menu fecha: senão o foco que volta ao botão ▾ fecha a camada no primeiro clique. */
const depois = (f: () => void) => () => { setTimeout(f, 160) }

function menuDa(caixa: CaixaDeEmail): DropdownMenuItem[][] {
  const c = props.t.caixas
  const deletar: DropdownMenuItem = { label: c.deletar, icon: 'i-lucide-trash-2', onSelect: depois(() => pedirDelecao(caixa)) }
  if (!proposta.value) return [[deletar]]
  const p = c.proposta
  const dom = dominioDa(caixa)
  const padrao = remetentePadrao.value === caixa.id
  const itens: DropdownMenuItem[] = []
  if (dom && !padrao) {
    itens.push({ label: p.usarComoPadrao, icon: 'i-lucide-star', disabled: situacaoDe(caixa) !== 'envia', onSelect: () => definirPadrao(caixa.id) })
  }
  itens.push({ label: p.comoReceber, icon: 'i-lucide-mail-open', onSelect: depois(() => emit('comoReceber', caixa)) })
  if (dom) itens.push({ label: p.verDominio, icon: 'i-lucide-globe', onSelect: () => emit('verDominio', dom.id) })
  return [itens, [deletar]]
}

/* ---------- Deletar (cópia do develop: Confirmar, Não e Sim) ---------- */

const aDeletar = ref<CaixaDeEmail | null>(null)
const confirmarAberto = ref(false)
const deletando = ref(false)

function pedirDelecao(caixa: CaixaDeEmail) {
  if (proposta.value && remetentePadrao.value === caixa.id) {
    toast.add({ title: props.t.caixas.proposta.deletarPadrao, color: 'warning', icon: 'i-lucide-triangle-alert' })
    return
  }
  aDeletar.value = caixa
  confirmarAberto.value = true
}

async function deletar() {
  if (!aDeletar.value) return
  deletando.value = true
  await new Promise(r => setTimeout(r, 600))
  emit('deletar', aDeletar.value)
  deletando.value = false
  confirmarAberto.value = false
}
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 pb-20">
    <!-- Ação do topo (cópia do develop) -->
    <div class="flex justify-end">
      <UButton :label="t.caixas.novoEmail" size="sm" class="transition-transform hover:-translate-y-0.5" @click="emit('novaCaixa')" />
    </div>

    <!-- PROPOSTA: remetente padrão do workspace -->
    <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="-translate-y-1 opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <section v-if="proposta" class="flex flex-col gap-3 rounded-md border border-default bg-default p-4" :aria-label="t.remetente.titulo">
        <div class="flex flex-wrap items-start gap-x-6 gap-y-3">
          <div class="flex min-w-60 flex-1 flex-col gap-1">
            <h2 class="text-sm font-semibold text-highlighted">{{ t.remetente.titulo }}</h2>
            <p class="text-sm text-muted">{{ t.remetente.ajuda }}</p>
          </div>
          <USelect
            v-model="padraoSelecionado"
            :items="itensDoPadrao"
            :color="padraoBloqueado ? 'warning' : 'primary'"
            :highlight="!!padraoBloqueado"
            class="w-full sm:w-[26rem]"
            :aria-label="t.remetente.titulo"
          >
            <template #item-trailing="{ item }">
              <UBadge
                v-if="(item as { situacao?: SituacaoDeEnvio }).situacao && (item as { situacao: SituacaoDeEnvio }).situacao !== 'envia'"
                :color="corDa[(item as { situacao: SituacaoDeEnvio }).situacao]"
                variant="subtle"
                size="sm"
              >
                {{ t.caixas.proposta.situacao[(item as { situacao: SituacaoDeEnvio }).situacao] }}
              </UBadge>
            </template>
          </USelect>
        </div>
        <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="-translate-y-1 opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
          <UAlert
            v-if="padraoBloqueado"
            color="warning"
            variant="subtle"
            icon="i-lucide-triangle-alert"
            :description="t.remetente.bloqueado(padraoBloqueado.dominio)"
            :actions="[{ label: t.remetente.verDominio, color: 'warning', variant: 'outline', icon: 'i-lucide-globe', onClick: () => emit('verDominio', padraoBloqueado!.id) }]"
          />
        </Transition>
      </section>
    </Transition>

    <!-- Cabeçalho da lista (cópia do develop) -->
    <div class="rounded-md border border-default bg-default">
      <div class="flex items-center gap-2 border-b border-default px-2 py-2">
        <span class="flex size-7 items-center justify-center rounded bg-info/80 text-inverted"><UIcon name="i-lucide-layout-grid" class="size-4" /></span>
        <h1 class="flex-1 text-sm font-semibold text-highlighted">{{ t.caixas.titulo }}</h1>
        <UButton icon="i-lucide-settings-2" color="neutral" variant="ghost" size="xs" :aria-label="t.caixas.configurar" />
      </div>
      <div class="flex items-center gap-1 px-1 py-2">
        <UButton icon="i-lucide-search" color="primary" variant="soft" size="xs" :aria-label="t.caixas.buscar" />
        <UButton icon="i-lucide-filter" color="primary" variant="soft" size="xs" :aria-label="t.caixas.filtrar" />
        <UButton class="ml-auto" icon="i-lucide-refresh-cw" color="primary" variant="soft" size="xs" :aria-label="t.caixas.atualizar" @click="emit('recarregar')" />
        <UButton label="ID" trailing-icon="i-lucide-arrow-down" color="primary" variant="soft" size="xs" :aria-label="t.caixas.ordenar" />
      </div>
    </div>

    <!-- Tabela (cópia do develop) -->
    <div class="rounded-md border border-default bg-default">
      <UTable
        :data="lista"
        :columns="colunas"
        :loading="estado === 'carregando'"
        :ui="{ th: 'py-2 text-xs font-medium text-highlighted', td: 'py-2 text-xs', tr: 'transition-colors hover:bg-elevated/30' }"
      >
        <template #acoes-cell="{ row }">
          <UDropdownMenu :items="menuDa(row.original)" :content="{ align: 'start' }">
            <UButton icon="i-lucide-chevron-down" color="neutral" variant="soft" size="xs" :aria-label="`${t.caixas.colunas.acoes}: ${row.original.name}`" />
          </UDropdownMenu>
        </template>
        <template #email-cell="{ row }">
          <span class="block max-w-[18rem] truncate" :title="row.original.email">{{ row.original.email }}</span>
        </template>
        <template #name-cell="{ row }">
          <span class="flex items-center gap-2">
            <span class="block max-w-[14rem] truncate" :title="row.original.name">{{ row.original.name }}</span>
            <!-- PROPOSTA -->
            <UBadge v-if="proposta && remetentePadrao === row.original.id" color="primary" variant="subtle" size="sm" icon="i-lucide-star">{{ t.caixas.proposta.seloPadrao }}</UBadge>
          </span>
        </template>
        <!-- PROPOSTA -->
        <template #envio-cell="{ row }">
          <UTooltip :text="t.caixas.proposta.situacaoAjuda[situacaoDe(row.original)]" :content="{ side: 'top' }">
            <UBadge :color="corDa[situacaoDe(row.original)]" variant="subtle" size="sm" :icon="iconeDa[situacaoDe(row.original)]" tabindex="0">
              {{ t.caixas.proposta.situacao[situacaoDe(row.original)] }}
            </UBadge>
          </UTooltip>
        </template>
        <template #created_at-cell="{ row }">{{ data(row.original.created_at) }}</template>
        <template #empty>
          <div v-if="estado === 'erro'" class="flex flex-col items-center gap-2 py-8 text-sm text-muted">
            <UIcon name="i-lucide-cloud-off" class="size-6 text-error" />
            {{ t.caixas.erro }}
            <UButton :label="t.caixas.tentarDeNovo" icon="i-lucide-rotate-cw" color="neutral" variant="outline" size="xs" @click="emit('recarregar')" />
          </div>
          <div v-else class="flex flex-col items-center gap-2 py-8 text-sm text-muted">
            <UIcon name="i-lucide-inbox" class="size-7 text-info" />
            {{ t.caixas.vazio }}
          </div>
        </template>
      </UTable>
    </div>

    <!-- Paginação (cópia do develop) -->
    <div class="flex flex-col items-center gap-1 rounded-md border border-default bg-default py-3 text-xs text-muted">
      <div class="flex items-center gap-1">
        <UButton icon="i-lucide-chevron-left" color="neutral" variant="outline" size="xs" disabled :aria-label="t.caixas.paginaAnterior" />
        <UButton label="1" color="primary" variant="outline" size="xs" />
        <UButton icon="i-lucide-chevron-right" color="neutral" variant="outline" size="xs" disabled :aria-label="t.caixas.proximaPagina" />
        <UButton label="50" trailing-icon="i-lucide-chevron-down" color="neutral" variant="outline" size="xs" :aria-label="`${t.caixas.porPagina}: 50`" />
      </div>
      <span>{{ lista.length ? t.caixas.mostrando(1, lista.length, lista.length) : t.caixas.nenhumResultado }}</span>
    </div>

    <!-- Deletar (cópia do develop) -->
    <UModal v-model:open="confirmarAberto" :title="t.caixas.confirmar" :description="t.caixas.confirmarTexto" :ui="{ content: 'sm:max-w-sm' }">
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.caixas.nao" color="neutral" variant="outline" @click="confirmarAberto = false" />
          <UButton :label="t.caixas.sim" color="warning" :loading="deletando" @click="deletar" />
        </div>
      </template>
    </UModal>
  </div>
</template>
