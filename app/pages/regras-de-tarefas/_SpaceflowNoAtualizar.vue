<script setup lang="ts">
/**
 * Cópia do develop via protótipo `nos-de-dados-do-spaceflow` (`_NoAtualizar.vue`, print dev-05), em 2026-12-05.
 * Nada aqui é proposta, menos a seção marcada PROPOSTA.
 *
 * Operações CRUD › Atualizar, como no develop: Nome do Nó, Modo de Execução, Categoria de Referência, Ação, Item de
 * referência e Campos da Ação com o botão +. Ficou de fora o que era proposta do vizinho: anexo sem cópia, Esvaziar o
 * campo, modo da lista na relação múltipla e Acesso ao item.
 *
 * PROPOSTA (rodada 2, renomeada na 3): a seção "Bloqueio por tarefas", abaixo de Campos da Ação. Diz o que o nó faz quando
 * a gravação esbarra numa regra de bloqueio das Tarefas Rápidas: Falhar o nó (padrão) ou Ignorar a regra neste nó.
 */
import type { CampoAtualizado, ConfiguracaoDoAtualizar } from './mocksSpaceflow'
import type { Textos } from './textosSpaceflow'
import { CAMPOS_DO_SPACEFLOW } from './mocksSpaceflow'
import { regraValendo, useTarefasPorOpcao } from './estado'
import SpaceflowAjuda from './_SpaceflowAjuda.vue'
import SpaceflowSelecao from './_SpaceflowSelecao.vue'

const props = defineProps<{ t: Textos }>()
const config = defineModel<ConfiguracaoDoAtualizar>('config', { required: true })

const a = computed(() => props.t.atualizar)
const acoes = computed(() => (['criar', 'lerUm', 'lerVarios', 'atualizar', 'excluir'] as const).map(k => ({ value: k, label: props.t.crud.acoes[k] })))
const opcoesDeCampo = CAMPOS_DO_SPACEFLOW.map(c => ({ value: c.refId, label: c.name, icon: c.icone }))
const campoDe = (refId: string) => CAMPOS_DO_SPACEFLOW.find(c => c.refId === refId)

function trocarCampo(c: CampoAtualizado, refId: string) {
  c.campo = refId
  c.valor = ''
}

let proximo = 50
function adicionar() {
  config.value.campos.push({ id: proximo++, campo: 'tipo', valor: '' })
}
function remover(id: number) {
  config.value.campos = config.value.campos.filter(x => x.id !== id)
}

/* ---------- PROPOSTA: Regras de tarefas ---------- */
const r = computed(() => props.t.regras)
const opcoesDaRegra = computed(() => (['falhar', 'ignorar'] as const).map(k => ({ value: k, label: r.value.opcoes[k].label, ajuda: r.value.opcoes[k].ajuda })))
/* As regras de bloqueio ativas da categoria do nó (estado do protótipo) que algum Campo da Ação pode acionar. */
const { regras, comBloqueio, tela, regrasAbertas, regraAberta, abaDasRegras } = useTarefasPorOpcao()
/* PROPOSTA (RF855): o atalho leva às Tarefas Rápidas com o painel das regras aberto na aba Bloqueio por tarefas. */
function abrirAsRegras() {
  tela.value = 'tarefas'
  regraAberta.value = null
  abaDasRegras.value = 'retencao'
  regrasAbertas.value = true
}
const gatilho = computed(() => {
  for (const regra of regras.value.filter(x => regraValendo(x) && x.categoria === 'demandas')) {
    for (const g of regra.grupos) {
      const c = g.condicoes.find(c => config.value.campos.some(f => f.campo === c.campo && c.valores.includes(String(f.valor))))
      if (c) return { regra, campo: c.campo, valor: config.value.campos.find(f => f.campo === c.campo)!.valor }
    }
  }
  return null
})
const acionadas = computed(() => gatilho.value ? [gatilho.value.regra] : [])
const porque = computed(() => {
  const campo = campoDe(gatilho.value?.campo ?? '')
  const opcao = campo?.options?.find(o => o.value === String(gatilho.value?.valor))
  return r.value.porque(campo?.name ?? '', opcao?.label ?? '')
})
</script>

<template>
  <section class="space-y-4">
    <UFormField :label="t.modal.nomeDoNo">
      <template #hint><SpaceflowAjuda :texto="t.modal.ajudaNome" /></template>
      <UInput v-model="config.label" class="w-full" />
    </UFormField>
    <UFormField :label="t.modal.modoDeExecucao">
      <USelect :model-value="'auto'" :items="[{ value: 'auto', label: t.modal.automatico }]" class="w-full" />
    </UFormField>
    <UFormField :label="t.modal.categoria">
      <USelect :model-value="'demandas'" :items="[{ value: 'demandas', label: `(Itens) ${t.categoria}` }]" class="w-full" />
    </UFormField>
    <UFormField :label="t.modal.acao">
      <USelect :model-value="'atualizar'" :items="acoes" class="w-full" />
    </UFormField>
    <UFormField :label="a.item">
      <UInput v-model="config.item" icon="i-lucide-braces" class="w-full font-mono" :ui="{ base: 'text-xs' }" />
    </UFormField>
  </section>

  <USeparator />

  <!-- Campos da Ação (cópia do develop) -->
  <section class="space-y-3">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ a.camposDaAcao }}</h3>
    <TransitionGroup tag="div" class="space-y-2" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
      <div v-for="c in config.campos" :key="c.id" class="rounded-lg border border-default p-3">
        <div class="grid grid-cols-[1fr_1.4fr_auto] items-start gap-2">
          <USelect :model-value="c.campo" :items="opcoesDeCampo" size="sm" :aria-label="t.modal.campo" @update:model-value="v => trocarCampo(c, v as string)" />
          <USelect
            v-if="campoDe(c.campo)?.options"
            v-model="c.valor"
            :items="campoDe(c.campo)!.options"
            size="sm"
            class="w-full"
            :aria-label="t.modal.valor"
          />
          <UInput v-else v-model="c.valor" icon="i-lucide-braces" size="sm" class="w-full font-mono" :ui="{ base: 'text-xs' }" :aria-label="t.modal.valor" />
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.modal.remover" @click="remover(c.id)" />
        </div>
      </div>
    </TransitionGroup>
    <UButton icon="i-lucide-plus" color="neutral" variant="outline" size="sm" :aria-label="a.adicionarCampo" @click="adicionar" />
  </section>

  <USeparator v-if="comBloqueio" />

  <!-- PROPOSTA: Regras de tarefas -->
  <section v-if="comBloqueio" class="space-y-3">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ r.titulo }}</h3>
    <UFormField :label="r.quando">
      <SpaceflowSelecao v-model="config.regraDeTarefas" :items="opcoesDaRegra" :rotulo-da-ajuda="t.modal.sobreAOpcao" />
    </UFormField>
    <p class="flex items-center gap-1.5 text-xs text-muted">
      <UIcon name="i-lucide-settings-2" class="size-3.5 shrink-0" aria-hidden="true" />
      <span>
        {{ r.ondeConfigurar }}
        <ULink as="button" class="font-medium text-primary hover:underline" @click="abrirAsRegras">{{ r.ondeConfigurarLink }}</ULink>.
      </span>
    </p>
    <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
      <UAlert
        v-if="acionadas.length"
        color="neutral"
        variant="subtle"
        icon="i-lucide-list-checks"
        :title="`${r.acionada}: ${acionadas[0]!.nome}`"
        :description="porque"
        :ui="{ root: 'p-3', title: 'text-sm', description: 'text-xs' }"
      />
    </Transition>
  </section>
</template>
