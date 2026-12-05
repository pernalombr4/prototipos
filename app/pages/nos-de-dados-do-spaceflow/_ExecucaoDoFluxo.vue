<script setup lang="ts">
/**
 * Tela 8 (rodada 6). A execução de um fluxo, aberta pela aba Execuções do editor.
 *
 * nada aqui é proposta, menos o que está marcado PROPOSTA. Cópia do develop em 2026-12-05 (prints dev-07 e dev-08,
 * workspace de exploração, /workflows/<id>/executions/<id>): painel da execução à esquerda (referência, versão, status,
 * IDENTIFICAÇÃO, DETALHES, HISTÓRICO), abas Fluxo de Execução, Detalhes, Comentários e Logs com o contador "1/4", a
 * barra com status, duração, nós executados e data, a legenda Caminho executado e Não executado, o canvas com o nó em
 * quadrado e o nome embaixo, e o painel do nó (status, id, Iniciado em, Atualizado em, Executado, CONEXÕES,
 * CONFIGURAÇÃO e o JSON bruto). O status em inglês ("completed") e o "INTERROMPIDO EM" de uma execução concluída estão
 * assim no develop e ficam. "JSON BRUTO — ENTRADA" perdeu o travessão pela regra 33.
 *
 * PROPOSTA: o alerta do nó que terminou sem gravar tudo (a referência que não existe, do card de relação múltipla):
 * selo na barra e no painel da execução, o nó em amarelo no canvas, a seção ALERTAS no painel do nó e o evento de nível
 * Warning na aba Logs. O nível Warning já existe no front (useWorkflowLogs); o status do nó continua "Concluído".
 */
import type { ChaveDoFluxo, Execucao, NoDoFluxo, TipoDeNo } from './mocks'
import type { Textos } from './textos'
import { AGORA, alertasDa, desenhos } from './mocks'

const props = defineProps<{ t: Textos, fluxo: ChaveDoFluxo, execucao: Execucao }>()

const x = computed(() => props.t.execucao)
const desenho = computed(() => desenhos[props.fluxo].proposta)
const nomes = computed(() => props.t.fluxos[props.fluxo].proposta)
const nomeDoFluxo = computed(() => props.t.fluxo.nomes[props.fluxo])
const nomeDo = (id: string) => nomes.value[id]?.t ?? id

const dataHora = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }))
const dias = computed(() => Math.max(0, Math.round((AGORA.getTime() - props.execucao.inicio.getTime()) / 86400000)))
const alertas = computed(() => alertasDa(props.execucao))

/* ---------- abas (o contador "1/4" é a posição da aba, como no develop) ---------- */
const abas = ['fluxo', 'detalhes', 'comentarios', 'logs'] as const
type Aba = typeof abas[number]
const aba = ref<Aba>('fluxo')
const icones: Record<Aba, string> = { fluxo: 'i-lucide-workflow', detalhes: 'i-lucide-info', comentarios: 'i-lucide-message-circle', logs: 'i-lucide-scroll-text' }
const posicao = computed(() => abas.indexOf(aba.value) + 1)
function passo(n: number) {
  aba.value = abas[Math.min(abas.length - 1, Math.max(0, posicao.value - 1 + n))]!
}
const painelRecolhido = ref(false)

/* ---------- canvas da execução ---------- */
const S = 0.5
const Q = 52
const iconesDoNo: Record<TipoDeNo, string> = {
  gatilho: 'i-lucide-zap', http: 'i-lucide-globe', crud: 'i-lucide-database', condicional: 'i-lucide-split', email: 'i-lucide-mail',
  atraso: 'i-lucide-timer', mesclar: 'i-lucide-merge', iterador: 'i-lucide-list', tarefas: 'i-lucide-list-checks', fim: 'i-lucide-flag',
}
const porId = computed(() => Object.fromEntries(desenho.value.nos.map(n => [n.id, n])) as Record<string, NoDoFluxo>)
const executado = (id: string) => props.execucao.nos.find(n => n.no === id)
const pos = (n: NoDoFluxo) => ({ x: n.x * S + 40, y: n.y * S + 40 })
const percorrida = (de: string, para: string) => props.execucao.arestas.includes(`${de}>${para}`)

