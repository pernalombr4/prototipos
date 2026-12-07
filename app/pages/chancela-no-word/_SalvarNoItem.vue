<script setup lang="ts">
/**
 * PROPOSTA: a camada "Salvar no item" do painel do plugin do Word, com a chancela dentro dela.
 *
 * O aninhamento segue o back: lá a chancela nunca é uma ação solta, é uma opção de quem produz o arquivo (a tarefa
 * Gerar documento do fluxo antigo, o envelope e o nó de Assinatura eletrônica, o upload no campo de arquivo), com o
 * liga e desliga `has_seal` e, dentro dele, tipo, posição e tamanho. Aqui também: Salvar no item › Arquivo (PDF) ›
 * Aplicar chancela › tipo, posição, tamanho e imagem.
 *
 * A pessoa escolhe o item, o campo, o formato e, no PDF, liga a chancela (a dela, de Gestão de Membros, ou a chancela
 * única, enviada aqui), vê a prévia nas páginas e clica em "Chancelar e salvar no item". O ENSPACE converte uma cópia
 * do documento em PDF, aplica a chancela em todas as páginas e salva o PDF no campo do item. O documento aberto no
 * Word não muda.
 *
 * Os rótulos, as opções e as regras são os do nó Gerar documento do Spaceflow (protótipo `no-de-documentos`):
 * RN931 (só PDF), RN932 (canto de cada página), RN933 (tamanho), RN934 (chancela que não se aplica não deixa o
 * arquivo sair sem ela).
 *
 * MAQUETE: aplicar espera 1,8 s e mostra o resultado; nada sai do navegador. O andaime escolhe quem está no plugin
 * e se a aplicação falha.
 */
import type { Textos } from './textos'
import type { ConfiguracaoDaChancela, Pessoa } from './mocks'
import { AGORA, categorias, itens } from './mocks'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'
import Chancela from './_Chancela.vue'

const props = defineProps<{
  t: Textos
  pessoa: Pessoa
  paginas: number
  workspace: string
  /** Andaime: a chancela do membro some entre a escolha e a aplicação (RN934). */
  falharAoAplicar: boolean
}>()

const config = defineModel<ConfiguracaoDaChancela>('config', { required: true })
const fase = defineModel<'formulario' | 'aplicando' | 'pronto' | 'falha'>('fase', { required: true })

const toast = useToast()
const ch = computed(() => props.t.chancela)
const ehPdf = computed(() => config.value.formato === 'pdf')
const semChancela = computed(() => !props.pessoa.custom_seal)
const usandoUsuario = computed(() => config.value.tipo === 'user')
/** O PDF com a chancela ligada (`has_seal`). */
const chancelando = computed(() => ehPdf.value && config.value.comChancela)

/* ---------- opções ---------- */

const formatos = computed(() => (['pdf', 'docx'] as const).map(v => ({ value: v, label: ch.value.formatos[v].label, ajuda: ch.value.formatos[v].ajuda })))
const tipos = computed(() => (['user', 'unique'] as const).map(v => ({ value: v, label: ch.value.tipos[v].label, ajuda: ch.value.tipos[v].ajuda })))
const posicoes = computed(() => (['bottom_right', 'bottom_left', 'top_right', 'top_left'] as const).map(v => ({ value: v, label: ch.value.posicoes[v] })))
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

/* ---------- imagem da chancela única ---------- */

const arquivoDaImagem = ref<File | null>(null)
const recusada = ref('')
watch(arquivoDaImagem, (f) => {
  if (!f) return
  arquivoDaImagem.value = null
  if (!['image/png', 'image/jpeg'].includes(f.type) || f.size > 5 * 1024 * 1024) {
    recusada.value = ch.value.imagemRecusada(f.name)
    return
  }
  recusada.value = ''
  config.value.imagem = { nome: f.name, url: URL.createObjectURL(f) }
})
function usarExemplo() {
  recusada.value = ''
  config.value.imagem = { nome: 'chancela-juridico-aurora.png', url: '' }
}

/* ---------- validação ---------- */

