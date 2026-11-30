<script setup lang="ts">
/**
 * Configurações › Integrações › Apps.
 *
 * Cópia do `SettingsIntegrationsCatalog.vue` (en-space@develop 23ba274c0): título,
 * descrição, "Como funciona" e "Credenciais cadastradas" no topo; a seção
 * "Assinatura eletrônica" primeiro; depois 1 seção por categoria do bootstrap,
 * ordenada pelo nome traduzido; grade de 1, 2 e 3 colunas; esqueleto de 6
 * cartões; aviso de erro com "Tentar novamente".
 *
 * PROPOSTA (rodada 2): 2 abas abaixo do título, "Integrações" e "Conectores", cada
 * uma com a contagem. A aba Integrações é a tela do develop sem mudança; a aba
 * Conectores tem 1 linha que explica onde eles se instalam e os 4 cartões. Na
 * rodada 1, Conectores era mais uma categoria, misturada às nativas.
 */
import type { Integracao } from './mocks'
import { conectoresQuePodemFicarParaDepois, ehConector, instaladas, integracoes, provedores } from './mocks'
import type { Textos } from './textos'
import CardDoApp from './_CardDoApp.vue'
import CardDoProvedor from './_CardDoProvedor.vue'

const props = defineProps<{
  t: Textos
  escuro: boolean
  estado: 'normal' | 'carregando' | 'erro'
  emBreve: boolean
  soNome: boolean
}>()

const emit = defineEmits<{ abrir: [slug: string], provedor: [], tentar: [] }>()
const aba = defineModel<'integracoes' | 'conectores'>('aba', { default: 'integracoes' })

const nativas = integracoes.filter(i => !ehConector(i.slug))
const conectores = integracoes.filter(i => ehConector(i.slug))

const abas = computed(() => [
  { label: props.t.abas.integracoes, value: 'integracoes', icon: 'i-lucide-blocks', badge: { label: String(provedores.length + nativas.length), color: 'neutral' as const, variant: 'subtle' as const } },
  { label: props.t.abas.conectores, value: 'conectores', icon: 'i-lucide-plug', badge: { label: String(conectores.length), color: 'neutral' as const, variant: 'subtle' as const } },
])

const grupos = computed(() => {
  const mapa = new Map<string, Integracao[]>()
  for (const i of nativas)
    mapa.set(i.category, [...(mapa.get(i.category) ?? []), i])
  return [...mapa]
    .map(([categoria, itens]) => ({ categoria, rotulo: props.t.categorias[categoria as keyof Textos['categorias']], itens }))
    .sort((a, b) => a.rotulo.localeCompare(b.rotulo, props.t.locale))
})

function ficaParaDepois(slug: string) {
  return props.emBreve && ehConector(slug) && conectoresQuePodemFicarParaDepois.includes(slug)
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div class="space-y-1">
        <h1 class="text-xl font-bold text-highlighted">
          {{ t.catalogo.titulo }}
        </h1>
        <p class="text-sm text-muted">
          {{ t.catalogo.descricao }}
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <UButton :label="t.catalogo.comoFunciona" icon="i-lucide-circle-help" color="neutral" variant="ghost" />
        <UButton
          :label="t.catalogo.credenciais"
          icon="i-lucide-key-round"
          trailing-icon="i-lucide-arrow-right"
          color="neutral"
          variant="outline"
        />
      </div>
    </div>

    <UAlert
      v-if="estado === 'erro'"
      color="error"
      variant="subtle"
      icon="i-lucide-triangle-alert"
      :title="t.catalogo.erroCarregar"
      :description="t.catalogo.erroDetalhe"
      :actions="[{ label: t.catalogo.tentarNovamente, color: 'error', variant: 'outline', onClick: () => emit('tentar') }]"
    />

    <div v-if="estado === 'carregando'" class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <USkeleton v-for="n in 6" :key="n" class="h-56 w-full" />
    </div>

    <!-- PROPOSTA: as 2 abas -->
    <UTabs
      v-if="estado !== 'erro'"
      v-model="aba"
      :items="abas"
      :content="false"
      variant="link"
      class="w-full"
    />

    <template v-if="estado === 'normal' && aba === 'integracoes'">
      <section class="space-y-4">
        <USeparator :label="t.catalogo.assinatura" :ui="{ label: 'text-base font-semibold' }" />
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <CardDoProvedor v-for="p in provedores" :key="p.slug" :t="t" :provedor="p" :escuro="escuro" @gerenciar="emit('provedor')" />
        </div>
      </section>

      <section
        v-for="g in grupos"
        :id="`categoria-${g.categoria}`"
        :key="g.categoria"
        class="scroll-mt-4 space-y-4"
      >
        <USeparator :label="g.rotulo" :ui="{ label: 'text-base font-semibold' }" />
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <CardDoApp
            v-for="i in g.itens"
            :key="i.slug"
            :t="t"
            :integracao="i"
            :instalada="instaladas.includes(i.id)"
            :escuro="escuro"
            @abrir="emit('abrir', i.slug)"
          />
        </div>
      </section>
    </template>

    <!-- PROPOSTA: a aba Conectores -->
    <section v-else-if="estado === 'normal' && aba === 'conectores'" id="area-conectores" class="space-y-4">
      <p class="flex items-start gap-2 text-sm text-muted">
        <UIcon name="i-lucide-info" class="mt-0.5 size-4 shrink-0" />
        <span>{{ t.areaConectores }}</span>
      </p>
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <CardDoApp
          v-for="(i, n) in conectores"
          :key="i.slug"
          :t="t"
          :integracao="i"
          :instalada="false"
          :escuro="escuro"
          :em-breve="ficaParaDepois(i.slug)"
          :so-nome="soNome && conectoresQuePodemFicarParaDepois.includes(i.slug as never)"
          class="animate-[entrada_.35s_ease-out_both]"
          :style="{ animationDelay: `${n * 60}ms` }"
          @abrir="emit('abrir', i.slug)"
        />
      </div>
    </section>
  </div>
</template>
