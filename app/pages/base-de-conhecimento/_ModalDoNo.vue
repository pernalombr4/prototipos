<script setup lang="ts">
/**
 * PROPOSTA. A configuração do nó "Base de conhecimento" e do gatilho "Entrada da base de conhecimento", no formato do modal de nó do
 * develop (faixas ENTRADA e SAÍDA dos lados, campos com o "?", Cancelar e Salvar e fechar), copiado do protótipo
 * `caixas-com-dominio-proprio`. Os campos mudam com a operação; a SAÍDA diz o que o próximo nó recebe.
 */
import type { ConfigDoGatilho, ConfigDoNo } from './mocks'
import { bases } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, modo: 'no' | 'gatilho' }>()
const aberto = defineModel<boolean>('open', { default: false })
const no = defineModel<ConfigDoNo>('no', { required: true })
const gatilho = defineModel<ConfigDoGatilho>('gatilho', { required: true })
const emit = defineEmits<{ salvar: [] }>()

const comNome = (c: ConfigDoNo): ConfigDoNo => ({ ...structuredClone(toRaw(c)), nome: c.nome || props.t.noKb.titulo })
const rNo = ref<ConfigDoNo>(comNome(no.value))
const rGatilho = ref<ConfigDoGatilho>(structuredClone(toRaw(gatilho.value)))
watch(aberto, (v) => {
  if (!v) return
  rNo.value = comNome(no.value)
  rGatilho.value = structuredClone(toRaw(gatilho.value))
})

function salvar() {
  if (props.modo === 'no') no.value = structuredClone(toRaw(rNo.value))
  else gatilho.value = structuredClone(toRaw(rGatilho.value))
  emit('salvar')
  aberto.value = false
}

const base = computed(() => bases.value.find(b => b.id === (props.modo === 'no' ? rNo.value.baseId : rGatilho.value.baseId)))
const opcoesDeBase = computed(() => bases.value.map(b => ({ value: b.id, label: b.nome, icon: b.icone })))
const operacoes = computed(() => (['buscarCampos', 'buscarSignificado', 'ler', 'criar', 'atualizar', 'arquivar'] as const).map(o => ({ value: o, label: props.t.noKb.operacoes[o]!, ajuda: props.t.noKb.operacoesAjuda[o]! })))
const camposDaBase = computed(() => (base.value?.campos ?? []).map(c => ({ value: c.id, label: c.nome })))
const colecoes = computed(() => [{ value: null, label: props.t.entrada.semColecao }, ...(base.value?.colecoes ?? []).map(c => ({ value: c.id, label: c.nome }))])

const saida = computed(() => {
  if (props.modo === 'gatilho') return props.t.gatilho.saida
  const o = rNo.value.operacao
  return o.startsWith('buscar') ? props.t.noKb.saidaCampos.busca : o === 'ler' ? props.t.noKb.saidaCampos.ler : props.t.noKb.saidaCampos.grava
})
const modificado = computed(() => props.modo === 'no' ? JSON.stringify(rNo.value) !== JSON.stringify(comNome(no.value)) : JSON.stringify(rGatilho.value) !== JSON.stringify(gatilho.value))
</script>

