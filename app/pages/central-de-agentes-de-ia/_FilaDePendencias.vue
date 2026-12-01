<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): a fila de pendências da Central, entre os números e a
 * lista. Só o que precisa de alguém agora: a ação parada à espera de
 * confirmação, a execução que falhou nos últimos 7 dias e o agente cujo dono
 * saiu do workspace. Cada linha leva à ação que resolve; Dispensar tira a
 * linha da fila (volta no reload).
 *
 * No MVP, só "Sem dono": confirmação e execuções ficam fora do recorte.
 */
import type { Textos } from './textos'
import { pessoaPorId, type Agente } from './mocks'
import { confirmacoesPendentes, errosRecentes, useAgentes, useDispensadas, useEscopo, useTela } from './estado'

const props = defineProps<{ t: Textos }>()
const emit = defineEmits<{ definirDono: [a: Agente] }>()
const agentes = useAgentes()
const tela = useTela()
const mostra = useEscopo()
const dispensadas = useDispensadas()
const toast = useToast()
const idioma = useIdioma()
const f = computed(() => props.t.central.fila)

type Tipo = 'aguarda' | 'erro' | 'semDono'
interface Pendencia { id: string, tipo: Tipo, texto: string, quando?: string, rotulo: string, icone: string, agir: () => void }

const ICONE: Record<Tipo, { icone: string, cor: string }> = {
  aguarda: { icone: 'i-lucide-shield-check', cor: 'text-warning' },
  erro: { icone: 'i-lucide-circle-x', cor: 'text-error' },
  semDono: { icone: 'i-lucide-user-x', cor: 'text-warning' },
}

const nome = (slug: string) => agentes.value.find(a => a.slug === slug)?.name
const quando = (iso: string) => new Date(iso.replace(' ', 'T')).toLocaleString(idioma.value, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })

function abrirExecucao(id: number) {
  tela.value.aba = 'execucoes'
  tela.value.execucaoAberta = id
}

const todas = computed<Pendencia[]>(() => {
  if (tela.value.dados === 'vazio') return []
  const lista: Pendencia[] = []
  if (mostra('confirmacao')) {
    confirmacoesPendentes().filter(e => nome(e.agente)).forEach((e) => {
      const acao = e.acoes.find(a => a.resultado === 'pendente')!
      lista.push({ id: `aguarda-${e.id}`, tipo: 'aguarda', texto: f.value.aguarda(nome(e.agente)!, pessoaPorId(acao.quem ?? e.pessoa ?? 1).nome, acao.resumo), quando: quando(e.inicio), rotulo: f.value.abrirExecucao, icone: 'i-lucide-arrow-up-right', agir: () => abrirExecucao(e.id) })
    })
  }
  if (mostra('execucoes')) {
    errosRecentes().filter(e => nome(e.agente)).forEach((e) => {
      const erro = e.acoes.find(a => a.erro)?.erro
      lista.push({ id: `erro-${e.id}`, tipo: 'erro', texto: erro ? f.value.falhou(nome(e.agente)!, erro) : f.value.falhouSemMotivo(nome(e.agente)!), quando: quando(e.inicio), rotulo: f.value.verExecucao, icone: 'i-lucide-arrow-up-right', agir: () => abrirExecucao(e.id) })
    })
  }
  agentes.value.filter(a => pessoaPorId(a.dono)?.saiu).forEach((a) => {
    lista.push({ id: `dono-${a.slug}`, tipo: 'semDono', texto: f.value.semDono(a.name, pessoaPorId(a.dono).nome), rotulo: f.value.definirDono, icone: 'i-lucide-user-check', agir: () => emit('definirDono', a) })
  })
  return lista.filter(p => !dispensadas.value.includes(p.id))
})

const LIMITE = 3
const expandida = ref(false)
const visiveis = computed(() => expandida.value ? todas.value : todas.value.slice(0, LIMITE))

function dispensar(p: Pendencia) {
  dispensadas.value.push(p.id)
  toast.add({ title: f.value.dispensado, icon: 'i-lucide-check', color: 'neutral' })
}
</script>

<template>
  <section v-if="todas.length" class="mb-6 rounded-lg border border-default bg-default" :aria-label="f.titulo">
    <header class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-b border-default px-4 py-2.5">
      <h2 class="text-sm font-semibold text-highlighted">{{ f.titulo }} <span class="font-normal text-muted">({{ todas.length }})</span></h2>
      <p class="text-xs text-muted">{{ f.ajuda }}</p>
    </header>
    <TransitionGroup
      tag="ul"
      class="divide-y divide-default"
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <li v-for="p in visiveis" :key="p.id" class="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-2.5">
        <UIcon :name="ICONE[p.tipo].icone" class="size-4 shrink-0" :class="ICONE[p.tipo].cor" />
        <UBadge :label="f.tipos[p.tipo]" :color="p.tipo === 'erro' ? 'error' : 'warning'" variant="subtle" size="sm" class="shrink-0" />
        <p class="min-w-0 flex-1 text-sm text-default">{{ p.texto }}</p>
        <span v-if="p.quando" class="shrink-0 text-xs tabular-nums text-muted">{{ p.quando }}</span>
        <div class="flex shrink-0 items-center gap-1">
          <UButton :label="p.rotulo" :icon="p.icone" color="neutral" variant="outline" size="xs" @click="p.agir()" />
          <UTooltip :text="f.dispensar">
            <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="f.dispensar" @click="dispensar(p)" />
          </UTooltip>
        </div>
      </li>
    </TransitionGroup>
    <div v-if="todas.length > LIMITE" class="border-t border-default px-2 py-1">
      <UButton
        :label="expandida ? f.verMenos : f.verTodas(todas.length)"
        :trailing-icon="expandida ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
        color="neutral"
        variant="ghost"
        size="xs"
        @click="expandida = !expandida"
      />
    </div>
  </section>
</template>
