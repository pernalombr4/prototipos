<script setup lang="ts">
/**
 * PROPOSTA (rodada 3): o painel "Regras das Tarefas Rápidas", aberto pelo botão Regras da barra das
 * Tarefas Rápidas.
 *
 * Por que aqui: a Tarefa Rápida é do workspace e só aponta para o item (`tasks.item` → `c-items`); a
 * categoria não tem ligação com tarefa. A regra é das Tarefas Rápidas e diz o que elas fazem com o item
 * ligado. A categoria entra como o escopo da regra, porque os campos das condições são os dela. A cobrança
 * mora na validação única que o back faz antes de gravar qualquer item, em qualquer tela, no Spaceflow e
 * na API.
 *
 * O mesmo painel guarda as regras de pontuação, na aba Pontuação (`_AbaPontuacao.vue`): os 2 protótipos viraram
 * 1 só em 2026-12-07, "Regras de tarefas". A forma da lista e da regra vem da rodada 2 (seções da categoria no develop,
 * conferidas em 2026-12-05): Ações na 1ª coluna, a aba Definição e o Salvar verde de largura inteira.
 *
 * O que é da regra:
 *  - "Categoria do item": de que itens a regra trata;
 *  - "Quando o item recebe": grupos de condições. Cada condição é 1 campo de opções da categoria e os
 *    valores aceitos ("é um de"); dentro do grupo, todas valem (e); entre grupos, basta 1 (ou);
 *  - "Tarefas Rápidas que liberam o item": status (fora Pendente) e ações (Arquivada, Na lixeira);
 *  - o aviso de impacto: quantos itens já atendem à regra com Tarefa Rápida aberta.
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Textos } from './textos'
import { CATEGORIAS, type Condicao, type GrupoDeCondicoes, LIBERACOES_POR_ACAO, LIBERACOES_POR_STATUS, type Liberacao, type RegraDeTarefas, EU } from './mocks'
import { regraCompleta, useTarefasPorOpcao } from './estado'
import AbaPontuacao from './_AbaPontuacao.vue'

const props = defineProps<{ t: Textos }>()

const { regras, regrasAbertas, regraAberta, abaDasRegras, comPontos, comBloqueio, camposDaCategoria, campo, rotuloDaOpcao, salvarRegra, excluirRegra, alternarRegra, itensAfetados, administra } = useTarefasPorOpcao()
const idioma = useIdioma()
const toast = useToast()

/* Cada aba é de 1 épico: o andaime "Épico" deixa só a aba do épico escolhido, ou as 2. */
const abas = computed(() => [
  ...(comPontos.value ? [{ label: props.t.regras.abas.pontuacao, value: 'pontuacao' as const, icon: 'i-lucide-gauge' }] : []),
  ...(comBloqueio.value ? [{ label: props.t.regras.abas.retencao, value: 'retencao' as const, icon: 'i-lucide-lock' }] : []),
])
watch([comPontos, comBloqueio], ([p, b]) => {
  if (!p) abaDasRegras.value = 'retencao'
  if (!b) abaDasRegras.value = 'pontuacao'
}, { immediate: true })

const nomeDaCategoria = (ref: string) => CATEGORIAS.find(c => c.reference === ref)?.name ?? ref

/* ---------- lista ---------- */

interface Linha extends Record<string, unknown> {
  id: number
  nome: string
  ativa: boolean
  incompleta: boolean
  categoria: string
}

const linhas = computed<Linha[]>(() => [...regras.value]
  .sort((a, b) => a.nome.localeCompare(b.nome))
  .map(r => ({ id: r.id, nome: r.nome.trim() || props.t.regras.semNome, ativa: r.ativa, incompleta: !regraCompleta(r), categoria: nomeDaCategoria(r.categoria) })))

const colunas = computed<EnTableColumn[]>(() => {
  const c = props.t.regras.colunas
  return [
    { key: 'acoes', label: c.acoes },
    { key: 'nome', label: c.nome },
    { key: 'ativa', label: c.ativa },
    { key: 'categoria', label: c.categoria },
    { key: 'quando', label: c.quando },
    { key: 'liberam', label: c.liberam },
  ]
})

