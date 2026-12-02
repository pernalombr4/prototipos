<script setup lang="ts">
/**
 * PROPOSTA: os limites do workspace para todos os agentes. O agente pode
 * restringir mais, nunca liberar além (PESQUISA: Notion "Models Custom Agents
 * can use", Copilot Studio, Claude, ServiceNow).
 *
 * Rodada 5: "Quem cria agentes" sai daqui: é a permissão de cargo "Gerenciar
 * agentes" (`ai::agents`), que o develop já tem. A tela mostra quem tem e leva
 * aos cargos. O salvar fica no topo e só aparece quando algo mudou, como em
 * Cargos.
 *
 * Rodada 6 (pedido da redatora em 2026-12-01): quem gerencia vira um banner
 * colorido (antes parecia uma parte clicável da tela); o resto vai para 3
 * sub-abas, Modelos, Ferramentas e Consumo, no lugar das faixas empilhadas com
 * divisórias. Em Modelos, o "Modelo padrão do workspace", com que todo agente
 * novo começa (pergunta da redatora em 2026-12-01: "como o usuario define qual
 * modelo vai ser o padrao pros agentes dele?"); ele fica sempre liberado.
 * Modelos e Ferramentas usam a mesma árvore (_ArvoreDeSelecao.vue):
 * grupo fechado num chevron e a caixa do cabeçalho marca todos. Ferramentas
 * passam de "bloqueadas" num dropdown para "liberadas", todas marcadas por
 * padrão e agrupadas por tema.
 */
import type { Textos } from './textos'
import { corDoEfeito, ferramentaPorSlug, ferramentas, grupos, iconeDoEfeito, iconeDoProvedor, modeloPorId, modelos, nomeDoProvedor, provedoresEmOrdem, type Grupo } from './catalogo'
import ArvoreDeSelecao, { type GrupoDaArvore } from './_ArvoreDeSelecao.vue'
import { cargosQueGerenciamAgentes } from './mocks'
import { espera, usePoliticas } from './estado'

const props = defineProps<{ t: Textos }>()
const politicas = usePoliticas()
const toast = useToast()
const p = computed(() => props.t.politicas)

/* O que está salvo, para saber se há alteração e para descartar. */
const salvo = ref(JSON.stringify(politicas.value))
const alterado = computed(() => JSON.stringify(politicas.value) !== salvo.value)
function descartar() {
  politicas.value = JSON.parse(salvo.value)
}
const salvando = ref(false)
async function salvar() {
  salvando.value = true
  await espera(700)
  salvando.value = false
  salvo.value = JSON.stringify(politicas.value)
  toast.add({ title: p.value.salvo, icon: 'i-lucide-shield-check', color: 'success' })
}

/* ───────────── Modelos: o provedor é o grupo, fechado num chevron ───────────── */

const gruposDeModelos = computed<GrupoDaArvore[]>(() => provedoresEmOrdem.map(pr => ({
  chave: pr,
  rotulo: nomeDoProvedor[pr],
  icone: iconeDoProvedor[pr],
  itens: modelos.filter(m => m.provider === pr).map(m => ({ id: m.id, rotulo: m.name })),
})))
const modelosLiberados = computed({
  get: () => politicas.value.modelos,
  set: (v: string[]) => { politicas.value.modelos = v },
})

/* O padrão do workspace: só entre os liberados, agrupado por empresa como no chat. */
const itensDoPadrao = computed(() => provedoresEmOrdem
  .map(pr => politicas.value.modelos.map(modeloPorId).filter(m => m?.provider === pr))
  .filter(g => g.length)
  .map(g => [
    { type: 'label' as const, label: nomeDoProvedor[g[0]!.provider] },
    ...g.map(m => ({ value: m!.id, label: m!.name, icon: iconeDoProvedor[m!.provider] })),
  ]))
const modeloPadrao = computed({
  get: () => politicas.value.modeloPadrao,
  set: (id: string) => {
    politicas.value.modeloPadrao = id
    if (!politicas.value.modelos.includes(id)) politicas.value.modelos.push(id)
    toast.add({ title: p.value.novoPadrao(modeloPorId(id)!.name), icon: 'i-lucide-star', color: 'success' })
  },
})

