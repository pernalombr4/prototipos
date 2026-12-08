<script setup lang="ts">
/**
 * PROPOSTA: a janela "Exportar e-mail". Abre pelo menu da linha e pelo botão do topo da janela Ver E-mail, na tela
 * E-mails Enviados e na pasta E-mails do item.
 *
 * - Formato: PDF (padrão), PNG ou JPEG. Escolha em lista com "?" por opção, como os modais de configuração.
 * - Nome do arquivo: assunto e data do envio, editável; a extensão aparece ao lado e não se edita.
 * - Destino: só na pasta do item. "Baixar no computador" ou "Salvar num campo do item" (decisão da redatora em
 *   2026-12-08: "Salvar no item" entra na fase 1).
 * - Prévia ao lado: o arquivo que vai sair, com o número de páginas ou "1 imagem".
 * - Avisos: modelo do SendGrid (o arquivo não tem a aparência do modelo) e status diferente de Enviado.
 *
 * Maquete: "Baixar" não gera arquivo; mostra o carregamento e o aviso. "Salvar no item" grava na lista em memória.
 */
import type { CampoDeArquivo, EmailEnviado, Formato } from './mocks'
import { AGORA, nomePadrao, paginasDo } from './mocks'
import type { Textos } from './textos'
import ArquivoDoEmail from './_ArquivoDoEmail.vue'

const props = defineProps<{
  t: Textos
  email: EmailEnviado | null
  workspace: string
  geradoPor: string
  /** Na pasta do item aparece o Destino. */
  noItem: boolean
  campos: CampoDeArquivo[]
  simularFalha: boolean
}>()

const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ baixado: [nome: string], salvo: [nome: string, campo: string] }>()

const formato = ref<Formato>('pdf')
const nome = ref('')
const destino = ref<'baixar' | 'salvar'>('baixar')
const campo = ref('comprovantes_de_envio')
const gerando = ref(false)
const tentou = ref(false)

watch(aberto, (a) => {
  if (!a || !props.email) return
  formato.value = 'pdf'
  nome.value = nomePadrao(props.email)
  destino.value = 'baixar'
  campo.value = 'comprovantes_de_envio'
  tentou.value = false
})

const extensao = computed(() => formato.value === 'jpeg' ? '.jpg' : `.${formato.value}`)
const itensDeFormato = computed(() => (['pdf', 'png', 'jpeg'] as const).map(v => ({ value: v, label: props.t.exportar.formatos[v]!.rotulo, ajuda: props.t.exportar.formatos[v]!.ajuda })))
const itensDeDestino = computed(() => (['baixar', 'salvar'] as const).map(v => ({ value: v, label: props.t.exportar.destinos[v]!.rotulo, ajuda: props.t.exportar.destinos[v]!.ajuda })))
const itensDeCampo = computed(() => props.campos.map(c => ({ value: c.slug, label: c.nome })))

const nomeVazio = computed(() => tentou.value && !nome.value.trim())
const avisoDeStatus = computed(() => props.email && props.email.status !== 'sent' ? props.t.exportar.avisoStatus[props.email.status] : '')

const toast = useToast()

async function confirmar() {
  tentou.value = true
  if (!nome.value.trim() || !props.email) return
  gerando.value = true
  await new Promise(r => setTimeout(r, 1300))
  gerando.value = false
  if (props.simularFalha) {
    toast.add({ title: props.t.exportar.toastErro, color: 'error', icon: 'i-lucide-circle-alert' })
    return
  }
  const arquivo = `${nome.value.trim()}${extensao.value}`
  aberto.value = false
  if (props.noItem && destino.value === 'salvar') emit('salvo', arquivo, campo.value)
  else emit('baixado', arquivo)
}
</script>

