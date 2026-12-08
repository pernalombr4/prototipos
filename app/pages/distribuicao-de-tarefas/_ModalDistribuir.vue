<script setup lang="ts">
/**
 * PROPOSTA (caso 1, pelo botão): a janela Distribuir.
 *
 * Rodada 3: a janela diz quais tarefas entram. Aberta pelo botão "Distribuir tarefas sem responsável", entram
 * todas as pendentes sem responsável do workspace, apareçam ou não com a busca e os filtros; aberta pela seleção
 * da tabela, só as selecionadas.
 *
 * A pessoa escolhe o grupo de membros, confere a prévia (quantas tarefas cada membro recebe) e confirma. O
 * sorteio é o de `distribuicao.ts`, o mesmo do nó. "Sortear de novo" troca a ordem sorteada; o equilíbrio
 * continua (diferença de no máximo 1 tarefa).
 *
 * Os 2 critérios ficam no dropdown "Critério do sorteio" (rodada 2; era "Como equilibrar"), com o "?" por opção: é a decisão de produto
 * em aberto, e a prévia mostra o efeito de cada um.
 */
import type { Equilibrio } from './distribuicao'
import type { Tarefa } from './mocks'
import type { Textos } from './textos'
import { ativosDoGrupo, inativosDoGrupo, planejar, resumo } from './distribuicao'
import { membros } from './mocks'
import { useDistribuicao } from './estado'

const props = defineProps<{ t: Textos, candidatas: Tarefa[], origem: 'semDono' | 'selecao' }>()
const emit = defineEmits<{ distribuido: [ids: number[]] }>()
const aberto = defineModel<boolean>('open', { required: true })

const { tarefas, grupos, carga, desfazer } = useDistribuicao()
const toast = useToast()

const grupoId = ref<number | undefined>(31)
const equilibrio = ref<Equilibrio>('rodizio')
const comDono = ref<'manter' | 'redistribuir'>('manter')
const semente = ref(7)
const enviando = ref(false)

watch(aberto, (v) => {
  if (v) {
    semente.value = Math.floor(Math.random() * 1e6)
    comDono.value = 'manter'
    enviando.value = false
  }
})

const grupo = computed(() => grupos.value.find(g => g.id === grupoId.value))
const ativos = computed(() => ativosDoGrupo(grupo.value, membros))
const inativos = computed(() => inativosDoGrupo(grupo.value, membros))

const jaTemDono = computed(() => props.candidatas.filter(x => !!x.assigned_to))
const alvo = computed(() => props.candidatas.filter(x => comDono.value === 'redistribuir' || !x.assigned_to))

const plano = computed(() => planejar(alvo.value.map(x => x.id), ativos.value, equilibrio.value, carga.value, semente.value))
const linhas = computed(() => resumo(plano.value, ativos.value))
const maximo = computed(() => Math.max(1, ...linhas.value.map(l => l.recebe + (equilibrio.value === 'carga' ? carga.value[l.membro.id] ?? 0 : 0))))

const opcoesDeGrupo = computed(() => grupos.value.map(g => ({
  label: g.name,
  value: g.id,
  icon: 'i-lucide-users',
  description: props.t.distribuir.ativos(ativosDoGrupo(g, membros).length),
})))
const opcoesDeEquilibrio = computed(() => (['rodizio', 'carga'] as const).map(v => ({
  label: props.t.distribuir.equilibrios[v],
  value: v,
  icon: v === 'rodizio' ? 'i-lucide-repeat' : 'i-lucide-scale',
  ajuda: props.t.distribuir.equilibriosAjuda[v],
})))
const opcoesComDono = computed(() => (['manter', 'redistribuir'] as const).map(v => ({ label: props.t.distribuir.comDonoOpcoes[v], value: v })))

const titulo = computed(() => props.origem === 'semDono' ? props.t.distribuir.tituloSemDono : props.t.distribuir.titulo(props.candidatas.length))
const escopo = computed(() => props.origem === 'semDono' ? props.t.distribuir.escopoSemDono(props.candidatas.length) : props.t.distribuir.escopoSelecao(props.candidatas.length))

/* Aberta pelo botão sem nenhuma tarefa sem responsável: só o aviso e "Fechar". */
const vazio = computed(() => props.origem === 'semDono' && !props.candidatas.length)

const podeConfirmar = computed(() => ativos.value.length > 0 && alvo.value.length > 0 && !enviando.value)

function confirmar() {
  enviando.value = true
  const mapa = plano.value
  const antes = tarefas.value.filter(x => mapa.has(x.id)).map(x => ({ id: x.id, antes: x.assigned_to ?? null }))
  const recebem = new Set(mapa.values()).size
  setTimeout(() => {
    tarefas.value = tarefas.value.map(x => mapa.has(x.id) ? { ...x, assigned_to: mapa.get(x.id)! } : x)
    desfazer.value = antes
    enviando.value = false
    aberto.value = false
    emit('distribuido', [...mapa.keys()])
    toast.add({
      title: props.t.distribuir.feito(mapa.size, recebem),
      description: props.t.distribuir.feitoDescricao,
      icon: 'i-lucide-check',
      color: 'success',
      duration: 8000,
      actions: [{
        label: props.t.distribuir.desfazer,
        icon: 'i-lucide-undo-2',
        color: 'neutral',
        variant: 'outline',
        onClick: () => {
          const volta = new Map((desfazer.value ?? []).map(d => [d.id, d.antes]))
          tarefas.value = tarefas.value.map(x => volta.has(x.id) ? { ...x, assigned_to: volta.get(x.id)! } : x)
          desfazer.value = null
          toast.add({ title: props.t.distribuir.desfeito, icon: 'i-lucide-undo-2', color: 'neutral' })
        },
      }],
    })
  }, 700)
}
</script>

