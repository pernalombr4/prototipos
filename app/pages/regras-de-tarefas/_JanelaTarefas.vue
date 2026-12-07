<script setup lang="ts">
/**
 * PROPOSTA: a janela que abre quando o item vai para uma opção que exige as
 * tarefas concluídas e ainda tem tarefa aberta. Abre no arrasto, no "Mover
 * para" do cartão e no Salvar da tela do item.
 *
 * Mesmo molde da janela "Mover para" do protótipo `campo-obrigatorio-por-opcao`
 * (experiência aprovada): título "Mover para <opção>", o resumo do item, o
 * que falta, Cancelar e Mover. Cancelar, Esc, o X e o clique fora devolvem o
 * cartão.
 *
 * Rodada 2: só Tarefas Rápidas contam, e a janela diz qual Regra de Tarefas
 * cobrou a gravação. Na Visão Geral, a janela é "Salvar o item".
 *  - Tarefa Rápida genérica: "Concluir" na própria linha, com a permissão
 *    de hoje (quem conclui na aba Tarefas conclui aqui);
 *  - aprovação e formulário pedem a tela da tarefa: a linha diz onde
 *    concluir, e "Abrir as tarefas do item" leva até lá (referência: o
 *    ClickUp lista o que falta com a contagem e leva até lá).
 * Mover (ou Salvar) só libera quando nada mais segura o item.
 */
import type { Textos } from './textos'
import type { Demanda, TarefaRapida } from './mocks'
import { COR_RAPIDA } from './mocks'
import { nomeDoMembro } from './mocksPontos'
import { type MudancaDoItem, useTarefasPorOpcao } from './estado'

const props = defineProps<{
  t: Textos
  item: Demanda | null
  mudanca: MudancaDoItem
  /** 'mover' no quadro; 'salvar' na Visão Geral do item. */
  modo: 'mover' | 'salvar'
  origemRotulo: string
  destinoRotulo: string
}>()

const emit = defineEmits<{ mover: [], cancelar: [], abrirTarefas: [] }>()
const aberta = defineModel<boolean>('open', { required: true })

const { tarefas, seguram, mudarRapida } = useTarefasPorOpcao()

/* A lista é a da abertura; o status de cada linha se lê ao vivo. */
const ids = ref<number[]>([])
watch(aberta, (v) => {
  if (v && props.item) {
    ids.value = seguram(props.item.id, props.mudanca).tarefas.map(x => x.id)
    movendo.value = false
  }
})

const linhas = computed(() => ids.value.map(id => tarefas.value.find(x => x.id === id)).filter((x): x is TarefaRapida => x?.familia === 'rapida'))
const bloqueio = computed(() => props.item ? seguram(props.item.id, props.mudanca) : { regras: [], tarefas: [] })
const faltam = computed(() => bloqueio.value.tarefas)
const segura = (x: TarefaRapida) => faltam.value.some(f => f.id === x.id)
/* O nome das regras fica o da abertura, para a linha não sumir quando a última tarefa conclui. */
const nomesDasRegras = ref('')
watch(aberta, (v) => {
  if (v && props.item) nomesDasRegras.value = seguram(props.item.id, props.mudanca).regras.map(r => r.nome).join(' · ')
})

const concluindo = ref<number | null>(null)
async function concluir(x: TarefaRapida) {
  concluindo.value = x.id
  await new Promise(r => setTimeout(r, 450))
  mudarRapida(x.id, 'completed')
  concluindo.value = null
}

function ondeConcluir(x: TarefaRapida) {
  return x.type === 'generic' ? undefined : props.t.janela.naTela[x.type]
}
function iniciais(nome: string) {
  return nome.split(' ').map(p => p[0]).slice(0, 2).join('')
}

const movendo = ref(false)
function aoFechar(v: boolean) {
  if (!v && !movendo.value) emit('cancelar')
  aberta.value = v
}

async function mover() {
  if (faltam.value.length) return
  movendo.value = true
  await new Promise(r => setTimeout(r, 500))
  emit('mover')
  aberta.value = false
}

function abrirTarefas() {
  movendo.value = true
  emit('abrirTarefas')
  aberta.value = false
}
</script>

