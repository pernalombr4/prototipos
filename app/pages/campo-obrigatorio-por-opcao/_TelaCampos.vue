<script setup lang="ts">
/**
 * Configurações › Dados › Categorias › Demandas › Campos, com a gaveta "Campo".
 *
 * CÓPIA do develop (2026-12-03, prints develop-01 a develop-08): o cabeçalho
 * com voltar, o cartão "Campos" com Criar, a tabela, a gaveta com as 6 abas,
 * os 4 campos básicos, "Configuração de Opções" e a "Lista Personalizada"
 * (linhas "01 Rótulo" com engrenagem), e na aba Regras e Condições:
 * Validações Básicas, Valor Inicial, Preservar Dados, Condicionais (Ou e E) e
 * Salvar.
 *
 * PROPOSTA, e só ela:
 *  - rodada 3: "Obrigatório" fica em Validações Básicas, como no develop; com
 *    ele marcado, abre logo abaixo o bloco "Quando é obrigatório"
 *    (`_Obrigatoriedade.vue`), com Sempre ou Só em algumas opções;
 *  - na Lista Personalizada de um campo de opções, o resumo só de leitura
 *    "Exige: <campo>" em cada opção, com link para o campo exigido.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Textos } from './textos'
import { type CampoMock, type Condicao, type Obrigatoriedade, categoria } from './mocks'
import { type Aba, useObrigatorioPorOpcao } from './estado'
import Obrigatoriedade_ from './_Obrigatoriedade.vue'

const props = defineProps<{ t: Textos }>()

const { campos, gaveta, aba, campo, exigidosPor, rotuloDaOpcao, salvarCampo } = useObrigatorioPorOpcao()
const idioma = useIdioma()
const toast = useToast()

const ICONE_DO_TIPO: Record<string, string> = {
  inputText: 'i-lucide-type',
  EnTextArea: 'i-lucide-align-left',
  EnlDropdown: 'i-lucide-square-chevron-down',
  radioButton: 'i-lucide-circle-dot',
  EnPerson: 'i-lucide-user',
  EnlCalendar: 'i-lucide-calendar',
}
const COR_DO_TIPO: Record<string, 'warning' | 'error' | 'info' | 'neutral' | 'primary'> = {
  EnlDropdown: 'warning',
  radioButton: 'error',
  EnPerson: 'info',
}

function condicoesEmTexto(lista: Condicao[]) {
  if (!lista?.length) return '-'
  return lista.map(c => `${campo(c.ref)?.name ?? c.ref} ${props.t.gaveta.operadores[c.op]} ${c.value ?? ''}`.trim()).join('; ')
}

interface Linha extends Record<string, unknown> {
  id: string
  nome: string
  referencia: string
  rotulo: string
  criado: string
  icone: string
  esquema: string
  tipo: string
  ou: string
  e: string
  espaco: string
  ordem: number
  ajuda: string
  instrucao: string
}

const linhas = computed<Linha[]>(() => campos.value.map(c => ({
  id: c.refId,
  nome: c.name,
  referencia: c.refId,
  rotulo: c.name,
  criado: c.criado,
  icone: '',
  esquema: 'Primária',
  tipo: c.tipoNaTela,
  ou: condicoesEmTexto(c.conditionals?.or ?? []),
  e: condicoesEmTexto(c.conditionals?.and ?? []),
  espaco: '-',
  ordem: 0,
  ajuda: '-',
  instrucao: '-',
})))

const colunas = computed<EnTableColumn[]>(() => {
  const c = props.t.telaCampos.colunas
  return [
    { key: 'nome', label: c.nome },
    { key: 'referencia', label: c.referencia },
    { key: 'rotulo', label: c.rotulo },
    { key: 'criado', label: c.criado },
    { key: 'icone', label: c.icone },
    { key: 'esquema', label: c.esquema },
    { key: 'tipo', label: c.tipo },
    { key: 'ou', label: c.ou },
    { key: 'e', label: c.e },
    { key: 'espaco', label: c.espaco },
    { key: 'ordem', label: c.ordem },
    { key: 'ajuda', label: c.ajuda },
    { key: 'instrucao', label: c.instrucao },
  ]
})

function menuDaLinha(l: Linha) {
  return [[
    { label: props.t.telaCampos.editar, icon: 'i-lucide-pencil', onSelect: () => abrir(l.id) },
    { label: props.t.telaCampos.deletar, icon: 'i-lucide-trash', onSelect: () => toast.add({ title: props.t.casca.foraDoPrototipo, icon: 'i-lucide-info', color: 'neutral' }) },
  ]]
}

/* ---------- gaveta ---------- */

