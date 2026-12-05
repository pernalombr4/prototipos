<script setup lang="ts">
/**
 * Tela 3. Lógica e Controle › Iterador, hoje "Em Breve" na paleta do develop (print dev-01).
 *
 * PROPOSTA inteira: lista de entrada, um por vez ou vários ao mesmo tempo, limite de voltas com a conta dos nós
 * contra o limite de 2.000 nós por execução (lido no código), o que fazer quando um item dá erro e as saídas
 * Cada item e Terminou. O nome e a descrição do nó na paleta ficam como o develop já mostra.
 */
import type { ConfiguracaoDoIterador } from './mocks'
import type { Textos } from './textos'
import { LIMITE_DE_NOS, NOS_POR_VOLTA } from './mocks'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'

const props = defineProps<{ t: Textos, quantidade: number }>()
const config = defineModel<ConfiguracaoDoIterador>('config', { required: true })

const it = computed(() => props.t.iterador)
const num = computed(() => new Intl.NumberFormat(props.t.locale))

const ritmos = computed(() => (['umPorVez', 'paralelo'] as const).map(k => ({ value: k, label: it.value.ritmos[k].label, ajuda: it.value.ritmos[k].ajuda })))
const erros = computed(() => (['seguir', 'terminar', 'parar'] as const).map(k => ({ value: k, label: it.value.seErros[k].label, ajuda: it.value.seErros[k].ajuda })))

/** Nós da execução no pior caso: cada volta roda os nós ligados a Cada item. */
const nosUsados = computed(() => config.value.limiteDeVoltas * NOS_POR_VOLTA)
const estoura = computed(() => nosUsados.value > LIMITE_DE_NOS)
const proporcao = computed(() => Math.min(100, Math.round(nosUsados.value / LIMITE_DE_NOS * 100)))
</script>

<template>
  <section class="space-y-4">
    <UFormField :label="t.modal.nomeDoNo">
      <template #hint><AjudaDoCampo :texto="t.modal.ajudaNome" /></template>
      <UInput v-model="config.label" class="w-full" />
    </UFormField>
  </section>

  <USeparator />

  <section class="space-y-4">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ it.secoes.lista }}</h3>
    <UFormField :label="it.lista" :help="it.naUltimaBusca(quantidade)">
      <template #hint><AjudaDoCampo :texto="it.listaAjuda" /></template>
      <UInput v-model="config.lista" icon="i-lucide-braces" class="w-full font-mono" :ui="{ base: 'text-xs' }">
        <template #trailing>
          <UBadge color="primary" variant="subtle" size="sm">{{ t.buscar.variaveis.itens }}</UBadge>
        </template>
      </UInput>
    </UFormField>
    <UFormField :label="it.ritmo">
      <SelecaoComAjuda v-model="config.ritmo" :items="ritmos" :rotulo-da-ajuda="t.modal.sobreAOpcao" />
    </UFormField>
    <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
      <UFormField v-if="config.ritmo === 'paralelo'" :label="it.aoMesmoTempo">
        <UInputNumber v-model="config.aoMesmoTempo" :min="2" :max="10" class="w-32" />
      </UFormField>
    </Transition>
  </section>

  <USeparator />

  <section class="space-y-4">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ it.secoes.voltas }}</h3>
    <UFormField :label="it.limiteDeVoltas" :help="it.limiteAjuda">
      <UInputNumber v-model="config.limiteDeVoltas" :min="1" :max="2000" :step="50" :step-snapping="false" :locale="t.locale" class="w-40" :color="estoura ? 'error' : undefined" :highlight="estoura" />
    </UFormField>
    <div class="space-y-1.5 rounded-lg border p-3 transition-colors" :class="estoura ? 'border-error/40 bg-error/5' : 'border-default bg-elevated/30'">
      <UProgress :model-value="proporcao" :color="estoura ? 'error' : proporcao > 75 ? 'warning' : 'primary'" size="sm" />
      <p role="status" class="text-xs" :class="estoura ? 'text-error' : 'text-muted'">
        {{ estoura ? it.estouro(num.format(LIMITE_DE_NOS)) : it.conta(NOS_POR_VOLTA, num.format(config.limiteDeVoltas), num.format(nosUsados), num.format(LIMITE_DE_NOS)) }}
      </p>
    </div>
  </section>

  <USeparator />

  <section class="space-y-4">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ it.secoes.erro }}</h3>
    <UFormField :label="it.seErro">
      <SelecaoComAjuda v-model="config.seErro" :items="erros" :rotulo-da-ajuda="t.modal.sobreAOpcao" />
    </UFormField>
    <div class="flex items-start gap-2 rounded-lg bg-elevated/40 p-3 text-xs text-muted">
      <UIcon name="i-lucide-git-fork" class="mt-0.5 size-4 shrink-0 text-primary" />
      <p>{{ it.saidas }}</p>
    </div>
  </section>
</template>
