<script setup lang="ts">
/**
 * O modal do nó de tarefa do Spaceflow.
 *
 * CÓPIA do develop (2026-12-07, print develop-02): título com o ícone do nó, "Editando as definições deste nó
 * do fluxo.", as faixas Entrada e Saída, "Nome do Nó" e as seções Definição da Tarefa, Tempo de conclusão da
 * tarefa, Prazo final da tarefa, Classificação da Tarefa e Permissões e Responsabilidade da Tarefa. Na última:
 * Limitar acesso, Vincular um item, Criador, Colaboradores, Atribuir a, Responsável alternativo e Habilitar
 * Tarefa Externa. O rodapé tem "Fechar". As seções sem mudança ficam fechadas e não são maquete do conteúdo.
 *
 * PROPOSTA (caso 2, no fluxo):
 *  - "Atribuir a" continua 1 campo só, e a lista ganha a seção "Grupos" acima dos membros. Escolher um grupo
 *    liga a distribuição: a cada tarefa criada, o sistema sorteia um membro ativo do grupo;
 *  - com grupo, aparece "Como equilibrar" (o mesmo dropdown da janela Distribuir) e a ajuda do "Responsável
 *    alternativo" passa a dizer quando ele recebe a tarefa;
 *  - o painel "Distribuição deste nó": a rodada do rodízio, quem falta receber, quantas cada membro recebeu e as
 *    últimas tarefas criadas, com o responsável.
 */
import type { SelectMenuItem } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Equilibrio } from './distribuicao'
import { ativosDoGrupo, inativosDoGrupo } from './distribuicao'
import { membros } from './mocks'
import { useDistribuicao } from './estado'
import { pessoa } from './apoio'

const props = defineProps<{ t: Textos }>()
const aberto = defineModel<boolean>('open', { required: true })
const { atribuicao, grupos, rodizio, ultimas, carga } = useDistribuicao()

/* "Atribuir a": 'g:<id>' é grupo, 'm:<id>' é membro. */
const valorAtribuir = computed({
  get: () => atribuicao.value.modo === 'grupo'
    ? (atribuicao.value.grupo ? `g:${atribuicao.value.grupo}` : undefined)
    : (atribuicao.value.pessoa ? `m:${atribuicao.value.pessoa}` : undefined),
  set: (v: string | undefined) => {
    if (!v) {
      atribuicao.value = { ...atribuicao.value, modo: 'pessoa', pessoa: null, grupo: null }
      return
    }
    const [tipo, id] = v.split(':')
    if (tipo === 'g') {
      if (Number(id) !== atribuicao.value.grupo) {
        rodizio.value = { ciclo: 1, contagem: {}, faltam: [] }
        ultimas.value = []
      }
      atribuicao.value = { ...atribuicao.value, modo: 'grupo', grupo: Number(id), pessoa: null }
    }
    else {
      atribuicao.value = { ...atribuicao.value, modo: 'pessoa', pessoa: Number(id), grupo: null }
    }
  },
})

const itensAtribuir = computed<SelectMenuItem[][]>(() => [
  [
    { type: 'label', label: props.t.no.listaGrupos },
    ...grupos.value.map(g => ({
      label: g.name,
      value: `g:${g.id}`,
      icon: 'i-lucide-shuffle',
      description: props.t.distribuir.ativos(ativosDoGrupo(g, membros).length),
    })),
  ],
  [
    { type: 'label', label: props.t.no.listaMembros },
    ...membros.filter(m => m.status === 'active').map(m => ({ label: m.email ?? m.nome, value: `m:${m.id}`, icon: 'i-lucide-circle-user-round' })),
  ],
])
const iconeAtribuir = computed(() => atribuicao.value.modo === 'grupo' && atribuicao.value.grupo ? 'i-lucide-shuffle' : 'i-lucide-circle-user-round')

const equilibrio = computed({
  get: () => atribuicao.value.equilibrio,
  set: (v: Equilibrio) => { atribuicao.value = { ...atribuicao.value, equilibrio: v } },
})
const opcoesDeEquilibrio = computed(() => (['rodizio', 'carga'] as const).map(v => ({
  label: props.t.distribuir.equilibrios[v],
  value: v,
  icon: v === 'rodizio' ? 'i-lucide-shuffle' : 'i-lucide-scale',
  ajuda: props.t.distribuir.equilibriosAjuda[v],
})))