const regraDe = (id: number) => regras.value.find(r => r.id === id)!

/* Na tabela, a forma curta: "Status: Em produção". */
function resumoCurto(r: RegraDeTarefas, c: Condicao) {
  return `${campo(c.campo, r.categoria)?.name ?? c.campo}: ${c.valores.map(v => rotuloDaOpcao(c.campo, v, r.categoria) ?? v).join(', ')}`
}

function menuDaLinha(l: Linha): DropdownMenuItem[][] {
  const r = props.t.regras
  /* PROPOSTA: sem a permissão Configurar das Tarefas Rápidas, a linha só abre a regra para leitura */
  if (!administra.value) return [[{ label: r.ver, icon: 'i-lucide-eye', onSelect: () => { regraAberta.value = l.id } }]]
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

/* ---------- a regra ---------- */

let proximo = 1000
const novaCondicao = (): Condicao => ({ id: proximo++, campo: 'status', valores: [] })
const novoGrupo = (): GrupoDeCondicoes => ({ id: proximo++, condicoes: [novaCondicao()] })
const VAZIA = (): RegraDeTarefas => ({
  id: Date.now(),
  nome: '',
  descricao: '',
  ativa: true,
  categoria: 'demandas',
  grupos: [novoGrupo()],
  liberam: ['completed', 'archived', 'deleted'],
  criado: new Date().toLocaleDateString('pt-BR'),
  criadoPor: EU.nome,
})

const rascunho = ref<RegraDeTarefas>(VAZIA())

const editando = computed(() => regraAberta.value !== null)
const titulo = computed(() => {
  if (!editando.value) return props.t.regras.titulo
  return regraAberta.value === 'nova' ? props.t.gavetaRegra.nova : (rascunho.value.nome || props.t.gavetaRegra.titulo)
})

const itensCategoria = CATEGORIAS.map(c => ({ label: c.name, value: c.reference }))
const itensCampo = computed(() => camposDaCategoria(rascunho.value.categoria).filter(c => c.options).map(c => ({ label: c.name, value: c.refId })))
const itensValor = (ref: string) => (campo(ref, rascunho.value.categoria)?.options ?? []).map(o => ({ label: o.label, value: o.value }))

function trocarCategoria(cat: string) {
  if (cat === rascunho.value.categoria) return
  rascunho.value.categoria = cat
  rascunho.value.grupos = [novoGrupo()]
}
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

const completa = computed(() => regraCompleta(rascunho.value))

const impacto = computed(() => completa.value && rascunho.value.ativa ? itensAfetados(rascunho.value) : 0)

/*
 * PROPOSTA (P501, decisão da redatora em 2026-12-07): a regra se salva sozinha, como a aba Pontuação.
 * Cada alteração grava 700 ms depois da última edição, sem botão Salvar. O pé mostra "Salvando..." e
 * depois "Alterações salvas". A regra incompleta também se salva, com o aviso do que falta, e não cobra
 * nenhuma gravação até ficar completa (como a regra incompleta da Pontuação); a chave Ativa guarda o que a
 * pessoa escolheu.
 */
const falta = computed(() => {
  const r = rascunho.value
  const g = props.t.gavetaRegra
  return [
    ...(r.nome.trim() ? [] : [g.faltaNome]),
    ...(r.grupos.every(x => x.condicoes.length && x.condicoes.every(c => c.campo && c.valores.length)) ? [] : [g.faltaValor]),
    ...(r.liberam.length ? [] : [g.faltaLiberacao]),
  ]
})
const versaoGravada = (): RegraDeTarefas => structuredClone(toRaw(rascunho.value))

const estado = ref<'parado' | 'salvando' | 'salvo'>('parado')
let espera: ReturnType<typeof setTimeout> | undefined
let gravacao: ReturnType<typeof setTimeout> | undefined
let ultimo = ''

watch(rascunho, () => {
  if (!administra.value || regraAberta.value === null) return
  clearTimeout(espera)
  espera = setTimeout(() => { espera = undefined; gravar() }, 700)
}, { deep: true })

function gravar(naHora = false) {
  const nova = versaoGravada()
  const json = JSON.stringify(nova)
  if (json === ultimo) return
  ultimo = json
  if (naHora) { salvarRegra(nova); return }
  estado.value = 'salvando'
  clearTimeout(gravacao)
  gravacao = setTimeout(() => {
    salvarRegra(nova)
    estado.value = 'salvo'
  }, 500)
}

onBeforeUnmount(() => {
  clearTimeout(gravacao)
  if (espera) { clearTimeout(espera); gravar(true) }
})

/* Abrir outra regra (ou a nova) troca o rascunho; vem depois do salvamento, que ele usa. */
watch(regraAberta, (v, antes) => {
  /* Saiu da regra com a pausa correndo: grava na hora, para nada se perder. */
  if (antes != null && espera) { clearTimeout(espera); espera = undefined; gravar(true) }
  if (v === null) return
  rascunho.value = v === 'nova' ? VAZIA() : structuredClone(toRaw(regraDe(v)))
  ultimo = JSON.stringify(versaoGravada())
  estado.value = 'parado'
}, { immediate: true })

/* Fechar o painel volta à lista na próxima abertura. */
watch(regrasAbertas, (v) => { if (!v) regraAberta.value = null })
</script>

<template>
  <USlideover
    v-model:open="regrasAbertas"
    side="right"
    :ui="{ content: 'w-full sm:max-w-none sm:w-[max(50vw,46rem)]', body: 'p-0 sm:p-0' }"
  >
    <template #title>
      <span class="flex items-center gap-1">
        <UButton
          v-if="editando"
          icon="i-lucide-arrow-left"
          color="neutral"
          variant="ghost"
          size="sm"
          class="-ml-2"
          :aria-label="t.regras.voltar"
          @click="regraAberta = null"
        />
        <span class="truncate">{{ titulo }}</span>
      </span>
    </template>

    <template #body>
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-x-2"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <!-- Lista -->
        <div v-if="!editando" key="lista" class="flex flex-col">
          <UTabs
            v-model="abaDasRegras"
            :items="abas"
            :content="false"
            variant="link"
            size="sm"
            class="sticky top-0 z-10 border-b border-default bg-default px-4"
          >
            <!-- PROPOSTA: o "?" ao lado do nome da aba abre, no hover, o texto que explica a aba -->
            <template #trailing="{ item }">
              <UPopover
                mode="hover"
                :open-delay="120"
                :close-delay="120"
                :content="{ side: 'bottom', align: 'start', sideOffset: 10 }"
                arrow
              >
                <span
                  role="img"
                  :aria-label="t.regras.ajuda.rotulo(item.label)"
                  class="inline-flex size-4 items-center justify-center rounded-full text-dimmed transition-colors hover:text-primary"
                >
                  <UIcon name="i-lucide-circle-help" class="size-3.5" />
                </span>
                <template #content>
                  <div class="w-80">
                    <div class="flex items-center gap-3 rounded-t-md border-b border-default bg-primary/5 px-4 py-3">
                      <span class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 ring ring-primary/20">
                        <UIcon :name="item.icon" class="size-5 text-primary" />
                      </span>
                      <p class="text-sm font-semibold text-highlighted">{{ item.label }}</p>
                    </div>
                    <div class="space-y-3 px-4 py-3">
                      <p class="text-sm text-toned">{{ t.regras.ajuda[item.value].texto }}</p>
                      <ol class="space-y-2">
                        <li
                          v-for="(x, i) in t.regras.ajuda[item.value].itens"
                          :key="i"
                          class="flex gap-2.5 text-xs text-muted"
                        >
                          <span class="flex size-5 shrink-0 items-center justify-center rounded-full bg-elevated font-semibold tabular-nums text-toned ring ring-default">{{ i + 1 }}</span>
                          <span class="pt-0.5">{{ x }}</span>
                        </li>
                      </ol>
                    </div>
                  </div>
                </template>
              </UPopover>
            </template>
          </UTabs>

          <AbaPontuacao v-if="abaDasRegras === 'pontuacao'" />
          <div v-else class="flex flex-col gap-4 p-4">
            <UAlert v-if="!administra" icon="i-lucide-lock" color="neutral" variant="subtle" :title="t.regras.somenteLeitura" />
            <div v-else class="flex justify-end">
              <UButton :label="t.regras.criar" icon="i-lucide-plus" size="sm" color="primary" @click="regraAberta = 'nova'" />
            </div>

            <EnTable v-if="linhas.length" :columns="colunas" :rows="linhas" :locale="idioma">
              <template #cell-acoes="{ row }">
                <UDropdownMenu :items="menuDaLinha(row as Linha)" :content="{ align: 'start' }">
                  <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.regras.colunas.acoes" />
                </UDropdownMenu>
              </template>
              <template #cell-nome="{ row }">
                <button type="button" class="text-left text-sm font-medium whitespace-normal text-highlighted hover:text-primary hover:underline" @click="regraAberta = (row as Linha).id">
                  {{ (row as Linha).nome }}
                </button>
              </template>
              <template #cell-ativa="{ row }">
                <!-- PROPOSTA (P501): a regra incompleta fica salva e não cobra; a coluna diz isso em vez de Sim -->
                <UBadge v-if="(row as Linha).incompleta" :label="t.regras.incompleta" icon="i-lucide-triangle-alert" color="warning" variant="subtle" size="sm" />
                <UBadge v-else :label="(row as Linha).ativa ? t.regras.sim : t.regras.nao" :color="(row as Linha).ativa ? 'success' : 'neutral'" variant="subtle" size="sm" />
              </template>
              <template #cell-categoria="{ row }">
                <UBadge :label="(row as Linha).categoria" icon="i-lucide-layout-grid" color="neutral" variant="outline" size="sm" />
              </template>
              <template #cell-quando="{ row }">
                <div class="flex flex-col gap-0.5 py-1 text-xs whitespace-normal text-default">
                  <template v-for="(g, gi) in regraDe((row as Linha).id).grupos" :key="g.id">
                    <span v-if="gi > 0" class="font-semibold uppercase tracking-wider text-muted">{{ t.regras.ou }}</span>
                    <span v-for="(c, ci) in g.condicoes" :key="c.id">
                      <span v-if="ci > 0" class="text-muted">{{ `${t.regras.e} ` }}</span>{{ resumoCurto(regraDe((row as Linha).id), c) }}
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

            <UEmpty
              v-else
              icon="i-lucide-inbox"
              :title="t.regras.vazio"
              :actions="administra ? [{ label: t.regras.criar, icon: 'i-lucide-plus', color: 'primary', variant: 'soft', onClick: () => { regraAberta = 'nova' } }] : []"
            />
            <p class="text-center text-xs text-muted">{{ t.regras.mostrando(linhas.length) }}</p>
          </div>
        </div>

        <!-- A regra -->
        <div v-else :key="`regra-${regraAberta}`" class="flex flex-col">
          <UTabs
            :items="[{ label: t.gavetaRegra.aba, value: 'definicao' }]"
            model-value="definicao"
            :content="false"
            variant="link"
            size="sm"
            class="sticky top-0 z-10 border-b border-default bg-default px-4"
          />

          <UAlert v-if="!administra" icon="i-lucide-lock" color="neutral" variant="subtle" :title="t.regras.somenteLeitura" class="mx-4 mt-4 w-auto" />
          <!-- PROPOSTA: sem a permissão Configurar, a regra abre só para leitura (o fieldset desabilita cada controle) -->
          <fieldset :disabled="!administra" class="flex min-w-0 flex-col gap-5 p-4 pb-8">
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

            <!-- Ativa: linha inteira, rótulo à esquerda e chave à direita, para não sobrar um controle solto -->
            <label class="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-default bg-elevated/40 px-3 py-2.5">
              <span class="flex flex-col gap-0.5">
                <span class="text-sm font-medium text-default">{{ t.gavetaRegra.ativa }}</span>
                <span class="text-xs text-muted">{{ t.gavetaRegra.ativaAjuda }}</span>
              </span>
              <USwitch v-model="rascunho.ativa" :aria-label="t.gavetaRegra.ativa" />
            </label>

            <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1">
              <UAlert
                v-if="administra && falta.length"
                data-print="regra-incompleta"
                color="warning"
                variant="subtle"
                icon="i-lucide-triangle-alert"
                :title="t.gavetaRegra.incompletaTitulo"
                :description="t.gavetaRegra.falta(falta)"
              />
            </Transition>

            <UFormField :label="t.gavetaRegra.categoria" :help="t.gavetaRegra.categoriaAjuda" required size="sm">
              <USelect
                :model-value="rascunho.categoria"
                :items="itensCategoria"
                icon="i-lucide-layout-grid"
                class="w-full"
                @update:model-value="(v) => trocarCategoria(String(v))"
              />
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
                        v-if="administra && rascunho.grupos.length > 1"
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
                      <div class="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,2fr)_auto] items-start gap-2">
                        <USelect
                          :model-value="c.campo"
                          :items="itensCampo"
                          :aria-label="t.gavetaRegra.campo"
                          size="sm"
                          class="w-full"
                          @update:model-value="(v) => trocarCampo(c, String(v))"
                        />
                        <span class="pt-1.5 text-xs text-muted">{{ t.gavetaRegra.operador }}</span>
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
                      v-if="administra"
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
                v-if="administra"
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
                <fieldset class="flex flex-col gap-2 rounded-lg border border-default bg-elevated/40 p-3">
                  <legend class="sr-only">{{ t.gavetaRegra.porStatus }}</legend>
                  <span aria-hidden="true" class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.gavetaRegra.porStatus }}</span>
                  <UCheckboxGroup v-model="liberamStatus" :items="itensLiberacao(LIBERACOES_POR_STATUS)" size="sm" />
                </fieldset>
                <fieldset class="flex flex-col gap-2 rounded-lg border border-default bg-elevated/40 p-3">
                  <legend class="sr-only">{{ t.gavetaRegra.porAcao }}</legend>
                  <span aria-hidden="true" class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.gavetaRegra.porAcao }}</span>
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

          </fieldset>

          <!-- PROPOSTA (P501): sem botão Salvar; o pé diz o estado do salvamento automático, como na aba Pontuação -->
          <div v-if="administra" class="sticky bottom-0 flex items-center gap-3 border-t border-default bg-default px-4 py-3">
            <p class="mr-auto text-xs text-muted">{{ t.gavetaRegra.autoSalva }}</p>
            <Transition
              mode="out-in"
              enter-active-class="transition-opacity duration-200"
              leave-active-class="transition-opacity duration-150"
              enter-from-class="opacity-0"
              leave-to-class="opacity-0"
            >
              <span v-if="estado === 'salvando'" key="salvando" data-print="estado-salvo" class="flex shrink-0 items-center gap-1.5 text-xs text-muted" role="status">
                <UIcon name="i-lucide-loader-circle" class="size-3.5 animate-spin" />
                {{ t.gavetaRegra.salvando }}
              </span>
              <span v-else-if="estado === 'salvo'" key="salvo" data-print="estado-salvo" class="flex shrink-0 items-center gap-1.5 text-xs text-success" role="status">
                <UIcon name="i-lucide-check" class="size-3.5" />
                {{ t.gavetaRegra.salvo }}
              </span>
            </Transition>
          </div>
        </div>
      </Transition>
    </template>
  </USlideover>
</template>
