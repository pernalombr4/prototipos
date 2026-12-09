<script setup lang="ts">
/**
 * O modal de configuração do nó "Gerar documento". PROPOSTA inteira.
 *
 * A moldura é a do develop (cabeçalho, rodapé com "Modificado", Cancelar e Salvar e fechar, e as faixas ENTRADA e
 * SAÍDA dos lados). O corpo tem as seções na ordem da configuração (rodada 3):
 *  1. Geral: nome do nó;
 *  2. Documento: formato, origem filtrada pelo formato e os campos da origem;
 *  3. Arquivo gerado: nome com variáveis; o arquivo fica guardado no workspace e sai na variável (rodada 12);
 *  4. Juntar documentos (só PDF);
 *  5. Execução: Automático ou Manual, com a revisão logo abaixo;
 *  6. Chancela (só PDF): a seção do PR do nó de Assinatura, com o tipo em dropdown em vez de cartões.
 * O formulário não tem teste nem prévia do documento (rodada 5).
 *
 * Rodada 9: o modelo e a chancela seguem a mesma regra de escolha: fixo, por variável (o valor é o nome do modelo ou
 * da chancela) ou escolhido por quem revisa (só no Manual). A chancela vem do cadastro do workspace, em vez do upload
 * no nó, e ganha a opção de páginas: todas ou somente a última.
 */
import type { ConfiguracaoDoDocumento, Variavel } from './mocks'
import { camposDeContratos, chancelaPorId, chancelaPorNome, chancelasDoWorkspace, itens, modeloPorNome, modelosDeContratos, nomeDaVariavel, pessoas, preencherNome } from './mocks'
import type { Textos } from './textos'
import { chancelaLigada, errosDe, modeloDe, origensPermitidas, quantasSaidas, valorDaVariavel } from './documento'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import Chancela from './_Chancela.vue'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import ExemploDaVariavel from './_ExemploDaVariavel.vue'
import FiltrosDeItens from './_FiltrosDeItens.vue'

const props = defineProps<{
  t: Textos
  variaveis: Variavel[]
  /** A categoria não tem nenhum Template de Documentos (estado do andaime). */
  semModelo?: boolean
  validarAoAbrir?: boolean
}>()

const aberto = defineModel<boolean>('open', { required: true })
const config = defineModel<ConfiguracaoDoDocumento>('config', { required: true })
const emit = defineEmits<{ salvo: [], gerenciarChancelas: [] }>()

const toast = useToast()
const p = computed(() => props.t.proposta)
const ch = computed(() => props.t.chancela)
const r9 = computed(() => props.t.r9)

/* ---------- rascunho ---------- */

function copiar(c: ConfiguracaoDoDocumento): ConfiguracaoDoDocumento {
  return JSON.parse(JSON.stringify(toRaw(c)))
}
const rascunho = ref<ConfiguracaoDoDocumento>(copiar(config.value))
const tentouSalvar = ref(false)
const salvando = ref(false)

watch(aberto, (v) => {
  if (!v) return
  rascunho.value = copiar(config.value)
  tentouSalvar.value = !!props.validarAoAbrir
}, { immediate: true })

const modificado = computed(() => JSON.stringify(rascunho.value) !== JSON.stringify(config.value))
const erros = computed(() => tentouSalvar.value ? errosDe(rascunho.value) : [])
const erro = (campo: string, texto: string) => erros.value.includes(campo as never) ? texto : undefined

