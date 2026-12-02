<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): a lista de skills do workspace, na sub-aba Skills de
 * Plugins.
 *
 * Correção da redatora em 2026-12-01 ("realmente manual de revisao deve ficar
 * dentro de skills? nao deveria ser outra abinha"): os manuais de revisão saem
 * da lista de skills e ganham a sub-aba deles. O mesmo componente monta as 2
 * listas: `tipo` fixa o que ela mostra, e some o filtro de tipo.
 *
 * Montagem das tabelas da Central (rodada 6): barra da lista, EnTable com
 * caixa de seleção, Ações primeiro com o ⋮ vertical e a base que conta.
 * Colunas do plano: Nome, Quando usar, Origem, Usada por N agentes, Usos em 30
 * dias.
 *
 * Rodada 7 (pedido da redatora em 2026-12-01): filtro em cada coluna, como nas
 * tabelas de itens e de tarefas; o filtro de origem saiu da barra e foi para a
 * coluna Origem.
 *
 * Skill do ENSPACE abre só para leitura, com "Duplicar para editar", como o
 * agente e o manual do sistema. Manual abre o formulário de manual; instrução
 * abre o de skill.
 *
 * Instalados e Descobrir (pedido da redatora em 2026-12-02, como os plugins do
 * Claude): a tabela mostra só o que está instalado; as skills e os manuais do
 * ENSPACE que faltam ficam em Descobrir, cada um com Instalar. Instalar sozinho
 * não depende do plugin; desinstalar sozinho só vale para o que entrou assim.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Textos } from './textos'
import BarraDaLista from './_BarraDaLista.vue'
import BaseDaTabela from './_BaseDaTabela.vue'
import SelecionadosDaLista from './_SelecionadosDaLista.vue'
import EditorDeSkill from './_EditorDeSkill.vue'
import EditorDeManual from './_EditorDeManual.vue'
import CriarSkillComBeni from './_CriarSkillComBeni.vue'
import Importar from './_Importar.vue'
import FiltrosNoCabecalho from './_FiltrosNoCabecalho.vue'
import InstaladosOuDescobrir from './_InstaladosOuDescobrir.vue'
import { algumFiltroAtivo, aplicarFiltros, type DefDeFiltro, type ValoresDosFiltros } from './filtroDaColuna'
import { EU, pessoaPorId, type Manual } from './mocks'
import type { Skill, TipoDeSkill } from './plugins'
import { espera, useAgentes, useCatalogoDeSkills, useEscopo, useManuais, usePlugins, useSkills, useTela, useTodasAsSkills } from './estado'

const props = withDefaults(defineProps<{ t: Textos, tipo?: TipoDeSkill }>(), { tipo: 'instrucoes' })
const s = computed(() => props.t.plugins.skills)
const ehManual = computed(() => props.tipo === 'manual')
/* Os textos que mudam entre a lista de skills e a de manuais */
const tx = computed(() => ehManual.value
  ? { titulo: s.value.manuais.titulo, buscar: s.value.manuais.buscar, comoFunciona: s.value.manuais.comoFunciona, nenhuma: s.value.manuais.nenhum, vazio: s.value.manuais.vazio, coluna: s.value.manuais.coluna, descobrir: s.value.manuais.descobrir, tudoInstalado: s.value.manuais.tudoInstalado, instalado: s.value.manuais.instalado }
  : { titulo: s.value.titulo, buscar: s.value.buscar, comoFunciona: s.value.comoFunciona, nenhuma: s.value.nenhuma, vazio: s.value.vazio, coluna: s.value.colunas.nome, descobrir: s.value.descobrir, tudoInstalado: s.value.tudoInstalado, instalado: s.value.instalada })
const tela = useTela()
const skills = useSkills()
const manuais = useManuais()
const plugins = usePlugins()
const agentes = useAgentes()
const todas = useTodasAsSkills()
const catalogo = useCatalogoDeSkills()
const mostra = useEscopo()
const toast = useToast()
const idioma = useIdioma()

