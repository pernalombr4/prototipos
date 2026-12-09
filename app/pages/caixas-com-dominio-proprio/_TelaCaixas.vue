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
 *  1. a lista padrão das telas novas de Configurações (barra com busca, a tabela padrão com Ações em 1º, o menu ⋮ e
 *     o filtro em cada coluna, `_TabelaPadrao.vue`,
 *     rodapé com a paginação), pedida pela redatora em 2026-12-09 no lugar da lista antiga;
 *  2. o bloco "Remetente padrão do workspace", acima da lista: o que ele é, quem escolhe, quem escolheu e quando, o
 *     seletor e o aviso quando o domínio dele não está verificado;
 *  3. a coluna "Envio", com a frase que diz de onde ela vem e, no balão de cada selo, o domínio que decide;
 *  4. o selo "Remetente padrão", com o balão que diz onde ele foi escolhido;
 *  5. o menu da linha: Abrir caixa (o detalhe com as etapas, `_DetalheDaCaixa.vue`), Editar caixa, Usar como
 *     remetente padrão, Ver domínio e Deletar.
 */
import type { DropdownMenuItem, TableColumn } from '@nuxt/ui'
import type { CaixaDeEmail, SituacaoDeEnvio } from './mocks'
import { REMETENTE_ENSPACE, dominioDa, padraoDefinido, pessoaLogada, remetentePadrao, situacaoDe } from './mocks'
import BarraDaLista from './_BarraDaLista.vue'
import RodapeDaLista from './_RodapeDaLista.vue'
import TabelaPadrao from './_TabelaPadrao.vue'
import type { ColunaPadrao } from './_TabelaPadrao.vue'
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
  abrir: [caixa: CaixaDeEmail]
  editar: [caixa: CaixaDeEmail]
  deletar: [caixa: CaixaDeEmail]
  recarregar: []
}>()

const toast = useToast()
const proposta = computed(() => props.versao === 'proposta')
const lista = computed(() => props.estado === 'cheio' ? props.caixas : [])
const busca = ref('')
const buscadas = computed(() => {
  const q = busca.value.trim().toLowerCase()
  return lista.value.filter(c => !q || c.email.includes(q) || c.name.toLowerCase().includes(q))
})
const filtradas = ref(0)
const cx = (row: CaixaDeEmail) => row
const colunasPadrao = computed<ColunaPadrao[]>(() => {
  const c = props.t.caixas.colunas
  const situacoes: SituacaoDeEnvio[] = ['envia', 'pendente', 'falhou', 'soRecebe']
  return [
    { key: 'acoes', label: c.acoes },
    { key: 'email', label: c.email, ordenavel: true, filtro: 'texto' },
    { key: 'name', label: c.nome, ordenavel: true, filtro: 'texto' },
    { key: 'envio', label: c.envio, ordenavel: true, filtro: 'opcoes', opcoes: situacoes.map(v => ({ valor: v, rotulo: props.t.caixas.proposta.situacao[v]! })) },
    { key: 'created_at', label: c.criadoEm, ordenavel: true, filtro: 'data' },
  ]
})

function valorDa(c: CaixaDeEmail, key: string) {
  if (key === 'envio') return situacaoDe(c)
  if (key === 'created_at') return c.created_at
  return String(c[key as keyof CaixaDeEmail] ?? '')
}
const ajudaDoEnvio = (c: CaixaDeEmail) => props.t.explica.situacaoAjuda[situacaoDe(c)]!(dominioDa(c)?.dominio ?? '')

const data = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short' }).format(d)

