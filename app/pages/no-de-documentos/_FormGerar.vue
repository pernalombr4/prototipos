<script setup lang="ts">
/**
 * PROPOSTA (rodada 13): o corpo dos nós Gerar PDF, Gerar DOCX e Gerar planilha. O formato é o do nó, e a única escolha
 * é o modelo: o da categoria, com o mapa de variáveis, ou o montado no próprio nó. A saída é só o arquivo.
 */
import type { CampoComErro } from './documento'
import { ligarPeloNome, linhasDoMapa, modelosDaCategoria, sugestoesDoMapa } from './documento'
import { categoriasDosModelos } from './mocks'
import type { Gerador } from './nos'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import SecoesDoNo from './_SecoesDoNo.vue'
import CampoDoNo from './_CampoDoNo.vue'
import MapaDeVariaveis from './_MapaDeVariaveis.vue'
import EditorDoTexto from './_EditorDoTexto.vue'
import TabelaDeItens from './_TabelaDeItens.vue'
import NomeDoArquivo from './_NomeDoArquivo.vue'

const props = defineProps<{ t: Textos, erros: CampoComErro[] }>()
const c = defineModel<Gerador>({ required: true })
const amplo = defineModel<boolean>('amplo', { default: false })

const g = computed(() => props.t.r13.gerar)
const e = computed(() => props.t.r13.erros)
const { grupos } = useVariaveis()
const erro = (campo: CampoComErro, texto: string) => props.erros.includes(campo) ? texto : undefined

const ehPlanilha = computed(() => c.value.tipo === 'planilha')
const origens = computed(() => {
  const o = ehPlanilha.value ? g.value.origem.planilha : g.value.origem.texto
  return (['category', 'node'] as const).map(v => ({ value: v, ...o[v] }))
})
const formatos = computed(() => (['xlsx', 'xls', 'csv'] as const).map(v => ({ value: v, ...g.value.formato.opcoes[v] })))
const categorias = categoriasDosModelos.map(x => ({ value: x.slug, label: x.nome }))
const categoria = computed(() => categoriasDosModelos.find(x => x.slug === c.value.template_category)?.nome ?? '')
const opcoes = computed(() => modelosDaCategoria(c.value).map(m => ({ value: m.id, label: m.nome })))

watch(() => c.value.template_category, () => {
  c.value.template_id = null
})

const linhas = computed(() => linhasDoMapa(c.value))
const sugestoes = computed(() => sugestoesDoMapa(c.value, grupos.value))
/** Trocou o modelo ou ligou uma lista: o que tem o mesmo nome no fluxo entra ligado. */
watch(() => [linhas.value.map(l => l.chave).join(), linhas.value.filter(l => l.lista).map(l => c.value.map[l.chave]).join()], () => {
  c.value.map = ligarPeloNome(c.value, grupos.value)
})

const secoes = computed(() => [
  { value: 'modelo' as const, label: g.value.secoes.modelo, icon: 'i-lucide-layout-template' },
  ...(linhas.value.length ? [{ value: 'mapa' as const, label: props.t.r13.mapa.titulo, icon: 'i-lucide-arrow-left-right' }] : []),
  { value: 'arquivo' as const, label: g.value.secoes.arquivo, icon: 'i-lucide-file-output' },
])
const comErro = computed(() => [props.erros.some(x => x !== 'nome') && 'modelo' as const, props.erros.includes('nome') && 'arquivo' as const].filter(x => !!x))
</script>

<template>
  <SecoesDoNo :secoes="secoes" :padrao="['modelo', 'mapa', 'arquivo']" :com-erro="comErro">
    <template #modelo>
      <CampoDoNo :campo="g.origem" :erro="erro('origem', e.origem)" obrigatorio>
        <SelecaoComAjuda v-model="c.source" :items="origens" :placeholder="g.origem.placeholder" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" :invalido="erros.includes('origem')" />
      </CampoDoNo>

      <template v-if="c.source === 'category'">
        <CampoDoNo :campo="g.categoria" :meia="!!opcoes.length">
          <USelect v-model="c.template_category" :items="categorias" class="w-full" />
        </CampoDoNo>
        <CampoDoNo v-if="opcoes.length" :campo="g.modelo" :erro="erro('modelo', e.modelo)" obrigatorio meia>
          <div class="flex gap-1.5">
            <USelect :model-value="c.template_id ?? undefined" :items="opcoes" :placeholder="g.modelo.placeholder" :color="erros.includes('modelo') ? 'error' : undefined" :highlight="erros.includes('modelo')" class="min-w-0 flex-1" @update:model-value="(v: any) => c.template_id = v" />
            <UTooltip :text="g.modelo.abrir">
              <UButton icon="i-lucide-external-link" color="neutral" variant="outline" :disabled="!c.template_id" :aria-label="g.modelo.abrir" />
            </UTooltip>
          </div>
        </CampoDoNo>
        <div v-else class="col-span-12 rounded-lg border border-dashed border-accented p-5 text-center" :data-erro="erros.includes('modelo')">
          <UIcon name="i-lucide-file-x" class="mx-auto size-6 text-muted" />
          <p class="mt-2 text-sm font-medium text-highlighted">{{ ehPlanilha ? g.modelo.vazioPlanilha(categoria) : g.modelo.vazio(categoria) }}</p>
          <p class="mt-1 text-xs text-muted">{{ g.modelo.vazioDescricao }}</p>
          <div class="mt-3 flex flex-wrap justify-center gap-2">
            <UButton :label="g.modelo.criar" icon="i-lucide-external-link" color="neutral" variant="outline" size="sm" />
            <UButton :label="g.modelo.montar" icon="i-lucide-pencil" color="neutral" variant="outline" size="sm" @click="c.source = 'node'" />
          </div>
          <p v-if="erros.includes('modelo')" class="mt-2 text-xs text-error">{{ e.modelo }}</p>
        </div>
      </template>

      <TabelaDeItens v-else-if="c.source === 'node' && ehPlanilha" v-model="c.table" class="col-span-12" :t="t" :erro-filtros="erro('filtros', e.filtros)" :erro-colunas="erro('colunas', e.colunas)" />

      <CampoDoNo v-else-if="c.source === 'node'" :campo="g.corpo" :erro="erro('corpo', e.corpo) ?? erro('blocos', e.blocos)" obrigatorio>
        <template #acoes>
          <UButton :label="amplo ? g.corpo.reduzir : g.corpo.ampliar" :icon="amplo ? 'i-lucide-minimize-2' : 'i-lucide-maximize-2'" size="xs" color="neutral" variant="outline" class="hidden sm:inline-flex" @click="amplo = !amplo" />
        </template>
        <EditorDoTexto v-model="c.body" :t="t" :placeholder="g.corpo.placeholder" :invalido="erros.includes('corpo')" :blocos-invalidos="erros.includes('blocos')" :alto="amplo" />
      </CampoDoNo>
    </template>

    <template #mapa>
      <MapaDeVariaveis v-model="c.map" class="col-span-12" :t="t" :linhas="linhas" :sugestoes="sugestoes" />
    </template>

    <template #arquivo>
      <CampoDoNo v-if="ehPlanilha" :campo="g.formato" data-formato>
        <SelecaoComAjuda v-model="c.sheet_format" :items="formatos" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" />
      </CampoDoNo>
      <NomeDoArquivo v-model="c.file_name" :t="t" :instrucao="g.nomeInstrucao" :erro="erro('nome', e.nome)" obrigatorio />
    </template>
  </SecoesDoNo>
</template>
