<script setup lang="ts">
/**
 * A execução do fluxo "Certidão do processo", aberta pela aba Execuções do editor.
 *
 * nada aqui é proposta, menos o que está marcado PROPOSTA. A forma é a da tela de execução do develop (copiada em
 * 2026-12-05 no protótipo nos-de-dados-do-spaceflow): painel da execução à esquerda, abas, barra com status, duração,
 * nós executados e data, o canvas com o nó em quadrado e o nome embaixo, e o painel do nó com status, datas, CONEXÕES e
 * o JSON bruto. O status em inglês ("completed", "failed") está assim no develop.
 *
 * PROPOSTA: no painel do nó HTTP, as seções ERRO (com o texto de cada falha nova), AUTENTICAÇÃO (o que a credencial
 * com renovação fez: reusou, renovou, falhou) e ARQUIVO DA RESPOSTA (o arquivo guardado no workspace), e a saída com
 * `response_file`.
 */
import type { Cenario, IdDoNoHttp } from './mocks'
import { AGORA, certidaoGuardada, configuracoes, horaDe, item, tamanhoLegivel } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, cenario: Cenario }>()
const emit = defineEmits<{ credencial: [] }>()

const x = computed(() => props.t.execucao)
type Id = 'start' | IdDoNoHttp | 'crud' | 'email' | 'end'
const ordem: Id[] = ['start', 'protocolar', 'certidao', 'crud', 'email', 'end']
const ehHttp = (id: Id): id is IdDoNoHttp => id === 'protocolar' || id === 'certidao'

const nomeDo = (id: Id) => ehHttp(id) ? configuracoes.value[id].nome : props.t.nos[id].titulo

interface Evento { tom: 'ok' | 'aviso' | 'erro' | 'neutro', texto: string }
interface NoExecutado { estado: 'ok' | 'erro', inicioMs: number, fimMs: number, eventos?: Evento[], saida?: unknown, erro?: Exclude<Cenario, 'sucesso'>, inicioDaResposta?: string }

const em = (ms: number) => new Date(AGORA.getTime() + ms)
const ate = (min: number) => horaDe(new Date(AGORA.getTime() + min * 60000))

const execucao = computed(() => {
  const e = x.value.eventos
  const nos: Partial<Record<Id, NoExecutado>> = { start: { estado: 'ok', inicioMs: 0, fimMs: 12 } }
  const urlCertidao = `https://api.tribunal.example.org/processos/${item.numero}/certidao?formato=pdf`
  const protocoloOk: NoExecutado = {
    estado: 'ok', inicioMs: 14, fimMs: 1630,
    eventos: [{ tom: 'ok', texto: e.reusado('14:59') }, { tom: 'ok', texto: e.requisicao('201 Created', 1598) }],
    saida: { status_code: 201, status_text: 'Created', response_time: 1598, method: 'POST', response_data: { protocolo: 'PET-2026-118204', recebido_em: '2026-12-08T14:20:01-03:00' } },
  }
  const c = props.cenario
  if (c === 'falhaNoToken') {
    nos.protocolar = {
      estado: 'erro', inicioMs: 14, fimMs: 702, erro: c,
      eventos: [{ tom: 'aviso', texto: e.vencido }, { tom: 'erro', texto: e.loginFalhou }, { tom: 'neutro', texto: e.naoFeita }],
      saida: { error: { message: x.value.erros.falhaNoToken.titulo } },
    }
  }
  else if (c === 'tokenRecusado') {
    nos.protocolar = {
      estado: 'erro', inicioMs: 14, fimMs: 1480, erro: c,
      eventos: [{ tom: 'ok', texto: e.reusado('14:59') }, { tom: 'aviso', texto: e.recusado }, { tom: 'ok', texto: e.obtido(388, ate(60)) }, { tom: 'erro', texto: e.recusadoDeNovo }],
      saida: { error: { message: x.value.erros.tokenRecusado.titulo, status_code: 401 } },
    }
  }
  else {
    nos.protocolar = protocoloOk
    if (c === 'sucesso') {
      nos.certidao = {
        estado: 'ok', inicioMs: 1632, fimMs: 2410,
        eventos: [{ tom: 'ok', texto: e.reusado('14:59') }, { tom: 'aviso', texto: e.recusado }, { tom: 'ok', texto: e.obtido(366, ate(61)) }, { tom: 'ok', texto: e.requisicao('200 OK', 412) }],
        saida: { status_code: 200, status_text: 'OK', response_time: 412, url: urlCertidao, method: 'GET', response_file: { id: certidaoGuardada.id, name: certidaoGuardada.name, url: 'https://files.example.com/juridico-aurora/91877', mime: certidaoGuardada.mime } },
      }
      nos.crud = { estado: 'ok', inicioMs: 2412, fimMs: 2690 }
      nos.email = { estado: 'ok', inicioMs: 2692, fimMs: 3310 }
      nos.end = { estado: 'ok', inicioMs: 3312, fimMs: 3318 }
    }
    else {
      const naoE = c === 'naoEArquivo'
      nos.certidao = {
        estado: 'erro', inicioMs: 1632, fimMs: naoE ? 2050 : 9870, erro: c,
        eventos: [{ tom: 'ok', texto: e.reusado('14:59') }, { tom: 'ok', texto: e.requisicao('200 OK', naoE ? 401 : 8220) }],
        inicioDaResposta: naoE ? '{"erro":"certidao_indisponivel","mensagem":"Processo em segredo de justica"}' : undefined,
        saida: { status_code: 200, status_text: 'OK', url: urlCertidao, method: 'GET', error: { message: x.value.erros[c].titulo } },
      }
    }
  }
  const lista = ordem.filter(id => nos[id])
  const ultimo = nos[lista.at(-1)!]!
  return { nos, falhou: c !== 'sucesso', duracaoMs: ultimo.fimMs, executados: lista.length }
})

