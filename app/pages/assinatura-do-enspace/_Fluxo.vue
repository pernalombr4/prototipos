<script setup lang="ts">
/**
 * Spaceflow > Editor: o fluxo "Integração de terceirizados" com o nó Assinatura eletrônica usando a Assinatura ENSPACE.
 *
 * O canvas e o painel seguem o protótipo do módulo (B7: provedor e credencial num campo só, documento e signatários por
 * escolha, a dica do caminho da lista). PROPOSTA desta demanda:
 * - "Assinatura ENSPACE · Sem credencial" é o 1º valor de Provedor e credencial;
 * - com ela, o painel ganha tipo de documento, verificação de quem assina, a chave do celular na lista e o nível ao
 *   vivo, com os mesmos avisos do Novo envelope; Salvar fica desligado se o nível não atende o tipo;
 * - a saída do nó lista o PDF assinado, o código de validação e os signatários, para o próximo nó usar.
 */
import type { Nivel, TipoDeDocumento, Verificacao } from './mocks'
import { ENVELOPE, nivelDe, provedores, tiposDeDocumento } from './mocks'
import type { Textos } from './textos'
import Verificacoes from './_Verificacoes.vue'
import NivelDaAssinatura from './_Nivel.vue'
import LogoDoProvedor from './_LogoDoProvedor.vue'

const props = defineProps<{ t: Textos }>()
const emit = defineEmits<{ envelope: [number] }>()
const f = computed(() => props.t.fluxo)
const ed = computed(() => props.t.fluxo.editor)
const toast = useToast()

const nome = ref(props.t.fluxo.nos.assinatura)
const credencial = ref('enspace')
const enspace = computed(() => credencial.value === 'enspace')
const titulo = ref('Termo de ciência de segurança · {{ trigger.item.title }}')
const doc = ref<'variavel' | 'fixo'>('variavel')
const sig = ref<'fixos' | 'lista' | 'ambos'>('lista')
const caminho = ref('{{ workflow_input.input.terceirizados }}')
const celular = ref('celular')
const tipo = ref<TipoDeDocumento>('ciencia')
const verificacao = ref<Verificacao[]>(['link'])
const expira = ref(7)
const aguardar = ref(true)
const seNao = ref<'erro' | 'seguir'>('erro')

const itensCredencial = computed(() => [
  [{ type: 'label' as const, label: provedores[0]!.nome }, { label: `${provedores[0]!.nome} · ${ed.value.semCredencial}`, value: 'enspace' }],
  ...provedores.slice(1).map(p => [{ type: 'label' as const, label: p.nome }, ...p.credenciais.map(c => ({ label: c, value: `${p.id}:${c}` }))]),
])
const itensTipo = computed(() => tiposDeDocumento.map(x => ({ label: props.t.tiposDoc[x.id]!, value: x.id })))

const pedeCelular = computed(() => verificacao.value.some(v => v === 'codigoSms' || v === 'codigoWhatsapp'))
const nivel = computed<Nivel>(() => nivelDe([verificacao.value]))
const minimo = computed(() => tiposDeDocumento.find(x => x.id === tipo.value)!.minimo)
const pedeQualificada = computed(() => enspace.value && minimo.value === 'qualificada')
const pedeAvancada = computed(() => enspace.value && minimo.value === 'avancada' && nivel.value === 'simples')
const bloqueado = computed(() => pedeQualificada.value || pedeAvancada.value)

const saidas = computed(() => [
  { chave: '{{ assinatura.status }}', texto: ed.value.saidas.status },
  { chave: '{{ assinatura.signed_file }}', texto: ed.value.saidas.arquivo },
  { chave: '{{ assinatura.validation_code }}', texto: ed.value.saidas.codigo },
  { chave: '{{ assinatura.signers }}', texto: ed.value.saidas.signatarios },
])
async function copiar(x: string) {
  await navigator.clipboard?.writeText(x).catch(() => {})
  toast.add({ title: props.t.geral.copiado, description: x, icon: 'i-lucide-copy', color: 'neutral' })
}

