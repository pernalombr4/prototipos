<script setup lang="ts">
/**
 * Tela 5. Ações › Operações de tarefas: nó novo (PROPOSTA inteira). Rodada 4: deixou de ser "Tarefas do item"
 * (listar, concluir, cancelar) e virou um CRUD de tarefas, como o CRUD de itens: busca tarefas por critérios (o item
 * vinculado é um deles) e lê, atualiza ou exclui o que achou.
 *
 * Do código (develop, 2026-12-05): a tarefa tem status pendente, em andamento, bloqueada e concluída; não existe
 * "cancelada" (quem cancela hoje exclui); a tarefa que um fluxo espera não se exclui. O develop não tem nó que leia,
 * mude ou exclua tarefa; hoje isso sai em nós HTTP para a API de tarefas.
 *
 * Fora desta versão, de propósito: Criar (o nó Tarefa já cria e espera), Cancelar (pede status novo) e concluir
 * aprovação ou formulário pelo fluxo. A prévia filtra as tarefas do item de exemplo em memória, com a regra do nó.
 */
import type { CampoDaTarefa, ConfiguracaoDeTarefas, Desfecho, TarefaDoMock } from './mocks'
import type { Textos } from './textos'
import { AGORA, desfecho, pendenciaEncerrada, responsaveis, tarefasDaPendencia, tarefasQueAtendem } from './mocks'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'

const props = defineProps<{ t: Textos }>()
const config = defineModel<ConfiguracaoDeTarefas>('config', { required: true })

const tt = computed(() => props.t.tarefas)
const fmt = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit' }))

const operacoes = computed(() => (['lerVarias', 'atualizar', 'excluir'] as const).map(k => ({ value: k, label: tt.value.operacoes[k].label, ajuda: tt.value.operacoes[k].ajuda })))
const opcoes = (o: Record<string, string>) => Object.entries(o).map(([value, label]) => ({ value, label }))
const status = computed(() => opcoes(tt.value.statusOpcoes))
const tipos = computed(() => opcoes(tt.value.tipos))
const prazos = computed(() => opcoes(tt.value.prazos))
const origens = computed(() => opcoes(tt.value.origens))
const prioridades = computed(() => opcoes(tt.value.prioridades))
const pessoas = computed(() => [{ value: '*', label: tt.value.qualquerResponsavel }, ...responsaveis.map(r => ({ value: r, label: r }))])
const pessoasParaMudar = responsaveis.map(r => ({ value: r, label: r }))
const camposDeMudar: CampoDaTarefa[] = ['status', 'responsavel', 'prazo', 'prioridade']

const atendem = computed(() => new Set(tarefasQueAtendem(config.value).map(x => x.id)))
const linhas = computed(() => tarefasDaPendencia.map(x => ({ x, d: desfecho(config.value, x, atendem.value.has(x.id)) })))
const pegas = computed(() => linhas.value.filter(l => l.d === 'entra' || l.d === 'parcial').length)
const recusadas = computed(() => linhas.value.filter(l => l.d === 'recusada').length)

const atrasada = (x: TarefaDoMock) => !!x.due_date && x.due_date < AGORA && x.status !== 'completed'

function porque(x: TarefaDoMock, d: Desfecho) {
  if (d !== 'recusada' && d !== 'parcial') return ''
  if (config.value.operacao === 'excluir') return tt.value.porque.excluir(x.fluxoEsperando!)
  if (x.fluxoEsperando) return tt.value.porque.esperada(x.fluxoEsperando)
  return tt.value.porque.concluir
}

const icone: Record<Desfecho, string> = { fora: 'i-lucide-square', entra: 'i-lucide-square-check', parcial: 'i-lucide-square-dot', recusada: 'i-lucide-square-x' }
const corDoIcone: Record<Desfecho, string> = { fora: 'text-muted', entra: 'text-primary', parcial: 'text-warning', recusada: 'text-error' }
const corDoStatus: Record<string, 'neutral' | 'info' | 'success' | 'warning'> = { pending: 'neutral', working: 'info', blocked: 'warning', completed: 'success' }
</script>

