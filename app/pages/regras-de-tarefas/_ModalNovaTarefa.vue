<script setup lang="ts">
/**
 * O modal "Nova tarefa", copiado do develop (05/12/2026): Nome, Descrição,
 * Responsável, Colaboradores, Prioridade, Vencimento e Prazo final.
 *
 * PROPOSTA: o campo "Pontos", depois de Prioridade.
 * - Épico 1: número inteiro, a partir de 0, começando em 0.
 * - Épico 2: com regras do workspace, começa com o cálculo das regras sobre
 *   os campos da tarefa (a tarefa criada aqui não tem item) e mostra a conta.
 *   Quem cria pode trocar o número; aí a tarefa fica "definida à mão".
 *
 * Maquete: a Descrição é texto simples (no produto, editor de texto rico).
 */
import type { ConfiguracaoDePontuacao, MemoriaDaPontuacao, Prioridade, TarefaRapida } from './mocksPontos'
import type { Textos } from './textosPontos'
import { membros, novaReferencia, novoId, valoresDaTarefa } from './mocksPontos'
import { calcular } from './pontuacao'
import { explicacao } from './rotulos'

const props = defineProps<{ t: Textos, comRegras: boolean, regras: ConfiguracaoDePontuacao, semPontos?: boolean }>()
const aberto = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ criar: [tarefa: TarefaRapida] }>()

const nome = ref('')
const descricao = ref('')
const responsavel = ref<number | undefined>()
const colaboradores = ref<number[]>([])
const prioridade = ref<Prioridade>('normal')
const vencimento = ref('')
const prazoFinal = ref('')
const pontosAMao = ref<number | null>(null)
const tentou = ref(false)
const criando = ref(false)

watch(aberto, (v) => {
  if (!v) return
  nome.value = ''
  descricao.value = ''
  responsavel.value = undefined
  colaboradores.value = []
  prioridade.value = 'normal'
  vencimento.value = ''
  prazoFinal.value = ''
  pontosAMao.value = null
  tentou.value = false
})

const calculo = computed(() => calcular(props.regras, valoresDaTarefa({ priority: prioridade.value, assigned_to: responsavel.value ?? null, due_date: vencimento.value || null, item: null })))
const pontos = computed(() => pontosAMao.value ?? (props.comRegras ? calculo.value.total : 0))
const memoria = computed<MemoriaDaPontuacao>(() => pontosAMao.value !== null || !props.comRegras
  ? { origem: 'manual', base: 0, parcelas: [] }
  : { origem: 'regras-do-workspace', ...calculo.value.memoria })

const opcoesDeMembro = membros.map(m => ({ label: m.nome, value: m.id }))
const prioridades = computed(() => (['low', 'normal', 'high', 'urgent'] as const).map(p => ({ label: props.t.prioridades[p], value: p })))

function criar() {
  tentou.value = true
  if (!nome.value.trim()) return
  criando.value = true
  setTimeout(() => {
    criando.value = false
    emit('criar', {
      familia: 'rapida',
      type: 'generic',
      id: novoId(),
      reference: novaReferencia(),
      name: nome.value.trim(),
      description: descricao.value,
      status: 'pending',
      priority: prioridade.value,
      due_date: vencimento.value ? vencimento.value.slice(0, 10) : null,
      created_at: '2026-12-05T10:30:00',
      assigned_to: responsavel.value ?? null,
      item: null,
      points: pontos.value,
      pontuacao: (pontosAMao.value === null && !props.comRegras) ? null : memoria.value,
    })
    aberto.value = false
  }, 500)
}
</script>

<template>
  <UModal v-model:open="aberto" :title="t.nova.titulo" :ui="{ content: 'max-w-xl', body: 'space-y-5' }">
    <template #body>
      <UFormField :label="t.camposDaTarefa.nome" required :error="tentou && !nome.trim() ? t.nova.nomeObrigatorio : undefined">
        <UInput v-model="nome" :placeholder="t.nova.digite" class="w-full" autofocus />
      </UFormField>
      <UFormField :label="t.nova.descricao">
        <UTextarea v-model="descricao" :placeholder="t.nova.dica" :rows="3" class="w-full" />
      </UFormField>
      <UFormField :label="t.camposDaTarefa.responsavel">
        <USelect v-model="responsavel" :items="opcoesDeMembro" :placeholder="t.nova.selecione" class="w-full" />
      </UFormField>
      <UFormField :label="t.nova.colaboradores">
        <USelectMenu v-model="colaboradores" :items="opcoesDeMembro" value-key="value" multiple :placeholder="t.nova.selecione" class="w-full" />
      </UFormField>
      <UFormField :label="t.camposDaTarefa.prioridade">
        <URadioGroup v-model="prioridade" :items="prioridades" orientation="horizontal" />
      </UFormField>

      <!-- PROPOSTA: Pontos -->
      <UFormField
        v-if="!semPontos"
        :label="t.camposDaTarefa.pontos"
        :help="comRegras && pontosAMao === null ? undefined : t.nova.pontosAjuda"
        class="rounded-lg bg-primary/5 p-3 ring ring-primary/20"
      >
        <div class="flex flex-wrap items-center gap-3">
          <UInputNumber
            :model-value="pontos"
            :min="0"
            :step="1"
            class="w-32"
            @update:model-value="v => pontosAMao = Math.max(0, Math.trunc(v ?? 0))"
          />
          <UButton
            v-if="comRegras && pontosAMao !== null"
            :label="t.nova.usarCalculo(calculo.total)"
            icon="i-lucide-rotate-ccw"
            color="neutral"
            variant="outline"
            size="xs"
            @click="pontosAMao = null"
          />
        </div>
        <p v-if="comRegras && pontosAMao === null" class="mt-1.5 flex items-start gap-1.5 text-xs text-toned" aria-live="polite">
          <UIcon name="i-lucide-calculator" class="mt-0.5 size-3.5 shrink-0 text-primary" />
          <span>{{ t.nova.pelasRegras }} {{ explicacao({ points: pontos, pontuacao: memoria }, t) }}</span>
        </p>
        <p v-else-if="comRegras" class="mt-1.5 text-xs text-muted">{{ t.nova.definidoAMao }}</p>
      </UFormField>

      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField :label="t.camposDaTarefa.vencimento" :description="t.nova.vencimentoAjuda">
          <UInput v-model="vencimento" type="datetime-local" class="w-full" />
        </UFormField>
        <UFormField :label="t.nova.prazoFinal" :description="t.nova.prazoFinalAjuda">
          <UInput v-model="prazoFinal" type="datetime-local" class="w-full" />
        </UFormField>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton :label="t.nova.criar" :loading="criando" @click="criar" />
      </div>
    </template>
  </UModal>
</template>
