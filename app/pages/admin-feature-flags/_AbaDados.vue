<script setup lang="ts">
/**
 * Aba Dados: o formulário da flag (entity/features/forms/Update.vue, develop, 2026-12-02).
 *
 * Igual a hoje: as seções "Informações Gerais" e "Flags e Comportamento", os campos Chave
 * (bloqueada), Nome, Status, Risco, Ícone, URL da Docs e Descrição, e o Salvar no fim, à direita.
 *
 * O que muda:
 * - Porte, novo campo de escolha em Informações Gerais;
 * - em Flags e Comportamento, saem as chaves Habilitada e Oculta e entram as regras da flag:
 *   "Valor no ambiente" (Ligada ou Desligada), SÓ LEITURA: chega do admin de ambientes, que fica acima
 *   do en-admin; "Quem pode mudar" (só o ambiente; ambiente e workspace; ambiente e usuário; os 3),
 *   editável; e, quando o usuário escolhe, "Valor inicial para o usuário";
 * - o atalho "Editar no admin de ambientes", ao lado do valor (no protótipo, só o aviso);
 * - rodada 5: "Quem pode mudar" vira 2 chaves (muda por workspace, muda pelo usuário), e a URL da Docs
 *   sai de Informações Gerais e só aparece com o usuário escolhendo, ao lado do valor inicial;
 * - rodada 5: a seção "Lançamento e saída do código", com o tipo, as datas da trilha, a data de ligar no
 *   ambiente (só leitura, do admin de ambientes) e a linha do lançamento;
 * - rodada 5: a flag fora do código abre só para leitura, com o aviso no topo e sem o Salvar;
 * - a cadeia das regras mostra o valor de cada nível e o resultado, enquanto se edita;
 * - salvar uma mudança que tira ou dá a funcionalidade a alguém pede confirmação, com a lista do
 *   que muda.
 */
import type { Textos } from './textos'
import type { Flag, TipoDaFlag } from './mocks'
import { data, opcoesDeAmbiente, opcoesDePorte } from './apoio'
import { diasEntre, ligaNoAmbienteEm, somaDias, useFlags } from './estado'
import Confirmacao from './_Confirmacao.vue'
import CadeiaDaRegra from './_CadeiaDaRegra.vue'
import LinhaDoLancamento from './_LinhaDoLancamento.vue'

const props = defineProps<{ t: Textos, flagId: number, marcarNovo: boolean }>()
const emit = defineEmits<{ salvo: [] }>()

const { flag, salvar, lista, historico } = useFlags()
const toast = useToast()

const original = computed(() => flag(props.flagId)!)
const form = reactive<Flag>({ ...original.value })
watch(original, f => Object.assign(form, f), { deep: true })

const statusOpcoes = computed(() => (['alpha', 'beta', 'experimental', 'stable'] as const).map(v => ({ value: v, label: props.t.feature.status[v] })))
const riscoOpcoes = computed(() => (['low', 'medium', 'high'] as const).map(v => ({ value: v, label: props.t.feature.risco[v] })))
const porteOpcoes = computed(() => opcoesDePorte(props.t).map(o => ({ value: o.value, label: o.label })))

/* ---------- regras ---------- */
/* O valor no ambiente chega do admin de ambientes: aqui só se mostra. */
const ambiente = computed(() => opcoesDeAmbiente(props.t).find(o => o.value === (original.value.ambiente ? 'on' : 'off'))!)
/*
 * Rodada 5: "Quem pode mudar" deixa de ser 1 seletor de 4 combinações e vira 2 chaves, uma por nível:
 * os 2 níveis são independentes e as 4 combinações valem.
 */

/* ---------- lançamento e saída do código (rodada 5) ---------- */
const tipoOpcoes = computed(() => (['lancamento', 'exigeAcao', 'beta', 'operacao'] as const).map(v => ({
  value: v, label: props.t.tipo.opcoes[v].label, description: props.t.tipo.opcoes[v].explica,
})))
const ligaEm = computed(() => ligaNoAmbienteEm(original.value, historico.value))
/* A sugestão segue a trilha: 30 dias depois de ligar (lançamento) ou da data obrigatória (exige ação). */
const sugestaoSair = computed(() => {
  if (form.tipo === 'lancamento') return ligaEm.value ? somaDias(ligaEm.value, 30) : null
  if (form.tipo === 'exigeAcao') return form.obrigatoriaEm ? somaDias(form.obrigatoriaEm, 30) : null
  return null
})
const textoDaSugestao = computed(() => {
  if (!sugestaoSair.value) return undefined
  const d = data(`${sugestaoSair.value}T12:00`, props.t.locale)
  return form.tipo === 'exigeAcao' ? props.t.datas.sugestaoObrigatoria(d) : props.t.datas.sugestao(d)
})
const erroSair = computed(() => {
  if (form.tipo !== 'exigeAcao' || !form.obrigatoriaEm || !form.sairDoCodigoAte) return undefined
  return form.sairDoCodigoAte <= form.obrigatoriaEm ? props.t.datas.erroSair : undefined
})
const erroObrigatoria = computed(() => {
  if (form.tipo !== 'exigeAcao' || !form.avisoEm || !form.obrigatoriaEm) return undefined
  if (form.obrigatoriaEm <= form.avisoEm) return props.t.datas.erroOrdem
  if (diasEntre(form.avisoEm, form.obrigatoriaEm) < 30) return props.t.datas.erroPrazo
  /* Mês 2 (ligada com opção de desligar) vem antes do mês 3 (obrigatória). */
  if (ligaEm.value && form.obrigatoriaEm <= ligaEm.value) return props.t.datas.erroLiga
  return undefined
})
function dia(campo: 'avisoEm' | 'obrigatoriaEm' | 'sairDoCodigoAte', v: unknown) {
  form[campo] = v ? String(v) : null
}