/* Instalados (a tabela) ou Descobrir (o catálogo do ENSPACE). O estado Vazio não tem nada instalado. */
const visao = ref<'instalados' | 'descobrir'>('instalados')
watch(() => tela.value.dados, (d) => { if (d === 'vazio') visao.value = 'instalados' })

const busca = ref('')
const filtrosDaColuna = ref<ValoresDosFiltros>({})
const comFiltro = computed(() => algumFiltroAtivo(filtrosDaColuna.value))
const doTipo = computed(() => todas.value.filter(k => k.tipo === props.tipo))
const noCatalogo = computed(() => catalogo.value.filter(k => k.tipo === props.tipo))
const catalogoFiltrado = computed(() => {
  const b = busca.value.trim().toLowerCase()
  return noCatalogo.value.filter(k => !b || `${k.nome} ${k.quandoUsar}`.toLowerCase().includes(b))
})
const filtradas = computed(() => {
  const b = busca.value.trim().toLowerCase()
  const lista = doTipo.value.filter(k => !b || `${k.nome} ${k.quandoUsar}`.toLowerCase().includes(b))
  return aplicarFiltros(lista, defs.value, filtrosDaColuna.value)
})

/* No estado Vazio, o workspace não tem agente próprio: ninguém usa a skill. */
const usadaPor = (k: Skill) => tela.value.dados === 'vazio' ? [] : agentes.value.filter(a => a.skills.includes(k.id))
/* Abre o cadastro do agente já na aba Skills, onde a skill aparece ligada. */
const popoverAberto = ref<string | null>(null)
function abrirAgente(slug: string) {
  popoverAberto.value = null
  tela.value.editando = slug
  tela.value.abaDoEditor = 'skills'
  tela.value.editorAberto = true
}
const nomeDoPlugin = (id: string | null) => plugins.value.find(p => p.id === id)?.nome ?? ''
/* A coluna Plugin mostra o plugin só quando ele está instalado; a skill instalada sozinha é avulsa. */
const pluginDe = (k: Skill) => plugins.value.find(p => p.id === k.plugin && p.instalado)?.id ?? null

/* ───────────── Tabela ───────────── */

const colunas = computed<EnTableColumn[]>(() => {
  const c = s.value.colunas
  return [
    { key: 'acoes', label: c.acoes },
    { key: 'nome', label: tx.value.coluna },
    { key: 'quando', label: c.quando },
    { key: 'origem', label: c.origem },
    ...(mostra('plugins') ? [{ key: 'plugin', label: c.plugin }] : []),
    { key: 'criadaPor', label: c.criadaPor },
    { key: 'usadaPor', label: c.usadaPor },
    { key: 'usos', label: c.usos },
  ]
})
/* Correção da redatora em 2026-12-01: Origem, Plugin e Criada por em 3 colunas, no lugar de 1 com tudo. */
const SEM_PLUGIN = 'sem-plugin'
const defs = computed<DefDeFiltro<Skill>[]>(() => {
  const c = s.value.colunas
  const unicos = <T,>(l: T[]) => [...new Set(l)]
  const doWs = doTipo.value.filter(k => k.origem === 'workspace')
  const l: DefDeFiltro<Skill>[] = [
    { key: 'nome', label: tx.value.coluna, tipo: 'texto', valor: k => k.nome },
    { key: 'quando', label: c.quando, tipo: 'texto', valor: k => k.quandoUsar },
    { key: 'origem', label: c.origem, tipo: 'opcoes', opcoes: (['enspace', 'workspace'] as const).map(o => ({ valor: o, rotulo: s.value.origens[o]!, icone: o === 'enspace' ? 'i-lucide-badge-check' : 'i-lucide-building-2' })), valor: k => k.origem },
  ]
  if (mostra('plugins')) {
    l.push({
      key: 'plugin',
      label: c.plugin,
      tipo: 'opcoes',
      opcoes: [{ valor: SEM_PLUGIN, rotulo: s.value.semPlugin }, ...unicos(doTipo.value.map(pluginDe).filter(Boolean) as string[]).map(id => ({ valor: id, rotulo: nomeDoPlugin(id), icone: 'i-lucide-package' }))],
      valor: k => pluginDe(k) ?? SEM_PLUGIN,
    })
  }
  l.push(
    {
      key: 'criadaPor',
      label: c.criadaPor,
      tipo: 'opcoes',
      opcoes: [{ valor: 'enspace', rotulo: s.value.origens.enspace! }, ...unicos(doWs.map(k => k.dono)).map(d => ({ valor: String(d), rotulo: pessoaPorId(d)?.nome ?? '' }))],
      valor: k => k.origem === 'workspace' ? String(k.dono) : 'enspace',
    },
    { key: 'usadaPor', label: c.usadaPor, tipo: 'numero', valor: k => usadaPor(k).length },
    { key: 'usos', label: c.usos, tipo: 'numero', valor: k => k.usos30d },
  )
  return l
})
const larguras = { acoes: 64, nome: 280, quando: 340, origem: 140, plugin: 210, criadaPor: 170, usadaPor: 120, usos: 120 }
const linhas = computed(() => filtradas.value as unknown as Record<string, unknown>[])
const sk = (row: unknown) => row as Skill
const selecionadas = ref<Record<string, unknown>[]>([])
watch(filtradas, (l) => { selecionadas.value = selecionadas.value.filter(x => l.some(k => k.id === (x as unknown as Skill).id)) })

