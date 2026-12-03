<script setup lang="ts">
/**
 * PROPOSTA: o bloco "Quando é obrigatório", logo abaixo de Validações Básicas.
 *
 * Rodada 5: os campos copiam os tipos do ENSPACE: radio simples (o
 * radioButton, com menos de 3 opções em linhas), lista suspensa para o campo
 * de opções e a lista de checkbox (o checkbox), uma opção por linha, só com o
 * rótulo. Avisos e desenhos ficam.
 *
 * Rodada 3: "Obrigatório" continua nas Validações Básicas, como no develop.
 * Este bloco só existe com ele marcado (quem decide é `_TelaCampos.vue`) e
 * tem 2 escolhas: Sempre (o Obrigatório de hoje) e Só em algumas opções. Na
 * 2ª, o admin escolhe 1 campo de opções (Status primeiro) e marca as opções.
 * A regra grava o valor interno da opção; o rótulo se lê na hora.
 *
 * Embaixo: onde a regra vale (tela, kanban, API, Spaceflow e Beni, sem
 * escolha: rodada 2), a frase de conferência e os avisos (opção removida,
 * conflito com a visibilidade, nenhuma opção marcada).
 */
import type { Textos } from './textos'
import type { CampoMock, Obrigatoriedade } from './mocks'
import { categoria } from './mocks'
import { useObrigatorioPorOpcao } from './estado'

const props = defineProps<{ t: Textos, campo: CampoMock, condicionais: CampoMock['conditionals'] }>()
const emit = defineEmits<{ verCondicionais: [] }>()
const regra = defineModel<Obrigatoriedade>({ required: true })

const { camposDeOpcoes, campo: acharCampo, rotuloDaOpcao, removidas, conflitos } = useObrigatorioPorOpcao()
const toast = useToast()

const escolhas = computed(() => {
  const e = props.t.obrig.escolhas
  return [
    { value: 'sempre', label: e.sempre.label },
    { value: 'opcoes', label: e.opcoes.label },
  ]
})

/* No ENSPACE a descrição da opção do radio não aparece na linha; aqui vira a ajuda do campo, pela escolha atual. */
const ajudaDoModo = computed(() => {
  const e = props.t.obrig.escolhas
  return regra.value.modo === 'opcoes' ? e.opcoes.description : e.sempre.description
})

const modo = computed({
  get: () => regra.value.modo,
  set: (m) => {
    if (m === 'opcoes') {
      regra.value = {
        modo: 'opcoes',
        campo: regra.value.campo ?? camposDeOpcoes.value[0]?.refId,
        valores: regra.value.valores ?? [],
      }
    }
    else regra.value = { ...regra.value, modo: m }
  },
})

/* O próprio campo não entra na lista; lista carregada aparece desabilitada. */
const itensDoCampo = computed(() => camposDeOpcoes.value
  .filter(c => c.refId !== props.campo.refId)
  .map(c => ({
    label: c.origem === 'carregada' ? `${c.name} (${props.t.obrig.carregada})` : c.name,
    value: c.refId,
    disabled: c.origem === 'carregada',
  })))

const campoDeOpcoes = computed({
  get: () => regra.value.campo,
  set: (ref) => {
    const tinha = (regra.value.valores ?? []).length > 0
    regra.value = { ...regra.value, campo: ref, valores: [] }
    if (tinha) toast.add({ title: props.t.obrig.trocouCampo, icon: 'i-lucide-info', color: 'neutral' })
  },
})

const opcoesDoCampo = computed(() => acharCampo(regra.value.campo)?.options ?? [])

/* Como o campo checkbox do ENSPACE: só o rótulo da opção, sem cor. */
const opcoesVisiveis = computed(() => opcoesDoCampo.value.map(o => ({ label: o.label, value: o.value })))

/* Marcadas que ainda existem; as removidas ficam guardadas e aparecem à parte. */
const marcadas = computed({
  get: () => (regra.value.valores ?? []).filter(v => opcoesDoCampo.value.some(o => o.value === v)),
  set: (vals: string[]) => {
    const fora = removidas(regra.value)
    const ordem = opcoesDoCampo.value.map(o => o.value)
    regra.value = { ...regra.value, valores: [...ordem.filter(v => vals.includes(v)), ...fora] }
  },
})

