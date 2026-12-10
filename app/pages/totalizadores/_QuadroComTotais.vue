<script setup lang="ts">
/**
 * O quadro kanban, de itens ou de tarefas, com os totais no pé de cada coluna.
 *
 * CÓPIA: a coluna do kanban novo (ícone, contagem e nome no topo, ponto de cor, fundo em degradê, cartões
 * que sobem no hover), copiada do develop em 05/12/2026 pelo protótipo regras-de-tarefas. O `EnKanbanBoard`
 * do SDK não tem espaço no pé da coluna; aqui a coluna é montada à mão, com a mesma aparência.
 *
 * PROPOSTA: o pé da coluna com até 3 cálculos, os mesmos em todas as colunas, configurados no botão
 * "Totalizador" da barra. A contagem do topo e os cálculos cobrem todos os cartões da coluna que passam no
 * filtro e na pesquisa, e não só os carregados.
 */
import type { CalculoDoQuadro, Campo } from './mocks'
import type { Textos } from './textos'
import { OPERACOES_DE_CONTAGEM, calcular, formatar } from './totais'

type Linha = Record<string, unknown> & { id: number }
export interface ColunaDoQuadro { valor: string, rotulo: string, icone: string, ponto: string, fundo: string }

const props = defineProps<{
  t: Textos
  idioma: string
  colunas: ColunaDoQuadro[]
  grupo: string
  linhas: Linha[]
  campos: Campo[]
  calculos: CalculoDoQuadro[]
  vazio: string
  rotuloDe: (campo: Campo) => string
}>()

const porColuna = computed(() => Object.fromEntries(props.colunas.map(c => [c.valor, props.linhas.filter(l => l[props.grupo] === c.valor)])) as Record<string, Linha[]>)

const linhasDoPe = (coluna: string) => props.calculos.map((k) => {
  const campo = props.campos.find(c => c.path === k.campo)!
  const r = calcular(porColuna.value[coluna] ?? [], campo, k.operacao)
  const rotulo = props.t.totais.rotulo(props.t.totais.operacoes[k.operacao], props.rotuloDe(campo))
  const dica = OPERACOES_DE_CONTAGEM.includes(k.operacao) ? props.t.totais.baseContagem(r.base) : props.t.totais.base(props.t.totais.operacoes[k.operacao], r.base)
  return { chave: `${k.campo}-${k.operacao}`, rotulo, texto: formatar(r, campo, k.operacao, props.idioma), dica }
})

const calculando = ref(false)
let espera: ReturnType<typeof setTimeout> | undefined
watch(() => props.linhas.map(l => `${l.id}:${l[props.grupo]}`).join(), () => {
  calculando.value = true
  clearTimeout(espera)
  espera = setTimeout(() => { calculando.value = false }, 350)
})
</script>

<template>
  <div class="flex min-h-0 flex-1 gap-4 overflow-x-auto pb-1">
    <section
      v-for="coluna in colunas"
      :key="coluna.valor"
      class="flex max-h-[calc(100dvh-17rem)] w-64 shrink-0 flex-col rounded-xl border border-default bg-gradient-to-br to-transparent shadow-xs"
      :class="coluna.fundo"
      :aria-label="coluna.rotulo"
    >
      <header class="flex items-center gap-2 px-3 py-2.5">
        <UIcon :name="coluna.icone" class="size-4 text-toned" aria-hidden="true" />
        <span class="truncate text-sm text-highlighted"><span class="tabular-nums">{{ porColuna[coluna.valor]?.length ?? 0 }}</span> {{ coluna.rotulo }}</span>
        <span class="ml-auto size-2 shrink-0 rounded-full ring-2 ring-default/60" :class="coluna.ponto" aria-hidden="true" />
      </header>

      <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
        <p v-if="!porColuna[coluna.valor]?.length" class="my-auto py-10 text-center text-sm text-dimmed">{{ vazio }}</p>
        <article
          v-for="(linha, i) in porColuna[coluna.valor]"
          :key="linha.id"
          class="group relative rounded-lg border border-default bg-default p-3 shadow-xs transition duration-150 hover:-translate-y-0.5 hover:border-accented hover:shadow-md [animation:entrada_.3s_ease-out_both]"
          :style="{ animationDelay: `${i * 30}ms` }"
        >
          <slot name="cartao" :linha="linha" />
        </article>
      </div>

      <!-- PROPOSTA: o pé da coluna -->
      <footer v-if="calculos.length" class="mx-3 space-y-1.5 border-t border-accented py-2.5">
        <div v-for="p in linhasDoPe(coluna.valor)" :key="p.chave" class="flex items-baseline gap-2">
          <UTooltip :text="p.rotulo" :content="{ side: 'top' }">
            <span class="min-w-0 flex-1 truncate text-xs text-muted">{{ p.rotulo }}</span>
          </UTooltip>
          <USkeleton v-if="calculando" class="h-4 w-16" />
          <UTooltip v-else :text="p.dica" :content="{ side: 'top' }">
            <span
              class="text-sm font-medium tabular-nums text-highlighted [animation:entrada_.25s_ease-out_both]"
              tabindex="0"
              role="status"
              :aria-label="t.totais.lido(coluna.rotulo, p.rotulo, p.texto)"
            >{{ p.texto }}</span>
          </UTooltip>
        </div>
      </footer>
    </section>
  </div>
</template>
