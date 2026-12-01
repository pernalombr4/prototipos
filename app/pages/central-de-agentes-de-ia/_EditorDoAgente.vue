<script setup lang="ts">
/**
 * O cadastro do agente. Continua na gaveta da direita, com as abas Essencial,
 * Personalização e Testar no lugar de hoje; as abas novas entram entre elas e
 * depois de Testar (regra 20: o que existia continua onde estava).
 *
 * Salvar grava direto, como hoje: sem rascunho e sem publicar (pedido da
 * redatora na rodada 2). Desde a rodada 6, cada salvamento vira uma versão no
 * Histórico, com autor, data e o que mudou. O agente em edição é uma cópia;
 * nada muda na lista até salvar.
 */
import type { Textos } from './textos'
import AvatarDoAgente from './_AvatarDoAgente.vue'
import AbaEssencial from './_AbaEssencial.vue'
import AbaPersonalizacao from './_AbaPersonalizacao.vue'
import AbaFerramentas from './_AbaFerramentas.vue'
import AbaConhecimento from './_AbaConhecimento.vue'
import AbaSkills from './_AbaSkills.vue'
import AbaAcesso from './_AbaAcesso.vue'
import AbaTestar from './_AbaTestar.vue'
import AbaDesempenho from './_AbaDesempenho.vue'
import AbaHistorico from './_AbaHistorico.vue'
import { EU, pessoaPorId, type Agente } from './mocks'
import { agenteVazio, espera, formatarData, useAgentes, useEscopo, usePoliticas, useTela, type AbaDoEditor } from './estado'
import { configuracaoNaVersao, diferencas, useHistorico, versaoAtual } from './historico'

const props = defineProps<{ t: Textos }>()
const tela = useTela()
const agentes = useAgentes()
const toast = useToast()
const historico = useHistorico()
const politicas = usePoliticas()
const idioma = useIdioma()

const rascunho = ref<Agente>(agenteVazio(EU, politicas.value))
const novo = ref(true)
const publicando = ref(false)
const comparando = ref(false)

/* Abre: copia o agente para o rascunho local. */
watch(() => [tela.value.editorAberto, tela.value.editando], ([aberto]) => {
  if (!aberto) return
  const a = agentes.value.find(x => x.slug === tela.value.editando)
  novo.value = !a
  rascunho.value = JSON.parse(JSON.stringify(a ?? agenteVazio(EU, politicas.value)))
}, { immediate: true })

const aberto = computed({
  get: () => tela.value.editorAberto,
  set: (v) => { tela.value.editorAberto = v },
})

const aba = computed({
  get: () => tela.value.abaDoEditor,
  set: (v: AbaDoEditor) => { tela.value.abaDoEditor = v },
})

/* O que falta para publicar, por aba. */
const faltando = computed(() => {
  const r = rascunho.value
  const e = props.t.essencial
  const p = props.t.personalizacao
  const essencial = [!r.name.trim() && e.nome, !r.description.trim() && e.descricao, !r.instructions?.trim() && e.instrucoes].filter(Boolean) as string[]
  const personalizacao = [!r.role.trim() && p.papel, !r.approach.trim() && p.abordagem, r.rules.some(x => x.length > 255) && p.regras].filter(Boolean) as string[]
  return { essencial, personalizacao }
})
const podePublicar = computed(() => !faltando.value.essencial.length && !faltando.value.personalizacao.length)
const tentouPublicar = ref(false)

const ordem: AbaDoEditor[] = ['essencial', 'personalizacao', 'ferramentas', 'conhecimento', 'skills', 'acesso', 'testar', 'desempenho', 'historico']
/* No MVP (andaime), Acesso, Desempenho e Histórico saem: pedem back-end novo. */
const mostra = useEscopo()
const abaNoEscopo = (k: AbaDoEditor) => !['acesso', 'desempenho', 'historico'].includes(k) || mostra(k as 'acesso' | 'desempenho' | 'historico')
watch(() => tela.value.escopo, () => { if (!abaNoEscopo(aba.value)) aba.value = 'essencial' })
const itens = computed(() => ordem
  .filter(k => abaNoEscopo(k))
  .filter(k => !novo.value || !['desempenho', 'historico'].includes(k))
  .map(k => ({
    value: k,
    label: props.t.editor.abas[k],
    icon: tentouPublicar.value && (faltando.value as Record<string, string[]>)[k]?.length ? 'i-lucide-circle-alert' : undefined,
    ui: tentouPublicar.value && (faltando.value as Record<string, string[]>)[k]?.length ? { leadingIcon: 'text-error' } : undefined,
  })))

