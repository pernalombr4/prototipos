<script setup lang="ts">
/**
 * O nó "Criar tarefa rápida" do Spaceflow, com o painel de configuração
 * aberto na seção Classificação.
 *
 * Maquete: o canvas é um resumo do editor do Spaceflow (gatilho, nó e fim),
 * só para situar o painel. O que se avalia é o campo "Pontos da tarefa".
 *
 * PROPOSTA (épico 2): "Como pontuar", com 3 modos.
 * - Regras do workspace: o padrão do nó novo. A tarefa recebe os pontos das
 *   regras salvas nas Tarefas Rápidas, sobre a tarefa e o item ligado.
 * - Regras deste nó: a mesma lista de regras, com os campos vindos das
 *   variáveis do fluxo, inclusive pela relação (Chamado › Cliente › Tier).
 * - Número ou variável: o `task_points` de hoje, sem mudança. Nó que já tem
 *   `task_points` preenchido abre neste modo.
 */
import type { ConfiguracaoDePontuacao } from './mocks'
import type { Textos } from './textos'
import { camposDoFluxo, chamados, regrasDoNoIniciais, valoresDoFluxo } from './mocks'
import { calcular } from './pontuacao'
import { comSinal, rotuloDaParcela } from './rotulos'
import EditorDeRegras from './_EditorDeRegras.vue'

const props = defineProps<{ t: Textos, regrasDoWorkspace: ConfiguracaoDePontuacao, comRegrasDoWorkspace: boolean }>()
const emit = defineEmits<{ verRegras: [] }>()
const toast = useToast()

type Modo = 'workspace' | 'no' | 'numero'
const modo = ref<Modo>('no')
const regrasDoNo = ref<ConfiguracaoDePontuacao>(regrasDoNoIniciais())
const numero = ref('{{trigger.horas_estimadas}}')
const prioridade = ref<'low' | 'normal' | 'high' | 'urgent'>('normal')

const modos = computed(() => (['workspace', 'no', 'numero'] as const)
  .filter(m => m !== 'workspace' || props.comRegrasDoWorkspace)
  .map(m => ({ value: m, label: props.t.no.modos[m], description: props.t.no.modosAjuda[m] })))
watch(() => props.comRegrasDoWorkspace, (v) => { if (!v && modo.value === 'workspace') modo.value = 'no' })

const chamadoDoTeste = ref(chamados[0]!.id)
const opcoesDeChamado = chamados.map(c => ({ label: `${c.referencia} · ${c.titulo}`, value: c.id }))
const teste = computed(() => calcular(regrasDoNo.value, valoresDoFluxo(chamados.find(c => c.id === chamadoDoTeste.value)!)))
const prioridades = computed(() => (['low', 'normal', 'high', 'urgent'] as const).map(p => ({ label: props.t.prioridades[p], value: p })))

const salvando = ref(false)
function salvar() {
  salvando.value = true
  setTimeout(() => {
    salvando.value = false
    toast.add({ title: props.t.no.salvo, icon: 'i-lucide-check', color: 'success' })
  }, 500)
}
</script>

