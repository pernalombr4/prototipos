<script setup lang="ts">
/**
 * O detalhe do envelope da Assinatura ENSPACE. A base é a do protótipo do módulo (topo com até 2 ações e "Mais ações",
 * 1 faixa de estado, Participantes, Documento e Trilha à esquerda, Detalhes à direita).
 *
 * PROPOSTA, só neste provedor:
 * - a verificação de cada participante, com o ícone do canal;
 * - Documento com Original e Assinado; o assinado traz o certificado de conclusão na última página;
 * - a trilha com hora e IP do servidor, o canal usado e as tentativas erradas, e o filtro por pessoa;
 * - o bloco "Prova da assinatura": SHA-256 do original e do assinado, código de validação, selo, somente leitura;
 * - "Exportar pacote de prova" (PDF, certificado e trilha num ZIP) e "Validar documento";
 * - o nível jurídico do envelope nos Detalhes.
 */
import type { Evento, Participante } from './mocks'
import { nivelDe, pessoaPorId, provedorPorId } from './mocks'
import { assinados, cancelarEnvelope, envelopePorId, signatarios } from './estado'
import { corDoParticipante, corDoStatus, iconeDaVerificacao } from './cores'
import { dataHora, dataHoraSeg, hashEmBlocos, relativo } from './formato'
import type { Textos } from './textos'
import LogoDoProvedor from './_LogoDoProvedor.vue'
import Nivel from './_Nivel.vue'
import Documento from './_Documento.vue'

const props = defineProps<{ t: Textos, id: number }>()
const emit = defineEmits<{ voltar: [], item: [], validar: [], fluxo: [], tarefa: [] }>()
const toast = useToast()

const e = computed(() => envelopePorId(props.id)!)
const v = computed(() => props.t.envelope)
const loc = computed(() => props.t.locale)
const enspace = computed(() => e.value.provider === 'enspace')
const nivel = computed(() => nivelDe(signatarios(e.value).map(p => p.verificacao)))

/* ---------- origem ---------- */
const origem = computed(() => {
  const o = e.value.origem
  if (o.tipo === 'form') return { texto: v.value.origemForm(o.formulario), extra: v.value.item(o.item), icone: 'i-lucide-text-cursor-input', ir: () => emit('item') }
  if (o.tipo === 'workflow') return { texto: v.value.origemFluxo(o.fluxo), extra: '', icone: 'i-lucide-workflow', ir: () => emit('fluxo') }
  if (o.tipo === 'categoria') return { texto: v.value.origemCategoria(o.categoria), extra: v.value.tarefaN(o.tarefa), icone: 'i-lucide-list-checks', ir: () => emit('tarefa') }
  return { texto: props.t.origens.standalone, extra: '', icone: 'i-lucide-file-signature', ir: null }
})

/* ---------- ações ---------- */
const cancelarAberto = ref(false)
const gerando = ref(false)
function pacote() {
  gerando.value = true
  setTimeout(() => {
    gerando.value = false
    toast.add({ title: v.value.pacoteGerado, description: v.value.pacoteDesc, icon: 'i-lucide-file-archive', color: 'success' })
  }, 900)
}
const lembrando = ref(false)
function lembrar() {
  lembrando.value = true
  setTimeout(() => { lembrando.value = false; toast.add({ title: v.value.lembrete, icon: 'i-lucide-bell-ring', color: 'success' }) }, 600)
}
const baixar = () => toast.add({ title: e.value.assinado?.nome ?? e.value.documento.nome, icon: 'i-lucide-download', color: 'neutral' })

const acoes = computed(() => {
  const s = e.value.status
  if (s === 'completed') return { visiveis: [{ label: v.value.acoes.baixar, icon: 'i-lucide-download', onClick: baixar }, { label: v.value.acoes.pacote, icon: 'i-lucide-file-archive', variant: 'outline' as const, color: 'neutral' as const, loading: gerando.value, onClick: pacote }], mais: [{ label: v.value.prova.validar, icon: 'i-lucide-badge-check', onSelect: () => emit('validar') }] }
  if (s === 'pending') return { visiveis: [{ label: v.value.acoes.lembrar, icon: 'i-lucide-bell-ring', variant: 'outline' as const, color: 'neutral' as const, loading: lembrando.value, onClick: lembrar }], mais: [{ label: v.value.acoes.cancelar, icon: 'i-lucide-ban', color: 'error' as const, onSelect: () => (cancelarAberto.value = true) }] }
  return { visiveis: [], mais: [{ label: v.value.acoes.pacote, icon: 'i-lucide-file-archive', onSelect: pacote }] }
})

