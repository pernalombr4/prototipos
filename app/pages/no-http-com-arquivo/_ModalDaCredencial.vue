<script setup lang="ts">
/**
 * O modal Nova Credencial (Configurações › Integrações › Credenciais).
 *
 * ⚠️ Cópia do develop em 2026-12-08 (print dev-06): título "Nova Credencial", "Crie uma nova credencial para este
 * workspace.", Tipo (com "?"; Bearer Token, Basic Auth, Api Key), Nome e "Credencial / Token", todos obrigatórios;
 * Cancelar e Criar. Basic Auth pede o usuário e Api Key o nome do cabeçalho (lido no código).
 *
 * PROPOSTA (só na versão Proposta): o tipo "Token com renovação", com o "?" de cada tipo, e as seções "Como obter o
 * token" (método, URL e corpo do login, onde está o token na resposta, validade) e "Como enviar o token" (cabeçalho e
 * prefixo), a frase da renovação e "Testar o login", com o resultado na própria janela.
 */
import type { Credencial, TipoDeCredencial, Validade } from './mocks'
import { AGORA, credenciais, horaDe, slugDe } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  versao: 'hoje' | 'proposta'
  /** Credencial em edição; sem ela, o modal cria uma nova já no tipo "Token com renovação" (na proposta). */
  credencial: Credencial | null
  simularFalha: boolean
}>()

const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ salva: [nome: string, nova: boolean] }>()

const proposta = computed(() => props.versao === 'proposta')

interface Rascunho {
  tipo: TipoDeCredencial
  nome: string
  valor: string
  usuario: string
  cabecalhoDaChave: string
  metodo: 'POST' | 'GET'
  url: string
  corpo: string
  caminhoDoToken: string
  validade: Validade
  caminhoDaValidade: string
  minutos: number
  cabecalho: string
  prefixo: string
}

const vazio = (): Rascunho => ({
  tipo: proposta.value ? 'renovavel' : 'jwt', nome: '', valor: '', usuario: '', cabecalhoDaChave: 'x-api-key',
  metodo: 'POST', url: '', corpo: '{\n  "usuario": "",\n  "senha": ""\n}', caminhoDoToken: 'access_token',
  validade: 'exp', caminhoDaValidade: 'expires_in', minutos: 60, cabecalho: 'Authorization', prefixo: 'Bearer',
})

const r = ref<Rascunho>(vazio())
const tentouSalvar = ref(false)
const teste = ref<'nada' | 'testando' | 'ok' | 'falhou'>('nada')
const resultado = ref<HTMLElement | null>(null)

watch(aberto, (a) => {
  if (!a) return
  tentouSalvar.value = false
  teste.value = 'nada'
  const c = props.credencial
  r.value = c
    ? { ...vazio(), tipo: c.tipo, nome: c.nome, ...(c.login ?? {}) }
    : vazio()
})

const editando = computed(() => !!props.credencial)
const tipos = computed<TipoDeCredencial[]>(() => proposta.value ? ['renovavel', 'jwt', 'basic_auth', 'api_key'] : ['jwt', 'basic_auth', 'api_key'])
const itensDeTipo = computed(() => tipos.value.map(v => ({
  value: v,
  label: props.t.proposta.tipos[v],
  ajuda: props.t.credencial.tiposAjuda[v],
})))
const itensDeValidade = computed(() => (['exp', 'resposta', 'fixa'] as Validade[]).map(v => ({ value: v, label: props.t.credencial.validades[v].rotulo, ajuda: props.t.credencial.validades[v].ajuda })))

const renovavel = computed(() => r.value.tipo === 'renovavel')

const faltando = computed(() => {
  const c = props.t.credencial
  const f: Record<string, string> = {}
  if (!r.value.nome.trim()) f.nome = c.obrigatorio(c.nome)
  if (renovavel.value) {
    if (!r.value.url.trim()) f.url = c.obrigatorio(c.url)
    if (!r.value.caminhoDoToken.trim()) f.caminho = c.obrigatorio(c.caminho)
  }
  else if (!editando.value && !r.value.valor.trim()) f.valor = c.obrigatorio(c.valor)
  return f
})
const erro = (k: string) => tentouSalvar.value ? faltando.value[k] : undefined

