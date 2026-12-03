<script setup lang="ts">
/**
 * Aba Dados: o formulário da flag (entity/features/forms/Update.vue, develop, 2026-12-02).
 *
 * Igual a hoje: as seções "Informações Gerais" e "Flags e Comportamento", os campos Chave
 * (bloqueada), Nome, Status, Risco, Ícone, URL da Docs e Descrição, e o Salvar no fim, à direita.
 *
 * O que muda:
 * - Porte, novo campo de escolha em Informações Gerais;
 * - em Flags e Comportamento, saem as chaves Habilitada e Oculta e entram as regras da flag:
 *   "Valor no ambiente" (Ligada ou Desligada), "Quem pode mudar" (só o ambiente; ambiente e
 *   workspace; ambiente e usuário; os 3) e, quando o usuário escolhe, "Valor inicial para o usuário";
 * - a cadeia das regras mostra o valor de cada nível e o resultado, enquanto se edita;
 * - "Ligar no ambiente em", com o fuso ao lado e o botão de apagar, só com o ambiente desligado;
 * - salvar uma mudança que tira ou dá a funcionalidade a alguém pede confirmação, com a lista do
 *   que muda e quantos workspaces são atingidos.
 */
import type { Textos } from './textos'
import type { Flag, Niveis } from './mocks'
import { workspaces } from './mocks'
import { opcoesDeAmbiente, opcoesDeNiveis, opcoesDePorte } from './apoio'
import { comNiveis, niveisDe, useFlags } from './estado'
import Confirmacao from './_Confirmacao.vue'
import CadeiaDaRegra from './_CadeiaDaRegra.vue'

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

/* ---------- regras ---------- */
const ambienteOpcoes = computed(() => opcoesDeAmbiente(props.t).map(o => ({
  value: o.value, label: o.label, icon: o.icon, description: props.t.ambiente.explica[o.value as 'on' | 'off'],
})))
const ambiente = computed({
  get: () => form.ambiente ? 'on' : 'off',
  set: (v: string) => { form.ambiente = v === 'on' },
})
const niveisOpcoes = computed(() => opcoesDeNiveis(props.t).map(o => ({
  value: o.value, label: o.label, icon: o.icon, description: props.t.niveis.explica[o.value as Niveis],
})))
const niveis = computed({
  get: () => niveisDe(form),
  set: (v: Niveis) => Object.assign(form, comNiveis(v)),
})
const iconeDoAmbiente = computed(() => ambienteOpcoes.value.find(o => o.value === ambiente.value)?.icon)
const iconeDosNiveis = computed(() => niveisOpcoes.value.find(o => o.value === niveis.value)?.icon)

/* "Ligar no ambiente em" só vale com o ambiente desligado. */
const mostraVirada = computed(() => !form.ambiente)
const agora = new Date(Date.now() - 3 * 3600_000).toISOString().slice(0, 16)
const viradaPassada = computed(() => !!form.virada && form.virada < agora)

const ligadosNaLista = computed(() => lista.value.filter(l => l.flagId === props.flagId && l.ligada).length)
const desligadosNaLista = computed(() => lista.value.filter(l => l.flagId === props.flagId && !l.ligada).length)

/* ---------- salvar, com confirmação quando a mudança tira ou dá a funcionalidade a alguém ---------- */
const gravando = ref(false)
const confirmar = ref(false)

const consequencias = computed(() => {
  const t = props.t.confirmar
  const o = original.value
  const itens: string[] = []
  const qtdLista = ligadosNaLista.value + desligadosNaLista.value
  if (form.ambiente !== o.ambiente) {
    itens.push(form.ambiente
      ? t.ambienteOn(form.porWorkspace ? workspaces.length - desligadosNaLista.value : workspaces.length)
      : t.ambienteOff(form.porWorkspace ? ligadosNaLista.value : 0))
  }
  if (o.porWorkspace && !form.porWorkspace && qtdLista) itens.push(t.semWorkspace(qtdLista))
  if (!o.porWorkspace && form.porWorkspace && qtdLista) itens.push(t.comWorkspace(props.t.regras.lista(ligadosNaLista.value, desligadosNaLista.value)))
  if (o.porUsuario && !form.porUsuario) itens.push(t.semUsuario)
  return itens
})

function aoSalvar() {
  if (viradaPassada.value && mostraVirada.value) return
  if (consequencias.value.length) {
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
    docs_url: form.docs_url, description: form.description,
    ambiente: form.ambiente, porWorkspace: form.porWorkspace, porUsuario: form.porUsuario,
    default_value: form.default_value,
    virada: form.ambiente ? null : form.virada,
  })
  toast.add({ title: props.t.feature.form.sucesso, color: 'success', icon: 'i-lucide-circle-check' })
  emit('salvo')
}

const entrada = {
  'enter-active-class': 'transition duration-200 ease-out',
  'enter-from-class': 'opacity-0 -translate-y-1',
  'leave-active-class': 'transition duration-150',
  'leave-to-class': 'opacity-0',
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
        <div>
          <h3 class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
            {{ t.feature.form.flags }}
            <UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" />
          </h3>
          <p class="mt-1 text-sm text-muted">
            {{ t.regras.descricao }}
          </p>
        </div>
        <div
          class="grid gap-4 rounded-lg transition-shadow sm:grid-cols-2"
          :class="marcarNovo ? 'p-3 ring-1 ring-primary/30' : ''"
        >
          <UFormField name="ambiente" :label="t.ambiente.titulo" :description="t.ambiente.explica[ambiente as 'on' | 'off']" :help="t.ambiente.ajuda">
            <USelectMenu
              v-model="ambiente"
              :items="ambienteOpcoes"
              value-key="value"
              label-key="label"
              :icon="iconeDoAmbiente"
              :search-input="false"
              class="w-full"
              :ui="{ content: 'min-w-80', itemDescription: 'whitespace-normal' }"
            />
          </UFormField>

          <UFormField name="niveis" :label="t.niveis.titulo" :description="t.niveis.explica[niveis]">
            <USelectMenu
              v-model="niveis"
              :items="niveisOpcoes"
              value-key="value"
              label-key="label"
              :icon="iconeDosNiveis"
              :search-input="false"
              class="w-full"
              :ui="{ content: 'min-w-80', itemDescription: 'whitespace-normal' }"
            />
          </UFormField>

          <Transition v-bind="entrada">
            <UFormField v-if="form.porUsuario" :label="t.inicial.titulo" name="default_value" :help="t.inicial.ajuda">
              <USwitch v-model="form.default_value" :label="form.default_value ? t.inicial.on : t.inicial.off" />
            </UFormField>
          </Transition>

          <Transition v-bind="entrada">
            <UFormField
              v-if="mostraVirada"
              name="virada"
              :class="form.porUsuario ? '' : 'sm:col-span-2'"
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

          <CadeiaDaRegra
            class="sm:col-span-2"
            :t="t"
            :regra="form"
            :ligados="ligadosNaLista"
            :desligados="desligadosNaLista"
          />
        </div>
      </div>

      <div class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <UButton type="submit" color="primary" class="w-full justify-center sm:w-auto" :loading="gravando" :label="t.feature.form.salvar" />
      </div>
    </UForm>

    <Confirmacao
      v-model:open="confirmar"
      :titulo="t.confirmar.titulo"
      :texto="t.confirmar.texto"
      :itens="consequencias"
      :cor="original.ambiente && !form.ambiente ? 'error' : 'primary'"
      :confirmar="t.confirmar.confirmar"
      :cancelar="t.confirmar.cancelar"
      @confirmado="gravar(false)"
    />
  </div>
</template>
