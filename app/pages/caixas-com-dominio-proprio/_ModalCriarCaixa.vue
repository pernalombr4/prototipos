<script setup lang="ts">
/**
 * O modal "Criar Caixa de E-mail".
 *
 * ⚠️ Cópia do develop (prints dev-02 e dev-03): título, Nome em linha inteira, E-mail e Provedor lado a lado, os 3
 * obrigatórios com o "!" vermelho, placeholders "Por favor digite", "Ex: joao.silva" e "Por favor selecione", e o
 * Salvar em linha inteira. O campo E-mail recebe só a parte antes do @. Salvo, fecha com "Dados salvos com sucesso!".
 *
 * PROPOSTA (só na versão Proposta):
 *  - o Provedor lista, além do domínio do ENSPACE, os domínios do workspace. Os verificados se escolhem; os pendentes
 *    e com falha aparecem desabilitados, com o estado, para quem administra saber por que não estão disponíveis;
 *  - "Adicionar domínio" abaixo do Provedor leva à tela Domínios;
 *  - a ajuda diz o que muda com o domínio, e a linha "Endereço da caixa" mostra o endereço final;
 *  - na caixa do domínio do escritório, o Salvar não fecha: o modal passa ao encaminhamento (`_ComoReceber.vue`);
 *  - com `caixa`, o modal edita: o Nome se edita; o E-mail e o Provedor ficam fixos, com o motivo embaixo; na caixa
 *    que é o remetente padrão, 1 linha só de leitura diz isso e onde se troca (o controle fica na lista).
 */
import type { CaixaDeEmail } from './mocks'
import { DOMINIO_ENSPACE, caixas, dominios, remetentePadrao } from './mocks'
import ComoReceber from './_ComoReceber.vue'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  versao: 'hoje' | 'proposta'
  /** Domínio que já vem escolhido (a partir de "Criar caixa neste domínio"). */
  dominioInicial?: string | null
  /** A caixa em edição. Sem ela, o modal cria. */
  caixa?: CaixaDeEmail | null
}>()

const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ criada: [caixa: CaixaDeEmail], editada: [id: number, nome: string], irParaDominios: [] }>()

const toast = useToast()
const nome = ref('')
const local = ref('')
const provedor = ref<string | undefined>()
const tentouSalvar = ref(false)
const salvando = ref(false)
const criada = ref<CaixaDeEmail | null>(null)

watch(aberto, (a) => {
  if (!a) return
  const c = props.caixa
  nome.value = c?.name ?? ''
  local.value = c ? c.email.split('@')[0]! : ''
  provedor.value = c ? c.email.split('@')[1] : props.dominioInicial ?? undefined
  tentouSalvar.value = false
  criada.value = null
})

const proposta = computed(() => props.versao === 'proposta')
const editando = computed(() => !!props.caixa)

const itensDeProvedor = computed(() => {
  if (!proposta.value) return [{ value: DOMINIO_ENSPACE, label: DOMINIO_ENSPACE }]
  const p = props.t.modalCaixa.proposta
  return [
    [{ type: 'label' as const, label: p.grupoEnspace }, { value: DOMINIO_ENSPACE, label: DOMINIO_ENSPACE, icon: 'i-lucide-server' }],
    [
      { type: 'label' as const, label: p.grupoWorkspace },
      ...dominios.value.map(d => ({ value: d.dominio, label: d.dominio, icon: 'i-lucide-globe', disabled: d.estado !== 'verificado', estado: d.estado })),
    ],
  ]
})

/** O produto grava só a parte antes do @, em minúsculas. */
const parteLocal = computed(() => local.value.split('@')[0]!.trim().toLowerCase())
const endereco = computed(() => parteLocal.value && provedor.value ? `${parteLocal.value}@${provedor.value}` : '')
const duplicado = computed(() => !editando.value && !!endereco.value && caixas.value.some(c => c.email === endereco.value))

const erros = computed(() => ({
  nome: tentouSalvar.value && !nome.value.trim() ? props.t.modalCaixa.obrigatorio : undefined,
  email: tentouSalvar.value && !parteLocal.value ? props.t.modalCaixa.obrigatorio : duplicado.value ? props.t.modalCaixa.proposta.jaExiste : undefined,
  provedor: tentouSalvar.value && !provedor.value ? props.t.modalCaixa.obrigatorio : undefined,
}))