const tentou = ref(false)
const erros = computed(() => {
  const e: Record<string, string> = {}
  const c = config.value
  if (chancelando.value && c.tipo === 'unique' && !c.imagem) e.imagem = ch.value.erros.imagem
  if (chancelando.value && c.tipo === 'unique' && c.tamanho.size_type === 'personalized') {
    const fora = (n?: number) => !n || n < 1 || n > 80
    if (fora(c.tamanho.width)) e.largura = ch.value.erros.faixa
    if (fora(c.tamanho.height)) e.altura = ch.value.erros.faixa
  }
  if (!c.item) e.item = ch.value.erros.item
  if (c.item && !c.campo) e.campo = ch.value.erros.campo
  if (!c.nomeDoArquivo.trim()) e.nome = ch.value.erros.nome
  return e
})
const erro = (k: string) => tentou.value ? erros.value[k] : undefined
const bloqueado = computed(() => chancelando.value && usandoUsuario.value && semChancela.value)

/* ---------- aplicar ---------- */

const arquivoFinal = computed(() => `${config.value.nomeDoArquivo.trim()}.${config.value.formato}`)
const nomeDoCampo = computed(() => camposDoItem.value.find(c => c.value === config.value.campo)?.label ?? '')
const hora = computed(() => AGORA.toLocaleTimeString(props.t.locale, { hour: '2-digit', minute: '2-digit' }))

