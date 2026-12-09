<script setup lang="ts">
/**
 * PROPOSTA (rodada 4). A caixa, na montagem que o produto usa para abrir um objeto (en-space e en-admin, develop,
 * 2026-12-09): o mesmo componente na tela dedicada e na gaveta que abre ao clicar na linha da lista.
 *  - à esquerda, o resumo: ícone, nome, endereço, selos (envio e remetente padrão), os detalhes e o menu ⋮;
 *  - à direita, as abas: Dados (a edição: o nome muda; endereço e domínio ficam travados), Recebimento e Envio.
 * Na gaveta, o menu ⋮ ganha "Ir para a página".
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { CaixaDeEmail, SituacaoDeEnvio } from './mocks'
import { caixas, dominioDa, remetentePadrao, situacaoDe, usosEmFluxos } from './mocks'
import type { Textos } from './textos'
import ComoReceber from './_ComoReceber.vue'
import DuasColunas from './_DuasColunas.vue'
import ResumoDaEntidade from './_ResumoDaEntidade.vue'
import type { DetalheDoResumo, SeloDoResumo } from './_ResumoDaEntidade.vue'

const props = defineProps<{ t: Textos, caixa: CaixaDeEmail, naGaveta?: boolean, abaInicial?: string }>()
const emit = defineEmits<{ irParaPagina: [], editada: [id: number, nome: string], deletar: [], verDominio: [id: number], usarComoPadrao: [], deixarDeUsar: [] }>()

const toast = useToast()
const r = computed(() => props.t.r4.caixa)
const r5 = computed(() => props.t.r5)
const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)

const dominio = computed(() => dominioDa(props.caixa))
const situacao = computed(() => situacaoDe(props.caixa))
const ehPadrao = computed(() => remetentePadrao.value === props.caixa.id)
const usos = computed(() => usosEmFluxos[props.caixa.id] ?? [])

const corDa: Record<SituacaoDeEnvio, 'success' | 'warning' | 'error' | 'neutral'> = { envia: 'success', pendente: 'warning', falhou: 'error', soRecebe: 'neutral' }
const iconeDa: Record<SituacaoDeEnvio, string> = { envia: 'i-lucide-send', pendente: 'i-lucide-clock', falhou: 'i-lucide-circle-alert', soRecebe: 'i-lucide-inbox' }

const recebimento = computed(() => {
  const c = props.caixa
  if (!dominio.value) return { estado: 'direto', cor: 'neutral' as const, icone: 'i-lucide-inbox', texto: r.value.recebe.direto }
  if (c.ultimoRecebido) return { estado: 'recebendo', cor: 'success' as const, icone: 'i-lucide-circle-check', texto: r.value.recebe.recebendo(quando(c.ultimoRecebido)) }
  return { estado: 'aguardando', cor: 'info' as const, icone: 'i-lucide-external-link', texto: r.value.recebe.aguardando(c.email) }
})

const textoDoEnvio = computed(() => {
  const e = props.t.caixa.etapas.dominio
  const d = dominio.value
  if (!d) return e.enspace
  if (d.estado === 'verificado') return e.feito(d.dominio)
  return d.estado === 'falhou' ? e.falhou(d.dominio) : e.pendente(d.dominio)
})

const aba = ref(props.abaInicial ?? 'dados')
watch(() => props.abaInicial, a => { if (a) aba.value = a })
const abas = computed(() => [
  { label: r5.value.abaDados, value: 'dados', icon: 'i-lucide-pencil' },
  { label: r.value.recebe.titulo, value: 'recebimento', icon: 'i-lucide-arrow-down-to-line' },
  { label: r.value.envia.titulo, value: 'envio', icon: 'i-lucide-arrow-up-from-line' },
])

const nome = ref(props.caixa.name)
watch(() => props.caixa.name, n => { nome.value = n })
const padrao = ref(ehPadrao.value)
watch(ehPadrao, v => { padrao.value = v })
const podeSerPadrao = computed(() => situacao.value === 'envia')
const outraPadrao = computed(() => caixas.value.find(c => c.id === remetentePadrao.value && c.id !== props.caixa.id) ?? null)
const ajudaDoPadrao = computed(() => {
  const k = props.t.r6
  if (!podeSerPadrao.value && !ehPadrao.value) return k.padraoIndisponivel
  if (padrao.value && outraPadrao.value) return k.padraoTroca(outraPadrao.value.name)
  if (!padrao.value && ehPadrao.value) return k.padraoSai
  return k.padraoAjuda
})
const nomeMudou = computed(() => nome.value.trim() !== props.caixa.name)
const mudou = computed(() => nomeMudou.value || padrao.value !== ehPadrao.value)
function descartar() {
  nome.value = props.caixa.name
  padrao.value = ehPadrao.value
}
const erroDoNome = computed(() => nome.value.trim() ? undefined : props.t.modalCaixa.obrigatorio)
const salvando = ref(false)

async function salvar() {
  if (erroDoNome.value) return
  salvando.value = true
  await new Promise(res => setTimeout(res, 700))
  salvando.value = false
  if (nomeMudou.value) {
    emit('editada', props.caixa.id, nome.value.trim())
    toast.add({ title: props.t.edicao.toast(nome.value.trim()), color: 'success', icon: 'i-lucide-circle-check' })
  }
  if (padrao.value !== ehPadrao.value) emit(padrao.value ? 'usarComoPadrao' : 'deixarDeUsar')
}

const selos = computed<SeloDoResumo[]>(() => {
  const s: SeloDoResumo[] = [{ rotulo: props.t.caixas.proposta.situacao[situacao.value], cor: corDa[situacao.value], icone: iconeDa[situacao.value] }]
  if (ehPadrao.value) s.push({ rotulo: props.t.caixas.proposta.seloPadrao, cor: 'primary', icone: 'i-lucide-star', ajuda: props.t.r4.selo })
  return s
})

const detalhes = computed<DetalheDoResumo[]>(() => {
  const k = r.value.detalhes
  const c = props.caixa
  return [
    { icone: 'i-lucide-at-sign', rotulo: k.endereco, valor: c.email, copiar: true },
    { icone: 'i-lucide-globe', rotulo: k.dominio, valor: dominio.value?.dominio ?? k.enspace },
    { icone: 'i-lucide-calendar-plus', rotulo: k.criadaEm, valor: quando(c.created_at) },
    { icone: 'i-lucide-mail-check', rotulo: k.ultimo, valor: c.ultimoRecebido ? quando(c.ultimoRecebido) : k.nenhum },
  ]
})

const acoes = computed<DropdownMenuItem[][]>(() => {
  const p = props.t.caixas.proposta
  const itens: DropdownMenuItem[] = []
  if (props.naGaveta) itens.push({ label: r5.value.irParaPagina, icon: 'i-lucide-external-link', onSelect: () => emit('irParaPagina') })
  if (dominio.value && !ehPadrao.value) itens.push({ label: p.usarComoPadrao, icon: 'i-lucide-star', disabled: situacao.value !== 'envia', onSelect: () => emit('usarComoPadrao') })
  if (ehPadrao.value) itens.push({ label: props.t.r4.deixarDeUsar, icon: 'i-lucide-star-off', onSelect: () => emit('deixarDeUsar') })
  if (dominio.value) itens.push({ label: p.verDominio, icon: 'i-lucide-globe', onSelect: () => emit('verDominio', dominio.value!.id) })
  return [itens, [{ label: props.t.caixas.deletar, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => setTimeout(() => emit('deletar'), 160) }]]
})
</script>

<template>
  <div class="min-h-0 flex-1" :class="naGaveta ? 'h-full' : 'flex flex-col pb-12'">
    <DuasColunas :rotulo-recolher="r5.recolherPainel" :rotulo-expandir="r5.expandirPainel" :largura-inicial="naGaveta ? 260 : 320" class="flex-1">
      <template #lateral="{ recolhida }">
        <ResumoDaEntidade
          :entidade="r5.entidadeCaixa"
          icone="i-lucide-inbox"
          cor-do-icone="bg-primary/10 text-primary"
          :titulo="caixa.name"
          :subtitulo="caixa.email"
          :selos="selos"
          :detalhes="detalhes"
          :rotulo-detalhes="r5.detalhes"
          :acoes="acoes"
          :rotulo-acoes="r5.acoes"
          :rotulo-copiar="t.detalhe.copiar"
          :copiado="r.enderecoCopiado"
          :recolhida="recolhida"
        />
      </template>

      <UTabs v-model="aba" :items="abas" variant="link" :content="false" class="mb-4" />

      <section v-if="aba === 'dados'" class="flex max-w-xl flex-col gap-4">
        <UFormField :label="t.modalCaixa.nome" required :error="erroDoNome">
          <UInput v-model="nome" class="w-full" />
        </UFormField>
        <UFormField :label="t.modalCaixa.email">
          <UInput :model-value="caixa.email" disabled class="w-full" />
        </UFormField>
        <UFormField :label="t.modalCaixa.provedor">
          <UInput :model-value="dominio?.dominio ?? r.detalhes.enspace" disabled class="w-full" />
        </UFormField>
        <p class="flex items-start gap-2 text-sm text-muted"><UIcon name="i-lucide-lock" class="mt-0.5 size-4 shrink-0" />{{ t.edicao.enderecoFixo }}</p>
        <USwitch v-model="padrao" :label="t.r6.usarComoPadrao" :description="ajudaDoPadrao" :disabled="!podeSerPadrao && !ehPadrao" />
        <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <div v-if="mudou" class="flex gap-2">
            <UButton :label="r5.salvar" icon="i-lucide-check" :loading="salvando" :disabled="!!erroDoNome" @click="salvar" />
            <UButton :label="r5.descartar" color="neutral" variant="ghost" @click="descartar" />
          </div>
        </Transition>
      </section>

      <section v-else-if="aba === 'recebimento'" class="flex max-w-2xl flex-col gap-3">
        <UBadge class="self-start" :color="recebimento.cor" variant="subtle" :icon="recebimento.icone">{{ r.recebe.estado[recebimento.estado] }}</UBadge>
        <p class="text-sm text-default">{{ recebimento.texto }}</p>
        <template v-if="dominio">
          <p class="text-xs font-medium uppercase tracking-wide text-dimmed">{{ r.recebe.encaminharPara }}</p>
          <ComoReceber :t="t" :caixa="caixa" sem-texto />
          <p class="flex items-center gap-1 text-xs text-dimmed"><UIcon name="i-lucide-server" class="size-3.5" />{{ t.caixa.onde.servidor }}</p>
        </template>
      </section>

      <section v-else class="flex max-w-2xl flex-col gap-3">
        <UBadge class="self-start" :color="corDa[situacao]" variant="subtle" :icon="iconeDa[situacao]">{{ t.caixas.proposta.situacao[situacao] }}</UBadge>
        <p class="text-sm text-default">{{ textoDoEnvio }}</p>
        <UButton v-if="dominio" :label="t.caixa.etapas.dominio.acao" icon="i-lucide-globe" color="neutral" variant="outline" size="xs" class="self-start" @click="emit('verDominio', dominio.id)" />
        <USeparator />
        <p class="text-xs font-medium uppercase tracking-wide text-dimmed">{{ t.caixa.uso }}</p>
        <ul class="flex flex-col gap-1.5 text-sm">
          <li v-if="ehPadrao" class="flex items-start gap-2"><UIcon name="i-lucide-star" class="mt-0.5 size-4 shrink-0 text-primary" />{{ t.r4.usoPadrao }}</li>
          <li v-for="u in usos" :key="u.no" class="flex items-start gap-2"><UIcon name="i-lucide-workflow" class="mt-0.5 size-4 shrink-0 text-muted" />{{ t.caixa.usoNo(u.no, u.fluxo) }}</li>
          <li v-if="!ehPadrao && !usos.length" class="text-muted">{{ t.caixa.semUso }}</li>
        </ul>
        <p v-if="dominio" class="flex items-center gap-1 text-xs text-dimmed"><UIcon name="i-lucide-app-window" class="size-3.5" />{{ r.envia.ondeDominio }}</p>
      </section>
    </DuasColunas>
  </div>
</template>
