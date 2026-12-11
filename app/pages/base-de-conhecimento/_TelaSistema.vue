<script setup lang="ts">
/**
 * Configurações › Sistema, copiada de `<BASE_URL>/workspaces/teste-ux/settings/system` em 11/12/2026 (print dev-04) e
 * do código (en-space, develop, 17e896ca4, `src/pages/workspaces/[workspace]/settings/system/index.vue`).
 *
 * ⚠️ NADA AQUI É PROPOSTA, exceto o interruptor Base de conhecimento no quadro Módulos e o aviso ao desligá-lo.
 * Só a aba Informações Básicas está desenhada; o aviso da Zona de Perigo está resumido.
 */
import type { Textos } from './textos'
import type { Perfil } from './mocks'
import { bases, usos, workspace } from './mocks'
import Ajuda from './_Ajuda.vue'

const props = defineProps<{ t: Textos, perfil: Perfil }>()
const ligado = defineModel<boolean>('ligado', { required: true })
const emit = defineEmits<{ abrirBases: [] }>()
const toast = useToast()

const podeEditar = computed(() => props.perfil === 'owner')
const abas = computed(() => props.t.sistema.abas.map((label, i) => ({ label, value: String(i) })))
const aba = ref('0')
watch(aba, () => { aba.value = '0' })

const descricao = ref('')
const tipoDeLogo = ref<'icone' | 'imagem'>('icone')
const linguagem = ref(0)
const linguagens = computed(() => props.t.sistema.linguagens.map((label, value) => ({ label, value })))
const adicionais = ref([true, false, false, false, false])

const modulos = ref({ correcao: false, comparacoes: false, juridico: false, base: ligado.value })
watch(ligado, (v) => { modulos.value.base = v })

const salvando = ref<'' | 'basicas' | 'adicionais' | 'modulos'>('')
function salvar(quadro: 'basicas' | 'adicionais' | 'modulos', depois?: () => void) {
  salvando.value = quadro
  setTimeout(() => {
    salvando.value = ''
    depois?.()
  }, 500)
}
const avisarSalvo = (acoes?: { label: string, onClick: () => void }[]) =>
  toast.add({ title: props.t.sistema.salvo, color: 'success', icon: 'i-lucide-circle-check', actions: acoes?.map(a => ({ ...a, color: 'neutral', variant: 'outline' })) })

const avisoAberto = ref(false)
const usosAtuais = computed(() => usos.value.map(u => ({ ...u, base: bases.value.find(b => b.id === u.baseId)?.nome ?? '' })))

function salvarModulos() {
  if (ligado.value && !modulos.value.base && bases.value.length) {
    avisoAberto.value = true
    return
  }
  aplicarModulos()
}
function aplicarModulos() {
  avisoAberto.value = false
  salvar('modulos', () => {
    const ligou = !ligado.value && modulos.value.base
    ligado.value = modulos.value.base
    avisarSalvo(ligou ? [{ label: props.t.sistema.abrirBases, onClick: () => emit('abrirBases') }] : undefined)
  })
}
function cancelarDesligar() {
  avisoAberto.value = false
  modulos.value.base = true
}
</script>