const dataHora = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }))
const status = computed(() => execucao.value.falhou ? 'failed' : 'completed')

/* ---------- abas ---------- */
const abas = ['fluxo', 'detalhes', 'logs'] as const
type Aba = typeof abas[number]
const aba = ref<Aba>('fluxo')
const icones: Record<Aba, string> = { fluxo: 'i-lucide-workflow', detalhes: 'i-lucide-info', logs: 'i-lucide-scroll-text' }

/* ---------- canvas ---------- */
const Q = 56
const posicoes: Record<Id, { x: number, y: number }> = {
  start: { x: 40, y: 50 }, protocolar: { x: 200, y: 50 }, certidao: { x: 360, y: 50 },
  crud: { x: 40, y: 190 }, email: { x: 200, y: 190 }, end: { x: 360, y: 190 },
}
const icone: Partial<Record<Id, string>> = { start: 'i-lucide-arrow-right-to-line', crud: 'i-lucide-database', email: 'i-lucide-mail', end: 'i-lucide-circle-dot' }
const arestas = computed(() => ordem.slice(1).map((para, i) => {
  const de = ordem[i]!
  const a = posicoes[de]
  const b = posicoes[para]
  const x1 = a.x + Q
  const y1 = a.y + Q / 2
  const x2 = b.x
  const y2 = b.y + Q / 2
  const d = x2 > x1
    ? `M ${x1} ${y1} C ${x1 + 30} ${y1}, ${x2 - 30} ${y2}, ${x2} ${y2}`
    : `M ${x1} ${y1} C ${x1 + 40} ${y1}, ${x1 + 40} ${y1 + 70}, ${x1} ${y1 + 70} L ${x2 + 20} ${y1 + 70} C ${x2 - 40} ${y1 + 70}, ${x2 - 40} ${y2}, ${x2} ${y2}`
  const feita = execucao.value.nos[de]?.estado === 'ok' && !!execucao.value.nos[para]
  return { d, feita }
}))

