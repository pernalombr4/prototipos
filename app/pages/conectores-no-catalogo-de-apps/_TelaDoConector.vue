<script setup lang="ts">
/**
 * Maquete da tela do conector: o site do conector, fora do ENSPACE.
 *
 * ⚠️ QUASE NADA AQUI É PROPOSTA. A tela copia o que `salesforce.connector.enspace.io` e
 * `external.integrations.enspace.io` mostram em 30/11/2026 (print
 * `evidencias/conector-salesforce-onde-fica.jpg`): painel
 * escuro com "Connect. Map. Sync.", logos, cartão com título, o que o conector pode e não pode
 * fazer, "Onde fica o seu Salesforce" (só no Salesforce), o botão de conectar, o rodapé e a
 * documentação. As cores são aproximadas com os tokens dos protótipos.
 *
 * PROPOSTA (tarefa 1 do card): o bloco "Onde fica o seu ENSPACE", no mesmo desenho do bloco do
 * Salesforce, com Compartilhado (be.enspace.io) e Dedicado (endereço próprio). Vindo do
 * catálogo de Apps, o endereço chega preenchido com o ambiente de onde a pessoa saiu.
 */
import type { ConectorComTela } from './textosDoConector'
import { textosDoConector } from './textosDoConector'
import { integracoes } from './mocks'

const props = defineProps<{ slug: ConectorComTela, ambiente?: string }>()

const t = useTextos(textosDoConector)
const modo = useColorMode()
const escuro = computed(() => modo.value === 'dark')
const toast = useToast()

const integracao = computed(() => integracoes.find(i => i.slug === props.slug)!)
const sistema = computed(() => integracao.value.name)

/* Onde fica o Salesforce: cópia do conector. */
const ondeSalesforce = ref<'producao' | 'sandbox' | 'dominio'>('producao')
const dominioSalesforce = ref('')
const dicaSalesforce = computed(() => ({
  producao: t.value.salesforce.dicaProducao,
  sandbox: t.value.salesforce.dicaSandbox,
  dominio: t.value.salesforce.dicaDominio,
})[ondeSalesforce.value])

/* PROPOSTA: onde fica o ENSPACE. */
const COMPARTILHADO = 'be.enspace.io'
const veioDeDedicado = computed(() => !!props.ambiente && props.ambiente !== COMPARTILHADO)
const ondeEnspace = ref<'compartilhado' | 'dedicado'>(veioDeDedicado.value ? 'dedicado' : 'compartilhado')
const endereco = ref(veioDeDedicado.value ? props.ambiente! : '')
const tocado = ref(false)

/** Aceita "suaempresa.enspace.io", com ou sem https:// e barra no fim. */
const enderecoLimpo = computed(() => endereco.value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, ''))
const enderecoValido = computed(() => /^[a-z0-9-]+\.enspace\.io$/.test(enderecoLimpo.value) && enderecoLimpo.value !== COMPARTILHADO)
const mostraErro = computed(() => ondeEnspace.value === 'dedicado' && tocado.value && !enderecoValido.value)
const ambienteEscolhido = computed(() => ondeEnspace.value === 'compartilhado' ? COMPARTILHADO : enderecoLimpo.value)
const preenchidoDeOrigem = computed(() => veioDeDedicado.value && enderecoLimpo.value === props.ambiente)

const rodape = computed(() => {
  if (ondeEnspace.value === 'dedicado' && enderecoValido.value)
    return t.value.rodapeComAmbiente.replace('{sistema}', sistema.value).replace('{ambiente}', ambienteEscolhido.value)
  return t.value.rodape[props.slug]
})

const carregando = ref(false)
async function conectar() {
  tocado.value = true
  if (ondeEnspace.value === 'dedicado' && !enderecoValido.value)
    return
  carregando.value = true
  await new Promise(r => setTimeout(r, 700))
  carregando.value = false
  toast.add({
    title: t.value.maquete.replace('{sistema}', sistema.value).replace('{ambiente}', ambienteEscolhido.value),
    icon: 'i-lucide-info',
    color: 'neutral',
  })
}

/* Opção escolhida em destaque suave, as outras em contorno, como o conector desenha. */
function opcao(ativa: boolean) {
  return ativa ? { color: 'primary' as const, variant: 'soft' as const } : { color: 'neutral' as const, variant: 'outline' as const }
}
</script>

