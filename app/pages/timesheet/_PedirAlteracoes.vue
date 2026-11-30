<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): o modal "Solicitar alterações e liberar a semana".
 * Do ClickUp (30/11/2026, visto em tela): o título diz que a semana se
 * desbloqueia, o texto explica o efeito e o comentário é opcional.
 * O acréscimo do ENSPACE: as linhas apontadas na grade entram no pedido, cada
 * uma com o seu ajuste. Sem linha apontada, o texto passa a ser obrigatório.
 */
import { useTimesheet } from './estado'

const aberto = defineModel<boolean>('open', { default: false })
const props = defineProps<{ nome: string, apontadas: Record<number, string> }>()
const emit = defineEmits<{ confirmar: [motivo: string], remover: [tarefa: number] }>()

const ts = useTimesheet()
const { t } = ts

const ids = computed(() => Object.keys(props.apontadas).map(Number))
const nomeDaLinha = (id: number) => ts.nomeDaTarefa(id || null)
const motivo = ref('')
const tentou = ref(false)
const invalido = computed(() => !ids.value.length && !motivo.value.trim())
watch(aberto, (v) => { if (v) { motivo.value = ''; tentou.value = false } })

function confirmar() {
  tentou.value = true
  if (invalido.value) return
  emit('confirmar', motivo.value.trim())
  aberto.value = false
}
</script>

<template>
  <UModal v-model:open="aberto" :title="t.revisao.solicitarTitulo" :description="t.revisao.solicitarExplica(nome)" :ui="{ content: 'sm:max-w-lg' }">
    <template #body>
      <div class="flex flex-col gap-4">
        <div>
          <p class="mb-1.5 text-sm font-medium text-highlighted">{{ t.revisao.linhasApontadas }}</p>
          <ul v-if="ids.length" class="flex flex-col divide-y divide-default overflow-hidden rounded-md border border-default">
            <li v-for="id in ids" :key="id" class="flex animate-[entrada_.2s_ease-out] items-start gap-2 px-3 py-2 text-sm">
              <UIcon name="i-lucide-message-square-warning" class="mt-0.5 size-4 shrink-0 text-warning" />
              <div class="min-w-0 flex-1">
                <p class="truncate font-medium" :class="id ? 'text-highlighted' : 'italic text-muted'">{{ nomeDaLinha(id) }}</p>
                <p class="text-xs text-toned">{{ apontadas[id] }}</p>
              </div>
              <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.revisao.removerApontamento" @click="emit('remover', id)" />
            </li>
          </ul>
          <p v-else class="rounded-md border border-dashed border-default px-3 py-2 text-xs text-muted">{{ t.revisao.nenhumaApontada }}</p>
        </div>
        <UFormField
          :label="t.revisao.oQueMudar"
          :help="ids.length ? t.aprovacoes.aprovadorAvisa : t.revisao.oQueMudarAjuda"
          :required="!ids.length"
          :error="tentou && invalido ? t.revisao.obrigatorioSemLinha : undefined"
        >
          <UTextarea v-model="motivo" :placeholder="t.aprovacoes.motivoPlaceholder" :rows="3" autoresize class="w-full" autofocus />
        </UFormField>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.geral.cancelar" color="neutral" variant="outline" @click="aberto = false" />
        <UButton :label="t.aprovacoes.solicitar" icon="i-lucide-message-square-warning" color="warning" @click="confirmar" />
      </div>
    </template>
  </UModal>
</template>
