<script setup lang="ts">
/**
 * Uma página do documento gerado, desenhada para a prévia e para a tarefa de revisão.
 *
 * O conteúdo é o modelo do cliente (fictício) preenchido com o item: fica no idioma do modelo (português, ou espanhol
 * no modelo em espanhol da rodada 9), e não no idioma da tela, como ficaria no produto. A chancela entra no canto configurado, em todas as páginas, com a margem e o tamanho do módulo de
 * assinatura (automático = tamanho da imagem até 80; personalizado = largura e altura de 1 a 80, em pontos).
 */
import type { ItemDeContrato, Posicao, TipoDePagina } from './mocks'
import { camposDeContratos, data, itens, moeda } from './mocks'
import Chancela from './_Chancela.vue'

const props = defineProps<{
  tipo: TipoDePagina
  item: ItemDeContrato
  /** Largura da página na tela, em px. A altura segue o A4. */
  largura: number
  /** Colunas da tabela de itens. */
  colunas?: string[]
  /** As linhas da tabela de itens (rodada 6: os itens que atendem aos filtros). */
  linhas?: ItemDeContrato[]
  /** A chancela aplicada (null = sem chancela). */
  chancela?: { posicao: Posicao, largura: number, altura: number, nome: string, url?: string | null } | null
  /** Onde a chancela vai entrar, antes de aplicada (tarefa de revisão). */
  lugarDaChancela?: { posicao: Posicao, largura: number, altura: number, texto: string } | null
  /** Marca d'água da prévia ("TESTE"). */
  marca?: string | null
  /** Realça o dado que veio do item e o espaço da variável que não existe na categoria. */
  realcar?: boolean
  numero?: number
  total?: number
  /** Idioma do modelo (rodada 9). Sem valor = português. */
  idioma?: 'es'
}>()

/** O texto do contrato no idioma do modelo. */
const doc = computed(() => props.idioma === 'es'
  ? { titulo: 'CONTRATO DE PRESTACIÓN DE SERVICIOS N.º', partes: 'Por el presente instrumento, por una parte JURÍDICO AURORA LTDA., y por otra', inscrita: ', inscrita con el CNPJ', ajustam: ', acuerdan lo siguiente.', c1: 'Cláusula 1.ª Objeto.', c2: 'Cláusula 2.ª Valor.', valor: 'El valor mensual es de', devido: ', pagadero a partir del', c3: 'Cláusula 3.ª Vigencia.', vigora: 'El contrato rige por', meses: 'meses.', c4: 'Cláusula 4.ª Reajuste.', reajuste: 'El valor se reajusta según', c5: 'Cláusula 5.ª Rescisión.', c6: 'Cláusula 6.ª Jurisdicción.' }
  : { titulo: 'CONTRATO DE PRESTAÇÃO DE SERVIÇOS Nº', partes: 'Pelo presente instrumento, de um lado JURÍDICO AURORA LTDA., e de outro', inscrita: ', inscrita no CNPJ', ajustam: ', ajustam o que segue.', c1: 'Cláusula 1ª. Objeto.', c2: 'Cláusula 2ª. Valor.', valor: 'O valor mensal é de', devido: ', devido a partir de', c3: 'Cláusula 3ª. Vigência.', vigora: 'O contrato vigora por', meses: 'meses.', c4: 'Cláusula 4ª. Reajuste.', reajuste: 'O valor é reajustado conforme', c5: 'Cláusula 5ª. Rescisão.', c6: 'Cláusula 6ª. Foro.' })

/** 1 pt do PDF em px na tela (A4 = 595 pt de largura). */
const escala = computed(() => props.largura / 595)
const altura = computed(() => Math.round(props.largura * 297 / 210))

function caixa(p: Posicao, w: number, h: number) {
  const margem = 28 * escala.value
  const s: Record<string, string> = { width: `${w * escala.value}px`, height: `${h * escala.value}px` }
  s[p.startsWith('top') ? 'top' : 'bottom'] = `${margem}px`
  if (p.endsWith('center')) {
    s.left = `calc(50% - ${w * escala.value / 2}px)`
  }
  else {
    s[p.endsWith('left') ? 'left' : 'right'] = `${margem}px`
  }
  return s
}

