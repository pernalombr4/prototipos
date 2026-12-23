<script setup lang="ts">
/** PROPOSTA (rodada 17): os controles dos blocos "Mostrar apenas se" e "Repetir um trecho", dentro do texto do documento. */
import { TextSelection } from '@tiptap/pm/state'
import type { BlocoMontado, OperadorDaRegra, Regra } from './blocos'
import { lacosEm, operadoresDeNumero, operadoresDeTexto, regraNova, semValor } from './blocos'
import type { Variavel } from './variaveis'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import CampoDeVariavel from './_CampoDeVariavel.vue'

const props = defineProps<{ t: Textos, bloco: BlocoMontado, invalido?: boolean }>()
const { achar } = useVariaveis()
const b = computed(() => props.t.r13.blocos)
const tipo = props.bloco.tipo

const regras = computed(() => props.bloco.no.attrs.regras as Regra[])
const lista = computed(() => props.bloco.no.attrs.lista as string)
const camposDaLista = computed(() => achar(lista.value ?? '')?.variavel.campos ?? [])
const temSenao = computed(() => props.bloco.no.childCount > 1)
const juncoes = computed(() => (['e', 'ou'] as const).map(value => ({ value, label: b.value.condicao.juncao[value] })))
const lacos = () => lacosEm(props.bloco.editor, props.bloco.posicao())

function operadores(r: Regra) {
  const numero = ['Number', 'Date'].includes(achar(r.campo)?.variavel.tipo ?? '')
  return (numero ? operadoresDeNumero : operadoresDeTexto).map(value => ({ value, label: b.value.condicao.operadores[value] }))
}
const exemplo = (r: Regra) => {
  const e = achar(r.campo)?.variavel.exemplo
  return e ? b.value.condicao.exemplo(e) : ''
}

function gravar(attrs: Record<string, unknown>) {
  props.bloco.editor.commands.command(({ tr }) => {
    tr.setNodeMarkup(props.bloco.posicao(), undefined, { ...props.bloco.no.attrs, ...attrs })
    return true
  })
}
function mudarRegra(i: number, parte: Partial<Regra>) {
  const nova = { ...regras.value[i]!, ...parte }
  if (!operadores(nova).some(o => o.value === nova.op)) nova.op = 'eq'
  if (semValor(nova.op)) nova.valor = ''
  gravar({ regras: regras.value.map((r, j) => j === i ? nova : r) })
}
function remover() {
  const de = props.bloco.posicao()
  props.bloco.editor.chain().focus().deleteRange({ from: de, to: de + props.bloco.no.nodeSize }).run()
}
function adicionarSenao() {
  const fim = props.bloco.posicao() + props.bloco.no.nodeSize - 1
  props.bloco.editor.chain().insertContentAt(fim, { type: 'senao', content: [{ type: 'paragraph' }] }).focus(fim + 2).run()
}
/** No cursor, quando ele está no bloco; senão, no fim do trecho. */
function inserirDado(v: Variavel) {
  const { editor, posicao, no } = props.bloco
  const de = posicao()
  const ate = de + no.nodeSize
  const s = editor.state.selection
  const onde = s.from > de && s.to < ate ? s.from : TextSelection.near(editor.state.doc.resolve(ate - 1), -1).from
  editor.chain().focus().insertContentAt(onde, [{ type: 'variavel', attrs: { chave: v.chave, nome: v.nome } }, { type: 'text', text: ' ' }]).run()
}
</script>