const abasFluxo = computed(() => (['editor', 'execucoes', 'versoes', 'comentarios', 'logs'] as const).map(k => ({ value: k, label: f.value.abas[k] })))
const nos = computed(() => [
  { id: 'gatilho', nome: f.value.nos.gatilho, icone: 'i-lucide-zap' },
  { id: 'gerar', nome: f.value.nos.gerar, icone: 'i-lucide-file-cog' },
  { id: 'assinatura', nome: nome.value || f.value.nos.assinatura, icone: 'i-lucide-signature' },
  { id: 'atualizar', nome: f.value.nos.atualizar, icone: 'i-lucide-file-pen' },
])
const editorAberto = ref(true)
const salvando = ref(false)
async function salvar() {
  salvando.value = true
  await new Promise(r => setTimeout(r, 600))
  salvando.value = false
  toast.add({ title: props.t.geral.salvo, icon: 'i-lucide-check', color: 'success' })
}
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <!-- Abas do fluxo (cópia do protótipo do módulo) -->
    <div class="flex items-center gap-4 border-b border-default px-6 pt-3">
      <h1 class="pb-2 text-sm font-semibold text-highlighted">Integração de terceirizados</h1>
      <UBadge :label="f.publicado" color="success" variant="soft" size="sm" class="mb-2" />
      <UTabs model-value="editor" :items="abasFluxo" :content="false" variant="link" size="sm" color="primary" />
    </div>

    <div class="flex min-h-0 flex-1">
      <div class="relative flex min-w-0 flex-1 items-center justify-center overflow-x-auto bg-[radial-gradient(var(--ui-border)_1px,transparent_1px)] [background-size:16px_16px]">
        <div class="flex items-start px-6">
          <template v-for="(n, i) in nos" :key="n.id">
            <button
              type="button"
              class="flex w-32 flex-col items-center gap-2 rounded-md p-2 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-primary"
              :aria-pressed="n.id === 'assinatura' && editorAberto"
              @click="editorAberto = n.id === 'assinatura'"
            >
              <span
                class="flex size-12 items-center justify-center rounded-lg border-2 bg-default ring-4 transition-[border-color,box-shadow]"
                :class="n.id === 'assinatura' && editorAberto ? 'border-primary ring-primary/20' : 'border-default ring-transparent'"
              >
                <UIcon :name="n.icone" class="size-5 text-highlighted" />
              </span>
              <span class="text-center text-xs font-medium text-highlighted">{{ n.nome }}</span>
              <LogoDoProvedor v-if="n.id === 'assinatura' && enspace" id="enspace" tamanho="sm" />
            </button>
            <span v-if="i < nos.length - 1" class="mt-8 h-px w-10 shrink-0 border-t-2 border-dashed border-accented" aria-hidden="true" />
          </template>
        </div>
      </div>

      <aside v-if="editorAberto" class="flex w-[28rem] shrink-0 animate-[entrada_.25s_ease-out_both] flex-col border-l border-default bg-default" :aria-label="f.nos.assinatura">
        <header class="flex items-center gap-2 border-b border-default px-4 py-3">
          <UIcon name="i-lucide-signature" class="size-4 text-muted" />
          <h2 class="flex-1 font-semibold text-highlighted">{{ f.nos.assinatura }}</h2>
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.geral.fechar" @click="editorAberto = false" />
        </header>

        <div class="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-4">
          <p class="text-sm text-muted">{{ ed.desc }}</p>
          <UFormField :label="ed.nome"><UInput v-model="nome" class="w-full" /></UFormField>
          <UFormField :label="ed.provedor">
            <USelect v-model="credencial" :items="itensCredencial" value-key="value" class="w-full" />
          </UFormField>
          <UAlert v-if="enspace" color="info" variant="subtle" icon="i-lucide-zap" :description="ed.saiNaHora" class="animate-[entrada_.2s_ease-out_both]" />

          <USeparator :label="ed.envelope" />
          <UFormField :label="ed.titulo"><UInput v-model="titulo" class="w-full font-mono" /></UFormField>
          <UFormField :label="ed.mensagem"><UTextarea :rows="2" autoresize class="w-full" /></UFormField>
          <UFormField :label="ed.documento">
            <URadioGroup v-model="doc" :items="[{ value: 'variavel', label: ed.docVariavel }, { value: 'fixo', label: ed.docFixo }]" orientation="horizontal" variant="table" size="sm" />
          </UFormField>
          <UInput v-if="doc === 'variavel'" model-value="{{ gerar_arquivo.file }}" class="w-full font-mono" />
          <div v-else class="rounded-md border border-dashed border-accented px-3 py-4 text-center text-sm text-muted">{{ ed.soltar }}</div>
          <UFormField v-if="enspace" :label="t.novo.tipo" :help="t.novo.tipoAjuda">
            <USelect v-model="tipo" :items="itensTipo" value-key="value" class="w-full" />
          </UFormField>

          <UFormField :label="ed.signatarios">
            <URadioGroup v-model="sig" :items="[{ value: 'fixos', label: ed.sigFixos }, { value: 'lista', label: ed.sigLista }, { value: 'ambos', label: ed.sigAmbos }]" orientation="horizontal" variant="table" size="sm" />
          </UFormField>
          <div v-if="sig !== 'fixos'" class="space-y-3 rounded-md border border-default p-3">
            <UFormField :label="ed.caminho"><UInput v-model="caminho" class="w-full font-mono" /></UFormField>
            <p class="text-xs font-medium text-muted">{{ ed.chaves }}</p>
            <div class="grid grid-cols-2 gap-2">
              <UFormField :label="ed.chaveNome" size="sm"><UInput model-value="nome" size="sm" class="w-full font-mono" /></UFormField>
              <UFormField :label="ed.chaveEmail" size="sm"><UInput model-value="email" size="sm" class="w-full font-mono" /></UFormField>
              <UFormField :label="ed.chaveOrdem" size="sm"><UInput model-value="ordem" size="sm" class="w-full font-mono" /></UFormField>
              <UFormField v-if="enspace && pedeCelular" :label="ed.chaveCelular" size="sm" class="animate-[entrada_.2s_ease-out_both]">
                <UInput v-model="celular" size="sm" class="w-full font-mono" />
              </UFormField>
            </div>
            <p v-if="enspace && pedeCelular" class="text-xs text-muted">{{ ed.celularAjuda }}</p>
          </div>
          <div v-if="sig !== 'lista'" class="rounded-md border border-dashed border-accented px-3 py-3 text-sm text-muted">
            Ana Ribeiro · ana.ribeiro@vertice.example
          </div>

          <template v-if="enspace">
            <USeparator :label="ed.verificacao" />
            <p class="text-xs text-muted">{{ ed.verificacaoAjuda }}</p>
            <Verificacoes v-model="verificacao" :t="t" compacto />
            <UFormField :label="t.novo.nivel">
              <NivelDaAssinatura :t="t" :nivel="nivel" :minimo="minimo" />
            </UFormField>
            <UAlert
              v-if="pedeQualificada"
              color="error"
              variant="subtle"
              icon="i-lucide-badge-alert"
              :description="t.novo.precisaQualificada(t.tiposDoc[tipo]!)"
              :actions="[{ label: t.novo.usarCertisign, color: 'error', variant: 'outline', icon: 'i-lucide-arrow-right', onClick: () => { credencial = 'certisign:Certisign Contratos' } }]"
              class="animate-[entrada_.25s_ease-out_both]"
            />
            <UAlert
              v-else-if="pedeAvancada"
              color="warning"
              variant="subtle"
              icon="i-lucide-shield-alert"
              :description="t.novo.precisaAvancada(t.tiposDoc[tipo]!)"
              :actions="[{ label: t.novo.exigirCodigo, color: 'warning', variant: 'outline', icon: 'i-lucide-mail-check', onClick: () => { verificacao = ['codigoEmail'] } }]"
              class="animate-[entrada_.25s_ease-out_both]"
            />
          </template>

          <USeparator :label="ed.configuracoes" />
          <UFormField :label="ed.expira"><UInputNumber v-model="expira" :min="1" class="w-32" /></UFormField>
          <USwitch v-model="aguardar" :label="ed.aguardar" :description="ed.aguardarAjuda" />
          <UFormField v-if="aguardar" :label="ed.seNao">
            <URadioGroup v-model="seNao" :items="[{ value: 'erro', label: ed.seNaoErro }, { value: 'seguir', label: ed.seNaoSeguir }]" size="sm" />
          </UFormField>

          <template v-if="enspace">
            <USeparator :label="ed.saida" />
            <p class="text-xs text-muted">{{ ed.saidaAjuda }}</p>
            <ul class="divide-y divide-default overflow-hidden rounded-md border border-default">
              <li v-for="s in saidas" :key="s.chave" class="flex items-center gap-2 px-3 py-2">
                <span class="min-w-0 flex-1">
                  <code class="block truncate text-xs text-highlighted">{{ s.chave }}</code>
                  <span class="block text-xs text-muted">{{ s.texto }}</span>
                </span>
                <UButton icon="i-lucide-copy" color="neutral" variant="ghost" size="xs" :aria-label="`${t.geral.copiar} ${s.chave}`" @click="copiar(s.chave)" />
              </li>
            </ul>
          </template>
        </div>

        <footer class="flex items-center justify-end gap-2 border-t border-default px-4 py-3">
          <span v-if="bloqueado" class="mr-auto text-xs text-error">{{ ed.bloqueado }}</span>
          <UButton :label="t.geral.cancelar" color="neutral" variant="ghost" @click="editorAberto = false" />
          <UButton :label="t.geral.salvar" :disabled="bloqueado" :loading="salvando" @click="salvar" />
        </footer>
      </aside>
    </div>

    <!-- Última execução: leva ao envelope que este nó criou -->
    <button
      type="button"
      class="group flex items-center gap-2 border-t border-default bg-elevated/40 px-6 py-2 text-left text-xs text-muted transition-colors hover:bg-elevated"
      @click="emit('envelope', ENVELOPE.termoObra)"
    >
      <UIcon name="i-lucide-history" class="size-3.5" />
      <span>{{ f.abas.execucoes }} · #25108 · ENV-421</span>
      <span class="ml-auto flex items-center gap-1 font-medium text-primary">{{ t.tarefa.abrir }}<UIcon name="i-lucide-arrow-right" class="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
    </button>
  </div>
</template>