const linhasDaTabela = computed(() => props.linhas ?? itens)
const nomeDaColuna = (slug: string) => camposDeContratos.find(c => c.slug === slug)?.nome ?? slug
function valor(i: ItemDeContrato, slug: string) {
  const v = (i as unknown as Record<string, unknown>)[slug]
  if (slug === 'valor_mensal') return moeda(v as number, 'pt-BR')
  if (slug === 'data_de_inicio') return data(v as string, 'pt-BR')
  return String(v ?? '')
}
</script>

<template>
  <div
    class="relative shrink-0 overflow-hidden rounded-sm bg-white text-[#1f2937] shadow-md ring-1 ring-black/10"
    :style="{ width: `${largura}px`, height: `${altura}px`, fontSize: `${largura / 46}px` }"
  >
    <div class="absolute inset-0 px-[8%] py-[9%] leading-[1.55]">
      <!-- Contrato, página 1 -->
      <template v-if="tipo === 'contrato-1'">
        <p class="mb-[1.2em] text-center text-[1.15em] font-bold tracking-wide">
          {{ doc.titulo }} <span :class="realcar && 'rounded-[2px] bg-[#fde68a]'">{{ item.numero_do_contrato }}</span>
        </p>
        <p class="mb-[0.9em] text-justify">
          {{ doc.partes }}
          <span class="font-semibold" :class="realcar && 'rounded-[2px] bg-[#fde68a]'">{{ item.cliente }}</span>{{ doc.inscrita }}
          <span :class="realcar && 'rounded-[2px] bg-[#fde68a]'">{{ item.cnpj }}</span>{{ doc.ajustam }}
        </p>
        <p class="font-semibold">{{ doc.c1 }}</p>
        <div class="mb-[0.9em] mt-[0.4em] space-y-[0.55em]">
          <div v-for="n in 4" :key="n" class="h-[0.45em] rounded-full bg-[#e5e7eb]" :style="{ width: `${[100, 96, 99, 62][n - 1]}%` }" />
        </div>
        <p class="font-semibold">{{ doc.c2 }}</p>
        <p class="mb-[0.9em]">
          {{ doc.valor }} <span :class="realcar && 'rounded-[2px] bg-[#fde68a]'">{{ moeda(item.valor_mensal, 'pt-BR') }}</span>{{ doc.devido }}
          <span :class="realcar && 'rounded-[2px] bg-[#fde68a]'">{{ data(item.data_de_inicio, 'pt-BR') }}</span>.
        </p>
        <p class="font-semibold">{{ doc.c3 }}</p>
        <p class="mb-[0.9em]">
          {{ doc.vigora }} <span :class="realcar && 'rounded-[2px] bg-[#fde68a]'">{{ item.vigencia_meses }}</span> {{ doc.meses }}
        </p>
        <p class="font-semibold">{{ doc.c4 }}</p>
        <p>
          {{ doc.reajuste }}
          <span
            class="inline-block min-w-[6em] align-baseline"
            :class="realcar ? 'rounded-[2px] border border-dashed border-[#f59e0b] bg-[#fffbeb]' : 'border-b border-[#9ca3af]'"
          >&nbsp;</span>.
        </p>
        <div class="mt-[0.6em] space-y-[0.55em]">
          <div v-for="n in 3" :key="n" class="h-[0.45em] rounded-full bg-[#e5e7eb]" :style="{ width: `${[98, 100, 45][n - 1]}%` }" />
        </div>
      </template>

      <!-- Contrato, página 2 -->
      <template v-else-if="tipo === 'contrato-2'">
        <p class="font-semibold">{{ doc.c5 }}</p>
        <div class="mb-[1em] mt-[0.4em] space-y-[0.55em]">
          <div v-for="n in 6" :key="n" class="h-[0.45em] rounded-full bg-[#e5e7eb]" :style="{ width: `${[100, 94, 99, 97, 100, 58][n - 1]}%` }" />
        </div>
        <p class="font-semibold">{{ doc.c6 }}</p>
        <div class="mb-[3em] mt-[0.4em] space-y-[0.55em]">
          <div v-for="n in 2" :key="n" class="h-[0.45em] rounded-full bg-[#e5e7eb]" :style="{ width: `${[100, 70][n - 1]}%` }" />
        </div>
        <div class="grid grid-cols-2 gap-[2em] pt-[2em] text-center text-[0.85em]">
          <div><div class="mb-[0.4em] border-t border-[#6b7280]" />JURÍDICO AURORA LTDA.</div>
          <div><div class="mb-[0.4em] border-t border-[#6b7280]" />{{ item.cliente.toUpperCase() }}</div>
        </div>
      </template>

      <!-- O PDF juntado (vem do campo Documentos anexos) -->
      <template v-else-if="tipo === 'anexo'">
        <p class="mb-[0.2em] text-[0.8em] uppercase tracking-wider text-[#6b7280]">Anexo I</p>
        <p class="mb-[1em] text-[1.1em] font-bold">Proposta comercial aprovada</p>
        <div class="mb-[1em] grid grid-cols-3 gap-[0.4em] text-[0.8em]">
          <div v-for="n in 9" :key="n" class="h-[1.6em] rounded-[2px] bg-[#f3f4f6]" />
        </div>
        <div class="space-y-[0.55em]">
          <div v-for="n in 7" :key="n" class="h-[0.45em] rounded-full bg-[#e5e7eb]" :style="{ width: `${[100, 92, 97, 100, 88, 95, 40][n - 1]}%` }" />
        </div>
      </template>

      <!-- Tabela de itens, sem modelo: em PDF e DOCX, o nome da categoria vira o título (rodada 4) -->
      <template v-else>
        <p class="mb-[0.2em] text-[1.1em] font-bold">Contratos</p>
        <p class="mb-[0.9em] text-[0.8em] text-[#6b7280]">{{ linhasDaTabela.length }} itens</p>
        <table class="w-full border-collapse text-[0.72em]">
          <thead>
            <tr class="bg-[#dcfce7]">
              <th v-for="c in colunas" :key="c" class="border border-[#d1d5db] px-[0.4em] py-[0.25em] text-left font-semibold">{{ nomeDaColuna(c) }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="i in linhasDaTabela" :key="i.reference">
              <td v-for="c in colunas" :key="c" class="border border-[#d1d5db] px-[0.4em] py-[0.25em]">{{ valor(i, c) }}</td>
            </tr>
          </tbody>
        </table>
      </template>
    </div>

    <!-- Rodapé com o número da página -->
    <p v-if="numero && total" class="absolute bottom-[3%] left-0 right-0 text-center text-[0.7em] text-[#9ca3af]">{{ numero }}/{{ total }}</p>

    <!-- Marca d'água da prévia -->
    <div v-if="marca" class="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <span class="-rotate-30 select-none text-[5em] font-black tracking-[0.2em] text-[#ef4444]/15">{{ marca }}</span>
    </div>

    <!-- Onde a chancela vai entrar -->
    <div
      v-if="lugarDaChancela && !chancela"
      class="absolute flex items-center justify-center rounded-full border-2 border-dashed border-[#3b82f6]/70 bg-[#eff6ff]/70 p-[0.3em] text-center text-[0.55em] font-medium leading-tight text-[#1d4ed8]"
      :style="caixa(lugarDaChancela.posicao, lugarDaChancela.largura, lugarDaChancela.altura)"
    >
      {{ lugarDaChancela.texto }}
    </div>

    <!-- A chancela aplicada -->
    <div
      v-if="chancela"
      class="absolute opacity-90"
      :style="{ ...caixa(chancela.posicao, chancela.largura, chancela.altura), animation: 'carimbo .45s cubic-bezier(.2,.9,.3,1.3) both' }"
    >
      <Chancela :nome="chancela.nome" :url="chancela.url" />
    </div>
  </div>
</template>

<style scoped>
@keyframes carimbo {
  from { opacity: 0; transform: scale(1.6) rotate(-12deg); }
  to { opacity: .9; transform: scale(1) rotate(0); }
}
@media (prefers-reduced-motion: reduce) {
  div[style*="carimbo"] { animation: none !important; }
}
</style>
