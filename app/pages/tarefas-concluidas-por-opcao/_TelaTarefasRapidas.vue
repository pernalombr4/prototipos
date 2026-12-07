<script setup lang="ts">
/**
 * Tarefas › Rápidas, no quadro por status.
 *
 * CÓPIA do develop via protótipo `pontuacao-de-tarefas` (`index.vue` e `_QuadroDeTarefas.vue`,
 * copiados do develop em 2026-12-05): as abas "Tarefas Rápidas" e "+ Visualizar"; a barra com
 * "Pesquisar tarefas...", "Criado em", "Todo o período", exportar, colunas, arquivadas, lixeira e
 * "+ Nova tarefa" com seta; "Filtros por campo"; as 4 raias com ícone, contagem, ponto de cor e fundo em
 * degradê; o cartão com título, ⋮, avatar, prioridade e criação; o rodapé com a paginação.
 * O cartão mostra a referência do item ligado, que abre a tela do item; no develop, a referência
 * aparece no painel da tarefa.
 *
 * PROPOSTA, e só ela: o botão "Regras" da barra, que abre o painel "Regras das Tarefas Rápidas".
 */
import type { Textos } from './textos'
import { COR_RAPIDA, STATUS_RAPIDA, type StatusRapida, type TarefaRapida } from './mocks'
import { useTarefasPorOpcao } from './estado'
import PainelRegras from './_PainelRegras.vue'

const props = defineProps<{ t: Textos }>()
const { tarefas, demanda, abrirItem, regrasAbertas } = useTarefasPorOpcao()
const idioma = useIdioma()
const toast = useToast()

const busca = ref('')
const rapidas = computed(() => tarefas.value.filter((x): x is TarefaRapida =>
  x.familia === 'rapida' && !x.archived && !x.deleted
  && (!busca.value || x.name.toLowerCase().includes(busca.value.toLowerCase()))))

const RAIAS: Record<StatusRapida, { icone: string, fundo: string }> = {
  pending: { icone: 'i-lucide-circle-ellipsis', fundo: 'from-info/5' },
  working: { icone: 'i-lucide-circle-dashed', fundo: 'from-warning/10' },
  blocked: { icone: 'i-lucide-circle-pause', fundo: 'from-error/10' },
  completed: { icone: 'i-lucide-circle-check', fundo: 'from-success/10' },
}
const PONTO: Record<string, string> = { info: 'bg-info', warning: 'bg-warning', error: 'bg-error', success: 'bg-success' }
const porRaia = (s: StatusRapida) => rapidas.value.filter(x => x.status === s)

const corDaPrioridade = { low: 'info', normal: 'neutral', high: 'warning', urgent: 'error' } as const
const iniciais = (nome: string) => nome.split(' ').map(p => p[0]).slice(0, 2).join('')
const data = (iso: string) => new Date(iso).toLocaleString(idioma.value, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })

const ferramentas = computed(() => [
  { icone: 'i-lucide-download', rotulo: props.t.tarefasRapidas.exportar },
  { icone: 'i-lucide-columns-3', rotulo: props.t.tarefasRapidas.colunas },
  { icone: 'i-lucide-archive', rotulo: props.t.tarefasRapidas.arquivadas },
  { icone: 'i-lucide-trash-2', rotulo: props.t.tarefasRapidas.lixeira },
])