/* ───────────── Ações ───────────── */

const editorAberto = ref(false)
const emEdicao = ref<Skill | null>(null)
const manualAberto = ref(false)
const manualEmEdicao = ref<Manual | null>(null)
const comBeniAberto = ref(false)
const importarAberto = ref(false)

/* Exportar: skill no formato SKILL.md, que outras IAs leem; manual só para outro workspace do ENSPACE. */
const im = computed(() => props.t.plugins.importacao)
const arquivoDe = (nome: string) => `${nome.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.zip`
function exportar(k: Skill) {
  toast.add({ title: im.value.baixado(arquivoDe(k.nome)), description: im.value.baixadoTexto[k.tipo === 'manual' ? 'manual' : 'skill'], icon: 'i-lucide-download', color: 'neutral' })
}
function exportarSelecionadas() {
  const lista = selecionadas.value as unknown as Skill[]
  const doWs = lista.filter(k => k.origem === 'workspace')
  const fora = lista.length - doWs.length
  if (!doWs.length) {
    toast.add({ title: im.value.doEnspaceNaoSai(fora), icon: 'i-lucide-info', color: 'neutral' })
    return
  }
  toast.add({
    title: doWs.length === 1 ? im.value.baixado(arquivoDe(doWs[0]!.nome)) : im.value.varias(doWs.length),
    description: [im.value.baixadoTexto[ehManual.value ? 'manual' : 'skill'], fora ? im.value.doEnspaceNaoSai(fora) : ''].filter(Boolean).join(' '),
    icon: 'i-lucide-download',
    color: 'neutral',
  })
}

function abrir(k: Skill | null) {
  if (k?.tipo === 'manual') {
    manualEmEdicao.value = manuais.value.find(m => m.id === k.manual) ?? null
    manualAberto.value = true
    return
  }
  emEdicao.value = k
  editorAberto.value = true
}
function novoManual() {
  manualEmEdicao.value = null
  manualAberto.value = true
}

