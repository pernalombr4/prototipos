<script setup lang="ts">
/**
 * PROPOSTA. Seletor de campo da regra, navegando pela relação:
 * Item ligado › Chamados › Cliente › Tier. É um `UDropdownMenu` com
 * submenus, montado a partir da trilha de cada campo.
 *
 * No produto, o seletor que já navega por relação é a árvore de variáveis do
 * Spaceflow. A condicional de campo (formulários) lista só os campos da
 * categoria e do subformulário, sem relação. Ver DECISOES.md.
 */
import type { DropdownMenuItem } from '@nuxt/ui'
import type { CampoDaRegra } from './mocksPontos'
import type { Textos } from './textosPontos'
import { caminho, segmento } from './rotulos'

const props = defineProps<{
  t: Textos
  campos: CampoDaRegra[]
  modelValue: string | null
  /** Trilha do campo que sumiu, para mostrar a regra inválida. */
  caminhoSalvo?: string[]
  desabilitado?: boolean
}>()
const emit = defineEmits<{ 'update:modelValue': [chave: string] }>()

const icones: Record<string, string> = { opcao: 'i-lucide-list', numero: 'i-lucide-hash', membro: 'i-lucide-user', data: 'i-lucide-calendar' }

function montar(campos: CampoDaRegra[], nivel: number): DropdownMenuItem[] {
  const folhas = campos.filter(c => c.caminho.length === nivel + 1)
  const grupos = new Map<string, CampoDaRegra[]>()
  for (const c of campos.filter(c => c.caminho.length > nivel + 1)) {
    const k = c.caminho[nivel]!
    grupos.set(k, [...(grupos.get(k) ?? []), c])
  }
  return [
    ...[...grupos.entries()].map(([k, filhos]) => ({
      label: segmento(k, props.t),
      icon: nivel === 0 ? (k === '@tarefa' ? 'i-lucide-clipboard-check' : 'i-lucide-link') : 'i-lucide-folder-tree',
      children: montar(filhos, nivel + 1),
    })),
    ...folhas.map(c => ({
      label: segmento(c.caminho[nivel]!, props.t),
      icon: icones[c.tipo],
      type: 'checkbox' as const,
      checked: c.chave === props.modelValue,
      onSelect: () => emit('update:modelValue', c.chave),
    })),
  ]
}

const itens = computed(() => montar(props.campos, 0))
const atual = computed(() => props.campos.find(c => c.chave === props.modelValue))
/** Campo do item: "Chamados › Cliente › Tier" (a categoria já diz de onde vem). Campo da tarefa: "Tarefa › Prioridade". */
const curto = (c: string[]) => caminho(c[0] === '@tarefa' ? c : c.slice(1), props.t)
const rotulo = computed(() => atual.value ? curto(atual.value.caminho) : props.caminhoSalvo ? curto(props.caminhoSalvo) : props.t.regras.selecionarCampo)
</script>

<template>
  <UDropdownMenu :items="itens" :disabled="desabilitado" :content="{ align: 'start' }" :ui="{ content: 'min-w-56' }">
    <UButton
      :label="rotulo"
      :icon="atual ? icones[atual.tipo] : caminhoSalvo ? 'i-lucide-triangle-alert' : 'i-lucide-text-cursor-input'"
      trailing-icon="i-lucide-chevron-down"
      :color="caminhoSalvo && !atual ? 'error' : 'neutral'"
      variant="outline"
      size="sm"
      block
      :disabled="desabilitado"
      :class="[!atual && !caminhoSalvo ? 'text-dimmed' : '', caminhoSalvo && !atual ? 'line-through' : '']"
      :ui="{ base: 'justify-between', label: 'truncate' }"
      :aria-label="`${t.regras.campo}: ${rotulo}`"
    />
  </UDropdownMenu>
</template>