/* ───────────── Ferramentas: liberadas, todas por padrão ───────────── */

/* O estado guarda as bloqueadas, que é o que o cadastro do agente lê. */
const iconeDoGrupo: Record<Grupo, string> = {
  itens: 'i-lucide-file-text',
  tarefas: 'i-lucide-list-checks',
  utilitarios: 'i-lucide-wrench',
  juridico: 'i-lucide-scale',
  estrutura: 'i-lucide-blocks',
  pessoas: 'i-lucide-users',
  workspaces: 'i-lucide-building-2',
}
const buscaFerramenta = ref('')
const gruposDeFerramentas = computed<GrupoDaArvore[]>(() => grupos.map(g => ({
  chave: g,
  rotulo: props.t.ferramentas.grupos[g] ?? g,
  icone: iconeDoGrupo[g],
  itens: ferramentas.filter(x => x.grupo === g).map(x => ({
    id: x.slug,
    rotulo: props.t.ferramentas.nomes[x.slug] ?? x.slug,
    ajuda: props.t.ferramentas.descricoes[x.slug],
  })),
})))
const ferramentasLiberadas = computed({
  get: () => ferramentas.map(x => x.slug).filter(s => !politicas.value.bloqueadas.includes(s)),
  set: (v: string[]) => { politicas.value.bloqueadas = ferramentas.map(x => x.slug).filter(s => !v.includes(s)) },
})
const efeitoDe = (slug: string) => ferramentaPorSlug(slug).efeito

/* ───────────── Sub-abas: uma coisa por vez ───────────── */

type Subaba = 'modelos' | 'ferramentas' | 'consumo'
const subaba = ref<Subaba>('modelos')
const subabas = computed(() => [
  { value: 'modelos', label: p.value.abas.modelos, icon: 'i-lucide-cpu', badge: { label: `${modelosLiberados.value.length}/${modelos.length}`, color: 'neutral' as const, variant: 'subtle' as const } },
  { value: 'ferramentas', label: p.value.abas.ferramentas, icon: 'i-lucide-wrench', badge: { label: `${ferramentasLiberadas.value.length}/${ferramentas.length}`, color: 'neutral' as const, variant: 'subtle' as const } },
  { value: 'consumo', label: p.value.abas.consumo, icon: 'i-lucide-sliders-horizontal' },
])

/* ───────────── Consumo ───────────── */

const limite = computed({
  get: () => politicas.value.limite ?? undefined,
  set: (v: number | undefined) => { politicas.value.limite = v ?? null },
})

/* A mesma linha de campo nas regras das ações e no consumo. */
const campoEmLinha = {
  root: 'flex-col gap-x-10 gap-y-2 px-4 py-4 sm:flex-row sm:items-center',
  wrapper: 'min-w-0 flex-1',
  description: 'mt-0.5 text-xs',
  container: 'w-full shrink-0 sm:w-[26rem]',
}
const acaoDosCargos = computed(() => [{ label: p.value.abrirCargos, icon: 'i-lucide-external-link', color: 'info' as const, variant: 'outline' as const, size: 'sm' as const, to: '/permissoes-de-cargos', target: '_blank' }])
</script>