/* ---------- painel do nó ---------- */
const noAberto = ref<Id | null>('certidao')
watch(() => props.cenario, (c) => {
  noAberto.value = c === 'falhaNoToken' || c === 'tokenRecusado' ? 'protocolar' : 'certidao'
  aba.value = 'fluxo'
}, { immediate: true })
const detalhe = computed(() => noAberto.value ? execucao.value.nos[noAberto.value] : undefined)
const entrando = computed(() => {
  const i = noAberto.value ? ordem.indexOf(noAberto.value) : -1
  return i > 0 ? [`${nomeDo(ordem[i - 1]!)} → ${nomeDo(ordem[i]!)}`] : []
})
const jsonAberto = ref(true)
const json = (o: unknown) => JSON.stringify(o, null, 2)
const corDoTom: Record<Evento['tom'], string> = { ok: 'text-success', aviso: 'text-warning', erro: 'text-error', neutro: 'text-muted' }
const iconeDoTom: Record<Evento['tom'], string> = { ok: 'i-lucide-circle-check', aviso: 'i-lucide-clock-alert', erro: 'i-lucide-circle-x', neutro: 'i-lucide-circle-dashed' }
const tokenFalhou = computed(() => detalhe.value?.erro === 'falhaNoToken' || detalhe.value?.erro === 'tokenRecusado')

const toast = useToast()
function abrirArquivo() {
  toast.add({ title: x.value.abrindo(certidaoGuardada.name), icon: 'i-lucide-file-text', color: 'neutral' })
}

/* ---------- logs ---------- */
const logs = computed(() => ordem.filter(id => execucao.value.nos[id]).map(id => ({ id, no: execucao.value.nos[id]! })))
</script>

