<script setup lang="ts">
/**
 * O painel da tarefa, que abre ao clicar no cartão. Copiado do develop
 * (05/12/2026): à esquerda o cabeçalho e os DETALHES; à direita as abas e o
 * formulário "Detalhes da tarefa". Só o pedaço da proposta é interativo.
 *
 * PROPOSTA:
 * - Épico 1: "Pontos" nos DETALHES e no formulário. Edita quem criou a tarefa
 *   ou administra o workspace (a mesma condição que o campo já tem no modelo).
 * - Épico 2: "Como a pontuação foi calculada", da memória gravada na criação.
 *   Alterar o número à mão troca a explicação por "Definido à mão".
 */
import type { Idioma } from '~/composables/useIdioma'
import type { TarefaRapida } from './mocksPontos'
import type { Textos } from './textosPontos'
import { membros } from './mocksPontos'
import { ajuste, comSinal, formatarData, origemDaPontuacao, rotuloDaParcela } from './rotulos'

const props = defineProps<{ t: Textos, idioma: Idioma, tarefa: TarefaRapida | null, podeEditar: boolean, comRegras: boolean, semPontos?: boolean }>()
const aberto = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ pontos: [id: number, pontos: number] }>()
const toast = useToast()

const rascunho = ref<number>(0)
const salvando = ref(false)
watch(() => props.tarefa?.points, (v) => { rascunho.value = v ?? 0 }, { immediate: true })

function salvar() {
  const x = props.tarefa
  if (!x || salvando.value || rascunho.value === x.points) return
  salvando.value = true
  setTimeout(() => {
    salvando.value = false
    emit('pontos', x.id, Math.max(0, Math.trunc(rascunho.value)))
    toast.add({ title: props.t.painel.pontosSalvos(rascunho.value), icon: 'i-lucide-check', color: 'success' })
  }, 400)
}

const membro = (id: number | null) => membros.find(m => m.id === id)
const corDaSituacao = { pending: 'info', working: 'warning', blocked: 'error', completed: 'success' } as const
const prioridades = computed(() => (['low', 'normal', 'high', 'urgent'] as const).map(p => ({ label: props.t.prioridades[p], value: p })))
</script>