const validoAte = computed(() => {
  const min = r.value.validade === 'fixa' ? r.value.minutos : 60
  return horaDe(new Date(AGORA.getTime() + min * 60000))
})

async function testar() {
  teste.value = 'testando'
  await new Promise(res => setTimeout(res, 900))
  teste.value = props.simularFalha ? 'falhou' : 'ok'
  await nextTick()
  resultado.value?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
}

const salvando = ref(false)
async function salvar() {
  tentouSalvar.value = true
  if (Object.keys(faltando.value).length) return
  salvando.value = true
  await new Promise(res => setTimeout(res, 500))
  salvando.value = false
  const login = renovavel.value
    ? { metodo: r.value.metodo, url: r.value.url, corpo: r.value.corpo, caminhoDoToken: r.value.caminhoDoToken, validade: r.value.validade, caminhoDaValidade: r.value.caminhoDaValidade, minutos: r.value.minutos, cabecalho: r.value.cabecalho, prefixo: r.value.prefixo }
    : undefined
  const token = renovavel.value
    ? (teste.value === 'ok' ? { estado: 'valido' as const, ate: new Date(AGORA.getTime() + 3600000) } : teste.value === 'falhou' ? { estado: 'falhou' as const, quando: AGORA, motivo: '401 Unauthorized' } : { estado: 'nunca' as const })
    : undefined
  if (props.credencial) {
    Object.assign(props.credencial, { nome: r.value.nome, tipo: r.value.tipo, login, token: token ?? props.credencial.token })
  }
  else {
    credenciais.value.unshift({ id: Date.now(), nome: r.value.nome, slug: slugDe(r.value.nome), tipo: r.value.tipo, criadaEm: AGORA, login, token })
  }
  emit('salva', r.value.nome, !props.credencial)
  aberto.value = false
}
</script>

