<script setup lang="ts">
/**
 * PROPOSTA: a camada que a barra do documento abre por cima das abas do painel, em 2 modos.
 *
 * - **Chancelar** (`modo: 'chancelar'`): a chancela é o objetivo e salvar em um item é opcional. Ela entra:
 *   - no documento do Word, no cabeçalho ou no rodapé (Office.js, `Section.getHeader/getFooter` e
 *     `insertInlinePictureFromBase64`, WordApi 1.1 e 1.2, no Word para a web, Windows e Mac). O plugin lê a chancela do
 *     membro pela API de membros (`custom_seal`, exposto no external desde o changelog do `en-workspaces`);
 *   - ou numa cópia em PDF, convertida e chancelada no ENSPACE. Sem salvar em um item, o PDF é baixado: isso pede uma rota
 *     nova no back, que hoje só chancela PDF dentro da tarefa Gerar documento, do envelope e do upload no campo.
 * - **Salvar em um item** (`modo: 'salvar'`): salvar é o objetivo e a chancela é opção do PDF, com o mesmo liga e
 *   desliga `has_seal` do back.
 *
 * Os rótulos, as opções e as regras de tipo, posição e tamanho são os do nó Gerar documento do Spaceflow (protótipo
 * `no-de-documentos`): RN931 (só PDF, no arquivo), RN932 (canto de cada página), RN933 (tamanho), RN934 (chancela que
 * não se aplica não deixa o arquivo sair sem ela).
 *
 * MAQUETE: aplicar espera 1,8 s e mostra o resultado; nada sai do navegador. O andaime escolhe quem está no plugin
 * e se a aplicação falha.
 */
import type { Textos } from './textos'
import type { Canto, ConfiguracaoDaChancela, Pessoa } from './mocks'
import { AGORA, categorias, chancelaPorId, chancelasDoWorkspace, itens } from './mocks'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import Chancela from './_Chancela.vue'

export type Modo = 'chancelar' | 'salvar'
export type Fase = 'formulario' | 'aplicando' | 'pronto' | 'falha'

const props = defineProps<{
  t: Textos
  modo: Modo
  pessoa: Pessoa
  paginas: number
  workspace: string
  /** Andaime: a chancela do membro some entre a escolha e a aplicação (RN934). */
  falharAoAplicar: boolean
  /** "Habilitar carimbo personalizado em documentos", em Sistema. Desligado, a Chancela do usuário não aparece. */
  carimboPersonalizado: boolean
}>()

const emit = defineEmits<{ voltar: [], inserida: [] }>()

const config = defineModel<ConfiguracaoDaChancela>('config', { required: true })
const fase = defineModel<Fase>('fase', { required: true })

const toast = useToast()
const ch = computed(() => props.t.chancela)
const modoChancelar = computed(() => props.modo === 'chancelar')

/* ---------- o que a camada faz ---------- */

/** A chancela entra no documento do Word aberto. */
const naWord = computed(() => modoChancelar.value && config.value.ondeAplicar === 'word')
/** O arquivo que sai: no modo Chancelar, o lugar da chancela decide; no modo Salvar, a pessoa escolhe. */
const formato = computed(() => modoChancelar.value ? (naWord.value ? 'docx' : 'pdf') : config.value.formato)
const ehPdf = computed(() => formato.value === 'pdf')
const chancelando = computed(() => modoChancelar.value || (ehPdf.value && config.value.comChancela))
const salvando = computed(() => !modoChancelar.value || config.value.salvar)
const semChancela = computed(() => !props.pessoa.custom_seal)
const usandoUsuario = computed(() => props.carimboPersonalizado && config.value.tipo === 'user')

/* ---------- opções ---------- */

