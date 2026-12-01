<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): o que vem dentro do plugin, antes de instalar ou
 * depois: skills (com o "Quando usar"), conectores e ferramentas, e os agentes
 * do workspace que já usam alguma skill dele. Gaveta estreita, 1 coluna.
 */
import type { Textos } from './textos'
import LogoDoConector from './_LogoDoConector.vue'
import { pessoaPorId } from './mocks'
import type { Plugin } from './plugins'
import { ferramentaPorSlug } from './catalogo'
import { formatarData, useAgentes, useConectores, useManuais, useSkills, useTela } from './estado'
import { skillDoManual } from './plugins'

const props = defineProps<{ t: Textos, plugin: Plugin | null, instalando?: boolean }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ instalar: [p: Plugin], desinstalar: [p: Plugin], exportar: [p: Plugin] }>()
const pl = computed(() => props.t.plugins)
const skills = useSkills()
const manuais = useManuais()
const conectores = useConectores()
const agentes = useAgentes()
const idioma = useIdioma()

const skillsDoPlugin = computed(() => {
  const p = props.plugin
  if (!p) return []
  const lista = [...skills.value, ...manuais.value.map(skillDoManual)]
  return p.skills.map(id => lista.find(k => k.id === id)).filter(Boolean) as ReturnType<typeof skillDoManual>[]
})
const conectoresDoPlugin = computed(() => conectores.value.filter(c => props.plugin?.conectores.includes(c.id)))
const ferramentasDoPlugin = computed(() => (props.plugin?.ferramentas ?? []).map(s => ({ slug: s, nome: props.t.ferramentas.nomes[s] ?? s, f: ferramentaPorSlug(s) })))
const quemUsa = computed(() => agentes.value.filter(a => a.skills.some(id => props.plugin?.skills.includes(id))))
/* Cada agente abre o cadastro dele, na aba Skills, como no "Usada por" da lista de skills. */
const tela = useTela()
function abrirAgente(slug: string) {
  aberto.value = false
  tela.value.editando = slug
  tela.value.abaDoEditor = 'skills'
  tela.value.editorAberto = true
}
</script>