<template>
  <UModal
    v-model:open="aberto"
    :title="t.exportar.titulo"
    :description="t.exportar.descricao"
    :ui="{ content: 'sm:max-w-4xl', body: 'p-0 sm:p-0' }"
  >
    <template #body>
      <div v-if="email" class="grid min-h-0 md:grid-cols-[minmax(0,20rem)_1fr]">
        <!-- Escolhas -->
        <div class="flex flex-col gap-4 border-b border-default p-5 md:border-b-0 md:border-r">
          <UFormField :label="t.exportar.formato" :help="t.exportar.formatos[formato]!.ajuda" required>
            <USelect v-model="formato" :items="itensDeFormato" class="w-full">
              <template #item-trailing="{ item }">
                <UTooltip :text="(item as { ajuda: string }).ajuda" :content="{ side: 'right' }">
                  <UIcon name="i-lucide-circle-help" class="size-4 text-muted" />
                </UTooltip>
              </template>
            </USelect>
          </UFormField>

          <UFormField :label="t.exportar.nome" :help="nomeVazio ? undefined : t.exportar.nomeAjuda" :error="nomeVazio ? t.exportar.nomeObrigatorio : undefined" required>
            <UInput v-model="nome" class="w-full" :ui="{ trailing: 'pe-2' }">
              <template #trailing>
                <UBadge color="neutral" variant="subtle" size="sm">{{ extensao }}</UBadge>
              </template>
            </UInput>
          </UFormField>

          <template v-if="noItem">
            <UFormField :label="t.exportar.destino" :help="t.exportar.destinos[destino]!.ajuda">
              <USelect v-model="destino" :items="itensDeDestino" class="w-full">
                <template #item-trailing="{ item }">
                  <UTooltip :text="(item as { ajuda: string }).ajuda" :content="{ side: 'right' }">
                    <UIcon name="i-lucide-circle-help" class="size-4 text-muted" />
                  </UTooltip>
                </template>
              </USelect>
            </UFormField>
            <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="-translate-y-1 opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
              <UFormField v-if="destino === 'salvar'" :label="t.exportar.campo" :help="t.exportar.campoAjuda" required>
                <USelect v-model="campo" :items="itensDeCampo" icon="i-lucide-paperclip" class="w-full" />
              </UFormField>
            </Transition>
          </template>

          <UAlert v-if="email.type === 2" color="warning" variant="subtle" icon="i-lucide-triangle-alert" :description="t.exportar.avisoSendgrid" />
          <UAlert v-if="avisoDeStatus" color="neutral" variant="subtle" icon="i-lucide-info" :description="avisoDeStatus" />
        </div>

        <!-- Prévia -->
        <div class="flex min-h-0 flex-col bg-elevated/60">
          <div class="flex items-center justify-between gap-2 px-5 pb-2 pt-4 text-xs text-toned">
            <span class="font-medium text-toned">{{ t.exportar.previa }}</span>
            <span class="flex items-center gap-1.5">
              <UIcon :name="formato === 'pdf' ? 'i-lucide-file-text' : 'i-lucide-image'" class="size-3.5" />
              {{ formato === 'pdf' ? t.exportar.paginas(paginasDo(email)) : t.exportar.imagem }}
            </span>
          </div>
          <div class="max-h-[62vh] overflow-y-auto px-5 pb-5">
            <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 scale-[0.98]" leave-active-class="transition duration-100" leave-to-class="opacity-0">
              <ArquivoDoEmail :key="formato" :t="t" :email="email" :formato="formato" :workspace="workspace" :gerado-por="geradoPor" :gerado-em="AGORA" />
            </Transition>
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.exportar.cancelar" color="neutral" variant="outline" :disabled="gerando" @click="aberto = false" />
        <UButton
          :label="gerando ? t.exportar.gerando : noItem && destino === 'salvar' ? t.exportar.salvar : t.exportar.baixar"
          :icon="noItem && destino === 'salvar' ? 'i-lucide-paperclip' : 'i-lucide-download'"
          :loading="gerando"
          @click="confirmar"
        />
      </div>
    </template>
  </UModal>
</template>