<template>
  <div class="flex min-h-dvh bg-default">
    <!-- Cópia: painel da marca -->
    <aside class="hidden w-[28%] shrink-0 flex-col justify-center gap-6 bg-inverted px-12 text-inverted md:flex">
      <p class="space-y-1 text-3xl font-bold leading-tight">
        <span v-for="palavra in t.lema" :key="palavra" class="block">{{ palavra }}<span class="text-primary">.</span></span>
      </p>
      <USeparator class="w-24" :ui="{ border: 'border-primary' }" />
      <span class="text-xl font-semibold tracking-[0.2em]">ENSPACE</span>
    </aside>

    <main class="flex min-w-0 flex-1 flex-col items-center px-4 pt-8 pb-24">
      <div class="flex w-full justify-end">
        <ControlesDePrototipo />
      </div>

      <div class="mt-4 flex items-center gap-3">
        <span class="text-2xl font-bold tracking-[0.15em] text-primary">ENSPACE</span>
        <UIcon name="i-lucide-arrow-left-right" class="size-4 text-muted" />
        <img :src="escuro ? integracao.logo.escuro : integracao.logo.claro" :alt="sistema" class="h-10 max-w-36 object-contain">
      </div>

      <UCard class="mt-6 w-full max-w-md animate-[entrada_.3s_ease-out_both]" :ui="{ body: 'space-y-5 sm:p-8' }">
        <div class="space-y-2 text-center">
          <h1 class="text-xl font-bold text-highlighted">
            {{ t.titulo[slug] }}
          </h1>
          <p class="text-sm text-muted">
            {{ t.descricao[slug] }}
          </p>
        </div>

        <ul class="divide-y divide-default text-sm">
          <li v-for="item in t.pode[slug]" :key="item" class="flex gap-2 py-2">
            <UIcon name="i-lucide-check" class="mt-0.5 size-4 shrink-0 text-success" />
            <span>{{ item }}</span>
          </li>
          <li class="flex gap-2 py-2">
            <UIcon name="i-lucide-x" class="mt-0.5 size-4 shrink-0 text-muted" />
            <span>{{ t.nunca[slug] }}</span>
          </li>
        </ul>

        <!-- Cópia: onde fica o Salesforce -->
        <fieldset v-if="slug === 'salesforce'" class="space-y-2">
          <legend class="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
            {{ t.salesforce.rotulo }}
            <UTooltip :text="t.salesforce.ajuda">
              <UIcon name="i-lucide-circle-help" class="size-4" />
            </UTooltip>
          </legend>
          <div class="flex flex-wrap gap-2">
            <UButton :label="t.salesforce.producao" v-bind="opcao(ondeSalesforce === 'producao')" :aria-pressed="ondeSalesforce === 'producao'" @click="ondeSalesforce = 'producao'" />
            <UButton :label="t.salesforce.sandbox" v-bind="opcao(ondeSalesforce === 'sandbox')" :aria-pressed="ondeSalesforce === 'sandbox'" @click="ondeSalesforce = 'sandbox'" />
            <UButton :label="t.salesforce.dominio" v-bind="opcao(ondeSalesforce === 'dominio')" :aria-pressed="ondeSalesforce === 'dominio'" @click="ondeSalesforce = 'dominio'" />
          </div>
          <UInput v-if="ondeSalesforce === 'dominio'" v-model="dominioSalesforce" placeholder="suaempresa.my.salesforce.com" class="w-full" />
          <p class="text-xs text-muted">
            {{ dicaSalesforce }}
          </p>
        </fieldset>

        <!-- PROPOSTA: onde fica o ENSPACE (tarefa 1) -->
        <fieldset class="space-y-2">
          <legend class="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
            {{ t.ambiente.rotulo }}
            <UTooltip :text="t.ambiente.ajuda">
              <UIcon name="i-lucide-circle-help" class="size-4" />
            </UTooltip>
          </legend>
          <div class="flex flex-wrap gap-2">
            <UButton :label="t.ambiente.compartilhado" v-bind="opcao(ondeEnspace === 'compartilhado')" :aria-pressed="ondeEnspace === 'compartilhado'" @click="ondeEnspace = 'compartilhado'" />
            <UButton :label="t.ambiente.dedicado" v-bind="opcao(ondeEnspace === 'dedicado')" :aria-pressed="ondeEnspace === 'dedicado'" @click="ondeEnspace = 'dedicado'" />
          </div>
          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
          >
            <UFormField v-if="ondeEnspace === 'dedicado'" :error="mostraErro ? t.ambiente.erro : undefined" :ui="{ error: 'text-xs' }">
              <UInput
                v-model="endereco"
                placeholder="suaempresa.enspace.io"
                icon="i-lucide-globe"
                autocomplete="url"
                inputmode="url"
                class="w-full"
                :aria-label="t.ambiente.rotulo"
                @blur="tocado = true"
              />
            </UFormField>
          </Transition>
          <p v-if="!mostraErro" class="flex items-center gap-1 text-xs text-muted">
            <UIcon v-if="ondeEnspace === 'dedicado' && preenchidoDeOrigem" name="i-lucide-circle-check" class="size-3.5 shrink-0 text-success" />
            {{ ondeEnspace === 'compartilhado' ? t.ambiente.dicaCompartilhado : (preenchidoDeOrigem ? t.ambiente.preenchido : t.ambiente.dicaDedicado) }}
          </p>
        </fieldset>

        <p v-if="slug === 'salesforce'" class="flex items-center gap-1 text-sm text-primary">
          <UIcon name="i-lucide-chevron-right" class="size-3.5" />
          {{ t.salesforce.appProprio }}
        </p>

        <UButton :label="t.conectar[slug]" :loading="carregando" block size="lg" @click="conectar" />

        <p class="text-center text-xs text-muted">
          {{ rodape }}
        </p>
        <p class="text-center text-xs">
          <span class="text-primary underline">{{ t.documentacao }}</span>
        </p>
      </UCard>

      <p class="mt-6 text-xs text-muted">
        {{ t.direitos }}
      </p>
    </main>
  </div>
</template>
