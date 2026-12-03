<script setup lang="ts">
/**
 * Aba Dados: o formulário da flag (entity/features/forms/Update.vue, develop, 2026-12-02).
 *
 * Igual a hoje: as seções "Informações Gerais" e "Flags e Comportamento", os campos Chave
 * (bloqueada), Nome, Status, Risco, Ícone, URL da Docs e Descrição, e o Salvar no fim, à direita.
 *
 * O que muda:
 * - Porte, novo campo de escolha em Informações Gerais;
 * - em Flags e Comportamento, saem as chaves Habilitada e Oculta e entra "Estado no ambiente", com
 *   as 4 opções e o que cada uma faz (RF101);
 * - Valor Padrão aparece só em Beta (RF102);
 * - "Ligar para todos em", com o fuso ao lado e o botão de apagar (RF401, RF403);
 * - salvar a troca para "Ligada para todos" ou "Desligada" pede confirmação (RF103).
 */
import type { Textos } from './textos'
import type { EstadoNoAmbiente, Flag } from './mocks'
import { workspaces } from './mocks'
import { opcoesDeEstado, opcoesDePorte } from './apoio'
import { useFlags } from './estado'
import Confirmacao from './_Confirmacao.vue'

const props = defineProps<{ t: Textos, flagId: number, marcarNovo: boolean }>()
const emit = defineEmits<{ salvo: [] }>()

const { flag, salvar, lista } = useFlags()
const toast = useToast()

const original = computed(() => flag(props.flagId)!)
const form = reactive<Flag>({ ...original.value })
watch(original, f => Object.assign(form, f), { deep: true })

const statusOpcoes = computed(() => (['alpha', 'beta', 'experimental', 'stable'] as const).map(v => ({ value: v, label: props.t.feature.status[v] })))
const riscoOpcoes = computed(() => (['low', 'medium', 'high'] as const).map(v => ({ value: v, label: props.t.feature.risco[v] })))
const porteOpcoes = computed(() => opcoesDePorte(props.t).map(o => ({ value: o.value, label: o.label })))
const estadoOpcoes = computed(() => opcoesDeEstado(props.t).map(o => ({
  value: o.value, label: o.label, icon: o.icon, description: props.t.estado.explica[o.value as EstadoNoAmbiente],
})))
const iconeDoEstado = computed(() => estadoOpcoes.value.find(o => o.value === form.estado)?.icon)

/* "Ligar para todos em" não vale quando a flag já está ligada para todos. */
const mostraVirada = computed(() => form.estado !== 'on')
const agora = new Date(Date.now() - 3 * 3600_000).toISOString().slice(0, 16)
const viradaPassada = computed(() => !!form.virada && form.virada < agora)

const gravando = ref(false)
const confirmar = ref(false)

const ligadosNaLista = computed(() => lista.value.filter(l => l.flagId === props.flagId && l.ligada).length)
const desligadosNaLista = computed(() => lista.value.filter(l => l.flagId === props.flagId && !l.ligada).length)
const textoConfirmacao = computed(() => form.estado === 'on'
  ? props.t.confirmar.on(workspaces.length, desligadosNaLista.value)
  : props.t.confirmar.off(ligadosNaLista.value))
const detalheConfirmacao = computed(() => props.t.confirmar.detalhe(props.t.estado[original.value.estado], props.t.estado[form.estado]))

function aoSalvar() {
  if (viradaPassada.value && mostraVirada.value) return
  const mudou = form.estado !== original.value.estado
  if (mudou && (form.estado === 'on' || form.estado === 'off')) {
    confirmar.value = true
    return
  }
  gravar(true)
}

async function gravar(comEspera: boolean) {
  if (comEspera) {
    gravando.value = true
    await new Promise(r => setTimeout(r, 450))
    gravando.value = false
  }
  salvar(props.flagId, {
    name: form.name, status: form.status, risk: form.risk, porte: form.porte, icon: form.icon,
    docs_url: form.docs_url, description: form.description, estado: form.estado,
    default_value: form.default_value,
    virada: form.estado === 'on' ? null : form.virada,
  })
  toast.add({ title: props.t.feature.form.sucesso, color: 'success', icon: 'i-lucide-circle-check' })
  emit('salvo')
}
</script>

