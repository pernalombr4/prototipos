<script setup lang="ts">
/**
 * PROPOSTA: o modal "Totalizador do quadro", aberto pelo botão "Totalizador" da barra.
 *
 * Substitui o modal do kanban antigo (Habilitar, Campo, Operação, Formatar como moeda, Moeda, Casas decimais,
 * Mostrar rótulo, Rótulo personalizado), que se abria coluna por coluna. Aqui: até 3 linhas de Campo e
 * Operação, que valem para todas as colunas; o formato vem do campo; o rótulo é "<Operação> - <Campo>".
 */
import type { CalculoDoQuadro, Campo, Operacao } from './mocks'
import type { Textos } from './textos'
import { calcular, formatar, operacoesDo } from './totais'

type Linha = Record<string, unknown> & { id: number }

const props = defineProps<{
  t: Textos
  idioma: string
  campos: Campo[]
  calculos: CalculoDoQuadro[]
  rotuloDe: (campo: Campo) => string
  previa: Linha[]
  colunaDaPrevia: string
  /** Restringe as operações (o épico de Pontos sai sem as contagens, porque Pontos sempre tem valor). */
  operacoes?: Operacao[]
}>()
const aberto = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ salvar: [calculos: CalculoDoQuadro[]] }>()

const LIMITE = 3
const rascunho = ref<CalculoDoQuadro[]>([])
watch(aberto, (v) => { if (v) rascunho.value = props.calculos.map(c => ({ ...c })) })

const campoDe = (path: string) => props.campos.find(c => c.path === path)!
const permitidas = (campo: Campo) => operacoesDo(campo).filter(o => !props.operacoes || props.operacoes.includes(o))
const opcoesDeCampo = computed(() => props.campos.map(c => ({ label: props.rotuloDe(c), value: c.path, icon: c.tipo === 'numero' ? 'i-lucide-hash' : 'i-lucide-type' })))
const opcoesDeOperacao = (path: string) => permitidas(campoDe(path)).map(o => ({ label: props.t.totais.operacoes[o], value: o }))

function trocarCampo(i: number, path: string) {
  const ops = permitidas(campoDe(path))
  const atual = rascunho.value[i]!
  rascunho.value[i] = { campo: path, operacao: ops.includes(atual.operacao) ? atual.operacao : ops[0]! }
}
function adicionar() {
  const numerico = props.campos.find(c => c.tipo === 'numero' && !rascunho.value.some(r => r.campo === c.path)) ?? props.campos.find(c => c.tipo === 'numero')!
  rascunho.value.push({ campo: numerico.path, operacao: permitidas(numerico)[0]! })
}

const previas = computed(() => rascunho.value.map((k) => {
  const campo = campoDe(k.campo)
  return {
    rotulo: props.t.totais.rotulo(props.t.totais.operacoes[k.operacao], props.rotuloDe(campo)),
    texto: formatar(calcular(props.previa, campo, k.operacao), campo, k.operacao, props.idioma),
  }
}))

const salvando = ref(false)
function salvar() {
  salvando.value = true
  setTimeout(() => {
    emit('salvar', rascunho.value.map(c => ({ ...c })))
    salvando.value = false
    aberto.value = false
  }, 450)
}
</script>

<template>
  <UModal v-model:open="aberto" :title="t.totais.doQuadro" :description="t.totais.descricaoQuadro" :ui="{ content: 'max-w-lg' }">
    <template #body>
      <div class="space-y-3">
        <p v-if="!rascunho.length" class="rounded-lg border border-dashed border-accented px-4 py-6 text-center text-sm text-muted">{{ t.totais.semCalculo }}</p>
        <TransitionGroup
          tag="div"
          class="space-y-2"
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 -translate-y-1"
          leave-active-class="transition duration-150 ease-in"
          leave-to-class="opacity-0"
        >
          <div v-for="(c, i) in rascunho" :key="`${i}`" class="flex items-end gap-2">
            <UFormField :label="i === 0 ? t.totais.campo : undefined" class="min-w-0 flex-1">
              <USelect :model-value="c.campo" :items="opcoesDeCampo" class="w-full" :aria-label="t.totais.campo" @update:model-value="(v: string) => trocarCampo(i, v)" />
            </UFormField>
            <UFormField :label="i === 0 ? t.totais.operacao : undefined" class="w-40">
              <USelect v-model="c.operacao" :items="opcoesDeOperacao(c.campo)" class="w-full" :aria-label="t.totais.operacao" />
            </UFormField>
            <UTooltip :text="t.totais.remover">
              <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" :aria-label="t.totais.remover" @click="rascunho.splice(i, 1)" />
            </UTooltip>
          </div>
        </TransitionGroup>

        <div class="flex items-center gap-3">
          <UButton :label="t.totais.adicionar" icon="i-lucide-plus" color="neutral" variant="outline" size="sm" :disabled="rascunho.length >= LIMITE" @click="adicionar" />
          <span v-if="rascunho.length >= LIMITE" class="text-xs text-muted">{{ t.totais.limite }}</span>
        </div>

        <div v-if="rascunho.length" class="rounded-lg border border-default bg-elevated/50 px-3 py-2.5">
          <p class="mb-1.5 text-xs font-medium text-muted">{{ t.totais.previa }}: {{ colunaDaPrevia }}</p>
          <div v-for="(p, i) in previas" :key="i" class="flex items-baseline gap-2">
            <span class="min-w-0 flex-1 truncate text-xs text-toned">{{ p.rotulo }}</span>
            <span class="text-sm font-semibold tabular-nums text-highlighted">{{ p.texto }}</span>
          </div>
        </div>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.totais.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton :label="t.totais.salvar" :loading="salvando" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
