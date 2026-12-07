<script setup lang="ts">
/**
 * O modal "Nova Visualização", resumido. Copiado do develop (05/12/2026):
 * nome, tipo (Tabela ou Kanban), campos disponíveis e colunas selecionadas na
 * tabela; agrupar e ordenar cartões no kanban.
 *
 * PROPOSTA (épico 1): "Pontos" entra na lista de campos da tabela e nas
 * opções de "Ordenar cartões em cada coluna por". Hoje não está em nenhuma.
 * Maquete: Ícone, Descrição, construtor do cartão, Filtros e Visibilidade
 * ficam fora; Salvar só fecha.
 */
import type { Textos } from './textosPontos'

const props = defineProps<{ t: Textos, semPontos?: boolean }>()
const aberto = defineModel<boolean>('open', { required: true })
const toast = useToast()

const nome = ref('')
const tipo = ref<'tabela' | 'kanban'>('tabela')
const busca = ref('')
type Campo = { chave: string, rotulo: string, tipo: string, novo?: boolean }
const campos = computed<Campo[]>(() => [
  { chave: 'id', rotulo: 'ID', tipo: 'EnlNumber' },
  { chave: 'name', rotulo: props.t.camposDaTarefa.nome, tipo: 'inputText' },
  { chave: 'created_at', rotulo: props.t.visualizacao.criadaEm, tipo: 'EnlCalendar' },
  { chave: 'due_date', rotulo: props.t.camposDaTarefa.vencimento, tipo: 'EnlCalendar' },
  { chave: 'final_due_date', rotulo: props.t.nova.prazoFinal, tipo: 'EnlCalendar' },
  { chave: 'status', rotulo: props.t.camposDaTarefa.status, tipo: 'radioButton' },
  { chave: 'assigned_to', rotulo: props.t.camposDaTarefa.responsavel, tipo: 'EnlDropdown' },
  { chave: 'collaborators', rotulo: props.t.nova.colaboradores, tipo: 'multiSelect' },
  { chave: 'priority', rotulo: props.t.camposDaTarefa.prioridade, tipo: 'radioButton' },
  ...(props.semPontos ? [] : [{ chave: 'points', rotulo: props.t.camposDaTarefa.pontos, tipo: 'EnlNumber', novo: true }]),
  { chave: 'description', rotulo: props.t.nova.descricao, tipo: 'EnHtml' },
])
const selecionadas = ref<string[]>([])
const disponiveis = computed(() => campos.value.filter(c => !selecionadas.value.includes(c.chave) && c.rotulo.toLowerCase().includes(busca.value.toLowerCase())))
const ordenarPor = ref('updated_at')
const opcoesDeOrdem = computed(() => [
  { label: props.t.visualizacao.atualizacao, value: 'updated_at' },
  { label: props.t.visualizacao.criadaEm, value: 'created_at' },
  { label: props.t.camposDaTarefa.vencimento, value: 'due_date' },
  { label: props.t.camposDaTarefa.prioridade, value: 'priority' },
  ...(props.semPontos ? [] : [{ label: `${props.t.camposDaTarefa.pontos} (${props.t.novo})`, value: 'points' }]),
])
watch(aberto, (v) => {
  if (v) {
    nome.value = ''
    selecionadas.value = []
    busca.value = ''
  }
})
function salvar() {
  aberto.value = false
  toast.add({ title: props.t.visualizacao.salva, icon: 'i-lucide-check', color: 'success' })
}
</script>

<template>
  <UModal v-model:open="aberto" :title="t.visualizacao.titulo" :ui="{ content: 'max-w-2xl', body: 'space-y-4' }">
    <template #body>
      <UFormField :label="t.visualizacao.nome" required>
        <UInput v-model="nome" :placeholder="t.visualizacao.nomePlaceholder" class="w-full" />
      </UFormField>
      <UFormField :label="t.visualizacao.tipo">
        <div class="flex gap-2">
          <UButton :label="t.visualizacao.tabela" icon="i-lucide-table" :variant="tipo === 'tabela' ? 'subtle' : 'outline'" :color="tipo === 'tabela' ? 'primary' : 'neutral'" @click="tipo = 'tabela'" />
          <UButton :label="t.visualizacao.kanban" icon="i-lucide-kanban" :variant="tipo === 'kanban' ? 'subtle' : 'outline'" :color="tipo === 'kanban' ? 'primary' : 'neutral'" @click="tipo = 'kanban'" />
        </div>
      </UFormField>

      <div v-if="tipo === 'tabela'" class="grid gap-3 sm:grid-cols-2">
        <div class="rounded-lg border border-default">
          <p class="border-b border-default px-3 py-2 text-xs font-semibold uppercase text-toned">{{ t.visualizacao.disponiveis }}</p>
          <div class="p-2">
            <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.visualizacao.buscarCampos" size="sm" class="mb-2 w-full" />
            <ul class="max-h-60 overflow-y-auto">
              <li v-for="c in disponiveis" :key="c.chave">
                <button
                  type="button"
                  class="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm transition-colors hover:bg-elevated"
                  :class="c.novo ? 'bg-primary/5 ring ring-primary/20' : ''"
                  @click="selecionadas.push(c.chave)"
                >
                  <UIcon name="i-lucide-circle-plus" class="size-4 text-muted" />
                  <span class="flex-1 text-highlighted">{{ c.rotulo }}</span>
                  <UBadge v-if="c.novo" :label="t.novo" color="primary" variant="subtle" size="xs" />
                  <span class="text-[11px] text-dimmed">{{ c.tipo }}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div class="rounded-lg border border-default">
          <p class="border-b border-default px-3 py-2 text-xs font-semibold uppercase text-toned">{{ t.visualizacao.selecionadas(selecionadas.length) }}</p>
          <ul class="p-2">
            <li v-if="!selecionadas.length" class="py-8 text-center text-xs text-muted">{{ t.visualizacao.nenhumaColuna }}</li>
            <li v-for="k in selecionadas" :key="k" class="flex items-center gap-2 rounded px-2 py-1.5 text-sm">
              <UIcon name="i-lucide-grip-vertical" class="size-4 text-dimmed" />
              <span class="flex-1 text-highlighted">{{ campos.find(c => c.chave === k)?.rotulo }}</span>
              <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.visualizacao.tirar" @click="selecionadas = selecionadas.filter(x => x !== k)" />
            </li>
          </ul>
        </div>
      </div>

      <div v-else class="grid gap-3 sm:grid-cols-2">
        <UFormField :label="t.visualizacao.agruparPor">
          <USelect model-value="status" :items="[{ label: t.camposDaTarefa.status, value: 'status' }]" class="w-full" />
        </UFormField>
        <UFormField :label="t.visualizacao.ordenarPor">
          <USelect v-model="ordenarPor" :items="opcoesDeOrdem" class="w-full" />
        </UFormField>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton :label="t.salvar" :disabled="!nome.trim()" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