<template>
  <UModal
    v-model:open="aberto"
    :title="titulo"
    :description="t.distribuir.descricao"
    :ui="{ content: 'max-w-xl' }"
  >
    <template #body>
      <div class="space-y-5">
        <!-- PROPOSTA: quais tarefas entram -->
        <UAlert
          :icon="origem === 'semDono' ? 'i-lucide-user-round-x' : 'i-lucide-list-checks'"
          color="neutral"
          variant="subtle"
          :description="vazio ? t.distribuir.nadaSemDono : escopo"
        />

        <template v-if="!vazio">
        <UFormField :label="t.distribuir.grupo" :help="t.distribuir.grupoAjuda" :ui="{ help: 'mt-1.5 text-muted' }">
          <USelect
            v-model="grupoId"
            :items="opcoesDeGrupo"
            :placeholder="t.distribuir.selecioneGrupo"
            icon="i-lucide-users"
            class="w-full"
          />
        </UFormField>

        <UFormField :label="t.distribuir.equilibrio">
          <USelect
            v-model="equilibrio"
            :items="opcoesDeEquilibrio"
            :icon="opcoesDeEquilibrio.find(o => o.value === equilibrio)?.icon"
            class="w-full"
          >
            <template #item-trailing="{ item }">
              <UTooltip :text="(item as { ajuda: string }).ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="(item as { ajuda: string }).ajuda" />
              </UTooltip>
            </template>
          </USelect>
          <template #help>
            <span class="text-muted">{{ t.distribuir.equilibriosAjuda[equilibrio] }}</span>
          </template>
        </UFormField>

        <UFormField v-if="jaTemDono.length" :label="t.distribuir.comDono(jaTemDono.length)">
          <USelect v-model="comDono" :items="opcoesComDono" class="w-full" />
        </UFormField>

        <!-- Prévia -->
        <section class="rounded-lg border border-default">
          <header class="flex items-center gap-2 border-b border-default px-3 py-2">
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-highlighted">{{ t.distribuir.previa }}</p>
              <p class="text-xs text-muted">{{ t.distribuir.previaAjuda }}</p>
            </div>
            <UButton
              :label="t.distribuir.sortearDeNovo"
              icon="i-lucide-shuffle"
              color="neutral"
              variant="outline"
              size="sm"
              :disabled="!ativos.length || !alvo.length"
              @click="semente = semente + 1"
            />
          </header>

          <UEmpty
            v-if="!ativos.length"
            icon="i-lucide-users"
            :title="t.distribuir.grupoVazioTitulo"
            :description="t.distribuir.grupoVazioDescricao"
            size="sm"
            class="py-6"
          />
          <UAlert
            v-else-if="!alvo.length && origem === 'selecao'"
            icon="i-lucide-info"
            color="neutral"
            variant="subtle"
            :description="t.distribuir.nadaADistribuir"
            class="m-3 w-auto"
          />
          <TransitionGroup
            v-else
            tag="ul"
            class="divide-y divide-default"
            move-class="transition duration-300"
          >
            <li v-for="l in linhas" :key="l.membro.id" class="flex items-center gap-3 px-3 py-2">
              <UAvatar :text="l.membro.iniciais" :alt="l.membro.nome" size="xs" />
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm text-highlighted">{{ l.membro.nome }}</p>
                <p v-if="equilibrio === 'carga'" class="text-xs text-muted">{{ t.distribuir.pendentesAgora(carga[l.membro.id] ?? 0) }}</p>
              </div>
              <UProgress
                :model-value="l.recebe + (equilibrio === 'carga' ? carga[l.membro.id] ?? 0 : 0)"
                :max="maximo"
                size="sm"
                class="w-28"
                :aria-label="l.membro.nome"
              />
              <span class="w-20 text-right text-sm font-medium tabular-nums text-highlighted">
                <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0 translate-y-1">
                  <span :key="`${l.recebe}-${semente}`" class="inline-block">{{ t.distribuir.recebe(l.recebe) }}</span>
                </Transition>
              </span>
            </li>
          </TransitionGroup>
          <p v-if="inativos.length && ativos.length" class="flex items-start gap-1.5 border-t border-default px-3 py-2 text-xs text-muted">
            <UIcon name="i-lucide-user-x" class="mt-0.5 size-3.5 shrink-0" />
            {{ t.distribuir.foraDoSorteio(inativos.map(m => m.nome).join(', ')) }}
          </p>
        </section>
        </template>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton v-if="vazio" :label="t.no.fechar" @click="aberto = false" />
        <UButton v-if="!vazio" :label="t.distribuir.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton
          v-if="!vazio"
          :label="t.distribuir.confirmar(alvo.length)"
          icon="i-lucide-shuffle"
          :disabled="!podeConfirmar && !enviando"
          :loading="enviando"
          @click="confirmar"
        />
      </div>
    </template>
  </UModal>
</template>
