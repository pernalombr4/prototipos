<script setup lang="ts">
/**
 * PROPOSTA. A página do domínio, no padrão da página de configuração da integração de assinatura do develop
 * (Integrações › ClickSign, 2026-12-09): voltar, cartão do cabeçalho com as ações, coluna larga com o checklist
 * "Configuração", os registros e as caixas, e coluna estreita com "O que o domínio libera", "Como se comporta" e
 * "Detalhes técnicos".
 *
 * O checklist separa o que acontece no ENSPACE do que acontece fora dele: a etapa do DNS tem o estado "Feito fora do
 * ENSPACE", como o "Conferir no provedor" do webhook da assinatura. Cada etapa diz de onde vem o dado e, pendente,
 * traz o botão que a resolve.
 *
 * As caixas do domínio vêm da tela Caixas de E-mail (a caixa guarda o domínio dela). O domínio não guarda uso.
 * O nome do domínio não se edita, como a credencial da assinatura: os registros são gerados para ele.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Dominio, EstadoDoDominio, GrupoDeRegistro } from './mocks'
import { caixas, etapasDo, proximaConferencia, remetentePadrao, usosEmFluxos } from './mocks'
import type { Textos } from './textos'
import ComoFunciona from './_ComoFunciona.vue'

const props = defineProps<{ t: Textos, dominio: Dominio, verificando: boolean }>()
const emit = defineEmits<{ voltar: [], verificar: [], copiar: [], excluir: [], criarCaixa: [], abrirCaixa: [id: number] }>()

const toast = useToast()
const tourAberto = ref(false)
const p = computed(() => props.t.pagina)
const dia = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short' }).format(d)
const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)

const corDo: Record<EstadoDoDominio, 'success' | 'warning' | 'error'> = { verificado: 'success', pendente: 'warning', falhou: 'error' }
const iconeDo: Record<EstadoDoDominio, string> = { verificado: 'i-lucide-circle-check', pendente: 'i-lucide-clock', falhou: 'i-lucide-circle-alert' }

type EstadoDaEtapa = 'feito' | 'pendente' | 'fora' | 'falhou' | 'aguardando'
const visualDa: Record<EstadoDaEtapa, { icone: string, cor: 'success' | 'warning' | 'info' | 'error' | 'neutral', classe: string }> = {
  feito: { icone: 'i-lucide-circle-check', cor: 'success', classe: 'text-success' },
  pendente: { icone: 'i-lucide-circle-dashed', cor: 'warning', classe: 'text-warning' },
  fora: { icone: 'i-lucide-external-link', cor: 'info', classe: 'text-info' },
  falhou: { icone: 'i-lucide-circle-alert', cor: 'error', classe: 'text-error' },
  aguardando: { icone: 'i-lucide-circle', cor: 'neutral', classe: 'text-dimmed' },
}

const caixasAqui = computed(() => caixas.value.filter(c => c.dominioId === props.dominio.id))
const progresso = computed(() => etapasDo(props.dominio))

const etapas = computed(() => {
  const e = p.value.etapas
  const d = props.dominio
  const ok = d.estado === 'verificado'
  const falhou = d.estado === 'falhou'
  const motivo = d.motivo
  return [
    { chave: 'adicionar', titulo: e.adicionar.titulo, estado: 'feito' as EstadoDaEtapa, texto: e.adicionar.feito(dia(d.criadoEm)), onde: 'enspace' },
    {
      chave: 'dns', titulo: e.dns.titulo, onde: 'dns',
      estado: (ok ? 'feito' : falhou ? 'falhou' : 'fora') as EstadoDaEtapa,
      texto: ok ? e.dns.feito : e.dns.texto,
      erro: falhou && motivo ? p.value.falhou.titulo(motivo.registro) : undefined,
      acao: ok ? undefined : { rotulo: e.dns.acao, icone: 'i-lucide-copy', fazer: () => emit('copiar') },
    },
    {
      chave: 'verificar', titulo: e.verificar.titulo, onde: 'conferencia',
      estado: (ok ? 'feito' : falhou ? 'falhou' : 'pendente') as EstadoDaEtapa,
      texto: ok ? e.verificar.feito(quando(d.conferidoEm)) : e.verificar.pendente,
      acao: ok ? undefined : { rotulo: e.verificar.acao, icone: 'i-lucide-refresh-cw', fazer: () => emit('verificar') },
    },
    {
      chave: 'caixas', titulo: e.caixas.titulo, onde: 'enspace',
      estado: (!ok ? 'aguardando' : caixasAqui.value.length ? 'feito' : 'pendente') as EstadoDaEtapa,
      texto: ok && caixasAqui.value.length ? e.caixas.feito(caixasAqui.value.length) : e.caixas.texto,
      acao: ok && !caixasAqui.value.length ? { rotulo: e.caixas.acao, icone: 'i-lucide-plus', fazer: () => emit('criarCaixa') } : undefined,
    },
  ]
})

const grupos: GrupoDeRegistro[] = ['envio', 'dmarc']
const registrosDo = (g: GrupoDeRegistro) => props.dominio.registros.filter(r => r.grupo === g)
function estadoDoGrupo(g: GrupoDeRegistro): EstadoDoDominio {
  const r = registrosDo(g)
  if (r.some(x => x.estado === 'falhou')) return 'falhou'
  if (r.some(x => x.estado === 'pendente')) return 'pendente'
  return 'verificado'
}

const copiado = ref<string | null>(null)
async function copiar(valor: string) {
  try {
    await navigator.clipboard.writeText(valor)
  }
  catch {}
  copiado.value = valor
  toast.add({ title: props.t.detalhe.copiado, color: 'success', icon: 'i-lucide-circle-check' })
  setTimeout(() => { copiado.value = null }, 1600)
}

const menu = computed<DropdownMenuItem[][]>(() => [
  [{ label: props.t.dominiosR3.copiarRegistros, icon: 'i-lucide-copy', onSelect: () => emit('copiar') }],
  [{ label: p.value.excluir, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => setTimeout(() => emit('excluir'), 160) }],
])

const passosDoTour = computed(() => {
  const l = props.t.tour.pagina
  return [
    { alvo: 'cabecalho', ...l[0]! },
    { alvo: 'etapas', ...l[1]! },
    { alvo: 'registros', ...l[2]! },
    { alvo: 'verificar', ...l[3]! },
    { alvo: 'caixas', ...l[4]! },
    { alvo: 'recursos', ...l[5]! },
  ]
})

const tecnicos = computed(() => {
  const k = p.value.tecnicos
  const d = props.dominio
  return [
    { rotulo: k.dominio, valor: d.dominio, mono: true },
    { rotulo: k.adicionadoEm, valor: quando(d.criadoEm) },
    { rotulo: k.adicionadoPor, valor: d.criadoPor },
    { rotulo: k.ultima, valor: quando(d.conferidoEm) },
    { rotulo: k.proxima, valor: quando(proximaConferencia(d)) },
    { rotulo: k.registros, valor: k.registrosN(registrosDo('envio').length, registrosDo('dmarc').length) },
  ]
})
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 pb-20">
    <UButton :label="p.voltar" icon="i-lucide-arrow-left" color="neutral" variant="link" size="sm" class="self-start px-0" @click="emit('voltar')" />

    <!-- Cabeçalho -->
    <section class="flex flex-wrap items-start gap-4 rounded-lg border border-default bg-default p-5" data-tour="cabecalho">
      <span class="flex size-11 shrink-0 items-center justify-center rounded-lg bg-info/10 text-info"><UIcon name="i-lucide-globe" class="size-6" /></span>
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <h1 class="break-all text-lg font-semibold text-highlighted">{{ dominio.dominio }}</h1>
          <UBadge :color="corDo[dominio.estado]" variant="subtle" :icon="verificando ? 'i-lucide-loader-circle' : iconeDo[dominio.estado]" :ui="{ leadingIcon: verificando ? 'animate-spin' : '' }">
            {{ t.dominios.estado[dominio.estado] }}
          </UBadge>
        </div>
        <p class="mt-1 text-sm text-muted">{{ p.subtitulo(dominio.criadoPor, dia(dominio.criadoEm)) }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <UButton :label="t.dominiosR3.comoFunciona" icon="i-lucide-circle-help" color="neutral" variant="ghost" @click="tourAberto = true" />
        <UButton
          :label="p.verificar"
          icon="i-lucide-refresh-cw"
          :loading="verificando"
          :color="dominio.estado === 'verificado' ? 'neutral' : 'primary'"
          :variant="dominio.estado === 'verificado' ? 'outline' : 'solid'"
          data-tour="verificar"
          @click="emit('verificar')"
        />
        <UDropdownMenu :items="menu" :content="{ align: 'end' }">
          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="outline" :aria-label="p.maisAcoes" />
        </UDropdownMenu>
      </div>
    </section>

    <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <UAlert
        v-if="dominio.estado === 'falhou' && dominio.motivo"
        color="error"
        variant="subtle"
        icon="i-lucide-circle-alert"
        :title="p.falhou.titulo(dominio.motivo.registro)"
        :description="p.falhou.texto(dominio.motivo.existiaEm ? dia(dominio.motivo.existiaEm) : undefined)"
      />
    </Transition>

    <div class="grid items-start gap-4 lg:grid-cols-3">
      <div class="flex min-w-0 flex-col gap-4 lg:col-span-2">
        <!-- Configuração -->
        <section class="rounded-lg border border-default bg-default" data-tour="etapas">
          <div class="flex items-center justify-between gap-2 border-b border-default px-5 py-3">
            <h2 class="text-sm font-semibold text-highlighted">{{ p.configuracao }}</h2>
            <span class="text-sm text-muted">{{ p.etapasConcluidas(progresso.feitas, progresso.total) }}</span>
          </div>
          <div class="flex flex-col gap-3 p-5">
            <UProgress :model-value="progresso.feitas" :max="progresso.total" size="sm" :color="progresso.feitas === progresso.total ? 'success' : 'warning'" />
            <ol class="flex flex-col gap-2">
              <li
                v-for="(e, i) in etapas"
                :key="e.chave"
                class="flex items-start gap-3 rounded-md border px-4 py-3 transition-colors"
                :class="e.estado === 'falhou' ? 'border-error/40 bg-error/5' : 'border-default'"
              >
                <UIcon :name="visualDa[e.estado].icone" class="mt-0.5 size-5 shrink-0" :class="visualDa[e.estado].classe" />
                <div class="min-w-0 flex-1">
                  <p class="flex flex-wrap items-center gap-2 text-sm font-medium text-highlighted">
                    {{ i + 1 }}. {{ e.titulo }}
                    <UBadge :color="visualDa[e.estado].cor" variant="subtle" size="sm">{{ p.estadoDaEtapa[e.estado] }}</UBadge>
                  </p>
                  <p class="mt-0.5 text-sm text-muted">{{ e.texto }}</p>
                  <p v-if="'erro' in e && e.erro" class="mt-1 text-sm text-error">{{ e.erro }}</p>
                  <p class="mt-1 flex items-center gap-1 text-xs text-dimmed"><UIcon :name="e.onde === 'dns' ? 'i-lucide-server' : 'i-lucide-app-window'" class="size-3.5" />{{ t.caixa.onde[e.onde] }}</p>
                </div>
                <UButton v-if="e.acao" :label="e.acao.rotulo" :icon="e.acao.icone" color="neutral" variant="outline" size="xs" class="shrink-0" @click="e.acao.fazer()" />
              </li>
            </ol>
          </div>
        </section>

        <!-- Registros de DNS -->
        <section class="flex flex-col gap-4 rounded-lg border border-default bg-default p-5" data-tour="registros">
          <div class="flex flex-wrap items-start gap-3">
            <div class="min-w-0 flex-1">
              <h2 class="flex items-center gap-2 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-list" class="size-4" />{{ p.registros.titulo }}</h2>
              <p class="mt-1 text-sm text-muted">{{ p.registros.texto }}</p>
            </div>
            <UButton :label="p.registros.copiarTodos" icon="i-lucide-copy" color="neutral" variant="outline" size="sm" @click="emit('copiar')" />
          </div>

          <div v-for="g in grupos" :key="g" class="flex flex-col gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="text-sm font-medium text-highlighted">{{ t.detalhe.grupos[g]!.titulo }}</h3>
              <UBadge color="neutral" variant="outline" size="sm">{{ t.detalhe.grupos[g]!.selo }}</UBadge>
              <UBadge class="ml-auto" :color="corDo[estadoDoGrupo(g)]" variant="subtle" size="sm" :icon="iconeDo[estadoDoGrupo(g)]">{{ t.dominios.estado[estadoDoGrupo(g)] }}</UBadge>
            </div>
            <p class="text-sm text-muted">{{ t.detalhe.grupos[g]!.ajuda }}</p>
            <div class="overflow-x-auto rounded-md border border-default">
              <table class="w-full text-left text-xs">
                <thead class="bg-elevated/50 text-muted">
                  <tr>
                    <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.tipo }}</th>
                    <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.nome }}</th>
                    <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.valor }}</th>
                    <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.estado }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="r in registrosDo(g)" :key="r.nome" class="border-t border-default align-top" :class="r.estado === 'falhou' ? 'bg-error/5' : ''">
                    <td class="px-3 py-2 font-mono text-highlighted">{{ r.tipo }}</td>
                    <td class="px-3 py-2">
                      <span class="flex items-center gap-1">
                        <code class="whitespace-nowrap text-highlighted">{{ r.nome }}</code>
                        <UButton :icon="copiado === r.nome ? 'i-lucide-check' : 'i-lucide-copy'" color="neutral" variant="ghost" size="xs" :aria-label="t.detalhe.copiar(t.detalhe.colunas.nome)" @click="copiar(r.nome)" />
                      </span>
                    </td>
                    <td class="px-3 py-2">
                      <span class="flex items-center gap-1">
                        <code class="break-all text-highlighted">{{ r.valor }}</code>
                        <UButton :icon="copiado === r.valor ? 'i-lucide-check' : 'i-lucide-copy'" color="neutral" variant="ghost" size="xs" :aria-label="t.detalhe.copiar(t.detalhe.colunas.valor)" @click="copiar(r.valor)" />
                      </span>
                    </td>
                    <td class="px-3 py-2">
                      <UBadge :color="corDo[r.estado]" variant="subtle" size="sm" :icon="iconeDo[r.estado]">{{ t.dominios.estado[r.estado] }}</UBadge>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="flex flex-col gap-2 border-t border-default pt-4">
            <h3 class="text-sm font-medium text-highlighted">{{ p.registros.comoCriar }}</h3>
            <ol class="flex list-decimal flex-col gap-1 pl-5 text-sm text-default">
              <li v-for="passo in p.registros.passos" :key="passo">{{ passo }}</li>
            </ol>
          </div>
        </section>

        <!-- Caixas -->
        <section class="flex flex-col gap-3 rounded-lg border border-default bg-default p-5" data-tour="caixas">
          <div class="flex flex-wrap items-start gap-3">
            <div class="min-w-0 flex-1">
              <h2 class="flex items-center gap-2 text-sm font-semibold text-highlighted">
                <UIcon name="i-lucide-inbox" class="size-4" />{{ p.caixas.titulo }}
                <UBadge color="neutral" variant="outline" size="sm">{{ caixasAqui.length }}</UBadge>
              </h2>
              <p class="mt-1 text-sm text-muted">{{ p.caixas.texto }}</p>
            </div>
            <UTooltip :text="dominio.estado === 'verificado' ? undefined : p.caixas.criarDepois" :disabled="dominio.estado === 'verificado'">
              <UButton :label="p.caixas.criar" icon="i-lucide-plus" color="neutral" variant="outline" size="sm" :disabled="dominio.estado !== 'verificado'" @click="emit('criarCaixa')" />
            </UTooltip>
          </div>
          <p v-if="!caixasAqui.length" class="rounded-md border border-dashed border-default py-6 text-center text-sm text-muted">{{ p.caixas.vazio }}</p>
          <ul v-else class="flex flex-col divide-y divide-default rounded-md border border-default">
            <li v-for="c in caixasAqui" :key="c.id" class="flex flex-col gap-1 px-4 py-3">
              <span class="flex flex-wrap items-center gap-2 text-sm">
                <button type="button" class="font-medium text-highlighted hover:underline" @click="emit('abrirCaixa', c.id)">{{ c.name }}</button>
                <span class="text-muted">{{ c.email }}</span>
                <UBadge v-if="c.id === remetentePadrao" color="primary" variant="subtle" size="sm" icon="i-lucide-star">{{ p.caixas.padrao }}</UBadge>
              </span>
              <ul class="flex flex-col gap-0.5">
                <li v-for="u in usosEmFluxos[c.id] ?? []" :key="u.no" class="flex items-center gap-1.5 text-xs text-muted">
                  <UIcon name="i-lucide-workflow" class="size-3.5" />{{ p.caixas.usadaEm(u.no, u.fluxo) }}
                </li>
                <li v-if="!(usosEmFluxos[c.id] ?? []).length && c.id !== remetentePadrao" class="text-xs text-dimmed">{{ p.caixas.semUso }}</li>
              </ul>
            </li>
          </ul>
        </section>
      </div>

      <!-- Coluna estreita -->
      <div class="flex min-w-0 flex-col gap-4">
        <section class="flex flex-col gap-3 rounded-lg border border-default bg-default p-5" data-tour="recursos">
          <h2 class="text-sm font-semibold text-highlighted">{{ p.recursos.titulo }}</h2>
          <ul class="flex flex-col gap-3">
            <li class="flex gap-2">
              <UIcon :name="dominio.estado === 'verificado' ? 'i-lucide-circle-check' : 'i-lucide-circle-minus'" class="mt-0.5 size-4 shrink-0" :class="dominio.estado === 'verificado' ? 'text-success' : 'text-dimmed'" />
              <span><span class="block text-sm font-medium text-highlighted">{{ p.recursos.envio.titulo }}</span><span class="text-xs text-muted">{{ p.recursos.envio.texto }}</span></span>
            </li>
            <li class="flex gap-2">
              <UIcon name="i-lucide-forward" class="mt-0.5 size-4 shrink-0 text-muted" />
              <span><span class="block text-sm font-medium text-highlighted">{{ p.recursos.recebimento.titulo }}</span><span class="text-xs text-muted">{{ p.recursos.recebimento.texto }}</span></span>
            </li>
            <li class="flex gap-2">
              <UIcon :name="estadoDoGrupo('dmarc') === 'verificado' ? 'i-lucide-circle-check' : 'i-lucide-circle-minus'" class="mt-0.5 size-4 shrink-0" :class="estadoDoGrupo('dmarc') === 'verificado' ? 'text-success' : 'text-dimmed'" />
              <span><span class="block text-sm font-medium text-highlighted">{{ p.recursos.dmarc.titulo }}</span><span class="text-xs text-muted">{{ p.recursos.dmarc.texto }}</span></span>
            </li>
          </ul>
          <USeparator />
          <p class="text-xs font-medium uppercase tracking-wide text-dimmed">{{ p.recursos.comoSeComporta }}</p>
          <ul class="flex flex-col gap-3">
            <li v-for="(item, icone) in { 'i-lucide-ban': p.recursos.semTroca, 'i-lucide-calendar-clock': p.recursos.conferencia, 'i-lucide-pencil-off': p.recursos.semEdicao }" :key="icone" class="flex gap-2">
              <UIcon :name="String(icone)" class="mt-0.5 size-4 shrink-0 text-muted" />
              <span><span class="block text-sm font-medium text-highlighted">{{ item.titulo }}</span><span class="text-xs text-muted">{{ item.texto }}</span></span>
            </li>
          </ul>
        </section>

        <section class="flex flex-col gap-2 rounded-lg border border-default bg-default p-5">
          <h2 class="text-sm font-semibold text-highlighted">{{ p.tecnicos.titulo }}</h2>
          <dl class="flex flex-col divide-y divide-default text-sm">
            <div v-for="l in tecnicos" :key="l.rotulo" class="flex items-start justify-between gap-3 py-2">
              <dt class="text-muted">{{ l.rotulo }}</dt>
              <dd class="text-right text-highlighted" :class="l.mono ? 'break-all font-mono text-xs' : ''">{{ l.valor }}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>

    <ComoFunciona v-model:open="tourAberto" :t="t" :passos="passosDoTour" />
  </div>
</template>