const arestas = computed(() => desenho.value.arestas.map((a) => {
  const de = pos(porId.value[a.de]!)
  const para = pos(porId.value[a.para]!)
  const x1 = de.x + Q
  const y1 = de.y + Q / 2
  const x2 = para.x
  const y2 = para.y + Q / 2
  let d: string
  if (a.volta) {
    const nivel = Math.min(de.y, para.y) - 36
    d = `M ${x1} ${y1} C ${x1 + 40} ${y1}, ${x1 + 40} ${nivel}, ${x1} ${nivel} L ${x2 + 20} ${nivel} C ${x2 - 30} ${nivel}, ${x2 - 30} ${y2}, ${x2} ${y2}`
  }
  else {
    const m = Math.max(30, Math.abs(x2 - x1) / 2)
    d = `M ${x1} ${y1} C ${x1 + m} ${y1}, ${x2 - m} ${y2}, ${x2} ${y2}`
  }
  return { d, feita: percorrida(a.de, a.para) }
}))
const tamanho = computed(() => ({
  w: Math.max(...desenho.value.nos.map(n => pos(n).x)) + Q + 80,
  h: Math.max(...desenho.value.nos.map(n => pos(n).y)) + Q + 80,
}))
const executados = computed(() => props.execucao.nos.length)

/* ---------- painel do nó ---------- */
const noAberto = ref<string | null>(null)
watch(() => props.execucao.id, () => { noAberto.value = null; aba.value = 'fluxo' })
const detalhe = computed(() => noAberto.value ? executado(noAberto.value) : undefined)
const entrando = computed(() => noAberto.value ? desenho.value.arestas.filter(a => a.para === noAberto.value).map(a => `${nomeDo(a.de)} → ${nomeDo(a.para)}`) : [])
const jsonAberto = ref<'entrada' | 'saida' | null>(null)
const json = (o: unknown) => JSON.stringify(o, null, 2)
const listaDeRefs = (refs: string[]) => refs.length > 1 ? `${refs.slice(0, -1).join(', ')} ${x.value.e} ${refs.at(-1)}` : refs[0] ?? ''

/* ---------- logs ---------- */
interface Evento { tipo: 'inicio' | 'aresta' | 'alerta' | 'fim', quando: Date, titulo: string, sub?: string, msg: string, linha?: string }
const eventos = computed<Evento[]>(() => {
  const e = props.execucao
  const lista: Evento[] = [{ tipo: 'inicio', quando: e.inicio, titulo: x.value.workflowIniciado, msg: x.value.msgIniciado(nomeDoFluxo.value) }]
  const vistas = new Set<string>()
  for (const n of e.nos) {
    for (const al of n.alertas ?? []) {
      lista.push({
        tipo: 'alerta', quando: n.fim, titulo: x.value.noComAlerta, sub: nomeDo(n.no),
        msg: x.value.msgAlerta(nomeDo(n.no), props.t.crud.campos[al.campo] ?? al.campo, al.naoGravadas.length, al.total, listaDeRefs(al.naoGravadas)),
      })
    }
    for (const a of e.arestas.filter(a => a.startsWith(`${n.no}>`))) {
      if (vistas.has(a)) continue
      vistas.add(a)
      const [de, para] = a.split('>') as [string, string]
      lista.push({ tipo: 'aresta', quando: n.fim, titulo: x.value.arestaPercorrida, sub: nomeDo(de), msg: x.value.msgAresta(nomeDo(de), nomeDo(para)), linha: `${nomeDo(de)} → ${nomeDo(para)}` })
    }
  }
  lista.push({ tipo: 'fim', quando: new Date(e.inicio.getTime() + e.duracaoMs), titulo: x.value.workflowConcluido, msg: x.value.msgConcluido(nomeDoFluxo.value) })
  return lista
})
const corDoEvento: Record<Evento['tipo'], string> = { inicio: 'text-info', aresta: 'text-toned', alerta: 'text-warning', fim: 'text-success' }
const iconeDoEvento: Record<Evento['tipo'], string> = { inicio: 'i-lucide-play', aresta: 'i-lucide-arrow-right', alerta: 'i-lucide-triangle-alert', fim: 'i-lucide-circle-check' }
</script>