/* ───────────── Histórico ───────────── */

const salvoNaLista = computed(() => agentes.value.find(x => x.slug === tela.value.editando) ?? null)
const versoes = computed(() => historico.value[rascunho.value.slug] ?? [])
const atual = computed(() => versaoAtual(versoes.value))
/** O cadastro tem alteração que ainda não foi salva? */
const alterado = computed(() => !!salvoNaLista.value && diferencas(salvoNaLista.value, rascunho.value).length > 0)
const agora = () => '2026-11-16 15:20'

/** Grava na lista e, se algo mudou, abre a versão nova. Devolve o número dela (0 = nada mudou). */
function gravarNaLista(restaurouDe?: number): number {
  const r = rascunho.value
  const antes = salvoNaLista.value
  const mudancas = antes ? diferencas(antes, r) : []
  if (antes && !mudancas.length) return 0
  r.atualizadoEm = '2026-11-16'
  if (!r.slug) r.slug = (r.name || 'agente').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  const i = agentes.value.findIndex(x => x.slug === tela.value.editando)
  const copia = JSON.parse(JSON.stringify(r))
  if (i >= 0) agentes.value[i] = copia
  else agentes.value.unshift(copia)
  const lista = historico.value[r.slug] ?? []
  const numero = (versaoAtual(lista)?.numero ?? 0) + 1
  historico.value[r.slug] = [...lista, { numero, quando: agora(), autor: EU, mudancas, criacao: !antes || undefined, restaurouDe }]
  tela.value.editando = r.slug
  novo.value = false
  return numero
}

/** Restaurar grava a configuração da versão antiga como versão nova. */
function restaurar(n: number) {
  const base = salvoNaLista.value
  if (!base) return
  const alvo = configuracaoNaVersao(base, versoes.value, n)
  if (!diferencas(base, alvo).length) {
    toast.add({ title: props.t.historico.jaIgual(n), icon: 'i-lucide-info' })
    return
  }
  rascunho.value = JSON.parse(JSON.stringify(alvo))
  const nova = gravarNaLista(n)
  toast.add({ title: props.t.historico.restaurado(n, nova), icon: 'i-lucide-history', color: 'success' })
}

/** Confere os obrigatórios; com falta, leva à aba que falta. */
function conferir() {
  tentouPublicar.value = true
  if (podePublicar.value) return true
  aba.value = faltando.value.essencial.length ? 'essencial' : 'personalizacao'
  return false
}

/* Salvar grava direto, como hoje: sem rascunho e sem versão. O chat usa o que foi salvo. */
async function salvar() {
  if (!conferir()) return
  const eraNovo = novo.value
  publicando.value = true
  await espera(700)
  const numero = gravarNaLista()
  publicando.value = false
  if (!numero) toast.add({ title: props.t.editor.semMudancas, icon: 'i-lucide-info' })
  else toast.add({ title: eraNovo ? props.t.editor.criado : props.t.editor.salvoVersao(numero), icon: eraNovo ? 'i-lucide-check' : 'i-lucide-save', color: 'success' })
}

/* Trocar de aba volta ao topo. */
watch(aba, () => { document.querySelector('[role=dialog] [data-slot=body]')?.scrollTo({ top: 0 }) })

const sistema = computed(() => rascunho.value.source === 'system')
/*
 * Largura pela aba (correção da redatora em 2026-12-01: "ta sobrando espaço
 * demais aqui nessa sidebar"): as abas de formulário, em 1 coluna, usam a
 * gaveta estreita; as de tabela e gráfico, a larga; comparar modelos, a maior.
 */
