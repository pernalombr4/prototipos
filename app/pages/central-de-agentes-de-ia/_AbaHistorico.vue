<script setup lang="ts">
/**
 * PROPOSTA (rodada 6): a aba Histórico do cadastro do agente.
 *
 * Sem rascunho e sem publicar (decisão da rodada 2, mantida em 2026-12-01):
 * cada Salvar vira uma versão. A lista mostra a mais nova em cima, com quem
 * salvou, quando e os campos que mudaram; "Ver alterações" abre o antes e o
 * depois de cada campo, e "Restaurar esta versão" grava a configuração antiga
 * como versão nova. Linha do tempo no UTimeline do Nuxt UI.
 */
import type { Textos } from './textos'
import { pessoaPorId, type Agente } from './mocks'
import { modeloPorId } from './catalogo'
import { useArquivos, useTela, useTodasAsSkills } from './estado'
import { useHistorico, type Campo, type Mudanca, type Versao } from './historico'

const props = defineProps<{ t: Textos, a: Agente, alterado: boolean }>()
const emit = defineEmits<{ restaurar: [numero: number] }>()
const tela = useTela()
const historico = useHistorico()
const arquivos = useArquivos()
const todasAsSkills = useTodasAsSkills()
const idioma = useIdioma()
const h = computed(() => props.t.historico)

const versoes = computed(() => [...(historico.value[props.a.slug] ?? [])].sort((x, y) => y.numero - x.numero))
const atual = computed(() => versoes.value[0]?.numero ?? 1)

