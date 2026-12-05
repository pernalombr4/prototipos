<script setup lang="ts">
/**
 * Tela 2. Operações CRUD › Ler vários itens, hoje desativado no develop (print dev-02).
 *
 * Os 4 primeiros campos (Nome do Nó, Modo de Execução, Categoria de Referência e Ação) são cópia do develop.
 * PROPOSTA: a ação Ler vários itens ativa e, nela,
 *  - condições em grupos, com "todas" (E) ou "qualquer uma" (OU) e data relativa a hoje;
 *  - ordenação e limite;
 *  - o que fazer quando o valor de uma condição vem vazio;
 *  - o teste da busca, que roda sobre o dado do protótipo, em memória;
 *  - as saídas Encontrou e Não encontrou e as variáveis Itens, Quantidade e Primeiro item.
 */
import type { Condicao, ConfiguracaoDaBusca, GrupoDeCondicoes, Operador } from './mocks'
import type { Textos } from './textos'
import { buscar, dataRelativa, HOJE } from './mocks'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'

const props = defineProps<{ t: Textos }>()
const config = defineModel<ConfiguracaoDaBusca>('config', { required: true })

const b = computed(() => props.t.buscar)
const fmt = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit', year: 'numeric' }))

const acao = ref('lerVarios')
const acoes = computed(() => (['criar', 'lerUm', 'lerVarios', 'atualizar', 'excluir'] as const).map(k => ({
  value: k, label: props.t.crud.acoes[k], ajuda: k === 'lerVarios' ? props.t.crud.lerVariosAjuda : undefined,
})))

type Campo = Condicao['campo']
const tipoDo: Record<Campo, 'lista' | 'data' | 'texto'> = { status: 'lista', area: 'lista', prazo: 'data', ultimo_lembrete: 'data', responsavel: 'texto' }
const camposDaBusca = computed(() => (['status', 'area', 'responsavel', 'prazo', 'ultimo_lembrete'] as Campo[]).map(c => ({ value: c, label: props.t.crud.campos[c]! })))
const operadoresPor: Record<'lista' | 'data' | 'texto', Operador[]> = {
  lista: ['em', 'fora'],
  data: ['antes', 'aPartir', 'ateh', 'igual', 'vazio', 'naoVazio'],
  texto: ['igual', 'vazio', 'naoVazio'],
}
function operadores(c: Condicao) {
  return operadoresPor[tipoDo[c.campo]].map(o => ({ value: o, label: b.value.operadores[o]! }))
}
function opcoesDaLista(c: Condicao) {
  const fonte = c.campo === 'status' ? props.t.crud.status : props.t.crud.areas
  return Object.entries(fonte).map(([value, label]) => ({ value, label }))
}

function trocarCampo(c: Condicao, campo: Campo) {
  c.campo = campo
  const tipo = tipoDo[campo]
  c.operador = operadoresPor[tipo][0]!
  c.valor = tipo === 'lista' ? [] : tipo === 'data' ? { tipo: 'hoje', dias: 0 } : ''
}
function trocarOperador(c: Condicao, o: Operador) {
  c.operador = o
  if (tipoDo[c.campo] === 'data' && (typeof c.valor !== 'object' || Array.isArray(c.valor))) c.valor = { tipo: 'hoje', dias: 0 }
}
function diasDe(c: Condicao) {
  return typeof c.valor === 'object' && !Array.isArray(c.valor) ? c.valor.dias : 0
}
function mudarDias(c: Condicao, n: number | null | undefined) {
  c.valor = { tipo: 'hoje', dias: n ?? 0 }
}

let proximoId = 100
function adicionarCondicao(g: GrupoDeCondicoes) {
  g.condicoes.push({ id: proximoId++, campo: 'status', operador: 'em', valor: [] })
}
function removerCondicao(g: GrupoDeCondicoes, id: number) {
  g.condicoes = g.condicoes.filter(c => c.id !== id)
  if (!g.condicoes.length) config.value.grupos = config.value.grupos.filter(x => x.id !== g.id)
}
function adicionarGrupo() {
  config.value.grupos.push({ id: proximoId++, modo: 'todas', condicoes: [{ id: proximoId++, campo: 'prazo', operador: 'ateh', valor: { tipo: 'hoje', dias: 7 } }] })
}

const modos = computed(() => [{ value: 'todas', label: b.value.modos.todas }, { value: 'qualquer', label: b.value.modos.qualquer }])
const modosDoGrupo = computed(() => [{ value: 'todas', label: b.value.doGrupo.todas }, { value: 'qualquer', label: b.value.doGrupo.qualquer }])
const ordens = computed(() => (['prazo', 'ultimo_lembrete', 'titulo'] as const).map(c => ({ value: c, label: props.t.crud.campos[c]! })))
const direcoes = computed(() => [{ value: 'asc', label: b.value.crescente }, { value: 'desc', label: b.value.decrescente }])
const seVazio = computed(() => (['naoEncontrou', 'ignorar', 'erro'] as const).map(k => ({ value: k, label: b.value.seVazioOpcoes[k].label, ajuda: b.value.seVazioOpcoes[k].ajuda })))