<template>
  <UModal
    v-model:open="aberto"
    :close="{ 'aria-label': t.noKb.fechar }"
    :ui="{ content: 'sm:max-w-2xl overflow-visible', body: 'p-0 sm:p-0', header: 'min-h-0 py-3' }"
  >
    <template #title>
      <span class="flex items-center gap-2">
        <UIcon :name="modo === 'no' ? 'i-lucide-library-big' : 'i-lucide-calendar-x'" class="size-4 text-muted" />
        {{ modo === 'no' ? (rNo.nome || t.noKb.titulo) : t.gatilho.titulo }}
      </span>
    </template>
    <template #description><span class="text-xs text-muted">{{ modo === 'no' ? t.noKb.subtitulo : t.gatilho.subtitulo }}</span></template>

    <template #body>
      <!-- Faixas ENTRADA e SAÍDA (cópia do develop) -->
      <span class="pointer-events-none absolute -left-9 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-primary sm:flex" aria-hidden="true">
        <UIcon name="i-lucide-arrow-right-to-line" class="size-4" /><span class="[writing-mode:vertical-rl] rotate-180">{{ t.noKb.entrada }}</span>
      </span>
      <span class="pointer-events-none absolute -right-9 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-success sm:flex" aria-hidden="true">
        <UIcon name="i-lucide-arrow-right-from-line" class="size-4" /><span class="[writing-mode:vertical-rl]">{{ t.noKb.saida }}</span>
      </span>

      <div class="flex max-h-[68vh] flex-col gap-4 overflow-y-auto px-5 py-4">
        <!-- Nó Base de conhecimento -->
        <template v-if="modo === 'no'">
          <UFormField :label="t.noKb.nomeDoNo" required>
            <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
            <UInput v-model="rNo.nome" class="w-full" />
          </UFormField>
          <UFormField :label="t.noKb.base" required>
            <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
            <USelect v-model="rNo.baseId" :items="opcoesDeBase" class="w-full" />
          </UFormField>
          <UFormField :label="t.noKb.operacao" required>
            <USelect v-model="rNo.operacao" :items="operacoes" class="w-full">
              <template #item-trailing="{ item }">
                <UTooltip :text="(item as any).ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                  <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="(item as any).ajuda" />
                </UTooltip>
              </template>
            </USelect>
          </UFormField>

          <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
            <div :key="rNo.operacao" class="flex flex-col gap-4">
              <template v-if="rNo.operacao === 'buscarCampos'">
                <UFormField :label="t.noKb.filtros" :help="t.noKb.variavelAjuda">
                  <div class="flex flex-col gap-2">
                    <div v-for="(f, i) in rNo.filtros" :key="i" class="flex items-center gap-2">
                      <USelect v-model="f.campo" :items="camposDaBase" class="w-48" :aria-label="t.noKb.campo" />
                      <span class="text-sm text-muted">=</span>
                      <UInput v-model="f.valor" class="flex-1 font-mono text-xs" :aria-label="t.noKb.valor" />
                      <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.noKb.removerFiltro" @click="rNo.filtros.splice(i, 1)" />
                    </div>
                    <UButton :label="t.noKb.adicionarFiltro" icon="i-lucide-plus" color="neutral" variant="outline" size="xs" class="self-start" @click="rNo.filtros.push({ campo: camposDaBase[0]?.value ?? '', valor: '' })" />
                  </div>
                </UFormField>
              </template>
              <template v-if="rNo.operacao === 'buscarSignificado'">
                <UFormField :label="t.noKb.pergunta" :help="t.noKb.variavelAjuda" required>
                  <UTextarea v-model="rNo.pergunta" :placeholder="t.noKb.perguntaPh" :rows="2" autoresize class="w-full font-mono text-xs" />
                </UFormField>
              </template>
              <template v-if="rNo.operacao.startsWith('buscar')">
                <div class="grid gap-4 sm:grid-cols-2">
                  <UFormField :label="t.noKb.limite" :help="t.noKb.limiteAjuda"><UInputNumber v-model="rNo.limite" :min="1" :max="20" class="w-full" /></UFormField>
                  <div class="flex items-end pb-1"><USwitch v-model="rNo.soValidas" :label="t.noKb.soValidas" /></div>
                </div>
              </template>
              <template v-if="rNo.operacao === 'ler' || rNo.operacao === 'atualizar' || rNo.operacao === 'arquivar'">
                <UFormField :label="t.noKb.idDaEntrada" :help="t.noKb.variavelAjuda" required>
                  <UInput v-model="rNo.entradaId" :placeholder="t.noKb.idPh" class="w-full font-mono text-xs" />
                </UFormField>
                <USwitch v-if="rNo.operacao === 'ler'" v-model="rNo.lerAnexos" :label="t.noKb.lerAnexos" />
              </template>
              <template v-if="rNo.operacao === 'criar' || rNo.operacao === 'atualizar'">
                <UFormField :label="t.noKb.tituloCampo" :required="rNo.operacao === 'criar'"><UInput v-model="rNo.titulo" class="w-full font-mono text-xs" /></UFormField>
                <UFormField :label="t.noKb.corpoCampo"><UTextarea v-model="rNo.corpo" :rows="3" autoresize class="w-full font-mono text-xs" /></UFormField>
                <div class="grid gap-4 sm:grid-cols-2">
                  <UFormField v-if="rNo.operacao === 'criar'" :label="t.noKb.colecao"><USelect v-model="rNo.colecaoId" :items="colecoes" class="w-full" /></UFormField>
                  <UFormField :label="t.noKb.statusNovo">
                    <USelect v-model="rNo.statusNovo" :items="[{ value: 'rascunho', label: t.status.rascunho! }, { value: 'publicada', label: t.status.publicada! }]" class="w-full" />
                  </UFormField>
                </div>
              </template>
            </div>
          </Transition>
        </template>

        <!-- Gatilho Entrada da base de conhecimento -->
        <template v-else>
          <UFormField :label="t.gatilho.base" required><USelect v-model="rGatilho.baseId" :items="opcoesDeBase" class="w-full" /></UFormField>
          <UFormField :label="t.gatilho.quando" required>
            <USelect v-model="rGatilho.evento" :items="(['criada', 'atualizada', 'excluida', 'venceu'] as const).map(e => ({ value: e, label: t.gatilho.eventos[e]! }))" class="w-full" />
          </UFormField>
          <UFormField v-if="rGatilho.evento === 'venceu'" :label="t.gatilho.antecedencia">
            <USelect v-model="rGatilho.dias" :items="[0, 7, 15, 30].map(d => ({ value: d, label: d ? t.gatilho.diasAntes(d) : t.gatilho.noDia }))" class="w-full" />
          </UFormField>
          <UFormField :label="t.gatilho.colecoes">
            <USelectMenu v-model="rGatilho.colecoes" :items="(base?.colecoes ?? []).map(c => ({ value: c.id, label: c.nome }))" value-key="value" multiple :placeholder="t.gatilho.todasColecoes" class="w-full" />
          </UFormField>
        </template>

        <div class="flex items-start gap-2 rounded-md border border-success/30 bg-success/5 p-3 text-xs">
          <UIcon name="i-lucide-arrow-right-from-line" class="mt-0.5 size-3.5 shrink-0 text-success" />
          <span><span class="font-semibold tracking-wider text-success">{{ t.noKb.saida }}</span> <code class="text-default">{{ saida }}</code></span>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full items-center gap-2">
        <span v-if="modificado" class="flex items-center gap-1.5 text-sm text-warning"><span class="size-1.5 rounded-full bg-warning" />{{ t.nos.modificado }}</span>
        <UButton class="ml-auto" :label="t.noKb.cancelar" color="neutral" variant="outline" @click="aberto = false" />
        <UButton :label="t.noKb.salvarEFechar" icon="i-lucide-check" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
