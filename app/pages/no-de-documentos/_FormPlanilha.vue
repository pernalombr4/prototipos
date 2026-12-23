<script setup lang="ts">
/**
 * PROPOSTA (rodada 20): o corpo do Gerar planilha. As colunas vêm de um relatório da categoria ou são montadas no nó, com
 * dados de qualquer nó anterior. "Linhas da planilha" diz o que cada linha representa.
 */
import type { CampoComErro } from './documento'
import { usaItens } from './documento'
import type { IdDeRelatorio } from './mocks'
import { camposDeContratos, relatoriosDeContratos } from './mocks'
import type { Planilha } from './nos'
import { cabeNasLinhas, campoDoItem, chaveDoItem, comColuna, previaDe } from './planilha'
import type { ListaRecusada } from './variaveis'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import SecoesDoNo from './_SecoesDoNo.vue'
import CampoDoNo from './_CampoDoNo.vue'
import CampoDeVariavel from './_CampoDeVariavel.vue'
import FiltrosDeItens from './_FiltrosDeItens.vue'
import ColunasDaPlanilha from './_ColunasDaPlanilha.vue'
import PreviaDaPlanilha from './_PreviaDaPlanilha.vue'
import NomeDoArquivo from './_NomeDoArquivo.vue'

const props = defineProps<{ t: Textos, erros: CampoComErro[] }>()
const c = defineModel<Planilha>({ required: true })

const tx = computed(() => props.t.r20)
const p = computed(() => props.t.proposta)
const { grupos, achar } = useVariaveis()
const toast = useToast()
const variavel = (chave: string) => achar(chave)?.variavel
const erro = (campo: CampoComErro, texto: string) => props.erros.includes(campo) ? texto : undefined

const origens = computed(() => (['report', 'node'] as const).map(v => ({ value: v, ...tx.value.origem.opcoes[v] })))
const relatorios = computed(() => [{ value: 'default' as IdDeRelatorio, label: tx.value.relatorio.padrao }, ...relatoriosDeContratos.map(r => ({ value: r.id as IdDeRelatorio, label: r.nome }))])
const temLista = computed(() => grupos.value.some(g => g.variaveis.some(v => v.tipo === 'List')))
const linhas = computed(() => (['single', 'list', 'items'] as const).map(v => ({ value: v, ...tx.value.linhas.opcoes[v], bloqueio: v === 'list' && !temLista.value ? tx.value.linhas.semLista : undefined })))
const categorias = computed(() => [{ value: 'contratos', label: props.t.categoria }])
const escopos = computed(() => (['all', 'some'] as const).map(v => ({ value: v, ...p.value.tabela.escopo[v] })))
const formatos = computed(() => (['xlsx', 'xls', 'csv'] as const).map(v => ({ value: v, ...props.t.r13.gerar.formato.opcoes[v] })))
const campos = camposDeContratos.filter(x => x.tipo !== 'attachment').map(x => ({ value: x.slug, label: x.nome, icon: x.icone }))
const porItem = computed(() => usaItens(c.value))
const ajudaDosItens = computed(() => c.value.source === 'report' ? 'report' as const : 'items' as const)

/** Mudar as linhas tira as colunas cujos dados deixam de existir, e o aviso traz o Desfazer. */
function mudarLinhas(novas: Partial<Pick<Planilha, 'rows' | 'list'>>) {
  const antes = { rows: c.value.rows, list: c.value.list, columns: c.value.columns }
  Object.assign(c.value, novas)
  const ficam = c.value.columns.filter(x => cabeNasLinhas(x.value, c.value, variavel))
  const tiradas = c.value.columns.length - ficam.length
  c.value.columns = ficam
  if (c.value.rows === 'list') {
    for (const f of variavel(c.value.list)?.campos ?? []) {
      if (!c.value.columns.some(x => x.value.includes(f.chave))) c.value.columns = comColuna(c.value.columns, f.nome, f.chave)
    }
  }
  if (!tiradas) return
  toast.add({
    title: tx.value.colunas.removidas(tiradas),
    description: tx.value.colunas.removidasMotivo,
    icon: 'i-lucide-columns-3',
    color: 'warning',
    actions: [{ label: tx.value.colunas.desfazer, icon: 'i-lucide-undo-2', color: 'neutral', variant: 'outline', onClick: () => { Object.assign(c.value, antes) } }],
  })
}
const listaRecusada: ListaRecusada = lista => ({
  description: tx.value.colunas.recusa(lista.nome),
  actions: [{ label: tx.value.colunas.usarLista, icon: 'i-lucide-list', color: 'neutral', variant: 'outline', onClick: () => mudarLinhas({ rows: 'list', list: lista.chave }) }],
})

const camposEscolhidos = computed<string[]>({
  get: () => c.value.columns.map(x => campoDoItem(x.value)).filter(x => !!x) as string[],
  set(novos) {
    let colunas = c.value.columns.filter(x => !campoDoItem(x.value) || novos.includes(campoDoItem(x.value)!))
    for (const slug of novos) {
      if (!colunas.some(x => campoDoItem(x.value) === slug)) colunas = comColuna(colunas, campos.find(f => f.value === slug)!.label, chaveDoItem(slug))
    }
    c.value.columns = colunas
  },
})

const previa = computed(() => previaDe(c.value, variavel, props.t.locale))
const legenda = computed(() => {
  const l = tx.value.previa
  if (porItem.value) return previa.value.total === null ? l.variavel : l.itens(previa.value.linhas.length, previa.value.total)
  return c.value.rows === 'list' ? l.lista(previa.value.linhas.length) : l.execucao
})

