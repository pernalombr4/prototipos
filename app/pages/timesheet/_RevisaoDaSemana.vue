<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): a página de revisão da semana, aberta pela linha da
 * aba Aprovações. Cópia da revisão do ClickUp (30/11/2026, vista em tela com
 * uma semana de teste, depois desfeita):
 * - topo: voltar, pessoa, datas, "enviada em", status e as ações;
 * - resumo (registrado contra a jornada, faturável) e a mesma grade da pessoa,
 *   em leitura, com os lançamentos à mostra (horário, nota, faturável);
 * - o nome da tarefa abre a tarefa inteira por cima da revisão;
 * - painel Atividade: o histórico do envio e os comentários.
 * O que o ENSPACE acrescenta:
 * - "Pontos para conferir": dia de trabalho vazio, lançamento sem tarefa,
 *   lançamento editado, horário sobreposto e acima da jornada;
 * - apontar o ajuste na linha (menu da linha), que vai junto do pedido e
 *   aparece na grade de quem vai corrigir;
 * - a fila: "1 de N" com anterior e próxima; aprovar leva à próxima semana,
 *   com Desfazer no aviso.
 */
import { iniciais } from './mocks'
import { aprovadorDe, corDaSemana, EU, iconeDaSemana, iconeDoPonto, useTimesheet } from './estado'
import GradeDaSemana from './_GradeDaSemana.vue'
import PedirAlteracoes from './_PedirAlteracoes.vue'
import { dataDe, somarDias } from './tempo'

const props = defineProps<{ chave: string, fila: string[] }>()
const emit = defineEmits<{ fechar: [], ir: [chave: string] }>()

const ts = useTimesheet()
const { t } = ts
const toast = useToast()

const quem = computed(() => Number(props.chave.split(':')[0]))
const seg = computed(() => dataDe(props.chave.split(':')[1]!, '00:00'))
const fim = computed(() => somarDias(seg.value, 7))
const nome = computed(() => ts.pessoaPorId(quem.value)?.nome ?? '')
const status = computed(() => ts.statusDa(quem.value, seg.value))
const enviada = computed(() => ts.enviadaEm(quem.value, seg.value))
const pontos = computed(() => ts.pontosDaSemana(quem.value, seg.value))
const historico = computed(() => ts.historicoDa(quem.value, seg.value))
/* Quem pediu as alterações: o autor do último pedido (o owner também pode pedir), senão o aprovador da regra. */
const aprovador = computed(() => {
  const pedido = [...historico.value].reverse().find(e => e.tipo === 'alteracoes')
  return ts.pessoaPorId(pedido?.quem ?? aprovadorDe(quem.value).aprovador)?.nome ?? ''
})

const formatoCurto = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: 'short' }))
const formatoQuando = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }))
const intervalo = computed(() => `${formatoCurto.value.format(seg.value)} - ${formatoCurto.value.format(somarDias(seg.value, 6))}`)

/* ---------- a fila ---------- */
const posicao = computed(() => props.fila.indexOf(props.chave))
const vizinha = () => props.fila[posicao.value + 1] ?? (posicao.value > 0 ? props.fila[posicao.value - 1] : undefined)
function seguir() {
  const proxima = vizinha()
  if (proxima) emit('ir', proxima)
  else emit('fechar')
}

/* ---------- linhas apontadas (rascunho até o pedido sair) ---------- */
const rascunho = ref<Record<number, string>>({})
watch(() => props.chave, () => (rascunho.value = { ...ts.apontamentosDa(quem.value, seg.value) }), { immediate: true })
const apontadas = computed(() => (status.value === 'enviada' ? rascunho.value : ts.apontamentosDa(quem.value, seg.value)))
const nApontadas = computed(() => Object.keys(rascunho.value).length)
const apontando = ref<number | null>(null)
const textoDoApontamento = ref('')
const modalApontar = computed({ get: () => apontando.value !== null, set: (v) => { if (!v) apontando.value = null } })
function apontar(tarefa: number) {
  textoDoApontamento.value = rascunho.value[tarefa] ?? ''
  apontando.value = tarefa
}
function salvarApontamento() {
  if (apontando.value === null || !textoDoApontamento.value.trim()) return
  rascunho.value = { ...rascunho.value, [apontando.value]: textoDoApontamento.value.trim() }
  apontando.value = null
}
function desapontar(tarefa: number) {
  const { [tarefa]: _, ...resto } = rascunho.value
  rascunho.value = resto
}