const formatos = computed(() => (['pdf', 'docx'] as const).map(v => ({ value: v, label: ch.value.formatos[v].label, ajuda: ch.value.formatos[v].ajuda })))
const ondes = computed(() => (['word', 'pdf'] as const).map(v => ({ value: v, label: ch.value.ondes[v].label, ajuda: ch.value.ondes[v].ajuda })))
const tipos = computed(() => (props.carimboPersonalizado ? ['user', 'workspace'] as const : ['workspace'] as const).map(v => ({ value: v, label: ch.value.tipos[v].label, ajuda: ch.value.tipos[v].ajuda })))
/** No Word, a chancela só da última página entra depois do último parágrafo: a posição é só o lado. */
const fimDoTexto = computed(() => naWord.value && config.value.paginas === 'last')
const posicoes = computed(() => fimDoTexto.value
  ? (['bottom_left', 'bottom_center', 'bottom_right'] as const).map(v => ({ value: v, label: ch.value.posicoesFim[v] }))
  : (['top_left', 'top_center', 'top_right', 'bottom_left', 'bottom_center', 'bottom_right'] as const).map(v => ({ value: v, label: ch.value.posicoes[v] })))
watch(fimDoTexto, (fim) => {
  if (fim && config.value.posicao.startsWith('top')) config.value.posicao = config.value.posicao.replace('top', 'bottom') as Canto
})
const paginasOpcoes = computed(() => (['all', 'last'] as const).map(v => ({ value: v, label: ch.value.paginasOpcoes[v].label, ajuda: ch.value.paginasOpcoes[v].ajuda })))
/** O cadastro de chancelas do workspace (rodada 9 do `no-de-documentos`). */
const opcoesDeChancela = computed(() => chancelasDoWorkspace.map(c => ({ value: c.id, label: c.nome, ajuda: c.descricao })))
const chancelaEscolhida = computed(() => chancelaPorId(config.value.chancela))
const tamanhos = computed(() => (['automatic', 'personalized'] as const).map(v => ({ value: v, label: ch.value.tamanhos[v] })))

const nomeDaCategoria = (slug: string) => {
  const nomes: Record<string, Record<string, string>> = {
    contratos: { 'pt-BR': 'Contratos', 'en': 'Contracts', 'es': 'Contratos' },
    aditivos: { 'pt-BR': 'Aditivos', 'en': 'Amendments', 'es': 'Adendas' },
    procuracoes: { 'pt-BR': 'Procurações', 'en': 'Powers of attorney', 'es': 'Poderes' },
  }
  return nomes[slug]?.[props.t.locale] ?? slug
}
const opcoesDeItem = computed(() => itens.map(i => ({ value: i.id, label: `${i.reference} · ${i.titulo}`, description: nomeDaCategoria(i.categoria) })))
const itemEscolhido = computed(() => itens.find(i => i.id === config.value.item) ?? null)
const camposDoItem = computed(() => {
  const cat = categorias.find(c => c.slug === itemEscolhido.value?.categoria)
  return (cat?.campos ?? []).map(c => ({ value: c.slug, label: c.nome }))
})
watch(() => config.value.item, () => {
  if (!camposDoItem.value.some(c => c.value === config.value.campo)) config.value.campo = camposDoItem.value[0]?.value
})

/* ---------- a chancela do membro ---------- */

const tamanhoDoMembro = computed(() => {
  const c = props.pessoa.seal_configuration
  if (!c || c.size_type === 'automatic') return ch.value.tamanhos.automatic
  return `${c.width} × ${c.height}`
})

/* ---------- validação ---------- */

const tentou = ref(false)
const erros = computed(() => {
  const e: Record<string, string> = {}
  const c = config.value
  if (chancelando.value && !usandoUsuario.value && !chancelaEscolhida.value) e.chancela = ch.value.erros.chancela
  if (chancelando.value && !usandoUsuario.value && c.tamanho.size_type === 'personalized') {
    const fora = (n?: number) => !n || n < 1 || n > 80
    if (fora(c.tamanho.width)) e.largura = ch.value.erros.faixa
    if (fora(c.tamanho.height)) e.altura = ch.value.erros.faixa
  }
  if (salvando.value && !c.item) e.item = ch.value.erros.item
  if (salvando.value && c.item && !c.campo) e.campo = ch.value.erros.campo
  if ((salvando.value || (chancelando.value && !naWord.value)) && !c.nomeDoArquivo.trim()) e.nome = ch.value.erros.nome
  return e
})
const erro = (k: string) => tentou.value ? erros.value[k] : undefined
/** RN904: o motivo e o que não aconteceu, pela chancela e pelo destino. */
const motivoDaFalha = computed(() => {
  const f = ch.value.falha
  const motivo = usandoUsuario.value ? f.naoExiste.usuario : f.naoExiste.workspace(chancelaEscolhida.value?.nome ?? '')
  const efeito = naWord.value ? f.nadaInserido : salvando.value ? f.pdfNaoSalvo : f.pdfNaoGerado
  return `${motivo} ${efeito}`
})
const bloqueado = computed(() => chancelando.value && usandoUsuario.value && semChancela.value)