<template>
  <div>
    <UForm :state="form" class="space-y-6" @submit="aoSalvar">
      <div class="space-y-4">
        <h3 class="text-sm font-semibold text-highlighted">
          {{ t.feature.form.geral }}
        </h3>
        <div class="grid gap-4 sm:grid-cols-2">
          <UFormField :label="t.feature.attr.chave" name="key">
            <UInput :model-value="form.key" disabled class="w-full font-mono" />
          </UFormField>
          <UFormField :label="t.feature.attr.nome" name="name">
            <UInput v-model="form.name" :placeholder="t.feature.form.nomePh" class="w-full" />
          </UFormField>
          <UFormField :label="t.feature.attr.status" name="status">
            <USelectMenu v-model="form.status" :items="statusOpcoes" value-key="value" label-key="label" :search-input="false" class="w-full" />
          </UFormField>
          <UFormField :label="t.feature.attr.risco" name="risk">
            <USelectMenu v-model="form.risk" :items="riscoOpcoes" value-key="value" label-key="label" :search-input="false" class="w-full" />
          </UFormField>
          <UFormField name="porte" :help="t.porte.ajuda">
            <template #label>
              <span class="flex items-center gap-1.5">{{ t.porte.titulo }}<UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" /></span>
            </template>
            <USelectMenu v-model="form.porte" :items="porteOpcoes" value-key="value" label-key="label" :search-input="false" class="w-full" />
          </UFormField>
          <UFormField :label="t.feature.attr.icone" name="icon">
            <UInput v-model="form.icon" placeholder="carbon:list" class="w-full" :icon="form.icon || undefined" />
          </UFormField>
          <UFormField :label="t.feature.attr.docs" name="docs_url" class="sm:col-span-2">
            <UInput v-model="form.docs_url" placeholder="https://docs.example.com/feature" class="w-full" />
          </UFormField>
          <UFormField :label="t.feature.attr.descricao" name="description" class="sm:col-span-2">
            <UTextarea v-model="form.description" :placeholder="t.feature.form.descricaoPh" class="w-full" :rows="3" />
          </UFormField>
        </div>
      </div>

      <div class="space-y-4">
        <h3 class="text-sm font-semibold text-highlighted">
          {{ t.feature.form.flags }}
        </h3>
        <div
          class="grid gap-4 rounded-lg transition-shadow sm:grid-cols-2"
          :class="marcarNovo ? 'p-3 ring-1 ring-primary/30' : ''"
        >
          <UFormField name="estado" :description="t.estado.explica[form.estado]" :help="t.estado.ajuda">
            <template #label>
              <span class="flex items-center gap-1.5">{{ t.estado.titulo }}<UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" /></span>
            </template>
            <USelectMenu
              v-model="form.estado"
              :items="estadoOpcoes"
              value-key="value"
              label-key="label"
              :icon="iconeDoEstado"
              :search-input="false"
              class="w-full"
              :ui="{ content: 'min-w-80', itemDescription: 'whitespace-normal' }"
            />
          </UFormField>

          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
            leave-active-class="transition duration-150"
            leave-to-class="opacity-0"
          >
            <UFormField v-if="form.estado === 'beta'" :label="t.feature.attr.padrao" name="default_value" :help="t.estado.padraoAjuda">
              <USwitch v-model="form.default_value" :label="form.default_value ? t.feature.habilitada : t.feature.desabilitada" />
            </UFormField>
          </Transition>

          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
            leave-active-class="transition duration-150"
            leave-to-class="opacity-0"
          >
            <UFormField
              v-if="mostraVirada"
              name="virada"
              class="sm:col-span-2"
              :help="t.virada.ajuda"
              :error="viradaPassada ? t.virada.passada : undefined"
            >
              <template #label>
                <span class="flex items-center gap-1.5">{{ t.virada.titulo }}<UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" /></span>
              </template>
              <div class="flex flex-wrap items-center gap-3">
                <UInput
                  :model-value="form.virada ?? ''"
                  type="datetime-local"
                  :min="agora"
                  icon="i-lucide-calendar-clock"
                  class="w-64"
                  @update:model-value="(v) => form.virada = v ? String(v) : null"
                />
                <span class="flex items-center gap-1 text-sm text-muted">
                  <UIcon name="i-lucide-globe" class="size-4" />
                  {{ t.virada.fuso }}
                </span>
                <UButton
                  v-if="form.virada"
                  :label="t.virada.apagar"
                  icon="i-lucide-x"
                  size="sm"
                  color="neutral"
                  variant="outline"
                  @click="form.virada = null"
                />
              </div>
            </UFormField>
          </Transition>
        </div>
      </div>

      <div class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <UButton type="submit" color="primary" class="w-full justify-center sm:w-auto" :loading="gravando" :label="t.feature.form.salvar" />
      </div>
    </UForm>

    <Confirmacao
      v-model:open="confirmar"
      :titulo="form.estado === 'on' ? t.confirmar.onTitulo : t.confirmar.offTitulo"
      :texto="textoConfirmacao"
      :detalhe="detalheConfirmacao"
      :cor="form.estado === 'off' ? 'error' : 'primary'"
      :confirmar="t.confirmar.confirmar"
      :cancelar="t.confirmar.cancelar"
      @confirmado="gravar(false)"
    />
  </div>
</template>
