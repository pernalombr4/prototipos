<script setup lang="ts">
/**
 * O corpo do nó Aprovação, copiado do develop em 2026-12-23 (`<BASE_URL>/workspaces/teste-ux/settings/data/workflows/524`):
 * seções, ordem, nomes, larguras e grupos. NADA AQUI É PROPOSTA, com 4 exceções:
 *  1. o campo Arquivos padrão, logo abaixo do Conteúdo da Tarefa;
 *  2. o campo Arquivos, em seguida;
 *  3. a chave "Permitir editar os arquivos antes de aprovar", que só aparece com arquivo;
 *  4. "Quando o prazo final acabar", no fim do grupo Prazo final da tarefa, com a saída Prazo esgotado.
 */
import type { CampoComErro } from './documento'
import { temPrazoFinal } from './documento'
import { pessoas } from './mocks'
import type { Aprovacao, ArquivoEnviado, Unidade } from './nos'
import { useVariaveis } from './variaveis'
import type { Textos } from './textos'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import SelecaoDoNo from './_SelecaoDoNo.vue'
import SecoesDoNo from './_SecoesDoNo.vue'
import GrupoDoNo from './_GrupoDoNo.vue'
import CampoDoNo from './_CampoDoNo.vue'
import EditorDoTexto from './_EditorDoTexto.vue'
import EnvioDeArquivo from './_EnvioDeArquivo.vue'
import VariaveisDeArquivo from './_VariaveisDeArquivo.vue'
import CampoDeVariavel from './_CampoDeVariavel.vue'

const props = defineProps<{ t: Textos, erros: CampoComErro[], semEdicao?: boolean }>()
const c = defineModel<Aprovacao>({ required: true })

const a = computed(() => props.t.r13.aprovacao)
const h = computed(() => a.value.hoje)
const { grupos } = useVariaveis()

const secoes = computed(() => [
  { value: 'definicao' as const, label: h.value.definicao, icon: 'i-lucide-file-text' },
  { value: 'classificacao' as const, label: h.value.classificacao, icon: 'i-lucide-award' },
  { value: 'permissoes' as const, label: h.value.permissoes, icon: 'i-lucide-users' },
])

const tipos = computed(() => (['static', 'dynamic'] as const).map(v => ({ value: v, label: h.value.tipos[v] })))
const unidades = computed(() => (['minutes', 'hours', 'days', 'weeks', 'months', 'years'] as const).map(v => ({ value: v, label: h.value.unidades[v] })))
const membros = pessoas.map(p => ({ value: p.id, label: p.nome, icon: 'i-lucide-circle-user-round' }))
const coresDaPrioridade = { low: 'info', normal: 'primary', high: 'warning', urgent: 'error' } as const
const prioridades = computed(() => (['low', 'normal', 'high', 'urgent'] as const).map(v => ({ value: v, label: props.t.tarefa.prioridades[v] })))
const emLinhas = ref(false)
const leiautes = computed(() => [
  { value: 'enspace', label: 'Enspace' },
  { value: 'empty', label: h.value.leiaute.vazio },
])
const itensDoFluxo = computed(() => grupos.value.flatMap(g => g.variaveis.filter(v => v.tipo === 'Item').map(v => ({ value: v.chave, label: `${v.nome} (${g.nome})`, icon: g.icone }))))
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
const numeroOuVariavel = (v: string) => v.trim() === '' ? null : Number.isNaN(Number(v)) ? v : Number(v)

const enviados = computed<ArquivoEnviado[]>({
  get: () => c.value.default_files,
  set: (v) => { c.value.default_files = v },
})
const temArquivo = computed(() => c.value.files.length + c.value.default_files.length > 0)
</script>