async function aplicar() {
  tentou.value = true
  if (Object.keys(erros.value).length || bloqueado.value) {
    nextTick(() => document.querySelector('[data-erro="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
    return
  }
  fase.value = 'aplicando'
  await new Promise(r => setTimeout(r, 1800))
  if (chancelando.value && usandoUsuario.value && props.falharAoAplicar) {
    fase.value = 'falha'
    return
  }
  fase.value = 'pronto'
  toast.add({ title: chancelando.value ? ch.value.resultado.toast : ch.value.resultado.toastDocx, icon: 'i-lucide-file-check-2', color: 'success' })
}

function recomecar() {
  tentou.value = false
  fase.value = 'formulario'
}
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
          <h3 class="text-base font-semibold text-highlighted">{{ chancelando ? ch.resultado.titulo : ch.resultado.tituloSemChancela }}</h3>
          <p class="text-sm text-default">{{ ch.resultado.salvoEm(arquivoFinal, itemEscolhido?.reference ?? '', nomeDoCampo) }}</p>
          <p v-if="chancelando" class="text-xs text-muted">
            {{ ch.resultado.comChancela(ch.paginas(paginas), ch.noCanto[config.posicao], usandoUsuario ? ch.resultado.quemUsuario : ch.resultado.quemUnica) }}
          </p>
          <p class="text-xs text-muted">{{ ch.resultado.quando(hora) }}</p>
        </div>
        <div class="flex items-center gap-3 rounded-lg border border-default p-2.5">
          <UIcon :name="ehPdf ? 'i-lucide-file-text' : 'i-lucide-file-type-2'" class="size-6 shrink-0 text-error" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-highlighted">{{ arquivoFinal }}</p>
            <p class="truncate text-xs text-muted">{{ itemEscolhido?.reference }} · {{ nomeDoCampo }}</p>
          </div>
        </div>
        <UButton :label="ch.resultado.verItem" icon="i-lucide-external-link" color="neutral" variant="outline" block />
        <UButton :label="chancelando ? ch.resultado.denovo : ch.resultado.novoArquivo" icon="i-lucide-rotate-ccw" color="neutral" variant="ghost" block @click="recomecar" />
      </div>

      <!-- ============ FALHA (RN934) ============ -->
      <div v-else-if="fase === 'falha'" key="falha" class="space-y-4">
        <UAlert :title="ch.falha.titulo" :description="ch.falha.semChancela" icon="i-lucide-circle-x" color="error" variant="subtle" />
        <UButton :label="ch.falha.tentar" icon="i-lucide-rotate-ccw" block @click="recomecar" />
      </div>

      <!-- ============ FORMULÁRIO ============ -->
      <div v-else key="formulario" class="space-y-5">
        <p class="text-xs text-muted">{{ ch.descricao }}</p>

        <!-- o documento -->
        <div class="flex items-center gap-2.5 rounded-lg bg-elevated px-3 py-2">
          <UIcon name="i-lucide-file-text" class="size-5 shrink-0 text-info" />
          <div class="min-w-0">
            <p class="truncate text-sm text-highlighted">{{ config.nomeDoArquivo || ch.documento }}.docx</p>
            <p class="text-xs text-toned">{{ ch.paginas(paginas) }}</p>
          </div>
        </div>

        <!-- ---------- Onde salvar ---------- -->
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

        <!-- ---------- Arquivo ---------- -->
        <section class="space-y-4">
          <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ ch.secaoArquivo }}</h4>
          <UFormField :label="ch.formato">
            <template #hint><AjudaDoCampo :texto="ch.formatoAjuda" /></template>
            <SelecaoComAjuda v-model="config.formato" :items="formatos" :rotulo-da-ajuda="ch.ajudaDaOpcao" :disabled="fase === 'aplicando'" />
          </UFormField>
          <UFormField :label="ch.nomeDoArquivo" :help="ch.nomeAjuda" :error="erro('nome')" :data-erro="!!erro('nome')" required>
            <UInput v-model="config.nomeDoArquivo" class="w-full" :disabled="fase === 'aplicando'">
              <template #trailing><span class="text-xs text-muted">.{{ config.formato }}</span></template>
            </UInput>
          </UFormField>
        </section>

        <USeparator />

        <!-- ---------- Chancela: opção do arquivo PDF ---------- -->
        <section class="space-y-4">
          <h4 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ ch.secaoChancela }}</h4>

          <UAlert v-if="!ehPdf" :description="ch.soPdf" icon="i-lucide-info" color="info" variant="subtle" />

          <template v-else>
            <USwitch
              v-model="config.comChancela"
              :label="ch.aplicar"
              :description="ch.aplicarAjuda"
              :disabled="fase === 'aplicando'"
            />

            <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <div v-if="config.comChancela" class="space-y-4 border-l-2 border-primary/40 pl-3">
                <UFormField :label="ch.tipo">
                  <template #hint><AjudaDoCampo :texto="ch.tipoAjuda" /></template>
                  <SelecaoComAjuda v-model="config.tipo" :items="tipos" :rotulo-da-ajuda="ch.ajudaDaOpcao" :disabled="fase === 'aplicando'" />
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
                      :actions="[{ label: ch.usarUnica, color: 'warning', variant: 'outline', size: 'xs', onClick: () => { config.tipo = 'unique' } }]"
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
                </Transition>

                <UFormField :label="ch.posicao" :help="ch.posicaoAjuda">
                  <USelect v-model="config.posicao" :items="posicoes" class="w-full" :disabled="fase === 'aplicando'" />
                </UFormField>

                <!-- tamanho e imagem: só a chancela única; a do usuário usa o tamanho de Gestão de Membros -->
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

                    <UFormField :label="ch.imagem" :error="erro('imagem')" :data-erro="!!erro('imagem')" required>
                      <template #hint><AjudaDoCampo :texto="ch.imagemAjuda" /></template>
                      <div v-if="config.imagem" class="flex items-center gap-3 rounded-lg border border-default p-2.5">
                        <span class="size-12 shrink-0"><Chancela :nome="workspace" :url="config.imagem.url || null" /></span>
                        <span class="min-w-0 flex-1 truncate text-sm text-default">{{ config.imagem.nome }}</span>
                        <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="sm" :aria-label="ch.removerImagem" @click="config.imagem = null" />
                      </div>
                      <div v-else class="space-y-2">
                        <UFileUpload
                          v-model="arquivoDaImagem"
                          accept="image/png,image/jpeg"
                          :label="ch.soltar"
                          :description="ch.formatosDaImagem"
                          icon="i-lucide-image-up"
                          :color="erro('imagem') ? 'error' : 'primary'"
                          :highlight="!!erro('imagem')"
                          class="min-h-28 w-full"
                        />
                        <p v-if="recusada" class="text-xs text-error">{{ recusada }}</p>
                        <UButton :label="ch.usarExemplo" icon="i-lucide-image" size="xs" color="neutral" variant="link" class="px-0" @click="usarExemplo" />
                      </div>
                    </UFormField>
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

        <div class="sticky bottom-0 -mx-3 space-y-2 border-t border-default bg-default/95 px-3 py-3 backdrop-blur">
          <p v-if="tentou && Object.keys(erros).length" class="flex items-center gap-1.5 text-xs text-error">
            <UIcon name="i-lucide-circle-alert" class="size-3.5" />{{ ch.corrija }}
          </p>
          <UButton
            :label="fase === 'aplicando' ? (chancelando ? ch.aplicando : ehPdf ? ch.convertendo : ch.salvando) : (chancelando ? ch.botaoChancelar : ch.botaoSalvar)"
            :icon="chancelando ? 'i-lucide-stamp' : 'i-lucide-upload'"
            :loading="fase === 'aplicando'"
            :disabled="bloqueado"
            block
            @click="aplicar"
          />
          <p v-if="chancelando" class="text-center text-xs text-toned">{{ ch.juridico }}</p>
        </div>
      </div>
    </Transition>
  </div>
</template>