const largura = computed(() => {
  if (aba.value === 'testar' && comparando.value) return 'max-w-7xl'
  return ['essencial', 'personalizacao', 'skills', 'acesso'].includes(aba.value) ? 'max-w-3xl' : 'max-w-5xl'
})
</script>

<template>
  <USlideover
    v-model:open="aberto"
    side="right"
    :ui="{ content: [largura, 'w-[95vw] transition-[max-width] duration-300'].join(' '), body: 'p-0 sm:p-0' }"
  >
    <template #header>
      <div class="flex min-w-0 flex-1 items-center gap-3">
        <AvatarDoAgente :cor="rascunho.cor" :tema="rascunho.beni" tamanho="lg" :estado="publicando ? 'working' : 'idle'" />
        <div class="min-w-0 flex-1">
          <h2 class="truncate text-lg font-semibold text-highlighted">{{ novo ? t.editor.novo : (rascunho.name || t.editor.novo) }}</h2>
          <div class="mt-0.5 flex flex-wrap items-center gap-1.5">
            <UBadge v-if="!novo" :label="t.central.status[rascunho.status]" :color="rascunho.status === 'active' ? 'success' : 'neutral'" variant="soft" size="sm" />
            <span v-if="!novo && atual" class="text-xs text-muted">{{ t.historico.cabecalho(atual.numero, pessoaPorId(atual.autor).nome, formatarData(atual.quando.slice(0, 10), idioma)) }}</span>
          </div>
        </div>
        <UButton icon="i-lucide-x" color="neutral" variant="ghost" :aria-label="t.editor.cancelar" @click="aberto = false" />
      </div>
    </template>

    <template #body>
      <div class="sticky top-0 z-10 border-b border-default bg-default/95 px-4 backdrop-blur sm:px-6">
        <UTabs v-model="aba" :items="itens" variant="link" :content="false" size="sm" :ui="{ trigger: 'shrink-0' }" class="overflow-x-auto [scrollbar-width:none]" />
      </div>

      <div class="px-4 py-5 sm:px-6">
        <UAlert
          v-if="tentouPublicar && !podePublicar"
          color="error"
          variant="subtle"
          icon="i-lucide-circle-alert"
          :title="t.editor.obrigatorios"
          :description="[...faltando.essencial, ...faltando.personalizacao].join(', ')"
          class="mb-5"
        />
        <Transition
          mode="out-in"
          enter-active-class="transition duration-150 ease-out"
          enter-from-class="opacity-0 translate-y-1"
          leave-active-class="transition duration-100 ease-in"
          leave-to-class="opacity-0"
        >
          <AbaEssencial v-if="aba === 'essencial'" :t="t" :a="rascunho" :erro="tentouPublicar" @ir="aba = $event" />
          <AbaPersonalizacao v-else-if="aba === 'personalizacao'" :t="t" :a="rascunho" :erro="tentouPublicar" />
          <AbaFerramentas v-else-if="aba === 'ferramentas'" :t="t" :a="rascunho" />
          <AbaConhecimento v-else-if="aba === 'conhecimento'" :t="t" :a="rascunho" />
          <AbaSkills v-else-if="aba === 'skills'" :t="t" :a="rascunho" />
          <AbaAcesso v-else-if="aba === 'acesso'" :t="t" :a="rascunho" />
          <AbaTestar v-else-if="aba === 'testar'" v-model:comparando="comparando" :t="t" :a="rascunho" />
          <AbaDesempenho v-else-if="aba === 'desempenho'" :t="t" :a="rascunho" />
          <AbaHistorico v-else :t="t" :a="rascunho" :alterado="alterado" @restaurar="restaurar" />
        </Transition>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full flex-wrap items-center justify-end gap-2">
        <p v-if="sistema" class="mr-auto text-sm text-muted">{{ t.editor.sistema }}</p>
        <UButton :label="t.editor.cancelar" color="neutral" variant="subtle" @click="aberto = false" />
        <UButton v-if="!sistema" :label="novo ? t.editor.criar : t.editor.salvar" :icon="novo ? 'i-lucide-check' : 'i-lucide-save'" :loading="publicando" @click="salvar" />
      </div>
    </template>
  </USlideover>
</template>