<template>
  <div class="flex min-h-0 flex-1">
    <!-- Painel da execução (cópia do develop, dev-07) -->
    <aside class="relative hidden shrink-0 flex-col border-r border-default bg-default transition-[width] duration-200 md:flex" :class="painelRecolhido ? 'w-0' : 'w-64'">
      <div v-if="!painelRecolhido" class="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-3 text-xs">
        <div class="flex items-start gap-2">
          <span class="flex size-11 shrink-0 items-center justify-center rounded-full border border-default text-muted">
            <UIcon name="i-lucide-file" class="size-5" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold text-highlighted">{{ execucao.referencia }}</p>
            <p class="font-mono text-muted">{{ execucao.versao }}</p>
            <div class="mt-1 flex flex-wrap gap-1">
              <UBadge color="success" variant="outline" size="sm" icon="i-lucide-circle-check">completed</UBadge>
              <!-- PROPOSTA -->
              <UBadge v-if="alertas" color="warning" variant="subtle" size="sm" icon="i-lucide-triangle-alert">{{ x.alertas(alertas) }}</UBadge>
            </div>
          </div>
          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.mais" />
        </div>
        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ x.identificacao }}</p>
          <div class="flex gap-2 rounded-md border border-default px-2 py-1.5">
            <UIcon name="i-lucide-tag" class="mt-0.5 size-3.5 text-muted" />
            <div><p class="text-[10px] tracking-wider text-muted">{{ x.referencia }}</p><p class="text-sm font-medium text-default">{{ execucao.referencia }}</p></div>
          </div>
        </div>
        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ x.detalhes }}</p>
          <div class="flex gap-2 rounded-md border border-default px-2 py-1.5">
            <UIcon name="i-lucide-activity" class="mt-0.5 size-3.5 text-muted" />
            <div><p class="text-[10px] tracking-wider text-muted">{{ x.status }}</p><p class="text-sm font-medium text-default">completed</p></div>
          </div>
        </div>
        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ x.historico }}</p>
          <div class="divide-y divide-(--ui-border) rounded-md border border-default">
            <div v-for="r in [x.criadoEm, x.atualizadoEm, x.interrompidoEm]" :key="r" class="flex gap-2 px-2 py-1.5">
              <UIcon name="i-lucide-calendar" class="mt-0.5 size-3.5 text-muted" />
              <div><p class="text-[10px] tracking-wider text-muted">{{ r }}</p><p class="text-sm font-medium text-default">{{ x.haDias(dias) }}</p></div>
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        class="absolute bottom-16 -right-3 z-10 flex size-6 items-center justify-center rounded-full border border-default bg-default text-muted shadow-sm transition-colors hover:text-highlighted"
        :aria-label="painelRecolhido ? t.editor.abrirPainel : t.editor.recolherPainel"
        @click="painelRecolhido = !painelRecolhido"
      >
        <UIcon :name="painelRecolhido ? 'i-lucide-chevrons-right' : 'i-lucide-chevrons-left'" class="size-3.5" />
      </button>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Abas (cópia do develop) -->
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
        <UBadge color="neutral" variant="outline" size="sm" class="-ml-1 font-mono">completed</UBadge>
        <span class="ml-auto flex items-center gap-1 border-l border-default pl-3 text-xs text-muted">
          <UButton icon="i-lucide-chevron-left" color="neutral" variant="ghost" size="xs" :aria-label="x.anterior" @click="passo(-1)" />
          {{ posicao }}/4
          <UButton icon="i-lucide-chevron-right" color="neutral" variant="ghost" size="xs" :aria-label="x.proxima" @click="passo(1)" />
        </span>
      </div>

      <!-- Fluxo de Execução -->
      <template v-if="aba !== 'logs'">
        <div class="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-b border-default px-3 py-2 text-xs text-muted">
          <UBadge color="success" variant="outline" size="sm" icon="i-lucide-circle-check">completed</UBadge>
          <!-- PROPOSTA -->
          <UBadge v-if="alertas" color="warning" variant="subtle" size="sm" icon="i-lucide-triangle-alert">{{ x.alertas(alertas) }}</UBadge>
          <span class="flex items-center gap-1"><UIcon name="i-lucide-clock" class="size-3.5" />{{ execucao.duracaoMs }}ms</span>
          <span class="flex items-center gap-1"><UIcon name="i-lucide-route" class="size-3.5" />{{ x.nosExecutados(executados, desenho.nos.length) }}</span>
          <span class="flex items-center gap-1"><UIcon name="i-lucide-calendar" class="size-3.5" />{{ dataHora.format(execucao.inicio) }}</span>
          <span class="ml-auto flex items-center gap-3">
            <span class="flex items-center gap-1.5"><span class="h-0.5 w-5 rounded bg-success" />{{ x.caminhoExecutado }}</span>
            <span class="flex items-center gap-1.5"><span class="h-0.5 w-5 rounded bg-(--ui-border-accented)" />{{ x.naoExecutado }}</span>
          </span>
        </div>

        <div class="relative flex min-h-0 flex-1">
          <div class="relative min-h-0 flex-1 overflow-auto bg-default bg-[linear-gradient(to_right,var(--ui-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--ui-border)_1px,transparent_1px)] bg-size-[40px_40px]">
            <div class="relative mx-auto my-10" :style="{ width: `${tamanho.w}px`, height: `${tamanho.h}px` }">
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
                v-for="(n, i) in desenho.nos"
                :key="n.id"
                type="button"
                class="absolute flex w-24 -translate-x-[22px] flex-col items-center gap-1 text-center focus-visible:outline-2 focus-visible:outline-primary"
                :style="{ left: `${pos(n).x}px`, top: `${pos(n).y}px`, animation: `entrada .3s ease-out ${i * 40}ms backwards` }"
                :aria-label="`${nomeDo(n.id)}: ${executado(n.id) ? x.concluido : x.naoExecutadoNo}${executado(n.id)?.alertas ? `, ${x.alertas(executado(n.id)!.alertas!.length)}` : ''}`"
                @click="noAberto = n.id"
              >
                <span
                  class="relative flex items-center justify-center rounded-xl border-2 transition-transform duration-200 hover:-translate-y-0.5"
                  :style="{ width: `${Q}px`, height: `${Q}px` }"
                  :class="[
                    executado(n.id)?.alertas ? 'border-warning bg-warning/15 text-warning' : executado(n.id) ? 'border-success/60 bg-success/15 text-success' : 'border-default bg-elevated text-dimmed',
                    noAberto === n.id ? 'ring-2 ring-primary ring-offset-2 ring-offset-(--ui-bg)' : '',
                  ]"
                >
                  <UIcon :name="iconesDoNo[n.tipo]" class="size-5" />
                  <span v-if="executado(n.id)" class="absolute -right-1.5 -top-1.5 size-3 rounded-full" :class="executado(n.id)?.alertas ? 'bg-warning' : 'bg-success'" />
                  <!-- PROPOSTA: o nó que terminou com alerta -->
                  <span v-if="executado(n.id)?.alertas" class="absolute -bottom-2 -right-2 flex size-5 items-center justify-center rounded-full bg-warning text-inverted">
                    <UIcon name="i-lucide-triangle-alert" class="size-3" />
                  </span>
                  <span v-if="(executado(n.id)?.vezes ?? 0) > 1" class="absolute -left-2 -top-2 rounded-full bg-default px-1 font-mono text-[10px] font-semibold text-highlighted ring-1 ring-(--ui-border)">{{ x.vezes(executado(n.id)!.vezes) }}</span>
                </span>
                <span class="line-clamp-2 text-[11px] font-medium leading-tight text-highlighted">{{ nomeDo(n.id) }}</span>
              </button>
            </div>
          </div>

          <!-- Painel do nó (cópia do develop, dev-07; ALERTAS é PROPOSTA) -->
          <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="translate-x-4 opacity-0" leave-active-class="transition duration-150" leave-to-class="translate-x-4 opacity-0">
            <aside v-if="noAberto" class="flex w-80 shrink-0 flex-col overflow-y-auto border-l border-default bg-default text-xs" :aria-label="nomeDo(noAberto)">
              <div class="flex items-center gap-2 border-b border-default px-4 py-3">
                <UIcon name="i-lucide-box" class="size-4 text-muted" />
                <h3 class="flex-1 truncate text-sm font-semibold text-highlighted">{{ nomeDo(noAberto) }}</h3>
                <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="x.fechar" @click="noAberto = null" />
              </div>
              <div class="space-y-3 border-b border-default px-4 py-3">
                <div class="flex flex-wrap items-center gap-1.5">
                  <UBadge :color="detalhe ? 'success' : 'neutral'" variant="subtle" size="sm" :icon="detalhe ? 'i-lucide-circle-check' : 'i-lucide-circle-dashed'">{{ detalhe ? x.concluido : x.naoExecutadoNo }}</UBadge>
                  <!-- PROPOSTA -->
                  <UBadge v-if="detalhe?.alertas" color="warning" variant="subtle" size="sm" icon="i-lucide-triangle-alert">{{ x.alertas(detalhe.alertas.length) }}</UBadge>
                  <span class="ml-auto font-mono text-muted">{{ noAberto }}</span>
                </div>
                <div v-if="detalhe" class="grid grid-cols-2 gap-3">
                  <div><p class="flex items-center gap-1 text-muted"><UIcon name="i-lucide-calendar" class="size-3" />{{ x.iniciadoEm }}</p><p class="font-mono text-highlighted">{{ dataHora.format(detalhe.inicio) }}</p></div>
                  <div><p class="flex items-center gap-1 text-muted"><UIcon name="i-lucide-calendar-check" class="size-3" />{{ x.atualizadoEmNo }}</p><p class="font-mono text-highlighted">{{ dataHora.format(detalhe.fim) }}</p></div>
                  <div><p class="flex items-center gap-1 text-muted"><UIcon name="i-lucide-repeat" class="size-3" />{{ x.executado }}</p><p class="text-highlighted">{{ x.vezes(detalhe.vezes) }}</p></div>
                </div>
              </div>

              <!-- PROPOSTA: o que o nó não gravou -->
              <div v-if="detalhe?.alertas" class="space-y-2 border-b border-default px-4 py-3">
                <p class="flex items-center gap-1.5 font-semibold tracking-wider text-muted"><UIcon name="i-lucide-triangle-alert" class="size-3.5 text-warning" />{{ x.secaoAlertas }}</p>
                <div v-for="(al, ai) in detalhe.alertas" :key="ai" class="space-y-1 rounded-md border border-warning/40 bg-warning/5 p-2.5">
                  <p class="text-sm font-medium text-highlighted">{{ x.alertaTitulo(t.crud.campos[al.campo] ?? al.campo, al.naoGravadas.length, al.total) }}</p>
                  <p class="text-toned">{{ x.naoExistem(listaDeRefs(al.naoGravadas), t.categoria) }}</p>
                  <p v-if="al.gravadas.length" class="text-toned">{{ x.entraram(listaDeRefs(al.gravadas)) }}</p>
                  <p class="text-muted">{{ x.seguiu }}</p>
                </div>
              </div>

              <div class="space-y-2 border-b border-default px-4 py-3">
                <p class="flex items-center gap-1.5 font-semibold tracking-wider text-muted"><UIcon name="i-lucide-arrow-left-right" class="size-3.5" />{{ x.conexoes }}</p>
                <p v-for="c in entrando" :key="c" class="rounded-md border border-default px-2 py-1.5 text-toned">{{ c }}</p>
              </div>
              <div class="space-y-1 border-b border-default px-4 py-3">
                <p class="flex items-center gap-1.5 font-semibold tracking-wider text-muted"><UIcon name="i-lucide-settings" class="size-3.5" />{{ x.configuracao }}</p>
                <p class="text-[10px] tracking-wider text-muted">{{ x.nome }}</p>
                <p class="text-highlighted">{{ nomeDo(noAberto) }}</p>
              </div>
              <div v-if="detalhe" class="space-y-2 px-4 py-3">
                <div v-for="lado in (['entrada', 'saida'] as const)" :key="lado" class="rounded-md border border-default">
                  <button type="button" class="flex w-full items-center gap-2 px-3 py-2 text-left font-semibold tracking-wider text-muted" :aria-expanded="jsonAberto === lado" @click="jsonAberto = jsonAberto === lado ? null : lado">
                    <UIcon name="i-lucide-braces" class="size-3.5" />
                    {{ lado === 'entrada' ? x.jsonEntrada : x.jsonSaida }}
                    <UIcon :name="jsonAberto === lado ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="size-3.5" />
                    <UIcon name="i-lucide-copy" class="ml-auto size-3.5" />
                  </button>
                  <pre v-if="jsonAberto === lado" class="max-h-64 overflow-auto border-t border-default bg-elevated/40 px-3 py-2 font-mono text-[11px] text-highlighted">{{ json(lado === 'entrada' ? detalhe.entrada : detalhe.saida) }}</pre>
                </div>
              </div>
            </aside>
          </Transition>
        </div>
      </template>

      <!-- Logs (cópia do develop, dev-08; o evento de alerta é PROPOSTA) -->
      <ol v-else class="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-5">
        <li v-for="(ev, i) in eventos" :key="i" class="flex gap-3" :style="{ animation: `entrada .3s ease-out ${i * 40}ms backwards` }">
          <UIcon :name="iconeDoEvento[ev.tipo]" class="mt-5 size-4 shrink-0" :class="corDoEvento[ev.tipo]" aria-hidden="true" />
          <div class="min-w-0 flex-1 space-y-1">
            <p class="font-mono text-[11px] text-muted">{{ dataHora.format(ev.quando) }}</p>
            <p class="flex flex-wrap items-center gap-2">
              <span class="text-sm font-semibold" :class="ev.tipo === 'aresta' ? 'text-highlighted' : corDoEvento[ev.tipo]">{{ ev.titulo }}</span>
              <span v-if="ev.sub" class="text-xs text-muted">{{ ev.sub }}</span>
              <UBadge v-if="ev.tipo === 'alerta'" color="warning" variant="subtle" size="sm" icon="i-lucide-triangle-alert">{{ x.nivelAviso }}</UBadge>
              <UBadge v-if="ev.tipo === 'fim'" color="neutral" variant="outline" size="sm" class="font-mono">{{ execucao.duracaoMs }}ms</UBadge>
            </p>
            <div class="rounded-md border px-3 py-2 text-xs" :class="ev.tipo === 'alerta' ? 'border-warning/40 bg-warning/5 text-highlighted' : 'border-default bg-elevated/30 text-default'">
              {{ ev.msg }}
              <p v-if="ev.linha" class="mt-1 text-[11px] text-muted">→ {{ ev.linha }}</p>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </div>
</template>