<template>
  <div class="min-h-0 flex-1 overflow-auto">
    <div class="flex flex-col gap-6 p-6">
      <div>
        <h1 class="text-2xl font-bold text-highlighted">{{ t.sistema.titulo }}</h1>
        <p class="mt-1 text-sm text-muted">{{ workspace.nome }}</p>
      </div>

      <UTabs v-model="aba" :items="abas" variant="link" :content="false" class="w-full" />

      <UCard>
        <template #header><h2 class="font-semibold text-highlighted">{{ t.sistema.basicas }}</h2></template>
        <div class="flex flex-col gap-4">
          <div class="grid gap-4 md:grid-cols-2">
            <UFormField :label="t.sistema.nome"><UInput :model-value="workspace.nome" class="w-full" :disabled="!podeEditar" /></UFormField>
            <UFormField :label="t.sistema.referencia"><UInput :model-value="workspace.slug" class="w-full" disabled /></UFormField>
          </div>
          <UFormField :label="t.sistema.descricao" :hint="String(descricao.length)">
            <UInput v-model="descricao" :placeholder="t.sistema.descricaoPh" class="w-full" :disabled="!podeEditar" />
          </UFormField>
          <UFormField :label="t.sistema.tipoDeLogo">
            <div class="grid gap-4 md:grid-cols-2">
              <button
                v-for="o in (['icone', 'imagem'] as const)"
                :key="o"
                type="button"
                :disabled="!podeEditar"
                class="flex flex-col items-center gap-2 rounded-lg border py-6 text-sm text-highlighted transition-colors"
                :class="tipoDeLogo === o ? 'border-primary bg-primary/5' : 'border-default hover:bg-elevated'"
                :aria-pressed="tipoDeLogo === o"
                @click="tipoDeLogo = o"
              >
                <UIcon :name="o === 'icone' ? 'i-lucide-circle-alert' : 'i-lucide-image'" class="size-6" />
                {{ o === 'icone' ? t.sistema.icone : t.sistema.imagem }}
              </button>
            </div>
          </UFormField>
          <UFormField v-if="tipoDeLogo === 'icone'" :label="t.sistema.icone">
            <USelect model-value="lucide:scale" :items="['lucide:scale', 'lucide:library-big', 'carbon:tree']" class="w-full" :disabled="!podeEditar" />
          </UFormField>
        </div>
        <template v-if="podeEditar" #footer>
          <div class="flex justify-end">
            <UButton :label="t.sistema.salvar" :loading="salvando === 'basicas'" @click="salvar('basicas', () => avisarSalvo())" />
          </div>
        </template>
      </UCard>

      <UCard>
        <template #header><h2 class="font-semibold text-highlighted">{{ t.sistema.adicionais }}</h2></template>
        <div class="flex flex-col gap-5">
          <UFormField :label="t.sistema.linguagem">
            <USelect v-model="linguagem" :items="linguagens" class="w-full" :disabled="!podeEditar" />
          </UFormField>
          <UFormField v-for="([rotulo, ajuda], i) in t.sistema.opcoes" :key="i" :label="rotulo">
            <template #hint><Ajuda :texto="ajuda" /></template>
            <USwitch v-model="adicionais[i]" :disabled="!podeEditar" :aria-label="rotulo" />
          </UFormField>
        </div>
        <template v-if="podeEditar" #footer>
          <div class="flex justify-end">
            <UButton :label="t.sistema.salvar" :loading="salvando === 'adicionais'" @click="salvar('adicionais', () => avisarSalvo())" />
          </div>
        </template>
      </UCard>

      <UCard>
        <template #header><h2 class="font-semibold text-highlighted">{{ t.sistema.modulos }}</h2></template>
        <div class="grid gap-x-4 gap-y-5 md:grid-cols-2">
          <UFormField :label="t.sistema.correcao"><USwitch v-model="modulos.correcao" :disabled="!podeEditar" :aria-label="t.sistema.correcao" /></UFormField>
          <UFormField :label="t.sistema.comparacoes"><USwitch v-model="modulos.comparacoes" :disabled="!podeEditar" :aria-label="t.sistema.comparacoes" /></UFormField>
          <UFormField :label="t.sistema.juridico"><USwitch v-model="modulos.juridico" :disabled="!podeEditar" :aria-label="t.sistema.juridico" /></UFormField>
          <UFormField :label="t.sistema.base">
            <template #hint><Ajuda :texto="t.sistema.baseAjuda" /></template>
            <USwitch v-model="modulos.base" :disabled="!podeEditar" :aria-label="t.sistema.base" />
          </UFormField>
        </div>
        <template v-if="podeEditar" #footer>
          <div class="flex justify-end">
            <UButton :label="t.sistema.salvar" :loading="salvando === 'modulos'" @click="salvarModulos" />
          </div>
        </template>
      </UCard>

      <UCard v-if="podeEditar">
        <template #header><h2 class="font-semibold text-highlighted">{{ t.sistema.perigo }}</h2></template>
        <div class="flex flex-col items-start gap-3">
          <h3 class="text-sm font-semibold text-highlighted">{{ t.sistema.excluirWs }}</h3>
          <p class="text-sm text-muted">{{ t.sistema.excluirWsTexto }}</p>
          <UButton :label="t.sistema.visualizarExclusao" icon="i-lucide-trash-2" color="error" variant="outline" />
        </div>
      </UCard>
    </div>

    <UModal
      v-model:open="avisoAberto"
      :title="t.sistema.desligar.titulo"
      :description="t.sistema.desligar.texto(bases.length)"
      :close="{ 'aria-label': t.entrada.fechar }"
      :dismissible="false"
      :ui="{ content: 'sm:max-w-lg' }"
      @update:open="v => { if (!v) cancelarDesligar() }"
    >
      <template v-if="usosAtuais.length" #body>
        <p class="mb-2 text-sm font-medium text-highlighted">{{ t.sistema.desligar.usadas }}</p>
        <ul class="divide-y divide-default rounded-lg border border-default">
          <li v-for="u in usosAtuais" :key="u.id" class="flex items-center gap-3 px-3 py-2">
            <UIcon :name="u.tipo === 'agente' ? 'i-lucide-bot' : 'i-lucide-workflow'" class="size-4 shrink-0 text-primary" />
            <span class="min-w-0 flex-1">
              <span class="block truncate text-sm text-highlighted">{{ u.nome }}</span>
              <span class="block truncate text-xs text-muted">{{ u.tipo === 'agente' ? t.sistema.desligar.agente : t.sistema.desligar.fluxo }} · {{ u.base }}</span>
            </span>
          </li>
        </ul>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.sistema.desligar.cancelar" color="neutral" variant="outline" @click="cancelarDesligar" />
          <UButton :label="t.sistema.desligar.confirmar" color="error" icon="i-lucide-power-off" @click="aplicarModulos" />
        </div>
      </template>
    </UModal>
  </div>
</template>
