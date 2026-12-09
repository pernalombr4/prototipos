<script setup lang="ts">
/**
 * Configurações › E-mails › Caixas de E-mail.
 *
 * PROPOSTA:
 *  1. a lista padrão das telas novas de Configurações (barra com busca, a tabela padrão com Ações em 1º, o menu ⋮ e
 *     o filtro em cada coluna, `_TabelaPadrao.vue`,
 *     rodapé com a paginação), pedida pela redatora em 2026-12-09 no lugar da lista antiga;
 *  2. o remetente padrão na linha da caixa (rodada 4, pela pesquisa): o selo na linha, a ação "Usar como remetente
 *     padrão" no menu ⋮ e, acima da lista, 1 linha que diz qual é o padrão, sem seletor;
 *  3. a coluna "Envio", com a frase que diz de onde ela vem e, no balão de cada selo, o domínio que decide;
 *  4. o selo "Remetente padrão", com o balão que diz onde ele foi escolhido;
 *  5. o clique na linha abre a gaveta da caixa (o mesmo conteúdo da página, com a aba Dados para editar), como nas
 *     listas do produto; o menu da linha tem Ir para a página, Ver, Editar caixa (a gaveta na aba Dados), Usar como
 *     remetente padrão (ou Deixar de usar como padrão), Ver domínio e Deletar.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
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
  estado: 'cheio' | 'vazio' | 'carregando' | 'erro'
}>()

const emit = defineEmits<{
  novaCaixa: []
  verDominio: [id: number]
  abrir: [caixa: CaixaDeEmail]
  ver: [caixa: CaixaDeEmail]
  editar: [caixa: CaixaDeEmail]
  deletar: [caixa: CaixaDeEmail]
  recarregar: []
}>()

const toast = useToast()
const lista = computed(() => props.estado === 'cheio' ? props.caixas : [])
const busca = ref('')
const filtros = ref<Record<string, unknown>>({})
const temFiltro = computed(() => Object.values(filtros.value).some(v => v !== undefined))
const buscadas = computed(() => {
  const q = busca.value.trim().toLowerCase()
  return lista.value.filter(c => !q || c.email.includes(q) || c.name.toLowerCase().includes(q))
})
const filtradas = ref(0)
const cx = (row: CaixaDeEmail) => row
const colunasPadrao = computed<ColunaPadrao[]>(() => {
  const c = props.t.caixas.colunas
  const situacoes: SituacaoDeEnvio[] = ['envia', 'pendente', 'falhou', 'soRecebe']
  const a = props.t.r7.ajudaCaixas
  const ajuda = (k: string) => { const v = a[k]!; return typeof v === 'function' ? v(REMETENTE_ENSPACE) : v }
  return [
    { key: 'acoes', label: c.acoes },
    { key: 'email', label: c.email, ajuda: ajuda('email'), ordenavel: true, filtro: 'texto' },
    { key: 'name', label: c.nome, ajuda: ajuda('name'), ordenavel: true, filtro: 'texto' },
    { key: 'envio', label: c.envio, ajuda: ajuda('envio'), ordenavel: true, filtro: 'opcoes', opcoes: situacoes.map(v => ({ valor: v, rotulo: props.t.caixas.proposta.situacao[v]! })) },
    { key: 'created_at', label: c.criadoEm, ajuda: ajuda('created_at'), ordenavel: true, filtro: 'data' },
  ]
})

function valorDa(c: CaixaDeEmail, key: string) {
  if (key === 'envio') return situacaoDe(c)
  if (key === 'created_at') return c.created_at
  return String(c[key as keyof CaixaDeEmail] ?? '')
}
const ajudaDoEnvio = (c: CaixaDeEmail) => props.t.explica.situacaoAjuda[situacaoDe(c)]!(dominioDa(c)?.dominio ?? '')

const data = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short' }).format(d)

/* ---------- PROPOSTA: situação de envio ---------- */

const corDa: Record<SituacaoDeEnvio, 'success' | 'warning' | 'error' | 'neutral'> = { envia: 'success', pendente: 'warning', falhou: 'error', soRecebe: 'neutral' }
const iconeDa: Record<SituacaoDeEnvio, string> = { envia: 'i-lucide-send', pendente: 'i-lucide-clock', falhou: 'i-lucide-circle-alert', soRecebe: 'i-lucide-inbox' }