<template>
  <UModal
    :open="aberta"
    :title="modo === 'mover' ? t.janela.titulo(destinoRotulo) : t.janela.tituloSalvar"
    :description="modo === 'mover' ? t.janela.descricao(ids.length) : t.janela.descricaoSalvar(ids.length)"
    :ui="{ content: 'sm:max-w-xl' }"
    @update:open="aoFechar"
  >
    <template #body>
      <div v-if="item" class="flex flex-col gap-4">
        <div class="flex items-center gap-2 rounded-lg border border-default bg-elevated/50 px-3 py-2">
          <UIcon name="i-lucide-file" class="size-4 shrink-0 text-muted" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-highlighted">{{ item.title }}</p>
            <p class="text-xs text-muted">{{ item.reference }} · {{ t.janela.de(origemRotulo, destinoRotulo) }}</p>
          </div>
        </div>

        <p class="flex items-center gap-1.5 text-xs text-toned">
          <UIcon name="i-lucide-list-checks" class="size-3.5 shrink-0" />{{ t.janela.regra(nomesDasRegras) }}
        </p>

        <ul class="flex flex-col divide-y divide-default rounded-lg border border-default">
          <li
            v-for="(x, i) in linhas"
            :key="x.id"
            class="flex animate-[entrada_.25s_ease-out_both] flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2.5 transition-colors duration-300"
            :class="segura(x) ? '' : 'bg-success/5'"
            :style="{ animationDelay: `${i * 40}ms` }"
          >
            <UIcon
              :name="segura(x) ? 'i-lucide-clipboard-check' : 'i-lucide-circle-check'"
              class="size-4 shrink-0 transition-colors"
              :class="segura(x) ? 'text-muted' : 'text-success'"
            />
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm text-highlighted" :class="!segura(x) && 'text-muted line-through decoration-1'">{{ x.name }}</p>
              <p class="flex flex-wrap items-center gap-x-2 text-xs text-muted">
                <span>{{ t.familiaCurta[x.familia] }}</span>
                <span aria-hidden="true">·</span>
                <span class="flex items-center gap-1">
                  <UAvatar :text="iniciais(nomeDoMembro(x.assigned_to))" size="3xs" />
                  {{ nomeDoMembro(x.assigned_to) }}
                </span>
              </p>
              <p v-if="segura(x) && ondeConcluir(x)" class="mt-0.5 flex items-center gap-1 text-xs text-toned">
                <UIcon name="i-lucide-info" class="size-3.5 shrink-0" />{{ ondeConcluir(x) }}
              </p>
            </div>
            <UBadge :label="t.statusRapida[x.status]" :color="COR_RAPIDA[x.status]" variant="subtle" size="sm" />
            <UButton
              v-if="segura(x) && x.type === 'generic'"
              :label="t.janela.concluir"
              icon="i-lucide-check"
              size="xs"
              color="neutral"
              variant="outline"
              :loading="concluindo === x.id"
              @click="concluir(x)"
            />
          </li>
        </ul>

        <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1">
          <UAlert v-if="!faltam.length" color="success" variant="subtle" icon="i-lucide-circle-check" :title="t.janela.prontas" />
        </Transition>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full flex-wrap items-center gap-2">
        <UButton :label="t.janela.abrirTarefas" icon="i-lucide-arrow-up-right" color="neutral" variant="outline" @click="abrirTarefas" />
        <span class="ml-auto flex gap-2">
          <UButton :label="t.janela.cancelar" color="neutral" variant="ghost" @click="aoFechar(false)" />
          <UTooltip :text="t.janela.moverAjuda" :disabled="!faltam.length">
            <UButton :label="modo === 'mover' ? t.janela.mover : t.janela.salvar" :icon="modo === 'mover' ? 'i-lucide-move-right' : 'i-lucide-check'" :color="faltam.length ? 'neutral' : 'primary'" :variant="faltam.length ? 'subtle' : 'solid'" :loading="movendo" :disabled="!!faltam.length" @click="mover" />
          </UTooltip>
        </span>
      </div>
    </template>
  </UModal>
</template>
