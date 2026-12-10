<script setup lang="ts">
/**
 * A porta do formulário: o formulário de Acesso Externo com a assinatura ligada. O cartão segue o do protótipo
 * `formulario-anonimo` (título, "de <workspace>", campos, botão), que já propõe o link sem login.
 *
 * PROPOSTA: a assinatura é recurso do formulário, não campo. A etapa fica sempre no fim, avisa o que vem depois, e o botão
 * "Continuar para a assinatura" gera o documento com as respostas, cria o envelope da EnspaceSign e abre a
 * assinatura na mesma página, começando pelo código no e-mail que a pessoa digitou.
 */
import { workspace } from './mocks'
import { envelopeDoFormulario, envelopePorId } from './estado'
import type { Textos } from './textos'
import Assinar from './_Assinar.vue'

const props = defineProps<{ t: Textos }>()
const f = computed(() => props.t.formulario)

const dados = reactive({ nome: 'Juliana Prado', email: 'juliana.prado@exemplo.example', cpf: '', empresa: 'Prado Arquitetura', plano: 'Completo' })
const tentou = ref(false)
const emailOk = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email))
const erro = (c: 'nome' | 'email' | 'empresa') => tentou.value && (c === 'email' ? (!dados.email ? f.value.obrigatorio : !emailOk.value ? f.value.emailInvalido : '') : !dados[c].trim() ? f.value.obrigatorio : '')

const gerando = ref(false)
const envelope = ref<number | null>(null)
function continuar() {
  tentou.value = true
  if (!dados.nome.trim() || !emailOk.value || !dados.empresa.trim()) return
  gerando.value = true
  setTimeout(() => {
    const id = envelopeDoFormulario(dados.nome.trim(), dados.email.trim())
    const e = envelopePorId(id)!
    e.origem = { tipo: 'form', formulario: 'Proposta de adesão', item: 3211 }
    gerando.value = false
    envelope.value = id
  }, 1400)
}
</script>

<template>
  <Transition mode="out-in" enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-150 ease-in" leave-to-class="opacity-0">
    <Assinar v-if="envelope" key="assinar" :t="t" :id="envelope" :participante="1" gerado />

    <div v-else key="formulario" class="w-full rounded-xl border border-default bg-default/90 p-6 shadow-lg backdrop-blur">
      <header class="mb-5 text-center">
        <h1 class="text-2xl font-bold text-highlighted">Proposta de adesão</h1>
        <p class="mt-1 text-sm text-toned">{{ workspace.nome }}</p>
        <p class="mt-3 text-sm text-muted">{{ f.descricao }}</p>
      </header>

      <div v-if="gerando" class="flex flex-col items-center gap-3 py-16 text-sm text-muted" role="status">
        <UIcon name="i-lucide-loader-circle" class="size-8 animate-spin text-primary" />
        {{ t.publico.gerando }}
      </div>

      <form v-else class="flex flex-col gap-4" novalidate @submit.prevent="continuar">
        <UFormField :label="f.nomes.nome" required :error="erro('nome') || undefined">
          <UInput v-model="dados.nome" autocomplete="name" class="w-full" />
        </UFormField>
        <div class="grid gap-4 sm:grid-cols-2">
          <UFormField :label="f.nomes.email" required :error="erro('email') || undefined">
            <UInput v-model="dados.email" type="email" autocomplete="email" class="w-full" />
          </UFormField>
          <UFormField :label="f.nomes.cpf">
            <UInput v-model="dados.cpf" inputmode="numeric" placeholder="000.000.000-00" class="w-full" />
          </UFormField>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <UFormField :label="f.nomes.empresa" required :error="erro('empresa') || undefined">
            <UInput v-model="dados.empresa" autocomplete="organization" class="w-full" />
          </UFormField>
          <UFormField :label="f.nomes.plano">
            <USelect v-model="dados.plano" :items="f.planos" class="w-full" />
          </UFormField>
        </div>

        <!-- Etapa final: assinatura do formulário -->
        <div class="rounded-lg border border-default bg-elevated/40 p-4">
          <p class="flex items-center gap-2 text-sm font-medium text-highlighted"><UIcon name="i-lucide-signature" class="size-4 text-primary" />{{ f.assinatura }}</p>
          <p class="mt-1 text-sm text-muted">{{ f.assinaturaTexto }}</p>
        </div>

        <UButton type="submit" :label="f.continuar" icon="i-lucide-arrow-right" trailing block size="lg" class="justify-center" />
      </form>
    </div>
  </Transition>
</template>
