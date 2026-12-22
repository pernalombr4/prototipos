<script setup lang="ts">
/**
 * O corpo do nó Aprovação, copiado do develop em 2026-12-22
 * (`<BASE_URL>/workspaces/teste-ux/settings/data/workflows/524`). NADA AQUI É PROPOSTA, com 3 exceções:
 *  1. o campo Arquivos, logo abaixo do Conteúdo da Tarefa;
 *  2. a chave "Permitir editar os arquivos antes de aprovar", que só aparece com arquivo;
 *  3. "Quando o prazo final acabar", no grupo Prazo final da tarefa, com a saída Prazo esgotado.
 */
import type { CampoComErro } from './documento'
import { temPrazoFinal } from './documento'
import { pessoas } from './mocks'
import type { Aprovacao, Unidade } from './nos'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import CampoDaTarefa from './_CampoDaTarefa.vue'
import EditorDoTexto from './_EditorDoTexto.vue'
import TextoComVariaveis from './_TextoComVariaveis.vue'
import ListaDeArquivos from './_ListaDeArquivos.vue'
import CampoDeVariavel from './_CampoDeVariavel.vue'

const props = defineProps<{ t: Textos, erros: CampoComErro[], semEdicao?: boolean }>()
const c = defineModel<Aprovacao>({ required: true })

const a = computed(() => props.t.r13.aprovacao)
const h = computed(() => a.value.hoje)
const { grupos } = useVariaveis()

const secoes = computed(() => [
  { value: 'definicao', label: h.value.definicao, icon: 'i-lucide-file-text', slot: 'definicao' as const },
  { value: 'classificacao', label: h.value.classificacao, icon: 'i-lucide-award', slot: 'classificacao' as const },
  { value: 'permissoes', label: h.value.permissoes, icon: 'i-lucide-users', slot: 'permissoes' as const },
])
const abertas = ref(['definicao', 'permissoes'])

const tipos = computed(() => (['static', 'dynamic'] as const).map(v => ({ value: v, label: h.value.tipos[v] })))
const unidades = computed(() => (['minutes', 'hours', 'days', 'weeks', 'months', 'years'] as const).map(v => ({ value: v, label: h.value.unidades[v] })))
const membros = pessoas.map(p => ({ value: p.id, label: p.nome }))
const prioridades = computed(() => (['low', 'normal', 'high', 'urgent'] as const).map(v => ({ value: v, label: props.t.tarefa.prioridades[v] })))
const itensDoFluxo = computed(() => grupos.value.flatMap(g => g.variaveis.filter(v => v.tipo === 'Item').map(v => ({ value: v.chave, label: `${v.nome} (${g.nome})` }))))
const vencer = computed(() => (['keep_open', 'timeout_output', 'reject'] as const).map(v => ({ value: v, ...a.value.vencer.opcoes[v] })))
const comPrazo = computed(() => temPrazoFinal(c.value))

const contagem = computed(() => {
  const x = c.value.task_content.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').trim()
  return props.t.tarefa.palavras(x ? x.split(/\s+/).length : 0, x.length)
})
const prazos = computed(() => [
  { chave: 'due' as const, textos: h.value.conclusao },
  { chave: 'final_due' as const, textos: h.value.prazoFinal },
])
</script>

