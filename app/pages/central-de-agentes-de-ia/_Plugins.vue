<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): a aba Plugins, no lugar de "Manuais de revisão".
 * Pedido da redatora em 2026-12-01: "conectores, skills, plugins... tudo mais
 * centralizado, disponibilizados pelo enspace e podendo criar/instalar tambem
 * de fora". Um catálogo só, em 3 sub-abas, como as Políticas:
 *
 * - Skills: a lista de instruções reutilizáveis (_Skills.vue);
 * - Manuais de revisão: a sub-aba própria, com a mesma tabela (correção da
 *   redatora em 2026-12-01: "nao deveria ser outra abinha [...] com tooltip
 *   de cada uma?"). Cada sub-aba tem a dica do que ela guarda;
 * - Plugins: os pacotes de um assunto (skills, conectores e ferramentas), do
 *   ENSPACE e do workspace, que se instalam de uma vez;
 * - Conectores: as integrações do workspace, que passam a dar ferramentas aos
 *   agentes.
 *
 * No MVP (andaime) ficam Skills e Manuais de revisão: a aba se chama "Skills
 * e manuais".
 *
 * Novo plugin abre 2 caminhos, como a Nova skill: montar à mão ou criar com o
 * BENI (_CriarPluginComBeni.vue, pedido da redatora em 2026-12-01).
 * Instalar de fora (servidor MCP com aprovação) é a rodada 8.
 *
 * Instalados e Descobrir (pedido da redatora em 2026-12-02, como os plugins do
 * Claude): a sub-aba abre no que está instalado; o catálogo do ENSPACE fica em
 * Descobrir. No estado Vazio, nada vem instalado (useVazioSemInstalacao).
 */
import type { Textos } from './textos'
import LogoDoConector from './_LogoDoConector.vue'
import Skills from './_Skills.vue'
import BarraDaLista from './_BarraDaLista.vue'
import DetalheDoPlugin from './_DetalheDoPlugin.vue'
import CriarPluginComBeni from './_CriarPluginComBeni.vue'
import Importar from './_Importar.vue'
import InstaladosOuDescobrir from './_InstaladosOuDescobrir.vue'
import { EU, pessoaPorId } from './mocks'
import type { Conector, Plugin } from './plugins'
import { espera, useAgentes, useConectores, useEscopo, usePlugins, useSkills, useTela, useTodasAsSkills } from './estado'

const props = defineProps<{ t: Textos }>()
const pl = computed(() => props.t.plugins)
const tela = useTela()
const mostra = useEscopo()
const plugins = usePlugins()
const conectores = useConectores()
const agentes = useAgentes()
const skills = useSkills()
const todas = useTodasAsSkills()
const toast = useToast()

type Subaba = 'skills' | 'manuais' | 'plugins' | 'conectores'
const subaba = ref<Subaba>('skills')
const subabas = computed(() => [
  { value: 'skills', label: pl.value.subabas.skills, icon: 'i-lucide-sparkles', ajuda: pl.value.ajudaDasSubabas.skills },
  ...(mostra('plugins') ? [{ value: 'plugins', label: pl.value.subabas.plugins, icon: 'i-lucide-package', ajuda: pl.value.ajudaDasSubabas.plugins }] : []),
  ...(mostra('conectores') ? [{ value: 'conectores', label: pl.value.subabas.conectores, icon: 'i-lucide-plug', ajuda: pl.value.ajudaDasSubabas.conectores }] : []),
  /* Manuais de revisão por último (pedido da redatora em 2026-12-01). */
  { value: 'manuais', label: pl.value.subabas.manuais, icon: 'i-lucide-book-open-check', ajuda: pl.value.ajudaDasSubabas.manuais },
])
watch(() => tela.value.escopo, () => { if (!mostra('plugins') && (subaba.value === 'plugins' || subaba.value === 'conectores')) subaba.value = 'skills' })

type Visao = 'instalados' | 'descobrir'
const visaoPlugins = ref<Visao>('instalados')
const visaoConectores = ref<Visao>('instalados')
/* Ao entrar no estado Vazio, cada sub-aba volta para Instalados, que mostra o vazio. */
watch(() => tela.value.dados, (d) => { if (d === 'vazio') { visaoPlugins.value = 'instalados'; visaoConectores.value = 'instalados' } })

/* ───────────── Plugins ───────────── */

const buscaPlugin = ref('')
const nPlugins = computed(() => ({ instalados: plugins.value.filter(p => p.instalado).length, descobrir: plugins.value.filter(p => !p.instalado).length }))
const pluginsFiltrados = computed(() => {
  const b = buscaPlugin.value.trim().toLowerCase()
  return plugins.value.filter(p => p.instalado === (visaoPlugins.value === 'instalados') && (!b || `${p.nome} ${p.descricao}`.toLowerCase().includes(b)))
})
const gruposDePlugins = computed(() => [
  { chave: 'enspace', titulo: pl.value.doEnspace, ajuda: pl.value.doEnspaceAjuda, lista: pluginsFiltrados.value.filter(p => p.origem === 'enspace') },
  { chave: 'workspace', titulo: pl.value.doWorkspace, ajuda: pl.value.doWorkspaceAjuda, lista: pluginsFiltrados.value.filter(p => p.origem === 'workspace') },
].filter(g => g.lista.length))

const detalheAberto = ref(false)
const emFoco = ref<Plugin | null>(null)
function abrirPlugin(p: Plugin) {
  emFoco.value = p
  detalheAberto.value = true
}

const instalando = ref<string | null>(null)
async function instalar(p: Plugin) {
  instalando.value = p.id
  await espera(900)
  p.instalado = true
  instalando.value = null
  toast.add({ title: pl.value.instalado(p.nome), description: pl.value.instaladoTexto, icon: 'i-lucide-package-check', color: 'success' })
}

/* Desinstalar tira as skills do plugin dos agentes: pede confirmação quando algum agente usa. */
const confirmarSaida = ref<Plugin | null>(null)
const agentesAfetados = (p: Plugin) => agentes.value.filter(a => a.skills.some(id => p.skills.includes(id)))
function pedirDesinstalar(p: Plugin) {
  if (agentesAfetados(p).length) confirmarSaida.value = p
  else desinstalar(p)
}
function desinstalar(p: Plugin) {
  p.instalado = false
  for (const a of agentes.value) a.skills = a.skills.filter(id => !p.skills.includes(id))
  confirmarSaida.value = null
  toast.add({ title: pl.value.desinstalado(p.nome), icon: 'i-lucide-package-x', color: 'neutral' })
}

const contagem = (p: Plugin) => [
  p.skills.length && pl.value.nSkills(p.skills.length),
  p.conectores.length && pl.value.nConectores(p.conectores.length),
  p.ferramentas.length && pl.value.nFerramentas(p.ferramentas.length),
].filter(Boolean).join(' · ')

const acoesDoPlugin = (p: Plugin) => [[
  { label: pl.value.verConteudo, icon: 'i-lucide-eye', onSelect: () => abrirPlugin(p) },
  ...(p.origem === 'workspace' ? [{ label: pl.value.exportar, icon: 'i-lucide-download', onSelect: () => exportarPlugin(p) }] : []),
], ...(p.instalado ? [[{ label: pl.value.desinstalar, icon: 'i-lucide-package-x', color: 'error' as const, onSelect: () => pedirDesinstalar(p) }]] : [])]

/* Exportar o plugin do workspace no padrão Agent Plugins (PESQUISA.md, rodada 7). */
function exportarPlugin(p: Plugin) {
  const arquivo = `${p.nome.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.zip`
  toast.add({ title: pl.value.importacao.baixado(arquivo), description: pl.value.importacao.baixadoTexto.plugin, icon: 'i-lucide-download', color: 'neutral' })
}

/* Novo plugin do workspace: montar à mão, criar com o BENI ou importar. */
const comBeniAberto = ref(false)
const importarAberto = ref(false)
const novosPlugins = computed(() => [[
  { label: pl.value.novoPluginMenu.montar, description: pl.value.novoPluginMenu.montarAjuda, icon: 'i-lucide-package-plus', onSelect: abrirNovo },
  { label: pl.value.novoPluginMenu.comBeni, description: pl.value.novoPluginMenu.comBeniAjuda, icon: 'i-lucide-sparkles', onSelect: () => { comBeniAberto.value = true } },
], [
  { label: pl.value.novoPluginMenu.importar, description: pl.value.novoPluginMenu.importarAjuda, icon: 'i-lucide-file-down', onSelect: () => { importarAberto.value = true } },
]])
const novoAberto = ref(false)
const novo = ref({ nome: '', descricao: '', skills: [] as string[], conectores: [] as string[] })
const tentouNovo = ref(false)
function abrirNovo() {
  novo.value = { nome: '', descricao: '', skills: [], conectores: [] }
  tentouNovo.value = false
  novoAberto.value = true
}
const skillsDoWorkspace = computed(() => todas.value.filter(k => k.origem === 'workspace').map(k => ({ value: k.id, label: k.nome })))
const conectoresInstalados = computed(() => conectores.value.filter(c => c.instalado).map(c => ({ value: c.id, label: c.nome })))
function criarPlugin() {
  tentouNovo.value = true
  if (!novo.value.nome.trim() || !novo.value.skills.length) return
  const p: Plugin = {
    id: `p-${Date.now()}`, nome: novo.value.nome.trim(), descricao: novo.value.descricao.trim(), icone: 'i-lucide-package', cor: '#64748b',
    origem: 'workspace', autor: EU, versao: '1', atualizadoEm: '2026-12-01', instalado: true, skills: [...novo.value.skills], conectores: [...novo.value.conectores], ferramentas: [],
  }
  plugins.value.push(p)
  for (const k of skills.value) if (p.skills.includes(k.id) && !k.plugin) k.plugin = p.id
  novoAberto.value = false
  toast.add({ title: pl.value.criado(p.nome), icon: 'i-lucide-package-plus', color: 'success' })
}

/* ───────────── Conectores ───────────── */

const buscaConector = ref('')
const nConectores = computed(() => ({ instalados: conectores.value.filter(c => c.instalado).length, descobrir: conectores.value.filter(c => !c.instalado).length }))
const conectoresFiltrados = computed(() => {
  const b = buscaConector.value.trim().toLowerCase()
  return conectores.value.filter(c => c.instalado === (visaoConectores.value === 'instalados') && (!b || `${c.nome} ${c.descricao}`.toLowerCase().includes(b)))
})
const gruposDeConectores = computed(() => (['assinatura', 'mensagens'] as const)
  .map(cat => ({ chave: cat, titulo: pl.value.categoriasDeConector[cat], lista: conectoresFiltrados.value.filter(c => c.categoria === cat) }))
  .filter(g => g.lista.length))
async function instalarConector(c: Conector) {
  instalando.value = c.id
  await espera(900)
  c.instalado = true
  instalando.value = null
  toast.add({ title: pl.value.conectorInstalado(c.nome), description: pl.value.conectorInstaladoTexto, icon: 'i-lucide-plug-zap', color: 'success' })
}
function desinstalarConector(c: Conector) {
  c.instalado = false
  toast.add({ title: pl.value.conectorDesinstalado(c.nome), icon: 'i-lucide-unplug', color: 'neutral' })
}
const acoesDoConector = (c: Conector) => [[{ label: pl.value.desinstalarConector, icon: 'i-lucide-unplug', color: 'error' as const, onSelect: () => desinstalarConector(c) }]]
const usadoEmPlugins = (c: Conector) => plugins.value.filter(p => p.conectores.includes(c.id)).map(p => p.nome)
</script>

<template>
  <div>
    <div>
      <!-- Dica de cada sub-aba ao passar o mouse -->
      <UTabs v-model="subaba" :items="subabas" :content="false" variant="pill" color="neutral" size="sm" class="mb-4 mt-1 w-fit">
        <template #default="{ item }">
          <UTooltip :text="item.ajuda" :content="{ side: 'bottom', sideOffset: 8 }" :ui="{ content: 'max-w-xs h-auto whitespace-normal py-1.5', text: 'whitespace-normal' }">
            <span>{{ item.label }}</span>
          </UTooltip>
        </template>
      </UTabs>

      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <Skills v-if="subaba === 'skills'" key="skills" :t="t" />
        <Skills v-else-if="subaba === 'manuais'" key="manuais" :t="t" tipo="manual" />

        <!-- Plugins -->
        <section v-else-if="subaba === 'plugins'" key="plugins">
          <BarraDaLista :rotulo="pl.subabas.plugins!">
            <InstaladosOuDescobrir v-model="visaoPlugins" :t="t" :instalados="nPlugins.instalados" :descobrir="nPlugins.descobrir" />
            <UInput v-model="buscaPlugin" :placeholder="pl.buscarPlugin" icon="i-lucide-search" size="sm" variant="soft" class="w-48" :aria-label="pl.buscarPlugin" />
            <template #direita>
              <UDropdownMenu :items="novosPlugins" :content="{ align: 'end' }" :ui="{ content: 'w-80' }">
                <UButton :label="pl.novoPlugin" icon="i-lucide-plus" trailing-icon="i-lucide-chevron-down" size="sm" />
              </UDropdownMenu>
            </template>
          </BarraDaLista>

          <div class="space-y-6">
            <UAlert color="info" variant="subtle" icon="i-lucide-package" :description="pl.comoFunciona" />

            <section v-for="g in gruposDePlugins" :key="g.chave" class="space-y-3">
              <div>
                <h2 class="text-sm font-semibold text-highlighted">{{ g.titulo }} <span class="font-normal text-muted">({{ g.lista.length }})</span></h2>
                <p class="text-xs text-muted">{{ g.ajuda }}</p>
              </div>
              <div class="grid grid-cols-[repeat(auto-fill,minmax(19rem,1fr))] gap-4">
                <article
                  v-for="(p, i) in g.lista"
                  :key="p.id"
                  class="relative flex flex-col rounded-lg border border-default bg-default p-4 transition hover:border-accented hover:shadow-sm animate-[entrada_300ms_ease-out_both]"
                  :style="{ animationDelay: `${i * 40}ms` }"
                >
                  <div class="flex items-start gap-3">
                    <span class="flex size-10 shrink-0 items-center justify-center rounded-lg text-white" :style="{ background: p.cor }"><UIcon :name="p.icone" class="size-5" /></span>
                    <div class="min-w-0 flex-1">
                      <h3 class="text-sm font-semibold text-highlighted">
                        <a href="#" class="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-primary" @click.prevent="abrirPlugin(p)">{{ p.nome }}</a>
                      </h3>
                      <p class="mt-0.5 flex items-center gap-1 text-xs text-muted">
                        <UIcon :name="p.origem === 'enspace' ? 'i-lucide-badge-check' : 'i-lucide-building-2'" class="size-3.5" :class="p.origem === 'enspace' ? 'text-primary' : ''" />
                        {{ p.origem === 'enspace' ? pl.porEnspace : pl.porPessoa(pessoaPorId(p.autor)?.nome ?? '') }} · {{ pl.versao(p.versao) }}
                      </p>
                    </div>
                    <UDropdownMenu :items="acoesDoPlugin(p)" :content="{ align: 'end' }">
                      <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" class="relative z-10" :aria-label="`${pl.acoes}: ${p.nome}`" />
                    </UDropdownMenu>
                  </div>
                  <p class="mt-3 line-clamp-2 text-sm text-muted">{{ p.descricao }}</p>
                  <p class="mt-2 mb-3 text-xs text-toned">{{ contagem(p) }}</p>
                  <div class="mt-auto flex items-center justify-between gap-2 border-t border-default pt-3">
                    <span v-if="p.instalado" class="flex items-center gap-1 text-xs font-medium text-success"><UIcon name="i-lucide-circle-check" class="size-3.5" />{{ pl.estaInstalado }}</span>
                    <span v-else class="text-xs text-muted">{{ pl.naoInstalado }}</span>
                    <UButton
                      v-if="!p.instalado"
                      :label="pl.instalar"
                      icon="i-lucide-download"
                      color="neutral"
                      variant="outline"
                      size="xs"
                      class="relative z-10"
                      :loading="instalando === p.id"
                      @click="instalar(p)"
                    />
                  </div>
                </article>
              </div>
            </section>

            <template v-if="!gruposDePlugins.length">
              <p v-if="buscaPlugin.trim()" class="rounded-lg bg-elevated/50 px-4 py-10 text-center text-sm text-muted">{{ pl.nenhumPlugin }}</p>
              <!-- Nada instalado: o caminho é o catálogo, como no Claude -->
              <UEmpty
                v-else-if="visaoPlugins === 'instalados'"
                icon="i-lucide-package"
                :title="pl.vazio.titulo"
                :description="pl.vazio.texto"
                variant="outline"
                size="lg"
                class="py-14"
                :ui="{ header: 'max-w-lg', actions: 'mt-2 gap-3' }"
                :actions="[{ label: pl.descobrirPlugins, icon: 'i-lucide-compass', size: 'lg', onClick: () => { visaoPlugins = 'descobrir' } }, { label: pl.novoPluginMenu.comBeni, icon: 'i-lucide-sparkles', color: 'neutral', variant: 'outline', size: 'lg', onClick: () => { comBeniAberto = true } }]"
              />
              <p v-else class="flex items-center justify-center gap-1.5 rounded-lg bg-elevated/50 px-4 py-10 text-center text-sm text-muted"><UIcon name="i-lucide-circle-check" class="size-4 text-success" />{{ pl.tudoInstalado }}</p>
            </template>
          </div>
        </section>

        <!-- Conectores -->
        <section v-else key="conectores">
          <BarraDaLista :rotulo="pl.subabas.conectores!">
            <InstaladosOuDescobrir v-model="visaoConectores" :t="t" :instalados="nConectores.instalados" :descobrir="nConectores.descobrir" />
            <UInput v-model="buscaConector" :placeholder="pl.buscarConector" icon="i-lucide-search" size="sm" variant="soft" class="w-48" :aria-label="pl.buscarConector" />
          </BarraDaLista>

          <div class="space-y-6">
            <UAlert color="info" variant="subtle" icon="i-lucide-plug" :description="pl.conectoresComoFunciona" />

            <section v-for="g in gruposDeConectores" :key="g.chave" class="space-y-3">
              <h2 class="text-sm font-semibold text-highlighted">{{ g.titulo }} <span class="font-normal text-muted">({{ g.lista.length }})</span></h2>
              <div class="grid grid-cols-[repeat(auto-fill,minmax(19rem,1fr))] gap-4">
                <article
                  v-for="(c, i) in g.lista"
                  :key="c.id"
                  class="flex flex-col rounded-lg border border-default bg-default p-4 animate-[entrada_300ms_ease-out_both]"
                  :style="{ animationDelay: `${i * 40}ms` }"
                >
                  <div class="flex items-start gap-3">
                    <span class="flex h-10 w-32 shrink-0 items-center justify-center rounded-lg border border-default bg-default px-2"><LogoDoConector :id="c.id" :nome="c.nome" :icone="c.icone" /></span>
                    <div class="min-w-0 flex-1">
                      <h3 class="text-sm font-semibold text-highlighted">{{ c.nome }}</h3>
                      <p class="mt-0.5 line-clamp-2 text-xs text-muted">{{ c.descricao }}</p>
                    </div>
                    <UDropdownMenu v-if="c.instalado" :items="acoesDoConector(c)" :content="{ align: 'end' }">
                      <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" :aria-label="`${pl.acoes}: ${c.nome}`" />
                    </UDropdownMenu>
                  </div>
                  <p class="mt-3 text-xs font-medium text-toned">{{ pl.oAgentePode }}</p>
                  <ul class="mt-1 mb-3 space-y-1">
                    <li v-for="f in c.ferramentas" :key="f.nome" class="flex items-center gap-1.5 text-sm text-default">
                      <UIcon :name="f.efeito === 'envia' ? 'i-lucide-send' : 'i-lucide-eye'" class="size-3.5 shrink-0" :class="f.efeito === 'envia' ? 'text-warning' : 'text-muted'" />
                      {{ f.nome }}
                    </li>
                  </ul>
                  <p v-if="usadoEmPlugins(c).length" class="mb-3 text-xs text-muted">{{ pl.noPlugin(usadoEmPlugins(c)) }}</p>
                  <div class="mt-auto flex items-center justify-between gap-2 border-t border-default pt-3">
                    <span v-if="c.instalado" class="flex items-center gap-1 text-xs font-medium text-success"><UIcon name="i-lucide-circle-check" class="size-3.5" />{{ pl.estaInstalado }}</span>
                    <span v-else class="text-xs text-muted">{{ pl.naoInstalado }}</span>
                    <UButton
                      v-if="c.instalado"
                      :label="pl.configurar"
                      icon="i-lucide-settings-2"
                      color="neutral"
                      variant="outline"
                      size="xs"
                    />
                    <UButton
                      v-else
                      :label="pl.instalar"
                      icon="i-lucide-download"
                      color="neutral"
                      variant="outline"
                      size="xs"
                      :loading="instalando === c.id"
                      @click="instalarConector(c)"
                    />
                  </div>
                </article>
              </div>
            </section>

            <template v-if="!gruposDeConectores.length">
              <p v-if="buscaConector.trim()" class="rounded-lg bg-elevated/50 px-4 py-10 text-center text-sm text-muted">{{ pl.nenhumConectorEncontrado }}</p>
              <UEmpty
                v-else-if="visaoConectores === 'instalados'"
                icon="i-lucide-plug"
                :title="pl.conectoresVazio.titulo"
                :description="pl.conectoresVazio.texto"
                variant="outline"
                size="lg"
                class="py-14"
                :ui="{ header: 'max-w-lg', actions: 'mt-2' }"
                :actions="[{ label: pl.descobrirConectores, icon: 'i-lucide-compass', size: 'lg', onClick: () => { visaoConectores = 'descobrir' } }]"
              />
              <p v-else class="flex items-center justify-center gap-1.5 rounded-lg bg-elevated/50 px-4 py-10 text-center text-sm text-muted"><UIcon name="i-lucide-circle-check" class="size-4 text-success" />{{ pl.todosOsConectores }}</p>
            </template>
          </div>
        </section>
      </Transition>
    </div>

    <CriarPluginComBeni v-model:open="comBeniAberto" :t="t" @criado="abrirPlugin" />
    <Importar v-model:open="importarAberto" :t="t" tipo="plugin" @importado="(p) => p && abrirPlugin(p)" />
    <DetalheDoPlugin v-model:open="detalheAberto" :t="t" :plugin="emFoco" :instalando="instalando === emFoco?.id" @instalar="instalar" @desinstalar="pedirDesinstalar" @exportar="exportarPlugin" />

    <!-- Confirmação de desinstalar -->
    <UModal :open="!!confirmarSaida" :title="pl.desinstalarTitulo(confirmarSaida?.nome ?? '')" :ui="{ content: 'max-w-lg' }" @update:open="v => { if (!v) confirmarSaida = null }">
      <template #body>
        <p class="text-sm text-default">{{ pl.desinstalarTexto(confirmarSaida ? agentesAfetados(confirmarSaida).length : 0) }}</p>
        <ul class="mt-3 space-y-1">
          <li v-for="a in (confirmarSaida ? agentesAfetados(confirmarSaida) : [])" :key="a.slug" class="flex items-center gap-1.5 text-sm text-default">
            <span class="size-2 rounded-full" :style="{ background: a.cor }" />{{ a.name }}
          </li>
        </ul>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.editor.cancelar" color="neutral" variant="subtle" @click="confirmarSaida = null" />
          <UButton :label="pl.desinstalar" icon="i-lucide-package-x" color="error" @click="desinstalar(confirmarSaida!)" />
        </div>
      </template>
    </UModal>

    <!-- Novo plugin do workspace -->
    <UModal v-model:open="novoAberto" :title="pl.novo.titulo" :description="pl.novo.texto" :ui="{ content: 'max-w-xl' }">
      <template #body>
        <div class="space-y-4">
          <UFormField :label="pl.novo.nome" required :error="tentouNovo && !novo.nome.trim() ? ' ' : false">
            <UInput v-model="novo.nome" :maxlength="64" class="w-full" autofocus />
          </UFormField>
          <UFormField :label="pl.novo.descricao">
            <UTextarea v-model="novo.descricao" :rows="2" autoresize :maxlength="300" class="w-full" />
          </UFormField>
          <UFormField :label="pl.novo.skills" :help="pl.novo.skillsAjuda" required :error="tentouNovo && !novo.skills.length ? pl.novo.semSkill : false">
            <USelectMenu v-model="novo.skills" :items="skillsDoWorkspace" value-key="value" multiple icon="i-lucide-sparkles" :placeholder="pl.novo.escolher" class="w-full" />
          </UFormField>
          <UFormField :label="pl.novo.conectores">
            <USelectMenu v-model="novo.conectores" :items="conectoresInstalados" value-key="value" multiple icon="i-lucide-plug" :placeholder="pl.novo.escolher" class="w-full" />
          </UFormField>
        </div>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.editor.cancelar" color="neutral" variant="subtle" @click="novoAberto = false" />
          <UButton :label="pl.novo.criar" icon="i-lucide-package-plus" @click="criarPlugin" />
        </div>
      </template>
    </UModal>
  </div>
</template>
