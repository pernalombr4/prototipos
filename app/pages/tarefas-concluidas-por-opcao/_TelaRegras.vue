<script setup lang="ts">
/**
 * PROPOSTA: Configurações › Dados › Categorias › Demandas › Regras de Tarefas.
 *
 * A seção é nova, mas a forma é a das seções da categoria no develop (conferidas em 2026-12-05 nas
 * seções "Regra de Responsável" e "Condicionais" da categoria "leve"): cabeçalho com voltar, o
 * cartão com ícone, título e "Criar", busca e filtro, recarregar e ordenar por Nome, a tabela com Ações
 * na 1ª coluna, o estado vazio com "Adicionar", a paginação e a gaveta à direita com a aba Definição e
 * o Salvar verde de largura inteira.
 *
 * O que é da regra:
 *  - "Quando o item recebe": grupos de condições. Cada condição é 1 campo de opções e os valores
 *    aceitos ("é um de"); dentro do grupo, todas valem (e); entre grupos, basta 1 (ou);
 *  - "Tarefas Rápidas que liberam o item": status (fora Pendente) e ações (Arquivada, Na lixeira);
 *  - o aviso de impacto: quantos itens já atendem à regra com Tarefa Rápida aberta.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Textos } from './textos'
import { type Condicao, type GrupoDeCondicoes, LIBERACOES_POR_ACAO, LIBERACOES_POR_STATUS, type Liberacao, type RegraDeTarefas, EU } from './mocks'
import { useTarefasPorOpcao } from './estado'

const props = defineProps<{ t: Textos }>()

const { regras, regraAberta, campos, campo, rotuloDaOpcao, salvarRegra, excluirRegra, alternarRegra, itensAfetados, tela } = useTarefasPorOpcao()
const idioma = useIdioma()
const toast = useToast()

/* ---------- lista ---------- */

interface Linha extends Record<string, unknown> {
  id: number
  nome: string
  ativa: boolean
  criado: string
  criadoPor: string
  descricao: string
}

const linhas = computed<Linha[]>(() => [...regras.value]
  .sort((a, b) => a.nome.localeCompare(b.nome))
  .map(r => ({ id: r.id, nome: r.nome, ativa: r.ativa, criado: r.criado, criadoPor: r.criadoPor, descricao: r.descricao || '-' })))

const colunas = computed<EnTableColumn[]>(() => {
  const c = props.t.regras.colunas
  /* Ações na 1ª coluna, como no develop (o slot `#actions` do EnTable desenha a coluna no fim). */
  return [
    { key: 'acoes', label: c.acoes },
    { key: 'nome', label: c.nome },
    { key: 'ativa', label: c.ativa },
    { key: 'quando', label: c.quando },
    { key: 'liberam', label: c.liberam },
    { key: 'criado', label: c.criado },
    { key: 'criadoPor', label: c.criadoPor },
    { key: 'descricao', label: c.descricao },
  ]
})

const regraDe = (id: number) => regras.value.find(r => r.id === id)!

/* Na tabela, a forma curta: "Status: Em produção". */
function resumoCurto(c: Condicao) {
  return `${campo(c.campo)?.name ?? c.campo}: ${c.valores.map(v => rotuloDaOpcao(c.campo, v) ?? v).join(', ')}`
}

function menuDaLinha(l: Linha): DropdownMenuItem[][] {
  const r = props.t.regras
  return [
    [
      { label: r.editar, icon: 'i-lucide-pencil', onSelect: () => { regraAberta.value = l.id } },
      { label: r.duplicar, icon: 'i-lucide-copy', onSelect: () => duplicar(l.id) },
      {
        label: l.ativa ? r.desativar : r.ativar,
        icon: l.ativa ? 'i-lucide-pause' : 'i-lucide-play',
        onSelect: () => {
          alternarRegra(l.id)
          toast.add({ title: l.ativa ? r.desativada(l.nome) : r.ativada(l.nome), icon: 'i-lucide-check', color: 'success' })
        },
      },
    ],
    [{ label: r.excluir, icon: 'i-lucide-trash', color: 'error', onSelect: () => excluir(l) }],
  ]
}