<template>
  <UAccordion v-model="abertas" type="multiple" :items="secoes" :unmount-on-hide="false" class="-mt-3" :ui="{ trigger: 'text-sm font-semibold', content: 'overflow-visible data-[state=closed]:overflow-hidden' }">
    <template #definicao>
      <div class="space-y-5 pb-2">
        <CampoDaTarefa :campo="h.nome" obrigatorio :erro="erros.includes('tarefa') ? t.r13.erros.tarefa : undefined">
          <TextoComVariaveis v-model="c.task_name" :t="t" :rotulo="h.nome.label" :placeholder="h.nome.placeholder" :invalido="erros.includes('tarefa')" />
        </CampoDaTarefa>
        <CampoDaTarefa :campo="h.conteudo" obrigatorio :erro="erros.includes('conteudo') ? t.r13.erros.conteudo : undefined">
          <EditorDoTexto v-model="c.task_content" :t="t" simples :placeholder="t.tarefa.escreva" :invalido="erros.includes('conteudo')" />
          <p class="mt-1 text-right text-xs text-muted">{{ contagem }}</p>
        </CampoDaTarefa>

        <!-- PROPOSTA 1 e 2 -->
        <div class="space-y-3" data-arquivos>
          <CampoDaTarefa :campo="a.arquivos">
            <ListaDeArquivos v-model="c.files" :t="t" com-envio />
          </CampoDaTarefa>
          <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
            <USwitch v-if="c.files.length && !semEdicao" v-model="c.allow_edit" :label="a.arquivos.editar" :description="a.arquivos.editarAjuda" />
          </Transition>
        </div>

        <fieldset v-for="p in prazos" :key="p.chave" class="space-y-4 rounded-lg border border-default p-4">
          <legend class="px-1 text-sm font-medium text-highlighted">{{ p.textos.titulo }}</legend>
          <CampoDaTarefa :campo="p.textos.tipo">
            <USelect :model-value="c[p.chave].due_type || undefined" :items="tipos" :placeholder="h.selecione" class="w-full" @update:model-value="(v: any) => c[p.chave].due_type = v" />
          </CampoDaTarefa>
          <CampoDaTarefa v-if="c[p.chave].due_type === 'dynamic'" :campo="p.textos.origem">
            <CampoDeVariavel v-model="c[p.chave].origin" :t="t" aceita="texto" texto-livre :rotulo="p.textos.origem.label" />
          </CampoDaTarefa>
          <CampoDaTarefa :campo="p.textos.calculo">
            <USelect :model-value="c[p.chave].calculation || undefined" :items="unidades" :placeholder="h.selecione" class="w-full" @update:model-value="(v: any) => c[p.chave].calculation = v as Unidade" />
          </CampoDaTarefa>
          <CampoDaTarefa :campo="p.textos.valor">
            <UInputNumber :model-value="c[p.chave].value ?? undefined" class="w-full" @update:model-value="(v: any) => c[p.chave].value = v ?? null" />
          </CampoDaTarefa>
          <CampoDaTarefa :campo="p.textos.uteis">
            <USwitch v-model="c[p.chave].business" />
          </CampoDaTarefa>
          <!-- PROPOSTA 3 -->
          <UFormField v-if="p.chave === 'final_due'" :label="a.vencer.label" :help="comPrazo ? undefined : a.vencer.semPrazo" data-vencer>
            <template #hint><AjudaDoCampo :texto="a.vencer.ajuda" /></template>
            <SelecaoComAjuda v-model="c.on_final_due" :items="vencer" :disabled="!comPrazo" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" />
          </UFormField>
        </fieldset>

        <CampoDaTarefa :campo="h.notificacoes"><USwitch v-model="c.enable_notifications" /></CampoDaTarefa>
      </div>
    </template>

    <template #classificacao>
      <div class="space-y-5 pb-2">
        <CampoDaTarefa :campo="h.pontos"><UInputNumber :model-value="c.task_points ?? undefined" :min="0" class="w-full" @update:model-value="(v: any) => c.task_points = v ?? null" /></CampoDaTarefa>
        <CampoDaTarefa :campo="h.prioridade"><USelect v-model="c.task_priority" :items="prioridades" class="w-full" /></CampoDaTarefa>
      </div>
    </template>

    <template #permissoes>
      <div class="space-y-5 pb-2">
        <CampoDaTarefa :campo="h.acesso"><UButton :label="h.adicionar" icon="i-lucide-plus" size="sm" color="neutral" variant="outline" /></CampoDaTarefa>
        <CampoDaTarefa :campo="h.item"><USelect :model-value="c.task_item || undefined" :items="itensDoFluxo" :placeholder="h.selecione" class="w-full" @update:model-value="(v: any) => c.task_item = v" /></CampoDaTarefa>
        <CampoDaTarefa :campo="h.criador"><USelect :model-value="c.creator ?? undefined" :items="membros" :placeholder="h.selecione" class="w-full" @update:model-value="(v: any) => c.creator = v" /></CampoDaTarefa>
        <CampoDaTarefa :campo="h.colaboradores"><USelect v-model="c.collaborators" :items="membros" multiple :placeholder="h.selecione" class="w-full" /></CampoDaTarefa>
        <CampoDaTarefa :campo="h.atribuir"><USelect :model-value="c.assign_to ?? undefined" :items="membros" :placeholder="h.selecione" class="w-full" @update:model-value="(v: any) => c.assign_to = v" /></CampoDaTarefa>
        <CampoDaTarefa :campo="h.alternativo"><USelect :model-value="c.alternative_responsible ?? undefined" :items="membros" :placeholder="h.selecione" class="w-full" @update:model-value="(v: any) => c.alternative_responsible = v" /></CampoDaTarefa>
        <CampoDaTarefa :campo="h.externa"><USwitch v-model="c.external_task" /></CampoDaTarefa>
      </div>
    </template>
  </UAccordion>
</template>