function fora() {
  toast.add({ title: props.t.casca.foraDoPrototipo, icon: 'i-lucide-info', color: 'neutral' })
}
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-3 p-4">
    <!-- Abas (cópia) -->
    <div class="flex items-center gap-1 border-b border-default" role="tablist">
      <button type="button" role="tab" aria-selected="true" class="-mb-px flex items-center gap-1.5 border-b-2 border-primary px-3 py-2 text-sm font-medium text-highlighted">
        <UIcon name="i-lucide-kanban" class="size-4" />{{ t.tarefasRapidas.abas.rapidas }}
      </button>
      <UButton :label="t.tarefasRapidas.abas.visualizar" icon="i-lucide-plus" color="neutral" variant="ghost" size="sm" class="ml-1" @click="fora" />
    </div>

    <!-- Barra (cópia), com o botão Regras -->
    <div class="flex flex-wrap items-center gap-2">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.tarefasRapidas.pesquisar" class="w-64" :aria-label="t.tarefasRapidas.pesquisar" />
      <USelect model-value="criado" :items="[{ label: t.tarefasRapidas.criadoEm, value: 'criado' }]" icon="i-lucide-calendar" class="w-36" :aria-label="t.tarefasRapidas.criadoEm" />
      <USelect model-value="todos" :items="[{ label: t.tarefasRapidas.todoOPeriodo, value: 'todos' }]" class="w-40" :aria-label="t.tarefasRapidas.todoOPeriodo" />
      <div class="ml-auto flex items-center gap-1">
        <UTooltip v-for="f in ferramentas" :key="f.icone" :text="f.rotulo">
          <UButton :icon="f.icone" color="neutral" variant="ghost" :aria-label="f.rotulo" @click="fora" />
        </UTooltip>
        <!-- PROPOSTA -->
        <UButton
          :label="t.tarefasRapidas.regras"
          icon="i-lucide-list-checks"
          color="neutral"
          variant="outline"
          class="transition-transform hover:-translate-y-0.5"
          @click="regrasAbertas = true"
        />
        <UFieldGroup>
          <UButton :label="t.tarefasRapidas.novaTarefa" icon="i-lucide-plus" @click="fora" />
          <UButton icon="i-lucide-chevron-down" :aria-label="t.tarefasRapidas.maisAcoes" @click="fora" />
        </UFieldGroup>
      </div>
    </div>
    <div>
      <UButton :label="t.tarefasRapidas.filtrosPorCampo" icon="i-lucide-list-filter" color="neutral" variant="ghost" size="sm" trailing-icon="i-lucide-chevron-down" @click="fora" />
    </div>

    <!-- Raias (cópia) -->
    <div class="flex min-h-0 flex-1 gap-4 overflow-x-auto pb-1">
      <section
        v-for="s in STATUS_RAPIDA"
        :key="s"
        class="flex w-64 shrink-0 flex-col rounded-xl border border-default bg-gradient-to-br to-transparent shadow-xs"
        :class="RAIAS[s].fundo"
        :aria-label="t.statusRapida[s]"
      >
        <header class="flex items-center gap-2 px-3 py-2.5">
          <UIcon :name="RAIAS[s].icone" class="size-4 text-toned" aria-hidden="true" />
          <span class="text-sm text-highlighted"><span class="tabular-nums">{{ porRaia(s).length }}</span> {{ t.statusRapida[s] }}</span>
          <span class="ml-auto size-2 rounded-full ring-2 ring-default/60" :class="PONTO[COR_RAPIDA[s]]" aria-hidden="true" />
        </header>

        <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
          <p v-if="!porRaia(s).length" class="my-auto py-10 text-center text-sm text-dimmed">{{ t.tarefasRapidas.nenhum }}</p>
          <article
            v-for="(x, i) in porRaia(s)"
            :key="x.id"
            class="rounded-lg border border-default bg-default p-3 shadow-xs transition duration-150 hover:-translate-y-0.5 hover:border-accented hover:shadow-md [animation:entrada_.3s_ease-out_both]"
            :style="{ animationDelay: `${i * 40}ms` }"
          >
            <div class="flex items-start gap-1">
              <h4 class="min-w-0 flex-1 text-sm font-semibold text-highlighted">{{ x.name }}</h4>
              <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" class="-mr-1 -mt-1" :aria-label="t.tarefasRapidas.acoesDa(x.name)" @click="fora" />
            </div>

            <UButton
              v-if="demanda(x.item)"
              :label="demanda(x.item)!.reference"
              icon="i-lucide-link"
              color="neutral"
              variant="outline"
              size="xs"
              class="mt-1.5"
              :aria-label="t.tarefasRapidas.abrirItem(demanda(x.item)!.reference)"
              @click="abrirItem(x.item, 'tarefas')"
            />

            <div class="mt-2 flex flex-wrap items-center gap-1.5">
              <UAvatar :text="iniciais(x.responsavel)" :alt="x.responsavel" size="2xs" />
              <UBadge :label="t.prioridade[x.priority]" :color="corDaPrioridade[x.priority]" variant="soft" size="sm" icon="i-lucide-gauge" />
            </div>
            <p class="mt-2 flex items-center gap-1 text-[11px] text-toned">
              <UIcon name="i-lucide-calendar" class="size-3" aria-hidden="true" />{{ data(x.created_at) }}
            </p>
          </article>
        </div>
      </section>
    </div>

    <div class="flex items-center justify-between text-sm text-muted">
      <span>{{ t.tarefasRapidas.mostrando(rapidas.length) }}</span>
      <USelect model-value="500" :items="[{ label: t.tarefasRapidas.porPagina, value: '500' }]" size="sm" class="w-40" :aria-label="t.tarefasRapidas.porPagina" />
    </div>

    <PainelRegras :t="t" />
  </div>
</template>
