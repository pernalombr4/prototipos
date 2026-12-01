<script setup lang="ts">
/**
 * PROPOSTA (demanda 4): a aba Testar igual ao chat.
 *
 * - várias mensagens, anexo, os modelos permitidos e as ferramentas ligadas
 *   (respeita o filtro, ao contrário de hoje);
 * - cada ferramenta aparece na conversa como no chat;
 * - "Pedir confirmação de toda ação que grava" (ligado por padrão): o que
 *   grava, envia ou cobra para no cartão, mesmo o que no chat executa direto.
 *   Confirmada, a ação acontece de verdade;
 * - "Comparar modelos": a mesma mensagem em 2 modelos, lado a lado, com tempo
 *   e créditos, e "Usar como padrão";
 * - a conversa de teste fica só na tela: não é salva e some ao sair da aba.
 *
 * Correção da redatora em 2026-12-01: saíram os casos de teste salvos e o
 * "Rodar todos" ("casos de teste nao devem poder usar conversas salvas. é só
 * na hora o teste, bem local mesmo. cuidado com promessas muito audaciosas"),
 * saiu a simulação que não grava (promessa de back-end grande demais) e a
 * comparação vai a 2 modelos, não 3.
 *
 * MAQUETE: as respostas são fixas e os números de tempo e crédito, inventados.
 */
import type { Textos } from './textos'
import type { Agente } from './mocks'
import Conversa from './_Conversa.vue'
import SeletorDeModelo from './_SeletorDeModelo.vue'
import { modeloPorId, ferramentaPorSlug } from './catalogo'
import { idDaMensagem, respostaDeExemplo, roteiroDeConfirmacao, roteiroDeMinuta, type Mensagem } from './conversa'
import { conhecimentoDoAgente, espera, fixadosCabemNo, useArquivos, useEscopo } from './estado'

const props = defineProps<{ t: Textos, a: Agente }>()
const comparando = defineModel<boolean>('comparando', { default: false })
const arquivos = useArquivos()
const toast = useToast()
const tt = computed(() => props.t.testar)

const confirmarTudo = ref(true)
const texto = ref('')
const pensando = ref(false)
const modelo = ref<string | null>(null)

interface Coluna { id: number, modelo: string, mensagens: Mensagem[], seg: string, cred: number }
let seq = 0
const colunas = ref<Coluna[]>([])
const unica = ref<Mensagem[]>([])

const metricas = (id: string) => {
  const m = modeloPorId(id)!
  return { seg: (2.1 + m.custo * 1.3).toFixed(1).replace('.', ','), cred: 4 + m.custo * 9 }
}

const mostra = useEscopo()
/* No MVP não há confirmação antes de gravar: o teste mostra a minuta montada com o conhecimento. */
function montarUnica() {
  const m = modelo.value ?? props.a.model
  unica.value = mostra('confirmacao') ? roteiroDeConfirmacao('pendente', m) : roteiroDeMinuta(m)
}
watch(() => mostra('confirmacao'), montarUnica)
function montarColunas() {
  const outros = props.a.modelosPermitidos.filter(x => x !== props.a.model)
  const ids = [props.a.model, ...outros].slice(0, 2)
  if (ids.length < 2) ids.push(props.a.modelosPermitidos[0] ?? props.a.model)
  colunas.value = ids.map(id => ({ id: ++seq, modelo: id, mensagens: roteiroDeMinuta(id), ...metricas(id) }))
}

montarUnica()
watch(comparando, (v) => { if (v && !colunas.value.length) montarColunas() }, { immediate: true })

function limpar() {
  unica.value = []
  colunas.value.forEach((c) => { c.mensagens = [] })
}

function trocarModelo(c: Coluna, id: string | null) {
  if (!id) return
  c.modelo = id
  Object.assign(c, metricas(id))
  c.mensagens.forEach((m) => { if (m.papel === 'assistant') m.modelo = id })
}
function usarComoPadrao(id: string) {
  props.a.model = id
  if (!props.a.modelosPermitidos.includes(id)) props.a.modelosPermitidos.push(id)
  toast.add({ title: tt.value.virouPadrao(modeloPorId(id)!.name), icon: 'i-lucide-star', color: 'success' })
}

async function enviar() {
  const msg = texto.value.trim()
  if (!msg) return
  texto.value = ''
  const usuario = (): Mensagem => ({ id: idDaMensagem(), papel: 'user', partes: [{ tipo: 'texto', texto: msg }] })
  pensando.value = true
  if (comparando.value) colunas.value.forEach(c => c.mensagens.push(usuario()))
  else unica.value.push(usuario())
  await espera(1100)
  pensando.value = false
  if (comparando.value) colunas.value.forEach(c => c.mensagens.push(respostaDeExemplo(msg, c.modelo, false)))
  else unica.value.push(respostaDeExemplo(msg, modelo.value ?? props.a.model, false))
}