<template>
  <USlideover v-model:open="aberto" side="right" :ui="{ content: 'w-[95vw] max-w-3xl' }">
    <template #header>
      <div v-if="plugin" class="flex min-w-0 flex-1 items-center gap-3">
        <span class="flex size-11 shrink-0 items-center justify-center rounded-lg text-white" :style="{ background: plugin.cor }"><UIcon :name="plugin.icone" class="size-5.5" /></span>
        <div class="min-w-0 flex-1">
          <h2 class="truncate text-lg font-semibold text-highlighted">{{ plugin.nome }}</h2>
          <p class="flex items-center gap-1 text-xs text-muted">
            <UIcon :name="plugin.origem === 'enspace' ? 'i-lucide-badge-check' : 'i-lucide-building-2'" class="size-3.5" :class="plugin.origem === 'enspace' ? 'text-primary' : ''" />
            {{ plugin.origem === 'enspace' ? pl.porEnspace : pl.porPessoa(pessoaPorId(plugin.autor)?.nome ?? '') }} · {{ pl.versao(plugin.versao) }} · {{ pl.atualizado(formatarData(plugin.atualizadoEm, idioma)) }}
          </p>
        </div>
        <UButton icon="i-lucide-x" color="neutral" variant="ghost" :aria-label="pl.fechar" @click="aberto = false" />
      </div>
    </template>

    <template #body>
      <div v-if="plugin" class="space-y-7">
        <p class="text-sm text-default">{{ plugin.descricao }}</p>

        <section v-if="skillsDoPlugin.length" class="space-y-2">
          <h3 class="flex items-center gap-2 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-sparkles" class="size-4 text-muted" />{{ pl.nSkills(skillsDoPlugin.length) }}</h3>
          <ul class="divide-y divide-default rounded-lg border border-default">
            <li v-for="k in skillsDoPlugin" :key="k.id" class="flex items-start gap-3 px-3 py-2.5">
              <UIcon :name="k.icone" class="mt-0.5 size-4 shrink-0" :class="k.tipo === 'manual' ? 'text-warning' : 'text-primary'" />
              <div class="min-w-0 flex-1">
                <p class="text-sm font-medium text-highlighted">{{ k.nome }}</p>
                <p class="text-xs text-muted">{{ k.quandoUsar }}</p>
              </div>
              <UBadge :label="pl.skills.tipos[k.tipo]" :color="k.tipo === 'manual' ? 'warning' : 'neutral'" variant="subtle" size="sm" />
            </li>
          </ul>
        </section>

        <section v-if="conectoresDoPlugin.length" class="space-y-2">
          <h3 class="flex items-center gap-2 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-plug" class="size-4 text-muted" />{{ pl.nConectores(conectoresDoPlugin.length) }}</h3>
          <ul class="divide-y divide-default rounded-lg border border-default">
            <li v-for="c in conectoresDoPlugin" :key="c.id" class="flex items-center gap-3 px-3 py-2.5">
              <LogoDoConector :id="c.id" :nome="c.nome" :icone="c.icone" tamanho="sm" />
              <span class="min-w-0 flex-1 text-sm text-highlighted">{{ c.nome }}</span>
              <UBadge v-if="c.instalado" :label="pl.estaInstalado" icon="i-lucide-circle-check" color="success" variant="subtle" size="sm" />
              <UBadge v-else :label="pl.precisaInstalar" color="neutral" variant="outline" size="sm" />
            </li>
          </ul>
          <p class="text-xs text-muted">{{ pl.conectorDoPluginAjuda }}</p>
        </section>

        <section v-if="ferramentasDoPlugin.length" class="space-y-2">
          <h3 class="flex items-center gap-2 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-wrench" class="size-4 text-muted" />{{ pl.nFerramentas(ferramentasDoPlugin.length) }}</h3>
          <div class="flex flex-wrap gap-1.5">
            <UBadge v-for="x in ferramentasDoPlugin" :key="x.slug" :label="x.nome" color="neutral" variant="soft" size="md" />
          </div>
        </section>

        <section class="space-y-2">
          <h3 class="flex items-center gap-2 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-bot" class="size-4 text-muted" />{{ pl.quemUsa }}</h3>
          <ul v-if="quemUsa.length" class="-mx-2">
            <li v-for="a in quemUsa" :key="a.slug">
              <button
                type="button"
                class="group flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-default transition-colors duration-150 hover:bg-elevated focus-visible:bg-elevated focus-visible:outline-none"
                :aria-label="t.plugins.skills.abrirAgente(a.name)"
                @click="abrirAgente(a.slug)"
              >
                <span class="size-2 shrink-0 rounded-full" :style="{ background: a.cor }" />
                <span class="min-w-0 flex-1 truncate">{{ a.name }}</span>
                <UIcon name="i-lucide-arrow-up-right" class="size-3.5 shrink-0 text-dimmed transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-default" />
              </button>
            </li>
          </ul>
          <p v-else class="text-sm text-dimmed">{{ pl.ninguemUsa }}</p>
        </section>
      </div>
    </template>

    <template #footer>
      <div v-if="plugin" class="flex w-full items-center justify-end gap-2">
        <span v-if="plugin.instalado" class="mr-auto flex items-center gap-1 text-sm font-medium text-success"><UIcon name="i-lucide-circle-check" class="size-4" />{{ pl.estaInstalado }}</span>
        <UButton :label="pl.fechar" color="neutral" variant="subtle" @click="aberto = false" />
        <UButton v-if="plugin.origem === 'workspace'" :label="pl.exportar" icon="i-lucide-download" color="neutral" variant="outline" @click="emit('exportar', plugin)" />
        <UButton v-if="plugin.instalado" :label="pl.desinstalar" icon="i-lucide-package-x" color="error" variant="outline" @click="aberto = false; emit('desinstalar', plugin)" />
        <UButton v-else :label="pl.instalar" icon="i-lucide-download" :loading="instalando" @click="emit('instalar', plugin)" />
      </div>
    </template>
  </USlideover>
</template>
