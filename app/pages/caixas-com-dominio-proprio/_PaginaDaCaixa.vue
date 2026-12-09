<script setup lang="ts">
/**
 * PROPOSTA (rodada 4). A página da caixa, aberta pela linha da lista, como a página do domínio: voltar, trilha com o
 * nome da caixa e URL própria no produto.
 *
 * A composição é da caixa, não cópia da página do domínio (pesquisa de 2026-12-09, "Consistência entre telas sem
 * repetição"): o que se repete é o elemento (voltar, cabeçalho, selos, menu ⋮); o conteúdo dominante é o caminho do
 * e-mail, em 2 faixas lado a lado:
 *  - Recebimento: o encaminhamento feito no servidor de e-mail do escritório e o último e-mail recebido;
 *  - Envio: o domínio da caixa e onde a caixa é remetente.
 * Embaixo, os detalhes. Editar fica no cabeçalho; Usar como remetente padrão, Ver domínio e Deletar ficam no ⋮.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { CaixaDeEmail, SituacaoDeEnvio } from './mocks'
import { dominioDa, remetentePadrao, situacaoDe, usosEmFluxos } from './mocks'
import type { Textos } from './textos'
import ComoReceber from './_ComoReceber.vue'

const props = defineProps<{ t: Textos, caixa: CaixaDeEmail }>()
const emit = defineEmits<{ voltar: [], editar: [], deletar: [], verDominio: [id: number], usarComoPadrao: [], deixarDeUsar: [] }>()

const toast = useToast()
const r = computed(() => props.t.r4.caixa)
const dia = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short' }).format(d)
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

const copiado = ref(false)
async function copiarEndereco() {
  try {
    await navigator.clipboard.writeText(props.caixa.email)
  }
  catch {}
  copiado.value = true
  toast.add({ title: r.value.enderecoCopiado, color: 'success', icon: 'i-lucide-circle-check' })
  setTimeout(() => { copiado.value = false }, 1600)
}

const menu = computed<DropdownMenuItem[][]>(() => {
  const p = props.t.caixas.proposta
  const itens: DropdownMenuItem[] = []
  if (dominio.value && !ehPadrao.value) itens.push({ label: p.usarComoPadrao, icon: 'i-lucide-star', disabled: situacao.value !== 'envia', onSelect: () => emit('usarComoPadrao') })
  if (ehPadrao.value) itens.push({ label: props.t.r4.deixarDeUsar, icon: 'i-lucide-star-off', onSelect: () => emit('deixarDeUsar') })
  if (dominio.value) itens.push({ label: p.verDominio, icon: 'i-lucide-globe', onSelect: () => emit('verDominio', dominio.value!.id) })
  return [itens, [{ label: props.t.caixas.deletar, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => setTimeout(() => emit('deletar'), 160) }]]
})

const detalhes = computed(() => {
  const k = r.value.detalhes
  const c = props.caixa
  return [
    { rotulo: k.nome, valor: c.name },
    { rotulo: k.endereco, valor: c.email, mono: true },
    { rotulo: k.dominio, valor: dominio.value?.dominio ?? k.enspace, mono: !!dominio.value },
    { rotulo: k.criadaEm, valor: quando(c.created_at) },
    { rotulo: k.ultimo, valor: c.ultimoRecebido ? quando(c.ultimoRecebido) : k.nenhum },
  ]
})
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 pb-20 [&>*]:shrink-0">
    <UButton :label="r.voltar" icon="i-lucide-arrow-left" color="neutral" variant="link" size="sm" class="self-start px-0" @click="emit('voltar')" />

    <!-- Cabeçalho -->
    <header class="flex flex-wrap items-start gap-4">
      <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><UIcon name="i-lucide-inbox" class="size-5" /></span>
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <h1 class="text-lg font-semibold text-highlighted">{{ caixa.name }}</h1>
          <UBadge :color="corDa[situacao]" variant="subtle" :icon="iconeDa[situacao]">{{ t.caixas.proposta.situacao[situacao] }}</UBadge>
          <UTooltip v-if="ehPadrao" :text="t.r4.selo">
            <UBadge color="primary" variant="subtle" icon="i-lucide-star" tabindex="0">{{ t.caixas.proposta.seloPadrao }}</UBadge>
          </UTooltip>
        </div>
        <p class="mt-1 flex items-center gap-1 text-sm text-muted">
          <code class="break-all">{{ caixa.email }}</code>
          <UButton :icon="copiado ? 'i-lucide-check' : 'i-lucide-copy'" color="neutral" variant="ghost" size="xs" :aria-label="r.copiarEndereco" @click="copiarEndereco" />
        </p>
        <p class="text-xs text-dimmed">{{ r.subtitulo(dia(caixa.created_at)) }}</p>
      </div>
      <div class="flex items-center gap-2">
        <UButton :label="t.caixa.editar" icon="i-lucide-pencil" color="neutral" variant="outline" @click="emit('editar')" />
        <UDropdownMenu :items="menu" :content="{ align: 'end' }">
          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="outline" :aria-label="r.maisAcoes" />
        </UDropdownMenu>
      </div>
    </header>

    <!-- O caminho do e-mail: recebimento e envio -->
    <div class="grid items-stretch gap-4 md:grid-cols-2">
      <section class="flex flex-col gap-3 rounded-lg border border-default bg-default p-5">
        <div class="flex flex-wrap items-center gap-2">
          <UIcon name="i-lucide-arrow-down-to-line" class="size-5 text-muted" />
          <h2 class="text-base font-semibold text-highlighted">{{ r.recebe.titulo }}</h2>
          <UBadge class="ml-auto" :color="recebimento.cor" variant="subtle" size="sm" :icon="recebimento.icone">{{ r.recebe.estado[recebimento.estado] }}</UBadge>
        </div>
        <p class="text-sm text-default">{{ recebimento.texto }}</p>
        <template v-if="dominio">
          <p class="text-xs font-medium uppercase tracking-wide text-dimmed">{{ r.recebe.encaminharPara }}</p>
          <ComoReceber :t="t" :caixa="caixa" sem-texto />
          <p class="mt-auto flex items-center gap-1 text-xs text-dimmed"><UIcon name="i-lucide-server" class="size-3.5" />{{ t.caixa.onde.servidor }}</p>
        </template>
      </section>

      <section class="flex flex-col gap-3 rounded-lg border border-default bg-default p-5">
        <div class="flex flex-wrap items-center gap-2">
          <UIcon name="i-lucide-arrow-up-from-line" class="size-5 text-muted" />
          <h2 class="text-base font-semibold text-highlighted">{{ r.envia.titulo }}</h2>
          <UBadge class="ml-auto" :color="corDa[situacao]" variant="subtle" size="sm" :icon="iconeDa[situacao]">{{ t.caixas.proposta.situacao[situacao] }}</UBadge>
        </div>
        <p class="text-sm text-default">{{ textoDoEnvio }}</p>
        <UButton v-if="dominio" :label="t.caixa.etapas.dominio.acao" icon="i-lucide-globe" color="neutral" variant="outline" size="xs" class="self-start" @click="emit('verDominio', dominio.id)" />
        <USeparator />
        <p class="text-xs font-medium uppercase tracking-wide text-dimmed">{{ t.caixa.uso }}</p>
        <ul class="flex flex-col gap-1.5 text-sm">
          <li v-if="ehPadrao" class="flex items-start gap-2"><UIcon name="i-lucide-star" class="mt-0.5 size-4 shrink-0 text-primary" />{{ t.r4.usoPadrao }}</li>
          <li v-for="u in usos" :key="u.no" class="flex items-start gap-2"><UIcon name="i-lucide-workflow" class="mt-0.5 size-4 shrink-0 text-muted" />{{ t.caixa.usoNo(u.no, u.fluxo) }}</li>
          <li v-if="!ehPadrao && !usos.length" class="text-muted">{{ t.caixa.semUso }}</li>
        </ul>
        <p v-if="dominio" class="mt-auto flex items-center gap-1 text-xs text-dimmed"><UIcon name="i-lucide-app-window" class="size-3.5" />{{ r.envia.ondeDominio }}</p>
      </section>
    </div>

    <!-- Detalhes -->
    <section class="rounded-lg border border-default bg-default p-5">
      <h2 class="mb-2 text-sm font-semibold text-highlighted">{{ r.detalhes.titulo }}</h2>
      <dl class="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="l in detalhes" :key="l.rotulo" class="flex min-w-0 flex-col gap-0.5">
          <dt class="text-xs text-muted">{{ l.rotulo }}</dt>
          <dd class="text-highlighted" :class="l.mono ? 'break-all font-mono text-xs' : ''">{{ l.valor }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>