<template>
  <Teleport :to="bloco.topo">
    <div v-if="tipo === 'trecho' || tipo === 'senao'" class="flex min-h-6 items-center gap-2 text-xs font-medium text-toned">
      <UIcon :name="tipo === 'trecho' ? 'i-lucide-check' : 'i-lucide-x'" class="size-3.5 shrink-0" :class="tipo === 'trecho' ? 'text-success' : 'text-muted'" />
      {{ tipo === 'trecho' ? b.condicao.trecho : b.condicao.senao }}
      <UButton v-if="tipo === 'senao'" :label="b.condicao.removerSenao" icon="i-lucide-trash-2" size="xs" color="neutral" variant="outline" class="ml-auto" @click="remover" />
    </div>

    <div v-else class="space-y-3" :data-controles="tipo">
      <div class="flex items-center gap-2">
        <UIcon :name="tipo === 'condicao' ? 'i-lucide-split' : 'i-lucide-repeat'" class="size-4 shrink-0 text-primary" />
        <span class="text-sm font-semibold text-highlighted">{{ b[tipo].titulo }}</span>
        <AjudaDoCampo :texto="b[tipo].ajuda" />
        <UButton :label="b.remover" icon="i-lucide-trash-2" size="xs" color="neutral" variant="outline" class="ml-auto" @click="remover" />
      </div>

      <template v-if="tipo === 'condicao'">
        <UFormField v-if="regras.length > 1" :label="b.condicao.juncao.label" size="xs">
          <USelect :model-value="bloco.no.attrs.juncao" :items="juncoes" size="sm" class="w-full" @update:model-value="(v: any) => gravar({ juncao: v })" />
        </UFormField>
        <div v-for="(r, i) in regras" :key="i" class="grid grid-cols-1 items-start gap-2" :class="regras.length > 1 ? 'sm:grid-cols-[minmax(0,5fr)_minmax(0,3.6fr)_minmax(0,4fr)_1.75rem]' : 'sm:grid-cols-[minmax(0,5fr)_minmax(0,3.6fr)_minmax(0,4fr)]'" :data-regra="i">
          <UFormField :label="b.condicao.campo" size="xs">
            <CampoDeVariavel :model-value="r.campo" :t="t" aceita="texto" substituir origem :lacos="lacos" :placeholder="b.condicao.campoPlaceholder" :rotulo="b.condicao.campo" :invalido="invalido && !r.campo.trim()" @update:model-value="v => mudarRegra(i, { campo: v })" />
          </UFormField>
          <UFormField :label="b.condicao.op" size="xs">
            <USelect :model-value="r.op" :items="operadores(r)" class="w-full" @update:model-value="(v: any) => mudarRegra(i, { op: v as OperadorDaRegra })" />
          </UFormField>
          <UFormField v-if="!semValor(r.op)" :label="b.condicao.valor" size="xs">
            <CampoDeVariavel :model-value="r.valor" :t="t" aceita="texto" substituir origem :lacos="lacos" :placeholder="exemplo(r) || b.condicao.valorPlaceholder" :rotulo="b.condicao.valor" :invalido="invalido && !r.valor.trim()" @update:model-value="v => mudarRegra(i, { valor: v })" />
          </UFormField>
          <span v-else class="hidden sm:block" />
          <UButton v-if="regras.length > 1" icon="i-lucide-x" size="xs" color="neutral" variant="ghost" class="sm:mt-6" :aria-label="`${b.condicao.tirarRegra} ${i + 1}`" @click="gravar({ regras: regras.filter((_, j) => j !== i) })" />
        </div>
        <UButton :label="b.condicao.adicionar" icon="i-lucide-plus" size="xs" color="neutral" variant="outline" @click="gravar({ regras: [...regras, regraNova()] })" />
      </template>

      <template v-else>
        <UFormField :label="b.repeticao.lista" size="xs">
          <CampoDeVariavel :model-value="lista" :t="t" aceita="lista" substituir origem :rotulo="b.repeticao.lista" :invalido="invalido && !lista" @update:model-value="v => gravar({ lista: v })" />
        </UFormField>
        <div v-if="camposDaLista.length" class="space-y-1.5">
          <p class="text-xs font-medium text-default">{{ b.repeticao.dados }}</p>
          <div class="flex flex-wrap gap-1.5" data-dados-da-lista>
            <UButton v-for="v in camposDaLista" :key="v.chave" :label="v.nome" icon="i-lucide-plus" size="xs" color="neutral" variant="outline" @mousedown.prevent @click="inserirDado(v)" />
          </div>
          <p class="text-xs text-muted">{{ b.repeticao.dadosInstrucao }}</p>
        </div>
        <div class="-mx-3 -mb-2.5 flex items-center gap-2 bg-default px-3 pt-2.5 text-xs font-medium leading-6 text-toned" data-rotulo-do-trecho><UIcon name="i-lucide-repeat" class="size-3.5 shrink-0 text-success" />{{ b.repeticao.trecho }}</div>
      </template>
    </div>
  </Teleport>

  <Teleport v-if="tipo === 'condicao' && !temSenao" :to="bloco.pe">
    <UButton :label="b.condicao.adicionarSenao" icon="i-lucide-plus" size="xs" color="neutral" variant="outline" class="mt-2" @click="adicionarSenao" />
  </Teleport>
</template>
