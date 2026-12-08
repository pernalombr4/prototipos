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
 * PROPOSTA (caso 2, no fluxo), rodada 2:
 *  - "Atribuir a" vira a escolha de como a tarefa ganha responsável: "Um responsável definido" (rodada 4; o campo de hoje, com
 *    membro ou variável) ou "Um membro sorteado de um grupo". O "?" de cada opção explica. Pessoa e grupo nunca
 *    dividem a mesma lista;
 *  - abaixo, só o campo daquela escolha: "Membro" ou "Grupo". Com grupo, aparece "Critério do sorteio"
 *    (Revezamento ou Menos tarefas pendentes), o mesmo da janela Distribuir;
 *  - a ajuda do "Responsável alternativo" diz quando ele recebe a tarefa em cada escolha.
 *  A rodada 1 tinha um painel "Distribuição deste nó" com contagem por membro; saiu: não é configuração.
 */
import type { SelectMenuItem } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Equilibrio } from './distribuicao'
import { ativosDoGrupo, inativosDoGrupo } from './distribuicao'
import { membros } from './mocks'
import { useDistribuicao } from './estado'

const props = defineProps<{ t: Textos }>()
const aberto = defineModel<boolean>('open', { required: true })
const { atribuicao, grupos, rodizio } = useDistribuicao()

type Modo = 'pessoa' | 'grupo'
const modo = computed({
  get: () => atribuicao.value.modo,
  set: (v: Modo) => { atribuicao.value = { ...atribuicao.value, modo: v } },
})
const opcoesDeModo = computed(() => (['pessoa', 'grupo'] as const).map(v => ({
  label: props.t.no.modos[v],
  value: v,
  icon: v === 'pessoa' ? 'i-lucide-circle-user-round' : 'i-lucide-shuffle',
  ajuda: props.t.no.modosAjuda[v],
})))

/* "Membro": 'm:<id>' é membro, 'v:<variável>' é variável do fluxo. */
const valorMembro = computed({
  get: () => atribuicao.value.variavel ? `v:${atribuicao.value.variavel}` : (atribuicao.value.pessoa ? `m:${atribuicao.value.pessoa}` : undefined),
  set: (v: string | undefined) => {
    const [tipo, ...resto] = (v ?? '').split(':')
    const id = resto.join(':')
    atribuicao.value = {
      ...atribuicao.value,
      pessoa: tipo === 'm' ? Number(id) : null,
      variavel: tipo === 'v' ? id : null,
    }
  },
})
const itensMembro = computed<SelectMenuItem[][]>(() => [
  [
    { type: 'label', label: props.t.no.listaMembros },
    ...membros.filter(m => m.status === 'active').map(m => ({ label: m.email ?? m.nome, value: `m:${m.id}`, icon: 'i-lucide-circle-user-round' })),
  ],
  [
    { type: 'label', label: props.t.no.listaVariaveis },
    { label: props.t.no.pessoaVariavel, value: `v:${props.t.no.pessoaVariavel}`, icon: 'i-lucide-braces' },
  ],
])

const valorGrupo = computed({
  get: () => atribuicao.value.grupo ?? undefined,
  set: (v: number | undefined) => {
    if (v !== atribuicao.value.grupo) rodizio.value = { ciclo: 1, contagem: {}, faltam: [] }
    atribuicao.value = { ...atribuicao.value, grupo: v ?? null }
  },
})
const itensGrupo = computed(() => grupos.value.map(g => ({
  label: g.name,
  value: g.id,
  icon: 'i-lucide-users-round',
  description: props.t.distribuir.ativos(ativosDoGrupo(g, membros).length),
})))

const equilibrio = computed({
  get: () => atribuicao.value.equilibrio,
  set: (v: Equilibrio) => { atribuicao.value = { ...atribuicao.value, equilibrio: v } },
})
const opcoesDeEquilibrio = computed(() => (['rodizio', 'carga'] as const).map(v => ({
  label: props.t.distribuir.equilibrios[v],
  value: v,
  icon: v === 'rodizio' ? 'i-lucide-repeat' : 'i-lucide-scale',
  ajuda: props.t.distribuir.equilibriosAjuda[v],
})))

