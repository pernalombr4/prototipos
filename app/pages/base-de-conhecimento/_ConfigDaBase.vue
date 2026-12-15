<script setup lang="ts">
/**
 * PROPOSTA. A configuração da base: Geral (nome, dono, validade e aviso) e Campos. Quem acessa a base se define na
 * tela de permissões do cargo; quais bases um agente lê, na tela do agente. Trabalha numa cópia; Salvar grava.
 */
import type { Base, CampoDaBase } from './mocks'
import { membros, novoId } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, base: Base | null }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ excluir: [base: Base] }>()
const toast = useToast()

const r = ref<Base | null>(null)
watch(aberto, (v) => { if (v && props.base) { r.value = structuredClone(toRaw(props.base)); aba.value = 'geral' } })
const aba = ref<'geral' | 'campos'>('geral')

function salvar() {
  if (!props.base || !r.value) return
  Object.assign(props.base, structuredClone(toRaw(r.value)))
  aberto.value = false
  toast.add({ title: props.t.config.salvo, color: 'success', icon: 'i-lucide-check' })
}

/* ---------- Campos ---------- */

function novoCampo() {
  r.value?.campos.push({ id: `c${novoId()}`, nome: '', tipo: 'texto' })
}
function mudarTipo(c: CampoDaBase, tipo: CampoDaBase['tipo']) {
  c.tipo = tipo
  if (tipo === 'lista' && !c.opcoes) c.opcoes = []
}

const abas = computed(() => [
  { label: props.t.config.abas.geral, value: 'geral', icon: 'i-lucide-sliders-horizontal' },
  { label: props.t.config.abas.campos, value: 'campos', icon: 'i-lucide-list-tree' },
])
const validades = computed(() => [0, 6, 12, 24].map(v => ({ value: v, label: props.t.validade.opcoes[v]! })))
const avisos = computed(() => [0, 7, 15, 30, 60].map(v => ({ value: v, label: props.t.config.avisoDias(v) })))
</script>

<template>
  <USlideover v-model:open="aberto" :title="r ? t.config.titulo(r.nome) : ''" :close="{ 'aria-label': t.entrada.fechar }" :ui="{ content: 'max-w-3xl', body: 'p-0 sm:p-0' }">
    <template #body>
      <div v-if="r" class="flex min-h-full flex-col">
        <UTabs v-model="aba" :items="abas" :content="false" variant="link" size="sm" class="sticky top-0 z-10 bg-default px-5 pt-2" />

        <div class="flex flex-col gap-5 p-5">
          <!-- Geral -->
          <template v-if="aba === 'geral'">
            <UFormField :label="t.config.nome" required><UInput v-model="r.nome" class="w-full" /></UFormField>
            <UFormField :label="t.config.descricao"><UTextarea v-model="r.descricao" :rows="2" autoresize class="w-full" /></UFormField>
            <UFormField :label="t.config.dono" :help="t.config.donoAjuda"><USelect v-model="r.dono" :items="membros" class="w-full" /></UFormField>
            <div class="grid gap-4 sm:grid-cols-2">
              <UFormField :label="t.config.validadePadrao" :help="t.novaBase.validadeAjuda"><USelect v-model="r.validadePadrao" :items="validades" class="w-full" /></UFormField>
              <UFormField :label="t.config.aviso"><USelect v-model="r.avisoDias" :items="avisos" :disabled="!r.validadePadrao" class="w-full" /></UFormField>
            </div>
            <USeparator />
            <div class="flex items-center justify-between gap-3 rounded-md border border-error/30 p-3">
              <div>
                <p class="text-sm font-medium text-error">{{ t.config.perigo }}</p>
                <p class="text-xs text-muted">{{ t.config.perigoTexto }}</p>
              </div>
              <UButton :label="t.bases.excluir" icon="i-lucide-trash-2" color="error" variant="outline" size="sm" @click="props.base && emit('excluir', props.base)" />
            </div>
          </template>

          <!-- Campos -->
          <template v-else-if="aba === 'campos'">
            <p class="text-sm text-muted">{{ t.config.camposTexto }}</p>
            <p class="flex items-center gap-1.5 text-sm text-muted"><UIcon name="i-lucide-info" class="size-4 shrink-0" />{{ t.config.camposOpcionais }}</p>
            <TransitionGroup tag="ul" class="flex flex-col gap-2" enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <li v-for="c in r.campos" :key="c.id" class="flex flex-col gap-2 rounded-md border border-default p-3">
                <div class="flex items-end gap-2">
                  <UFormField :label="t.config.nomeDoCampo" class="flex-1"><UInput v-model="c.nome" class="w-full" /></UFormField>
                  <UFormField :label="t.config.tipoDoCampo" class="w-36">
                    <USelect :model-value="c.tipo" :items="(['lista', 'texto', 'numero', 'data'] as const).map(x => ({ value: x, label: t.config.tipos[x] }))" class="w-full" @update:model-value="(v: any) => mudarTipo(c, v)" />
                  </UFormField>
                  <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" :aria-label="t.config.removerCampo(c.nome)" @click="r.campos = r.campos.filter(x => x.id !== c.id)" />
                </div>
                <UFormField v-if="c.tipo === 'lista'" :label="t.config.opcoes">
                  <UInputTags v-model="c.opcoes" :placeholder="t.config.opcoesPh" class="w-full" />
                </UFormField>
              </li>
            </TransitionGroup>
            <UButton :label="t.config.novoCampo" icon="i-lucide-plus" color="neutral" variant="outline" size="sm" class="self-start" @click="novoCampo" />
          </template>

          <!-- Permissões -->
        </div>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.config.cancelar" color="neutral" variant="outline" @click="aberto = false" />
        <UButton :label="t.config.salvar" icon="i-lucide-check" @click="salvar" />
      </div>
    </template>
  </USlideover>
</template>