const secoes = computed(() => [
  { value: 'dados' as const, label: tx.value.secoes.dados, icon: 'i-lucide-table-properties' },
  ...(c.value.source ? [{ value: 'previa' as const, label: tx.value.secoes.previa, icon: 'i-lucide-eye' }] : []),
  { value: 'arquivo' as const, label: tx.value.secoes.arquivo, icon: 'i-lucide-file-output' },
])
const comErro = computed(() => [props.erros.some(x => x !== 'nome') && 'dados' as const, props.erros.includes('nome') && 'arquivo' as const].filter(x => !!x))
</script>

<template>
  <SecoesDoNo :secoes="secoes" :padrao="['dados', 'previa', 'arquivo']" :com-erro="comErro">
    <template #dados>
      <CampoDoNo :campo="tx.origem" :erro="erro('origem', tx.erros.origem)" obrigatorio>
        <SelecaoComAjuda v-model="c.source" :items="origens" :placeholder="tx.origem.placeholder" :rotulo-da-ajuda="p.ajudaDaOpcao" :invalido="erros.includes('origem')" />
      </CampoDoNo>

      <template v-if="c.source === 'node'">
        <CampoDoNo :campo="tx.linhas" obrigatorio>
          <SelecaoComAjuda :model-value="c.rows" :items="linhas" :rotulo-da-ajuda="p.ajudaDaOpcao" @update:model-value="(v: any) => mudarLinhas({ rows: v })" />
        </CampoDoNo>
        <CampoDoNo v-if="c.rows === 'list'" :campo="tx.lista" :erro="erro('lista', tx.erros.lista)" obrigatorio>
          <CampoDeVariavel :model-value="c.list" :t="t" aceita="lista" substituir origem :rotulo="tx.lista.label" :invalido="erros.includes('lista')" @update:model-value="(v: string) => mudarLinhas({ list: v })" />
        </CampoDoNo>
      </template>

      <template v-if="porItem">
        <CampoDoNo :campo="{ label: p.tabela.categoria, ajuda: tx.categoria[ajudaDosItens] }" obrigatorio meia>
          <USelect v-model="c.category" :items="categorias" class="w-full" />
        </CampoDoNo>
        <CampoDoNo v-if="c.source === 'report'" :campo="tx.relatorio" :erro="erro('relatorio', tx.erros.relatorio)" obrigatorio meia>
          <div class="flex gap-1.5">
            <USelect :model-value="c.report ?? undefined" :items="relatorios" :placeholder="tx.relatorio.placeholder" :color="erros.includes('relatorio') ? 'error' : undefined" :highlight="erros.includes('relatorio')" class="min-w-0 flex-1" @update:model-value="(v: any) => c.report = v" />
            <UTooltip :text="tx.relatorio.abrir">
              <UButton icon="i-lucide-external-link" color="neutral" variant="outline" :disabled="!c.report || c.report === 'default'" :aria-label="tx.relatorio.abrir" />
            </UTooltip>
          </div>
        </CampoDoNo>
        <CampoDoNo :campo="{ label: p.tabela.itens, ajuda: tx.itens[ajudaDosItens] }" meia>
          <SelecaoComAjuda v-model="c.scope" :items="escopos" :rotulo-da-ajuda="p.ajudaDaOpcao" />
        </CampoDoNo>
        <CampoDoNo :campo="{ label: p.tabela.ordenar, ajuda: tx.ordenar }" :meia="c.source === 'report'">
          <USelect v-model="c.sort" :items="campos" class="w-full" />
        </CampoDoNo>
        <UFormField v-if="c.scope === 'some'" :help="p.filtros.regra" :error="erro('filtros', t.r13.erros.filtros)" :data-erro="erros.includes('filtros')" class="col-span-12" :ui="{ help: 'mt-1 text-xs', error: 'mt-1 text-xs' }">
          <FiltrosDeItens v-model="c.filters" :textos="p.filtros" :invalido="erros.includes('filtros')" />
        </UFormField>
      </template>

      <template v-if="c.source === 'node'">
        <CampoDoNo v-if="c.rows === 'items'" :campo="tx.campos">
          <USelectMenu v-model="camposEscolhidos" :items="campos" value-key="value" multiple :placeholder="tx.campos.placeholder" :search-input="{ placeholder: tx.campos.buscar }" class="w-full" />
        </CampoDoNo>
        <CampoDoNo :campo="{ ...tx.colunas, instrucao: tx.colunas.instrucao[c.rows] }" :erro="erro('colunas', tx.erros.colunas) ?? erro('valores', tx.erros.valores)" obrigatorio>
          <ColunasDaPlanilha v-model="c.columns" :t="t" :planilha="c" :lista-recusada="listaRecusada" :conferir="erros.includes('valores')" />
        </CampoDoNo>
      </template>
    </template>

    <template #previa>
      <PreviaDaPlanilha :previa="previa" :legenda="legenda" :vazia="tx.previa.vazia" />
    </template>

    <template #arquivo>
      <CampoDoNo :campo="t.r13.gerar.formato" data-formato>
        <SelecaoComAjuda v-model="c.sheet_format" :items="formatos" :rotulo-da-ajuda="p.ajudaDaOpcao" />
      </CampoDoNo>
      <NomeDoArquivo v-model="c.file_name" :t="t" :instrucao="t.r13.gerar.nomeInstrucao" :erro="erro('nome', t.r13.erros.nome)" obrigatorio />
    </template>
  </SecoesDoNo>
</template>
