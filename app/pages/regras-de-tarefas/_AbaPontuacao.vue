<script setup lang="ts">
/**
 * PROPOSTA (pontuação, épico 2): a aba Pontuação do painel "Regras das Tarefas Rápidas".
 *
 * Era o painel próprio "Regras de pontuação" do protótipo Pontuação de tarefas (rodada 3, 2026-12-07); na
 * unificação, virou a 2ª aba do mesmo painel da regra de bloqueio. O conteúdo não mudou: as regras de
 * pontuação do workspace, que valem para toda Tarefa Rápida criada depois de salvas, com ou sem fluxo, salvo
 * o nó do Spaceflow que tiver regra própria ou número.
 *
 * Salvamento automático (decisão da redatora em 2026-12-07, P501): cada alteração se salva sozinha, sem
 * "Salvar regras" nem confirmação. O pé mostra "Salvando..." e depois "Alterações salvas". Com o máximo
 * menor que o mínimo, os limites não se salvam, e os salvos continuam valendo; o resto da aba se salva.
 */
import type { ConfiguracaoDePontuacao } from './mocksPontos'
import { camposDaTarefa, camposDoItem } from './mocksPontos'
import { textos } from './textosPontos'
import { useTarefasPorOpcao } from './estado'
import EditorDeRegras from './_EditorDeRegras.vue'

const t = useTextos(textos)
const { regrasDePontos, administra } = useTarefasPorOpcao()

const copiar = (c: ConfiguracaoDePontuacao) => JSON.parse(JSON.stringify(c)) as ConfiguracaoDePontuacao
const rascunho = ref<ConfiguracaoDePontuacao>(copiar(regrasDePontos.value))
const editor = ref<{ tetoInvalido: boolean } | null>(null)
const campos = [...camposDaTarefa, ...camposDoItem]

const estado = ref<'parado' | 'salvando' | 'salvo'>('parado')
let espera: ReturnType<typeof setTimeout> | undefined
let gravacao: ReturnType<typeof setTimeout> | undefined

/* Rascunho igual ao salvo (abriu a aba, ou o salvo mudou por fora): nada a gravar. */
watch(regrasDePontos, (v) => {
  if (JSON.stringify(v) !== JSON.stringify(rascunho.value)) rascunho.value = copiar(v)
})

watch(rascunho, () => {
  if (!administra.value) return
  clearTimeout(espera)
  espera = setTimeout(gravar, 700)
}, { deep: true })

function gravar() {
  const salvo = regrasDePontos.value
  const novo = copiar(rascunho.value)
  if (editor.value?.tetoInvalido) {
    novo.piso = salvo.piso
    novo.teto = salvo.teto
  }
  if (JSON.stringify(novo) === JSON.stringify(salvo)) return
  estado.value = 'salvando'
  clearTimeout(gravacao)
  gravacao = setTimeout(() => {
    regrasDePontos.value = novo
    estado.value = 'salvo'
  }, 500)
}

onBeforeUnmount(() => { clearTimeout(espera); clearTimeout(gravacao) })
</script>

<template>
  <div class="flex flex-col">
    <div class="flex flex-col gap-5 p-4 pb-6">
      <UAlert v-if="!administra" icon="i-lucide-lock" color="neutral" variant="subtle" :title="t.regras.somenteLeitura" />
      <UAlert icon="i-lucide-link" color="info" variant="subtle" :description="t.regras.itemSoComItem" />
      <EditorDeRegras ref="editor" v-model="rascunho" :t="t" :campos="campos" :somente-leitura="!administra" />
    </div>

    <div v-if="administra" class="sticky bottom-0 flex items-center gap-3 border-t border-default bg-default px-4 py-3">
      <p class="mr-auto text-xs text-muted">{{ t.regras.soParaNovas }}</p>
      <Transition
        mode="out-in"
        enter-active-class="transition-opacity duration-200"
        leave-active-class="transition-opacity duration-150"
        enter-from-class="opacity-0"
        leave-to-class="opacity-0"
      >
        <span
          v-if="estado === 'salvando'"
          key="salvando"
          data-print="estado-salvo"
          class="flex shrink-0 items-center gap-1.5 text-xs text-muted"
          role="status"
        >
          <UIcon name="i-lucide-loader-circle" class="size-3.5 animate-spin" />
          {{ t.regras.salvando }}
        </span>
        <span
          v-else-if="estado === 'salvo'"
          key="salvo"
          data-print="estado-salvo"
          class="flex shrink-0 items-center gap-1.5 text-xs text-success"
          role="status"
        >
          <UIcon name="i-lucide-check" class="size-3.5" />
          {{ t.regras.salvo }}
        </span>
      </Transition>
    </div>
  </div>
</template>