const alternativo = computed({
  get: () => atribuicao.value.alternativo ? String(atribuicao.value.alternativo) : undefined,
  set: (v: string | undefined) => { atribuicao.value = { ...atribuicao.value, alternativo: v ? Number(v) : null } },
})
const itensMembros = computed(() => membros.filter(m => m.status === 'active').map(m => ({ label: m.email ?? m.nome, value: String(m.id) })))

const comGrupo = computed(() => atribuicao.value.modo === 'grupo' && !!atribuicao.value.grupo)
const grupo = computed(() => grupos.value.find(g => g.id === atribuicao.value.grupo))
const ativos = computed(() => ativosDoGrupo(grupo.value, membros))
const inativos = computed(() => inativosDoGrupo(grupo.value, membros))

const recebidas = computed(() => ativos.value
  .map(m => ({ membro: m, n: rodizio.value.contagem[m.id] ?? 0 }))
  .sort((a, b) => b.n - a.n))
const maximo = computed(() => Math.max(1, ...recebidas.value.map(r => r.n)))
const faltam = computed(() => rodizio.value.faltam.map(id => pessoa(id)).filter(Boolean))
const jaReceberam = computed(() => ativos.value.length - faltam.value.length)
const temHistorico = computed(() => Object.keys(rodizio.value.contagem).length > 0)

const secoesFechadas = computed(() => [
  { chave: 'definicao', icone: 'i-lucide-file-text', rotulo: props.t.no.secoes.definicao },
  { chave: 'tempo', icone: 'i-lucide-clock', rotulo: props.t.no.secoes.tempo },
  { chave: 'prazoFinal', icone: 'i-lucide-flag', rotulo: props.t.no.secoes.prazoFinal },
  { chave: 'classificacao', icone: 'i-lucide-tags', rotulo: props.t.no.secoes.classificacao },
])
const abertas = ref<string[]>(['permissoes'])
function alternar(chave: string) {
  abertas.value = abertas.value.includes(chave) ? abertas.value.filter(x => x !== chave) : [...abertas.value, chave]
}
</script>