function confirmarCancelar() {
  cancelarEnvelope(e.value.id)
  cancelarAberto.value = false
  toast.add({ title: v.value.cancelado, description: v.value.canceladoDesc, icon: 'i-lucide-ban', color: 'neutral' })
}

/* ---------- faixa ---------- */
const faixa = computed(() => {
  const f = v.value.faixa
  const x = e.value
  if (x.status === 'completed') return { cor: 'success' as const, icone: 'i-lucide-circle-check', titulo: f.completed, linhas: [f.completedDesc(dataHora(x.completed_at!, loc.value))] }
  if (x.status === 'rejected') {
    const r = x.participantes.find(p => p.status === 'rejected')!
    return { cor: 'error' as const, icone: 'i-lucide-circle-x', titulo: f.rejected(r.nome), linhas: [f.motivo(r.motivo ?? ''), f.rejectedDesc] }
  }
  if (x.status === 'canceled') return { cor: 'neutral' as const, icone: 'i-lucide-ban', titulo: f.canceled, linhas: [f.canceledDesc] }
  const vez = x.participantes.filter(p => p.status === 'sent' || p.status === 'opened').map(p => p.nome)
  return { cor: 'info' as const, icone: 'i-lucide-clock', titulo: f.pending(assinados(x), signatarios(x).length), linhas: [f.pendingDesc(vez.join(', '))] }
})

/* ---------- participantes ---------- */
const ordens = computed(() => [...new Set(e.value.participantes.map(p => p.ordem))].sort())
const iniciais = (n: string) => n.split(' ').map(x => x[0]).slice(0, 2).join('')
function detalheDo(p: Participante) {
  if (p.em && (p.status === 'signed' || p.status === 'rejected')) return dataHora(p.em, loc.value)
  return ''
}
const copiado = ref<number | null>(null)
function copiarLink(id: number) {
  copiado.value = id
  toast.add({ title: v.value.linkCopiado, icon: 'i-lucide-link', color: 'neutral' })
  setTimeout(() => (copiado.value = null), 1500)
}

/* ---------- documento ---------- */
const abaDoc = ref<'original' | 'assinado'>(e.value.assinado ? 'assinado' : 'original')
const abasDoc = computed(() => [
  { label: v.value.original, value: 'original' },
  ...(e.value.assinado ? [{ label: v.value.assinado, value: 'assinado' }] : []),
])
const docAberto = ref(false)

/* ---------- trilha ---------- */
const filtro = ref<number | 'tudo'>('tudo')
const filtros = computed(() => [{ label: v.value.filtros.tudo, value: 'tudo' as const }, ...e.value.participantes.map(p => ({ label: p.nome.split(' ')[0]!, value: p.id }))])
const eventos = computed(() => [...e.value.eventos].reverse().filter(ev => filtro.value === 'tudo' || ev.participante === filtro.value))
const nomeDo = (id?: number) => e.value.participantes.find(p => p.id === id)?.nome ?? ''
const iconeDoEvento: Record<string, { icone: string, cor: string }> = {
  created: { icone: 'i-lucide-file-plus', cor: 'text-muted' },
  sent: { icone: 'i-lucide-send', cor: 'text-info' },
  opened: { icone: 'i-lucide-eye', cor: 'text-info' },
  verified: { icone: 'i-lucide-shield-check', cor: 'text-success' },
  verifyFailed: { icone: 'i-lucide-shield-x', cor: 'text-warning' },
  consented: { icone: 'i-lucide-check-square', cor: 'text-success' },
  signed: { icone: 'i-lucide-pen-line', cor: 'text-success' },
  rejected: { icone: 'i-lucide-circle-x', cor: 'text-error' },
  completed: { icone: 'i-lucide-circle-check', cor: 'text-success' },
  sealed: { icone: 'i-lucide-stamp', cor: 'text-primary' },
  canceled: { icone: 'i-lucide-ban', cor: 'text-muted' },
}
function autorDoEvento(ev: Evento) {
  if (ev.tipo === 'created') return v.value.por(pessoaPorId.get(11)!.nome)
  if (ev.tipo === 'sent') return v.value.para(nomeDo(ev.participante))
  if (ev.tipo === 'completed' || ev.tipo === 'sealed') return v.value.peloEnspace
  if (ev.participante) return nomeDo(ev.participante)
  return ''
}
</script>

