<script setup lang="ts">
/**
 * PROPOSTA (rodada 4). A caixa, na montagem que o produto usa para abrir um objeto (en-space e en-admin, develop,
 * 2026-12-09): o mesmo componente na tela dedicada e na gaveta que abre ao clicar na linha da lista.
 *  - à esquerda, o resumo: ícone, nome, endereço, selos (envio e remetente padrão), os detalhes e o menu ⋮;
 *  - à direita, as abas: Dados (a edição salva sozinha: o nome ao sair do campo, o padrão ao ligar ou desligar;
 *    endereço e domínio ficam travados) e Recebimento e envio (só leitura: o DNS e o servidor de e-mail decidem).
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
  const k = props.t.r8.recebe
  if (!dominio.value) return { estado: 'direto', cor: 'neutral' as const, icone: 'i-lucide-inbox', texto: k.direto as string }
  if (c.ultimoRecebido) return { estado: 'recebendo', cor: 'success' as const, icone: 'i-lucide-circle-check', texto: (k.recebendo as (d: string) => string)(quando(c.ultimoRecebido)) }
  return { estado: 'aguardando', cor: 'warning' as const, icone: 'i-lucide-clock', texto: k.aguardando as string }
})

const textoDoEnvio = computed(() => {
  const d = dominio.value
  return d ? props.t.r8.envia[d.estado]!(d.dominio) : props.t.r8.enviaEnspace
})

const abaValida = (a?: string) => a === 'recebimento' || a === 'envio' ? 'funcionamento' : (a ?? 'dados')
const aba = ref(abaValida(props.abaInicial))
watch(() => props.abaInicial, a => { if (a) aba.value = abaValida(a) })
const abas = computed(() => [
  { label: r5.value.abaDados, value: 'dados', icon: 'i-lucide-pencil' },
  { label: props.t.r8.aba, value: 'funcionamento', icon: 'i-lucide-arrow-down-up' },
])

const nome = ref(props.caixa.name)
watch(() => props.caixa.name, n => { nome.value = n })
const padrao = ref(ehPadrao.value)
watch(ehPadrao, v => { padrao.value = v })
const podeSerPadrao = computed(() => situacao.value === 'envia')
const outraPadrao = computed(() => caixas.value.find(c => c.id === remetentePadrao.value && c.id !== props.caixa.id) ?? null)
const ajudaDoPadrao = computed(() => {
  if (!podeSerPadrao.value && !ehPadrao.value) return props.t.r6.padraoIndisponivel
  if (ehPadrao.value) return props.t.r8.padraoSai
  if (outraPadrao.value) return props.t.r8.padraoTroca(outraPadrao.value.name)
  return props.t.r6.padraoAjuda
})
const erroDoNome = computed(() => nome.value.trim() ? undefined : props.t.modalCaixa.obrigatorio)

function salvarNome() {
  const novo = nome.value.trim()
  if (!novo || novo === props.caixa.name) return
  emit('editada', props.caixa.id, novo)
  toast.add({ title: props.t.edicao.toast(novo), color: 'success', icon: 'i-lucide-circle-check' })
}

function trocarPadrao(v: boolean) {
  padrao.value = v
  emit(v ? 'usarComoPadrao' : 'deixarDeUsar')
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
          <UInput v-model="nome" class="w-full" @blur="salvarNome" @keydown.enter="($event.target as HTMLInputElement).blur()" />
        </UFormField>
        <UFormField :label="t.modalCaixa.email">
          <UInput :model-value="caixa.email" disabled class="w-full" />
        </UFormField>
        <UFormField :label="t.modalCaixa.provedor">
          <UInput :model-value="dominio?.dominio ?? r.detalhes.enspace" disabled class="w-full" />
        </UFormField>
        <p class="flex items-start gap-2 text-sm text-muted"><UIcon name="i-lucide-lock" class="mt-0.5 size-4 shrink-0" />{{ t.edicao.enderecoFixo }}</p>
        <USwitch :model-value="padrao" :label="t.r6.usarComoPadrao" :description="ajudaDoPadrao" :disabled="!podeSerPadrao && !ehPadrao" @update:model-value="trocarPadrao" />
      </section>

      <section v-else class="flex max-w-2xl flex-col">
        <dl class="divide-y divide-default rounded-md border border-default">
          <div class="flex flex-col gap-2 p-3">
            <div class="flex flex-wrap items-center gap-2">
              <dt class="text-sm font-medium text-highlighted">{{ t.r8.recebimento }}</dt>
              <UBadge :color="recebimento.cor" variant="subtle" :icon="recebimento.icone" size="sm">{{ r.recebe.estado[recebimento.estado] }}</UBadge>
            </div>
            <dd class="flex flex-col gap-2">
              <p class="text-sm text-muted">{{ recebimento.texto }}</p>
              <template v-if="dominio">
                <span class="flex items-center gap-1 text-xs text-muted">
                  {{ t.r8.encaminharPara }}
                  <UPopover mode="hover" :open-delay="150" :content="{ side: 'top', align: 'start' }">
                    <UButton icon="i-lucide-info" color="neutral" variant="link" size="xs" class="p-0 text-dimmed hover:text-default" :aria-label="t.r8.sobreEncaminhar" />
                    <template #content><p class="max-w-xs p-3 text-xs text-default">{{ t.r8.encaminharAjuda }}</p></template>
                  </UPopover>
                </span>
                <ComoReceber :t="t" :caixa="caixa" sem-texto />
              </template>
            </dd>
          </div>
          <div class="flex flex-col gap-2 p-3">
            <div class="flex flex-wrap items-center gap-2">
              <dt class="text-sm font-medium text-highlighted">{{ t.r8.envio }}</dt>
              <UBadge :color="corDa[situacao]" variant="subtle" :icon="iconeDa[situacao]" size="sm">{{ t.caixas.proposta.situacao[situacao] }}</UBadge>
              <UButton v-if="dominio" :label="t.caixa.etapas.dominio.acao" icon="i-lucide-globe" color="neutral" variant="outline" size="xs" class="ml-auto" @click="emit('verDominio', dominio.id)" />
            </div>
            <dd class="text-sm text-muted">{{ textoDoEnvio }}</dd>
          </div>
          <div class="flex flex-col gap-2 p-3">
            <dt class="text-sm font-medium text-highlighted">{{ t.r8.usadaEm }}</dt>
            <dd>
              <ul class="flex flex-col gap-1.5 text-sm">
                <li v-if="ehPadrao" class="flex items-center gap-2"><UIcon name="i-lucide-star" class="size-4 shrink-0 text-primary" />{{ t.r8.usoPadrao }}</li>
                <li v-for="u in usos" :key="u.no" class="flex items-center gap-2"><UIcon name="i-lucide-workflow" class="size-4 shrink-0 text-muted" />{{ t.r8.usoNo(u.no, u.fluxo) }}</li>
                <li v-if="!ehPadrao && !usos.length" class="text-muted">{{ t.r8.semUso }}</li>
              </ul>
            </dd>
          </div>
        </dl>
      </section>
    </DuasColunas>
  </div>
</template>
