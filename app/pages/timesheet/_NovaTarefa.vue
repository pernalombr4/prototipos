<script setup lang="ts">
/**
 * PROPOSTA: o formulário de criação da tarefa rápida, aberto pelo "+ Nova
 * tarefa" do rodapé do seletor de tarefa. É o mesmo atalho do campo de
 * relacionamento do produto (o rodapé com "+ Novo(a)" que abre o formulário de
 * criação). O que foi buscado vira o nome.
 * Usado na grade ("+ Adicionar tarefa", rodada 7) e no campo Tarefa do
 * formulário "Registrar tempo" do timer do topo (rodada 9).
 */
import type { TarefaRapida } from './mocks'
import { pessoas } from './mocks'
import { useTimesheet } from './estado'

const aberto = defineModel<boolean>('open', { default: false })
const props = defineProps<{ nomeInicial?: string, quem: number }>()
const emit = defineEmits<{ criada: [id: number] }>()

const ts = useTimesheet()
const { t } = ts

const salvando = ref(false)
const nova = ref({ name: '', description: '', assigned_to: props.quem as number | undefined, priority: 'normal' as TarefaRapida['priority'], due: '', finalDue: '' })
const opcoesDePessoa = computed(() => pessoas.filter(p => p.tipo !== 'viewer').map(p => ({ value: p.id, label: p.nome })))
const prioridades = computed(() => (['low', 'normal', 'high', 'urgent'] as const).map(p => ({ value: p, label: t.value.prioridade[p] })))

watch(aberto, (v) => {
  if (v) nova.value = { name: (props.nomeInicial ?? '').trim(), description: '', assigned_to: props.quem, priority: 'normal', due: '', finalDue: '' }
})

async function criar() {
  if (nova.value.name.trim().length < 2) return
  salvando.value = true
  await new Promise(r => setTimeout(r, 350))
  const x = ts.criarTarefa({
    name: nova.value.name.trim(), description: nova.value.description, assigned_to: nova.value.assigned_to ?? null,
    priority: nova.value.priority, due_date: nova.value.due ? new Date(`${nova.value.due}T18:00`) : null,
  } as Pick<TarefaRapida, 'name' | 'description' | 'assigned_to' | 'priority' | 'due_date'>)
  salvando.value = false
  aberto.value = false
  emit('criada', x.id)
}
</script>

<template>
  <UModal v-model:open="aberto" :title="t.timesheet.novaTarefaTitulo" :ui="{ footer: 'justify-end' }">
    <template #body>
      <form class="grid grid-cols-1 gap-4 sm:grid-cols-2" @submit.prevent="criar">
        <UFormField :label="t.painel.nome" required size="sm" class="sm:col-span-2">
          <UInput v-model="nova.name" size="sm" class="w-full" autofocus />
        </UFormField>
        <UFormField :label="t.painel.descricao" size="sm" class="sm:col-span-2">
          <UTextarea v-model="nova.description" :rows="3" size="sm" class="w-full" />
        </UFormField>
        <UFormField :label="t.painel.responsavel" size="sm" class="sm:col-span-2">
          <USelectMenu v-model="nova.assigned_to" :items="opcoesDePessoa" value-key="value" size="sm" class="w-full" :search-input="{ placeholder: t.config.buscar }" />
        </UFormField>
        <UFormField :label="t.painel.prioridade" size="sm" class="sm:col-span-2">
          <USelect v-model="nova.priority" :items="prioridades" size="sm" class="w-full" />
        </UFormField>
        <UFormField :label="t.painel.vencimento" size="sm">
          <UInput v-model="nova.due" type="date" size="sm" class="w-full" />
        </UFormField>
        <UFormField :label="t.painel.prazoFinal" size="sm">
          <UInput v-model="nova.finalDue" type="date" size="sm" class="w-full" />
        </UFormField>
      </form>
    </template>
    <template #footer>
      <UButton :label="t.geral.cancelar" color="neutral" variant="outline" size="sm" @click="aberto = false" />
      <UButton :label="t.timesheet.criar" icon="i-lucide-plus" size="sm" :loading="salvando" :disabled="nova.name.trim().length < 2" @click="criar" />
    </template>
  </UModal>
</template>