/* ---------- ações ---------- */
const aprovando = ref(false)
async function aprovar() {
  aprovando.value = true
  await new Promise(r => setTimeout(r, 300))
  const foto = ts.fotoDaSemana(quem.value, seg.value)
  const n = nome.value
  ts.definirStatus(quem.value, seg.value, 'aprovada')
  aprovando.value = false
  toast.add({
    icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.semanaAprovada(n),
    actions: [{ label: t.value.geral.desfazer, color: 'neutral', variant: 'outline', onClick: () => ts.restaurar(foto) }],
  })
  seguir()
}
const pedindo = ref(false)
function pedirAlteracoes(motivo: string) {
  const n = nome.value
  ts.definirStatus(quem.value, seg.value, 'alteracoes', motivo, rascunho.value)
  toast.add({ icon: 'i-lucide-message-square-warning', color: 'warning', title: t.value.toasts.alteracoesSolicitadas(n) })
  seguir()
}
function reabrir() {
  ts.definirStatus(quem.value, seg.value, 'aberta')
  toast.add({ icon: 'i-lucide-lock-open', title: t.value.revisao.reaberta(nome.value) })
}

/* ---------- atividade ---------- */
const atividadeAberta = ref(true)
const comentario = ref('')
function comentar() {
  if (!comentario.value.trim()) return
  ts.comentar(quem.value, seg.value, comentario.value.trim())
  comentario.value = ''
}
const autor = (id: number) => (id === EU ? t.value.revisao.voce : ts.pessoaPorId(id)?.nome ?? '')
const iconeDoEvento = {
  enviada: 'i-lucide-send', reenviada: 'i-lucide-send', retirada: 'i-lucide-undo-2', alteracoes: 'i-lucide-message-square-warning',
  aprovada: 'i-lucide-circle-check', reaberta: 'i-lucide-lock-open', comentario: 'i-lucide-message-circle',
} as const
const corDoEvento = { enviada: 'text-info', reenviada: 'text-info', retirada: 'text-muted', alteracoes: 'text-warning', aprovada: 'text-success', reaberta: 'text-muted', comentario: 'text-muted' } as const
const linhasDoEvento = (a: Record<number, string>) => Object.entries(a).map(([id, nota]) => ({ id: Number(id), nome: ts.nomeDaTarefa(Number(id) || null), nota }))

const ocultarFds = ref(true)
</script>

