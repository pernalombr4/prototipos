<script setup lang="ts">
/**
 * Cartão de app do catálogo.
 *
 * Cópia do `SettingsIntegrationsAppCard.vue` (en-space@develop 23ba274c0): mesmo
 * UCard, logo h-10, selo à direita, nome, descrição em 3 linhas e 1 botão
 * outline no rodapé com seta.
 *
 * PROPOSTA, só para o tipo 'conector':
 * - sem o selo Instalada ou Não instalada (o conector não se instala aqui, como o Word Plugin);
 * - a linha "Compatível com", no mesmo estilo da linha de credenciais do cartão de assinatura;
 * - o botão "Ver conector";
 * - o selo "Em breve" e o "sem logo" (ícone neutro de tomada no lugar do logo, o nome fica só no título),
 *   estados do andaime para as perguntas P3 e P2 do card.
 */
import type { Integracao } from './mocks'
import { ehConector, tipoDoApp } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  integracao: Integracao
  instalada: boolean
  escuro: boolean
  emBreve?: boolean
  soNome?: boolean
}>()

defineEmits<{ abrir: [] }>()

const tipo = computed(() => tipoDoApp(props.integracao))
const conector = computed(() => ehConector(props.integracao.slug) ? props.t.conectores[props.integracao.slug] : null)
const descricao = computed(() => conector.value?.descricao ?? props.t.apps[props.integracao.slug as keyof Textos['apps']])

const acao = computed(() => {
  if (tipo.value === 'conector')
    return { rotulo: props.t.acoes.verConector, icone: 'i-lucide-eye' }
  if (tipo.value === 'plugin')
    return { rotulo: props.t.acoes.utilizarPlugin, icone: 'i-lucide-download' }
  return props.instalada
    ? { rotulo: props.t.acoes.gerenciar, icone: 'i-lucide-settings-2' }
    : { rotulo: props.t.acoes.instalar, icone: 'i-lucide-plus' }
})
</script>

<template>
  <UCard :ui="{ root: 'flex flex-col', body: 'flex-1 space-y-3', footer: 'flex justify-end' }">
    <div class="flex items-start justify-between gap-2">
      <span v-if="soNome" class="flex size-10 items-center justify-center rounded-md bg-elevated" role="img" :aria-label="integracao.name">
        <UIcon name="i-lucide-plug" class="size-5 text-muted" />
      </span>
      <img v-else :src="escuro ? integracao.logo.escuro : integracao.logo.claro" :alt="integracao.name" class="h-10 max-w-36 object-contain object-left">
      <div class="flex shrink-0 flex-wrap justify-end gap-1.5">
        <UBadge
          v-if="tipo === 'conector' && emBreve"
          :label="t.status.emBreve"
          icon="i-lucide-clock"
          color="neutral"
          variant="subtle"
        />
        <UBadge
          v-if="tipo === 'instalavel'"
          :label="instalada ? t.status.instalada : t.status.naoInstalada"
          :icon="instalada ? 'i-lucide-circle-check' : 'i-lucide-circle-dashed'"
          :color="instalada ? 'success' : 'neutral'"
          variant="subtle"
        />
      </div>
    </div>

    <div class="space-y-1">
      <div class="font-semibold">
        {{ integracao.name }}
      </div>
      <p class="line-clamp-3 text-sm text-muted">
        {{ descricao }}
      </p>
      <p v-if="conector" class="flex items-center gap-1 text-xs text-dimmed">
        <UIcon name="i-lucide-plug" class="size-3.5 shrink-0" />
        <span>{{ t.compativelCom }}: {{ conector.compativel }}</span>
      </p>
    </div>

    <template #footer>
      <UButton
        :label="acao.rotulo"
        :icon="acao.icone"
        trailing-icon="i-lucide-arrow-right"
        color="neutral"
        variant="outline"
        @click="$emit('abrir')"
      />
    </template>
  </UCard>
</template>