/* A flag fora do código fica no admin só para leitura. */
const foraDoCodigo = computed(() => original.value.foraDoCodigoEm)

/*
 * NOVO: o atalho para o admin de ambientes, onde o valor se edita. O admin de ambientes ainda não
 * existe: no protótipo, o atalho só avisa o que faria (abrir numa aba nova).
 */
function abrirAdminDeAmbientes() {
  toast.add({ title: props.t.ambiente.editarAviso.titulo, description: props.t.ambiente.editarAviso.texto, color: 'neutral', icon: 'i-lucide-external-link' })
}

/* A data de virada chega com o valor no ambiente e só vale com ele desligado. */
const virada = computed(() => !original.value.ambiente ? original.value.virada : null)

const ligadosNaLista = computed(() => lista.value.filter(l => l.flagId === props.flagId && l.ligada).length)
const desligadosNaLista = computed(() => lista.value.filter(l => l.flagId === props.flagId && !l.ligada).length)

/* ---------- salvar, com confirmação quando a mudança tira ou dá a funcionalidade a alguém ---------- */
const gravando = ref(false)
const confirmar = ref(false)

const consequencias = computed(() => {
  const t = props.t.confirmar
  const o = original.value
  const itens: string[] = []
  const qtdLista = ligadosNaLista.value + desligadosNaLista.value
  if (o.porWorkspace && !form.porWorkspace && qtdLista) itens.push(t.semWorkspace(qtdLista))
  if (!o.porWorkspace && form.porWorkspace && qtdLista) itens.push(t.comWorkspace(props.t.regras.lista(ligadosNaLista.value, desligadosNaLista.value)))
  if (o.porUsuario && !form.porUsuario) itens.push(t.semUsuario)
  return itens
})

function aoSalvar() {
  if (foraDoCodigo.value || erroObrigatoria.value || erroSair.value) return
  if (consequencias.value.length) {
    confirmar.value = true
    return
  }
  gravar(true)
}

async function gravar(comEspera: boolean) {
  if (comEspera) {
    gravando.value = true
    await new Promise(r => setTimeout(r, 450))
    gravando.value = false
  }
  salvar(props.flagId, {
    name: form.name, status: form.status, risk: form.risk, porte: form.porte, icon: form.icon,
    docs_url: form.docs_url, description: form.description,
    porWorkspace: form.porWorkspace, porUsuario: form.porUsuario,
    default_value: form.default_value,
    tipo: form.tipo as TipoDaFlag, avisoEm: form.avisoEm, obrigatoriaEm: form.obrigatoriaEm, sairDoCodigoAte: form.sairDoCodigoAte,
  })
  toast.add({ title: props.t.feature.form.sucesso, color: 'success', icon: 'i-lucide-circle-check' })
  emit('salvo')
}

const entrada = {
  'enter-active-class': 'transition duration-200 ease-out',
  'enter-from-class': 'opacity-0 -translate-y-1',
  'leave-active-class': 'transition duration-150',
  'leave-to-class': 'opacity-0',
}
</script>

