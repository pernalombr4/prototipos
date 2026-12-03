<script setup lang="ts">
/**
 * NOVO. A cadeia das regras da flag: os 3 níveis na ordem em que o valor se decide (ambiente,
 * workspace da lista, usuário), cada um com o que vale nele, e a frase do resultado embaixo.
 * O nível que não muda a flag fica apagado. Atualiza enquanto o formulário muda, antes de salvar.
 * O cartão do ambiente diz de onde vem o valor: do admin de ambientes, acima do en-admin.
 */
import type { Textos } from './textos'
import type { Flag } from './mocks'
import { ICONES_DOS_NIVEIS, resumoDaRegra } from './apoio'

const props = defineProps<{
  t: Textos
  regra: Pick<Flag, 'ambiente' | 'porWorkspace' | 'porUsuario' | 'default_value'>
  ligados: number
  desligados: number
}>()

const passos = computed(() => {
  const t = props.t
  const r = props.regra
  const vazia = !props.ligados && !props.desligados
  return [
    {
      chave: 'ambiente' as const, usa: true,
      valor: r.ambiente ? t.ambiente.on : t.ambiente.off,
      cor: r.ambiente ? 'text-success' : 'text-muted',
    },
    {
      chave: 'workspace' as const, usa: r.porWorkspace,
      valor: r.porWorkspace ? (vazia ? t.regras.listaVazia : t.regras.lista(props.ligados, props.desligados)) : t.regras.naoMuda,
      cor: 'text-toned',
    },
    {
      chave: 'usuario' as const, usa: r.porUsuario,
      valor: r.porUsuario ? `${t.regras.escolhe}. ${r.default_value ? t.inicial.on : t.inicial.off}` : t.regras.naoMuda,
      cor: 'text-toned',
    },
  ]
})

const resumo = computed(() => resumoDaRegra(props.t, props.regra, props.ligados, props.desligados))
</script>

<template>
  <div class="space-y-3 rounded-lg border border-default bg-elevated/40 p-3">
    <ol class="flex flex-col gap-2 sm:flex-row sm:items-stretch">
      <template v-for="(p, i) in passos" :key="p.chave">
        <li
          v-if="i"
          class="hidden items-center justify-center text-dimmed sm:flex"
          aria-hidden="true"
        >
          <UIcon name="i-lucide-chevron-right" class="size-4" />
        </li>
        <li
          class="flex min-w-0 flex-1 basis-0 items-start gap-2 rounded-md border p-2.5 transition-all duration-200"
          :class="p.usa ? 'border-primary/40 bg-default' : 'border-dashed border-default bg-transparent opacity-60'"
        >
          <UIcon :name="ICONES_DOS_NIVEIS[p.chave]" class="mt-0.5 size-4 shrink-0" :class="p.usa ? 'text-primary' : 'text-dimmed'" />
          <div class="min-w-0">
            <p class="text-xs font-medium uppercase tracking-wide text-muted">
              {{ i + 1 }}. {{ t.niveis.curto[p.chave] }}
            </p>
            <p class="text-sm font-medium" :class="p.usa ? p.cor : 'text-dimmed'">
              {{ p.valor }}
            </p>
            <p v-if="p.chave === 'ambiente'" class="mt-0.5 flex items-center gap-1 text-xs text-muted">
              <UIcon name="i-lucide-lock" class="size-3" />
              {{ t.ambiente.origem }}
            </p>
          </div>
        </li>
      </template>
    </ol>
    <p class="flex gap-2 text-sm text-highlighted" aria-live="polite">
      <UIcon name="i-lucide-equal" class="mt-0.5 size-4 shrink-0 text-primary" />
      <span><span class="font-semibold">{{ t.regras.resultado }}:</span> {{ resumo }}</span>
    </p>
    <p class="flex gap-2 text-xs text-muted">
      <UIcon name="i-lucide-info" class="mt-0.5 size-3.5 shrink-0" />
      <span>{{ t.niveis.ajuda }}</span>
    </p>
  </div>
</template>
