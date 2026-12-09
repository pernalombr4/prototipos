<script setup lang="ts">
/**
 * PROPOSTA (rodada 4). O domínio, na montagem que o produto usa para abrir um objeto (en-space e en-admin, develop,
 * 2026-12-09): o mesmo componente na tela dedicada e na gaveta que abre ao clicar na linha da lista. Nada aqui se
 * edita, então a gaveta é de informação.
 *  - à esquerda, o resumo: globo, domínio, quem adicionou, o selo do estado, os detalhes (conferências, registros,
 *    caixas) e o menu ⋮ (Verificar, Copiar, Baixar .csv, Excluir; na gaveta, também "Ir para a página");
 *  - à direita, o aviso de falha e as abas: Registros de DNS (a tabela, com o protocolo no balão), Caixas e Verificação
 *    (prazo de propagação, dicas por painel de DNS e como o domínio se comporta).
 * A tabela de registros continua como conteúdo principal, pela pesquisa "Consistência entre telas sem repetição".
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Dominio, EstadoDoDominio, RegistroDns } from './mocks'
import { caixas, proximaConferencia, remetentePadrao, usosEmFluxos } from './mocks'
import type { Textos } from './textos'
import ComoFunciona from './_ComoFunciona.vue'
import DuasColunas from './_DuasColunas.vue'
import ResumoDaEntidade from './_ResumoDaEntidade.vue'
import type { DetalheDoResumo, SeloDoResumo } from './_ResumoDaEntidade.vue'

const props = defineProps<{ t: Textos, dominio: Dominio, verificando: boolean, naGaveta?: boolean }>()
const emit = defineEmits<{ irParaPagina: [], verificar: [], copiar: [], excluir: [], criarCaixa: [], abrirCaixa: [id: number] }>()

const toast = useToast()
const tourAberto = ref(false)
const p = computed(() => props.t.pagina)
const r = computed(() => props.t.r4.dominio)
const r5 = computed(() => props.t.r5)
const dia = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short' }).format(d)
const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)

const corDo: Record<EstadoDoDominio, 'success' | 'warning' | 'error'> = { verificado: 'success', pendente: 'warning', falhou: 'error' }
const iconeDo: Record<EstadoDoDominio, string> = { verificado: 'i-lucide-circle-check', pendente: 'i-lucide-clock', falhou: 'i-lucide-circle-alert' }

const caixasAqui = computed(() => caixas.value.filter(c => c.dominioId === props.dominio.id))

type Protocolo = 'retorno' | 'dkim' | 'dmarc'
const protocoloDo = (reg: RegistroDns): Protocolo => reg.grupo === 'dmarc' ? 'dmarc' : reg.nome.includes('_domainkey') ? 'dkim' : 'retorno'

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

const acoes = computed<DropdownMenuItem[][]>(() => [
  [
    ...(props.naGaveta ? [{ label: r5.value.irParaPagina, icon: 'i-lucide-external-link', onSelect: () => emit('irParaPagina') }] : []),
    { label: r.value.verificar, icon: 'i-lucide-refresh-cw', onSelect: () => emit('verificar') },
    { label: props.t.dominiosR3.copiarRegistros, icon: 'i-lucide-copy', onSelect: () => emit('copiar') },
    { label: r.value.baixar, icon: 'i-lucide-download', onSelect: baixar },
  ],
  [{ label: p.value.excluir, icon: 'i-lucide-trash-2', color: 'error', onSelect: () => setTimeout(() => emit('excluir'), 160) }],
])

const selos = computed<SeloDoResumo[]>(() => [{
  rotulo: props.t.dominios.estado[props.dominio.estado],
  cor: corDo[props.dominio.estado],
  icone: props.verificando ? 'i-lucide-loader-circle' : iconeDo[props.dominio.estado],
}])

const detalhes = computed<DetalheDoResumo[]>(() => {
  const d = props.dominio
  const achados = d.registros.filter(x => x.estado === 'verificado').length
  return [
    { icone: 'i-lucide-history', rotulo: r5.value.ultimaConferencia, valor: quando(d.conferidoEm) },
    { icone: 'i-lucide-calendar-clock', rotulo: r5.value.proximaConferencia, valor: quando(proximaConferencia(d)) },
    { icone: 'i-lucide-list-checks', rotulo: r5.value.rotuloRegistros, valor: r5.value.registrosN(achados, d.registros.length) },
    { icone: 'i-lucide-inbox', rotulo: r5.value.rotuloCaixas, valor: props.t.dominios.caixasN(caixasAqui.value.length) },
    { icone: 'i-lucide-user', rotulo: r5.value.adicionadoPor, valor: `${d.criadoPor}, ${dia(d.criadoEm)}` },
  ]
})

const aba = ref('registros')
const abas = computed(() => [
  { label: r.value.registrosTitulo, value: 'registros', icon: 'i-lucide-list' },
  { label: p.value.caixas.titulo, value: 'caixas', icon: 'i-lucide-inbox', badge: { label: String(caixasAqui.value.length), color: 'neutral' as const, variant: 'outline' as const } },
  { label: r.value.verificacaoTitulo, value: 'verificacao', icon: 'i-lucide-shield-check' },
])

const passosDoTour = computed(() => {
  const l = props.t.r4.tourPagina
  return [
    { alvo: 'cabecalho', ...l[0]! },
    { alvo: 'registros', ...l[1]! },
    { alvo: 'verificar', ...l[2]! },
    { alvo: 'abas', ...l[3]! },
    { alvo: 'abas', ...l[4]! },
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
  <div class="min-h-0 flex-1" :class="naGaveta ? 'h-full' : 'flex flex-col pb-12'">
    <DuasColunas :rotulo-recolher="r5.recolherPainel" :rotulo-expandir="r5.expandirPainel" :largura-inicial="naGaveta ? 260 : 320" class="flex-1">
      <template #lateral="{ recolhida }">
        <ResumoDaEntidade
          :entidade="r5.entidadeDominio"
          icone="i-lucide-globe"
          :titulo="dominio.dominio"
          :subtitulo="r.adicionado(dominio.criadoPor, dia(dominio.criadoEm))"
          :selos="selos"
          :detalhes="detalhes"
          :rotulo-detalhes="r5.detalhes"
          :acoes="acoes"
          :rotulo-acoes="r5.acoes"
          :rotulo-copiar="t.detalhe.copiar"
          :copiado="t.detalhe.copiado"
          :recolhida="recolhida"
          data-tour="cabecalho"
        />
      </template>

      <div class="flex flex-col gap-4 [&>*]:shrink-0">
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

        <div class="flex flex-wrap items-center gap-2" data-tour="abas">
          <UTabs v-model="aba" :items="abas" variant="link" :content="false" class="min-w-0 flex-1" />
          <UButton :label="t.dominiosR3.comoFunciona" icon="i-lucide-circle-help" color="neutral" variant="ghost" size="sm" @click="tourAberto = true" />
        </div>

        <section v-if="aba === 'registros'" class="flex flex-col gap-3" data-tour="registros">
          <div class="flex flex-wrap items-start gap-3">
            <div class="min-w-0 flex-1">
              <h2 class="text-base font-semibold text-highlighted">{{ r.registrosTitulo }}</h2>
              <p class="mt-1 text-sm text-muted">{{ r.registrosTexto }}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <UButton
                :label="r.verificar"
                icon="i-lucide-refresh-cw"
                :loading="verificando"
                :color="dominio.estado === 'verificado' ? 'neutral' : 'primary'"
                :variant="dominio.estado === 'verificado' ? 'outline' : 'solid'"
                size="sm"
                data-tour="verificar"
                @click="emit('verificar')"
              />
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
                  <td class="whitespace-nowrap px-3 py-2 text-muted">
                    <UTooltip :text="`${r.protocolos[protocoloDo(reg)]!.ajuda} ${protocoloDo(reg) === 'dmarc' ? r.recomendado : r.obrigatorio}.`" :content="{ side: 'top' }">
                      <span class="cursor-help underline decoration-dotted underline-offset-2" tabindex="0">{{ r.protocolos[protocoloDo(reg)]!.nome }}</span>
                    </UTooltip>
                  </td>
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

        <section v-else-if="aba === 'caixas'" class="flex flex-col gap-3">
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

        <div v-else class="grid gap-6 lg:grid-cols-2">
        <section class="flex flex-col gap-2 ">
          <h2 class="text-sm font-semibold text-highlighted">{{ r.verificacaoTitulo }}</h2>
          <p class="text-sm text-muted">{{ r.verificacaoTexto }}</p>
          <p class="flex items-start gap-1.5 text-sm text-default"><UIcon name="i-lucide-hourglass" class="mt-0.5 size-4 shrink-0 text-muted" />{{ r.propagacao }}</p>
          <p class="flex items-center gap-1 text-xs text-dimmed"><UIcon name="i-lucide-app-window" class="size-3.5" />{{ t.caixa.onde.conferencia }}</p>
        </section>

        <section class="flex flex-col gap-2 ">
          <h2 class="text-sm font-semibold text-highlighted">{{ r.provedores.titulo }}</h2>
          <ul class="flex flex-col gap-2.5">
            <li v-for="pv in r.provedores.itens" :key="pv.nome">
              <span class="block text-sm font-medium text-highlighted">{{ pv.nome }}</span>
              <span class="text-xs text-muted">{{ pv.texto }}</span>
            </li>
          </ul>
        </section>

        <section class="flex flex-col gap-3 " data-tour="regras">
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
    </DuasColunas>

    <ComoFunciona v-model:open="tourAberto" :t="t" :passos="passosDoTour" />
  </div>
</template>