<template>
  <section class="space-y-4">
    <UFormField :label="t.modal.nomeDoNo">
      <template #hint><AjudaDoCampo :texto="t.modal.ajudaNome" /></template>
      <UInput v-model="config.label" class="w-full" />
    </UFormField>
    <UFormField :label="tt.operacao">
      <SelecaoComAjuda v-model="config.operacao" :items="operacoes" :rotulo-da-ajuda="t.modal.sobreAOpcao" />
    </UFormField>
  </section>

  <USeparator />

  <section class="space-y-4">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ tt.secoes.quais }}</h3>
    <UFormField :label="tt.item" :help="tt.itemAjuda">
      <UInput v-model="config.item" icon="i-lucide-braces" class="w-full font-mono" :ui="{ base: 'text-xs' }">
        <template v-if="config.item" #trailing>
          <UBadge color="primary" variant="subtle" size="sm">{{ t.variaveis.item }} {{ t.modal.gatilho }}</UBadge>
        </template>
      </UInput>
    </UFormField>
    <div class="grid gap-4 sm:grid-cols-2">
      <UFormField :label="tt.status">
        <USelectMenu v-model="config.status" :items="status" value-key="value" multiple :search-input="false" class="w-full" />
      </UFormField>
      <UFormField :label="tt.tipo">
        <USelectMenu v-model="config.tipos" :items="tipos" value-key="value" multiple :search-input="false" :placeholder="tt.qualquerTipo" class="w-full" />
      </UFormField>
      <UFormField :label="tt.responsavel">
        <USelect v-model="config.responsavel" :items="pessoas" class="w-full" />
      </UFormField>
      <UFormField :label="tt.prazo">
        <USelect v-model="config.prazo" :items="prazos" class="w-full" />
      </UFormField>
      <UFormField :label="tt.origem">
        <USelect v-model="config.origem" :items="origens" class="w-full" />
      </UFormField>
      <UFormField :label="tt.limite">
        <UInputNumber v-model="config.limite" :min="1" :max="500" :locale="t.locale" class="w-32" />
      </UFormField>
    </div>
  </section>

  <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
    <div v-if="config.operacao === 'atualizar'" class="space-y-6">
      <USeparator />
      <section class="space-y-4">
        <div>
          <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ tt.secoes.mudar }}</h3>
          <p class="mt-1 text-xs text-muted">{{ tt.mudarAjuda }}</p>
        </div>
        <div v-for="c in camposDeMudar" :key="c" class="grid items-start gap-3 sm:grid-cols-[10rem_1fr]">
          <USwitch v-model="config.mudar[c].ligado" :label="tt.campos[c]" class="pt-1.5" />
          <div class="space-y-1">
            <USelect v-if="c === 'status'" v-model="config.mudar.status.valor" :items="status" :disabled="!config.mudar.status.ligado" :aria-label="tt.campos.status" class="w-full" />
            <USelect v-else-if="c === 'responsavel'" v-model="config.mudar.responsavel.valor" :items="pessoasParaMudar" :disabled="!config.mudar.responsavel.ligado" :aria-label="tt.campos.responsavel" class="w-full" />
            <UInput v-else-if="c === 'prazo'" v-model="config.mudar.prazo.valor" icon="i-lucide-braces" :disabled="!config.mudar.prazo.ligado" :aria-label="tt.campos.prazo" class="w-full font-mono" :ui="{ base: 'text-xs' }" />
            <USelect v-else v-model="config.mudar.prioridade.valor" :items="prioridades" :disabled="!config.mudar.prioridade.ligado" :aria-label="tt.campos.prioridade" class="w-full" />
            <p v-if="c === 'status' && config.mudar.status.ligado" class="text-xs text-muted">{{ tt.statusAjuda }}</p>
          </div>
        </div>
      </section>
    </div>
  </Transition>

  <USeparator />

  <section class="space-y-3">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ tt.secoes.previa }}</h3>
    <div class="rounded-lg border border-default">
      <div class="flex flex-wrap items-center gap-2 border-b border-default px-3 py-2">
        <span class="flex-1 text-xs text-muted">{{ tt.previa(pendenciaEncerrada.reference) }}</span>
        <span role="status" class="flex gap-1.5">
          <UBadge :color="pegas ? 'primary' : 'neutral'" variant="subtle" size="sm">{{ pegas ? tt.resumo[config.operacao](pegas) : tt.nenhuma }}</UBadge>
          <UBadge v-if="recusadas" color="error" variant="subtle" size="sm">{{ tt.recusadas(recusadas) }}</UBadge>
        </span>
      </div>
      <ul class="divide-y divide-(--ui-border) text-sm">
        <li
          v-for="({ x, d }, i) in linhas"
          :key="x.id"
          class="flex items-start gap-3 px-3 py-2 transition-colors duration-200"
          :class="d === 'entra' || d === 'parcial' ? 'bg-primary/5' : ''"
          :style="{ animation: `entrada .3s ease-out ${i * 40}ms backwards` }"
        >
          <UIcon :name="icone[d]" class="mt-0.5 size-4 shrink-0" :class="corDoIcone[d]" aria-hidden="true" />
          <span class="min-w-0 flex-1">
            <span class="sr-only">{{ tt.desfechos[d] }}:</span>
            <span
              class="block truncate"
              :class="[d === 'entra' || d === 'parcial' ? 'font-medium text-highlighted' : 'text-muted', d === 'entra' && config.operacao === 'excluir' ? 'line-through decoration-error/60' : '']"
            >{{ x.name }}</span>
            <span class="block truncate text-xs text-muted">
              {{ tt.tipos[x.type] }} · {{ x.responsavelNome }} · {{ x.due_date ? tt.prazoEm(fmt.format(x.due_date)) : tt.semPrazo }}
            </span>
            <!-- texto em tom neutro (contraste 4,5:1 no fundo rosa); a cor do desfecho fica no ícone -->
            <span v-if="porque(x, d)" class="mt-0.5 flex items-start gap-1 text-xs text-toned">
              <UIcon :name="d === 'recusada' ? 'i-lucide-circle-x' : 'i-lucide-triangle-alert'" class="mt-px size-3.5 shrink-0" :class="d === 'recusada' ? 'text-error' : 'text-warning'" aria-hidden="true" />
              {{ porque(x, d) }}
            </span>
          </span>
          <span class="flex shrink-0 flex-wrap justify-end gap-1">
            <UBadge v-if="x.fluxoEsperando" color="info" variant="outline" size="sm" icon="i-lucide-hourglass">{{ tt.fluxoEspera }}</UBadge>
            <UBadge v-if="atrasada(x)" color="warning" variant="subtle" size="sm">{{ tt.atrasada }}</UBadge>
            <UBadge :color="corDoStatus[x.status]" variant="subtle" size="sm">{{ tt.statusOpcoes[x.status] }}</UBadge>
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>