const alternativo = computed({
  get: () => atribuicao.value.alternativo ? String(atribuicao.value.alternativo) : undefined,
  set: (v: string | undefined) => { atribuicao.value = { ...atribuicao.value, alternativo: v ? Number(v) : null } },
})
const itensMembros = computed(() => membros.filter(m => m.status === 'active').map(m => ({ label: m.email ?? m.nome, value: String(m.id) })))

const comGrupo = computed(() => modo.value === 'grupo')
const grupo = computed(() => grupos.value.find(g => g.id === atribuicao.value.grupo))
const ativos = computed(() => ativosDoGrupo(grupo.value, membros))
const inativos = computed(() => inativosDoGrupo(grupo.value, membros))
const ajudaDoGrupo = computed(() => grupo.value && inativos.value.length
  ? props.t.distribuir.foraDoSorteio(inativos.value.map(m => m.nome).join(', '))
  : props.t.distribuir.grupoAjuda)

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

                <!-- PROPOSTA: Atribuir a vira a escolha; abaixo, só o campo dela -->
                <div class="space-y-4 rounded-lg bg-primary/5 p-3 ring ring-primary/20">
                  <UFormField :label="t.no.atribuirA">
                    <template #hint>
                      <UTooltip :text="t.no.atribuirAAjuda" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                        <UIcon name="i-lucide-circle-help" class="size-4 text-muted" tabindex="0" :aria-label="t.no.atribuirAAjuda" />
                      </UTooltip>
                    </template>
                    <USelect v-model="modo" :items="opcoesDeModo" :icon="opcoesDeModo.find(o => o.value === modo)?.icon" class="w-full">
                      <template #item-trailing="{ item }">
                        <UTooltip :text="(item as { ajuda: string }).ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                          <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="(item as { ajuda: string }).ajuda" />
                        </UTooltip>
                      </template>
                    </USelect>
                  </UFormField>

                  <Transition
                    mode="out-in"
                    enter-active-class="transition duration-200 ease-out"
                    enter-from-class="opacity-0 -translate-y-1"
                    leave-active-class="transition duration-100 ease-in"
                    leave-to-class="opacity-0"
                  >
                    <UFormField v-if="!comGrupo" key="pessoa" :label="t.no.membro" :help="t.no.membroAjuda" :ui="{ help: 'mt-1.5 text-muted' }">
                      <USelectMenu
                        v-model="valorMembro"
                        :items="itensMembro"
                        value-key="value"
                        :icon="atribuicao.variavel ? 'i-lucide-braces' : 'i-lucide-circle-user-round'"
                        :placeholder="t.no.porFavor"
                        :search-input="{ placeholder: t.casca.buscar }"
                        class="w-full"
                        :ui="{ content: 'min-w-(--reka-select-trigger-width)' }"
                      />
                    </UFormField>

                    <div v-else key="grupo" class="space-y-4">
                      <UFormField :label="t.no.grupo" :help="ajudaDoGrupo" :ui="{ help: 'mt-1.5 text-muted' }">
                        <USelectMenu
                          v-model="valorGrupo"
                          :items="itensGrupo"
                          value-key="value"
                          icon="i-lucide-users-round"
                          :placeholder="t.distribuir.selecioneGrupo"
                          :search-input="{ placeholder: t.casca.buscar }"
                          class="w-full"
                          :ui="{ content: 'min-w-(--reka-select-trigger-width)' }"
                        />
                      </UFormField>

                      <UAlert
                        v-if="grupo && !ativos.length"
                        icon="i-lucide-triangle-alert"
                        color="warning"
                        variant="subtle"
                        :description="atribuicao.alternativo ? t.no.grupoSemMembro : t.no.grupoSemMembroNemAlternativo"
                      />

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