const colunas = computed<TableColumn<CaixaDeEmail>[]>(() => {
  const c = props.t.caixas.colunas
  return [
    { id: 'acoes', header: c.acoes },
    { accessorKey: 'email', header: c.email },
    { accessorKey: 'name', header: c.nome },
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
  padraoDefinido.value = { por: pessoaLogada.nome, em: new Date() }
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
  itens.push({ label: props.t.caixa.abrir, icon: 'i-lucide-panel-right-open', onSelect: depois(() => emit('abrir', caixa)) })
  itens.push({ label: props.t.caixa.editar, icon: 'i-lucide-pencil', onSelect: depois(() => emit('editar', caixa)) })
  if (dom && !padrao) {
    itens.push({ label: p.usarComoPadrao, icon: 'i-lucide-star', disabled: situacaoDe(caixa) !== 'envia', onSelect: () => definirPadrao(caixa.id) })
  }
  if (dom) itens.push({ label: p.verDominio, icon: 'i-lucide-globe', onSelect: () => emit('verDominio', dom.id) })
  return [itens, [{ ...deletar, color: 'error' }]]
}

/* ---------- Deletar (cópia do develop: Confirmar, Não e Sim) ---------- */

const aDeletar = ref<CaixaDeEmail | null>(null)
const confirmarAberto = ref(false)
const deletando = ref(false)

defineExpose({ pedirDelecao: (c: CaixaDeEmail) => pedirDelecao(c) })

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
    <div v-if="!proposta" class="flex justify-end">
      <UButton :label="t.caixas.novoEmail" size="sm" class="transition-transform hover:-translate-y-0.5" @click="emit('novaCaixa')" />
    </div>

    <!-- PROPOSTA: remetente padrão do workspace -->
    <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="-translate-y-1 opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <section v-if="proposta" class="flex flex-col gap-3 rounded-md border border-default bg-default p-4" :aria-label="t.remetente.titulo">
        <div class="flex flex-wrap items-start gap-x-6 gap-y-3">
          <div class="flex min-w-60 flex-1 flex-col gap-1">
            <h2 class="text-sm font-semibold text-highlighted">{{ t.remetente.titulo }}</h2>
            <p class="max-w-3xl text-sm text-muted">{{ t.explica.remetente }}</p>
            <p class="flex items-center gap-1.5 text-xs text-dimmed">
              <UIcon name="i-lucide-history" class="size-3.5" />
              {{ caixaPadrao && padraoDefinido ? t.explica.definidoPor(padraoDefinido.por, data(padraoDefinido.em)) : t.explica.semDefinicao }}
            </p>
          </div>
          <USelect
            v-model="padraoSelecionado"
            :items="itensDoPadrao"
            :color="padraoBloqueado ? 'warning' : 'primary'"
            :highlight="!!padraoBloqueado"
            class="w-full sm:w-[26rem]"
            :aria-label="t.remetente.titulo"
          >
            <template #content-bottom>
              <p class="border-t border-default px-3 py-2 text-xs text-muted">{{ t.explica.opcoes }}</p>
            </template>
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

    <!-- PROPOSTA: a lista padrão -->
    <template v-if="proposta">
      <BarraDaLista v-model:busca="busca" :t="t" :placeholder="t.explica.buscar" :rotulo-criar="t.caixas.novoEmail" @criar="emit('novaCaixa')" />
      <p class="flex items-start gap-1.5 text-xs text-muted"><UIcon name="i-lucide-info" class="mt-px size-3.5 shrink-0" />{{ t.explica.envio }}</p>
      <div v-if="estado === 'erro'" class="flex flex-col items-center gap-2 rounded-md border border-default py-10 text-sm text-muted">
        <UIcon name="i-lucide-cloud-off" class="size-6 text-error" />
        {{ t.caixas.erro }}
        <UButton :label="t.caixas.tentarDeNovo" icon="i-lucide-rotate-cw" color="neutral" variant="outline" size="xs" @click="emit('recarregar')" />
      </div>
      <TabelaPadrao
        v-else
        :t="t"
        :colunas="colunasPadrao"
        :linhas="buscadas"
        :valor="valorDa"
        :carregando="estado === 'carregando'"
        :vazio="lista.length ? t.lista.nenhumResultado : t.caixas.vazio"
        @filtradas="n => filtradas = n"
      >
        <template #cell-acoes="{ row }">
          <UDropdownMenu :items="menuDa(cx(row))" :content="{ align: 'start' }">
            <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="`${t.caixas.colunas.acoes}: ${cx(row).name}`" />
          </UDropdownMenu>
        </template>
        <template #cell-email="{ row }">
          <button type="button" class="block max-w-[18rem] truncate text-left font-medium text-highlighted hover:underline" :title="cx(row).email" @click="emit('abrir', cx(row))">{{ cx(row).email }}</button>
        </template>
        <template #cell-name="{ row }">
          <span class="flex items-center gap-2">
            <span class="block max-w-[14rem] truncate" :title="cx(row).name">{{ cx(row).name }}</span>
            <UTooltip v-if="remetentePadrao === cx(row).id" :text="t.explica.selo" :content="{ side: 'top' }">
              <UBadge color="primary" variant="subtle" size="sm" icon="i-lucide-star" tabindex="0">{{ t.caixas.proposta.seloPadrao }}</UBadge>
            </UTooltip>
          </span>
        </template>
        <template #cell-envio="{ row }">
          <UTooltip :text="ajudaDoEnvio(cx(row))" :content="{ side: 'top' }">
            <UBadge :color="corDa[situacaoDe(cx(row))]" variant="subtle" size="sm" :icon="iconeDa[situacaoDe(cx(row))]" tabindex="0">
              {{ t.caixas.proposta.situacao[situacaoDe(cx(row))] }}
            </UBadge>
          </UTooltip>
        </template>
        <template #cell-created_at="{ row }">{{ data(cx(row).created_at) }}</template>
      </TabelaPadrao>
      <RodapeDaLista :t="t" :total="filtradas" />
    </template>

    <!-- Cabeçalho da lista (cópia do develop) -->
    <div v-if="!proposta" class="rounded-md border border-default bg-default">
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
    <div v-if="!proposta" class="rounded-md border border-default bg-default">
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
          <span class="block max-w-[14rem] truncate" :title="row.original.name">{{ row.original.name }}</span>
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
    <div v-if="!proposta" class="flex flex-col items-center gap-1 rounded-md border border-default bg-default py-3 text-xs text-muted">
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