<template>
  <div>
    <UAlert
      v-if="foraDoCodigo"
      class="mb-6"
      color="neutral"
      variant="subtle"
      icon="i-lucide-archive"
      :title="t.codigo.alertaTitulo"
      :description="t.codigo.alertaTexto(data(`${foraDoCodigo}T12:00`, t.locale))"
    />
    <UForm :state="form" :disabled="!!foraDoCodigo" class="space-y-6" @submit="aoSalvar">
      <div class="space-y-4">
        <h3 class="text-sm font-semibold text-highlighted">
          {{ t.feature.form.geral }}
        </h3>
        <div class="grid gap-4 sm:grid-cols-2">
          <UFormField :label="t.feature.attr.chave" name="key">
            <UInput :model-value="form.key" disabled class="w-full font-mono" />
          </UFormField>
          <UFormField :label="t.feature.attr.nome" name="name">
            <UInput v-model="form.name" :placeholder="t.feature.form.nomePh" class="w-full" />
          </UFormField>
          <UFormField :label="t.feature.attr.status" name="status">
            <USelectMenu v-model="form.status" :items="statusOpcoes" value-key="value" label-key="label" :search-input="false" class="w-full" />
          </UFormField>
          <UFormField :label="t.feature.attr.risco" name="risk">
            <USelectMenu v-model="form.risk" :items="riscoOpcoes" value-key="value" label-key="label" :search-input="false" class="w-full" />
          </UFormField>
          <UFormField name="porte" :help="t.porte.ajuda">
            <template #label>
              <span class="flex items-center gap-1.5">{{ t.porte.titulo }}<UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" /></span>
            </template>
            <USelectMenu v-model="form.porte" :items="porteOpcoes" value-key="value" label-key="label" :search-input="false" class="w-full" />
          </UFormField>
          <UFormField :label="t.feature.attr.icone" name="icon">
            <UInput v-model="form.icon" placeholder="carbon:list" class="w-full" :icon="form.icon || undefined" />
          </UFormField>
          <UFormField :label="t.feature.attr.descricao" name="description" class="sm:col-span-2">
            <UTextarea v-model="form.description" :placeholder="t.feature.form.descricaoPh" class="w-full" :rows="3" />
          </UFormField>
        </div>
      </div>

      <div class="space-y-4">
        <div>
          <h3 class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
            {{ t.feature.form.flags }}
            <UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" />
          </h3>
          <p class="mt-1 text-sm text-muted">
            {{ t.regras.descricao }}
          </p>
        </div>
        <div
          class="grid gap-4 rounded-lg transition-shadow sm:grid-cols-2"
          :class="marcarNovo ? 'p-3 ring-1 ring-primary/30' : ''"
        >
          <UFormField name="ambiente" :label="t.ambiente.titulo" :description="t.ambiente.explica[ambiente.value as 'on' | 'off']" :help="t.ambiente.ajuda">
            <div class="flex min-h-8 flex-wrap items-center justify-between gap-2 rounded-md bg-elevated/60 px-2.5 py-1.5 ring ring-inset ring-default">
              <span class="flex items-center gap-1.5">
                <UBadge :color="ambiente.color" variant="subtle" :icon="ambiente.icon" :label="ambiente.label" />
                <UIcon name="i-lucide-lock" class="size-3.5 text-muted" :aria-label="t.ambiente.ajuda" />
              </span>
              <UButton
                size="xs"
                color="neutral"
                variant="outline"
                trailing-icon="i-lucide-external-link"
                :label="t.ambiente.editar"
                @click="abrirAdminDeAmbientes"
              />
            </div>
          </UFormField>

          <!-- Grupo, e não UFormField: o UFormField dá o mesmo id e o mesmo nome às 2 chaves. -->
          <div role="group" aria-labelledby="aff-niveis-titulo" aria-describedby="aff-niveis-explica" class="text-sm">
            <p id="aff-niveis-titulo" class="block font-medium text-default">
              {{ t.niveis.titulo }}
            </p>
            <p id="aff-niveis-explica" class="text-muted">
              {{ t.niveis.chaves.explica }}
            </p>
            <div class="mt-2 space-y-3 pt-1">
              <USwitch
                id="aff-nivel-workspace"
                v-model="form.porWorkspace"
                :label="t.niveis.chaves.workspace"
                :description="t.niveis.chaves.workspaceExplica"
                checked-icon="i-lucide-building-2"
              />
              <USwitch
                id="aff-nivel-usuario"
                v-model="form.porUsuario"
                :label="t.niveis.chaves.usuario"
                :description="t.niveis.chaves.usuarioExplica"
                checked-icon="i-lucide-user"
              />
            </div>
          </div>

          <Transition v-bind="entrada">
            <div v-if="form.porUsuario" class="grid gap-4 sm:col-span-2 sm:grid-cols-2">
              <UFormField :label="t.inicial.titulo" name="default_value" :help="t.inicial.ajuda">
                <USwitch v-model="form.default_value" :label="form.default_value ? t.inicial.on : t.inicial.off" />
              </UFormField>
              <UFormField :label="t.feature.attr.docs" name="docs_url" :help="t.docs.ajuda">
                <UInput v-model="form.docs_url" placeholder="https://docs.example.com/feature" class="w-full" />
              </UFormField>
            </div>
          </Transition>

          <CadeiaDaRegra
            class="sm:col-span-2"
            :t="t"
            :regra="form"
            :ligados="ligadosNaLista"
            :desligados="desligadosNaLista"
          />
        </div>
      </div>

      <div class="space-y-4">
        <div>
          <h3 class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
            {{ t.datas.secao }}
            <UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" />
          </h3>
          <p class="mt-1 text-sm text-muted">
            {{ t.datas.secaoExplica }}
          </p>
        </div>
        <div
          class="grid gap-4 rounded-lg transition-shadow sm:grid-cols-2"
          :class="marcarNovo ? 'p-3 ring-1 ring-primary/30' : ''"
        >
          <UFormField name="tipo" :label="t.tipo.titulo" :description="t.tipo.opcoes[form.tipo].explica">
            <USelectMenu
              v-model="form.tipo"
              :items="tipoOpcoes"
              value-key="value"
              label-key="label"
              :search-input="false"
              class="w-full"
              :ui="{ content: 'min-w-80', itemDescription: 'whitespace-normal' }"
            />
          </UFormField>

          <UFormField name="liga" :label="original.ambiente ? t.datas.ligou : t.virada.titulo" :help="virada ? t.virada.ajuda : undefined">
            <div class="flex min-h-8 flex-wrap items-center gap-3 rounded-md bg-elevated/60 px-2.5 py-1.5 ring ring-inset ring-default">
              <span class="flex items-center gap-1.5 text-sm text-highlighted">
                <UIcon name="i-lucide-calendar-clock" class="size-4 text-muted" />
                <template v-if="virada">{{ data(virada, t.locale, true) }} ({{ t.virada.fuso }})</template>
                <template v-else-if="ligaEm">{{ data(`${ligaEm}T12:00`, t.locale) }}</template>
                <template v-else>{{ t.datas.linha.semData }}</template>
              </span>
              <span class="flex items-center gap-1 text-xs text-muted">
                <UIcon name="i-lucide-lock" class="size-3.5" />
                {{ t.ambiente.origem }}
              </span>
            </div>
          </UFormField>

          <Transition v-bind="entrada">
            <div v-if="form.tipo === 'exigeAcao'" class="grid gap-4 sm:col-span-2 sm:grid-cols-2">
              <UFormField name="avisoEm" :label="t.datas.aviso" :help="t.datas.avisoAjuda">
                <UInput type="date" :model-value="form.avisoEm ?? ''" icon="i-lucide-megaphone" class="w-full" @update:model-value="v => dia('avisoEm', v)" />
              </UFormField>
              <UFormField name="obrigatoriaEm" :label="t.datas.obrigatoria" :help="erroObrigatoria ? undefined : t.datas.obrigatoriaAjuda" :error="erroObrigatoria">
                <UInput type="date" :model-value="form.obrigatoriaEm ?? ''" icon="i-lucide-triangle-alert" class="w-full" @update:model-value="v => dia('obrigatoriaEm', v)" />
              </UFormField>
            </div>
          </Transition>

          <UFormField v-if="form.tipo !== 'operacao'" name="sairDoCodigoAte" :label="t.datas.sair" :help="erroSair ? undefined : t.datas.sairAjuda" :error="erroSair">
            <UInput type="date" :model-value="form.sairDoCodigoAte ?? ''" icon="i-lucide-scissors" class="w-full" @update:model-value="v => dia('sairDoCodigoAte', v)" />
            <template v-if="sugestaoSair && form.sairDoCodigoAte !== sugestaoSair && !foraDoCodigo" #hint>
              <UButton
                size="xs"
                variant="link"
                color="primary"
                class="p-0"
                :label="t.datas.usarSugestao"
                @click="form.sairDoCodigoAte = sugestaoSair"
              />
            </template>
            <template v-if="textoDaSugestao" #description>
              {{ textoDaSugestao }}
            </template>
          </UFormField>

          <LinhaDoLancamento
            class="sm:col-span-2"
            :t="t"
            :tipo="form.tipo"
            :aviso="form.avisoEm"
            :liga="ligaEm"
            :obrigatoria="form.obrigatoriaEm"
            :sai="form.sairDoCodigoAte"
            :fora="foraDoCodigo"
          />
        </div>
      </div>

      <div v-if="!foraDoCodigo" class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <UButton type="submit" color="primary" class="w-full justify-center sm:w-auto" :loading="gravando" :label="t.feature.form.salvar" />
      </div>
    </UForm>

    <Confirmacao
      v-model:open="confirmar"
      :titulo="t.confirmar.titulo"
      :texto="t.confirmar.texto"
      :itens="consequencias"
      :cor="'primary'"
      :confirmar="t.confirmar.confirmar"
      :cancelar="t.confirmar.cancelar"
      @confirmado="gravar(false)"
    />
  </div>
</template>