const saber = computed(() => conhecimentoDoAgente(props.a, arquivos.value))
const refs = computed(() => saber.value.todos)
/* Modelo que não comporta os documentos fixados. */
const naoCabe = computed(() => props.a.modelosPermitidos.filter(id => !fixadosCabemNo(modeloPorId(id)?.contexto ?? 0, saber.value.fixados)))
const ferramentasLigadas = computed(() => Object.keys(props.a.ferramentas).length)
const gravam = computed(() => Object.keys(props.a.ferramentas).filter(s => ferramentaPorSlug(s).efeito !== 'le').length)
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 class="text-base font-semibold text-highlighted">{{ tt.titulo }}</h3>
        <p class="mt-0.5 max-w-2xl text-sm text-muted">{{ tt.texto }}</p>
        <p class="mt-1 flex flex-wrap gap-x-3 text-xs text-dimmed">
          <span>{{ t.essencial.ferramentasResumo(ferramentasLigadas, Object.values(a.ferramentas).filter(x => x === 'confirmar').length) }}</span>
          <span v-if="refs.length">{{ t.chat.referencia(refs.length) }}</span>
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <UButton :label="tt.limpar" icon="i-lucide-square-pen" color="neutral" variant="ghost" size="sm" @click="limpar" />
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-lg bg-elevated/50 px-4 py-3">
      <USwitch v-if="mostra('confirmacao')" v-model="confirmarTudo" :label="tt.confirmarTudo" :description="gravam ? tt.confirmarTudoAjuda : undefined" />
      <USwitch v-model="comparando" :label="tt.comparar" :description="tt.compararAjuda" :disabled="a.modelosPermitidos.length < 2" />
    </div>

    <!-- Uma conversa -->
    <div v-if="!comparando" class="flex h-[32rem] flex-col overflow-hidden rounded-lg ring ring-default">
      <div class="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <Conversa :t="t" :mensagens="unica" :cor="a.cor" :pensando="pensando" />
        <p v-if="!unica.length && !pensando" class="py-16 text-center text-sm text-muted">{{ t.chat.boasVindas }}</p>
      </div>
    </div>

    <!-- Comparar modelos -->
    <div v-else class="grid grid-cols-2 gap-3">
      <TransitionGroup enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 translate-x-2" leave-active-class="transition duration-150" leave-to-class="opacity-0">
        <div v-for="c in colunas" :key="c.id" class="flex h-[34rem] min-w-0 flex-col overflow-hidden rounded-lg ring ring-default">
          <header class="flex items-center gap-1 border-b border-default px-2 py-1.5">
            <SeletorDeModelo :model-value="c.modelo" :t="t" :permitidos="a.modelosPermitidos" :padrao="a.model" :nao-cabe="naoCabe" sem-padrao size="sm" class="min-w-0 flex-1" @update:model-value="trocarModelo(c, $event)" />
            <UBadge v-if="c.modelo === a.model" :label="t.seletorDeModelo.padraoCurto" icon="i-lucide-star" color="primary" variant="soft" size="sm" />
          </header>
          <div class="min-h-0 flex-1 overflow-y-auto px-3 py-3">
            <Conversa :t="t" :mensagens="c.mensagens" :cor="a.cor" :pensando="pensando" compact />
          </div>
          <footer class="flex flex-wrap items-center gap-2 border-t border-default px-2 py-1.5">
            <span class="text-xs tabular-nums text-muted">{{ tt.metricas(c.seg, c.cred) }}</span>
            <UButton v-if="c.modelo !== a.model" :label="tt.usarComoPadrao" icon="i-lucide-star" color="neutral" variant="outline" size="xs" class="ml-auto" @click="usarComoPadrao(c.modelo)" />
          </footer>
        </div>
      </TransitionGroup>
    </div>

    <!-- A entrada, como no chat -->
    <UChatPrompt v-model="texto" :placeholder="tt.placeholder" variant="subtle" :rows="1" autoresize :maxrows="6" @submit="enviar">
      <template #footer>
        <div class="flex min-w-0 flex-1 items-center gap-1">
          <UTooltip :text="t.chat.anexar"><UButton icon="i-lucide-paperclip" color="neutral" variant="ghost" size="xs" :aria-label="t.chat.anexar" /></UTooltip>
          <SeletorDeModelo v-if="!comparando" v-model="modelo" :t="t" :permitidos="a.modelosPermitidos" :padrao="a.model" :nao-cabe="naoCabe" />
          <span v-else class="text-xs text-muted">{{ tt.compararAjuda }}</span>
        </div>
        <UChatPromptSubmit :status="pensando ? 'submitted' : 'ready'" size="xs" :aria-label="t.chat.enviar" />
      </template>
    </UChatPrompt>
  </div>
</template>