<template>
  <UModal
    v-model:open="aberto"
    :title="editando ? t.credencial.tituloEditar : t.credencial.titulo"
    :description="editando ? undefined : t.credencial.descricao"
    :close="false"
    :ui="{ content: renovavel ? 'sm:max-w-xl' : 'sm:max-w-md', body: 'p-0 sm:p-0' }"
  >
    <template #body>
      <div class="flex max-h-[68vh] flex-col gap-4 overflow-y-auto px-5 py-4">
        <UFormField :label="t.credencial.tipo" required :help="proposta ? t.credencial.tiposAjuda[r.tipo] : undefined">
          <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
          <USelect v-model="r.tipo" :items="itensDeTipo" class="w-full" :disabled="editando">
            <template v-if="proposta" #item-trailing="{ item }">
              <UTooltip :text="(item as { ajuda: string }).ajuda" :content="{ side: 'right' }">
                <UIcon name="i-lucide-circle-help" class="size-4 text-muted" />
              </UTooltip>
            </template>
          </USelect>
        </UFormField>

        <UFormField :label="t.credencial.nome" required :error="erro('nome')">
          <UInput v-model="r.nome" class="w-full" />
        </UFormField>

        <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <!-- Tipos de hoje -->
          <div v-if="!renovavel" key="fixo" class="flex flex-col gap-4">
            <UFormField v-if="r.tipo === 'basic_auth'" :label="t.credencial.usuario">
              <UInput v-model="r.usuario" class="w-full" />
            </UFormField>
            <UFormField v-if="r.tipo === 'api_key'" :label="t.credencial.cabecalho">
              <UInput v-model="r.cabecalhoDaChave" class="w-full" :ui="{ base: 'font-mono text-xs' }" />
            </UFormField>
            <UFormField v-if="!editando" :label="t.credencial.valor" required :error="erro('valor')">
              <UInput v-model="r.valor" type="password" class="w-full" />
            </UFormField>
          </div>

          <!-- PROPOSTA: Token com renovação -->
          <div v-else key="renovavel" class="flex flex-col gap-4">
            <section class="flex flex-col gap-3 border-t border-default pt-4">
              <div>
                <h3 class="text-sm font-semibold text-highlighted">{{ t.credencial.login }}</h3>
                <p class="text-sm text-muted">{{ t.credencial.loginAjuda }}</p>
              </div>
              <div class="grid grid-cols-[7rem_1fr] gap-3">
                <UFormField :label="t.credencial.metodo">
                  <USelect v-model="r.metodo" :items="['POST', 'GET']" class="w-full" />
                </UFormField>
                <UFormField :label="t.credencial.url" required :error="erro('url')">
                  <UInput v-model="r.url" placeholder="https://api.example.org/auth/login" class="w-full" :ui="{ base: 'font-mono text-xs' }" />
                </UFormField>
              </div>
              <UFormField :label="t.credencial.corpo" :help="t.credencial.corpoAjuda">
                <UTextarea v-model="r.corpo" :rows="4" autoresize class="w-full" :ui="{ base: 'font-mono text-xs' }" />
              </UFormField>
              <UFormField :label="t.credencial.caminho" :help="t.credencial.caminhoAjuda" required :error="erro('caminho')">
                <UInput v-model="r.caminhoDoToken" class="w-full" :ui="{ base: 'font-mono text-xs' }" />
              </UFormField>
              <UFormField :label="t.credencial.validade" :help="t.credencial.validades[r.validade].ajuda">
                <USelect v-model="r.validade" :items="itensDeValidade" class="w-full">
                  <template #item-trailing="{ item }">
                    <UTooltip :text="(item as { ajuda: string }).ajuda" :content="{ side: 'right' }">
                      <UIcon name="i-lucide-circle-help" class="size-4 text-muted" />
                    </UTooltip>
                  </template>
                </USelect>
              </UFormField>
              <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="-translate-y-1 opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                <UFormField v-if="r.validade === 'resposta'" :label="t.credencial.caminhoDaValidade">
                  <UInput v-model="r.caminhoDaValidade" class="w-full" :ui="{ base: 'font-mono text-xs' }" />
                </UFormField>
                <UFormField v-else-if="r.validade === 'fixa'" :label="t.credencial.minutos">
                  <UInputNumber v-model="r.minutos" :min="1" :max="1440" class="w-40" />
                </UFormField>
              </Transition>
            </section>

            <section class="flex flex-col gap-3 border-t border-default pt-4">
              <h3 class="text-sm font-semibold text-highlighted">{{ t.credencial.envio }}</h3>
              <div class="grid grid-cols-2 gap-3">
                <UFormField :label="t.credencial.cabecalho">
                  <UInput v-model="r.cabecalho" class="w-full" :ui="{ base: 'font-mono text-xs' }" />
                </UFormField>
                <UFormField :label="t.credencial.prefixo">
                  <UInput v-model="r.prefixo" class="w-full" :ui="{ base: 'font-mono text-xs' }" />
                </UFormField>
              </div>
              <p class="font-mono text-xs text-muted">{{ t.credencial.envioAjuda(r.cabecalho, r.prefixo) }}</p>
            </section>

            <p class="flex items-start gap-2 rounded-md border border-default px-3 py-2.5 text-sm text-toned">
              <UIcon name="i-lucide-refresh-cw" class="mt-0.5 size-4 shrink-0 text-primary" />{{ t.credencial.renovacao }}
            </p>

            <div ref="resultado" class="flex flex-col gap-2">
              <UButton
                :label="teste === 'testando' ? t.credencial.testando : t.credencial.testar"
                icon="i-lucide-plug-zap"
                color="neutral"
                variant="outline"
                class="self-start"
                :loading="teste === 'testando'"
                :disabled="!r.url.trim()"
                @click="testar"
              />
              <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                <UAlert v-if="teste === 'ok'" color="success" variant="subtle" icon="i-lucide-circle-check" :title="t.credencial.testeOk(validoAte)" />
                <UAlert v-else-if="teste === 'falhou'" color="error" variant="subtle" icon="i-lucide-circle-x" :title="t.credencial.testeFalhou" />
              </Transition>
            </div>
          </div>
        </Transition>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.credencial.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton :label="editando ? t.credencial.salvar : t.credencial.criar" :loading="salvando" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