/* ---------- PROPOSTA: remetente padrão ---------- */

function definirPadrao(id: number | null) {
  remetentePadrao.value = id
  padraoDefinido.value = { por: pessoaLogada.nome, em: new Date() }
  const caixa = props.caixas.find(c => c.id === id)
  toast.add({ title: caixa ? props.t.caixas.proposta.toastPadrao(caixa.name) : props.t.r4.toastSemPadrao, color: 'success', icon: 'i-lucide-circle-check' })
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
  const p = c.proposta
  const dom = dominioDa(caixa)
  const padrao = remetentePadrao.value === caixa.id
  const itens: DropdownMenuItem[] = []
  itens.push({ label: props.t.r5.irParaPagina, icon: 'i-lucide-external-link', onSelect: depois(() => emit('abrir', caixa)) })
  itens.push({ label: props.t.r5.ver, icon: 'i-lucide-eye', onSelect: depois(() => emit('ver', caixa)) })
  itens.push({ label: props.t.caixa.editar, icon: 'i-lucide-pencil', onSelect: depois(() => emit('editar', caixa)) })
  if (dom && !padrao) {
    itens.push({ label: p.usarComoPadrao, icon: 'i-lucide-star', disabled: situacaoDe(caixa) !== 'envia', onSelect: () => definirPadrao(caixa.id) })
  }
  if (padrao) itens.push({ label: props.t.r4.deixarDeUsar, icon: 'i-lucide-star-off', onSelect: () => definirPadrao(null) })
  if (dom) itens.push({ label: p.verDominio, icon: 'i-lucide-globe', onSelect: () => emit('verDominio', dom.id) })
  return [itens, [{ ...deletar, color: 'error' }]]
}

/* ---------- Deletar (cópia do develop: Confirmar, Não e Sim) ---------- */

const aDeletar = ref<CaixaDeEmail | null>(null)
const confirmarAberto = ref(false)
const deletando = ref(false)

defineExpose({ pedirDelecao: (c: CaixaDeEmail) => pedirDelecao(c) })

function pedirDelecao(caixa: CaixaDeEmail) {
  if (remetentePadrao.value === caixa.id) {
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
    <UPageCard :title="t.casca.itens.caixas" :description="t.r4.caixasDescricao" variant="naked" orientation="horizontal" />
    <UAlert
      v-if="padraoBloqueado"
      color="warning"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :description="t.r7.padraoBloqueado(caixaPadrao!.name)"
      :actions="[{ label: t.remetente.verDominio, icon: 'i-lucide-globe', color: 'warning', variant: 'outline', size: 'xs', onClick: () => emit('verDominio', padraoBloqueado!.id) }]"
      orientation="horizontal"
    />
    <BarraDaLista v-model:busca="busca" :t="t" :placeholder="t.explica.buscar" :rotulo-criar="t.caixas.novoEmail" :tem-filtro="temFiltro" @criar="emit('novaCaixa')" @limpar-filtros="filtros = {}" />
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
      v-model:filtros="filtros"
      @linha="c => emit('ver', c)"
      :vazio="lista.length ? t.lista.nenhumResultado : t.caixas.vazio"
      @filtradas="n => filtradas = n"
    >
      <template #cell-acoes="{ row }">
        <UDropdownMenu :items="menuDa(cx(row))" :content="{ align: 'start' }">
          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="`${t.caixas.colunas.acoes}: ${cx(row).name}`" />
        </UDropdownMenu>
      </template>
      <template #cell-email="{ row }">
        <span class="block max-w-[18rem] truncate font-medium text-highlighted" :title="cx(row).email">{{ cx(row).email }}</span>
      </template>
      <template #cell-name="{ row }">
        <span class="flex items-center gap-2">
          <span class="block max-w-[14rem] truncate" :title="cx(row).name">{{ cx(row).name }}</span>
          <UTooltip v-if="remetentePadrao === cx(row).id" :text="padraoDefinido ? `${t.r4.selo} ${t.explica.definidoPor(padraoDefinido.por, data(padraoDefinido.em))}` : t.r4.selo" :content="{ side: 'top' }">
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