<template>
  <div class="min-h-0 flex-1 overflow-y-auto">
    <div class="mx-auto max-w-7xl space-y-5 px-6 py-5">
      <div class="flex items-center justify-between">
        <UButton :label="v.voltar" icon="i-lucide-arrow-left" color="neutral" variant="ghost" size="sm" @click="emit('voltar')" />
        <UButton :label="v.comoFunciona" icon="i-lucide-circle-help" color="neutral" variant="ghost" size="sm" />
      </div>

      <div class="flex flex-wrap items-start justify-between gap-4">
        <div class="min-w-0 space-y-2">
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="text-xl font-semibold text-highlighted">{{ e.title }}</h1>
            <UBadge :label="t.status[e.status]" :color="corDoStatus[e.status]" variant="soft" />
          </div>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            <LogoDoProvedor :id="e.provider" tamanho="md" />
            <component
              :is="origem.ir ? 'button' : 'span'"
              :type="origem.ir ? 'button' : undefined"
              class="flex items-center gap-1.5"
              :class="origem.ir && 'rounded text-primary underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-primary'"
              @click="origem.ir?.()"
            >
              <UIcon :name="origem.icone" class="size-4" />{{ origem.texto }}<template v-if="origem.extra"> · {{ origem.extra }}</template>
            </component>
            <span>{{ v.atualizado(relativo(e.eventos.at(-1)!.em, loc)) }}</span>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <UButton v-for="a in acoes.visiveis" :key="a.label" :label="a.label" :icon="a.icon" :color="a.color ?? 'primary'" :variant="a.variant ?? 'solid'" :loading="a.loading" @click="a.onClick" />
          <UDropdownMenu v-if="acoes.mais.length" :items="[acoes.mais]" :content="{ align: 'end' }">
            <UButton :label="t.geral.maisAcoes" trailing-icon="i-lucide-chevron-down" color="neutral" variant="outline" />
          </UDropdownMenu>
        </div>
      </div>

      <UAlert :key="e.status" :color="faixa.cor" :icon="faixa.icone" variant="subtle" :title="faixa.titulo" class="animate-[entrada_.3s_ease-out_both]">
        <template #description>
          <p v-for="(linha, i) in faixa.linhas" :key="i">{{ linha }}</p>
        </template>
      </UAlert>

      <div class="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div class="space-y-5">
          <!-- Participantes -->
          <section class="rounded-lg border border-default bg-default" aria-labelledby="titulo-participantes">
            <h2 id="titulo-participantes" class="border-b border-default px-4 py-3 font-semibold text-highlighted">{{ v.participantes }}</h2>
            <div v-for="o in ordens" :key="o">
              <p v-if="ordens.length > 1" class="bg-elevated/50 px-4 py-1.5 text-xs font-medium text-muted">{{ v.ordem(o) }}</p>
              <ul class="divide-y divide-default">
                <li v-for="pa in e.participantes.filter(x => x.ordem === o)" :key="pa.id" class="flex flex-wrap items-center gap-3 px-4 py-3" :class="pa.status === 'queued' && 'opacity-75'">
                  <UAvatar :text="iniciais(pa.nome)" size="sm" />
                  <div class="min-w-48 flex-1">
                    <p class="flex flex-wrap items-center gap-2 text-sm font-medium text-highlighted">
                      {{ pa.nome }}
                      <span class="text-xs font-normal text-muted">{{ t.papeis[pa.papel] }}</span>
                    </p>
                    <p class="truncate text-xs text-muted">{{ pa.email }}</p>
                    <p v-if="enspace && pa.verificacao.length" class="mt-1 flex flex-wrap items-center gap-1.5">
                      <UBadge
                        v-for="vf in pa.verificacao"
                        :key="vf"
                        :label="t.verificacoes[vf]!.curto"
                        :icon="iconeDaVerificacao[vf]"
                        :color="vf === 'link' ? 'warning' : 'neutral'"
                        variant="outline"
                        size="sm"
                      />
                    </p>
                  </div>
                  <div class="flex flex-col items-end gap-0.5 text-right">
                    <UBadge :label="t.statusParticipante[pa.status]" :color="corDoParticipante[pa.status]" :variant="pa.status === 'queued' ? 'outline' : 'soft'" size="sm" :icon="pa.status === 'queued' ? 'i-lucide-list-ordered' : undefined" />
                    <span v-if="detalheDo(pa)" class="text-xs tabular-nums text-muted">{{ detalheDo(pa) }}</span>
                  </div>
                  <UTooltip v-if="enspace && e.status === 'pending' && ['sent', 'opened'].includes(pa.status)" :text="v.acoes.copiarLink">
                    <UButton :icon="copiado === pa.id ? 'i-lucide-check' : 'i-lucide-link'" color="neutral" variant="ghost" size="xs" :aria-label="v.acoes.copiarLink" @click="copiarLink(pa.id)" />
                  </UTooltip>
                </li>
              </ul>
            </div>
          </section>

          <!-- Documento -->
          <section class="rounded-lg border border-default bg-default" aria-labelledby="titulo-documento">
            <header class="flex flex-wrap items-center justify-between gap-2 border-b border-default px-4 py-2">
              <h2 id="titulo-documento" class="font-semibold text-highlighted">{{ v.documento }}</h2>
              <UTabs v-model="abaDoc" :items="abasDoc" :content="false" size="xs" variant="link" color="neutral" />
            </header>
            <div class="flex flex-wrap items-center gap-3 px-4 py-3">
              <UIcon :name="abaDoc === 'assinado' ? 'i-lucide-file-lock-2' : 'i-lucide-file-text'" class="size-5" :class="abaDoc === 'assinado' ? 'text-success' : 'text-muted'" />
              <span class="min-w-0 flex-1">
                <span class="block truncate text-sm text-highlighted">{{ abaDoc === 'assinado' && e.assinado ? e.assinado.nome : e.documento.nome }}</span>
                <span class="text-xs tabular-nums text-muted">{{ v.paginas(abaDoc === 'assinado' && e.assinado ? e.assinado.paginas : e.documento.paginas) }}</span>
              </span>
              <UButton :label="docAberto ? v.ocultar : v.mostrar" :icon="docAberto ? 'i-lucide-eye-off' : 'i-lucide-eye'" color="neutral" variant="outline" size="xs" @click="docAberto = !docAberto" />
              <UButton :label="v.abrir" icon="i-lucide-external-link" color="neutral" variant="ghost" size="xs" />
            </div>
            <Transition enter-active-class="transition-[opacity,transform] duration-200" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition-opacity duration-100" leave-to-class="opacity-0">
              <div v-if="docAberto" class="max-h-[32rem] overflow-y-auto border-t border-default bg-elevated/40 p-4">
                <Documento :t="t" :envelope="e" :versao="abaDoc" />
              </div>
            </Transition>
          </section>

          <!-- Trilha de auditoria -->
          <section class="rounded-lg border border-default bg-default" aria-labelledby="titulo-trilha">
            <header class="flex flex-wrap items-center justify-between gap-2 border-b border-default px-4 py-2">
              <h2 id="titulo-trilha" class="font-semibold text-highlighted">{{ v.trilha }}</h2>
              <UTabs v-if="enspace" v-model="filtro" :items="filtros" :content="false" size="xs" variant="pill" color="neutral" />
            </header>
            <p v-if="!enspace" class="px-4 py-3 text-sm text-muted">{{ v.outroProvedor(provedorPorId.get(e.provider)!.nome) }}</p>
            <template v-else>
              <TransitionGroup tag="ol" class="relative px-4 py-3" enter-active-class="transition-[opacity,transform] duration-200" enter-from-class="opacity-0 -translate-y-1">
                <li v-for="(ev, i) in eventos" :key="`${ev.tipo}-${ev.em}-${ev.participante ?? 0}`" class="relative flex gap-3 pb-4 last:pb-0">
                  <span v-if="i < eventos.length - 1" class="absolute left-3.5 top-7 h-[calc(100%-1.25rem)] w-px bg-(--ui-border)" aria-hidden="true" />
                  <span class="relative flex size-7 shrink-0 items-center justify-center rounded-full bg-elevated">
                    <UIcon :name="iconeDoEvento[ev.tipo]!.icone" class="size-3.5" :class="iconeDoEvento[ev.tipo]!.cor" />
                  </span>
                  <div class="min-w-0 flex-1 pt-0.5">
                    <p class="text-sm text-highlighted">
                      <span class="font-medium">{{ v.eventos[ev.tipo] }}</span>
                      <span class="ml-1 text-muted">{{ autorDoEvento(ev) }}</span>
                      <span v-if="ev.verificacao" class="ml-1 text-muted">{{ v.via(t.verificacoes[ev.verificacao]!.curto) }}</span>
                    </p>
                    <p class="text-xs tabular-nums text-muted">
                      {{ dataHoraSeg(ev.em, loc) }}<template v-if="ev.ip"> · IP {{ ev.ip }}</template><template v-if="ev.navegador"> · {{ ev.navegador }}</template>
                    </p>
                    <p v-if="ev.motivo" class="mt-1 text-sm text-toned">{{ v.faixa.motivo(ev.motivo) }}</p>
                  </div>
                </li>
              </TransitionGroup>
              <p class="border-t border-default px-4 py-2 text-xs text-muted"><UIcon name="i-lucide-server" class="mr-1 inline size-3.5 align-[-2px]" />{{ v.fuso }}</p>
            </template>
          </section>
        </div>

        <!-- Coluna da direita -->
        <div class="space-y-5 lg:sticky lg:top-0">
          <section class="rounded-lg border border-default bg-default" aria-labelledby="titulo-detalhes">
            <h2 id="titulo-detalhes" class="border-b border-default px-4 py-3 font-semibold text-highlighted">{{ v.detalhes }}</h2>
            <dl class="space-y-3 px-4 py-3 text-sm">
              <div><dt class="text-xs text-muted">{{ v.referencia }}</dt><dd class="font-mono text-highlighted">{{ e.reference }}</dd></div>
              <div><dt class="text-xs text-muted">{{ v.tipo }}</dt><dd class="text-highlighted">{{ t.tiposDoc[e.tipoDeDocumento] }}</dd></div>
              <div v-if="enspace"><dt class="mb-1 text-xs text-muted">{{ v.nivel }}</dt><dd><Nivel :t="t" :nivel="nivel" compacto /></dd></div>
              <div class="grid grid-cols-2 gap-3">
                <div><dt class="text-xs text-muted">{{ v.criado }}</dt><dd class="tabular-nums text-highlighted">{{ dataHora(e.created_at, loc) }}</dd></div>
                <div v-if="e.completed_at"><dt class="text-xs text-muted">{{ v.concluido }}</dt><dd class="tabular-nums text-highlighted">{{ dataHora(e.completed_at, loc) }}</dd></div>
                <div v-else><dt class="text-xs text-muted">{{ v.expira }}</dt><dd class="tabular-nums text-highlighted">{{ dataHora(e.expires_at, loc) }}</dd></div>
              </div>
            </dl>
          </section>

          <section v-if="enspace" class="rounded-lg border border-default bg-default" aria-labelledby="titulo-prova">
            <h2 id="titulo-prova" class="flex items-center gap-2 border-b border-default px-4 py-3 font-semibold text-highlighted">
              <UIcon name="i-lucide-shield-check" class="size-4 text-primary" />{{ v.prova.titulo }}
            </h2>
            <div class="space-y-3 px-4 py-3 text-sm">
              <div>
                <p class="text-xs text-muted">{{ v.prova.sha256Original }}</p>
                <p class="break-all font-mono text-xs text-highlighted">{{ hashEmBlocos(e.documento.sha256) }}</p>
              </div>
              <template v-if="e.assinado">
                <div>
                  <p class="text-xs text-muted">{{ v.prova.sha256Final }}</p>
                  <p class="break-all font-mono text-xs text-highlighted">{{ hashEmBlocos(e.assinado.sha256) }}</p>
                </div>
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <p class="text-xs text-muted">{{ v.prova.codigo }}</p>
                    <p class="font-mono text-sm font-medium text-highlighted">{{ e.assinado.codigo }}</p>
                  </div>
                  <UButton :label="v.prova.validar" icon="i-lucide-badge-check" color="neutral" variant="outline" size="xs" @click="emit('validar')" />
                </div>
                <USeparator />
                <p class="flex gap-2 text-xs text-toned"><UIcon name="i-lucide-file-check-2" class="size-4 shrink-0 text-success" /><span><span class="font-medium text-highlighted">{{ v.prova.certificado }}.</span> {{ v.prova.certificadoDesc }}</span></p>
                <p class="flex gap-2 text-xs text-toned"><UIcon name="i-lucide-stamp" class="size-4 shrink-0 text-primary" />{{ v.prova.selo }}</p>
                <p class="flex gap-2 text-xs text-toned"><UIcon name="i-lucide-lock" class="size-4 shrink-0 text-muted" />{{ v.prova.somenteLeitura }}</p>
              </template>
              <p v-else class="flex gap-2 text-xs text-muted"><UIcon name="i-lucide-hourglass" class="size-4 shrink-0" />{{ v.prova.aguardando }}</p>
            </div>
          </section>
        </div>
      </div>
    </div>

    <UModal v-model:open="cancelarAberto" :title="v.cancelarTitulo" :description="v.cancelarTexto">
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="v.manter" color="neutral" variant="ghost" @click="cancelarAberto = false" />
          <UButton :label="v.cancelarSim" color="error" icon="i-lucide-ban" @click="confirmarCancelar" />
        </div>
      </template>
    </UModal>
  </div>
</template>
