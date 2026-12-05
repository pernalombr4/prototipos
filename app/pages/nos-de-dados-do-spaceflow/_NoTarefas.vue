<script setup lang="ts">
/**
 * Tela 5. Ações › Tarefas do item: nó novo (PROPOSTA inteira). O develop não tem nó que liste, conclua ou cancele
 * tarefa (lido no código); hoje isso sai em 2 nós HTTP para a API de tarefas.
 *
 * A prévia filtra as tarefas do item de exemplo em memória, com o mesmo filtro do nó.
 */
import type { ConfiguracaoDeTarefas, StatusDaTarefa } from './mocks'
import type { Textos } from './textos'
import { AGORA, fluxosComTarefas, pendenciaEncerrada, tarefasDaPendencia, tarefasQueAtendem } from './mocks'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'

const props = defineProps<{ t: Textos }>()
const config = defineModel<ConfiguracaoDeTarefas>('config', { required: true })

const tt = computed(() => props.t.tarefas)
const fmt = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit' }))

const acoes = computed(() => (['listar', 'concluir', 'cancelar'] as const).map(k => ({ value: k, label: tt.value.acoes[k].label, ajuda: tt.value.acoes[k].ajuda })))
const status = computed(() => (['pending', 'working', 'completed'] as StatusDaTarefa[]).map(k => ({ value: k, label: tt.value.statusOpcoes[k]! })))
const fluxos = computed(() => fluxosComTarefas.map(f => ({ value: f, label: f })))

const pegas = computed(() => new Set(tarefasQueAtendem(config.value).map(x => x.id)))
const atrasada = (d?: Date | null) => !!d && d < AGORA

const corDoStatus: Record<StatusDaTarefa, 'neutral' | 'info' | 'success'> = { pending: 'neutral', working: 'info', completed: 'success' }
</script>

<template>
  <section class="space-y-4">
    <UFormField :label="t.modal.nomeDoNo">
      <template #hint><AjudaDoCampo :texto="t.modal.ajudaNome" /></template>
      <UInput v-model="config.label" class="w-full" />
    </UFormField>
    <UFormField :label="tt.item">
      <template #hint><AjudaDoCampo :texto="tt.itemAjuda" /></template>
      <UInput v-model="config.item" icon="i-lucide-braces" class="w-full font-mono" :ui="{ base: 'text-xs' }">
        <template #trailing>
          <UBadge color="primary" variant="subtle" size="sm">{{ t.variaveis.item }} {{ t.modal.gatilho }}</UBadge>
        </template>
      </UInput>
    </UFormField>
    <UFormField :label="tt.acao">
      <SelecaoComAjuda v-model="config.acao" :items="acoes" :rotulo-da-ajuda="t.modal.sobreAOpcao" />
    </UFormField>
  </section>

  <USeparator />

  <section class="space-y-4">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ tt.secoes.quais }}</h3>
    <UFormField :label="tt.status">
      <USelectMenu v-model="config.status" :items="status" value-key="value" multiple :search-input="false" class="w-full" />
    </UFormField>
    <UFormField :label="tt.deQualFluxo">
      <USelectMenu v-model="config.fluxos" :items="fluxos" value-key="value" multiple :search-input="false" :placeholder="tt.todosOsFluxos" class="w-full" />
    </UFormField>
    <UCheckbox v-model="config.soAtrasadas" :label="tt.soAtrasadas" />
    <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
      <UFormField v-if="config.acao !== 'listar'" :label="config.acao === 'cancelar' ? tt.motivo : tt.comentario" :help="tt.motivoAjuda">
        <UTextarea v-model="config.motivo" :rows="2" autoresize class="w-full" />
      </UFormField>
    </Transition>
  </section>

  <USeparator />

  <section class="space-y-3">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ tt.secoes.previa }}</h3>
    <div class="rounded-lg border border-default">
      <div class="flex items-center gap-2 border-b border-default px-3 py-2">
        <span class="flex-1 text-xs text-muted">{{ tt.previa(pendenciaEncerrada.reference) }}</span>
        <UBadge role="status" :color="pegas.size ?(config.acao === 'cancelar' ? 'error' : config.acao === 'concluir' ? 'success' : 'primary') : 'neutral'" variant="subtle" size="sm">
          {{ pegas.size ? tt.vaoSer[config.acao](pegas.size) : tt.nenhuma }}
        </UBadge>
      </div>
      <ul class="divide-y divide-(--ui-border) text-sm">
        <li
          v-for="(x, i) in tarefasDaPendencia"
          :key="x.id"
          class="flex items-center gap-3 px-3 py-2 transition-colors duration-200"
          :class="pegas.has(x.id) ? 'bg-primary/5' : ''"
          :style="{ animation: `entrada .3s ease-out ${i * 40}ms backwards` }"
        >
          <UIcon :name="pegas.has(x.id) ? 'i-lucide-square-check' : 'i-lucide-square'" class="size-4 shrink-0" :class="pegas.has(x.id) ? 'text-primary' : 'text-muted'" aria-hidden="true" />
          <span class="min-w-0 flex-1">
            <span class="sr-only">{{ pegas.has(x.id) ? tt.entra : tt.ficaDeFora }}:</span>
            <span class="block truncate" :class="[pegas.has(x.id) ? 'font-medium text-highlighted' : 'text-muted', pegas.has(x.id) && config.acao === 'cancelar' ? 'line-through decoration-error/60' : '']">{{ x.title }}</span>
            <span class="block truncate text-xs text-muted">{{ x.flow_name }} · {{ tt.prazo(fmt.format(x.due_date!)) }}</span>
          </span>
          <UBadge v-if="atrasada(x.due_date) && x.normalized_status !== 'completed'" color="warning" variant="subtle" size="sm">{{ tt.atrasada }}</UBadge>
          <UBadge :color="corDoStatus[x.normalized_status!]" variant="subtle" size="sm">{{ tt.statusOpcoes[x.normalized_status!] }}</UBadge>
        </li>
      </ul>
    </div>
  </section>
</template>