function duplicar(k: Skill) {
  if (k.tipo === 'manual') {
    const m = manuais.value.find(x => x.id === k.manual)!
    const novo: Manual = { ...JSON.parse(JSON.stringify(m)), id: `m-${Date.now()}`, nome: props.t.playbooks.copia(m.nome), sistema: false, autor: EU, atualizadoEm: '2026-12-01', revisoes30d: 0 }
    manuais.value.unshift(novo)
    toast.add({ title: s.value.duplicada(k.nome), icon: 'i-lucide-copy', color: 'success' })
    return skillComId(novo.id)
  }
  const nova: Skill = { ...JSON.parse(JSON.stringify(k)), id: `sk-${Date.now()}`, nome: props.t.playbooks.copia(k.nome), origem: 'workspace', plugin: null, dono: EU, atualizadoEm: '2026-12-01', usos30d: 0 }
  skills.value.unshift(nova)
  toast.add({ title: s.value.duplicada(k.nome), icon: 'i-lucide-copy', color: 'success' })
  return nova
}
const skillComId = (id: string) => todas.value.find(x => x.id === id)!
function duplicarEEditar(k: Skill) {
  const copia = duplicar(k)
  nextTick(() => abrir(copia))
}
function alternar(k: Skill) {
  const ativa = k.status !== 'active'
  if (k.tipo === 'manual') manuais.value.find(m => m.id === k.manual)!.status = ativa ? 'active' : 'inactive'
  else skills.value.find(x => x.id === k.id)!.status = ativa ? 'active' : 'inactive'
  toast.add({ title: ativa ? s.value.ativada(k.nome) : s.value.desativada(k.nome), icon: 'i-lucide-power', color: 'neutral' })
}
function excluir(ids: string[]) {
  skills.value = skills.value.filter(x => !ids.includes(x.id))
  manuais.value = manuais.value.filter(x => !ids.includes(x.id))
  for (const a of agentes.value) a.skills = a.skills.filter(x => !ids.includes(x))
}
function excluirUma(k: Skill) {
  excluir([k.id])
  toast.add({ title: s.value.excluida(k.nome), icon: 'i-lucide-trash-2', color: 'neutral' })
}
function excluirSelecionadas() {
  const lista = selecionadas.value as unknown as Skill[]
  const doWs = lista.filter(k => k.origem === 'workspace').map(k => k.id)
  excluir(doWs)
  selecionadas.value = []
  toast.add({
    title: s.value.excluidas(doWs.length),
    description: lista.length > doWs.length ? s.value.doEnspaceFica(lista.length - doWs.length) : undefined,
    icon: 'i-lucide-trash-2',
    color: 'neutral',
  })
}

/* Instalar do catálogo: a skill ou o manual do ENSPACE entra sozinho, sem o plugin. */
const instalando = ref<string | null>(null)
async function instalar(k: Skill) {
  instalando.value = k.id
  await espera(700)
  marcarInstalada(k, true)
  instalando.value = null
  toast.add({ title: tx.value.instalado(k.nome), description: s.value.instaladaTexto, icon: 'i-lucide-circle-check', color: 'success' })
}
function marcarInstalada(k: Skill, v: boolean) {
  if (k.tipo === 'manual') manuais.value.find(m => m.id === k.manual)!.instalado = v
  else skills.value.find(x => x.id === k.id)!.instalada = v
}
function desinstalar(k: Skill) {
  marcarInstalada(k, false)
  for (const a of agentes.value) a.skills = a.skills.filter(x => x !== k.id)
  toast.add({ title: s.value.desinstalada(k.nome), icon: 'i-lucide-circle-minus', color: 'neutral' })
}

const acoes = (k: Skill) => k.origem === 'enspace'
  ? [[
      { label: s.value.acoes.ver, icon: 'i-lucide-eye', onSelect: () => abrir(k) },
      { label: s.value.acoes.duplicarParaEditar, icon: 'i-lucide-copy', onSelect: () => duplicarEEditar(k) },
    ], ...(k.instalada && !pluginDe(k) ? [[{ label: s.value.acoes.desinstalar, icon: 'i-lucide-circle-minus', color: 'error' as const, onSelect: () => desinstalar(k) }]] : [])]
  : [[
      { label: s.value.acoes.editar, icon: 'i-lucide-pencil', onSelect: () => abrir(k) },
      { label: s.value.acoes.duplicar, icon: 'i-lucide-copy', onSelect: () => duplicar(k) },
      ...(mostra('importacao') ? [{ label: s.value.acoes.exportar, icon: 'i-lucide-download', onSelect: () => exportar(k) }] : []),
      { label: k.status === 'active' ? s.value.acoes.desativar : s.value.acoes.ativar, icon: 'i-lucide-power', onSelect: () => alternar(k) },
    ], [
      { label: s.value.acoes.excluir, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => excluirUma(k) },
    ]]