<template>
  <div class="flex min-h-0 flex-1">
    <!-- Painel da execução (cópia do develop) -->
    <aside class="hidden w-64 shrink-0 flex-col border-r border-default bg-default md:flex">
      <div class="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-3 text-xs">
        <div class="flex items-start gap-2">
          <span class="flex size-11 shrink-0 items-center justify-center rounded-full border border-default text-muted">
            <UIcon name="i-lucide-file" class="size-5" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold text-highlighted">{{ item.referencia }}</p>
            <p class="font-mono text-muted">v0.1.0</p>
            <UBadge class="mt-1" :color="execucao.falhou ? 'error' : 'success'" variant="outline" size="sm" :icon="execucao.falhou ? 'i-lucide-circle-x' : 'i-lucide-circle-check'">{{ status }}</UBadge>
          </div>
        </div>
        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.editor.identificacao }}</p>
          <div class="flex gap-2 rounded-md border border-default px-2 py-1.5">
            <UIcon name="i-lucide-tag" class="mt-0.5 size-3.5 text-muted" />
            <div class="min-w-0"><p class="text-[10px] tracking-wider text-muted">{{ x.referencia }}</p><p class="truncate text-sm font-medium text-default">{{ item.referencia }}</p></div>
          </div>
        </div>
        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.editor.detalhes }}</p>
          <div class="flex gap-2 rounded-md border border-default px-2 py-1.5">
            <UIcon name="i-lucide-activity" class="mt-0.5 size-3.5 text-muted" />
            <div><p class="text-[10px] tracking-wider text-muted">{{ x.status }}</p><p class="text-sm font-medium text-default">{{ status }}</p></div>
          </div>
        </div>
        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.editor.historico }}</p>
          <div class="divide-y divide-(--ui-border) rounded-md border border-default">
            <div v-for="r in [t.editor.criadoEm, t.editor.atualizadoEm]" :key="r" class="flex gap-2 px-2 py-1.5">
              <UIcon name="i-lucide-calendar" class="mt-0.5 size-3.5 text-muted" />
              <div><p class="text-[10px] tracking-wider text-muted">{{ r }}</p><p class="text-sm font-medium text-default">{{ t.editor.agora }}</p></div>
            </div>
          </div>
        </div>
      </div>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex h-11 shrink-0 items-center gap-1 border-b border-default px-3">
        <UButton
          v-for="a in abas"
          :key="a"
          :icon="icones[a]"
          :label="x.abas[a]"
          :color="aba === a ? 'primary' : 'neutral'"
          variant="ghost"
          size="xs"
          :aria-current="aba === a ? 'page' : undefined"
          @click="aba = a"
        />
        <UBadge color="neutral" variant="outline" size="sm" class="-ml-1 font-mono">{{ status }}</UBadge>
      </div>

      <template v-if="aba !== 'logs'">
        <div class="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-b border-default px-3 py-2 text-xs text-muted">
          <UBadge :color="execucao.falhou ? 'error' : 'success'" variant="outline" size="sm" :icon="execucao.falhou ? 'i-lucide-circle-x' : 'i-lucide-circle-check'">{{ status }}</UBadge>
          <span class="flex items-center gap-1"><UIcon name="i-lucide-clock" class="size-3.5" />{{ execucao.duracaoMs }}ms</span>
          <span class="flex items-center gap-1"><UIcon name="i-lucide-route" class="size-3.5" />{{ x.nosExecutados(execucao.executados, ordem.length) }}</span>
          <span class="flex items-center gap-1"><UIcon name="i-lucide-calendar" class="size-3.5" />{{ dataHora.format(AGORA) }}</span>
          <span class="ml-auto flex items-center gap-3">
            <span class="flex items-center gap-1.5"><span class="h-0.5 w-5 rounded bg-success" />{{ x.caminho }}</span>
            <span class="flex items-center gap-1.5"><span class="h-0.5 w-5 rounded bg-(--ui-border-accented)" />{{ x.caminhoNao }}</span>
          </span>
        </div>

        <div class="relative flex min-h-0 flex-1">
          <div class="relative min-h-0 flex-1 overflow-auto bg-default bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-size-[40px_40px]">
            <div class="relative mx-auto my-10 h-[320px] w-[480px]">
              <svg class="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
                <path
                  v-for="(a, i) in arestas"
                  :key="i"
                  :d="a.d"
                  fill="none"
                  stroke-width="2"
                  :class="a.feita ? 'stroke-(--ui-success)' : 'stroke-(--ui-border-accented)'"
                  :stroke-dasharray="a.feita ? '6 5' : undefined"
                />
              </svg>
              <button
                v-for="(id, i) in ordem"
                :key="id"
                type="button"
                class="absolute flex w-28 -translate-x-7 flex-col items-center gap-1 text-center focus-visible:outline-2 focus-visible:outline-primary"
                :style="{ left: `${posicoes[id].x}px`, top: `${posicoes[id].y}px`, animation: `entrada .3s ease-out ${i * 40}ms backwards` }"
                :aria-label="`${nomeDo(id)}: ${execucao.nos[id]?.estado === 'erro' ? x.erro : execucao.nos[id] ? x.concluido : x.naoExecutado}`"
                @click="noAberto = id"
              >
                <span
                  class="relative flex items-center justify-center rounded-xl border-2 transition-transform duration-200 hover:-translate-y-0.5"
                  :style="{ width: `${Q}px`, height: `${Q}px` }"
                  :class="[
                    execucao.nos[id]?.estado === 'erro' ? 'border-error bg-error/15 text-error' : execucao.nos[id] ? 'border-success/60 bg-success/15 text-success' : 'border-default bg-elevated text-dimmed',
                    noAberto === id ? 'ring-2 ring-primary ring-offset-2 ring-offset-(--ui-bg)' : '',
                  ]"
                >
                  <span v-if="ehHttp(id)" class="text-xs font-bold tracking-tight">HTTP</span>
                  <UIcon v-else :name="icone[id]!" class="size-5" />
                  <span v-if="execucao.nos[id]" class="absolute -right-1.5 -top-1.5 size-3 rounded-full" :class="execucao.nos[id]?.estado === 'erro' ? 'bg-error' : 'bg-success'" />
                </span>
                <span class="line-clamp-2 text-[11px] font-medium leading-tight text-highlighted">{{ nomeDo(id) }}</span>
              </button>
            </div>
          </div>

          <!-- Painel do nó -->
          <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="translate-x-4 opacity-0" leave-active-class="transition duration-150" leave-to-class="translate-x-4 opacity-0">
            <aside v-if="noAberto" :key="noAberto" class="flex w-96 shrink-0 flex-col overflow-y-auto border-l border-default bg-default text-xs" :aria-label="nomeDo(noAberto)">
              <div class="flex items-center gap-2 border-b border-default px-4 py-3">
                <UIcon name="i-lucide-box" class="size-4 text-muted" />
                <h3 class="flex-1 truncate text-sm font-semibold text-highlighted">{{ nomeDo(noAberto) }}</h3>
                <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="x.fechar" @click="noAberto = null" />
              </div>
              <div class="space-y-3 border-b border-default px-4 py-3">
                <div class="flex flex-wrap items-center gap-1.5">
                  <UBadge
                    :color="detalhe?.estado === 'erro' ? 'error' : detalhe ? 'success' : 'neutral'"
                    variant="subtle"
                    size="sm"
                    :icon="detalhe?.estado === 'erro' ? 'i-lucide-circle-x' : detalhe ? 'i-lucide-circle-check' : 'i-lucide-circle-dashed'"
                  >
                    {{ detalhe?.estado === 'erro' ? x.erro : detalhe ? x.concluido : x.naoExecutado }}
                  </UBadge>
                  <span class="ml-auto font-mono text-muted">{{ noAberto }}</span>
                </div>
                <div v-if="detalhe" class="grid grid-cols-2 gap-3">
                  <div><p class="flex items-center gap-1 text-muted"><UIcon name="i-lucide-calendar" class="size-3" />{{ x.iniciadoEm }}</p><p class="font-mono text-highlighted">{{ dataHora.format(em(detalhe.inicioMs)) }}</p></div>
                  <div><p class="flex items-center gap-1 text-muted"><UIcon name="i-lucide-calendar-check" class="size-3" />{{ x.finalizadoEm }}</p><p class="font-mono text-highlighted">{{ dataHora.format(em(detalhe.fimMs)) }}</p></div>
                  <div><p class="flex items-center gap-1 text-muted"><UIcon name="i-lucide-timer" class="size-3" />{{ x.duracao }}</p><p class="font-mono text-highlighted">{{ detalhe.fimMs - detalhe.inicioMs }}ms</p></div>
                </div>
              </div>

              <!-- PROPOSTA: o erro do nó HTTP, com a causa -->
              <div v-if="detalhe?.erro" class="space-y-2 border-b border-default px-4 py-3">
                <p class="flex items-center gap-1.5 font-semibold tracking-wider text-muted"><UIcon name="i-lucide-circle-x" class="size-3.5 text-error" />{{ x.erroDoNo }}</p>
                <UAlert color="error" variant="subtle" :title="x.erros[detalhe.erro].titulo" :description="x.erros[detalhe.erro].texto" />
                <div v-if="detalhe.inicioDaResposta" class="space-y-1">
                  <p class="text-[10px] tracking-wider text-muted">{{ x.inicioDaResposta }}</p>
                  <pre class="overflow-x-auto whitespace-pre-wrap break-all rounded-md border border-default bg-elevated/40 px-2 py-1.5 font-mono text-[11px] text-highlighted">{{ detalhe.inicioDaResposta }}</pre>
                </div>
                <UButton v-if="tokenFalhou" :label="x.abrirCredencial" icon="i-lucide-key-round" color="neutral" variant="outline" size="xs" @click="emit('credencial')" />
              </div>

              <!-- PROPOSTA: o arquivo guardado -->
              <div v-if="noAberto === 'certidao' && detalhe?.estado === 'ok'" class="space-y-2 border-b border-default px-4 py-3">
                <p class="flex items-center gap-1.5 font-semibold tracking-wider text-muted"><UIcon name="i-lucide-file-down" class="size-3.5" />{{ x.arquivo }}</p>
                <div class="flex items-center gap-3 rounded-md border border-default px-3 py-2.5">
                  <span class="flex size-9 shrink-0 items-center justify-center rounded-md bg-error/10 text-error"><UIcon name="i-lucide-file-text" class="size-5" /></span>
                  <div class="min-w-0 flex-1">
                    <p class="truncate text-sm font-medium text-highlighted" :title="certidaoGuardada.name">{{ certidaoGuardada.name }}</p>
                    <p class="text-muted">{{ certidaoGuardada.mime }} · {{ tamanhoLegivel(certidaoGuardada.size, t.locale) }}</p>
                  </div>
                  <UButton :label="x.abrir" icon="i-lucide-external-link" color="neutral" variant="outline" size="xs" @click="abrirArquivo" />
                </div>
              </div>

              <!-- PROPOSTA: o que a credencial com renovação fez -->
              <div v-if="detalhe?.eventos" class="space-y-2 border-b border-default px-4 py-3">
                <p class="flex items-center gap-1.5 font-semibold tracking-wider text-muted"><UIcon name="i-lucide-key-round" class="size-3.5" />{{ x.autenticacao }}</p>
                <ol class="space-y-1.5">
                  <li v-for="(ev, i) in detalhe.eventos" :key="i" class="flex items-start gap-2" :style="{ animation: `entrada .25s ease-out ${i * 60}ms backwards` }">
                    <UIcon :name="iconeDoTom[ev.tom]" class="mt-0.5 size-3.5 shrink-0" :class="corDoTom[ev.tom]" />
                    <span class="text-toned">{{ ev.texto }}</span>
                  </li>
                </ol>
              </div>

              <div class="space-y-2 border-b border-default px-4 py-3">
                <p class="flex items-center gap-1.5 font-semibold tracking-wider text-muted"><UIcon name="i-lucide-arrow-left-right" class="size-3.5" />{{ x.conexoes }}</p>
                <p v-for="c in entrando" :key="c" class="rounded-md border border-default px-2 py-1.5 text-toned">{{ c }}</p>
              </div>
              <div v-if="detalhe?.saida" class="px-4 py-3">
                <div class="rounded-md border border-default">
                  <button type="button" class="flex w-full items-center gap-2 px-3 py-2 text-left font-semibold tracking-wider text-muted" :aria-expanded="jsonAberto" @click="jsonAberto = !jsonAberto">
                    <UIcon name="i-lucide-braces" class="size-3.5" />
                    {{ x.jsonSaida }}
                    <UIcon :name="jsonAberto ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="size-3.5" />
                    <UIcon name="i-lucide-copy" class="ml-auto size-3.5" />
                  </button>
                  <pre v-if="jsonAberto" class="max-h-72 overflow-auto border-t border-default bg-elevated/40 px-3 py-2 font-mono text-[11px] text-highlighted">{{ json(detalhe.saida) }}</pre>
                </div>
              </div>
            </aside>
          </Transition>
        </div>
      </template>

      <!-- Logs -->
      <ol v-else class="min-h-0 flex-1 space-y-5 overflow-y-auto px-6 py-5">
        <li v-for="(l, i) in logs" :key="l.id" class="flex gap-3" :style="{ animation: `entrada .3s ease-out ${i * 40}ms backwards` }">
          <UIcon :name="l.no.estado === 'erro' ? 'i-lucide-circle-x' : 'i-lucide-circle-check'" class="mt-5 size-4 shrink-0" :class="l.no.estado === 'erro' ? 'text-error' : 'text-success'" aria-hidden="true" />
          <div class="min-w-0 flex-1 space-y-1">
            <p class="font-mono text-[11px] text-muted">{{ dataHora.format(em(l.no.fimMs)) }}</p>
            <p class="text-sm font-semibold" :class="l.no.estado === 'erro' ? 'text-error' : 'text-highlighted'">{{ nomeDo(l.id) }}</p>
            <div class="space-y-1 rounded-md border px-3 py-2 text-xs" :class="l.no.estado === 'erro' ? 'border-error/40 bg-error/5' : 'border-default bg-elevated/30'">
              <p v-if="l.no.erro" class="font-medium text-highlighted">{{ x.erros[l.no.erro].texto }}</p>
              <p v-for="(ev, j) in l.no.eventos ?? []" :key="j" class="text-toned">{{ ev.texto }}</p>
              <p v-if="!l.no.erro && !l.no.eventos" class="text-toned">{{ x.concluido }}</p>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </div>
</template>
