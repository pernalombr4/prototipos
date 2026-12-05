<script setup lang="ts">
/**
 * Tela 6. Operações CRUD › Atualizar.
 *
 * Cópia do develop (print dev-05): Nome do Nó, Modo de Execução, Categoria de Referência, Ação, Item de referência e
 * Campos da Ação com o botão +.
 * PROPOSTA:
 *  - no campo de anexo, a escolha entre o mesmo arquivo (sem cópia), uma cópia (como é hoje) e esvaziar o campo;
 *  - a seção Acesso ao item, que grava os grupos de membros do item (`mgroups`), hoje fora do alcance do CRUD;
 *  - rodada 5, dos cards antigos: Esvaziar o campo em qualquer campo, sem excluir o item, e, no
 *    campo de relação múltipla, Substituir, Acrescentar ou Remover da lista (hoje o fluxo sempre substitui);
 *  - rodada 6: marcar Esvaziar pede confirmação; a relação múltipla diz que o valor aceita uma lista e que a
 *    referência que não existe vira alerta na execução (tela 8).
 */
import type { CampoAtualizado, ConfiguracaoDoAtualizar } from './mocks'
import type { Textos } from './textos'
import { campos, grupos, gruposDepois, pendenciaEncerrada } from './mocks'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'

const props = defineProps<{ t: Textos }>()
const config = defineModel<ConfiguracaoDoAtualizar>('config', { required: true })

const a = computed(() => props.t.atualizar)
const acoes = computed(() => (['criar', 'lerUm', 'lerVarios', 'atualizar', 'excluir'] as const).map(k => ({ value: k, label: props.t.crud.acoes[k] })))
const opcoesDeCampo = computed(() => campos.filter(c => c.slug !== 'titulo').map(c => ({ value: c.slug, label: props.t.crud.campos[c.slug]!, icon: c.icone })))
const tipoDo = (slug: string) => campos.find(c => c.slug === slug)?.tipo
const opcoesDeLista = computed(() => (['substituir', 'acrescentar', 'remover'] as const).map(k => ({ value: k, label: a.value.listas[k].label, ajuda: a.value.listas[k].ajuda })))
const opcoesDeAnexo = computed(() => (['mesmoArquivo', 'copia', 'esvaziar'] as const).map(k => ({ value: k, label: a.value.anexos[k].label, ajuda: a.value.anexos[k].ajuda })))
const opcoesDeStatus = computed(() => Object.entries(props.t.crud.status).map(([value, label]) => ({ value, label })))
const acoesDeAcesso = computed(() => (['manter', 'adicionar', 'remover', 'substituir'] as const).map(k => ({ value: k, label: a.value.acoesDeAcesso[k].label })))
const opcoesDeGrupo = computed(() => grupos.map(g => ({ value: g.id, label: g.name, description: a.value.membros(g.members_count ?? 0) })))

function trocarCampo(c: CampoAtualizado, slug: string) {
  c.campo = slug
  c.valor = ''
  c.anexo = tipoDo(slug) === 'attachment' ? 'mesmoArquivo' : undefined
  c.lista = tipoDo(slug) === 'relation' ? 'substituir' : undefined
  c.esvaziar = false
}
const nomeDoCampo = (slug: string) => props.t.crud.campos[slug] ?? slug

/* Esvaziar pede confirmação ao marcar; desmarcar é direto. */
const confirmando = ref<number | null>(null)
function pedirEsvaziar(c: CampoAtualizado, marcar: boolean) {
  if (marcar) confirmando.value = c.id
  else {
    c.esvaziar = false
    if (confirmando.value === c.id) confirmando.value = null
  }
}
function confirmarEsvaziar(c: CampoAtualizado) {
  c.esvaziar = true
  confirmando.value = null
}

let proximo = 50
function adicionar() {
  config.value.campos.push({ id: proximo++, campo: 'status', valor: '' })
}

const atuais = computed(() => pendenciaEncerrada.mgroups ?? [])
const depois = computed(() => gruposDepois(atuais.value, config.value.acesso, config.value.gruposDoAcesso))
const nomeDoGrupo = (id: number) => grupos.find(g => g.id === id)?.name ?? ''
</script>

