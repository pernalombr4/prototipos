<script setup lang="ts">
/**
 * NOVO (rodada 5). A trilha do lançamento da flag, em marcos com data, na ordem do tempo:
 * - lançamento e teste com usuários: liga no ambiente, sai do código;
 * - mudança que exige ação: aviso ao cliente, liga no ambiente, obrigatória, sai do código, com os 3
 *   meses da trilha (opcional, ligada com opção de desligar, obrigatória);
 * - operação: só liga no ambiente; ela fica no código.
 * O marco que já passou leva o visto; o primeiro que falta fica em destaque; o prazo de sair do código
 * vencido fica em amarelo. Atualiza enquanto o formulário muda, antes de salvar.
 * A data de ligar no ambiente vem do admin de ambientes (só leitura).
 */
import type { Textos } from './textos'
import type { TipoDaFlag } from './mocks'
import { data } from './apoio'
import { hoje } from './estado'

const props = defineProps<{
  t: Textos
  tipo: TipoDaFlag
  aviso: string | null
  liga: string | null
  obrigatoria: string | null
  sai: string | null
  fora: string | null
}>()

interface Marco { chave: string, titulo: string, dia: string | null }

const marcos = computed<Marco[]>(() => {
  const l = props.t.datas.linha
  const liga: Marco = { chave: 'liga', titulo: l.liga, dia: props.liga }
  const sai: Marco = { chave: 'sai', titulo: l.sai, dia: props.fora ?? props.sai }
  if (props.tipo === 'operacao') return [liga]
  if (props.tipo !== 'exigeAcao') return [liga, sai]
  return [
    { chave: 'aviso', titulo: l.aviso, dia: props.aviso },
    liga,
    { chave: 'obrigatoria', titulo: l.obrigatoria, dia: props.obrigatoria },
    sai,
  ]
})

const dia = hoje()
const proximo = computed(() => marcos.value.findIndex(m => !m.dia || m.dia >= dia))

function estado(m: Marco, i: number) {
  if (m.chave === 'sai' && props.fora) return 'feito'
  if (m.chave === 'sai' && m.dia && m.dia < dia) return 'vencido'
  if (m.dia && m.dia < dia) return 'feito'
  return i === proximo.value ? 'proximo' : 'futuro'
}

/* Rodada 8: 1 linha de texto, sem cartões. A cor marca o estado; o visto, o que passou. */
const estilo = {
  feito: { texto: 'text-muted', icone: 'i-lucide-circle-check' },
  proximo: { texto: 'font-medium text-highlighted', icone: '' },
  futuro: { texto: 'text-toned', icone: '' },
  vencido: { texto: 'font-medium text-warning', icone: 'i-lucide-triangle-alert' },
} as const
</script>

<template>
  <div class="space-y-1 text-sm">
    <ol class="flex flex-wrap items-center gap-x-1.5 gap-y-1">
      <li class="text-muted">
        {{ t.datas.linha.titulo }}:
      </li>
      <template v-for="(m, i) in marcos" :key="m.chave">
        <li v-if="i" class="text-dimmed" aria-hidden="true">
          <UIcon name="i-lucide-chevron-right" class="size-3.5 align-middle" />
        </li>
        <li class="inline-flex items-center gap-1" :class="estilo[estado(m, i)].texto">
          <UIcon v-if="estilo[estado(m, i)].icone" :name="estilo[estado(m, i)].icone" class="size-3.5 shrink-0" />
          {{ m.titulo }} {{ m.dia ? data(`${m.dia}T12:00`, t.locale) : t.datas.linha.semData.toLowerCase() }}
        </li>
      </template>
    </ol>
    <p v-if="tipo === 'operacao'" class="text-xs text-muted">
      {{ t.datas.operacao }}
    </p>
  </div>
</template>