/* ---------- botão ---------- */

const botao = computed(() => {
  if (fase.value === 'aplicando') {
    if (naWord.value) return ch.value.inserindo
    if (chancelando.value) return ch.value.aplicando
    return ehPdf.value ? ch.value.convertendo : ch.value.salvando
  }
  if (naWord.value) return salvando.value ? ch.value.botaoInserirESalvar : ch.value.botaoInserir
  if (chancelando.value) return salvando.value ? ch.value.botaoChancelar : ch.value.botaoGerarPdf
  return ch.value.botaoSalvar
})
const iconeDoBotao = computed(() => chancelando.value ? 'i-lucide-stamp' : 'i-lucide-upload')

/* ---------- aplicar ---------- */

const arquivoFinal = computed(() => `${config.value.nomeDoArquivo.trim()}.${formato.value}`)
const nomeDoCampo = computed(() => camposDoItem.value.find(c => c.value === config.value.campo)?.label ?? '')
const hora = computed(() => AGORA.toLocaleTimeString(props.t.locale, { hour: '2-digit', minute: '2-digit' }))
const quem = computed(() => usandoUsuario.value ? ch.value.resultado.quemUsuario : ch.value.resultado.quemWorkspace(chancelaEscolhida.value?.nome ?? ''))

async function aplicar() {
  tentou.value = true
  if (Object.keys(erros.value).length || bloqueado.value) {
    nextTick(() => document.querySelector('[data-erro="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
    return
  }
  fase.value = 'aplicando'
  await new Promise(r => setTimeout(r, 1800))
  if (chancelando.value && props.falharAoAplicar) {
    fase.value = 'falha'
    return
  }
  fase.value = 'pronto'
  if (naWord.value) emit('inserida')
  const titulo = naWord.value
    ? ch.value.resultado.toastInserida
    : !salvando.value
        ? ch.value.resultado.toastPdf
        : chancelando.value ? ch.value.resultado.toast : ch.value.resultado.toastDocx
  toast.add({ title: titulo, icon: chancelando.value ? 'i-lucide-stamp' : 'i-lucide-file-check-2', color: 'success' })
}

function recomecar() {
  tentou.value = false
  fase.value = 'formulario'
}

const tituloDoResultado = computed(() => {
  if (naWord.value) return ch.value.resultado.tituloInserida
  if (chancelando.value) return salvando.value ? ch.value.resultado.titulo : ch.value.resultado.tituloPdf
  return ch.value.resultado.tituloSemChancela
})
</script>

<template>
  <div class="p-3">
    <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <!-- ============ RESULTADO ============ -->
      <div v-if="fase === 'pronto'" key="pronto" class="space-y-4">
        <div class="flex flex-col items-center gap-2 rounded-lg border border-default bg-elevated/50 p-4 text-center">
          <span class="flex size-10 items-center justify-center rounded-full bg-success/10">
            <UIcon :name="chancelando ? 'i-lucide-stamp' : 'i-lucide-file-check-2'" class="size-5 text-success" />
          </span>
          <h3 class="text-base font-semibold text-highlighted">{{ tituloDoResultado }}</h3>
          <p v-if="fimDoTexto" class="text-sm text-default">{{ ch.resultado.inseridaFim(quem, ch.resultado.lados[config.posicao]) }}</p>
          <p v-else-if="naWord" class="text-sm text-default">{{ ch.resultado.inserida(ch.paginas(paginas), ch.noCanto[config.posicao], quem, config.posicao.startsWith('top') ? ch.resultado.noCabecalho : ch.resultado.noRodape) }}</p>
          <p v-else-if="chancelando && config.paginas === 'last'" class="text-sm text-default">{{ ch.resultado.comChancelaUltima(ch.noCanto[config.posicao], quem) }}</p>
          <p v-else-if="chancelando" class="text-sm text-default">{{ ch.resultado.comChancela(ch.paginas(paginas), ch.noCanto[config.posicao], quem) }}</p>
          <p v-if="salvando" class="text-sm text-default">{{ ch.resultado.salvoEm(arquivoFinal, itemEscolhido?.reference ?? '', nomeDoCampo) }}</p>
          <p v-else-if="!naWord" class="text-sm text-default">{{ ch.resultado.baixado(arquivoFinal) }}</p>
          <p v-if="naWord" class="text-xs text-muted">{{ ch.resultado.desfazer }}</p>
          <p class="text-xs text-muted">{{ ch.resultado.quando(hora) }}</p>
        </div>
        <div v-if="salvando || !naWord" class="flex items-center gap-3 rounded-lg border border-default p-2.5">
          <UIcon :name="ehPdf ? 'i-lucide-file-text' : 'i-lucide-file-type-2'" class="size-6 shrink-0" :class="ehPdf ? 'text-error' : 'text-info'" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-highlighted">{{ arquivoFinal }}</p>
            <p class="truncate text-xs text-muted">{{ salvando ? `${itemEscolhido?.reference} · ${nomeDoCampo}` : ch.paginas(paginas) }}</p>
          </div>
        </div>
        <UButton v-if="salvando" :label="ch.resultado.verItem" icon="i-lucide-external-link" color="neutral" variant="outline" block />
        <UButton v-else-if="!naWord" :label="ch.resultado.abrirPdf" icon="i-lucide-external-link" color="neutral" variant="outline" block />
        <UButton :label="ch.resultado.voltarAoDocumento" icon="i-lucide-arrow-left" color="neutral" variant="ghost" block @click="recomecar(); emit('voltar')" />
      </div>

      <!-- ============ FALHA (RN934) ============ -->
      <div v-else-if="fase === 'falha'" key="falha" class="space-y-4">
        <UAlert :title="ch.falha.titulo" :description="motivoDaFalha" icon="i-lucide-circle-x" color="error" variant="subtle" />
        <UButton :label="ch.falha.tentar" icon="i-lucide-rotate-ccw" block @click="recomecar" />
      </div>

      <!-- ============ FORMULÁRIO ============ -->
      <div v-else key="formulario" class="space-y-5">
        <p class="text-xs text-muted">{{ modoChancelar ? ch.descricaoChancelar : ch.descricao }}</p>

        <!-- o documento -->
        <div class="flex items-center gap-2.5 rounded-lg bg-elevated px-3 py-2">
          <UIcon name="i-lucide-file-text" class="size-5 shrink-0 text-info" />
          <div class="min-w-0">
            <p class="truncate text-sm text-highlighted">{{ config.nomeDoArquivo || ch.documento }}.docx</p>
            <p class="text-xs text-toned">{{ ch.paginas(paginas) }}</p>
          </div>
        </div>

        <!-- ================= MODO CHANCELAR: a chancela primeiro ================= -->
        <template v-if="modoChancelar">
          <section class="space-y-4">
            <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ ch.secaoChancela }}</h4>
            <UFormField :label="ch.ondeAplicar">
              <template #hint><AjudaDoCampo :texto="ch.ondeAplicarAjuda" /></template>
              <SelecaoComAjuda v-model="config.ondeAplicar" :items="ondes" :rotulo-da-ajuda="ch.ajudaDaOpcao" :disabled="fase === 'aplicando'" />
            </UFormField>
            <div class="space-y-4">
              <UFormField :label="ch.tipo" :help="carimboPersonalizado ? undefined : ch.soUnica">
                <template #hint><AjudaDoCampo :texto="ch.tipoAjuda" /></template>
                <SelecaoComAjuda v-model="config.tipo" :items="tipos" :rotulo-da-ajuda="ch.ajudaDaOpcao" :disabled="fase === 'aplicando' || !carimboPersonalizado" />
              </UFormField>
              <!-- a chancela do usuário -->
              <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
                <div v-if="usandoUsuario && semChancela" key="sem" data-erro="true">
                  <UAlert
                    :title="ch.semChancelaTitulo"
                    :description="ch.semChancelaDescricao"
                    icon="i-lucide-triangle-alert"
                    color="warning"
                    variant="subtle"
                    :actions="[{ label: ch.usarUnica, color: 'warning', variant: 'outline', size: 'xs', onClick: () => { config.tipo = 'workspace' } }]"
                  />
                </div>
                <div v-else-if="usandoUsuario" key="com" class="flex items-center gap-3 rounded-lg border border-default p-2.5">
                  <span class="size-12 shrink-0"><Chancela :nome="pessoa.nome" :rotulo="`${pessoa.nome} · ${workspace}`" /></span>
                  <div class="min-w-0">
                    <p class="text-sm font-medium text-highlighted">{{ ch.suaChancela }} · {{ pessoa.nome }}</p>
                    <p class="text-xs text-muted">{{ ch.cadastradaEm }}</p>
                    <p class="text-xs text-muted">{{ ch.tamanhoDoMembro(tamanhoDoMembro) }}</p>
                  </div>
                </div>
                <div v-else key="ws" class="space-y-2">
                  <UFormField :label="ch.chancelaDoWorkspace" :help="ch.chancelaInstrucao" :error="erro('chancela')" :data-erro="!!erro('chancela')" required>
                    <div class="flex items-center gap-2">
                      <span v-if="chancelaEscolhida" class="size-9 shrink-0 rounded-full bg-white p-px ring-1 ring-default"><Chancela :nome="chancelaEscolhida.nome" :rotulo="chancelaEscolhida.nome" :url="chancelaEscolhida.url" /></span>
                      <SelecaoComAjuda v-model="config.chancela" :items="opcoesDeChancela" :placeholder="ch.chancelaPlaceholder" :rotulo-da-ajuda="ch.ajudaDaOpcao" :invalido="!!erro('chancela')" :disabled="fase === 'aplicando'" />
                    </div>
                  </UFormField>
                  <UButton :label="ch.gerenciar" icon="i-lucide-external-link" color="neutral" variant="outline" size="xs" />
                </div>
              </Transition>

              <UFormField :label="ch.paginasDaChancela" :help="fimDoTexto ? ch.paginasAjudaWord : undefined">
                <SelecaoComAjuda v-model="config.paginas" :items="paginasOpcoes" :rotulo-da-ajuda="ch.ajudaDaOpcao" :disabled="fase === 'aplicando'" />
              </UFormField>

              <UFormField :label="ch.posicao" :help="fimDoTexto ? ch.posicaoAjudaFim : naWord ? ch.posicaoAjudaWord : config.paginas === 'last' ? ch.posicaoAjudaUltima : ch.posicaoAjuda">
                <USelect v-model="config.posicao" :items="posicoes" class="w-full" :disabled="fase === 'aplicando'" />
              </UFormField>

              <!-- tamanho: só a chancela do workspace; a do usuário usa o tamanho de Gestão de Membros -->
              <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
                <div v-if="!usandoUsuario" class="space-y-4">
                  <UFormField :label="ch.tamanho">
                    <template #hint><AjudaDoCampo :texto="ch.tamanhoAjuda" /></template>
                    <USelect v-model="config.tamanho.size_type" :items="tamanhos" class="w-full" :disabled="fase === 'aplicando'" />
                  </UFormField>
                  <div v-if="config.tamanho.size_type === 'personalized'" class="grid grid-cols-2 gap-3">
                    <UFormField :label="ch.largura" :help="ch.faixa" :error="erro('largura')" :data-erro="!!erro('largura')">
                      <UInputNumber v-model="config.tamanho.width" :min="1" :max="80" class="w-full" />
                    </UFormField>
                    <UFormField :label="ch.altura" :help="ch.faixa" :error="erro('altura')" :data-erro="!!erro('altura')">
                      <UInputNumber v-model="config.tamanho.height" :min="1" :max="80" class="w-full" />
                    </UFormField>
                  </div>
                </div>
              </Transition>

              <p class="flex items-start gap-1.5 text-xs text-muted">
                <UIcon name="i-lucide-eye" class="mt-0.5 size-3.5 shrink-0 text-primary" />
                <span>{{ ch.previaAjuda }}</span>
              </p>
            </div>
          </section>

          <USeparator />

          <section class="space-y-4">
            <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ ch.secaoDepois }}</h4>
            <USwitch v-model="config.salvar" :label="ch.salvarNoItem" :description="ch.salvarNoItemAjuda" :disabled="fase === 'aplicando'" />
            <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0" mode="out-in">
              <div v-if="config.salvar" key="com" class="space-y-4 border-l-2 border-primary/40 pl-3">
                <UFormField :label="ch.item" :error="erro('item')" :data-erro="!!erro('item')" required>
                  <template #hint><AjudaDoCampo :texto="ch.itemAjuda" /></template>
                  <USelectMenu
                    v-model="config.item"
                    :items="opcoesDeItem"
                    value-key="value"
                    :filter-fields="['label', 'description']"
                    :search-input="{ placeholder: ch.buscarItem, icon: 'i-lucide-search' }"
                    :placeholder="ch.buscarItem"
                    virtualize
                    class="w-full"
                    :ui="{ content: 'min-w-80' }"
                    :disabled="fase === 'aplicando'"
                  >
                    <template #empty>{{ ch.semResultado }}</template>
                  </USelectMenu>
                </UFormField>
                <UFormField :label="ch.campo" :help="config.item ? undefined : ch.escolhaOItem" :error="erro('campo')" :data-erro="!!erro('campo')" required>
                  <template #hint><AjudaDoCampo :texto="ch.campoAjuda" /></template>
                  <USelect v-model="config.campo" :items="camposDoItem" :disabled="!config.item || fase === 'aplicando'" class="w-full" />
                </UFormField>
                <p v-if="naWord" class="text-xs text-muted">{{ ch.comSalvarWord }}</p>
                <UFormField :label="ch.nomeDoArquivo" :help="salvando ? ch.nomeAjuda : ch.nomeAjudaBaixar" :error="erro('nome')" :data-erro="!!erro('nome')" required>
                  <UInput v-model="config.nomeDoArquivo" class="w-full" :disabled="fase === 'aplicando'">
                    <template #trailing><span class="text-xs text-muted">.{{ formato }}</span></template>
                  </UInput>
                </UFormField>
              </div>
              <div v-else-if="naWord" key="word" class="text-xs text-muted">{{ ch.semSalvarWord }}</div>
              <div v-else key="pdf" class="space-y-4">
                <UAlert :description="ch.semSalvarPdf" icon="i-lucide-download" color="neutral" variant="subtle" />
                <UFormField :label="ch.nomeDoArquivo" :help="salvando ? ch.nomeAjuda : ch.nomeAjudaBaixar" :error="erro('nome')" :data-erro="!!erro('nome')" required>
                  <UInput v-model="config.nomeDoArquivo" class="w-full" :disabled="fase === 'aplicando'">
                    <template #trailing><span class="text-xs text-muted">.{{ formato }}</span></template>
                  </UInput>
                </UFormField>
              </div>
            </Transition>
          </section>
        </template>

        <!-- ================= MODO SALVAR: o destino primeiro ================= -->
        <template v-else>
          <section class="space-y-4">
            <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ ch.secaoSalvar }}</h4>
            <UFormField :label="ch.item" :error="erro('item')" :data-erro="!!erro('item')" required>
              <template #hint><AjudaDoCampo :texto="ch.itemAjuda" /></template>
              <USelectMenu
                v-model="config.item"
                :items="opcoesDeItem"
                value-key="value"
                :filter-fields="['label', 'description']"
                :search-input="{ placeholder: ch.buscarItem, icon: 'i-lucide-search' }"
                :placeholder="ch.buscarItem"
                virtualize
                class="w-full"
                :ui="{ content: 'min-w-80' }"
                :disabled="fase === 'aplicando'"
              >
                <template #empty>{{ ch.semResultado }}</template>
              </USelectMenu>
            </UFormField>
            <UFormField :label="ch.campo" :help="config.item ? undefined : ch.escolhaOItem" :error="erro('campo')" :data-erro="!!erro('campo')" required>
              <template #hint><AjudaDoCampo :texto="ch.campoAjuda" /></template>
              <USelect v-model="config.campo" :items="camposDoItem" :disabled="!config.item || fase === 'aplicando'" class="w-full" />
            </UFormField>
          </section>

          <USeparator />

          <section class="space-y-4">
            <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ ch.secaoArquivo }}</h4>
            <UFormField :label="ch.formato">
              <template #hint><AjudaDoCampo :texto="ch.formatoAjuda" /></template>
              <SelecaoComAjuda v-model="config.formato" :items="formatos" :rotulo-da-ajuda="ch.ajudaDaOpcao" :disabled="fase === 'aplicando'" />
            </UFormField>
            <UFormField :label="ch.nomeDoArquivo" :help="salvando ? ch.nomeAjuda : ch.nomeAjudaBaixar" :error="erro('nome')" :data-erro="!!erro('nome')" required>
              <UInput v-model="config.nomeDoArquivo" class="w-full" :disabled="fase === 'aplicando'">
                <template #trailing><span class="text-xs text-muted">.{{ formato }}</span></template>
              </UInput>
            </UFormField>
          </section>

          <USeparator />

          <!-- a chancela: opção do arquivo PDF, como o has_seal do back -->
          <section class="space-y-4">
            <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ ch.secaoChancela }}</h4>
            <UAlert v-if="!ehPdf" :description="ch.soPdf" icon="i-lucide-info" color="info" variant="subtle" />
            <template v-else>
              <USwitch v-model="config.comChancela" :label="ch.aplicar" :description="ch.aplicarAjuda" :disabled="fase === 'aplicando'" />
              <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
                <div v-if="config.comChancela" class="space-y-4 border-l-2 border-primary/40 pl-3">
                  <UFormField :label="ch.tipo" :help="carimboPersonalizado ? undefined : ch.soUnica">
                    <template #hint><AjudaDoCampo :texto="ch.tipoAjuda" /></template>
                    <SelecaoComAjuda v-model="config.tipo" :items="tipos" :rotulo-da-ajuda="ch.ajudaDaOpcao" :disabled="fase === 'aplicando' || !carimboPersonalizado" />
                  </UFormField>
                  <!-- a chancela do usuário -->
                  <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
                    <div v-if="usandoUsuario && semChancela" key="sem" data-erro="true">
                      <UAlert
                        :title="ch.semChancelaTitulo"
                        :description="ch.semChancelaDescricao"
                        icon="i-lucide-triangle-alert"
                        color="warning"
                        variant="subtle"
                        :actions="[{ label: ch.usarUnica, color: 'warning', variant: 'outline', size: 'xs', onClick: () => { config.tipo = 'workspace' } }]"
                      />
                    </div>
                    <div v-else-if="usandoUsuario" key="com" class="flex items-center gap-3 rounded-lg border border-default p-2.5">
                      <span class="size-12 shrink-0"><Chancela :nome="pessoa.nome" :rotulo="`${pessoa.nome} · ${workspace}`" /></span>
                      <div class="min-w-0">
                        <p class="text-sm font-medium text-highlighted">{{ ch.suaChancela }} · {{ pessoa.nome }}</p>
                        <p class="text-xs text-muted">{{ ch.cadastradaEm }}</p>
                        <p class="text-xs text-muted">{{ ch.tamanhoDoMembro(tamanhoDoMembro) }}</p>
                      </div>
                    </div>
                    <div v-else key="ws" class="space-y-2">
                      <UFormField :label="ch.chancelaDoWorkspace" :help="ch.chancelaInstrucao" :error="erro('chancela')" :data-erro="!!erro('chancela')" required>
                        <div class="flex items-center gap-2">
                          <span v-if="chancelaEscolhida" class="size-9 shrink-0 rounded-full bg-white p-px ring-1 ring-default"><Chancela :nome="chancelaEscolhida.nome" :rotulo="chancelaEscolhida.nome" :url="chancelaEscolhida.url" /></span>
                          <SelecaoComAjuda v-model="config.chancela" :items="opcoesDeChancela" :placeholder="ch.chancelaPlaceholder" :rotulo-da-ajuda="ch.ajudaDaOpcao" :invalido="!!erro('chancela')" :disabled="fase === 'aplicando'" />
                        </div>
                      </UFormField>
                      <UButton :label="ch.gerenciar" icon="i-lucide-external-link" color="neutral" variant="outline" size="xs" />
                    </div>
                  </Transition>

                  <UFormField :label="ch.paginasDaChancela" :help="fimDoTexto ? ch.paginasAjudaWord : undefined">
                    <SelecaoComAjuda v-model="config.paginas" :items="paginasOpcoes" :rotulo-da-ajuda="ch.ajudaDaOpcao" :disabled="fase === 'aplicando'" />
                  </UFormField>

                  <UFormField :label="ch.posicao" :help="fimDoTexto ? ch.posicaoAjudaFim : naWord ? ch.posicaoAjudaWord : config.paginas === 'last' ? ch.posicaoAjudaUltima : ch.posicaoAjuda">
                    <USelect v-model="config.posicao" :items="posicoes" class="w-full" :disabled="fase === 'aplicando'" />
                  </UFormField>

                  <!-- tamanho: só a chancela do workspace; a do usuário usa o tamanho de Gestão de Membros -->
                  <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1">
                    <div v-if="!usandoUsuario" class="space-y-4">
                      <UFormField :label="ch.tamanho">
                        <template #hint><AjudaDoCampo :texto="ch.tamanhoAjuda" /></template>
                        <USelect v-model="config.tamanho.size_type" :items="tamanhos" class="w-full" :disabled="fase === 'aplicando'" />
                      </UFormField>
                      <div v-if="config.tamanho.size_type === 'personalized'" class="grid grid-cols-2 gap-3">
                        <UFormField :label="ch.largura" :help="ch.faixa" :error="erro('largura')" :data-erro="!!erro('largura')">
                          <UInputNumber v-model="config.tamanho.width" :min="1" :max="80" class="w-full" />
                        </UFormField>
                        <UFormField :label="ch.altura" :help="ch.faixa" :error="erro('altura')" :data-erro="!!erro('altura')">
                          <UInputNumber v-model="config.tamanho.height" :min="1" :max="80" class="w-full" />
                        </UFormField>
                      </div>
                    </div>
                  </Transition>

                  <p class="flex items-start gap-1.5 text-xs text-muted">
                    <UIcon name="i-lucide-eye" class="mt-0.5 size-3.5 shrink-0 text-primary" />
                    <span>{{ ch.previaAjuda }}</span>
                  </p>
                </div>
              </Transition>
            </template>
          </section>
        </template>

        <div class="sticky bottom-0 -mx-3 space-y-2 border-t border-default bg-default/95 px-3 py-3 backdrop-blur">
          <p v-if="tentou && Object.keys(erros).length" class="flex items-center gap-1.5 text-xs text-error">
            <UIcon name="i-lucide-circle-alert" class="size-3.5" />{{ ch.corrija }}
          </p>
          <UButton :label="botao" :icon="iconeDoBotao" :loading="fase === 'aplicando'" :disabled="bloqueado" block @click="aplicar" />
          <p v-if="chancelando" class="text-center text-xs text-toned">{{ ch.juridico }}</p>
        </div>
      </div>
    </Transition>
  </div>
</template>