async function salvar() {
  tentouSalvar.value = true
  if (erros.value.nome || erros.value.email || erros.value.provedor) return
  salvando.value = true
  await new Promise(r => setTimeout(r, 700))
  salvando.value = false
  if (props.caixa) {
    emit('editada', props.caixa.id, nome.value.trim())
    toast.add({ title: props.t.edicao.toast(nome.value.trim()), color: 'success', icon: 'i-lucide-circle-check' })
    aberto.value = false
    return
  }
  const dom = dominios.value.find(d => d.dominio === provedor.value) ?? null
  const caixa: CaixaDeEmail = {
    id: Date.now(), name: nome.value.trim(), email: endereco.value, type: 'screening', status: 'active', created_at: new Date(),
    dominioId: dom?.id ?? null,
    encaminharPara: dom ? `${parteLocal.value.replace(/\./g, '-')}-${dom.dominio.replace(/\./g, '-')}@${DOMINIO_ENSPACE}` : null,
    ultimoRecebido: null,
  }
  emit('criada', caixa)
  toast.add({ title: props.t.caixas.salvo, color: 'success', icon: 'i-lucide-circle-check' })
  if (proposta.value && dom) criada.value = caixa
  else aberto.value = false
}
</script>

<template>
  <UModal
    v-model:open="aberto"
    :title="criada ? t.modalCaixa.proposta.criada : editando ? t.edicao.titulo : t.modalCaixa.titulo"
    :close="{ 'aria-label': t.detalhe.fechar }"
    :ui="{ content: 'sm:max-w-lg', footer: 'justify-stretch' }"
  >
    <template #body>
      <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-x-2" leave-active-class="transition duration-100" leave-to-class="opacity-0">
        <!-- PROPOSTA: depois de salvar a caixa no domínio do escritório -->
        <div v-if="criada" key="receber" class="flex flex-col gap-3">
          <p class="flex items-center gap-2 text-sm font-medium text-highlighted">
            <UIcon name="i-lucide-inbox" class="size-4 text-primary" />{{ criada.name }} · {{ criada.email }}
          </p>
          <ComoReceber :t="t" :caixa="criada" />
        </div>

        <div v-else key="form" class="flex flex-col gap-4">
          <UFormField :label="t.modalCaixa.nome" required :error="erros.nome">
            <UInput v-model="nome" :placeholder="t.modalCaixa.porFavorDigite" class="w-full" autofocus />
          </UFormField>
          <div class="grid gap-3 sm:grid-cols-2">
            <UFormField :label="t.modalCaixa.email" required :error="erros.email">
              <UInput v-model="local" :placeholder="t.modalCaixa.exemplo" :disabled="editando" class="w-full" />
            </UFormField>
            <UFormField :label="t.modalCaixa.provedor" required :error="erros.provedor">
              <USelect v-model="provedor" :items="itensDeProvedor" :placeholder="t.modalCaixa.selecione" :disabled="editando" class="w-full" :ui="{ content: 'min-w-fit' }">
                <template #item-trailing="{ item }">
                  <UBadge
                    v-if="(item as { estado?: string }).estado && (item as { estado: string }).estado !== 'verificado'"
                    :color="(item as { estado: string }).estado === 'falhou' ? 'error' : 'warning'"
                    variant="subtle"
                    size="sm"
                  >
                    {{ t.modalCaixa.proposta.estado[(item as { estado: string }).estado] }}
                  </UBadge>
                </template>
              </USelect>
            </UFormField>
          </div>

          <!-- PROPOSTA: edição -->
          <div v-if="editando" class="flex flex-col gap-2">
            <p class="flex items-start gap-2 text-sm text-muted">
              <UIcon name="i-lucide-lock" class="mt-0.5 size-4 shrink-0" />{{ t.edicao.enderecoFixo }}
            </p>
            <p v-if="caixa && caixa.id === remetentePadrao" class="flex items-start gap-2 text-sm text-muted">
              <UIcon name="i-lucide-star" class="mt-0.5 size-4 shrink-0 text-primary" />{{ t.r4.formPadrao }}
            </p>
          </div>

          <!-- PROPOSTA -->
          <div v-else-if="proposta" class="flex flex-col gap-2">
            <p class="text-sm text-muted">{{ t.modalCaixa.proposta.provedorAjuda }}</p>
            <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
              <p v-if="endereco" class="text-sm text-default">
                {{ t.modalCaixa.proposta.endereco('') }}<span class="font-medium text-highlighted">{{ endereco }}</span>
              </p>
            </Transition>
            <UButton
              class="self-start"
              :label="t.modalCaixa.proposta.adicionarDominio"
              icon="i-lucide-plus"
              color="neutral"
              variant="outline"
              size="xs"
              @click="emit('irParaDominios')"
            />
          </div>
        </div>
      </Transition>
    </template>

    <template #footer>
      <UButton v-if="criada" block :label="t.modalCaixa.proposta.concluir" @click="aberto = false" />
      <UButton v-else block :label="editando ? t.edicao.salvar : t.modalCaixa.salvar" :loading="salvando" @click="salvar" />
    </template>
  </UModal>
</template>
