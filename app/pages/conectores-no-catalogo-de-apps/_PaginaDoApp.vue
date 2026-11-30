<script setup lang="ts">
/**
 * Página de uma integração do catálogo (`/settings/integrations/<slug>`).
 *
 * Cópia do `SettingsIntegrationsAppPage.vue` (en-space@develop 23ba274c0): link
 * "Integrações" com seta, cartão com logo h-12, selo e nome; 1 botão no topo à
 * direita; cartão "Sobre" com a descrição inteira, quebra de linha preservada.
 *
 * PROPOSTA, só para o conector:
 * - o botão "Abrir conector" no lugar de "Instalar integração", com o ícone de
 *   link externo; ele abre o endereço numa aba nova e a aba do ENSPACE fica aqui;
 * - nenhum formulário de instalação, nenhum selo de instalação (RF008);
 * - a linha "Compatível com" abaixo da descrição, no estilo da linha do cartão;
 * - o aviso neutro de que o conector se instala e se configura no site dele (RN001);
 * - estado "Em breve" (P3): selo, botão desligado e aviso neutro.
 *
 * Rodada 2: no HubSpot, no QuickBooks e no Salesforce, "Abrir conector" leva o
 * endereço do ambiente de onde a pessoa saiu (be.enspace.io ou o dedicado), para a
 * tela do conector já vir com "Onde fica o seu ENSPACE" preenchido (tarefa 1). No
 * protótipo, a aba nova abre a maquete da tela do conector; o ENCOURT abre o site
 * dele, que já aceita a instância do ENSPACE pela documentação.
 */
import type { Integracao } from './mocks'
import { conectoresQuePodemFicarParaDepois, ehConector, instaladas, tipoDoApp } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  integracao: Integracao
  escuro: boolean
  emBreve: boolean
  soNome: boolean
  /** Endereço do ambiente do workspace, como be.enspace.io. */
  ambiente: string
}>()

const emit = defineEmits<{ voltar: [] }>()
const toast = useToast()

const tipo = computed(() => tipoDoApp(props.integracao))
const conector = computed(() => ehConector(props.integracao.slug) ? props.t.conectores[props.integracao.slug] : null)
const descricao = computed(() => conector.value?.descricao ?? props.t.apps[props.integracao.slug as keyof Textos['apps']])
const instalada = computed(() => instaladas.includes(props.integracao.id))
const ficaParaDepois = computed(() => props.emBreve && conectoresQuePodemFicarParaDepois.includes(props.integracao.slug as never))
const mostraSoNome = computed(() => props.soNome && conectoresQuePodemFicarParaDepois.includes(props.integracao.slug as never))

/* Conectores com a tela da tarefa 1: no protótipo, a maquete; no produto, o endereço do conector com o ambiente. */
const comTelaDoConector = ['hubspot', 'quickbooks', 'salesforce']
const rota = useRoute()
const roteador = useRouter()
const destino = computed(() => comTelaDoConector.includes(props.integracao.slug)
  ? roteador.resolve({ path: rota.path, query: { conector: props.integracao.slug, ambiente: props.ambiente } }).href
  : props.integracao.external_url)

function maquete(texto: string) {
  toast.add({ title: texto, icon: 'i-lucide-info', color: 'neutral' })
}
</script>

<template>
  <div class="space-y-4">
    <UButton
      :label="t.pagina.voltar"
      icon="i-lucide-arrow-left"
      color="neutral"
      variant="link"
      size="sm"
      class="px-0"
      @click="emit('voltar')"
    />

    <UCard class="animate-[entrada_.3s_ease-out_both]">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div class="min-w-0 flex-1 space-y-3">
          <div class="flex flex-wrap items-center gap-3">
            <span v-if="mostraSoNome" class="flex size-12 items-center justify-center rounded-md bg-elevated" role="img" :aria-label="integracao.name">
              <UIcon name="i-lucide-plug" class="size-6 text-muted" />
            </span>
            <img v-else :src="escuro ? integracao.logo.escuro : integracao.logo.claro" :alt="integracao.name" class="h-12 max-w-44 object-contain object-left">
            <UBadge v-if="ficaParaDepois" :label="t.status.emBreve" icon="i-lucide-clock" color="neutral" variant="subtle" />
            <UBadge
              v-if="tipo === 'instalavel'"
              :label="instalada ? t.status.instalada : t.status.naoInstalada"
              :icon="instalada ? 'i-lucide-circle-check' : 'i-lucide-circle-dashed'"
              :color="instalada ? 'success' : 'neutral'"
              variant="subtle"
            />
          </div>
          <h1 class="text-xl font-bold text-highlighted">
            {{ integracao.name }}
          </h1>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <!-- PROPOSTA: a ação do conector -->
          <UTooltip v-if="tipo === 'conector'" :text="ficaParaDepois ? undefined : t.pagina.abreEmNovaAba" :disabled="ficaParaDepois">
            <UButton
              :label="t.acoes.abrirConector"
              :aria-label="`${t.acoes.abrirConector} (${t.pagina.abreEmNovaAba})`"
              trailing-icon="i-lucide-external-link"
              :to="ficaParaDepois ? undefined : destino"
              target="_blank"
              external
              :disabled="ficaParaDepois"
            />
          </UTooltip>
          <!-- Cópia: o Word Plugin baixa o manifesto; os outros instalam -->
          <UButton
            v-else-if="tipo === 'plugin'"
            :label="t.acoes.baixarManifesto"
            icon="i-lucide-download"
            @click="maquete(t.maquete.manifesto)"
          />
          <UButton
            v-else
            :label="t.acoes.instalarIntegracao"
            icon="i-lucide-plus"
            @click="maquete(t.maquete.instalar)"
          />
        </div>
      </div>
    </UCard>

    <!-- PROPOSTA: onde o conector se configura (RN001), no lugar do aviso de permissão das outras integrações -->
    <UAlert
      v-if="tipo === 'conector'"
      color="neutral"
      variant="subtle"
      :icon="ficaParaDepois ? 'i-lucide-clock' : 'i-lucide-info'"
      :description="ficaParaDepois ? t.pagina.emBreve : t.pagina.ondeConfigura"
    />

    <UCard class="animate-[entrada_.3s_ease-out_both] [animation-delay:60ms]">
      <template #header>
        <span class="font-semibold">{{ t.pagina.sobre }}</span>
      </template>
      <p class="whitespace-pre-line text-sm leading-relaxed text-muted">
        {{ descricao }}
      </p>
      <p v-if="conector" class="mt-3 flex items-center gap-1 text-xs text-dimmed">
        <UIcon name="i-lucide-plug" class="size-3.5 shrink-0" />
        <span>{{ t.compativelCom }}: {{ conector.compativel }}</span>
      </p>
    </UCard>
  </div>
</template>