<template>
  <SecoesDoNo :secoes="secoes" :padrao="['definicao', 'permissoes']" :com-erro="erros.length ? ['definicao'] : []">
    <template #definicao>
      <CampoDoNo :campo="h.nome" obrigatorio :erro="erros.includes('tarefa') ? t.r13.erros.tarefa : undefined">
        <CampoDeVariavel v-model="c.task_name" :t="t" aceita="texto" :rotulo="h.nome.label" :placeholder="h.nome.placeholder" :invalido="erros.includes('tarefa')" />
      </CampoDoNo>
      <CampoDoNo :campo="h.conteudo" obrigatorio :erro="erros.includes('conteudo') ? t.r13.erros.conteudo : undefined">
        <EditorDoTexto v-model="c.task_content" :t="t" simples :placeholder="t.tarefa.escreva" :invalido="erros.includes('conteudo')" />
        <p class="mt-1 text-right text-xs text-muted">{{ contagem }}</p>
      </CampoDoNo>

      <!-- PROPOSTAS 1, 2 e 3 -->
      <CampoDoNo :campo="a.arquivosPadrao">
        <EnvioDeArquivo v-model="enviados" :t="t" :max="10" />
      </CampoDoNo>
      <CampoDoNo :campo="a.arquivos" data-arquivos>
        <VariaveisDeArquivo v-model="c.files" :t="t" :rotulo="a.arquivos.label" />
      </CampoDoNo>
      <CampoDoNo v-if="temArquivo && !semEdicao" :campo="a.editar">
        <USwitch v-model="c.allow_edit" :aria-label="a.editar.label" />
      </CampoDoNo>

      <GrupoDoNo v-for="p in prazos" :key="p.chave" :campo="{ label: p.textos.titulo, ajuda: p.textos.ajuda }" :data-prazo="p.chave">
        <CampoDoNo meia :campo="p.textos.tipo">
          <USelect :model-value="c[p.chave].due_type || undefined" :items="tipos" :placeholder="h.selecione" class="w-full" @update:model-value="(v: any) => c[p.chave].due_type = v" />
        </CampoDoNo>
        <CampoDoNo v-if="c[p.chave].due_type === 'dynamic'" meia :campo="p.textos.origem">
          <CampoDeVariavel v-model="c[p.chave].origin" :t="t" aceita="data" substituir placeholder="" :rotulo="p.textos.origem.label" />
        </CampoDoNo>
        <CampoDoNo meia :campo="p.textos.calculo">
          <USelect :model-value="c[p.chave].calculation || undefined" :items="unidades" :placeholder="h.selecione" class="w-full" @update:model-value="(v: any) => c[p.chave].calculation = v as Unidade" />
        </CampoDoNo>
        <CampoDoNo meia :campo="p.textos.valor">
          <CampoDeVariavel :model-value="String(c[p.chave].value ?? '')" :t="t" aceita="numero" substituir placeholder="" :rotulo="p.textos.valor.label" @update:model-value="v => c[p.chave].value = numeroOuVariavel(v)" />
        </CampoDoNo>
        <CampoDoNo meia :campo="p.textos.uteis">
          <USwitch v-model="c[p.chave].business" :aria-label="p.textos.uteis.label" />
        </CampoDoNo>
        <!-- PROPOSTA 4 -->
        <CampoDoNo v-if="p.chave === 'final_due'" :campo="{ ...a.vencer, instrucao: comPrazo ? undefined : a.vencer.semPrazo }" data-vencer>
          <SelecaoComAjuda v-model="c.on_final_due" :items="vencer" :disabled="!comPrazo" :rotulo-da-ajuda="t.proposta.ajudaDaOpcao" />
        </CampoDoNo>
      </GrupoDoNo>

      <CampoDoNo :campo="h.notificacoes">
        <USwitch v-model="c.enable_notifications" :aria-label="h.notificacoes.label" />
      </CampoDoNo>
    </template>

    <template #classificacao>
      <CampoDoNo :campo="h.pontos">
        <UInputNumber :model-value="c.task_points ?? undefined" :min="0" :increment="false" :decrement="false" class="w-full" :ui="{ base: 'text-left ps-2.5' }" @update:model-value="(v: any) => c.task_points = v ?? null" />
      </CampoDoNo>
      <CampoDoNo :campo="h.prioridade">
        <div class="relative pr-8">
          <URadioGroup
            v-model="c.task_priority"
            :items="prioridades"
            :aria-label="h.prioridade.label"
            :ui="{ fieldset: emLinhas ? 'grid gap-2' : 'grid grid-cols-1 gap-2 sm:grid-cols-3', label: 'cursor-pointer' }"
          >
            <template #label="{ item }">
              <UTooltip :text="h.prioridade.descricoes[item.value as 'low']" :delay-duration="900">
                <UBadge :label="item.label" :color="coresDaPrioridade[item.value as 'low']" icon="i-lucide-gauge" variant="soft" size="sm" />
              </UTooltip>
            </template>
          </URadioGroup>
          <UTooltip :text="emLinhas ? h.prioridade.emColunas : h.prioridade.emLinhas">
            <UButton :icon="emLinhas ? 'i-lucide-columns-3' : 'i-lucide-rows-3'" size="xs" color="neutral" variant="ghost" class="absolute right-0 top-0" :aria-label="emLinhas ? h.prioridade.emColunas : h.prioridade.emLinhas" @click="emLinhas = !emLinhas" />
          </UTooltip>
        </div>
      </CampoDoNo>
    </template>

    <template #permissoes>
      <CampoDoNo :campo="h.acesso">
        <div class="flex justify-center rounded-lg border border-default bg-elevated/25 px-4 py-6">
          <UButton :label="h.adicionar" color="primary" variant="subtle" size="sm" />
        </div>
      </CampoDoNo>
      <CampoDoNo :campo="h.item">
        <SelecaoDoNo v-model="c.task_item" :t="t" :items="itensDoFluxo" aceita="item" :rotulo="h.item.label" />
      </CampoDoNo>
      <CampoDoNo :campo="h.criador">
        <SelecaoDoNo v-model="c.creator" :t="t" :items="membros" aceita="membro" :rotulo="h.criador.label" />
      </CampoDoNo>
      <CampoDoNo :campo="h.colaboradores">
        <SelecaoDoNo v-model="c.collaborators" :t="t" :items="membros" aceita="membro" multiple :rotulo="h.colaboradores.label" />
      </CampoDoNo>
      <CampoDoNo :campo="h.atribuir">
        <SelecaoDoNo v-model="c.assign_to" :t="t" :items="membros" aceita="membro" :rotulo="h.atribuir.label" />
      </CampoDoNo>
      <CampoDoNo :campo="h.alternativo">
        <SelecaoDoNo v-model="c.alternative_responsible" :t="t" :items="membros" aceita="membro" sem-variavel :rotulo="h.alternativo.label" />
      </CampoDoNo>
      <CampoDoNo :campo="h.externa">
        <USwitch v-model="c.external_task" :aria-label="h.externa.label" />
      </CampoDoNo>
      <template v-if="c.external_task">
        <CampoDoNo :campo="h.leiaute" obrigatorio>
          <URadioGroup v-model="c.base_layout" :items="leiautes" orientation="horizontal" :aria-label="h.leiaute.label" :ui="{ fieldset: 'gap-x-10' }" />
        </CampoDoNo>
        <CampoDoNo :campo="h.assunto">
          <CampoDeVariavel v-model="c.subject" :t="t" aceita="texto" placeholder="" :rotulo="h.assunto.label" />
        </CampoDoNo>
        <CampoDoNo :campo="h.email">
          <EditorDoTexto v-model="c.email_content" :t="t" simples :placeholder="t.tarefa.escreva" />
        </CampoDoNo>
      </template>
    </template>
  </SecoesDoNo>
</template>
