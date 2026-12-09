<script setup lang="ts">
/**
 * O modal do nó Requisição HTTP no Spaceflow.
 *
 * ⚠️ Cópia do develop em 2026-12-08 (prints dev-01 a dev-04): cabeçalho com o globo e o nome do nó, as faixas ENTRADA
 * e SAÍDA dos lados, Nome do Nó com "?", as abas Requisição e Resposta em 2 metades. Requisição: Método e URL lado a
 * lado; separador Autenticação com Credencial; separador Configurações Adicionais com Timeout (ms); acordeão Corpo (só
 * em POST, PUT e PATCH, com JSON e Construtor de JSON), Parâmetros de Consulta (n) e Cabeçalhos (n), com as linhas
 * numeradas e a engrenagem. Resposta: Schema de Saída (tabela, Importar JSON, Adicionar) e Mapear Resposta (legado).
 * Rodapé: "Modificado", Cancelar e Salvar e fechar.
 *
 * PROPOSTA (só na versão Proposta), sem selo nem cor de destaque:
 *  1. Credencial: o tipo legível na lista ("Token com renovação") e a frase do que a credencial faz, embaixo;
 *  2. Corpo: mais 2 modos, "Formulário com arquivo" (multipart/form-data) e "Arquivo" (binário), com o seletor de
 *     arquivo do item ou de outro nó;
 *  3. Resposta: "Formato da resposta" (Dados ou Arquivo). Em Arquivo: Nome do arquivo, Tipos aceitos, o limite e a
 *     frase da saída; o Schema de Saída sai, porque a resposta não é JSON.
 */
import type { ConfiguracaoHttp, FormatoDaResposta, IdDoNoHttp, Metodo, ModoDoCorpo, TipoAceito } from './mocks'
import { credenciais } from './mocks'
import type { Textos } from './textos'
import SeletorDeArquivo from './_SeletorDeArquivo.vue'

const props = defineProps<{
  t: Textos
  versao: 'hoje' | 'proposta'
  id: IdDoNoHttp
  /** Abre direto na aba Resposta. */
  abaInicial?: 'requisicao' | 'resposta'
}>()

const aberto = defineModel<boolean>('open', { default: false })
const config = defineModel<ConfiguracaoHttp>('config', { required: true })
const emit = defineEmits<{ salvar: [config: ConfiguracaoHttp], gerenciarCredenciais: [] }>()

const proposta = computed(() => props.versao === 'proposta')

/** Rascunho: o modal só grava em Salvar e fechar. */
const rascunho = ref<ConfiguracaoHttp>(structuredClone(toRaw(config.value)))
const aba = ref<'requisicao' | 'resposta'>('requisicao')
const secoes = ref<string[]>(['corpo', 'cabecalhos'])

watch(aberto, (a) => {
  if (!a) return
  rascunho.value = structuredClone(toRaw(config.value))
  aba.value = props.abaInicial ?? 'requisicao'
  secoes.value = ['corpo', 'cabecalhos']
})

const modificado = computed(() => JSON.stringify(rascunho.value) !== JSON.stringify(config.value))