<template>
  <UModal v-model:open="aberto" :ui="{ content: 'max-w-3xl overflow-visible bg-transparent shadow-none ring-0' }">
    <template #content>
      <div class="flex max-h-[calc(100vh-4rem)] items-stretch">
        <!-- Faixa Entrada (cópia) -->
        <div class="-mr-2 flex w-12 items-center justify-center rounded-l-2xl border border-r-0 border-default bg-elevated/80">
          <span class="flex rotate-180 items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary [writing-mode:vertical-rl]">
            <UIcon name="i-lucide-arrow-right-to-line" class="size-4 rotate-90" />{{ t.no.entrada }}
          </span>
        </div>

        <div class="relative z-10 flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-default shadow-xl ring ring-default">
          <header class="flex items-center gap-3 border-b border-default px-5 py-4">
            <UIcon name="i-lucide-clipboard-check" class="size-5 text-toned" />
            <div class="min-w-0 flex-1">
              <h2 class="font-semibold text-highlighted">{{ t.no.titulo }}</h2>
              <p class="sr-only">{{ t.no.editando }}</p>
            </div>
            <UButton icon="i-lucide-x" color="neutral" variant="ghost" :aria-label="t.no.fechar" @click="aberto = false" />
          </header>

          <div class="min-h-0 flex-1 space-y-5 overflow-y-auto px-6 py-5">
            <UFormField :label="t.no.nomeDoNo">
              <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
              <UInput :model-value="t.no.titulo" class="w-full" />
            </UFormField>

            <!-- Seções sem mudança (cópia, fechadas) -->
            <section v-for="s in secoesFechadas" :key="s.chave" class="border-b border-default pb-3">
              <button type="button" class="flex w-full items-center gap-2 text-left text-sm font-semibold text-highlighted" @click="alternar(s.chave)">
                <UIcon :name="s.icone" class="size-4 text-toned" />{{ s.rotulo }}
                <UIcon :name="abertas.includes(s.chave) ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="ml-auto size-4 text-muted" />
              </button>
              <p v-if="abertas.includes(s.chave)" class="mt-2 text-xs text-muted">{{ t.no.secaoFechada }}</p>
            </section>

            <!-- Permissões e Responsabilidade da Tarefa -->
            <section>
              <button type="button" class="flex w-full items-center gap-2 text-left text-sm font-semibold text-highlighted" @click="alternar('permissoes')">
                <UIcon name="i-lucide-shield-user" class="size-4 text-toned" />{{ t.no.secoes.permissoes }}
                <UIcon :name="abertas.includes('permissoes') ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="ml-auto size-4 text-muted" />
              </button>

              <div v-if="abertas.includes('permissoes')" class="mt-4 space-y-5">
                <!-- cópia -->
                <UFormField :label="t.no.limitarAcesso" :help="t.no.limitarAjuda">
                  <UButton :label="t.no.adicionar" icon="i-lucide-plus" color="neutral" variant="outline" size="sm" />
                </UFormField>
                <UFormField :label="t.no.vincularItem">
                  <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
                  <USelect :items="[]" :placeholder="t.no.porFavor" class="w-full" />
                </UFormField>
                <UFormField :label="t.no.criador">
                  <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
                  <USelect :items="[]" :placeholder="t.no.porFavor" class="w-full" />
                </UFormField>
                <UFormField :label="t.no.colaboradores">
                  <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
                  <USelect :items="[]" :placeholder="t.no.porFavor" class="w-full" />
                </UFormField>

                <!-- PROPOSTA: Atribuir a, com os grupos -->
                <div class="space-y-4 rounded-lg bg-primary/5 p-3 ring ring-primary/20">
                  <UFormField :label="t.no.atribuirA" :help="t.no.atribuirAAjuda" :ui="{ help: 'mt-1.5 text-muted' }">
                    <template #hint>
                      <UTooltip :text="t.no.atribuirAAjuda" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                        <UIcon name="i-lucide-circle-help" class="size-4 text-muted" tabindex="0" :aria-label="t.no.atribuirAAjuda" />
                      </UTooltip>
                    </template>
                    <USelectMenu
                      v-model="valorAtribuir"
                      :items="itensAtribuir"
                      value-key="value"
                      :icon="iconeAtribuir"
                      :placeholder="t.no.porFavor"
                      :search-input="{ placeholder: t.casca.buscar }"
                      clear
                      class="w-full"
                      :ui="{ content: 'min-w-(--reka-select-trigger-width)' }"
                    />
                  </UFormField>

                  <Transition
                    enter-active-class="transition duration-200 ease-out"
                    enter-from-class="opacity-0 -translate-y-1"
                    leave-active-class="transition duration-100 ease-in"
                    leave-to-class="opacity-0"
                  >
                    <div v-if="comGrupo" class="space-y-4">
                      <UFormField :label="t.distribuir.equilibrio">
                        <USelect v-model="equilibrio" :items="opcoesDeEquilibrio" :icon="opcoesDeEquilibrio.find(o => o.value === equilibrio)?.icon" class="w-full">
                          <template #item-trailing="{ item }">
                            <UTooltip :text="(item as { ajuda: string }).ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                              <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="(item as { ajuda: string }).ajuda" />
                            </UTooltip>
                          </template>
                        </USelect>
                        <template #help><span class="text-muted">{{ t.distribuir.equilibriosAjuda[equilibrio] }}</span></template>
                      </UFormField>

                      <UAlert
                        v-if="!ativos.length"
                        icon="i-lucide-triangle-alert"
                        color="warning"
                        variant="subtle"
                        :description="atribuicao.alternativo ? t.no.grupoSemMembro : t.no.grupoSemMembroNemAlternativo"
                      />

                      <!-- PROPOSTA: Distribuição deste nó -->
                      <div v-else class="rounded-lg border border-default bg-default">
                        <header class="flex flex-wrap items-center gap-2 border-b border-default px-3 py-2">
                          <UIcon name="i-lucide-shuffle" class="size-4 text-primary" />
                          <p class="text-sm font-medium text-highlighted">{{ t.no.rodizio.titulo }}</p>
                          <UBadge v-if="equilibrio === 'rodizio' && temHistorico" :label="t.no.rodizio.ciclo(rodizio.ciclo)" color="neutral" variant="subtle" size="sm" class="ml-auto" />
                        </header>
                        <p v-if="!temHistorico" class="px-3 py-3 text-xs text-muted">{{ t.no.rodizio.nenhuma }} {{ t.no.rodizio.salvaParaVer }}</p>
                        <div v-else class="space-y-3 p-3">
                          <div v-if="equilibrio === 'rodizio'" class="flex flex-wrap items-center gap-2 text-xs">
                            <span class="text-toned">{{ t.no.rodizio.receberam(jaReceberam, ativos.length) }}.</span>
                            <template v-if="faltam.length">
                              <span class="text-muted">{{ t.no.rodizio.faltam }}:</span>
                              <TransitionGroup tag="span" class="flex -space-x-1" leave-active-class="transition duration-300" leave-to-class="opacity-0 scale-50">
                                <UTooltip v-for="m in faltam" :key="m!.id" :text="m!.nome">
                                  <UAvatar :text="m!.iniciais" :alt="m!.nome" size="2xs" class="ring-2 ring-default" />
                                </UTooltip>
                              </TransitionGroup>
                            </template>
                          </div>
                          <div>
                            <p class="mb-1.5 text-xs font-medium text-muted">{{ t.no.rodizio.recebidas }}</p>
                            <TransitionGroup tag="ul" class="space-y-1.5" move-class="transition duration-300">
                              <li v-for="r in recebidas" :key="r.membro.id" class="flex items-center gap-2 text-xs">
                                <UAvatar :text="r.membro.iniciais" size="2xs" />
                                <span class="w-36 truncate text-toned">{{ r.membro.nome }}</span>
                                <UProgress :model-value="r.n" :max="maximo" size="xs" class="flex-1" :aria-label="r.membro.nome" />
                                <span class="w-8 text-right font-medium tabular-nums text-highlighted">{{ r.n }}</span>
                                <span v-if="equilibrio === 'carga'" class="w-28 text-right text-muted">{{ t.no.rodizio.cargaAgora(carga[r.membro.id] ?? 0) }}</span>
                              </li>
                            </TransitionGroup>
                            <p v-if="inativos.length" class="mt-2 flex items-start gap-1.5 text-xs text-muted">
                              <UIcon name="i-lucide-user-x" class="mt-0.5 size-3.5 shrink-0" />{{ t.distribuir.foraDoSorteio(inativos.map(m => m.nome).join(', ')) }}
                            </p>
                          </div>
                          <div v-if="ultimas.length">
                            <p class="mb-1.5 text-xs font-medium text-muted">{{ t.no.rodizio.ultimas }}</p>
                            <TransitionGroup tag="ul" class="space-y-1" enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 -translate-y-1">
                              <li v-for="(u, i) in ultimas" :key="`${u.tarefa}-${i}`" class="flex items-center gap-2 text-xs">
                                <UIcon name="i-lucide-clipboard-check" class="size-3.5 shrink-0 text-dimmed" />
                                <span class="min-w-0 flex-1 truncate text-toned">{{ u.tarefa }}</span>
                                <span class="shrink-0 text-muted">{{ t.no.rodizio.paraQuem(pessoa(u.membro)?.nome ?? '-') }}</span>
                              </li>
                            </TransitionGroup>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Transition>
                </div>

                <UFormField :label="t.no.responsavelAlternativo" :help="comGrupo ? t.no.alternativoAjuda.grupo : t.no.alternativoAjuda.pessoa" :ui="{ help: 'mt-1.5 text-muted' }">
                  <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
                  <USelect v-model="alternativo" :items="itensMembros" :placeholder="t.no.porFavor" class="w-full" />
                </UFormField>
                <UFormField :label="t.no.tarefaExterna">
                  <template #hint><UIcon name="i-lucide-circle-help" class="size-4 text-muted" /></template>
                  <USwitch :model-value="false" />
                </UFormField>
              </div>
            </section>
          </div>

          <footer class="flex justify-end border-t border-default px-5 py-3">
            <UButton :label="t.no.fechar" @click="aberto = false" />
          </footer>
        </div>

        <!-- Faixa Saída (cópia) -->
        <div class="-ml-2 flex w-12 items-center justify-center rounded-r-2xl border border-l-0 border-default bg-elevated/80">
          <span class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-success [writing-mode:vertical-rl]">
            <UIcon name="i-lucide-arrow-right-from-line" class="size-4 rotate-90" />{{ t.no.saida }}
          </span>
        </div>
      </div>
    </template>
  </UModal>
</template>
