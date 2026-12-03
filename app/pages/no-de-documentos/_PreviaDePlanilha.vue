<script setup lang="ts">
/**
 * A prévia de um XLSX: a grade da planilha, com letras de coluna, número de linha e a aba embaixo.
 * Serve às 2 origens de planilha: o modelo de planilha preenchido (medição) e a tabela de itens (1 linha por item).
 * O conteúdo é dado do cliente e fica em português nos 3 idiomas.
 */
import type { ItemDeContrato } from './mocks'
import { camposDeContratos, data, itens, moeda } from './mocks'

const props = defineProps<{
  tipo: 'medicao' | 'tabela'
  item: ItemDeContrato
  colunas?: string[]
  filtro?: string
  marca?: string | null
}>()

const linhas = computed<string[][]>(() => {
  if (props.tipo === 'medicao') {
    const v = props.item.valor_mensal
    return [
      [`Medição mensal · ${props.item.numero_do_contrato}`, '', '', ''],
      [props.item.cliente, '', '', ''],
      ['Mês', 'Previsto', 'Realizado', '%'],
      ...['jan/27', 'fev/27', 'mar/27', 'abr/27', 'mai/27', 'jun/27'].map((m, i) => {
        const f = [1, 0.95, 1, 0.9, 1, 0.98][i]!
        return [m, moeda(v, 'pt-BR'), moeda(v * f, 'pt-BR'), String(Math.round(f * 100))]
      }),
    ]
  }
  const cols = props.colunas ?? []
  const lista = props.filtro === 'status_ativo' ? itens.filter(i => i.status === 'Ativo') : itens
  return [
    cols.map(c => camposDeContratos.find(x => x.slug === c)?.nome ?? c),
    ...lista.map(i => cols.map((c) => {
      const v = (i as unknown as Record<string, unknown>)[c]
      if (c === 'valor_mensal') return moeda(v as number, 'pt-BR')
      if (c === 'data_de_inicio') return data(v as string, 'pt-BR')
      return String(v ?? '')
    })),
  ]
})
const cabecalho = computed(() => props.tipo === 'medicao' ? 2 : 0)
const letras = computed(() => Array.from({ length: Math.max(4, linhas.value[0]?.length ?? 0) }, (_, i) => String.fromCharCode(65 + i)))
const vazias = computed(() => Math.max(0, 12 - linhas.value.length))
</script>

<template>
  <div class="relative w-full overflow-hidden rounded-md bg-white text-[#1f2937] shadow-md ring-1 ring-black/10">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-xs">
        <thead>
          <tr class="bg-[#f3f4f6] text-[#6b7280]">
            <th class="w-10 border border-[#e5e7eb] py-1 font-normal" />
            <th v-for="l in letras" :key="l" class="min-w-32 border border-[#e5e7eb] py-1 font-normal">{{ l }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(linha, i) in linhas" :key="i">
            <td class="border border-[#e5e7eb] bg-[#f3f4f6] py-1 text-center text-[#6b7280]">{{ i + 1 }}</td>
            <td
              v-for="(l, j) in letras"
              :key="l"
              class="whitespace-nowrap border border-[#e5e7eb] px-2 py-1"
              :class="i === cabecalho ? 'bg-[#dcfce7] font-semibold' : i < cabecalho && j === 0 ? 'font-semibold' : ''"
            >
              {{ linha[j] ?? '' }}
            </td>
          </tr>
          <tr v-for="n in vazias" :key="`v${n}`">
            <td class="border border-[#e5e7eb] bg-[#f3f4f6] py-1 text-center text-[#6b7280]">{{ linhas.length + n }}</td>
            <td v-for="l in letras" :key="l" class="border border-[#e5e7eb] py-1">&nbsp;</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="flex items-center gap-1 border-t border-[#e5e7eb] bg-[#f9fafb] px-2 py-1 text-xs">
      <span class="rounded-t border-x border-b-2 border-x-[#e5e7eb] border-b-[#16a34a] bg-white px-3 py-0.5 font-medium text-[#166534]">{{ tipo === 'medicao' ? 'Medição' : 'Contratos' }}</span>
    </div>
    <div v-if="marca" class="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <span class="-rotate-12 select-none text-7xl font-black tracking-[0.2em] text-[#ef4444]/15">{{ marca }}</span>
    </div>
  </div>
</template>
