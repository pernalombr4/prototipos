<script setup lang="ts">
/**
 * PROPOSTA: o bloco "Exige as tarefas do item concluídas", em Regras e
 * Condições de um campo de opções, logo abaixo de Validações Básicas.
 *
 * Estilo do bloco "Quando é obrigatório" do protótipo vizinho
 * `campo-obrigatorio-por-opcao` (rodada 6): título h3 com ícone, descrição
 * curta e os tipos de campo do ENSPACE (lista de checkbox, uma opção por
 * linha, só o rótulo). Sem borda, sem selo.
 *
 * 3 perguntas, de cima para baixo:
 *  1. quais opções deste campo exigem as tarefas concluídas (vazio = sem regra);
 *  2. quais tarefas contam (as 2 visões da aba Tarefas do item);
 *  3. quais status de tarefa liberam o item (a redatora pediu "ou em outro
 *     status que se configure"; o Jira deixa o admin escolher). O status
 *     inicial de cada família (Pendente, Aguardando) não entra na lista.
 * A regra grava o VALOR interno da opção; o rótulo se lê na hora.
 */
import type { Textos } from './textos'
import type { CampoMock, Familia, RegraDeTarefas, StatusProgramada, StatusRapida } from './mocks'
import { STATUS_PROGRAMADA, STATUS_RAPIDA } from './mocks'

const props = defineProps<{ t: Textos, campo: CampoMock }>()
const regra = defineModel<RegraDeTarefas>({ required: true })

const opcoes = computed(() => (props.campo.options ?? []).map(o => ({ label: o.label, value: o.value })))

const marcadas = computed({
  get: () => regra.value.valores.filter(v => opcoes.value.some(o => o.value === v)),
  set: (vals: string[]) => {
    const ordem = opcoes.value.map(o => o.value)
    regra.value = { ...regra.value, valores: ordem.filter(v => vals.includes(v)) }
  },
})

const familias = computed({
  get: () => regra.value.familias,
  set: (f: Familia[]) => { regra.value = { ...regra.value, familias: (['rapida', 'programada'] as Familia[]).filter(x => f.includes(x)) } },
})

const itensFamilia = computed(() => (['rapida', 'programada'] as Familia[]).map(f => ({ label: props.t.familia[f], value: f })))

const itensRapida = computed(() => STATUS_RAPIDA.filter(s => s !== 'pending').map(s => ({ label: props.t.statusRapida[s]!, value: s })))
const itensProgramada = computed(() => STATUS_PROGRAMADA.filter(s => s !== 'waiting').map(s => ({ label: props.t.statusProgramada[s]!, value: s })))

const liberaRapida = computed({
  get: () => regra.value.liberam.rapida,
  set: (v: StatusRapida[]) => { regra.value = { ...regra.value, liberam: { ...regra.value.liberam, rapida: STATUS_RAPIDA.filter(s => v.includes(s)) } } },
})
const liberaProgramada = computed({
  get: () => regra.value.liberam.programada,
  set: (v: StatusProgramada[]) => { regra.value = { ...regra.value, liberam: { ...regra.value.liberam, programada: STATUS_PROGRAMADA.filter(s => v.includes(s)) } } },
})

const avisos = computed(() => {
  const r = regra.value
  if (!r.valores.length) return []
  const lista: string[] = []
  if (!r.familias.length) lista.push(props.t.regra.semFamilia)
  if (r.familias.includes('rapida') && !r.liberam.rapida.length) lista.push(props.t.regra.semStatus(props.t.familia.rapida))
  if (r.familias.includes('programada') && !r.liberam.programada.length) lista.push(props.t.regra.semStatus(props.t.familia.programada))
  return lista
})
</script>

<template>
  <section class="flex flex-col gap-4" :aria-label="t.regra.titulo">
    <div>
      <h3 class="flex items-center gap-2 text-sm font-semibold text-highlighted">
        <UIcon name="i-lucide-list-checks" class="size-4 text-primary" aria-hidden="true" />
        {{ t.regra.titulo }}
      </h3>
      <p class="text-xs text-toned">{{ t.regra.descricao }}</p>
    </div>

    <UFormField :label="t.regra.opcoes" :help="t.regra.opcoesAjuda" size="sm">
      <UCheckboxGroup v-model="marcadas" :items="opcoes" size="sm" />
    </UFormField>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-100 ease-in"
      leave-to-class="opacity-0"
    >
      <div v-if="marcadas.length" class="flex flex-col gap-4">
        <UFormField :label="t.regra.familias" :help="t.regra.familiasAjuda" size="sm" required>
          <UCheckboxGroup v-model="familias" :items="itensFamilia" size="sm" />
        </UFormField>

        <UFormField :label="t.regra.liberam" :help="t.regra.liberamAjuda" size="sm" required>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <fieldset v-if="familias.includes('rapida')" class="flex flex-col gap-2">
              <legend class="mb-1.5 text-xs font-medium text-toned">{{ t.familia.rapida }}</legend>
              <UCheckboxGroup v-model="liberaRapida" :items="itensRapida" size="sm" />
            </fieldset>
            <fieldset v-if="familias.includes('programada')" class="flex flex-col gap-2">
              <legend class="mb-1.5 text-xs font-medium text-toned">{{ t.familia.programada }}</legend>
              <UCheckboxGroup v-model="liberaProgramada" :items="itensProgramada" size="sm" />
            </fieldset>
          </div>
        </UFormField>

        <UAlert
          v-for="a in avisos"
          :key="a"
          color="warning"
          variant="subtle"
          icon="i-lucide-triangle-alert"
          :title="a"
        />
      </div>
    </Transition>
  </section>
</template>