<template>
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
      <USelect :model-value="'atualizar'" :items="acoes" class="w-full" />
    </UFormField>
    <UFormField :label="a.item">
      <UInput v-model="config.item" icon="i-lucide-braces" class="w-full font-mono" :ui="{ base: 'text-xs' }" />
    </UFormField>
  </section>

  <USeparator />

  <!-- Campos da Ação (cópia do develop; o anexo é proposta) -->
  <section class="space-y-3">
    <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ a.camposDaAcao }}</h3>
    <TransitionGroup tag="div" class="space-y-2" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
      <div v-for="c in config.campos" :key="c.id" class="space-y-2 rounded-lg border border-default p-3">
        <div class="grid grid-cols-[1fr_1.4fr_auto] items-start gap-2">
          <USelect :model-value="c.campo" :items="opcoesDeCampo" size="sm" :aria-label="t.buscar.campo" @update:model-value="v => trocarCampo(c, v as string)" />
          <!-- PROPOSTA: no campo de anexo, o lugar do valor é a escolha do que gravar -->
          <SelecaoComAjuda v-if="tipoDo(c.campo) === 'attachment'" v-model="c.anexo" :items="opcoesDeAnexo" :rotulo="a.anexo" :rotulo-da-ajuda="t.modal.sobreAOpcao" />
          <USelect v-else-if="c.campo === 'status'" v-model="c.valor" :items="opcoesDeStatus" :disabled="c.esvaziar" size="sm" class="w-full" :aria-label="t.buscar.valor" />
          <UInput v-else v-model="c.valor" icon="i-lucide-braces" :disabled="c.esvaziar" size="sm" class="w-full font-mono" :ui="{ base: 'text-xs' }" :aria-label="t.buscar.valor" />
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.modal.remover" @click="config.campos = config.campos.filter(x => x.id !== c.id)" />
        </div>
        <!-- PROPOSTA: de onde vem o arquivo, só quando o campo não é esvaziado -->
        <UFormField v-if="tipoDo(c.campo) === 'attachment' && c.anexo !== 'esvaziar'" :label="a.arquivoDeOrigem" size="sm">
          <UInput v-model="c.valor" icon="i-lucide-braces" size="sm" class="w-full font-mono" :ui="{ base: 'text-xs' }" />
        </UFormField>
        <!-- PROPOSTA (rodada 5): relação múltipla escolhe o que fazer com a lista que o item já tem;
             rodada 6: o valor aceita uma lista, e a referência que não existe vira alerta na execução -->
        <UFormField v-if="tipoDo(c.campo) === 'relation' && !c.esvaziar" :label="a.naLista" :help="a.listaAceita" size="sm">
          <SelecaoComAjuda v-model="c.lista" :items="opcoesDeLista" :rotulo-da-ajuda="t.modal.sobreAOpcao" />
        </UFormField>
        <!-- PROPOSTA (rodada 5): esvaziar qualquer campo, sem excluir o item; rodada 6: marcar pede confirmação -->
        <UCheckbox
          v-if="tipoDo(c.campo) !== 'attachment'"
          :model-value="c.esvaziar || confirmando === c.id"
          :label="a.esvaziar"
          :description="c.esvaziar ? a.esvaziarAjuda : undefined"
          size="sm"
          @update:model-value="v => pedirEsvaziar(c, !!v)"
        />
        <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <div v-if="confirmando === c.id" role="alertdialog" :aria-label="a.confirmarEsvaziar.titulo(nomeDoCampo(c.campo))" class="space-y-2 rounded-md border border-warning/40 bg-warning/5 p-3">
            <p class="flex items-center gap-1.5 text-sm font-medium text-highlighted">
              <UIcon name="i-lucide-triangle-alert" class="size-4 shrink-0 text-warning" aria-hidden="true" />
              {{ a.confirmarEsvaziar.titulo(nomeDoCampo(c.campo)) }}
            </p>
            <p class="text-xs text-toned">{{ a.confirmarEsvaziar.texto }}</p>
            <div class="flex justify-end gap-2">
              <UButton :label="a.confirmarEsvaziar.cancelar" color="neutral" variant="ghost" size="xs" @click="confirmando = null" />
              <UButton :label="a.confirmarEsvaziar.confirmar" color="warning" size="xs" @click="confirmarEsvaziar(c)" />
            </div>
          </div>
        </Transition>
      </div>
    </TransitionGroup>
    <UButton icon="i-lucide-plus" color="neutral" variant="outline" size="sm" :aria-label="a.adicionarCampo" @click="adicionar" />
  </section>

  <USeparator />

  <!-- Acesso ao item (PROPOSTA) -->
  <section class="space-y-4">
    <div class="flex items-center gap-2">
      <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">{{ a.acesso }}</h3>
      <AjudaDoCampo :texto="a.acessoAjuda" />
    </div>
    <UFormField :label="a.grupos">
      <USelect v-model="config.acesso" :items="acoesDeAcesso" class="w-full" />
    </UFormField>
    <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
      <UFormField v-if="config.acesso !== 'manter'" :label="a.gruposDaAcao[config.acesso as 'adicionar' | 'remover' | 'substituir']">
        <USelectMenu
          v-model="config.gruposDoAcesso"
          :items="opcoesDeGrupo"
          value-key="value"
          multiple
          :search-input="false"
          :placeholder="a.escolhaGrupos"
          class="w-full"
        />
      </UFormField>
    </Transition>
    <div v-if="config.acesso !== 'manter'" class="grid gap-3 rounded-lg border border-default bg-elevated/30 p-3 sm:grid-cols-2">
      <div class="space-y-1.5">
        <p class="text-xs text-muted">{{ a.hojeNoItem(pendenciaEncerrada.reference) }}</p>
        <div class="flex flex-wrap gap-1.5">
          <UBadge
            v-for="g in atuais"
            :key="g"
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-users"
            :class="depois.includes(g) ? '' : 'text-muted line-through'"
          >{{ nomeDoGrupo(g) }}<span v-if="!depois.includes(g)" class="sr-only"> ({{ a.removido }})</span></UBadge>
        </div>
      </div>
      <div class="space-y-1.5">
        <p class="text-xs text-muted">{{ a.depois }}</p>
        <TransitionGroup tag="div" class="flex flex-wrap gap-1.5" enter-active-class="transition duration-200" enter-from-class="opacity-0 scale-95">
          <UBadge v-for="g in depois" :key="g" :color="atuais.includes(g) ? 'neutral' : 'primary'" :variant="atuais.includes(g) ? 'outline' : 'subtle'" size="sm" icon="i-lucide-users">{{ nomeDoGrupo(g) }}</UBadge>
        </TransitionGroup>
        <UAlert v-if="!depois.length" color="warning" variant="subtle" icon="i-lucide-triangle-alert" :description="a.semGrupo" :ui="{ root: 'p-2', description: 'text-xs' }" />
      </div>
    </div>
  </section>
</template>