function duplicar(id: number) {
  const base = structuredClone(toRaw(regraDe(id)))
  salvarRegra({ ...base, id: Date.now(), nome: props.t.regras.copia(base.nome), ativa: false, criadoPor: EU.nome })
}

function excluir(l: Linha) {
  excluirRegra(l.id)
  toast.add({ title: props.t.regras.excluida(l.nome), icon: 'i-lucide-trash', color: 'neutral' })
}

function fora() {
  toast.add({ title: props.t.casca.foraDoPrototipo, icon: 'i-lucide-info', color: 'neutral' })
}

/* ---------- gaveta ---------- */

let proximo = 1000
const novaCondicao = (): Condicao => ({ id: proximo++, campo: 'status', valores: [] })
const novoGrupo = (): GrupoDeCondicoes => ({ id: proximo++, condicoes: [novaCondicao()] })
const VAZIA = (): RegraDeTarefas => ({
  id: Date.now(),
  nome: '',
  descricao: '',
  ativa: true,
  grupos: [novoGrupo()],
  liberam: ['completed', 'archived', 'deleted'],
  criado: new Date().toLocaleDateString('pt-BR'),
  criadoPor: EU.nome,
})

const rascunho = ref<RegraDeTarefas>(VAZIA())
watch(regraAberta, (v) => {
  if (v === null) return
  rascunho.value = v === 'nova' ? VAZIA() : structuredClone(toRaw(regraDe(v)))
}, { immediate: true })

const aberta = computed({
  get: () => regraAberta.value !== null,
  set: (v) => { if (!v) regraAberta.value = null },
})

const itensCampo = computed(() => campos.value.filter(c => c.options).map(c => ({ label: c.name, value: c.refId })))
const itensValor = (ref: string) => (campo(ref)?.options ?? []).map(o => ({ label: o.label, value: o.value }))

function trocarCampo(c: Condicao, ref: string) {
  c.campo = ref
  c.valores = []
}
function tirarCondicao(g: GrupoDeCondicoes, c: Condicao) {
  g.condicoes = g.condicoes.filter(x => x.id !== c.id)
  if (!g.condicoes.length) tirarGrupo(g)
}
function tirarGrupo(g: GrupoDeCondicoes) {
  rascunho.value.grupos = rascunho.value.grupos.filter(x => x.id !== g.id)
  if (!rascunho.value.grupos.length) rascunho.value.grupos = [novoGrupo()]
}

const itensLiberacao = (lista: Liberacao[]) => lista.map(v => ({ label: props.t.gavetaRegra.liberacao[v]!, value: v }))
const liberamStatus = computed({
  get: () => rascunho.value.liberam.filter(v => LIBERACOES_POR_STATUS.includes(v)),
  set: (v: Liberacao[]) => { rascunho.value.liberam = [...v, ...rascunho.value.liberam.filter(x => LIBERACOES_POR_ACAO.includes(x))] },
})
const liberamAcao = computed({
  get: () => rascunho.value.liberam.filter(v => LIBERACOES_POR_ACAO.includes(v)),
  set: (v: Liberacao[]) => { rascunho.value.liberam = [...rascunho.value.liberam.filter(x => LIBERACOES_POR_STATUS.includes(x)), ...v] },
})

const completa = computed(() => {
  const r = rascunho.value
  return !!r.nome.trim()
    && r.grupos.every(g => g.condicoes.length && g.condicoes.every(c => c.campo && c.valores.length))
    && r.liberam.length > 0
})

const impacto = computed(() => completa.value && rascunho.value.ativa ? itensAfetados(rascunho.value) : 0)

const salvando = ref(false)
async function salvar() {
  if (!completa.value) return
  salvando.value = true
  await new Promise(r => setTimeout(r, 450))
  salvarRegra(rascunho.value)
  salvando.value = false
  regraAberta.value = null
  toast.add({ title: props.t.gavetaRegra.salva, icon: 'i-lucide-check', color: 'success' })
}
</script>