const atual = computed(() => campo(gaveta.value))
const aberta = computed({
  get: () => !!gaveta.value,
  set: (v) => { if (!v) gaveta.value = null },
})

/* Rascunho do que a gaveta edita; Salvar grava no estado. */
const rascunho = ref<Obrigatoriedade>({ modo: 'nao' })
const condicionais = ref<CampoMock['conditionals']>()
/* Valores das Validações Básicas na ordem do develop; o rótulo vem do textos.ts. */
const VALIDACOES = ['required', 'email', 'link', 'letras', 'numeros', 'letrasEspaco', 'letrasNumeros', 'mascara', 'unico', 'cpf']
const outrasValidacoes = ref<string[]>([])
/* Escolha guardada ao desmarcar Obrigatório: volta se marcar de novo antes de salvar. */
const guardada = ref<Obrigatoriedade | null>(null)

watch(atual, (c) => {
  if (!c) return
  rascunho.value = structuredClone(toRaw(c.obrigatoriedade))
  condicionais.value = c.conditionals ? structuredClone(toRaw(c.conditionals)) : { or: [], and: [] }
  outrasValidacoes.value = (c.validation ?? []).filter(v => v !== 'required')
  guardada.value = null
}, { immediate: true })

const obrigatorio = computed(() => rascunho.value.modo !== 'nao')

/* "Obrigatório" marcado nas Validações Básicas liga o bloco "Quando é obrigatório". */
const validacoes = computed({
  get: () => VALIDACOES.filter(v => v === 'required' ? obrigatorio.value : outrasValidacoes.value.includes(v)),
  set: (vals: string[]) => {
    outrasValidacoes.value = vals.filter(v => v !== 'required')
    const marcou = vals.includes('required')
    if (marcou && !obrigatorio.value) {
      rascunho.value = guardada.value ?? { modo: 'sempre' }
      guardada.value = null
    }
    else if (!marcou && obrigatorio.value) {
      if (rascunho.value.modo === 'opcoes' && (rascunho.value.valores ?? []).length) {
        guardada.value = rascunho.value
        toast.add({ title: props.t.obrig.saiuObrigatorio, icon: 'i-lucide-info', color: 'neutral' })
      }
      rascunho.value = { modo: 'nao' }
    }
  },
})

const itensValidacao = computed(() => VALIDACOES.map((v, i) => ({
  value: v,
  label: props.t.gaveta.validacoesItens[i]!,
  description: v === 'required' ? props.t.gaveta.validacaoObrigatorioAjuda : undefined,
})))

function rotuloDaValidacao(v: string) {
  return props.t.gaveta.validacoesItens[VALIDACOES.indexOf(v)] ?? v
}

function tirarValidacao(v: string) {
  validacoes.value = validacoes.value.filter(x => x !== v)
}

function abrir(ref: string, a: Aba = '3') {
  gaveta.value = ref
  aba.value = a
}

const completa = computed(() => rascunho.value.modo !== 'opcoes' || ((rascunho.value.valores ?? []).length > 0 && !!rascunho.value.campo))
const salvando = ref(false)