/* Abertas: a que veio das Execuções, ou a mais nova. */
const abertas = ref(new Set<number>())
watch(() => [tela.value.versaoEmFoco, props.a.slug], () => {
  abertas.value = new Set([tela.value.versaoEmFoco ?? atual.value])
  if (tela.value.versaoEmFoco) nextTick(() => document.getElementById(`versao-${tela.value.versaoEmFoco}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }))
}, { immediate: true })
onBeforeUnmount(() => { tela.value.versaoEmFoco = null })
/* Salvou ou restaurou: a versão nova abre já expandida. */
watch(atual, (n, antes) => { if (antes && n > antes) abertas.value = new Set([n]) })
function alternar(n: number) {
  const s = new Set(abertas.value)
  if (s.has(n)) s.delete(n)
  else s.add(n)
  abertas.value = s
}

const quando = (iso: string) => new Date(iso.replace(' ', 'T')).toLocaleString(idioma.value, { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

const itens = computed(() => versoes.value.map(v => ({
  value: v.numero,
  versao: v,
  icon: v.criacao ? 'i-lucide-sparkles' : v.restaurouDe ? 'i-lucide-history' : 'i-lucide-pencil',
  ui: { indicator: v.numero === atual.value ? 'bg-primary text-inverted' : 'bg-elevated text-muted ring ring-default' },
})))

/* ───────────── O que mudou, campo a campo ───────────── */

const nomeDoModelo = (id: string) => modeloPorId(id)?.name ?? id
const nomeDoArquivo = (id: string) => arquivos.value.find((d: { id: string }) => d.id === id)?.nome ?? id
const nomeDaFerramenta = (s: string) => props.t.ferramentas.nomes[s] ?? s

type Linha = { tipo: 'texto', antes: string, depois: string }
  | { tipo: 'lista', entrou: string[], saiu: string[], mudou: string[] }
  | { tipo: 'cor', antes: string, depois: string }

function valorSimples(campo: Campo, v: unknown): string {
  if (v === null || v === undefined || v === '') return h.value.vazio
  if (campo === 'status') return props.t.central.status[v as 'active' | 'inactive']
  if (campo === 'writing_style') return props.t.personalizacao.estilos[v as string] ?? String(v)
  if (campo === 'model') return nomeDoModelo(v as string)
  if (campo === 'usarDoWorkspace') return v ? h.value.usa : h.value.naoUsa
  if (campo === 'acesso') return props.t.acesso.opcoes[v as keyof Textos['acesso']['opcoes']] ?? String(v)
  return String(v)
}

function linha(m: Mudanca): Linha {
  const nomes: Partial<Record<Campo, (x: string) => string>> = {
    modelosPermitidos: nomeDoModelo, arquivos: nomeDoArquivo, skills: x => todasAsSkills.value.find(k => k.id === x)?.nome ?? x, editores: x => pessoaPorId(Number(x)).nome,
  }
  if (m.campo === 'cor') return { tipo: 'cor', antes: String(m.antes), depois: String(m.depois) }
  if (m.campo === 'ferramentas') {
    const a = (m.antes ?? {}) as Record<string, 'confirmar' | 'executar'>
    const d = (m.depois ?? {}) as Record<string, 'confirmar' | 'executar'>
    const modo = props.t.ferramentas.modo
    return {
      tipo: 'lista',
      entrou: Object.keys(d).filter(k => !(k in a)).map(k => `${nomeDaFerramenta(k)} (${modo[d[k]!]})`),
      saiu: Object.keys(a).filter(k => !(k in d)).map(nomeDaFerramenta),
      mudou: Object.keys(d).filter(k => k in a && a[k] !== d[k]).map(k => h.value.modoMudou(nomeDaFerramenta(k), modo[a[k]!], modo[d[k]!])),
    }
  }
  if (Array.isArray(m.antes) || Array.isArray(m.depois)) {
    const a = ((m.antes ?? []) as unknown[]).map(String)
    const d = ((m.depois ?? []) as unknown[]).map(String)
    const f = nomes[m.campo] ?? ((x: string) => x)
    return { tipo: 'lista', entrou: d.filter(x => !a.includes(x)).map(f), saiu: a.filter(x => !d.includes(x)).map(f), mudou: [] }
  }
  return { tipo: 'texto', antes: valorSimples(m.campo, m.antes), depois: valorSimples(m.campo, m.depois) }
}

const camposDe = (v: Versao) => [...new Set(v.mudancas.map(m => h.value.campos[m.campo]))]
const titulo = (v: Versao) => v.criacao ? h.value.criacao : v.restaurouDe ? h.value.restaurou(v.restaurouDe) : h.value.mudou(v.mudancas.length)

/* ───────────── Restaurar ───────────── */

const restaurando = ref<number | null>(null)
function confirmarRestaurar() {
  if (restaurando.value) emit('restaurar', restaurando.value)
  restaurando.value = null
}
</script>

<template>
  <div class="space-y-5">
    <p class="text-sm text-muted">{{ h.texto }}</p>

    <UTimeline :items="itens" size="sm" :ui="{ wrapper: 'min-w-0 flex-1 pb-6', description: 'mt-1' }">
      <template #date="{ item }">
        <span class="flex flex-wrap items-center gap-1.5 text-xs text-muted">
          <UAvatar :text="pessoaPorId(item.versao.autor).iniciais" size="3xs" />
          <span>{{ pessoaPorId(item.versao.autor).nome }}</span>
          <span class="text-dimmed">·</span>
          <span class="tabular-nums">{{ quando(item.versao.quando) }}</span>
        </span>
      </template>

      <template #title="{ item }">
        <span :id="`versao-${item.value}`" class="flex flex-wrap items-center gap-2 scroll-mt-24">
          <span class="font-semibold text-highlighted">{{ h.versao(item.value) }}</span>
          <UBadge v-if="item.value === atual" :label="h.atual" color="primary" variant="soft" size="sm" />
          <span class="text-sm font-normal text-muted">{{ titulo(item.versao) }}</span>
        </span>
      </template>

      <template #description="{ item }">
        <div class="space-y-3">
          <div v-if="item.versao.mudancas.length" class="flex flex-wrap gap-1">
            <UBadge v-for="c in camposDe(item.versao)" :key="c" :label="c" color="neutral" variant="subtle" size="sm" />
          </div>

          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
            leave-active-class="transition duration-100 ease-in"
            leave-to-class="opacity-0"
          >
            <div v-if="abertas.has(item.value) && item.versao.mudancas.length" class="divide-y divide-default overflow-hidden rounded-lg border border-default">
              <div v-for="m in item.versao.mudancas" :key="m.campo" class="grid gap-2 px-3 py-3 sm:grid-cols-[10rem_minmax(0,1fr)]">
                <span class="text-xs font-medium text-toned">{{ h.campos[m.campo] }}</span>
                <template v-for="l in [linha(m)]" :key="m.campo">
                  <div v-if="l.tipo === 'texto'" class="grid min-w-0 gap-1.5 text-sm">
                    <p class="rounded-md bg-error/5 px-2.5 py-1.5 text-muted"><span class="mr-1.5 text-xs font-medium text-error">{{ h.antes }}</span><span class="whitespace-pre-line line-through decoration-error/40">{{ l.antes }}</span></p>
                    <p class="rounded-md bg-success/5 px-2.5 py-1.5 text-default"><span class="mr-1.5 text-xs font-medium text-success">{{ h.depois }}</span><span class="whitespace-pre-line">{{ l.depois }}</span></p>
                  </div>
                  <div v-else-if="l.tipo === 'cor'" class="flex items-center gap-2 text-sm text-muted">
                    <span class="size-4 rounded-full ring ring-default" :style="{ background: l.antes }" />
                    <UIcon name="i-lucide-arrow-right" class="size-3.5" />
                    <span class="size-4 rounded-full ring ring-default" :style="{ background: l.depois }" />
                  </div>
                  <ul v-else class="min-w-0 space-y-1 text-sm">
                    <li v-for="x in l.entrou" :key="`e-${x}`" class="flex items-start gap-1.5"><UIcon name="i-lucide-plus" class="mt-0.5 size-4 shrink-0 text-success" /><span><span class="sr-only">{{ h.entrou }}: </span>{{ x }}</span></li>
                    <li v-for="x in l.saiu" :key="`s-${x}`" class="flex items-start gap-1.5 text-muted"><UIcon name="i-lucide-minus" class="mt-0.5 size-4 shrink-0 text-error" /><span class="line-through decoration-error/40"><span class="sr-only">{{ h.saiu }}: </span>{{ x }}</span></li>
                    <li v-for="x in l.mudou" :key="`m-${x}`" class="flex items-start gap-1.5"><UIcon name="i-lucide-repeat" class="mt-0.5 size-4 shrink-0 text-info" /><span>{{ x }}</span></li>
                  </ul>
                </template>
              </div>
            </div>
          </Transition>

          <div v-if="item.versao.mudancas.length || item.value !== atual" class="flex flex-wrap gap-2">
            <UButton
              v-if="item.versao.mudancas.length"
              :label="abertas.has(item.value) ? h.ocultarAlteracoes : h.verAlteracoes"
              :trailing-icon="abertas.has(item.value) ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
              color="neutral"
              variant="outline"
              size="xs"
              @click="alternar(item.value)"
            />
            <UButton
              v-if="item.value !== atual"
              :label="h.restaurar"
              icon="i-lucide-history"
              color="neutral"
              variant="outline"
              size="xs"
              @click="restaurando = item.value"
            />
          </div>
        </div>
      </template>
    </UTimeline>

    <UModal
      :open="restaurando !== null"
      :title="restaurando ? h.restaurarTitulo(restaurando) : ''"
      @update:open="v => { if (!v) restaurando = null }"
    >
      <template #body>
        <div class="space-y-3 text-sm text-toned">
          <p>{{ restaurando ? h.restaurarTexto(restaurando, atual + 1) : '' }}</p>
          <UAlert v-if="alterado" color="warning" variant="subtle" icon="i-lucide-triangle-alert" :title="h.restaurarPendente" />
        </div>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="h.cancelar" color="neutral" variant="subtle" @click="restaurando = null" />
          <UButton :label="h.confirmarRestaurar" icon="i-lucide-history" @click="confirmarRestaurar" />
        </div>
      </template>
    </UModal>
  </div>
</template>