<template>
  <div class="px-6 py-5">
    <!-- Cabeçalho (como nas seções da categoria) -->
    <div class="mb-5 flex items-center gap-3">
      <UButton icon="i-lucide-arrow-left" color="primary" variant="ghost" :aria-label="t.casca.voltar" @click="tela = 'categoria'" />
      <h1 class="text-2xl font-bold text-highlighted">{{ t.categoria.titulo }}</h1>
    </div>

    <!-- Cartão da seção -->
    <div class="mb-4 flex flex-col gap-3 rounded-xl border border-default bg-default p-3">
      <div class="flex items-center gap-2">
        <span class="flex size-8 items-center justify-center rounded-md bg-primary/80 text-white">
          <UIcon name="i-lucide-list-checks" class="size-4" />
        </span>
        <span class="text-sm font-semibold text-highlighted">{{ t.regras.titulo }}</span>
        <UButton :label="t.regras.criar" trailing-icon="i-lucide-plus" size="xs" color="success" variant="soft" @click="regraAberta = 'nova'" />
        <span class="ml-auto flex gap-1">
          <UButton icon="i-lucide-settings-2" color="neutral" variant="ghost" size="xs" :aria-label="t.casca.foraDoPrototipo" @click="fora" />
        </span>
      </div>
      <div class="flex items-center gap-1 border-t border-default pt-2">
        <UButton icon="i-lucide-search" color="neutral" variant="soft" size="xs" :aria-label="t.regras.buscar" @click="fora" />
        <UButton icon="i-lucide-filter" color="neutral" variant="soft" size="xs" :aria-label="t.regras.filtrar" @click="fora" />
        <span class="ml-auto flex gap-1">
          <UButton icon="i-lucide-refresh-cw" color="neutral" variant="soft" size="xs" :aria-label="t.regras.recarregar" />
          <UButton :label="t.regras.ordenarNome" trailing-icon="i-lucide-arrow-down" color="neutral" variant="soft" size="xs" />
        </span>
      </div>
    </div>

    <EnTable v-if="linhas.length" :columns="colunas" :rows="linhas" :locale="idioma">
      <template #cell-acoes="{ row }">
        <UDropdownMenu :items="menuDaLinha(row as Linha)" :content="{ align: 'start' }">
          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.regras.colunas.acoes" />
        </UDropdownMenu>
      </template>
      <template #cell-nome="{ row }">
        <button type="button" class="text-left text-sm font-medium text-highlighted hover:text-primary hover:underline" @click="regraAberta = (row as Linha).id">
          {{ (row as Linha).nome }}
        </button>
      </template>
      <template #cell-ativa="{ row }">
        <UBadge :label="(row as Linha).ativa ? t.regras.sim : t.regras.nao" :color="(row as Linha).ativa ? 'success' : 'neutral'" variant="subtle" size="sm" />
      </template>
      <template #cell-quando="{ row }">
        <div class="flex flex-col gap-0.5 py-1 text-xs whitespace-normal text-default">
          <template v-for="(g, gi) in regraDe((row as Linha).id).grupos" :key="g.id">
            <span v-if="gi > 0" class="font-semibold uppercase tracking-wider text-muted">{{ t.regras.ou }}</span>
            <span v-for="(c, ci) in g.condicoes" :key="c.id">
              <span v-if="ci > 0" class="text-muted">{{ `${t.regras.e} ` }}</span>{{ resumoCurto(c) }}
            </span>
          </template>
        </div>
      </template>
      <template #cell-liberam="{ row }">
        <span class="flex flex-wrap gap-1">
          <UBadge
            v-for="v in regraDe((row as Linha).id).liberam"
            :key="v"
            :label="t.gavetaRegra.liberacao[v]"
            :color="v === 'completed' ? 'success' : 'neutral'"
            variant="subtle"
            size="sm"
          />
        </span>
      </template>
    </EnTable>

    <!-- Estado vazio (como no develop) -->
    <div v-else class="flex flex-col items-center gap-3 rounded-xl border border-default py-12">
      <UIcon name="i-lucide-inbox" class="size-8 text-primary" />
      <p class="text-sm text-highlighted">{{ t.regras.vazio }}</p>
      <UButton :label="t.regras.adicionar" trailing-icon="i-lucide-plus" size="xs" color="primary" variant="soft" @click="regraAberta = 'nova'" />
    </div>
    <p class="mt-3 text-center text-xs text-muted">{{ t.regras.mostrando(linhas.length) }}</p>

    <!-- A gaveta "Regra de Tarefas" -->
    <USlideover
      v-model:open="aberta"
      :title="t.gavetaRegra.titulo"
      side="right"
      :ui="{ content: 'w-full sm:max-w-none sm:w-[max(50vw,46rem)]', body: 'p-0 sm:p-0' }"
    >
      <template #body>
        <div class="flex flex-col">
          <UTabs
            :items="[{ label: t.gavetaRegra.aba, value: 'definicao' }]"
            model-value="definicao"
            :content="false"
            variant="link"
            size="sm"
            class="sticky top-0 z-10 border-b border-default bg-default px-4"
          />

          <div class="flex flex-col gap-5 p-4 pb-8">
            <UFormField :label="t.gavetaRegra.nome" required size="sm">
              <UInput v-model="rascunho.nome" :maxlength="50" :placeholder="t.gavetaRegra.porFavorDigite" class="w-full">
                <template #trailing>
                  <span class="text-xs tabular-nums text-muted">{{ rascunho.nome.length }} / 50</span>
                </template>
              </UInput>
            </UFormField>

            <UFormField :label="t.gavetaRegra.descricao" size="sm">
              <UInput v-model="rascunho.descricao" :maxlength="100" :placeholder="t.gavetaRegra.porFavorDigite" class="w-full">
                <template #trailing>
                  <span class="text-xs tabular-nums text-muted">{{ rascunho.descricao.length }} / 100</span>
                </template>
              </UInput>
            </UFormField>

            <UFormField :label="t.gavetaRegra.ativa" :help="t.gavetaRegra.ativaAjuda" size="sm">
              <USwitch v-model="rascunho.ativa" />
            </UFormField>

            <USeparator />

            <!-- Quando o item recebe: grupos (ou) de condições (e) -->
            <section class="flex flex-col gap-3">
              <div>
                <h3 class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
                  {{ t.gavetaRegra.quando }}<span class="text-error">*</span>
                </h3>
                <p class="mt-0.5 text-xs text-muted">{{ t.gavetaRegra.quandoAjuda }}</p>
              </div>

              <TransitionGroup
                tag="div"
                class="flex flex-col gap-2"
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="opacity-0 -translate-y-1"
                leave-active-class="transition duration-150 ease-in"
                leave-to-class="opacity-0"
              >
                <div v-for="(g, gi) in rascunho.grupos" :key="g.id" class="flex flex-col gap-2">
                  <div v-if="gi > 0" class="flex items-center gap-2">
                    <USeparator class="flex-1" />
                    <UBadge :label="t.regras.ou" color="primary" variant="soft" size="sm" class="uppercase" />
                    <USeparator class="flex-1" />
                  </div>
                  <div class="flex flex-col gap-2 rounded-lg border border-default bg-elevated/40 p-3">
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.gavetaRegra.grupo(gi + 1) }}</span>
                      <UButton
                        v-if="rascunho.grupos.length > 1"
                        icon="i-lucide-trash-2"
                        color="neutral"
                        variant="ghost"
                        size="xs"
                        :aria-label="t.gavetaRegra.removerGrupo"
                        @click="tirarGrupo(g)"
                      />
                    </div>

                    <div v-for="(c, ci) in g.condicoes" :key="c.id" class="flex flex-col gap-1">
                      <span v-if="ci > 0" class="pl-1 text-xs font-medium text-muted">{{ t.regras.e }}</span>
                      <div class="grid grid-cols-[minmax(0,11rem)_auto_minmax(0,1fr)_auto] items-start gap-2">
                        <USelect
                          :model-value="c.campo"
                          :items="itensCampo"
                          :aria-label="t.gavetaRegra.campo"
                          size="sm"
                          class="w-full"
                          @update:model-value="(v) => trocarCampo(c, String(v))"
                        />
                        <span class="pt-1.5 text-xs text-muted">{{ t.gavetaRegra.operador }}</span>
                        <div class="flex flex-col gap-1">
                          <USelectMenu
                            v-model="c.valores"
                            :items="itensValor(c.campo)"
                            value-key="value"
                            multiple
                            :placeholder="t.gavetaRegra.porFavorSelecione"
                            :aria-label="t.gavetaRegra.valores"
                            size="sm"
                            class="w-full"
                          />
                        </div>
                        <UButton
                          icon="i-lucide-x"
                          color="neutral"
                          variant="ghost"
                          size="xs"
                          :aria-label="t.gavetaRegra.removerCondicao"
                          @click="tirarCondicao(g, c)"
                        />
                      </div>
                    </div>

                    <UButton
                      :label="t.gavetaRegra.novaCondicao"
                      icon="i-lucide-plus"
                      color="neutral"
                      variant="outline"
                      size="xs"
                      class="self-start"
                      @click="g.condicoes.push(novaCondicao())"
                    />
                  </div>
                </div>
              </TransitionGroup>

              <UButton
                :label="t.gavetaRegra.novoGrupo"
                icon="i-lucide-plus"
                color="neutral"
                variant="outline"
                size="xs"
                class="self-start"
                @click="rascunho.grupos.push(novoGrupo())"
              />
            </section>

            <USeparator />

            <!-- Tarefas Rápidas que liberam o item -->
            <section class="flex flex-col gap-3">
              <div>
                <h3 class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
                  {{ t.gavetaRegra.liberam }}<span class="text-error">*</span>
                </h3>
                <p class="mt-0.5 text-xs text-muted">{{ t.gavetaRegra.liberamAjuda }}</p>
              </div>
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <fieldset class="flex flex-col gap-2">
                  <legend class="mb-1 text-xs font-medium text-toned">{{ t.gavetaRegra.porStatus }}</legend>
                  <UCheckboxGroup v-model="liberamStatus" :items="itensLiberacao(LIBERACOES_POR_STATUS)" size="sm" />
                </fieldset>
                <fieldset class="flex flex-col gap-2">
                  <legend class="mb-1 text-xs font-medium text-toned">{{ t.gavetaRegra.porAcao }}</legend>
                  <UCheckboxGroup v-model="liberamAcao" :items="itensLiberacao(LIBERACOES_POR_ACAO)" size="sm" />
                </fieldset>
              </div>
              <p v-if="!rascunho.liberam.length" class="text-xs text-error">{{ t.gavetaRegra.semLiberacao }}</p>
              <p class="flex gap-1.5 text-xs text-muted">
                <UIcon name="i-lucide-info" class="mt-px size-3.5 shrink-0" />{{ t.gavetaRegra.contam }}
              </p>
              <p class="flex gap-1.5 text-xs text-muted">
                <UIcon name="i-lucide-shield-check" class="mt-px size-3.5 shrink-0" />{{ t.gavetaRegra.valeEm }}
              </p>
            </section>

            <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1">
              <UAlert v-if="impacto" color="warning" variant="subtle" icon="i-lucide-triangle-alert" :description="t.gavetaRegra.impacto(impacto)" />
            </Transition>

            <UTooltip :text="t.gavetaRegra.incompleta" :disabled="completa">
              <UButton :label="t.gavetaRegra.salvar" color="success" block :loading="salvando" :disabled="!completa" @click="salvar" />
            </UTooltip>
          </div>
        </div>
      </template>
    </USlideover>
  </div>
</template>