/* ---------- Teste da busca ---------- */
const testado = ref(false)
const testando = ref(false)
function testar() {
  testando.value = true
  setTimeout(() => {
    testando.value = false
    testado.value = true
  }, 550)
}
const resultado = computed(() => buscar(config.value))

function paraData(s: string | null) {
  if (!s) return '-'
  const [a, m, d] = s.split('-').map(Number)
  return fmt.value.format(new Date(a!, m! - 1, d!))
}
</script>

<template>
  <!-- Geral (cópia do develop) -->
  <section class="space-y-4">
    <UFormField :label="t.modal.nomeDoNo">
      <template #hint><AjudaDoCampo :texto="t.modal.ajudaNome" /></template>
      <UInput v-model="config.label" class="w-full" />
    </UFormField>
    <UFormField :label="t.modal.modoDeExecucao">
      <USelect :model-value="'auto'" :items="[{ value: 'auto', label: t.modal.automatico }]" class="w-full" />
    </UFormField>
    <UFormField :label="t.modal.categoria">
      <USelect :model-value="'pendencias'" :items="[{ value: 'pendencias', label: `(Itens) ${t.categoria}` }]" class="w-full" />
    </UFormField>
    <UFormField :label="t.modal.acao">
      <SelecaoComAjuda v-model="acao" :items="acoes" :rotulo-da-ajuda="t.modal.sobreAOpcao" />
    </UFormField>
  </section>

  <USeparator />

  <!-- Condições (PROPOSTA) -->
  <section class="space-y-3">
    <div class="flex items-center gap-2">
      <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ b.secoes.condicoes }}</h3>
      <AjudaDoCampo :texto="b.ajudas.condicoes" />
    </div>
    <div class="flex flex-wrap items-center gap-2 text-sm text-default">
      <span>{{ b.atender }}</span>
      <USelect v-model="config.modo" :items="modos" size="sm" class="w-52" :aria-label="b.atender" />
    </div>

    <TransitionGroup tag="div" class="space-y-3" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <div v-for="(g, gi) in config.grupos" :key="g.id" class="rounded-lg border border-default bg-elevated/30 p-3">
        <div class="mb-2 flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold text-highlighted">{{ b.grupo(gi + 1) }}</span>
          <USelect v-model="g.modo" :items="modosDoGrupo" size="xs" class="w-56" :aria-label="b.grupo(gi + 1)" />
          <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="xs" class="ml-auto" :aria-label="b.removerGrupo" @click="config.grupos = config.grupos.filter(x => x.id !== g.id)" />
        </div>

        <div class="hidden grid-cols-[1fr_1fr_1.3fr_auto] gap-2 px-1 pb-1 text-xs font-medium text-muted sm:grid">
          <span>{{ b.campo }}</span><span>{{ b.operacao }}</span><span>{{ b.valor }}</span><span class="w-7" />
        </div>
        <TransitionGroup tag="div" class="space-y-2" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <div v-for="(c, ci) in g.condicoes" :key="c.id" class="space-y-2">
            <div v-if="ci > 0" class="flex items-center gap-2 px-1" aria-hidden="true">
              <UBadge :color="g.modo === 'todas' ? 'primary' : 'info'" variant="subtle" size="sm">{{ g.modo === 'todas' ? b.e : b.ou }}</UBadge>
              <span class="h-px flex-1 bg-(--ui-border)" />
            </div>
            <div class="grid grid-cols-1 items-start gap-2 sm:grid-cols-[1fr_1fr_1.3fr_auto]">
            <USelect :model-value="c.campo" :items="camposDaBusca" size="sm" :aria-label="b.campo" @update:model-value="v => trocarCampo(c, v as Condicao['campo'])" />
            <USelect :model-value="c.operador" :items="operadores(c)" size="sm" :aria-label="b.operacao" @update:model-value="v => trocarOperador(c, v as Operador)" />
            <div class="min-w-0">
              <template v-if="c.operador === 'vazio' || c.operador === 'naoVazio'">
                <span class="block py-1.5 text-xs text-dimmed">-</span>
              </template>
              <USelectMenu
                v-else-if="tipoDo[c.campo] === 'lista'"
                v-model="(c.valor as string[])"
                :items="opcoesDaLista(c)"
                value-key="value"
                multiple
                :search-input="false"
                :placeholder="b.escolha"
                size="sm"
                class="w-full"
                :aria-label="b.valor"
              />
              <div v-else-if="tipoDo[c.campo] === 'data'" class="space-y-1">
                <UFieldGroup size="sm" class="w-full">
                  <UInputNumber :model-value="diasDe(c)" :min="-365" :max="365" :locale="t.locale" class="min-w-0 flex-1" :aria-label="b.dias" @update:model-value="v => mudarDias(c, v)" />
                  <UBadge color="neutral" variant="outline" :label="b.unidadeDias" />
                </UFieldGroup>
                <p class="text-xs text-muted">{{ b.hojeMais(diasDe(c)) }}: <span class="font-mono text-highlighted">{{ fmt.format(dataRelativa({ tipo: 'hoje', dias: diasDe(c) })) }}</span></p>
              </div>
              <UInput v-else v-model="(c.valor as string)" size="sm" class="w-full" :aria-label="b.valor" />
            </div>
            <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" class="justify-self-end" :aria-label="b.removerCondicao" @click="removerCondicao(g, c.id)" />
            </div>
          </div>
        </TransitionGroup>
        <UButton :label="b.adicionarCondicao" icon="i-lucide-plus" color="neutral" variant="link" size="xs" class="mt-1" @click="adicionarCondicao(g)" />
      </div>
    </TransitionGroup>
    <UButton :label="b.adicionarGrupo" icon="i-lucide-plus" color="neutral" variant="outline" size="sm" @click="adicionarGrupo" />
  </section>

  <USeparator />

  <!-- Ordem e quantidade (PROPOSTA) -->
  <section class="space-y-4">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ b.secoes.ordem }}</h3>
    <UFormField :label="b.ordenarPor">
      <template #hint><AjudaDoCampo :texto="b.ajudas.ordenar" /></template>
      <div class="grid gap-2 sm:grid-cols-2">
        <USelect v-model="config.ordenarPor" :items="ordens" class="w-full" :aria-label="b.ordenarPor" />
        <USelect v-model="config.direcao" :items="direcoes" class="w-full" :aria-label="`${b.crescente} / ${b.decrescente}`" />
      </div>
    </UFormField>
    <UFormField :label="b.limite" :help="b.limiteAjuda">
      <UInputNumber v-model="config.limite" :min="1" :max="1000" :locale="t.locale" class="w-40" />
    </UFormField>
  </section>

  <USeparator />

  <!-- Valor vazio (PROPOSTA) -->
  <section class="space-y-4">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ b.secoes.vazio }}</h3>
    <UFormField :label="b.seVazio" :help="b.seVazioAjuda">
      <SelecaoComAjuda v-model="config.seVazio" :items="seVazio" :rotulo-da-ajuda="t.modal.sobreAOpcao" />
    </UFormField>
  </section>

  <USeparator />

  <!-- Testar a busca (PROPOSTA) -->
  <section class="space-y-3">
    <div class="flex items-center gap-2">
      <h3 class="flex-1 text-xs font-semibold uppercase tracking-wider text-muted">{{ b.secoes.teste }}</h3>
      <UButton :label="b.testar" icon="i-lucide-play" size="sm" color="neutral" variant="outline" :loading="testando" @click="testar" />
    </div>
    <p class="text-xs text-muted">{{ b.saidas }}</p>
    <div role="status">
    <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="opacity-0 translate-y-1">
      <div v-if="testado" class="space-y-2 rounded-lg border border-default p-3">
        <p class="text-xs text-muted">{{ b.hojeE(fmt.format(HOJE)) }}</p>
        <div class="flex flex-wrap items-center gap-2">
          <UBadge :color="resultado.total ? 'success' : 'error'" variant="subtle" icon="i-lucide-git-fork">
            {{ resultado.total ? t.nos.saidas.encontrou : t.nos.saidas.naoEncontrou }}
          </UBadge>
          <span class="text-sm font-medium text-highlighted">{{ resultado.total ? b.resultado(resultado.itens.length, resultado.total) : b.nenhum }}</span>
        </div>
        <ul v-if="resultado.itens.length" class="divide-y divide-(--ui-border) text-sm">
          <li v-for="(p, i) in resultado.itens.slice(0, 6)" :key="p.id" class="flex items-center gap-3 py-1.5" :style="{ animation: `entrada .3s ease-out ${i * 40}ms backwards` }">
            <span class="w-20 shrink-0 font-mono text-xs text-muted">{{ p.reference }}</span>
            <span class="min-w-0 flex-1 truncate text-default">{{ p.data.titulo }}</span>
            <span class="shrink-0 text-xs text-muted">{{ t.crud.campos.prazo }} {{ paraData(p.data.prazo) }}</span>
          </li>
        </ul>
        <p v-if="resultado.itens.length > 6" class="text-xs text-muted">{{ b.mais(resultado.itens.length - 6) }}</p>
      </div>
    </Transition>
    </div>
  </section>
</template>