const novas = computed(() => [[
  { label: s.value.novas.escrever, description: s.value.novas.escreverAjuda, icon: 'i-lucide-pencil-line', onSelect: () => abrir(null) },
  { label: s.value.novas.comBeni, description: s.value.novas.comBeniAjuda, icon: 'i-lucide-sparkles', onSelect: () => { comBeniAberto.value = true } },
], ...(mostra('importacao') ? [[
  { label: s.value.novas.importar, description: s.value.novas.importarAjuda, icon: 'i-lucide-file-down', onSelect: () => { importarAberto.value = true } },
]] : [])])
const novosManuais = computed(() => [[
  { label: s.value.manuais.escrever, description: s.value.manuais.escreverAjuda, icon: 'i-lucide-pencil-line', onSelect: novoManual },
], ...(mostra('importacao') ? [[
  { label: s.value.manuais.importar, description: s.value.manuais.importarAjuda, icon: 'i-lucide-file-down', onSelect: () => { importarAberto.value = true } },
]] : [])])

function rascunhoDoBeni(k: Skill) {
  emEdicao.value = k
  editorAberto.value = true
}
function salvoManual(m: Manual) {
  const i = manuais.value.findIndex(x => x.id === m.id)
  if (i >= 0) manuais.value[i] = m
  else manuais.value.unshift(m)
}
</script>

