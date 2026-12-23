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
import AjudaDoCampo from './_AjudaDoCampo.vue'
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

</script>

<template>
  <div class="space-y-7">
    <section class="space-y-4">
      <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ g.secoes.modelo }}</h3>
      <UFormField :label="g.origem.label" :error="erro('origem', e.origem)" :data-erro="erros.includes('origem')" required>
        <template #hint><AjudaDoCampo :texto="g.origem.ajuda" /></template>
        <SelecaoComAjuda v-model="c.source" :items="origens" :placeholder="g.origem.placeholder" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" :invalido="erros.includes('origem')" />
      </UFormField>

      <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
        <div v-if="c.source === 'category'" key="categoria" class="space-y-4">
          <UFormField :label="g.categoria.label">
            <template #hint><AjudaDoCampo :texto="g.categoria.ajuda" /></template>
            <USelect v-model="c.template_category" :items="categorias" class="w-full" />
          </UFormField>

          <div v-if="!opcoes.length" class="rounded-lg border border-dashed border-accented p-5 text-center" :data-erro="erros.includes('modelo')">
            <UIcon name="i-lucide-file-x" class="mx-auto size-6 text-muted" />
            <p class="mt-2 text-sm font-medium text-highlighted">{{ ehPlanilha ? g.modelo.vazioPlanilha(categoria) : g.modelo.vazio(categoria) }}</p>
            <p class="mt-1 text-xs text-muted">{{ g.modelo.vazioDescricao }}</p>
            <div class="mt-3 flex flex-wrap justify-center gap-2">
              <UButton :label="g.modelo.criar" icon="i-lucide-external-link" color="neutral" variant="outline" size="sm" />
              <UButton :label="g.modelo.montar" icon="i-lucide-pencil" color="neutral" variant="outline" size="sm" @click="c.source = 'node'" />
            </div>
            <p v-if="erros.includes('modelo')" class="mt-2 text-xs text-error">{{ e.modelo }}</p>
          </div>
          <UFormField v-else :label="g.modelo.label" :error="erro('modelo', e.modelo)" :data-erro="erros.includes('modelo')" required>
            <template #hint><AjudaDoCampo :texto="g.modelo.ajuda" /></template>
            <div class="flex gap-2">
              <USelect :model-value="c.template_id ?? undefined" :items="opcoes" :placeholder="g.modelo.placeholder" :color="erros.includes('modelo') ? 'error' : undefined" :highlight="erros.includes('modelo')" class="min-w-0 flex-1" @update:model-value="(v: any) => c.template_id = v" />
              <UButton :label="g.modelo.abrir" icon="i-lucide-external-link" color="neutral" variant="outline" :disabled="!c.template_id" />
            </div>
          </UFormField>

          <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="opacity-0 translate-y-1">
            <MapaDeVariaveis v-if="linhas.length" v-model="c.map" :t="t" :linhas="linhas" :sugestoes="sugestoes" />
          </Transition>
        </div>

        <TabelaDeItens v-else-if="c.source === 'node' && ehPlanilha" key="planilha" v-model="c.table" :t="t" :erro-filtros="erro('filtros', e.filtros)" :erro-colunas="erro('colunas', e.colunas)" />

        <UFormField v-else-if="c.source === 'node'" key="texto" :label="g.corpo.label" :error="erro('corpo', e.corpo) ?? erro('blocos', e.blocos)" :data-erro="erros.includes('corpo') || erros.includes('blocos')" required :ui="{ hint: 'flex items-center gap-2' }">
          <template #hint>
            <UButton :label="amplo ? g.corpo.reduzir : g.corpo.ampliar" :icon="amplo ? 'i-lucide-minimize-2' : 'i-lucide-maximize-2'" size="xs" color="neutral" variant="outline" class="hidden sm:inline-flex" @click="amplo = !amplo" />
            <AjudaDoCampo :texto="g.corpo.ajuda" />
          </template>
          <EditorDoTexto v-model="c.body" :t="t" :placeholder="g.corpo.placeholder" :invalido="erros.includes('corpo')" :blocos-invalidos="erros.includes('blocos')" :alto="amplo" />
        </UFormField>
      </Transition>
    </section>

    <USeparator />

    <section class="space-y-4">
      <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ g.secoes.arquivo }}</h3>
      <UFormField v-if="ehPlanilha" :label="g.formato.label" data-formato>
        <template #hint><AjudaDoCampo :texto="g.formato.ajuda" /></template>
        <SelecaoComAjuda v-model="c.sheet_format" :items="formatos" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" />
      </UFormField>
      <NomeDoArquivo v-model="c.file_name" :t="t" :instrucao="g.nomeInstrucao" :erro="erro('nome', e.nome)" obrigatorio />
    </section>
  </div>
</template>
