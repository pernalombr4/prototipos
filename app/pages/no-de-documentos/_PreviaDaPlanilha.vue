<script setup lang="ts">
/** A planilha como sai no arquivo: letras das colunas, números das linhas, títulos e os valores de exemplo. */
import type { Previa } from './planilha'

defineProps<{ previa: Previa, legenda: string, vazia: string }>()
const letra = (i: number) => (i >= 26 ? String.fromCharCode(64 + Math.floor(i / 26)) : '') + String.fromCharCode(65 + i % 26)
</script>

<template>
  <div class="col-span-12 min-w-0" data-previa>
    <p v-if="!previa.titulos.length" class="rounded-lg border border-dashed border-accented px-3 py-6 text-center text-xs text-muted">{{ vazia }}</p>
    <template v-else>
      <div class="overflow-x-auto rounded-md border border-default" tabindex="0">
        <table class="w-full border-collapse text-xs">
          <thead>
            <tr class="bg-elevated text-muted" aria-hidden="true">
              <th class="w-8 border-b border-r border-default" />
              <th v-for="(_, i) in previa.titulos" :key="i" class="border-b border-r border-default px-2 py-0.5 font-normal last:border-r-0">{{ letra(i) }}</th>
            </tr>
            <tr>
              <td class="border-b border-r border-default bg-elevated px-1 text-center text-muted" aria-hidden="true">1</td>
              <th v-for="(titulo, i) in previa.titulos" :key="i" scope="col" class="whitespace-nowrap border-b border-r border-default px-2 py-1.5 text-left font-semibold text-highlighted last:border-r-0">{{ titulo }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(linha, n) in previa.linhas" :key="n" class="group">
              <td class="border-b border-r border-default bg-elevated px-1 text-center text-muted group-last:border-b-0" aria-hidden="true">{{ n + 2 }}</td>
              <td v-for="(valor, i) in linha" :key="i" class="max-w-52 truncate border-b border-r border-default px-2 py-1.5 text-default last:border-r-0 group-last:border-b-0" :title="valor">{{ valor }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="mt-1 text-xs text-muted">{{ legenda }}</p>
    </template>
  </div>
</template>