function salvar() {
  tentouSalvar.value = true
  if (errosDe(rascunho.value).length) {
    nextTick(() => document.querySelector('[data-erro="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
    return
  }
  salvando.value = true
  setTimeout(() => {
    config.value = copiar(rascunho.value)
    salvando.value = false
    aberto.value = false
    emit('salvo')
    toast.add({ title: p.value.salvo, icon: 'i-lucide-circle-check', color: 'success' })
  }, 450)
}

/* ---------- opções ---------- */

const modos = computed(() => (['automatic', 'manual'] as const).map(v => ({ value: v, label: p.value.modo.opcoes[v].label, ajuda: p.value.modo.opcoes[v].ajuda })))
const origens = computed(() => origensPermitidas(rascunho.value.format).map(v => ({ value: v, label: p.value.origem.opcoes[v].label, ajuda: p.value.origem.opcoes[v].ajuda })))
const modelos = computed(() => props.semModelo
  ? []
  : modelosDeContratos.map(m => ({ value: m.id, label: m.nome })))

const formatos = computed(() => (['pdf', 'docx', 'xlsx'] as const)
  .map(f => ({ value: f, label: p.value.formato.opcoes[f].label, ajuda: p.value.formato.opcoes[f].ajuda })))

/**
 * O formato vem primeiro (rodada 3). Trocou o formato: a origem que não serve sai, ou entra sozinha quando só uma
 * serve, como a tabela de itens no XLSX (rodada 4).
 */
watch(() => rascunho.value.format, (f) => {
  const c = rascunho.value
  const ok = origensPermitidas(f)
  if (!c.source || !ok.includes(c.source)) c.source = ok.length === 1 ? ok[0]! : null
})

const ajudaDaOrigem = computed(() => rascunho.value.format
  ? p.value.origem.porFormato[rascunho.value.format]
  : p.value.origem.semFormato)

const colunas = computed(() => camposDeContratos.filter(c => c.tipo !== 'attachment').map(c => ({ value: c.slug, label: c.nome })))
const escopos = computed(() => (['all', 'some'] as const).map(v => ({ value: v, label: p.value.tabela.escopo[v].label, ajuda: p.value.tabela.escopo[v].ajuda })))

/* Rodada 9: fixo, por variável ou escolhido por quem revisa; a escolha na revisão só existe no modo Manual. */
const soManual = computed(() => rascunho.value.mode !== 'manual')
const escolhasDoModelo = computed(() => (['fixed', 'variable', 'reviewer_choice'] as const).map(v => ({
  value: v,
  label: v === 'reviewer_choice' && soManual.value ? `${r9.value.modelo.opcoes[v].label} (${r9.value.modelo.soManual})` : r9.value.modelo.opcoes[v].label,
  ajuda: r9.value.modelo.opcoes[v].ajuda,
  disabled: v === 'reviewer_choice' && soManual.value,
})))
const tiposDeChancela = computed(() => [
  { value: 'workspace', label: r9.value.chancela.tipos.workspace.label, ajuda: r9.value.chancela.tipos.workspace.ajuda },
  { value: 'variable', label: r9.value.chancela.tipos.variable.label, ajuda: r9.value.chancela.tipos.variable.ajuda },
  { value: 'user', label: ch.value.tipos.user.label, ajuda: rascunho.value.mode === 'manual' ? ch.value.tipos.user.ajudaRevisao : ch.value.tipos.user.ajudaAutomatico },
  {
    value: 'reviewer_choice',
    label: soManual.value ? `${r9.value.chancela.tipos.reviewer_choice.label} (${r9.value.modelo.soManual})` : r9.value.chancela.tipos.reviewer_choice.label,
    ajuda: r9.value.chancela.tipos.reviewer_choice.ajuda,
    disabled: soManual.value,
  },
])
/** Voltou para o Automático: a escolha na revisão deixa de existir. */
watch(() => rascunho.value.mode, (m) => {
  if (m === 'manual') return
  if (rascunho.value.template_mode === 'reviewer_choice') rascunho.value.template_mode = 'fixed'
  if (rascunho.value.seal.type === 'reviewer_choice') rascunho.value.seal.type = 'workspace'
})
const opcoesDeModelo = computed(() => modelosDeContratos.map(m => ({ value: m.id, label: m.nome })))
const opcoesDeChancela = computed(() => chancelasDoWorkspace.value.map(c => ({ value: c.id, label: c.nome, ajuda: c.descricao })))
const chancelaEscolhida = computed(() => chancelaPorId(rascunho.value.seal.seal_id))
const paginasDaChancela = computed(() => (['all', 'last'] as const).map(v => ({ value: v, label: r9.value.chancela.paginasOpcoes[v].label, ajuda: r9.value.chancela.paginasOpcoes[v].ajuda })))

/** O que a variável dá nos 3 primeiros itens: o leitor vê a regra funcionando antes de salvar. */
function exemploDa(variavel: string, achar: (nome: string | null) => { nome: string } | null) {
  if (!variavel.trim()) return []
  return itens.slice(0, 3).map((i) => {
    const valor = valorDaVariavel(variavel, i)
    return { ref: i.reference, valor: valor ?? '', achou: !!achar(valor) }
  })
}
const exemploDoModelo = computed(() => exemploDa(rascunho.value.template_variable, modeloPorNome))
const exemploDaChancela = computed(() => exemploDa(rascunho.value.seal.variable, chancelaPorNome))

const erroDoModelo = computed(() => {
  const m = rascunho.value.template_mode
  return m === 'variable' ? r9.value.erros.modeloVariavel : m === 'reviewer_choice' ? r9.value.erros.modeloOpcoes : p.value.erros.modelo
})
const erroDaChancela = computed(() => {
  const tipo = rascunho.value.seal.type
  return tipo === 'variable' ? r9.value.erros.chancelaVariavel : tipo === 'reviewer_choice' ? r9.value.erros.chancelaOpcoes : r9.value.erros.chancela
})
const posicoes = computed(() => (['top_left', 'top_center', 'top_right', 'bottom_left', 'bottom_center', 'bottom_right'] as const).map(v => ({ value: v, label: ch.value.posicoes[v] })))
const tamanhos = computed(() => (['automatic', 'personalized'] as const).map(v => ({ value: v, label: ch.value.tamanhos[v] })))

const pedeChancelaDeQuemRevisa = computed(() => chancelaLigada(rascunho.value) && rascunho.value.seal.type === 'user')
const responsaveis = computed(() => pessoas.map(pe => ({
  value: pe.id,
  label: pe.custom_seal || !pedeChancelaDeQuemRevisa.value ? pe.nome : `${pe.nome} (${p.value.revisao.semChancela})`,
})))
const unidadesDoPrazo = computed(() => (['hour', 'day'] as const).map(v => ({ value: v, label: p.value.revisao.unidades[v] })))
const opcoesDoVencimento = computed(() => (['keep_open', 'timeout_output', 'reject'] as const)
  .map(v => ({ value: v, label: p.value.revisao.opcoesVencer[v].label, ajuda: p.value.revisao.opcoesVencer[v].ajuda })))

/* ---------- o que aparece ---------- */

const modelo = computed(() => modeloDe(rascunho.value))
const variaveisQueFaltam = computed(() => modelo.value?.variaveis.filter(v => !v.resolve) ?? [])
const ehPdf = computed(() => rascunho.value.format === 'pdf')
const editarDisponivel = computed(() => rascunho.value.source === 'file' || (rascunho.value.source === 'template' && !!modelo.value))
const revisorSemChancela = computed(() => {
  const c = rascunho.value
  if (c.mode !== 'manual' || !chancelaLigada(c) || c.seal.type !== 'user' || c.review.assignee_variable) return null
  const pe = pessoas.find(x => x.id === c.review.assignee)
  return pe && !pe.custom_seal ? pe.nome : null
})
const exemploDoNome = computed(() => rascunho.value.file_name.trim() && rascunho.value.format
  ? `${preencherNome(rascunho.value.file_name, itens[0]!)}.${rascunho.value.format}`
  : '')

/* ---------- arrastar variável ---------- */

const painel = ref<'nenhum' | 'entrada' | 'saida'>('nenhum')
const filtro = ref('')
const variaveisFiltradas = computed(() => {
  const f = filtro.value.trim().toLowerCase()
  return props.variaveis.filter(v => !f || v.nome.toLowerCase().includes(f) || v.chave.includes(f))
})

function arrastar(e: DragEvent, v: Variavel) {
  e.dataTransfer?.setData('application/json', JSON.stringify({ key: v.chave, label: v.nome, meta: { dataType: v.tipo } }))
  e.dataTransfer?.setData('text/plain', v.chave)
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'copy'
}

/** Soltar no campo: troca o valor (item, arquivo, anexos) ou junta ao texto (nome do arquivo). */
function soltar(e: DragEvent, alvo: 'item' | 'arquivo' | 'anexos' | 'nome' | 'responsavel' | 'modelo' | 'chancela') {
  const chave = e.dataTransfer?.getData('text/plain') ?? ''
  if (!chave) return
  const c = rascunho.value
  if (alvo === 'item') c.item_source = chave
  if (alvo === 'arquivo') c.file_source = chave
  if (alvo === 'anexos') c.merge.sources = chave
  if (alvo === 'nome') c.file_name = `${c.file_name.trim()} ${chave}`.trim()
  if (alvo === 'responsavel') c.review.assignee_variable = chave
  if (alvo === 'modelo') c.template_variable = chave
  if (alvo === 'chancela') c.seal.variable = chave
}

/* ---------- saídas ---------- */

const variaveisDeSaida = computed(() => {
  const s = p.value.saidas
  const lista = [
    { chave: 'file', nome: s.arquivo, tipo: 'File', grupo: s.todas },
    { chave: 'file.id', nome: s.propriedades.id, tipo: 'Prop', grupo: s.todas },
    { chave: 'file.name', nome: s.propriedades.name, tipo: 'Prop', grupo: s.todas },
    { chave: 'file.url', nome: s.propriedades.url, tipo: 'Prop', grupo: s.todas },
    { chave: 'file.mime', nome: s.propriedades.mime, tipo: 'Prop', grupo: s.todas },
    { chave: 'file_name', nome: s.nome, tipo: 'String', grupo: s.todas },
    { chave: 'format', nome: s.formato, tipo: 'String', grupo: s.todas },
  ]
  if (rascunho.value.mode === 'manual') {
    lista.push(
      { chave: 'decision', nome: s.decisao, tipo: 'String', grupo: s.soRevisao },
      { chave: 'rejection_reason', nome: s.motivo, tipo: 'String', grupo: s.soRevisao },
      { chave: 'reviewed_by', nome: s.revisadoPor, tipo: 'Member', grupo: s.soRevisao },
      { chave: 'decided_at', nome: s.decididoEm, tipo: 'Date', grupo: s.soRevisao },
    )
    if (chancelaLigada(rascunho.value)) lista.push({ chave: 'sealed_at', nome: s.chanceladoEm, tipo: 'Date', grupo: s.soRevisao })
  }
  return lista
})
const nomesDasSaidas = computed(() => {
  const n = props.t.nos.saidas
  const q = quantasSaidas(rascunho.value)
  if (q === 1) return []
  return q === 3 ? [n.aprovado, n.recusado, n.prazo] : [n.aprovado, n.recusado]
})
</script>

<template>
  <UModal
    v-model:open="aberto"
    :dismissible="!modificado"
    :ui="{ content: 'max-w-none w-auto bg-transparent shadow-none ring-0 divide-y-0 overflow-visible' }"
  >
    <template #content>
      <div class="flex items-center">
        <div class="relative z-10 flex max-h-[min(90dvh,860px)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-default bg-default shadow-xl sm:w-[680px]">
          <!-- Cabeçalho (moldura do develop) -->
          <div class="flex items-center gap-2 border-b border-default px-5 py-4">
            <UIcon name="i-lucide-file-text" class="size-4 text-muted" />
            <h2 class="flex-1 text-base font-semibold text-highlighted">{{ t.paleta.noProposto.titulo }}</h2>
            <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="t.modal.fechar" @click="aberto = false" />
          </div>

          <!-- Corpo -->
          <div class="min-h-0 flex-1 space-y-7 overflow-y-auto px-5 py-5">
            <!-- 1. Geral -->
            <section class="space-y-4">
              <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ p.secoes.geral }}</h3>
              <UFormField :label="t.modal.nomeDoNo">
                <template #hint>
                  <UTooltip :text="t.modal.ajudaNome"><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></UTooltip>
                </template>
                <UInput v-model="rascunho.label" :placeholder="t.paleta.noProposto.titulo" class="w-full" />
              </UFormField>
            </section>

            <USeparator />

            <!-- 2. Documento: o formato vem primeiro e filtra a origem e o modelo (rodada 3) -->
            <section class="space-y-4">
              <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ p.secoes.documento }}</h3>
              <UFormField :label="p.formato.label" :help="p.formato.instrucao" :error="erro('formato', p.erros.formato)" :data-erro="!!erro('formato', 'x')" required>
                <template #hint><AjudaDoCampo :texto="p.ajudas.formato" /></template>
                <SelecaoComAjuda v-model="rascunho.format" :items="formatos" :placeholder="p.formato.placeholder" :rotulo-da-ajuda="p.ajudaDaOpcao" :invalido="!!erro('formato', 'x')" />
              </UFormField>
              <UFormField :label="p.origem.label" :help="ajudaDaOrigem" :error="erro('origem', p.erros.origem)" :data-erro="!!erro('origem', 'x')" required>
                <template #hint><AjudaDoCampo :texto="p.ajudas.origem" /></template>
                <SelecaoComAjuda v-model="rascunho.source" :items="origens" :placeholder="p.origem.placeholder" :rotulo-da-ajuda="p.ajudaDaOpcao" :disabled="origens.length <= 1" :invalido="!!erro('origem', 'x')" />
              </UFormField>

              <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                <!-- Modelo da categoria -->
                <div v-if="rascunho.source === 'template'" key="modelo" class="space-y-4">
                  <div v-if="semModelo" class="rounded-lg border border-dashed border-default p-4 text-center">
                    <UIcon name="i-lucide-file-x" class="mx-auto size-6 text-muted" />
                    <p class="mt-2 text-sm font-medium text-highlighted">{{ p.modelo.semModelo }}</p>
                    <p class="mt-1 text-xs text-muted">{{ p.modelo.semModeloDescricao }}</p>
                    <UButton class="mt-3" :label="p.modelo.criarModelo" icon="i-lucide-external-link" color="neutral" variant="outline" size="sm" />
                    <p v-if="erro('modelo', 'x')" class="mt-2 text-xs text-error" data-erro="true">{{ p.erros.modelo }}</p>
                  </div>
                  <template v-else>
                    <!-- Rodada 9: como escolher o modelo, com a mesma regra da chancela -->
                    <UFormField :label="r9.modelo.escolha">
                      <SelecaoComAjuda v-model="rascunho.template_mode" :items="escolhasDoModelo" :rotulo-da-ajuda="p.ajudaDaOpcao" />
                    </UFormField>
                    <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                      <UFormField v-if="rascunho.template_mode === 'fixed'" key="fixo" :label="p.modelo.label" :help="p.modelo.instrucao" :error="erro('modelo', erroDoModelo)" :data-erro="!!erro('modelo', 'x')" required>
                        <template #hint><AjudaDoCampo :texto="p.ajudas.modelo" /></template>
                        <div class="flex gap-2">
                          <SelecaoComAjuda v-model="rascunho.template_id" :items="modelos" :placeholder="p.modelo.placeholder" :rotulo-da-ajuda="p.ajudaDaOpcao" :invalido="!!erro('modelo', 'x')" />
                          <UTooltip :text="p.modelo.abrir">
                            <UButton icon="i-lucide-external-link" color="neutral" variant="outline" :disabled="!modelo" :aria-label="p.modelo.abrir" />
                          </UTooltip>
                        </div>
                      </UFormField>
                      <div v-else-if="rascunho.template_mode === 'variable'" key="variavel" class="space-y-3">
                        <UFormField :label="r9.modelo.variavel" :help="r9.modelo.variavelInstrucao" :error="erro('modelo', erroDoModelo)" :data-erro="!!erro('modelo', 'x')" required>
                          <UInput v-model="rascunho.template_variable" :placeholder="r9.modelo.variavelPlaceholder" icon="i-lucide-braces" class="w-full font-mono" :ui="{ base: 'text-xs' }" @drop.prevent="soltar($event, 'modelo')" @dragover.prevent>
                            <template #trailing>
                              <UBadge v-if="nomeDaVariavel(rascunho.template_variable)" color="primary" variant="subtle" size="sm">{{ nomeDaVariavel(rascunho.template_variable) }}</UBadge>
                            </template>
                          </UInput>
                        </UFormField>
                        <ExemploDaVariavel v-if="exemploDoModelo.length" :titulo="r9.modelo.exemplo" :linhas="exemploDoModelo" :nao-achou="r9.modelo.naoEncontrado" />
                        <p class="flex items-start gap-2 text-xs text-muted"><UIcon name="i-lucide-info" class="mt-0.5 size-3.5 shrink-0" />{{ r9.modelo.avisoVariavel }} {{ r9.modelo.variaveisNaExecucao }}</p>
                      </div>
                      <UFormField v-else key="revisao" :label="r9.modelo.opcoesLabel" :help="r9.modelo.opcoesInstrucao" :error="erro('modelo', erroDoModelo)" :data-erro="!!erro('modelo', 'x')" required>
                        <USelectMenu v-model="rascunho.template_options" :items="opcoesDeModelo" value-key="value" multiple :placeholder="r9.modelo.opcoesPlaceholder" class="w-full" />
                      </UFormField>
                    </Transition>
                  </template>

                  <!-- Variáveis do modelo: o que resolve e o que não existe na categoria -->
                  <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
                    <div v-if="modelo" class="rounded-lg border border-default bg-elevated/40 p-3">
                      <p class="mb-2 flex items-center gap-2 text-xs font-medium text-toned">
                        <UIcon name="i-lucide-braces" class="size-3.5" />
                        {{ p.modelo.variaveis }}
                        <span class="ml-auto font-normal text-muted">{{ p.modelo.encontradas(modelo.variaveis.length - variaveisQueFaltam.length, modelo.variaveis.length) }}</span>
                      </p>
                      <div class="flex flex-wrap gap-1.5">
                        <template v-for="v in modelo.variaveis" :key="v.chave">
                          <UBadge v-if="v.resolve" color="neutral" variant="subtle" size="sm" class="font-mono" icon="i-lucide-check">{{ v.chave }}</UBadge>
                          <UTooltip v-else :text="p.modelo.naoExiste" :ui="{ content: 'h-auto max-w-64 py-1.5', text: 'whitespace-normal' }">
                            <UBadge color="warning" variant="subtle" size="sm" class="font-mono" icon="i-lucide-triangle-alert">{{ v.chave }}</UBadge>
                          </UTooltip>
                        </template>
                      </div>
                      <p v-if="variaveisQueFaltam.length" class="mt-2 text-xs text-warning">{{ p.modelo.avisoNaoExiste(variaveisQueFaltam.length) }}</p>
                    </div>
                  </Transition>

                  <UFormField :label="p.item.label" :help="p.item.instrucao">
                    <template #hint><AjudaDoCampo :texto="p.ajudas.item" /></template>
                    <UInput v-model="rascunho.item_source" icon="i-lucide-braces" class="w-full font-mono" :ui="{ base: 'text-xs' }" @drop.prevent="soltar($event, 'item')" @dragover.prevent>
                      <template #trailing>
                        <UBadge v-if="nomeDaVariavel(rascunho.item_source)" color="primary" variant="subtle" size="sm">{{ nomeDaVariavel(rascunho.item_source) }} {{ t.modal.gatilho }}</UBadge>
                      </template>
                    </UInput>
                  </UFormField>
                </div>

                <!-- Tabela de itens -->
                <div v-else-if="rascunho.source === 'item_list'" key="tabela" class="space-y-4">
                  <div class="grid gap-4 sm:grid-cols-2">
                    <UFormField :label="p.tabela.categoria">
                      <template #hint><AjudaDoCampo :texto="p.ajudas.categoria" /></template>
                      <USelect :model-value="'contratos'" :items="[{ value: 'contratos', label: t.categoria }]" class="w-full" />
                    </UFormField>
                    <UFormField :label="p.tabela.itens">
                      <template #hint><AjudaDoCampo :texto="p.ajudas.itens" /></template>
                      <SelecaoComAjuda v-model="rascunho.item_list.scope" :items="escopos" :rotulo-da-ajuda="p.ajudaDaOpcao" />
                    </UFormField>
                  </div>
                  <!-- Alguns itens: os filtros da tela de itens da categoria (rodada 6) -->
                  <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                    <UFormField
                      v-if="rascunho.item_list.scope === 'some'"
                      :help="p.filtros.regra"
                      :error="erro('filtros', p.erros.filtros)"
                      :data-erro="!!erro('filtros', 'x')"
                    >
                      <FiltrosDeItens v-model="rascunho.item_list.filters" :textos="p.filtros" :invalido="!!erro('filtros', 'x')" />
                    </UFormField>
                  </Transition>
                  <UFormField :label="p.tabela.colunas" :help="p.tabela.colunasInstrucao" :error="erro('colunas', p.erros.colunas)" :data-erro="!!erro('colunas', 'x')" required>
                    <template #hint><AjudaDoCampo :texto="p.ajudas.colunas" /></template>
                    <USelectMenu v-model="rascunho.item_list.columns" :items="colunas" value-key="value" multiple :placeholder="p.tabela.colunasPlaceholder" class="w-full">
                      <!-- Como a lista de seleção múltipla dos formulários do produto: Limpar e Selecionar todos no rodapé -->
                      <template #content-bottom>
                        <div class="flex items-center justify-between gap-2 border-t border-default p-1.5">
                          <span class="pl-1.5 text-xs text-muted">{{ p.tabela.selecionadas(rascunho.item_list.columns.length, colunas.length) }}</span>
                          <div class="flex gap-1">
                            <UButton :label="p.tabela.limpar" icon="i-lucide-x" size="xs" color="neutral" variant="ghost" :disabled="!rascunho.item_list.columns.length" @click="rascunho.item_list.columns = []" />
                            <UButton :label="p.tabela.selecionarTodos" icon="i-lucide-check-check" size="xs" color="neutral" variant="outline" :disabled="rascunho.item_list.columns.length === colunas.length" @click="rascunho.item_list.columns = colunas.map(c => c.value)" />
                          </div>
                        </div>
                      </template>
                    </USelectMenu>
                  </UFormField>
                  <UFormField :label="p.tabela.ordenar">
                    <template #hint><AjudaDoCampo :texto="p.ajudas.ordenar" /></template>
                    <USelect v-model="rascunho.item_list.sort" :items="colunas" class="w-full" />
                  </UFormField>
                </div>

                <!-- Arquivo que já existe -->
                <div v-else-if="rascunho.source === 'file'" key="arquivo">
                  <UFormField :label="p.arquivoDeOrigem.label" :help="p.arquivoDeOrigem.instrucao" :error="erro('arquivo', p.erros.arquivo)" :data-erro="!!erro('arquivo', 'x')" required>
                    <template #hint><AjudaDoCampo :texto="p.ajudas.arquivo" /></template>
                    <UInput
                      v-model="rascunho.file_source"
                      icon="i-lucide-braces"
                      :placeholder="p.arquivoDeOrigem.placeholder"
                      class="w-full font-mono"
                      :ui="{ base: 'text-xs' }"
                      @drop.prevent="soltar($event, 'arquivo')"
                      @dragover.prevent
                    >
                      <template #trailing>
                        <UBadge v-if="nomeDaVariavel(rascunho.file_source)" color="primary" variant="subtle" size="sm">{{ nomeDaVariavel(rascunho.file_source) }}</UBadge>
                      </template>
                    </UInput>
                  </UFormField>
                </div>
              </Transition>
            </section>

            <USeparator />

            <!-- 3. Arquivo gerado: o nome; o arquivo fica no workspace e o CRUD grava no item (rodada 12) -->
            <section class="space-y-4">
              <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ p.secoes.arquivo }}</h3>
              <UFormField :label="p.nome.label" :help="p.nome.instrucao" :error="erro('nome', p.erros.nome)" :data-erro="!!erro('nome', 'x')" required>
                <template #hint><AjudaDoCampo :texto="p.ajudas.nome" /></template>
                <UInput
                  v-model="rascunho.file_name"
                  :placeholder="p.nome.placeholder"
                  class="w-full"
                  :ui="{ base: 'text-xs font-mono' }"
                  @drop.prevent="soltar($event, 'nome')"
                  @dragover.prevent
                >
                  <template #trailing>
                    <span v-if="rascunho.format" class="text-xs text-muted">.{{ rascunho.format }}</span>
                  </template>
                </UInput>
              </UFormField>
              <p v-if="exemploDoNome" class="-mt-2 flex items-center gap-1.5 text-xs text-muted">
                <UIcon name="i-lucide-file" class="size-3.5" />
                {{ rascunho.source === 'item_list' ? p.nome.exemploDaTabela : p.nome.exemplo }} <span class="font-medium text-default">{{ exemploDoNome }}</span>
              </p>
              <UAlert
                data-onde-fica
                color="neutral"
                variant="subtle"
                icon="i-lucide-hard-drive"
                :title="p.ondeFica.titulo"
                :description="p.ondeFica.descricao"
              />
            </section>

            <!-- 4. Juntar documentos (só em PDF; como no PR do nó de Assinatura: "Unir documentos em um PDF") -->
            <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
              <div v-if="ehPdf" class="space-y-7">
                <USeparator />
                <section class="space-y-3">
                  <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ p.secoes.juntar }}</h3>
                  <USwitch v-model="rascunho.merge.enabled" :label="p.juntar.label" :description="ehPdf ? p.juntar.ajuda : p.juntar.soPdf" :disabled="!ehPdf" />
                  <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
                    <UFormField v-if="ehPdf && rascunho.merge.enabled" :label="p.juntar.fontes" :help="p.juntar.fontesInstrucao" class="pl-11">
                      <template #hint><AjudaDoCampo :texto="p.ajudas.juntar" /></template>
                      <UInput
                        v-model="rascunho.merge.sources"
                        icon="i-lucide-braces"
                        :placeholder="p.juntar.fontesPlaceholder"
                        class="w-full font-mono"
                        :ui="{ base: 'text-xs' }"
                        @drop.prevent="soltar($event, 'anexos')"
                        @dragover.prevent
                      >
                        <template #trailing>
                          <UBadge v-if="nomeDaVariavel(rascunho.merge.sources)" color="primary" variant="subtle" size="sm">{{ nomeDaVariavel(rascunho.merge.sources) }}</UBadge>
                        </template>
                      </UInput>
                    </UFormField>
                  </Transition>
                </section>
              </div>
            </Transition>

            <USeparator />

            <!-- 5. Execução: automático ou manual; no manual, a revisão logo abaixo -->
            <section class="space-y-4">
              <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ p.secoes.execucao }}</h3>
              <UFormField :label="p.modo.label" :help="p.modo.instrucao">
                <template #hint><AjudaDoCampo :texto="p.ajudas.modo" /></template>
                <SelecaoComAjuda v-model="rascunho.mode" :items="modos" :rotulo-da-ajuda="p.ajudaDaOpcao" />
              </UFormField>
              <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
                <div v-if="rascunho.mode === 'manual'" class="space-y-4 border-l-2 border-default pl-4">
                  <h4 class="text-xs font-medium text-toned">{{ p.secoes.revisao }}</h4>
              <UFormField :label="p.revisao.responsavel" :help="p.revisao.responsavelInstrucao" :error="erro('responsavel', p.erros.responsavel)" :data-erro="!!erro('responsavel', 'x')" required>
                <template #hint><AjudaDoCampo :texto="p.ajudas.responsavel" /></template>
                <!-- Como o "Atribuir a" das tarefas do Spaceflow: escolher um membro ou soltar uma variável -->
                <div @drop.prevent="soltar($event, 'responsavel')" @dragover.prevent>
                  <UInput
                    v-if="rascunho.review.assignee_variable"
                    :model-value="rascunho.review.assignee_variable"
                    icon="i-lucide-braces"
                    readonly
                    class="w-full font-mono"
                    :ui="{ base: 'text-xs' }"
                  >
                    <template #trailing>
                      <UBadge v-if="nomeDaVariavel(rascunho.review.assignee_variable)" color="primary" variant="subtle" size="sm">{{ nomeDaVariavel(rascunho.review.assignee_variable) }}</UBadge>
                      <UButton icon="i-lucide-x" size="xs" color="neutral" variant="link" :aria-label="p.revisao.tirarVariavel" @click="rascunho.review.assignee_variable = ''" />
                    </template>
                  </UInput>
                  <USelect v-else :model-value="rascunho.review.assignee ?? undefined" :items="responsaveis" @update:model-value="(v: number) => rascunho.review.assignee = v" :placeholder="p.revisao.responsavelPlaceholder" class="w-full" />
                </div>
              </UFormField>
              <UFormField :label="p.revisao.instrucoes" :help="p.revisao.instrucoesInstrucao">
                <template #hint><AjudaDoCampo :texto="p.ajudas.instrucoes" /></template>
                <UTextarea v-model="rascunho.review.instructions" :placeholder="p.revisao.instrucoesPlaceholder" :rows="2" autoresize class="w-full" />
              </UFormField>
              <div class="grid gap-4 sm:grid-cols-[minmax(0,200px)_1fr]">
                <UFormField :label="p.revisao.prazo" :help="p.revisao.prazoInstrucao">
                  <template #hint><AjudaDoCampo :texto="p.ajudas.prazo" /></template>
                  <div class="flex gap-2">
                    <UInputNumber v-model="rascunho.review.deadline_amount" :min="1" class="w-24" />
                    <USelect v-model="rascunho.review.deadline_unit" :items="unidadesDoPrazo" class="flex-1" />
                  </div>
                </UFormField>
                <UFormField :label="p.revisao.quandoVencer">
                  <template #hint><AjudaDoCampo :texto="p.ajudas.quandoVencer" /></template>
                  <SelecaoComAjuda v-model="rascunho.review.on_deadline" :items="opcoesDoVencimento" :rotulo-da-ajuda="p.ajudaDaOpcao" />
                </UFormField>
              </div>
              <USwitch
                v-model="rascunho.review.allow_edit"
                :label="p.revisao.editar"
                :description="!editarDisponivel ? p.revisao.editarSoTexto : chancelaLigada(rascunho) ? p.revisao.editarAjuda : p.revisao.editarAjudaSemChancela"
                :disabled="!editarDisponivel"
              />
              <p class="flex items-center gap-2 rounded-md bg-elevated/60 px-3 py-2 text-xs text-toned">
                <UIcon name="i-lucide-git-fork" class="size-3.5 shrink-0 text-primary" />
                {{ p.revisao.saidas(quantasSaidas(rascunho)) }}
              </p>
                </div>
              </Transition>
            </section>

            <!-- 6. Chancela (só em PDF; rótulos do PR do nó de Assinatura). Depois da execução: no manual, entra na aprovação -->
            <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
              <div v-if="ehPdf" class="space-y-7">
                <USeparator />
                <section class="space-y-4">
                  <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ p.secoes.chancela }}</h3>
                  <USwitch v-model="rascunho.seal.enabled" :label="ch.inserir" :description="ehPdf ? r9.chancela.inserirAjuda : p.chancela.soPdf" :disabled="!ehPdf" />

                  <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
                    <div v-if="ehPdf && rascunho.seal.enabled" class="space-y-4 pl-11">
                      <UFormField :label="ch.tipo">
                        <template #hint><AjudaDoCampo :texto="r9.chancela.tipoAjuda" /></template>
                        <SelecaoComAjuda v-model="rascunho.seal.type" :items="tiposDeChancela" :rotulo-da-ajuda="p.ajudaDaOpcao" />
                      </UFormField>

                      <!-- Rodada 9: a chancela do cadastro, por variável ou as que quem revisa pode escolher -->
                      <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                        <UFormField v-if="rascunho.seal.type === 'workspace'" key="workspace" :label="r9.chancela.chancela" :help="r9.chancela.chancelaInstrucao" :error="erro('chancela', erroDaChancela)" :data-erro="!!erro('chancela', 'x')" required>
                          <div class="flex gap-2">
                            <span v-if="chancelaEscolhida" class="size-9 shrink-0 rounded-full bg-white p-px ring-1 ring-default"><Chancela :nome="chancelaEscolhida.nome" :rotulo="`${chancelaEscolhida.nome} · ${r9.chancela.chancela}`" :url="chancelaEscolhida.url" /></span>
                            <SelecaoComAjuda v-model="rascunho.seal.seal_id" :items="opcoesDeChancela" :placeholder="r9.chancela.chancelaPlaceholder" :rotulo-da-ajuda="p.ajudaDaOpcao" :invalido="!!erro('chancela', 'x')" />
                            <UButton :label="r9.chancela.gerenciar" icon="i-lucide-external-link" color="neutral" variant="outline" class="shrink-0" @click="emit('gerenciarChancelas')" />
                          </div>
                        </UFormField>
                        <div v-else-if="rascunho.seal.type === 'variable'" key="variavel" class="space-y-3">
                          <UFormField :label="r9.chancela.variavel" :help="r9.chancela.variavelInstrucao" :error="erro('chancela', erroDaChancela)" :data-erro="!!erro('chancela', 'x')" required>
                            <UInput v-model="rascunho.seal.variable" :placeholder="r9.modelo.variavelPlaceholder" icon="i-lucide-braces" class="w-full font-mono" :ui="{ base: 'text-xs' }" @drop.prevent="soltar($event, 'chancela')" @dragover.prevent>
                              <template #trailing>
                                <UBadge v-if="nomeDaVariavel(rascunho.seal.variable)" color="primary" variant="subtle" size="sm">{{ nomeDaVariavel(rascunho.seal.variable) }}</UBadge>
                              </template>
                            </UInput>
                          </UFormField>
                          <ExemploDaVariavel v-if="exemploDaChancela.length" :titulo="r9.modelo.exemplo" :linhas="exemploDaChancela" :nao-achou="r9.chancela.naoEncontrada" />
                          <p class="flex items-start gap-2 text-xs text-muted"><UIcon name="i-lucide-info" class="mt-0.5 size-3.5 shrink-0" />{{ r9.chancela.avisoVariavel }}</p>
                        </div>
                        <UFormField v-else-if="rascunho.seal.type === 'reviewer_choice'" key="revisao" :label="r9.chancela.opcoesLabel" :help="r9.chancela.opcoesInstrucao" :error="erro('chancela', erroDaChancela)" :data-erro="!!erro('chancela', 'x')" required>
                          <div class="flex gap-2">
                            <USelectMenu v-model="rascunho.seal.options" :items="opcoesDeChancela" value-key="value" multiple :placeholder="r9.chancela.opcoesPlaceholder" class="min-w-0 flex-1" />
                            <UButton :label="r9.chancela.gerenciar" icon="i-lucide-external-link" color="neutral" variant="outline" class="shrink-0" @click="emit('gerenciarChancelas')" />
                          </div>
                        </UFormField>
                      </Transition>

                      <UAlert
                        v-if="rascunho.seal.type === 'user' && rascunho.mode === 'automatic'"
                        color="info"
                        variant="subtle"
                        icon="i-lucide-info"
                        :description="p.chancela.avisoAutomatico"
                      />
                      <UAlert
                        v-if="rascunho.mode === 'manual' && rascunho.seal.type === 'user' && rascunho.review.assignee_variable"
                        color="info"
                        variant="subtle"
                        icon="i-lucide-info"
                        :description="p.chancela.avisoVariavel"
                      />
                      <UAlert v-if="revisorSemChancela" color="warning" variant="subtle" icon="i-lucide-triangle-alert" :description="p.chancela.avisoSemChancela(revisorSemChancela)" />

                      <div class="grid gap-4 sm:grid-cols-[1fr_120px]">
                        <div class="space-y-4">
                          <UFormField :label="r9.chancela.paginas">
                            <SelecaoComAjuda v-model="rascunho.seal.pages" :items="paginasDaChancela" :rotulo-da-ajuda="p.ajudaDaOpcao" />
                          </UFormField>
                          <UFormField :label="ch.posicao" :help="r9.chancela.posicaoAjuda">
                            <USelect v-model="rascunho.seal.position" :items="posicoes" class="w-full" />
                          </UFormField>
                          <UFormField :label="ch.tamanho">
                            <template #hint><AjudaDoCampo :texto="p.ajudas.tamanho" /></template>
                            <USelect v-model="rascunho.seal.size_type" :items="tamanhos" class="w-full" />
                          </UFormField>
                          <div v-if="rascunho.seal.size_type === 'personalized'" class="grid grid-cols-2 gap-3">
                            <UFormField :label="ch.largura" :help="ch.faixa">
                              <UInputNumber v-model="rascunho.seal.width" :min="1" :max="80" class="w-full" />
                            </UFormField>
                            <UFormField :label="ch.altura" :help="ch.faixa">
                              <UInputNumber v-model="rascunho.seal.height" :min="1" :max="80" class="w-full" />
                            </UFormField>
                          </div>
                        </div>
                        <!-- Prévia da posição (como no PR), com 2 páginas: a de trás é uma página do meio, a da frente é a última (rodada 9) -->
                        <div :aria-label="ch.previa" role="img" class="relative mx-auto h-[170px] w-[120px] self-start">
                          <div
                            v-for="pg in (['meio', 'ultima'] as const)"
                            :key="pg"
                            class="absolute aspect-[210/297] w-[100px] rounded-sm border border-default bg-white p-2.5 shadow-sm"
                            :class="pg === 'meio' ? 'left-0 top-0 opacity-70' : 'left-4 top-4'"
                          >
                            <div v-for="n in (pg === 'ultima' ? 4 : 7)" :key="n" class="mb-1.5 h-1 rounded-full bg-gray-200" :style="{ width: `${[60, 100, 92, 100, 80, 96, 50][n - 1]}%` }" />
                            <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0 scale-75" leave-active-class="transition duration-200" leave-to-class="opacity-0 scale-75">
                              <div
                                v-if="pg === 'ultima' || rascunho.seal.pages === 'all'"
                                class="absolute size-5 rounded-sm bg-primary/80 transition-all duration-300 ease-out"
                                :class="[
                                  rascunho.seal.position.startsWith('top') ? 'top-2' : 'bottom-2',
                                  rascunho.seal.position.endsWith('left') ? 'left-2' : rascunho.seal.position.endsWith('center') ? 'left-1/2 -translate-x-1/2' : 'right-2',
                                ]"
                              />
                            </Transition>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Transition>
                </section>
              </div>
            </Transition>
          </div>

          <!-- Rodapé (cópia do develop, com o resumo dos erros) -->
          <div class="flex items-center gap-2 border-t border-default px-5 py-3">
            <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <span v-if="erros.length" class="flex items-center gap-1.5 text-xs text-error">
                <UIcon name="i-lucide-circle-alert" class="size-3.5" />{{ p.erros.resumo(erros.length) }}
              </span>
              <span v-else-if="modificado" class="flex items-center gap-1.5 text-xs text-warning">
                <span class="size-1.5 rounded-full bg-warning" />{{ t.modal.modificado }}
              </span>
            </Transition>
            <span class="flex-1" />
            <template v-if="modificado || tentouSalvar">
              <UButton :label="t.modal.cancelar" color="neutral" variant="outline" @click="aberto = false" />
              <UButton :label="t.modal.salvarEFechar" icon="i-lucide-check" :loading="salvando" @click="salvar" />
            </template>
            <UButton v-else :label="t.modal.fechar" @click="aberto = false" />
          </div>
        </div>

        <!-- ENTRADA, à esquerda (moldura do develop): abre Variáveis de Entrada -->
        <button
          v-if="painel !== 'entrada'"
          type="button"
          class="order-first -mr-2 hidden h-64 w-12 items-center justify-center rounded-l-xl border border-r-0 border-default bg-default/80 transition-colors hover:bg-elevated sm:flex"
          :aria-label="t.modal.variaveisDeEntrada"
          @click="painel = 'entrada'"
        >
          <span class="flex rotate-180 items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary [writing-mode:vertical-rl]">{{ t.modal.entrada }}</span>
        </button>
        <section
          v-else
          class="order-first -mr-1 hidden max-h-[min(70dvh,560px)] w-72 flex-col overflow-hidden rounded-l-xl border border-r-0 border-default bg-default shadow-lg sm:flex"
          :aria-label="t.modal.variaveisDeEntrada"
        >
          <div class="flex items-center gap-2 border-b border-default px-3 py-3">
            <span class="flex size-7 items-center justify-center rounded-md bg-elevated text-primary"><UIcon name="i-lucide-arrow-right-to-line" class="size-4" /></span>
            <h3 class="flex-1 text-sm font-semibold text-highlighted">{{ t.modal.variaveisDeEntrada }}</h3>
            <UButton icon="i-lucide-panel-left-close" color="neutral" variant="ghost" size="xs" :aria-label="t.modal.recolher" @click="painel = 'nenhum'" />
          </div>
          <div class="space-y-2 px-3 pt-3">
            <p class="text-xs text-muted">{{ t.modal.arrasteAsVariaveis }}</p>
            <UInput v-model="filtro" icon="i-lucide-search" :placeholder="t.modal.filtrar" size="sm" class="w-full" />
          </div>
          <div class="min-h-0 flex-1 overflow-y-auto px-2 pb-3 pt-2 text-sm">
            <p class="flex items-center gap-1 px-1 py-1 text-default">
              <UIcon name="i-lucide-chevron-down" class="size-3.5 text-muted" />Start {{ t.modal.gatilho }}
            </p>
            <div
              v-for="v in variaveisFiltradas"
              :key="v.chave"
              draggable="true"
              class="flex cursor-grab items-center gap-1.5 rounded py-1 pl-6 pr-2 text-default transition-colors hover:bg-elevated active:cursor-grabbing"
              :title="v.chave"
              @dragstart="arrastar($event, v)"
            >
              <UIcon :name="v.icone" class="size-3.5 shrink-0" :class="v.tipo === 'File' || v.tipo === 'Item' ? 'text-primary' : 'text-muted'" />
              <span class="truncate">{{ v.nome }}</span>
            </div>
          </div>
        </section>

        <!-- SAÍDA, à direita: abre Variáveis de Saída, com as saídas do nó -->
        <button
          v-if="painel !== 'saida'"
          type="button"
          class="-ml-2 hidden h-64 w-12 items-center justify-center rounded-r-xl border border-l-0 border-default bg-default/80 transition-colors hover:bg-elevated sm:flex"
          :aria-label="t.modal.variaveisDeSaida"
          @click="painel = 'saida'"
        >
          <span class="flex rotate-180 items-center gap-2 text-xs font-semibold tracking-[0.2em] text-success [writing-mode:vertical-rl]">{{ t.modal.saida }}</span>
        </button>
        <section
          v-else
          class="-ml-1 hidden max-h-[min(70dvh,560px)] w-72 flex-col overflow-hidden rounded-r-xl border border-l-0 border-default bg-default shadow-lg sm:flex"
          :aria-label="t.modal.variaveisDeSaida"
        >
          <div class="flex items-center gap-2 border-b border-default px-3 py-3">
            <span class="flex size-7 items-center justify-center rounded-md bg-elevated text-success"><UIcon name="i-lucide-arrow-right-from-line" class="size-4" /></span>
            <h3 class="flex-1 text-sm font-semibold text-highlighted">{{ t.modal.variaveisDeSaida }}</h3>
            <UButton icon="i-lucide-panel-right-close" color="neutral" variant="ghost" size="xs" :aria-label="t.modal.recolher" @click="painel = 'nenhum'" />
          </div>
          <div class="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3 text-sm">
            <div v-if="nomesDasSaidas.length" class="flex flex-wrap gap-1.5">
              <UBadge v-for="(s, i) in nomesDasSaidas" :key="s" :color="i === 0 ? 'success' : i === 1 ? 'error' : 'warning'" variant="subtle" size="sm" icon="i-lucide-git-fork">{{ s }}</UBadge>
            </div>
            <template v-for="(grupo, gi) in [...new Set(variaveisDeSaida.map(v => v.grupo))]" :key="gi">
              <p class="text-xs font-medium text-muted">{{ grupo }}</p>
              <div v-for="v in variaveisDeSaida.filter(x => x.grupo === grupo)" :key="v.chave" class="flex items-center gap-1.5 rounded py-1 pr-2" :class="v.tipo === 'Prop' ? 'pl-6' : 'pl-1'">
                <UIcon :name="v.tipo === 'Prop' ? 'i-lucide-corner-down-right' : v.tipo === 'File' ? 'i-lucide-file' : v.tipo === 'Date' ? 'i-lucide-calendar' : v.tipo === 'Member' ? 'i-lucide-user' : 'i-lucide-type'" class="size-3.5 shrink-0 text-muted" />
                <span class="flex-1 truncate">{{ v.nome }}</span>
                <code class="text-[11px] text-muted">{{ v.chave }}</code>
              </div>
            </template>
            <p data-dica-da-saida class="border-t border-default pt-3 text-xs text-muted">{{ p.saidas.dica }}</p>
          </div>
        </section>
      </div>
    </template>
  </UModal>
</template>