<template>
  <div class="flex min-h-0 flex-1">
    <!-- Canvas resumido (maquete) -->
    <div class="relative hidden min-w-0 flex-1 items-center justify-center bg-[radial-gradient(var(--ui-border)_1px,transparent_1px)] [background-size:16px_16px] md:flex">
      <div class="flex items-center gap-6">
        <div class="w-44 rounded-lg border border-default bg-default p-3 text-xs shadow-sm">
          <p class="flex items-center gap-1.5 font-semibold text-highlighted"><UIcon name="i-lucide-zap" class="size-4 text-warning" />{{ t.no.gatilho }}</p>
          <p class="mt-1 text-muted">{{ t.no.gatilhoDescricao }}</p>
        </div>
        <UIcon name="i-lucide-arrow-right" class="size-5 text-dimmed" />
        <div class="w-48 rounded-lg border-2 border-primary bg-default p-3 text-xs shadow-md">
          <p class="flex items-center gap-1.5 font-semibold text-highlighted"><UIcon name="i-lucide-clipboard-plus" class="size-4 text-primary" />{{ t.no.titulo }}</p>
          <p class="mt-1 text-muted">{{ t.no.nomeDaTarefaValor }}</p>
        </div>
        <UIcon name="i-lucide-arrow-right" class="size-5 text-dimmed" />
        <div class="rounded-full border border-default bg-default px-4 py-2 text-xs text-muted shadow-sm">{{ t.no.fim }}</div>
      </div>
    </div>

    <!-- Painel do nó -->
    <aside class="flex w-full max-w-3xl shrink-0 flex-col border-l border-default bg-default" :aria-label="t.no.titulo">
      <header class="flex items-center gap-2 border-b border-default px-4 py-3">
        <UIcon name="i-lucide-clipboard-plus" class="size-5 text-primary" />
        <h2 class="font-semibold text-highlighted">{{ t.no.titulo }}</h2>
        <UButton :label="t.salvar" size="sm" class="ml-auto" :loading="salvando" @click="salvar" />
      </header>
      <div class="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        <UAccordion
          type="multiple"
          :default-value="['classificacao']"
          :items="[
            { label: t.no.secoes.geral, value: 'geral', slot: 'geral' },
            { label: t.no.secoes.datas, value: 'datas', slot: 'datas' },
            { label: t.no.secoes.classificacao, value: 'classificacao', slot: 'classificacao' },
          ]"
          :ui="{ item: 'border-b border-default', trigger: 'text-sm font-semibold' }"
        >
          <template #geral>
            <UFormField :label="t.no.nomeDaTarefa" class="pb-3"><UInput :model-value="t.no.nomeDaTarefaValor" class="w-full" /></UFormField>
          </template>
          <template #datas>
            <p class="pb-3 text-xs text-muted">{{ t.no.datasMaquete }}</p>
          </template>
          <template #classificacao>
            <div class="space-y-4 pb-4">
              <section class="space-y-3 rounded-lg bg-primary/5 p-3 ring ring-primary/20">
                <p class="text-sm font-medium text-highlighted">{{ t.no.pontosDaTarefa }}</p>
                <URadioGroup v-model="modo" :items="modos" :legend="t.no.comoPontuar" variant="table" :ui="{ fieldset: 'w-full' }" />

                <Transition
                  mode="out-in"
                  enter-active-class="transition duration-200 ease-out"
                  enter-from-class="opacity-0 translate-y-1"
                  leave-active-class="transition duration-100 ease-in"
                  leave-to-class="opacity-0"
                >
                  <div v-if="modo === 'workspace'" key="w" class="flex flex-wrap items-center gap-3 rounded-md bg-default p-3 ring ring-default">
                    <p class="flex-1 text-sm text-toned">{{ t.no.resumoDoWorkspace(regrasDoWorkspace.regras.length, regrasDoWorkspace.base) }}</p>
                    <UButton :label="t.no.verRegras" icon="i-lucide-list-checks" color="neutral" variant="outline" size="sm" @click="emit('verRegras')" />
                  </div>

                  <div v-else-if="modo === 'no'" key="n" class="space-y-4">
                    <p class="text-xs text-muted">{{ t.no.camposDoFluxoAjuda }}</p>
                    <EditorDeRegras v-model="regrasDoNo" :t="t" :campos="camposDoFluxo" />
                    <div class="rounded-lg border border-default bg-default p-3">
                      <UFormField :label="t.no.testarCom">
                        <USelect v-model="chamadoDoTeste" :items="opcoesDeChamado" size="sm" class="w-full" />
                      </UFormField>
                      <p class="mt-2 text-sm" aria-live="polite">
                        <span class="font-semibold text-highlighted">{{ t.pontos(teste.total) }}</span>
                        <span class="text-muted">: {{ t.explica.base }} {{ teste.memoria.base }}<template v-for="(p, i) in teste.memoria.parcelas" :key="i">, {{ rotuloDaParcela(p, t) }} {{ comSinal(p.peso) }}</template><template v-if="teste.memoria.ajuste">. {{ t.no.limitado(teste.memoria.ajuste.de) }}</template></span>
                      </p>
                    </div>
                  </div>

                  <UFormField v-else key="x" :label="t.no.numeroRotulo" :help="t.no.numeroAjuda">
                    <UInput v-model="numero" icon="i-lucide-braces" class="w-full font-mono" />
                  </UFormField>
                </Transition>
              </section>

              <UFormField :label="t.camposDaTarefa.prioridade" :help="t.no.prioridadeAjuda">
                <URadioGroup v-model="prioridade" :items="prioridades" orientation="horizontal" />
              </UFormField>
            </div>
          </template>
        </UAccordion>
      </div>
    </aside>
  </div>
</template>