<template>
  <div class="flex flex-col gap-4">
    <!-- Topo: quem, quando, status e as ações -->
    <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
      <UButton icon="i-lucide-arrow-left" :label="t.revisao.voltar" color="neutral" variant="ghost" size="sm" @click="emit('fechar')" />
      <USeparator orientation="vertical" class="h-6" />
      <UAvatar :text="iniciais(nome)" size="md" />
      <div class="min-w-0">
        <p class="flex flex-wrap items-center gap-2">
          <span class="text-base font-semibold text-highlighted">{{ nome }}</span>
          <span class="text-sm font-medium tabular-nums text-toned">{{ intervalo }}</span>
          <UBadge
            :key="status"
            :label="t.timesheet.statusSemana[status]"
            :icon="iconeDaSemana[status]"
            :color="corDaSemana[status]"
            variant="subtle"
            class="animate-[entrada_.2s_ease-out]"
          />
        </p>
        <p class="text-xs text-muted">
          {{ enviada ? t.revisao.enviadaPor(nome, formatoQuando.format(enviada)) : t.revisao.naoEnviada }}
        </p>
      </div>
      <span class="flex-1" />
      <div v-if="posicao >= 0 && fila.length > 1" class="flex items-center gap-2">
        <span class="text-xs tabular-nums text-muted">{{ t.revisao.posicao(posicao + 1, fila.length) }}</span>
        <UFieldGroup size="sm">
          <UTooltip :text="t.revisao.anterior">
            <UButton icon="i-lucide-chevron-left" color="neutral" variant="outline" :aria-label="t.revisao.anterior" :disabled="posicao === 0" @click="emit('ir', fila[posicao - 1]!)" />
          </UTooltip>
          <UTooltip :text="t.revisao.proxima">
            <UButton icon="i-lucide-chevron-right" color="neutral" variant="outline" :aria-label="t.revisao.proxima" :disabled="posicao === fila.length - 1" @click="emit('ir', fila[posicao + 1]!)" />
          </UTooltip>
        </UFieldGroup>
      </div>
      <UButton
        :label="t.revisao.atividade"
        icon="i-lucide-history"
        :color="atividadeAberta ? 'primary' : 'neutral'"
        :variant="atividadeAberta ? 'soft' : 'outline'"
        size="sm"
        :aria-pressed="atividadeAberta"
        :aria-label="atividadeAberta ? t.revisao.ocultarAtividade : t.revisao.mostrarAtividade"
        @click="atividadeAberta = !atividadeAberta"
      />
      <template v-if="status === 'enviada'">
        <UButton
          :label="nApontadas ? `${t.aprovacoes.solicitar} (${nApontadas})` : t.aprovacoes.solicitar"
          icon="i-lucide-message-square-warning"
          color="warning"
          variant="outline"
          size="sm"
          @click="pedindo = true"
        />
        <UButton :label="t.aprovacoes.aprovar" icon="i-lucide-check" color="success" size="sm" :loading="aprovando" @click="aprovar" />
      </template>
      <UButton v-else-if="status === 'aprovada'" :label="t.revisao.reabrir" icon="i-lucide-lock-open" color="neutral" variant="outline" size="sm" @click="reabrir" />
    </div>

    <UAlert
      v-if="status === 'alteracoes' && ts.motivoDa(quem, seg)"
      icon="i-lucide-message-square-warning"
      color="warning"
      variant="subtle"
      :title="t.timesheet.statusSemana.alteracoes"
      :description="t.timesheet.motivoDe(aprovador, ts.motivoDa(quem, seg))"
      class="animate-[entrada_.2s_ease-out]"
    />

    <div class="grid items-start gap-4" :class="atividadeAberta ? 'xl:grid-cols-[minmax(0,1fr)_22rem]' : ''">
      <div class="flex min-w-0 flex-col gap-4">
        <!-- PROPOSTA (rodada 7): o que a revisão aponta sozinha -->
        <div class="rounded-lg border border-default px-4 py-3">
          <div class="flex flex-wrap items-center gap-2">
            <UIcon name="i-lucide-scan-search" class="size-4 text-muted" />
            <span class="text-sm font-semibold text-highlighted">{{ t.revisao.pontos }}</span>
            <UBadge v-if="pontos.length" :label="String(pontos.length)" color="warning" variant="subtle" size="sm" />
            <span class="flex-1" />
            <UBadge v-if="nApontadas && status === 'enviada'" :label="t.revisao.apontadas(nApontadas)" icon="i-lucide-message-square-warning" color="warning" variant="outline" size="sm" class="animate-[entrada_.2s_ease-out]" />
            <USwitch v-model="ocultarFds" :label="t.timesheet.ocultarFds" size="sm" />
          </div>
          <ul v-if="pontos.length" class="mt-2 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            <li v-for="(p, i) in pontos" :key="p.tipo" class="flex animate-[entrada_.2s_ease-out_both] items-start gap-2" :style="{ animationDelay: `${i * 40}ms` }">
              <UIcon :name="iconeDoPonto[p.tipo]" class="mt-0.5 size-4 shrink-0 text-warning" />
              <span class="text-toned">{{ ts.descreverPonto(p) }}</span>
            </li>
          </ul>
          <p v-else class="mt-1.5 flex items-center gap-1.5 text-sm text-success">
            <UIcon name="i-lucide-circle-check" class="size-4" />{{ t.revisao.semPontos }}
          </p>
        </div>

        <GradeDaSemana
          :key="`r-${chave}-${status}`"
          :quem="quem"
          :inicio="seg"
          :fim="fim"
          :ocultar-fds="ocultarFds"
          :editavel="false"
          :apontavel="status === 'enviada'"
          :apontadas="apontadas"
          expandir-tudo
          @apontar="apontar"
          @desapontar="desapontar"
        />
      </div>

      <!-- Painel Atividade, como no ClickUp: o histórico do envio e os comentários -->
      <aside
        v-if="atividadeAberta"
        class="flex animate-[entrada_.2s_ease-out] flex-col overflow-hidden rounded-lg border border-default xl:sticky xl:top-4 xl:max-h-[calc(100vh-14rem)]"
      >
        <div class="flex items-center gap-2 border-b border-default px-4 py-3">
          <UIcon name="i-lucide-history" class="size-4 text-muted" />
          <span class="text-sm font-semibold text-highlighted">{{ t.revisao.atividade }}</span>
        </div>
        <ol class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-3">
          <li v-if="!historico.length" class="text-sm text-muted">{{ t.revisao.semHistorico }}</li>
          <li v-for="(ev, i) in historico" :key="`${ev.tipo}-${ev.em.getTime()}-${i}`" class="flex animate-[entrada_.2s_ease-out_both] gap-2.5">
            <UAvatar :text="iniciais(ts.pessoaPorId(ev.quem)?.nome ?? '')" size="2xs" class="mt-0.5" />
            <div class="min-w-0 flex-1">
              <p class="flex items-start gap-1.5 text-sm text-toned">
                <UIcon :name="iconeDoEvento[ev.tipo]" class="mt-0.5 size-3.5 shrink-0" :class="corDoEvento[ev.tipo]" />
                <span>{{ t.revisao.evento[ev.tipo](autor(ev.quem)) }}</span>
              </p>
              <p class="text-xs tabular-nums text-muted">{{ formatoQuando.format(ev.em) }}</p>
              <p v-if="ev.texto" class="mt-1.5 whitespace-pre-line rounded-md bg-elevated px-2.5 py-2 text-sm text-default">{{ ev.texto }}</p>
              <ul v-if="ev.apontamentos" class="mt-1.5 flex flex-col gap-1 text-xs">
                <li v-for="a in linhasDoEvento(ev.apontamentos)" :key="a.id" class="flex items-start gap-1.5">
                  <UIcon name="i-lucide-message-square-warning" class="mt-px size-3.5 shrink-0 text-warning" />
                  <span class="text-toned"><span class="font-medium text-highlighted" :class="a.id ? '' : 'italic'">{{ a.nome }}</span>: {{ a.nota }}</span>
                </li>
              </ul>
            </div>
          </li>
        </ol>
        <form class="flex flex-col gap-2 border-t border-default px-4 py-3" @submit.prevent="comentar">
          <UTextarea v-model="comentario" :rows="2" autoresize :placeholder="t.revisao.comentarPlaceholder" class="w-full" @keydown.enter.ctrl="comentar" />
          <div class="flex justify-end">
            <UButton type="submit" :label="t.revisao.comentar" icon="i-lucide-send" size="xs" :disabled="!comentario.trim()" />
          </div>
        </form>
      </aside>
    </div>

    <PedirAlteracoes v-model:open="pedindo" :nome="nome" :apontadas="rascunho" @remover="desapontar" @confirmar="pedirAlteracoes" />

    <UModal v-model:open="modalApontar" :title="t.revisao.apontarTitulo" :description="apontando !== null ? t.revisao.apontarDescricao(ts.nomeDaTarefa(apontando || null)) : ''" :ui="{ content: 'sm:max-w-md' }">
      <template #body>
        <UTextarea v-model="textoDoApontamento" :placeholder="t.revisao.apontarPlaceholder" :rows="3" autoresize class="w-full" autofocus @keydown.enter.ctrl="salvarApontamento" />
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.geral.cancelar" color="neutral" variant="outline" @click="apontando = null" />
          <UButton :label="t.revisao.salvarApontamento" icon="i-lucide-message-square-warning" color="warning" :disabled="!textoDoApontamento.trim()" @click="salvarApontamento" />
        </div>
      </template>
    </UModal>
  </div>
</template>