async function salvar() {
  if (!atual.value || !completa.value) return
  salvando.value = true
  await new Promise(r => setTimeout(r, 450))
  salvarCampo(atual.value.refId, {
    obrigatoriedade: rascunho.value,
    validation: validacoes.value,
  })
  salvando.value = false
  toast.add({ title: props.t.gaveta.salvo, icon: 'i-lucide-check', color: 'success' })
}

/* "Ver Condicionais": rola até a seção e pisca a borda. */
const blocoCondicionais = ref<HTMLElement | null>(null)
const piscar = ref(false)
function verCondicionais() {
  blocoCondicionais.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  piscar.value = true
  setTimeout(() => { piscar.value = false }, 1400)
}

/* Resumo só de leitura nas opções do campo de opções aberto. */
function exigeDaOpcao(valor: string) {
  if (!atual.value) return []
  return exigidosPor(atual.value.refId, valor)
}

/* PROPOSTA (decisão 7): a janela da opção, cópia do develop (print develop-08),
 * com o Valor travado depois de salvo, como o Tipo do campo. Hoje o develop
 * deixa editar o Valor, e os itens ficam com o valor antigo. */
const opcaoAberta = ref<{ value: string, label: string } | null>(null)
const rotuloEditado = ref('')
const janelaOpcao = computed({
  get: () => !!opcaoAberta.value,
  set: (v) => { if (!v) opcaoAberta.value = null },
})
function abrirOpcao(o: { value: string, label: string }) {
  opcaoAberta.value = { value: o.value, label: o.label }
  rotuloEditado.value = o.label
}
function salvarOpcao() {
  const o = opcaoAberta.value
  if (!atual.value?.options || !o || !rotuloEditado.value.trim()) return
  salvarCampo(atual.value.refId, {
    options: atual.value.options.map(x => x.value === o.value ? { ...x, label: rotuloEditado.value.trim() } : x),
  })
  toast.add({ title: props.t.gaveta.opcao.salva, icon: 'i-lucide-check', color: 'success' })
  opcaoAberta.value = null
}
</script>