<template>
  <div>
    <BarraDaLista :rotulo="tx.titulo">
      <InstaladosOuDescobrir v-model="visao" :t="t" :instalados="doTipo.length" :descobrir="noCatalogo.length" />
      <UInput v-model="busca" :placeholder="tx.buscar" icon="i-lucide-search" size="sm" variant="soft" class="w-48" :aria-label="tx.buscar" />
      <SelecionadosDaLista v-if="visao === 'instalados' && selecionadas.length" :t="t" :n="selecionadas.length">
        <UButton v-if="mostra('importacao')" :label="s.acoes.exportar" icon="i-lucide-download" color="neutral" variant="ghost" size="sm" class="mx-1" @click="exportarSelecionadas" />
        <UButton :label="t.tabela.removerSelecionados" icon="i-lucide-trash-2" color="error" variant="soft" size="sm" class="mx-1" @click="excluirSelecionadas" />
      </SelecionadosDaLista>
      <template #direita>
        <UDropdownMenu v-if="ehManual" :items="novosManuais" :content="{ align: 'end' }" :ui="{ content: 'w-80' }">
          <UButton :label="s.manuais.novo" icon="i-lucide-plus" trailing-icon="i-lucide-chevron-down" size="sm" />
        </UDropdownMenu>
        <UDropdownMenu v-else :items="novas" :content="{ align: 'end' }" :ui="{ content: 'w-80' }">
          <UButton :label="s.nova" icon="i-lucide-plus" trailing-icon="i-lucide-chevron-down" size="sm" />
        </UDropdownMenu>
      </template>
    </BarraDaLista>

    <div class="space-y-4">
      <UAlert color="info" variant="subtle" :icon="ehManual ? 'i-lucide-book-open-check' : 'i-lucide-info'" :description="tx.comoFunciona" />

      <!-- Descobrir: o catálogo do ENSPACE, com o que ainda não está instalado -->
      <template v-if="visao === 'descobrir'">
        <div v-if="catalogoFiltrado.length" class="grid grid-cols-[repeat(auto-fill,minmax(19rem,1fr))] gap-4">
          <article
            v-for="(k, i) in catalogoFiltrado"
            :key="k.id"
            class="flex flex-col rounded-lg border border-default bg-default p-4 transition hover:border-accented hover:shadow-sm animate-[entrada_300ms_ease-out_both]"
            :style="{ animationDelay: `${i * 40}ms` }"
          >
            <div class="flex items-start gap-3">
              <span class="flex size-10 shrink-0 items-center justify-center rounded-lg" :class="k.tipo === 'manual' ? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary'">
                <UIcon :name="k.icone" class="size-5" />
              </span>
              <div class="min-w-0 flex-1">
                <h3 class="text-sm font-semibold text-highlighted">{{ k.nome }}</h3>
                <p class="mt-0.5 flex items-center gap-1 text-xs text-muted">
                  <UIcon name="i-lucide-badge-check" class="size-3.5 text-primary" />{{ s.origens.enspace }}
                </p>
              </div>
            </div>
            <p class="mt-3 line-clamp-3 text-sm text-muted">{{ k.quandoUsar }}</p>
            <p v-if="k.plugin && mostra('plugins')" class="mt-2 mb-3 flex items-center gap-1 text-xs text-toned">
              <UIcon name="i-lucide-package" class="size-3.5 text-dimmed" />{{ s.tambemNoPlugin(nomeDoPlugin(k.plugin)) }}
            </p>
            <div class="mt-auto flex items-center justify-between gap-2 border-t border-default pt-3">
              <UButton :label="s.acoes.ver" icon="i-lucide-eye" color="neutral" variant="ghost" size="xs" @click="abrir(k)" />
              <UButton :label="t.plugins.instalar" icon="i-lucide-download" color="neutral" variant="outline" size="xs" :loading="instalando === k.id" @click="instalar(k)" />
            </div>
          </article>
        </div>
        <p v-else-if="busca.trim()" class="rounded-lg bg-elevated/50 px-4 py-10 text-center text-sm text-muted">{{ tx.nenhuma }}</p>
        <p v-else class="flex items-center justify-center gap-1.5 rounded-lg bg-elevated/50 px-4 py-10 text-center text-sm text-muted"><UIcon name="i-lucide-circle-check" class="size-4 text-success" />{{ tx.tudoInstalado }}</p>
      </template>

      <!-- Instalados sem nada: o caminho é o catálogo, como no Claude -->
      <UEmpty
        v-else-if="!doTipo.length"
        :icon="ehManual ? 'i-lucide-book-open-check' : 'i-lucide-sparkles'"
        :title="tx.vazio.titulo"
        :description="tx.vazio.texto"
        variant="outline"
        size="lg"
        class="py-14"
        :ui="{ header: 'max-w-lg', actions: 'mt-2 gap-3' }"
        :actions="ehManual
          ? [
            { label: tx.descobrir, icon: 'i-lucide-compass', size: 'lg', onClick: () => { visao = 'descobrir' } },
            { label: s.manuais.novo, icon: 'i-lucide-plus', color: 'neutral', variant: 'outline', size: 'lg', onClick: novoManual },
          ]
          : [
            { label: tx.descobrir, icon: 'i-lucide-compass', size: 'lg', onClick: () => { visao = 'descobrir' } },
            { label: s.novas.comBeni, icon: 'i-lucide-sparkles', color: 'neutral', variant: 'outline', size: 'lg', onClick: () => { comBeniAberto = true } },
          ]"
      />

      <template v-else-if="filtradas.length || comFiltro">
        <FiltrosNoCabecalho v-model="filtrosDaColuna" :t="t" :defs="defs">
          <EnTable v-model:selected="selecionadas" :columns="colunas" :rows="linhas" :locale="idioma" :column-sizing="larguras" selectable>
            <template #cell-acoes="{ row }">
              <UDropdownMenu :items="acoes(sk(row))" :content="{ align: 'start' }">
                <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" :aria-label="`${s.colunas.acoes}: ${sk(row).nome}`" />
              </UDropdownMenu>
            </template>
            <template #cell-nome="{ row }">
              <button type="button" class="flex min-w-0 items-center gap-2.5 py-0.5 text-left" :class="sk(row).status === 'inactive' ? 'opacity-60' : ''" @click="abrir(sk(row))">
                <span class="flex size-8 shrink-0 items-center justify-center rounded-md" :class="sk(row).tipo === 'manual' ? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary'">
                  <UIcon :name="sk(row).icone" class="size-4" />
                </span>
                <span class="min-w-0">
                  <span class="block truncate font-medium text-highlighted hover:underline">{{ sk(row).nome }}</span>
                  <span class="flex items-center gap-1.5 text-xs text-muted">
                    <UBadge v-if="sk(row).status === 'inactive'" :label="s.inativa" color="neutral" variant="solid" size="xs" />
                  </span>
                </span>
              </button>
            </template>
            <template #cell-quando="{ row }">
              <span class="line-clamp-2 whitespace-normal text-sm text-muted">{{ sk(row).quandoUsar }}</span>
            </template>
            <template #cell-origem="{ row }">
              <span class="flex min-w-0 items-center gap-1.5">
                <UIcon :name="sk(row).origem === 'enspace' ? 'i-lucide-badge-check' : 'i-lucide-building-2'" class="size-4 shrink-0" :class="sk(row).origem === 'enspace' ? 'text-primary' : 'text-muted'" />
                <span class="truncate text-sm text-default">{{ s.origens[sk(row).origem] }}</span>
              </span>
            </template>
            <template #cell-plugin="{ row }">
              <span v-if="pluginDe(sk(row))" class="flex min-w-0 items-center gap-1.5">
                <UIcon name="i-lucide-package" class="size-4 shrink-0 text-muted" />
                <span class="truncate text-sm text-default">{{ nomeDoPlugin(pluginDe(sk(row))) }}</span>
              </span>
              <span v-else class="text-sm text-dimmed">{{ s.semPlugin }}</span>
            </template>
            <template #cell-criadaPor="{ row }">
              <span v-if="sk(row).origem === 'workspace'" class="flex min-w-0 items-center gap-1.5">
                <UAvatar :text="pessoaPorId(sk(row).dono)?.iniciais" size="2xs" />
                <span class="truncate text-sm text-default">{{ pessoaPorId(sk(row).dono)?.nome }}</span>
              </span>
              <span v-else class="text-sm text-dimmed">{{ s.origens.enspace }}</span>
            </template>
            <template #cell-usadaPor="{ row }">
              <UPopover v-if="usadaPor(sk(row)).length" :open="popoverAberto === sk(row).id" mode="hover" :open-delay="150" :content="{ side: 'top' }" @update:open="(v: boolean) => { popoverAberto = v ? sk(row).id : null }">
                <span tabindex="0" class="cursor-default text-sm tabular-nums text-default underline decoration-dotted underline-offset-4">{{ s.agentes(usadaPor(sk(row)).length) }}</span>
                <template #content>
                  <!-- Cada agente abre o cadastro dele, na aba Skills (pedido da redatora em 2026-12-01) -->
                  <ul class="max-w-xs p-1.5 text-sm">
                    <li v-for="a in usadaPor(sk(row))" :key="a.slug">
                      <button
                        type="button"
                        class="group flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-default transition-colors duration-150 hover:bg-elevated focus-visible:bg-elevated focus-visible:outline-none"
                        :aria-label="s.abrirAgente(a.name)"
                        @click="abrirAgente(a.slug)"
                      >
                        <span class="size-2 shrink-0 rounded-full" :style="{ background: a.cor }" />
                        <span class="min-w-0 flex-1 truncate">{{ a.name }}</span>
                        <UIcon name="i-lucide-arrow-up-right" class="size-3.5 shrink-0 text-dimmed transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-default" />
                      </button>
                    </li>
                  </ul>
                </template>
              </UPopover>
              <span v-else class="text-sm text-dimmed">{{ s.nenhumAgente }}</span>
            </template>
            <template #cell-usos="{ row }">
              <span class="tabular-nums text-muted">{{ s.usos(sk(row).usos30d) }}</span>
            </template>
          </EnTable>
          <BaseDaTabela :t="t" :total="filtradas.length" />
        </FiltrosNoCabecalho>
      </template>
      <p v-else class="rounded-lg bg-elevated/50 px-4 py-10 text-center text-sm text-muted">{{ tx.nenhuma }}</p>
    </div>

    <EditorDeSkill v-model:open="editorAberto" :t="t" :skill="emEdicao" @duplicar="duplicarEEditar" />
    <EditorDeManual v-model:open="manualAberto" :t="t" :manual="manualEmEdicao" @salvo="salvoManual" @duplicar="(m: Manual) => duplicarEEditar(skillComId(m.id))" />
    <CriarSkillComBeni v-model:open="comBeniAberto" :t="t" @rascunho="rascunhoDoBeni" />
    <Importar v-model:open="importarAberto" :t="t" :tipo="ehManual ? 'manual' : 'skill'" />
  </div>
</template>
