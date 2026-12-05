<script setup lang="ts">
/**
 * PROPOSTA (épico 2). As regras de pontuação do workspace, abertas pelo ícone
 * da barra das Tarefas Rápidas. Valem para toda tarefa rápida criada depois de
 * salvas, com ou sem fluxo, salvo o nó do Spaceflow que tiver regra própria
 * ou número.
 *
 * Rascunho local: nada muda até "Salvar regras" e a confirmação. "Testar com
 * um chamado" roda o cálculo sobre o rascunho, sem criar tarefa.
 */
import type { ConfiguracaoDePontuacao, Prioridade } from './mocks'
import type { Textos } from './textos'
import { camposDaTarefa, camposDoItem, chamados, valoresDaTarefa } from './mocks'
import { calcular } from './pontuacao'
import { ajuste, comSinal, rotuloDaParcela } from './rotulos'
import EditorDeRegras from './_EditorDeRegras.vue'

const props = defineProps<{
  t: Textos
  salvas: ConfiguracaoDePontuacao
  podeAdministrar: boolean
}>()
const aberto = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ salvar: [config: ConfiguracaoDePontuacao] }>()

const copiar = (c: ConfiguracaoDePontuacao) => JSON.parse(JSON.stringify(c)) as ConfiguracaoDePontuacao
const rascunho = ref<ConfiguracaoDePontuacao>(copiar(props.salvas))
watch(aberto, (v) => { if (v) rascunho.value = copiar(props.salvas) })

const alterado = computed(() => JSON.stringify(rascunho.value) !== JSON.stringify(props.salvas))
const editor = ref<{ tetoInvalido: boolean } | null>(null)
const campos = [...camposDaTarefa, ...camposDoItem]

/* Teste com um chamado */
const chamadoDoTeste = ref<number | 'sem'>(chamados[0]!.id)
const prioridadeDoTeste = ref<Prioridade>('normal')
const opcoesDeChamado = computed(() => [
  { label: props.t.regras.semItem, value: 'sem' as const },
  ...chamados.map(c => ({ label: `${c.referencia} · ${c.titulo}`, value: c.id })),
])
const opcoesDePrioridade = computed(() => (['low', 'normal', 'high', 'urgent'] as const).map(p => ({ label: props.t.prioridades[p], value: p })))
const teste = computed(() => calcular(rascunho.value, valoresDaTarefa({
  priority: prioridadeDoTeste.value,
  assigned_to: null,
  due_date: null,
  item: chamadoDoTeste.value === 'sem' ? null : chamadoDoTeste.value,
})))

const confirmando = ref(false)
const salvando = ref(false)
function salvar() {
  salvando.value = true
  setTimeout(() => {
    salvando.value = false
    confirmando.value = false
    emit('salvar', copiar(rascunho.value))
    aberto.value = false
  }, 600)
}
</script>

<template>
  <USlideover
    v-model:open="aberto"
    :title="t.regras.titulo"
    :description="t.regras.descricao"
    :ui="{ content: 'max-w-4xl', body: 'space-y-5' }"
  >
    <template #body>
      <UAlert
        v-if="!podeAdministrar"
        icon="i-lucide-lock"
        color="neutral"
        variant="subtle"
        :title="t.regras.somenteLeitura"
      />
      <UAlert
        icon="i-lucide-link"
        color="info"
        variant="subtle"
        :description="t.regras.itemSoComItem"
      />

      <EditorDeRegras ref="editor" v-model="rascunho" :t="t" :campos="campos" :somente-leitura="!podeAdministrar" />

      <section class="rounded-xl border border-default bg-elevated/40 p-4" :aria-label="t.regras.testar">
        <h3 class="flex items-center gap-2 text-sm font-semibold text-highlighted">
          <UIcon name="i-lucide-flask-conical" class="size-4 text-primary" />
          {{ t.regras.testar }}
        </h3>
        <p class="mb-3 text-xs text-muted">{{ t.regras.testarAjuda }}</p>
        <div class="flex flex-wrap gap-3">
          <UFormField :label="t.regras.itemDoTeste" class="min-w-64 flex-1">
            <USelect v-model="chamadoDoTeste" :items="opcoesDeChamado" size="sm" class="w-full" />
          </UFormField>
          <UFormField :label="t.camposDaTarefa.prioridade" class="w-40">
            <USelect v-model="prioridadeDoTeste" :items="opcoesDePrioridade" size="sm" class="w-full" />
          </UFormField>
        </div>
        <div class="mt-4 flex flex-wrap items-start gap-4" aria-live="polite">
          <div class="flex flex-col items-center rounded-lg bg-default px-5 py-3 ring ring-default">
            <span class="text-3xl font-semibold tabular-nums text-highlighted transition-all">{{ teste.total }}</span>
            <span class="text-xs text-muted">{{ t.pontosSo(teste.total) }}</span>
          </div>
          <ul class="min-w-56 flex-1 space-y-1 text-sm">
            <li class="flex justify-between gap-3 text-toned"><span>{{ t.explica.baseLonga }}</span><span class="tabular-nums">{{ teste.memoria.base }}</span></li>
            <li v-for="(p, i) in teste.memoria.parcelas" :key="i" class="flex justify-between gap-3">
              <span class="text-highlighted">{{ rotuloDaParcela(p, t) }}</span>
              <span class="tabular-nums font-medium" :class="p.peso < 0 ? 'text-error' : 'text-success'">{{ comSinal(p.peso) }}</span>
            </li>
            <li v-if="!teste.memoria.parcelas.length" class="text-xs text-muted">{{ t.regras.nenhumaAtendida }}</li>
            <li v-if="teste.memoria.ajuste" class="flex items-start gap-1 pt-1 text-xs text-toned"><UIcon name="i-lucide-triangle-alert" class="mt-0.5 size-3.5 shrink-0 text-warning" />{{ ajuste({ origem: 'regras-do-workspace', ...teste.memoria }, t).trim() }}</li>
            <li v-if="teste.ignoradas" class="text-xs text-muted">{{ t.regras.ignoradas(teste.ignoradas) }}</li>
          </ul>
        </div>
      </section>
    </template>

    <template #footer>
      <p v-if="podeAdministrar" class="mr-auto text-xs text-muted">{{ t.regras.soParaNovas }}</p>
      <UButton :label="podeAdministrar ? t.cancelar : t.fechar" color="neutral" variant="ghost" :class="podeAdministrar ? '' : 'ml-auto'" @click="aberto = false" />
      <UButton
        v-if="podeAdministrar"
        :label="t.regras.salvar"
        icon="i-lucide-save"
        :disabled="!alterado || !!editor?.tetoInvalido"
        @click="confirmando = true"
      />
    </template>
  </USlideover>

  <UModal v-model:open="confirmando" :title="t.regras.confirmarTitulo" :description="t.regras.confirmarTexto">
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.cancelar" color="neutral" variant="ghost" @click="confirmando = false" />
        <UButton :label="t.regras.confirmar" :loading="salvando" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
