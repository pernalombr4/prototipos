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

interface Marco { chave: string, icone: string, titulo: string, dia: string | null, sub?: string, trava?: boolean }

const marcos = computed<Marco[]>(() => {
  const l = props.t.datas.linha
  const liga: Marco = { chave: 'liga', icone: 'i-lucide-globe', titulo: l.liga, dia: props.liga, trava: true }
  const sai: Marco = { chave: 'sai', icone: 'i-lucide-scissors', titulo: l.sai, dia: props.fora ?? props.sai }
  if (props.tipo === 'operacao') return [liga]
  if (props.tipo !== 'exigeAcao') return [liga, sai]
  return [
    { chave: 'aviso', icone: 'i-lucide-megaphone', titulo: l.aviso, dia: props.aviso, sub: l.meses[0] },
    { ...liga, sub: l.meses[1] },
    { chave: 'obrigatoria', icone: 'i-lucide-triangle-alert', titulo: l.obrigatoria, dia: props.obrigatoria, sub: l.meses[2] },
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

const estilo = {
  feito: { card: 'border-default bg-elevated/40', icone: 'text-muted', texto: 'text-toned' },
  proximo: { card: 'border-primary/50 bg-default', icone: 'text-primary', texto: 'text-highlighted' },
  futuro: { card: 'border-dashed border-default bg-default', icone: 'text-dimmed', texto: 'text-toned' },
  vencido: { card: 'border-warning/60 bg-warning/5', icone: 'text-warning', texto: 'text-warning' },
} as const
</script>

<template>
  <div class="space-y-2 rounded-lg border border-default bg-elevated/40 p-3">
    <ol class="flex flex-col gap-2 sm:flex-row sm:items-stretch">
      <template v-for="(m, i) in marcos" :key="m.chave">
        <li v-if="i" class="hidden items-center justify-center text-dimmed sm:flex" aria-hidden="true">
          <UIcon name="i-lucide-chevron-right" class="size-4" />
        </li>
        <li
          class="flex min-w-0 flex-1 basis-0 items-start gap-2 rounded-md border p-2.5 transition-all duration-200"
          :class="estilo[estado(m, i)].card"
        >
          <UIcon
            :name="estado(m, i) === 'feito' ? 'i-lucide-circle-check' : m.icone"
            class="mt-0.5 size-4 shrink-0"
            :class="estilo[estado(m, i)].icone"
          />
          <div class="min-w-0">
            <p class="text-xs font-medium uppercase tracking-wide text-muted">
              {{ m.titulo }}
            </p>
            <p class="text-sm font-medium" :class="estilo[estado(m, i)].texto">
              {{ m.dia ? data(`${m.dia}T12:00`, t.locale) : t.datas.linha.semData }}
            </p>
            <p v-if="m.sub" class="mt-0.5 text-xs text-muted">
              {{ m.sub }}
            </p>
            <p v-if="m.trava" class="mt-0.5 flex items-center gap-1 text-xs text-muted">
              <UIcon name="i-lucide-lock" class="size-3" />
              {{ t.ambiente.origem }}
            </p>
          </div>
        </li>
      </template>
    </ol>
    <p v-if="tipo === 'operacao'" class="flex gap-2 text-xs text-muted">
      <UIcon name="i-lucide-info" class="mt-0.5 size-3.5 shrink-0" />
      <span>{{ t.datas.operacao }}</span>
    </p>
  </div>
</template>