<template>
  <div class="px-6 py-5">
    <!-- Cabeçalho (cópia) -->
    <div class="mb-5 flex items-center gap-3">
      <UButton icon="i-lucide-arrow-left" color="primary" variant="ghost" :aria-label="t.casca.voltar" />
      <h1 class="text-2xl font-bold text-highlighted">{{ categoria.name }}</h1>
    </div>

    <!-- Cartão "Campos" (cópia) -->
    <div class="mb-4 flex flex-col gap-3 rounded-xl border border-default bg-default p-3">
      <div class="flex items-center gap-2">
        <span class="flex size-8 items-center justify-center rounded-md bg-primary/80 text-white">
          <UIcon name="i-lucide-panels-top-left" class="size-4" />
        </span>
        <span class="text-sm font-semibold text-highlighted">{{ t.casca.campos }}</span>
        <UButton :label="t.telaCampos.criar" trailing-icon="i-lucide-plus" size="xs" color="success" variant="soft" />
        <span class="ml-auto flex gap-1">
          <UButton icon="i-lucide-file-down" color="neutral" variant="ghost" size="xs" aria-label="Importar" />
          <UButton icon="i-lucide-settings-2" color="neutral" variant="ghost" size="xs" aria-label="Configurar" />
        </span>
      </div>
      <div class="flex items-center gap-1 border-t border-default pt-2">
        <UButton icon="i-lucide-search" color="neutral" variant="soft" size="xs" aria-label="Buscar" />
        <UButton icon="i-lucide-filter" color="neutral" variant="soft" size="xs" aria-label="Filtrar" />
        <span class="ml-auto flex gap-1">
          <UButton icon="i-lucide-refresh-cw" color="neutral" variant="soft" size="xs" aria-label="Recarregar" />
          <UButton label="ID" trailing-icon="i-lucide-arrow-down" color="neutral" variant="soft" size="xs" />
        </span>
      </div>
    </div>

    <EnTable :columns="colunas" :rows="linhas" :locale="idioma">
      <template #cell-nome="{ row }">
        <button type="button" class="text-left text-sm text-highlighted hover:text-primary hover:underline" @click="abrir((row as Linha).id)">
          {{ (row as Linha).nome }}
        </button>
      </template>
      <template #cell-icone>
        <UIcon name="i-lucide-image" class="size-4 text-muted" />
      </template>
      <template #cell-tipo="{ row }">
        <UBadge
          :label="(row as Linha).tipo"
          :icon="ICONE_DO_TIPO[campo((row as Linha).id)!.type]"
          :color="COR_DO_TIPO[campo((row as Linha).id)!.type] ?? 'neutral'"
          variant="subtle"
          size="sm"
        />
      </template>
      <template #actions="{ row }">
        <UDropdownMenu :items="menuDaLinha(row as Linha)" :content="{ align: 'start' }">
          <UButton icon="i-lucide-chevron-down" color="neutral" variant="soft" size="xs" :aria-label="t.telaCampos.colunas.acoes" />
        </UDropdownMenu>
      </template>
    </EnTable>
    <p class="mt-3 text-center text-xs text-muted">{{ t.telaCampos.mostrando(linhas.length) }}</p>

    <!-- A gaveta "Campo" -->
    <USlideover
      v-model:open="aberta"
      :title="atual ? t.gaveta.titulo(atual.name) : ''"
      side="right"
      :modal="false"
      :dismissible="false"
      :ui="{ content: 'w-full sm:max-w-none sm:w-[max(50vw,48rem)]', body: 'p-0 sm:p-0 pb-24' }"
    >
      <template #body>
        <div v-if="atual" class="flex flex-col">
          <!-- Abas (cópia) -->
          <UTabs
            v-model="aba"
            :items="t.gaveta.abas.map((label, i) => ({ label, value: String(i) }))"
            :content="false"
            variant="link"
            size="sm"
            class="sticky top-0 z-10 border-b border-default bg-default px-4"
          />

          <div v-if="aba !== '0' && aba !== '3'" class="p-6 text-sm text-muted">{{ t.gaveta.abaForaDoPrototipo }}</div>

          <!-- Definição (cópia) + resumo "Exige" nas opções (proposta) -->
          <div v-else-if="aba === '0'" class="flex flex-col gap-5 p-4">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <UFormField :label="t.gaveta.nomeDoCampo" :help="t.gaveta.nomeAjuda" size="sm">
                <UInput :model-value="atual.name" class="w-full" />
              </UFormField>
              <UFormField :label="t.gaveta.referencia" size="sm">
                <UInput :model-value="atual.refId" class="w-full" disabled />
                <template #help>
                  <span class="flex items-center gap-1 text-warning"><UIcon name="i-lucide-triangle-alert" class="size-3.5" />{{ t.gaveta.referenciaAjuda }}</span>
                </template>
              </UFormField>
              <UFormField :label="t.gaveta.rotulo" :help="t.gaveta.rotuloAjuda" size="sm">
                <UInput :model-value="atual.name" class="w-full" />
              </UFormField>
              <UFormField :label="t.gaveta.tipo" size="sm">
                <USelect :model-value="atual.tipoNaTela" :items="[atual.tipoNaTela]" :icon="ICONE_DO_TIPO[atual.type]" class="w-full" />
              </UFormField>
            </div>

            <template v-if="atual.options">
              <section class="flex flex-col gap-3">
                <h3 class="text-sm font-semibold text-highlighted">{{ t.gaveta.configuracaoDeOpcoes }}</h3>
                <div class="grid grid-cols-1 gap-4 rounded-xl border border-default p-4 sm:grid-cols-2">
                  <UFormField :label="t.gaveta.caixaDeBusca" size="sm"><USwitch /></UFormField>
                  <UFormField :label="t.gaveta.editavel" size="sm"><USwitch /></UFormField>
                  <UFormField :label="t.gaveta.origemDaLista" size="sm" class="sm:col-span-2">
                    <USelect :model-value="t.gaveta.listaPersonalizada" :items="[t.gaveta.listaPersonalizada]" class="w-full" />
                  </UFormField>
                </div>
              </section>

              <section class="flex flex-col gap-2">
                <h3 class="text-sm font-semibold text-highlighted">{{ t.gaveta.listaPersonalizada }}</h3>
                <div class="flex gap-2">
                  <UButton :label="t.gaveta.exportar" icon="i-lucide-download" size="xs" color="info" />
                  <UButton :label="t.gaveta.importar" icon="i-lucide-upload" size="xs" color="info" />
                </div>
                <ul class="flex flex-col">
                  <li
                    v-for="(o, i) in atual.options"
                    :key="o.value"
                    class="flex flex-wrap items-center gap-3 rounded-md px-1.5 py-1.5 transition-colors hover:bg-elevated"
                  >
                    <span class="flex size-6 items-center justify-center rounded border border-default bg-elevated text-xs text-toned">{{ String(i + 1).padStart(2, '0') }}</span>
                    <span class="text-sm text-highlighted">{{ o.label }}</span>
                    <!-- PROPOSTA: resumo só de leitura -->
                    <span v-if="exigeDaOpcao(o.value).length" class="flex flex-wrap items-center gap-1">
                      <span class="text-xs text-muted">{{ t.gaveta.exige }}</span>
                      <UTooltip v-for="c in exigeDaOpcao(o.value)" :key="c.refId" :text="t.gaveta.exigeAjuda">
                        <UButton
                          :label="c.name"
                          icon="i-lucide-clipboard-pen"
                          size="xs"
                          color="primary"
                          variant="subtle"
                          class="transition-transform hover:-translate-y-0.5"
                          @click="abrir(c.refId)"
                        />
                      </UTooltip>
                    </span>
                    <UButton icon="i-lucide-settings" color="neutral" variant="ghost" size="xs" class="ml-auto" :aria-label="t.gaveta.opcao.configurar" @click="abrirOpcao(o)" />
                  </li>
                </ul>
                <UButton :label="t.gaveta.adicionar" color="neutral" variant="soft" size="xs" class="self-start" />
                <p class="flex items-start gap-1.5 text-xs text-muted">
                  <UIcon name="i-lucide-info" class="mt-0.5 size-3.5 shrink-0" />
                  {{ t.gaveta.listaAjuda }}
                </p>
              </section>
            </template>

            <UButton :label="t.gaveta.salvar" color="success" block />
          </div>

          <!-- Regras e Condições -->
          <div v-else class="flex flex-col gap-5 p-4">
            <!-- Cópia do develop: lista múltipla com "Obrigatório" em 1º e as etiquetas com X -->
            <UFormField :label="t.gaveta.validacoesBasicas" :help="t.gaveta.validacoesAjuda" size="sm">
              <USelectMenu
                v-model="validacoes"
                :items="itensValidacao"
                value-key="value"
                multiple
                :search-input="false"
                :placeholder="t.gaveta.porFavorSelecione"
                class="w-full"
              >
                <template #default="{ modelValue }">
                  <span v-if="(modelValue as string[] | undefined)?.length" class="flex flex-wrap gap-1">
                    <UBadge
                      v-for="v in (modelValue as string[])"
                      :key="v"
                      color="neutral"
                      variant="outline"
                      size="md"
                    >
                      {{ rotuloDaValidacao(v) }}
                      <span
                        role="button"
                        :aria-label="`${t.gaveta.removerValidacao}: ${rotuloDaValidacao(v)}`"
                        class="ml-0.5 inline-flex text-muted hover:text-highlighted"
                        @pointerdown.stop.prevent
                        @click.stop.prevent="tirarValidacao(v)"
                      ><UIcon name="i-lucide-x" class="size-3.5" /></span>
                    </UBadge>
                  </span>
                  <span v-else class="text-dimmed">{{ t.gaveta.porFavorSelecione }}</span>
                </template>
              </USelectMenu>
            </UFormField>

            <!-- PROPOSTA: só com "Obrigatório" marcado -->
            <Transition
              enter-active-class="transition duration-200 ease-out"
              enter-from-class="opacity-0 -translate-y-1"
              leave-active-class="transition duration-150 ease-in"
              leave-to-class="opacity-0 -translate-y-1"
            >
              <Obrigatoriedade_
                v-if="obrigatorio"
                v-model="rascunho"
                :t="t"
                :campo="atual"
                :condicionais="condicionais"
                @ver-condicionais="verCondicionais"
              />
            </Transition>
            <UFormField :label="t.gaveta.valorInicial" size="sm">
              <UInput :placeholder="t.gaveta.porFavorDigite" class="w-full" />
            </UFormField>
            <UFormField :label="t.gaveta.preservarDados" size="sm">
              <USwitch />
            </UFormField>

            <section
              ref="blocoCondicionais"
              class="flex flex-col gap-4 rounded-xl border p-4 transition-colors duration-300"
              :class="piscar ? 'border-warning bg-warning/10' : 'border-default'"
            >
              <h3 class="text-sm font-semibold text-highlighted">{{ t.gaveta.condicionais }}</h3>
              <div v-for="grupo in (['or', 'and'] as const)" :key="grupo" class="flex flex-col gap-2">
                <p class="text-sm font-medium text-highlighted">{{ grupo === 'or' ? t.gaveta.ouCondicionais : t.gaveta.eCondicionais }}</p>
                <div
                  v-for="(c, i) in condicionais?.[grupo] ?? []"
                  :key="i"
                  class="flex items-center gap-2 rounded-md border border-default bg-elevated/50 px-3 py-2 text-sm"
                >
                  <UIcon name="i-lucide-eye" class="size-4 text-muted" />
                  <span class="text-highlighted">{{ campo(c.ref)?.name ?? c.ref }}</span>
                  <span class="text-toned">{{ t.gaveta.operadores[c.op] }}</span>
                  <code class="rounded bg-accented px-1.5 text-xs text-default">{{ c.value }}</code>
                  <span v-if="c.ref && c.value && rotuloDaOpcao(c.ref, c.value)" class="text-xs text-toned">({{ rotuloDaOpcao(c.ref, c.value) }})</span>
                </div>
                <UButton :label="t.gaveta.adicionar" color="success" variant="soft" size="xs" class="self-center" />
              </div>
            </section>

            <UTooltip :text="t.obrig.semOpcao" :disabled="completa">
              <UButton
                :label="t.gaveta.salvar"
                color="success"
                block
                :loading="salvando"
                :disabled="!completa"
                @click="salvar"
              />
            </UTooltip>
          </div>
        </div>
      </template>
    </USlideover>

    <!-- PROPOSTA: janela da opção com o Valor travado (decisão 7) -->
    <UModal v-model:open="janelaOpcao" :title="t.gaveta.opcao.definicao">
      <template #body>
        <div v-if="opcaoAberta" class="flex flex-col gap-4">
          <UFormField :label="t.gaveta.opcao.rotulo" required>
            <UInput v-model="rotuloEditado" class="w-full" autofocus />
          </UFormField>
          <UFormField :label="t.gaveta.opcao.valor" :help="t.gaveta.opcao.valorTravado" required>
            <UInput :model-value="opcaoAberta.value" class="w-full" disabled trailing-icon="i-lucide-lock" />
          </UFormField>
          <p class="text-xs text-toned">{{ t.gaveta.opcao.resto }}</p>
        </div>
      </template>
      <template #footer>
        <UButton :label="t.gaveta.salvar" color="success" block :disabled="!rotuloEditado.trim()" @click="salvarOpcao" />
      </template>
    </UModal>
  </div>
</template>