<template>
  <USlideover v-model:open="aberto" :ui="{ content: 'max-w-4xl', body: 'p-0 sm:p-0' }" :title="t.painel.tarefa">
    <template #body>
      <div v-if="tarefa" class="grid min-h-full md:grid-cols-[17rem_minmax(0,1fr)]">
        <!-- Coluna da esquerda (cópia), com Pontos nos DETALHES -->
        <aside class="space-y-4 border-b border-default p-5 md:border-b-0 md:border-r">
          <div class="flex flex-col items-center gap-1 border-b border-default pb-4 text-center">
            <span class="flex size-10 items-center justify-center rounded-full bg-elevated"><UIcon name="i-lucide-clipboard-list" class="size-5 text-toned" /></span>
            <p class="font-semibold text-highlighted">{{ tarefa.name }}</p>
            <p class="break-all text-[11px] text-muted">{{ tarefa.reference }}</p>
            <UBadge :label="t.situacoes[tarefa.status]" :color="corDaSituacao[tarefa.status]" variant="outline" size="sm" />
          </div>
          <p class="text-xs font-semibold uppercase text-toned">{{ t.painel.detalhes }}</p>
          <dl class="space-y-3 text-sm">
            <div class="flex gap-2"><UIcon name="i-lucide-hash" class="mt-0.5 size-4 text-muted" /><div><dt class="text-xs text-muted">ID</dt><dd class="font-semibold text-highlighted">#{{ tarefa.id }}</dd></div></div>
            <div class="flex gap-2"><UIcon name="i-lucide-user" class="mt-0.5 size-4 text-muted" /><div><dt class="text-xs text-muted">{{ t.camposDaTarefa.responsavel }}</dt><dd class="font-semibold text-highlighted">{{ membro(tarefa.assigned_to)?.nome ?? '-' }}</dd></div></div>
            <div class="flex gap-2"><UIcon name="i-lucide-calendar-clock" class="mt-0.5 size-4 text-muted" /><div><dt class="text-xs text-muted">{{ t.camposDaTarefa.vencimento }}</dt><dd class="font-semibold text-highlighted">{{ formatarData(tarefa.due_date, idioma) || '-' }}</dd></div></div>
            <div v-if="!semPontos" class="-mx-2 flex gap-2 rounded-md bg-primary/5 px-2 py-1.5 ring ring-primary/20">
              <UIcon name="i-lucide-star" class="mt-0.5 size-4 text-primary" />
              <div><dt class="text-xs text-muted">{{ t.camposDaTarefa.pontos }}</dt><dd class="font-semibold tabular-nums text-highlighted">{{ tarefa.points }}</dd></div>
            </div>
            <div class="flex gap-2"><UIcon name="i-lucide-calendar-plus" class="mt-0.5 size-4 text-muted" /><div><dt class="text-xs text-muted">{{ t.criadoEm }}</dt><dd class="font-semibold text-highlighted">{{ formatarData(tarefa.created_at, idioma, true) }}</dd></div></div>
          </dl>
        </aside>

        <!-- Coluna da direita -->
        <div class="space-y-5 p-5">
          <div class="flex gap-4 border-b border-default pb-2 text-sm text-muted">
            <span class="font-medium text-highlighted">{{ t.painel.abaTarefa }}</span><span>{{ t.painel.abaComentarios }}</span><span>{{ t.painel.abaLogs }}</span>
          </div>
          <p class="flex items-center gap-2 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-file-text" class="size-4 text-primary" />{{ t.painel.detalhesDaTarefa }}</p>
          <UFormField :label="t.camposDaTarefa.nome"><UInput :model-value="tarefa.name" class="w-full" disabled /></UFormField>
          <UFormField :label="t.camposDaTarefa.prioridade">
            <URadioGroup :model-value="tarefa.priority" :items="prioridades" orientation="horizontal" disabled />
          </UFormField>

          <!-- PROPOSTA: Pontos -->
          <section v-if="!semPontos" class="space-y-3 rounded-lg bg-primary/5 p-3 ring ring-primary/20" :aria-label="t.camposDaTarefa.pontos">
            <UFormField :label="t.camposDaTarefa.pontos" :help="podeEditar ? t.nova.pontosAjuda : undefined">
              <div v-if="podeEditar" class="flex items-center gap-2">
                <UInputNumber
                  v-model="rascunho"
                  :min="0"
                  :step="1"
                  class="w-32"
                  :disabled="salvando"
                  @blur="salvar"
                  @keydown.enter="salvar"
                />
                <UIcon v-if="salvando" name="i-lucide-loader-circle" class="size-4 animate-spin text-muted" />
              </div>
              <p v-else class="flex items-center gap-1.5 text-sm text-highlighted">
                <UIcon name="i-lucide-lock" class="size-3.5 text-muted" />
                <span class="font-semibold tabular-nums">{{ tarefa.points }}</span>
                <span class="text-xs text-muted">{{ t.painel.semPermissao }}</span>
              </p>
            </UFormField>

            <div v-if="comRegras" class="border-t border-primary/15 pt-3">
              <p class="mb-1.5 text-xs font-semibold text-toned">{{ t.painel.comoCalculado }}</p>
              <p class="mb-2 text-xs text-muted">{{ origemDaPontuacao(tarefa.pontuacao, t) }}</p>
              <ul v-if="tarefa.pontuacao && (tarefa.pontuacao.origem === 'regras-do-workspace' || tarefa.pontuacao.origem === 'regras-do-fluxo')" class="space-y-1 text-sm">
                <li class="flex justify-between gap-3 text-toned"><span>{{ t.explica.baseLonga }}</span><span class="tabular-nums">{{ tarefa.pontuacao.base }}</span></li>
                <li v-for="(p, i) in tarefa.pontuacao.parcelas" :key="i" class="flex justify-between gap-3">
                  <span class="text-highlighted">{{ rotuloDaParcela(p, t) }}</span>
                  <span class="font-medium tabular-nums" :class="p.peso < 0 ? 'text-error' : 'text-success'">{{ comSinal(p.peso) }}</span>
                </li>
                <li v-if="tarefa.pontuacao.ajuste" class="flex items-start gap-1 text-xs text-toned"><UIcon name="i-lucide-triangle-alert" class="mt-0.5 size-3.5 shrink-0 text-warning" />{{ ajuste(tarefa.pontuacao, t).trim() }}</li>
                <li class="flex justify-between gap-3 border-t border-default pt-1 font-semibold text-highlighted"><span>{{ t.painel.total }}</span><span class="tabular-nums">{{ tarefa.points }}</span></li>
              </ul>
              <p v-if="podeEditar && tarefa.pontuacao && tarefa.pontuacao.origem !== 'manual'" class="mt-2 text-xs text-muted">{{ t.painel.avisoAMao }}</p>
            </div>
          </section>

          <p class="text-xs font-semibold uppercase text-toned">{{ t.painel.datas }}</p>
          <UFormField :label="t.camposDaTarefa.vencimento" :description="t.nova.vencimentoAjuda">
            <UInput :model-value="tarefa.due_date ?? ''" type="date" class="w-56" disabled />
          </UFormField>
        </div>
      </div>
    </template>
  </USlideover>
</template>