const metodos: Metodo[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']
const temCorpo = computed(() => ['POST', 'PUT', 'PATCH'].includes(rascunho.value.metodo))

function alternar(s: string) {
  secoes.value = secoes.value.includes(s) ? secoes.value.filter(x => x !== s) : [...secoes.value, s]
}

/* ---------- credencial ---------- */
const itensDeCredencial = computed(() => credenciais.value
  .filter(c => proposta.value || c.tipo !== 'renovavel')
  .map(c => ({ value: c.id, label: c.nome, description: proposta.value ? props.t.proposta.tipos[c.tipo] : c.tipo })))
const credencialEscolhida = computed(() => credenciais.value.find(c => c.id === rascunho.value.credencial))

/* ---------- corpo ---------- */
const modos = computed<ModoDoCorpo[]>(() => proposta.value ? ['json', 'construtor', 'formulario', 'arquivo'] : ['json', 'construtor'])
const rotuloDoModo = (m: ModoDoCorpo) => m === 'json' ? props.t.modal.json : m === 'construtor' ? props.t.modal.construtor : props.t.proposta.modos[m]
const corpoComArquivo = computed(() => proposta.value && (rascunho.value.corpo === 'formulario' || rascunho.value.corpo === 'arquivo'))
const modoVisivel = computed<ModoDoCorpo>(() => modos.value.includes(rascunho.value.corpo) ? rascunho.value.corpo : 'json')

const itensDeTipoDeParte = computed(() => (['texto', 'arquivo'] as const).map(v => ({ value: v, label: props.t.proposta.tiposDeParte[v] })))
function adicionarParte() {
  rascunho.value.partes.push({ chave: '', tipo: 'texto', valor: '' })
}

function formatarJson() {
  try { rascunho.value.corpoJson = JSON.stringify(JSON.parse(rascunho.value.corpoJson), null, 2) }
  catch { /* o editor do produto também deixa o texto como está */ }
}

/* ---------- resposta ---------- */
const formato = computed<FormatoDaResposta>(() => proposta.value ? rascunho.value.resposta : 'dados')
const itensDeFormato = computed(() => (['dados', 'arquivo'] as const).map(v => ({
  value: v, label: props.t.proposta.formatos[v].rotulo, ajuda: props.t.proposta.formatos[v].ajuda,
})))
const itensDeTipoAceito = computed(() => (['pdf', 'imagem', 'word', 'qualquer'] as TipoAceito[]).map(v => ({ value: v, label: props.t.proposta.tipos2[v] })))
watch(() => rascunho.value.tiposAceitos, (novo, velho) => {
  if (novo.includes('qualquer') && !velho?.includes('qualquer')) rascunho.value.tiposAceitos = ['qualquer']
  else if (novo.length > 1 && novo.includes('qualquer')) rascunho.value.tiposAceitos = novo.filter(x => x !== 'qualquer')
})

/** Cabeçalhos mostrados: com corpo de arquivo, o content-type sai, porque o ENSPACE define. */
const cabecalhosVisiveis = computed(() => corpoComArquivo.value ? rascunho.value.cabecalhos.filter(c => c.chave.toLowerCase() !== 'content-type') : rascunho.value.cabecalhos)

function salvar() {
  config.value = structuredClone(toRaw(rascunho.value))
  emit('salvar', config.value)
  aberto.value = false
}
</script>

<template>
  <UModal
    v-model:open="aberto"
    :close="{ 'aria-label': t.modal.fechar }"
    :ui="{ content: 'sm:max-w-xl overflow-visible', body: 'p-0 sm:p-0', header: 'min-h-0 py-3' }"
  >
    <template #title>
      <span class="flex items-center gap-2"><UIcon name="i-lucide-globe" class="size-4 text-muted" />{{ rascunho.nome || t.nos.http.titulo }}</span>
    </template>
    <template #description><span class="sr-only">{{ t.modal.descricao }}</span></template>

    <template #body>
      <!-- Faixas ENTRADA e SAÍDA (cópia do develop) -->
      <span class="pointer-events-none absolute -left-9 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-primary sm:flex" aria-hidden="true">
        <UIcon name="i-lucide-arrow-right-to-line" class="size-4" /><span class="rotate-180 [writing-mode:vertical-rl]">{{ t.modal.entrada }}</span>
      </span>
      <span class="pointer-events-none absolute -right-9 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-success sm:flex" aria-hidden="true">
        <UIcon name="i-lucide-arrow-right-from-line" class="size-4" /><span class="[writing-mode:vertical-rl]">{{ t.modal.saida }}</span>
      </span>

      <div class="flex max-h-[68vh] flex-col gap-4 overflow-y-auto px-5 py-4">
        <UFormField :label="t.modal.nomeDoNo">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <UInput v-model="rascunho.nome" class="w-full" />
        </UFormField>

        <!-- Abas Requisição e Resposta (cópia do develop) -->
        <div class="grid grid-cols-2 gap-1" role="tablist">
          <UButton
            v-for="a in (['requisicao', 'resposta'] as const)"
            :key="a"
            :label="a === 'requisicao' ? t.modal.requisicao : t.modal.resposta"
            block
            role="tab"
            :aria-selected="aba === a"
            :color="aba === a ? 'primary' : 'neutral'"
            :variant="aba === a ? 'solid' : 'ghost'"
            @click="aba = a"
          />
        </div>

        <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <!-- ===================== REQUISIÇÃO ===================== -->
          <div v-if="aba === 'requisicao'" key="req" class="flex flex-col gap-4">
            <div class="grid grid-cols-2 gap-3">
              <UFormField :label="t.modal.metodo">
                <USelect v-model="rascunho.metodo" :items="metodos" class="w-full" />
              </UFormField>
              <UFormField :label="t.modal.url" required>
                <UInput v-model="rascunho.url" class="w-full" :ui="{ base: 'font-mono text-xs' }" />
              </UFormField>
            </div>

            <USeparator :label="t.modal.autenticacao" />
            <UFormField :label="t.modal.credencial">
              <USelectMenu
                v-model="rascunho.credencial"
                :items="itensDeCredencial"
                value-key="value"
                :placeholder="t.modal.selecione"
                :search-input="{ placeholder: t.modal.buscar }"
                class="w-full"
              />
              <template v-if="proposta && credencialEscolhida" #help>
                <span class="flex flex-col gap-1">
                  <span>{{ credencialEscolhida.tipo === 'renovavel' ? t.proposta.credencialRenovavel : credencialEscolhida.tipo === 'jwt' ? t.proposta.credencialFixa : t.credencial.tiposAjuda[credencialEscolhida.tipo] }}</span>
                  <UButton :label="t.proposta.gerenciar" icon="i-lucide-key-round" color="neutral" variant="outline" size="xs" class="self-start" @click="emit('gerenciarCredenciais')" />
                </span>
              </template>
            </UFormField>

            <USeparator :label="t.modal.configAdicionais" />
            <UFormField :label="t.modal.timeout">
              <UInputNumber v-model="rascunho.timeout" :min="1000" :max="120000" :step="1000" :locale="t.locale" class="w-full" />
            </UFormField>

            <!-- Acordeão (cópia do develop) -->
            <div class="flex flex-col divide-y divide-(--ui-border)">
              <!-- Corpo -->
              <div v-if="temCorpo" class="py-1">
                <button type="button" class="flex w-full items-center gap-2 py-2 text-left text-sm font-semibold text-highlighted" :aria-expanded="secoes.includes('corpo')" @click="alternar('corpo')">
                  <UIcon name="i-lucide-braces" class="size-4" />{{ t.modal.corpo }}
                  <UIcon :name="secoes.includes('corpo') ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="ml-auto size-4" />
                </button>
                <div v-if="secoes.includes('corpo')" class="flex flex-col gap-3 pb-3 pt-1">
                  <div class="grid grid-cols-2 gap-1" role="tablist">
                    <UButton
                      v-for="m in modos"
                      :key="m"
                      :label="rotuloDoModo(m)"
                      block
                      size="sm"
                      role="tab"
                      :aria-selected="modoVisivel === m"
                      :color="modoVisivel === m ? 'primary' : 'neutral'"
                      :variant="modoVisivel === m ? 'solid' : 'ghost'"
                      class="transition-colors"
                      @click="rascunho.corpo = m"
                    />
                  </div>
                  <p v-if="proposta" class="text-xs text-muted">{{ t.proposta.modosAjuda[modoVisivel] }}</p>

                  <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                    <!-- JSON (cópia) -->
                    <div v-if="modoVisivel === 'json'" key="json" class="flex flex-col gap-1.5">
                      <p class="text-sm font-medium text-highlighted">{{ t.modal.corpo }}</p>
                      <UButton :label="t.modal.formatar" color="neutral" variant="soft" size="xs" class="self-start" @click="formatarJson" />
                      <UTextarea v-model="rascunho.corpoJson" :rows="6" autoresize class="w-full" :ui="{ base: 'font-mono text-xs' }" />
                    </div>

                    <!-- Construtor de JSON (maquete) -->
                    <div v-else-if="modoVisivel === 'construtor'" key="construtor" class="grid grid-cols-2 gap-2">
                      <UInput model-value="tipo" :aria-label="t.modal.chave" :ui="{ base: 'font-mono text-xs' }" />
                      <UInput model-value="peticao_inicial" :aria-label="t.modal.valor" :ui="{ base: 'font-mono text-xs' }" />
                    </div>

                    <!-- PROPOSTA: Formulário com arquivo -->
                    <div v-else-if="modoVisivel === 'formulario'" key="formulario" class="flex flex-col gap-2">
                      <div class="grid grid-cols-[1fr_7rem_1.4fr_2rem] gap-2 px-0.5 text-xs font-medium text-muted">
                        <span>{{ t.proposta.parteChave }}</span><span>{{ t.proposta.parteTipo }}</span><span>{{ t.proposta.parteValor }}</span><span />
                      </div>
                      <TransitionGroup enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
                        <div v-for="(p, i) in rascunho.partes" :key="i" class="grid grid-cols-[1fr_7rem_1.4fr_2rem] items-center gap-2">
                          <UInput v-model="p.chave" :aria-label="t.proposta.parteChave" :ui="{ base: 'font-mono text-xs' }" />
                          <USelect v-model="p.tipo" :items="itensDeTipoDeParte" :aria-label="t.proposta.parteTipo" @update:model-value="p.valor = ''" />
                          <SeletorDeArquivo v-if="p.tipo === 'arquivo'" v-model="p.valor" :t="t" :aria-label="t.proposta.parteValor" />
                          <UInput v-else v-model="p.valor" :placeholder="t.proposta.textoPlaceholder" :aria-label="t.proposta.parteValor" :ui="{ base: 'font-mono text-xs' }" />
                          <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="xs" :aria-label="t.proposta.removerParte" @click="rascunho.partes.splice(i, 1)" />
                        </div>
                      </TransitionGroup>
                      <UButton :label="t.proposta.adicionarParte" icon="i-lucide-plus" color="neutral" variant="outline" size="xs" class="self-start" @click="adicionarParte" />
                    </div>

                    <!-- PROPOSTA: Arquivo -->
                    <UFormField v-else key="arquivo" :label="t.proposta.arquivoDoCorpo" :help="t.proposta.arquivoDoCorpoAjuda">
                      <SeletorDeArquivo v-model="rascunho.arquivoDoCorpo" :t="t" />
                    </UFormField>
                  </Transition>

                  <p v-if="corpoComArquivo" class="flex items-start gap-1.5 text-xs text-muted">
                    <UIcon name="i-lucide-info" class="mt-0.5 size-3.5 shrink-0" />{{ t.proposta.contentTypeAuto }}
                  </p>
                </div>
              </div>

              <!-- Parâmetros de Consulta -->
              <div class="py-1">
                <button type="button" class="flex w-full items-center gap-2 py-2 text-left text-sm font-semibold text-highlighted" :aria-expanded="secoes.includes('parametros')" @click="alternar('parametros')">
                  <UIcon name="i-lucide-link" class="size-4" />{{ t.modal.parametros(rascunho.parametros.length) }}
                  <UIcon :name="secoes.includes('parametros') ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="ml-auto size-4" />
                </button>
                <div v-if="secoes.includes('parametros')" class="flex flex-col gap-2 pb-3">
                  <div v-for="(p, i) in rascunho.parametros" :key="i" class="grid grid-cols-2 gap-2">
                    <UInput v-model="p.chave" :aria-label="t.modal.chave" :ui="{ base: 'font-mono text-xs' }" />
                    <UInput v-model="p.valor" :aria-label="t.modal.valor" :ui="{ base: 'font-mono text-xs' }" />
                  </div>
                  <UButton :label="t.modal.adicionar" color="primary" variant="soft" size="xs" class="self-start" @click="rascunho.parametros.push({ chave: '', valor: '' })" />
                </div>
              </div>

              <!-- Cabeçalhos -->
              <div class="py-1">
                <button type="button" class="flex w-full items-center gap-2 py-2 text-left text-sm font-semibold text-highlighted" :aria-expanded="secoes.includes('cabecalhos')" @click="alternar('cabecalhos')">
                  <UIcon name="i-lucide-file" class="size-4" />{{ t.modal.cabecalhos(cabecalhosVisiveis.length) }}
                  <UIcon :name="secoes.includes('cabecalhos') ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="ml-auto size-4" />
                </button>
                <div v-if="secoes.includes('cabecalhos')" class="flex flex-col gap-1 pb-3">
                  <div v-for="(c, i) in cabecalhosVisiveis" :key="c.chave" class="flex items-center gap-3 rounded-md px-2 py-2 transition-colors hover:bg-elevated">
                    <span class="flex h-5 w-6 items-center justify-center rounded bg-primary text-[11px] font-semibold text-inverted">{{ String(i + 1).padStart(2, '0') }}</span>
                    <span class="font-medium text-primary">{{ c.chave }}</span>
                    <span class="truncate font-mono text-xs text-muted">{{ c.valor }}</span>
                    <UIcon name="i-lucide-settings" class="ml-auto size-4 text-muted" />
                  </div>
                  <UButton :label="t.modal.adicionar" color="primary" variant="soft" size="xs" class="ml-2 mt-1 self-start" />
                </div>
              </div>
            </div>
          </div>

          <!-- ===================== RESPOSTA ===================== -->
          <div v-else key="res" class="flex flex-col gap-4">
            <!-- PROPOSTA: formato da resposta -->
            <template v-if="proposta">
              <UFormField :label="t.proposta.formato" :help="t.proposta.formatos[rascunho.resposta].ajuda">
                <USelect v-model="rascunho.resposta" :items="itensDeFormato" class="w-full">
                  <template #item-trailing="{ item }">
                    <UTooltip :text="(item as { ajuda: string }).ajuda" :content="{ side: 'right' }">
                      <UIcon name="i-lucide-circle-help" class="size-4 text-muted" />
                    </UTooltip>
                  </template>
                </USelect>
              </UFormField>

              <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="-translate-y-1 opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
                <div v-if="formato === 'arquivo'" class="flex flex-col gap-4">
                  <UFormField :label="t.proposta.nomeDoArquivo" :help="t.proposta.nomeAjuda">
                    <UInput v-model="rascunho.nomeDoArquivo" :placeholder="t.proposta.nomePlaceholder" class="w-full" :ui="{ base: 'font-mono text-xs' }" />
                  </UFormField>
                  <UFormField :label="t.proposta.tiposAceitos" :help="`${t.proposta.tiposAjuda} ${t.proposta.limite}`">
                    <USelectMenu v-model="rascunho.tiposAceitos" :items="itensDeTipoAceito" value-key="value" multiple :search-input="false" class="w-full" />
                  </UFormField>
                  <p class="flex items-start gap-2 rounded-md border border-default px-3 py-2.5 text-sm text-toned">
                    <UIcon name="i-lucide-arrow-right-from-line" class="mt-0.5 size-4 shrink-0 text-success" />{{ t.proposta.saida }}
                  </p>
                </div>
              </Transition>
            </template>

            <!-- Schema de Saída e legado (cópia do develop) -->
            <template v-if="formato === 'dados'">
              <USeparator :label="t.modal.schema" />
              <p class="text-xs text-muted">{{ t.modal.schemaAjuda }}</p>
              <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-highlighted">{{ t.modal.schema }}</p>
                <UButton :label="t.modal.importarJson" icon="i-lucide-upload" color="primary" variant="link" size="xs" />
              </div>
              <div class="overflow-x-auto rounded-md border border-default">
                <div class="grid min-w-[34rem] grid-cols-5 border-b border-default px-3 py-2 text-xs font-semibold text-highlighted">
                  <span v-for="c in t.modal.colunas" :key="c">{{ c }}</span>
                </div>
                <div class="flex flex-col items-center gap-2 py-6 text-sm text-muted">
                  <UIcon name="i-lucide-inbox" class="size-6 text-primary" />{{ t.modal.nenhumDado }}
                  <UButton :label="t.modal.adicionar" trailing-icon="i-lucide-plus" color="primary" variant="soft" size="xs" />
                </div>
              </div>
              <USeparator :label="t.modal.legado" />
              <p class="text-xs text-muted">{{ t.modal.legadoAjuda }}</p>
            </template>
          </div>
        </Transition>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full items-center gap-2">
        <span v-if="modificado" class="flex items-center gap-1.5 text-sm text-warning"><span class="size-1.5 rounded-full bg-warning" />{{ t.modal.modificado }}</span>
        <template v-if="modificado">
          <UButton class="ml-auto" :label="t.modal.cancelar" color="neutral" variant="outline" @click="aberto = false" />
          <UButton :label="t.modal.salvarEFechar" icon="i-lucide-check" @click="salvar" />
        </template>
        <UButton v-else class="ml-auto" :label="t.modal.fechar" @click="aberto = false" />
      </div>
    </template>
  </UModal>
</template>