<template>
  <div class="pb-10 pt-5">
    <!-- Título e salvar: o botão só aparece quando há alteração -->
    <div class="flex flex-wrap items-start justify-between gap-3">
      <h1 class="text-base font-semibold text-highlighted">{{ p.titulo }}</h1>
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="translate-y-1 opacity-0"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0"
      >
        <div v-if="alterado" key="pendente" class="flex items-center gap-2">
          <span class="flex items-center gap-1.5 text-xs text-warning">
            <span class="size-1.5 rounded-full bg-warning animate-[pulso-suave_1.6s_ease-in-out_infinite]" />{{ p.pendente }}
          </span>
          <UButton :label="p.descartar" color="neutral" variant="ghost" size="sm" @click="descartar" />
          <UButton :label="p.salvar" icon="i-lucide-save" size="sm" :loading="salvando" @click="salvar" />
        </div>
        <span v-else key="salvo" class="flex h-8 items-center gap-1.5 text-xs text-dimmed">
          <UIcon name="i-lucide-check" class="size-3.5" />{{ p.tudoSalvo }}
        </span>
      </Transition>
    </div>

    <!--
      Quem cria e edita: banner informativo, não uma faixa da tela.
      Bloco próprio no formato do UAlert subtle: o UAlert pinta título e texto
      com a cor do alerta, e a redatora pediu o azul só no contorno e no ícone,
      com o texto nas cores de texto do resto da tela (2026-12-01).
    -->
    <section
      class="mt-4 flex animate-[entrada_300ms_ease-out_both] flex-col gap-3 rounded-lg border border-info/25 bg-info/5 px-4 py-3.5 sm:flex-row sm:items-center"
      :aria-label="p.acesso"
    >
      <UIcon name="i-lucide-key-round" class="size-5 shrink-0 text-info sm:self-start sm:mt-0.5" />
      <div class="min-w-0 flex-1">
        <p class="text-sm font-medium text-highlighted">{{ p.acesso }}</p>
        <p class="mt-0.5 text-sm text-toned">{{ p.acessoAjuda }}</p>
        <p class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span>{{ p.hojeTem }}</span>
          <span class="inline-flex items-center gap-1 text-toned"><UIcon name="i-lucide-crown" class="size-3.5 text-warning" />{{ p.owner }} ({{ p.sempre }})</span>
          <span v-for="c in cargosQueGerenciamAgentes" :key="c.nome" class="inline-flex items-center gap-1 text-toned"><UIcon name="i-lucide-users" class="size-3.5 text-muted" />{{ c.nome }} ({{ p.pessoas(c.pessoas) }})</span>
        </p>
      </div>
      <UButton v-for="a in acaoDosCargos" :key="a.label" v-bind="a" color="neutral" class="shrink-0 self-start sm:self-center" />
    </section>

    <UTabs v-model="subaba" :items="subabas" :content="false" variant="pill" color="neutral" size="sm" class="mt-6 w-fit" />

    <Transition
      mode="out-in"
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-1"
      leave-active-class="transition duration-100 ease-in"
      leave-to-class="opacity-0"
    >
      <!-- Modelos -->
      <section v-if="subaba === 'modelos'" key="modelos" class="mt-5 space-y-3">
        <div>
          <h2 class="text-sm font-semibold text-highlighted">{{ p.modelos }}</h2>
          <p class="mt-0.5 text-sm text-muted">
            {{ p.modelosAjuda }}
          </p>
        </div>
        <UFormField :label="p.modeloPadrao" :help="p.modeloPadraoAjuda" class="max-w-xl">
          <USelectMenu v-model="modeloPadrao" :items="itensDoPadrao" value-key="value" class="w-full sm:w-80" :search-input="{ placeholder: t.seletorDeModelo.buscar }">
            <template #leading>
              <UIcon v-if="modeloPorId(modeloPadrao)" :name="iconeDoProvedor[modeloPorId(modeloPadrao)!.provider]" class="size-4" />
            </template>
            <template #default>{{ modeloPorId(modeloPadrao)?.name }}</template>
          </USelectMenu>
        </UFormField>
        <ArvoreDeSelecao
          v-model="modelosLiberados"
          :travados="[modeloPadrao]"
          :grupos="gruposDeModelos"
          :base="p.modelosContagem(modelosLiberados.length, modelos.length)"
          :coluna-nome="p.colunaModelo"
          :coluna-detalhe="p.colunaContexto"
          :rotulo-todos="p.selecionarTodos"
          :rotulo-abrir="p.abrirGrupo"
        >
          <template #detalhe="{ item }">
            <UTooltip v-if="item.id === modeloPadrao" :text="p.padraoSempreLiberado">
              <UBadge :label="p.padraoDoWorkspace" icon="i-lucide-star" color="primary" variant="soft" size="sm" />
            </UTooltip>
            <UButton
              v-else-if="modelosLiberados.includes(item.id)"
              :label="p.tornarPadrao"
              icon="i-lucide-star"
              color="neutral"
              variant="ghost"
              size="xs"
              class="opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
              @click="modeloPadrao = item.id"
            />
            <span class="text-xs tabular-nums text-muted">{{ p.contexto(modeloPorId(item.id)!.contexto) }}</span>
            <span class="w-10 text-right font-mono text-xs" :aria-label="p.custo(modeloPorId(item.id)!.custo)">
              <span class="text-toned">{{ '$'.repeat(modeloPorId(item.id)!.custo) }}</span><span class="text-dimmed">{{ '$'.repeat(4 - modeloPorId(item.id)!.custo) }}</span>
            </span>
          </template>
        </ArvoreDeSelecao>
      </section>

      <!-- Ferramentas -->
      <section v-else-if="subaba === 'ferramentas'" key="ferramentas" class="mt-5 space-y-8">
        <div class="space-y-3">
          <div class="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 class="text-sm font-semibold text-highlighted">{{ p.ferramentas }}</h2>
              <p class="mt-0.5 text-sm text-muted">
                {{ p.ferramentasAjuda }}
              </p>
            </div>
            <UInput v-model="buscaFerramenta" icon="i-lucide-search" :placeholder="p.buscarFerramenta" size="sm" variant="soft" class="w-56" :aria-label="p.buscarFerramenta" />
          </div>
          <ArvoreDeSelecao
            v-model="ferramentasLiberadas"
            :grupos="gruposDeFerramentas"
            :base="p.ferramentasContagem(ferramentasLiberadas.length, ferramentas.length)"
            :busca="buscaFerramenta"
            :vazio="p.nenhumaFerramenta"
            :coluna-nome="p.colunaFerramenta"
            :coluna-detalhe="p.colunaEfeito"
            :rotulo-todos="p.selecionarTodos"
            :rotulo-abrir="p.abrirGrupo"
          >
            <template #detalhe="{ item }">
              <UBadge
                :label="t.ferramentas.efeitos[efeitoDe(item.id)]"
                :icon="iconeDoEfeito[efeitoDe(item.id)]"
                :color="corDoEfeito[efeitoDe(item.id)]"
                variant="subtle"
                size="sm"
                class="whitespace-nowrap"
              />
            </template>
          </ArvoreDeSelecao>
        </div>
      </section>

      <!-- Regras e consumo: as regras das ações e o limite de créditos juntos (correção da redatora em 2026-12-02) -->
      <section v-else key="consumo" class="mt-5 space-y-8">
        <div class="space-y-3">
          <div>
            <h2 class="text-sm font-semibold text-highlighted">{{ p.regras }}</h2>
            <p class="mt-0.5 text-sm text-muted">{{ p.regrasAjuda }}</p>
          </div>
          <div class="divide-y divide-default rounded-lg border border-default">
            <UFormField :label="p.confirmacaoObrigatoria" :description="p.confirmacaoObrigatoriaAjuda" orientation="horizontal" :ui="{ ...campoEmLinha, container: 'shrink-0 sm:w-[26rem] flex sm:justify-end' }">
              <USwitch v-model="politicas.confirmacaoObrigatoria" :aria-label="p.confirmacaoObrigatoria" />
            </UFormField>
            <UFormField :label="p.dominios" :description="p.dominiosAjuda" orientation="horizontal" :ui="campoEmLinha">
              <UInputTags v-model="politicas.dominios" :placeholder="p.dominiosPlaceholder" icon="i-lucide-at-sign" class="w-full" />
            </UFormField>
          </div>
        </div>

        <div class="space-y-3">
          <div>
            <h2 class="text-sm font-semibold text-highlighted">{{ p.consumo }}</h2>
            <p class="mt-0.5 text-sm text-muted">{{ p.consumoAjuda }}</p>
          </div>
          <div class="rounded-lg border border-default">
            <UFormField :label="p.limite" :description="p.limiteAjuda" orientation="horizontal" :ui="campoEmLinha">
              <div class="flex items-center gap-2">
                <UInputNumber v-model="limite" :placeholder="p.limitePlaceholder" :step="1000" :min="0" class="w-44" />
                <span class="text-sm text-muted">{{ p.porMes }}</span>
              </div>
            </UFormField>
          </div>
        </div>
      </section>
    </Transition>
  </div>
</template>
