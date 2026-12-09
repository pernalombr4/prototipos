<script setup lang="ts">
/**
 * PROPOSTA (rodada 4). A página do domínio, redesenhada pela pesquisa "Consistência entre telas sem repetição"
 * (pesquisa-de-mercado, 2026-12-09): na rodada 3 ela copiava a página da integração de assinatura, e as 2 podiam ser
 * confundidas.
 *
 * Fica igual às outras páginas de objeto: voltar, cabeçalho com título, selo e ações à direita, "Como funciona" e o
 * tour, as palavras e as cores de estado. Muda o que é do domínio, como nas telas de domínio de Resend, HubSpot e SES:
 *  - o dado-chave no cabeçalho é a última e a próxima conferência;
 *  - o estado por protocolo (Retorno, DKIM, DMARC), com o obrigatório e o recomendado;
 *  - o conteúdo dominante é a tabela de registros, com o estado de cada um e o "onde" (no DNS, fora do ENSPACE);
 *  - a ação principal é "Verificar registros", com o prazo de propagação ao lado;
 *  - sai o checklist "X de 4 etapas" com a barra: ele esconde o domínio verificado que perde um registro;
 *  - a coluna da direita só tem o que é do domínio: verificação, dicas por painel de DNS e como o domínio se comporta.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Dominio, EstadoDoDominio, RegistroDns } from './mocks'
import { caixas, proximaConferencia, remetentePadrao, usosEmFluxos } from './mocks'
import type { Textos } from './textos'
import ComoFunciona from './_ComoFunciona.vue'

const props = defineProps<{ t: Textos, dominio: Dominio, verificando: boolean }>()
const emit = defineEmits<{ voltar: [], verificar: [], copiar: [], excluir: [], criarCaixa: [], abrirCaixa: [id: number] }>()

const toast = useToast()
const tourAberto = ref(false)
const p = computed(() => props.t.pagina)
const r = computed(() => props.t.r4.dominio)
const dia = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short' }).format(d)
const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)

const corDo: Record<EstadoDoDominio, 'success' | 'warning' | 'error'> = { verificado: 'success', pendente: 'warning', falhou: 'error' }
const iconeDo: Record<EstadoDoDominio, string> = { verificado: 'i-lucide-circle-check', pendente: 'i-lucide-clock', falhou: 'i-lucide-circle-alert' }

const caixasAqui = computed(() => caixas.value.filter(c => c.dominioId === props.dominio.id))

type Protocolo = 'retorno' | 'dkim' | 'dmarc'
const protocolos: Protocolo[] = ['retorno', 'dkim', 'dmarc']
const protocoloDo = (reg: RegistroDns): Protocolo => reg.grupo === 'dmarc' ? 'dmarc' : reg.nome.includes('_domainkey') ? 'dkim' : 'retorno'
function estadoDo(pr: Protocolo): EstadoDoDominio {
  const regs = props.dominio.registros.filter(x => protocoloDo(x) === pr)
  if (regs.some(x => x.estado === 'falhou')) return 'falhou'
  if (regs.some(x => x.estado === 'pendente')) return 'pendente'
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

function baixar() {
  const linhas = [['type', 'name', 'value'], ...props.dominio.registros.map(x => [x.tipo, `${x.nome}.${props.dominio.dominio}`, x.valor])]
  const csv = linhas.map(l => l.map(c => `"${c.replace(/"/g, '""')}"`).join(',')).join(String.fromCharCode(10))
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  a.download = `${props.dominio.dominio}-dns.csv`
  a.click()
  URL.revokeObjectURL(a.href)
}

const menu = computed<DropdownMenuItem[][]>(() => [
  [
    { label: props.t.dominiosR3.copiarRegistros, icon: 'i-lucide-copy', onSelect: () => emit('copiar') },
    { label: r.value.baixar, icon: 'i-lucide-download', onSelect: baixar },
  ],
  [{ label: p.value.excluir, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => setTimeout(() => emit('excluir'), 160) }],
])

const passosDoTour = computed(() => {
  const l = props.t.r4.tourPagina
  return [
    { alvo: 'cabecalho', ...l[0]! },
    { alvo: 'registros', ...l[1]! },
    { alvo: 'verificar', ...l[2]! },
    { alvo: 'caixas', ...l[3]! },
    { alvo: 'regras', ...l[4]! },
  ]
})

const regras = computed(() => {
  const k = p.value.recursos
  return [
    { icone: 'i-lucide-ban', ...k.semTroca },
    { icone: 'i-lucide-calendar-clock', ...k.conferencia },
    { icone: 'i-lucide-forward', ...k.recebimento },
    { icone: 'i-lucide-pencil-off', ...k.semEdicao },
  ]
})
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 pb-20 [&>*]:shrink-0">
    <UButton :label="p.voltar" icon="i-lucide-arrow-left" color="neutral" variant="link" size="sm" class="self-start px-0" @click="emit('voltar')" />

    <!-- Cabeçalho -->
    <header class="flex flex-wrap items-start gap-4" data-tour="cabecalho">
      <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-elevated text-muted"><UIcon name="i-lucide-globe" class="size-5" /></span>
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <h1 class="break-all text-lg font-semibold text-highlighted">{{ dominio.dominio }}</h1>
          <UBadge :color="corDo[dominio.estado]" variant="subtle" :icon="verificando ? 'i-lucide-loader-circle' : iconeDo[dominio.estado]" :ui="{ leadingIcon: verificando ? 'animate-spin' : '' }">
            {{ t.dominios.estado[dominio.estado] }}
          </UBadge>
        </div>
        <p class="mt-1 flex items-center gap-1.5 text-sm text-muted"><UIcon name="i-lucide-history" class="size-4 shrink-0" />{{ r.chave(quando(dominio.conferidoEm), quando(proximaConferencia(dominio))) }}</p>
        <p class="text-xs text-dimmed">{{ r.adicionado(dominio.criadoPor, dia(dominio.criadoEm)) }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <UButton :label="t.dominiosR3.comoFunciona" icon="i-lucide-circle-help" color="neutral" variant="ghost" @click="tourAberto = true" />
        <UButton
          :label="r.verificar"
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
    </header>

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

    <!-- Estado por protocolo -->
    <div class="grid gap-3 sm:grid-cols-3">
      <div
        v-for="pr in protocolos"
        :key="pr"
        class="flex flex-col gap-1 rounded-lg border-l-4 bg-default px-4 py-3 ring ring-default transition-colors"
        :class="{ 'border-l-success': estadoDo(pr) === 'verificado', 'border-l-warning': estadoDo(pr) === 'pendente', 'border-l-error': estadoDo(pr) === 'falhou' }"
      >
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-sm font-semibold text-highlighted">{{ r.protocolos[pr]!.nome }}</span>
          <span class="text-xs text-dimmed">{{ pr === 'dmarc' ? r.recomendado : r.obrigatorio }}</span>
          <UBadge class="ml-auto" :color="corDo[estadoDo(pr)]" variant="subtle" size="sm" :icon="iconeDo[estadoDo(pr)]">{{ t.dominios.estado[estadoDo(pr)] }}</UBadge>
        </div>
        <p class="text-xs text-muted">{{ r.protocolos[pr]!.ajuda }}</p>
      </div>
    </div>

    <div class="grid items-start gap-4 lg:grid-cols-3">
      <div class="flex min-w-0 flex-col gap-4 lg:col-span-2">
        <!-- Registros de DNS -->
        <section class="flex flex-col gap-3 rounded-lg border border-default bg-default p-5" data-tour="registros">
          <div class="flex flex-wrap items-start gap-3">
            <div class="min-w-0 flex-1">
              <h2 class="text-base font-semibold text-highlighted">{{ r.registrosTitulo }}</h2>
              <p class="mt-1 text-sm text-muted">{{ r.registrosTexto }}</p>
            </div>
            <div class="flex items-center gap-2">
              <UButton :label="p.registros.copiarTodos" icon="i-lucide-copy" color="neutral" variant="outline" size="sm" @click="emit('copiar')" />
              <UButton :label="r.baixar" icon="i-lucide-download" color="neutral" variant="ghost" size="sm" @click="baixar" />
            </div>
          </div>
          <p class="flex items-start gap-1.5 rounded-md bg-info/10 px-3 py-2 text-xs text-info"><UIcon name="i-lucide-server" class="mt-px size-3.5 shrink-0" />{{ r.onde }}</p>
          <div class="overflow-x-auto rounded-md border border-default">
            <table class="w-full text-left text-xs">
              <thead class="bg-elevated/50 text-muted">
                <tr>
                  <th class="px-3 py-2 font-medium">{{ r.colunaProtocolo }}</th>
                  <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.tipo }}</th>
                  <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.nome }}</th>
                  <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.valor }}</th>
                  <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.estado }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="reg in dominio.registros" :key="reg.nome" class="border-t border-default align-top transition-colors" :class="reg.estado === 'falhou' ? 'bg-error/5' : 'hover:bg-elevated/30'">
                  <td class="whitespace-nowrap px-3 py-2 text-muted">{{ r.protocolos[protocoloDo(reg)]!.nome }}</td>
                  <td class="px-3 py-2 font-mono text-highlighted">{{ reg.tipo }}</td>
                  <td class="px-3 py-2">
                    <span class="flex items-center gap-1">
                      <code class="whitespace-nowrap text-highlighted">{{ reg.nome }}</code>
                      <UButton :icon="copiado === reg.nome ? 'i-lucide-check' : 'i-lucide-copy'" color="neutral" variant="ghost" size="xs" :aria-label="t.detalhe.copiar(t.detalhe.colunas.nome)" @click="copiar(reg.nome)" />
                    </span>
                  </td>
                  <td class="px-3 py-2">
                    <span class="flex items-center gap-1">
                      <code class="break-all text-highlighted">{{ reg.valor }}</code>
                      <UButton :icon="copiado === reg.valor ? 'i-lucide-check' : 'i-lucide-copy'" color="neutral" variant="ghost" size="xs" :aria-label="t.detalhe.copiar(t.detalhe.colunas.valor)" @click="copiar(reg.valor)" />
                    </span>
                  </td>
                  <td class="px-3 py-2">
                    <UBadge :color="corDo[reg.estado]" variant="subtle" size="sm" :icon="iconeDo[reg.estado]">{{ t.dominios.estado[reg.estado] }}</UBadge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Caixas -->
        <section class="flex flex-col gap-3 rounded-lg border border-default bg-default p-5" data-tour="caixas">
          <div class="flex flex-wrap items-start gap-3">
            <div class="min-w-0 flex-1">
              <h2 class="flex items-center gap-2 text-base font-semibold text-highlighted">
                {{ p.caixas.titulo }}
                <UBadge color="neutral" variant="outline" size="sm">{{ caixasAqui.length }}</UBadge>
              </h2>
              <p class="mt-1 text-sm text-muted">{{ r.caixasEfeito[dominio.estado]!(caixasAqui.length) }}</p>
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

      <!-- Coluna da direita: só o que é do domínio -->
      <div class="flex min-w-0 flex-col gap-4">
        <section class="flex flex-col gap-2 rounded-lg border border-default bg-default p-5">
          <h2 class="text-sm font-semibold text-highlighted">{{ r.verificacaoTitulo }}</h2>
          <p class="text-sm text-muted">{{ r.verificacaoTexto }}</p>
          <p class="flex items-start gap-1.5 text-sm text-default"><UIcon name="i-lucide-hourglass" class="mt-0.5 size-4 shrink-0 text-muted" />{{ r.propagacao }}</p>
          <p class="flex items-center gap-1 text-xs text-dimmed"><UIcon name="i-lucide-app-window" class="size-3.5" />{{ t.caixa.onde.conferencia }}</p>
        </section>

        <section class="flex flex-col gap-2 rounded-lg border border-default bg-default p-5">
          <h2 class="text-sm font-semibold text-highlighted">{{ r.provedores.titulo }}</h2>
          <ul class="flex flex-col gap-2.5">
            <li v-for="pv in r.provedores.itens" :key="pv.nome">
              <span class="block text-sm font-medium text-highlighted">{{ pv.nome }}</span>
              <span class="text-xs text-muted">{{ pv.texto }}</span>
            </li>
          </ul>
        </section>

        <section class="flex flex-col gap-3 rounded-lg border border-default bg-default p-5" data-tour="regras">
          <h2 class="text-sm font-semibold text-highlighted">{{ r.regrasTitulo }}</h2>
          <ul class="flex flex-col gap-3">
            <li v-for="item in regras" :key="item.icone" class="flex gap-2">
              <UIcon :name="item.icone" class="mt-0.5 size-4 shrink-0 text-muted" />
              <span><span class="block text-sm font-medium text-highlighted">{{ item.titulo }}</span><span class="text-xs text-muted">{{ item.texto }}</span></span>
            </li>
          </ul>
        </section>
      </div>
    </div>

    <ComoFunciona v-model:open="tourAberto" :t="t" :passos="passosDoTour" />
  </div>
</template>