const listaDeRemovidas = computed(() => removidas(regra.value))

function tirar(v: string) {
  regra.value = { ...regra.value, valores: (regra.value.valores ?? []).filter(x => x !== v) }
}

const rotulosMarcados = computed(() => marcadas.value.map(v => rotuloDaOpcao(regra.value.campo!, v) ?? v))

const frase = computed(() => props.t.obrig.conferencia(categoria.name, rotulosMarcados.value, props.campo.name))

const emConflito = computed(() => {
  const simulado = { ...props.campo, conditionals: props.condicionais }
  return conflitos(simulado, regra.value).map(v => rotuloDaOpcao(regra.value.campo!, v) ?? v)
})

</script>

<template>
  <section class="ml-1 flex flex-col gap-4 border-l-2 border-primary/50 py-1 pl-4" :aria-label="t.obrig.titulo">
    <div>
      <h3 class="flex items-center gap-2 text-sm font-semibold text-highlighted">
        <UIcon name="i-lucide-corner-down-right" class="size-4 text-primary" aria-hidden="true" />
        {{ t.obrig.titulo }}
        <UBadge :label="t.obrig.novo" color="primary" variant="subtle" size="sm" />
      </h3>
      <p class="text-xs text-toned">{{ t.obrig.descricao }}</p>
    </div>

    <UFormField :help="ajudaDoModo" size="sm">
      <URadioGroup v-model="modo" :items="escolhas" size="sm" />
    </UFormField>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-100 ease-in"
      leave-to-class="opacity-0"
      mode="out-in"
    >
      <div v-if="modo === 'opcoes'" key="opcoes" class="flex flex-col gap-4">
        <UFormField :label="t.obrig.campoDeOpcoes" :help="t.obrig.campoDeOpcoesAjuda" size="sm" required>
          <USelect v-model="campoDeOpcoes" :items="itensDoCampo" class="w-full sm:w-80" />
        </UFormField>

        <UFormField :label="t.obrig.opcoesQueExigem" :help="t.obrig.opcoesAjuda" size="sm" required>
          <UCheckboxGroup v-model="marcadas" :items="opcoesVisiveis" size="sm" />
        </UFormField>

        <!-- Opção que saiu do campo de opções: a regra guarda o valor e avisa -->
        <UAlert
          v-for="v in listaDeRemovidas"
          :key="v"
          color="warning"
          variant="subtle"
          icon="i-lucide-circle-slash"
          :title="`${t.obrig.removida}: ${v}`"
          :description="t.obrig.removidaAjuda"
          :actions="[{ label: t.obrig.tirar, color: 'warning', variant: 'outline', size: 'xs', onClick: () => tirar(v) }]"
        />

        <UAlert
          v-if="!marcadas.length && !listaDeRemovidas.length"
          color="neutral"
          variant="subtle"
          icon="i-lucide-info"
          :title="t.obrig.semOpcao"
        />

        <UAlert
          color="neutral"
          variant="subtle"
          icon="i-lucide-shield-check"
          :title="t.obrig.valeTitulo"
          :description="t.obrig.valeEmTudo"
        />

        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 translate-y-1"
          leave-active-class="transition duration-100 ease-in"
          leave-to-class="opacity-0"
        >
          <UAlert
            v-if="marcadas.length"
            color="success"
            variant="soft"
            icon="i-lucide-circle-check"
            :title="t.obrig.conferenciaTitulo"
            :description="frase"
          />
        </Transition>

        <UAlert
          v-if="emConflito.length"
          color="warning"
          variant="soft"
          icon="i-lucide-eye-off"
          :title="t.obrig.conflitoTitulo"
          :description="t.obrig.conflito(emConflito)"
          :actions="[{ label: t.obrig.verCondicionais, color: 'warning', variant: 'outline', size: 'xs', onClick: () => emit('verCondicionais') }]"
        />
      </div>
    </Transition>
  </section>
</template>
