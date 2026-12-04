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
 * - a frase do resultado diz o que vale, nível por nível, enquanto se edita;
 * - rodada 8: campos simples, sem caixas nem cartões; a cadeia das regras vira a frase do resultado, e a
 *   linha do lançamento vira 1 linha de texto com os marcos;
 * - salvar uma mudança que tira ou dá a funcionalidade a alguém pede confirmação, com a lista do
 *   que muda.
 */
import type { Textos } from './textos'
import type { Flag, TipoDaFlag } from './mocks'
import { workspaces } from './mocks'
import { data, opcoesDeAmbiente, opcoesDePorte, resumoDaRegra } from './apoio'
import { diasEntre, ligaNoAmbienteEm, somaDias, useFlags } from './estado'
import Confirmacao from './_Confirmacao.vue'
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
/* O que vale, pela ordem ambiente, workspace da lista, usuário; atualiza antes de salvar. */
const resultado = computed(() => resumoDaRegra(props.t, form, ligadosNaLista.value, desligadosNaLista.value))
const ligaNoAmbiente = computed(() => {
  if (virada.value) return `${data(virada.value, props.t.locale, true)}, ${props.t.virada.fuso}`
  return ligaEm.value ? data(`${ligaEm.value}T12:00`, props.t.locale) : props.t.datas.linha.semData
})
const ajudaDoSair = computed(() => {
  if (erroSair.value) return undefined
  return textoDaSugestao.value ? `${props.t.datas.sairAjuda} ${textoDaSugestao.value}` : props.t.datas.sairAjuda
})

/* ---------- salvar, com confirmação quando a mudança tira ou dá a funcionalidade a alguém ---------- */
const gravando = ref(false)
const confirmar = ref(false)

const consequencias = computed(() => {
  const t = props.t.confirmar
  const o = original.value
  const itens: string[] = []
  /* Rodada 11: desligar "Muda por workspace" tira todos da lista; a confirmação diz quais. */
  const naLista = lista.value.filter(l => l.flagId === props.flagId)
  if (o.porWorkspace && !form.porWorkspace && naLista.length) {
    const nomes = naLista.map(l => workspaces.find(w => w.id === l.workspaceId)?.name ?? '').filter(Boolean)
    const mostrar = nomes.length > 4 ? `${nomes.slice(0, 4).join(', ')} ${props.t.historico.linha.maisN(nomes.length - 4)}` : nomes.join(', ')
    itens.push(t.semWorkspace(naLista.length, mostrar))
  }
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
        <h3 class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
          {{ t.feature.form.flags }}
          <UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" />
        </h3>
        <div class="grid gap-4 sm:grid-cols-2">
          <UFormField name="ambiente" :label="t.ambiente.titulo">
            <UInput :model-value="ambiente.label" disabled :icon="ambiente.icon" trailing-icon="i-lucide-lock" class="w-full" />
            <template #help>
              {{ t.ambiente.ajuda }}
              <UButton size="xs" variant="link" color="primary" class="p-0 align-baseline" trailing-icon="i-lucide-external-link" :label="t.ambiente.editar" @click="abrirAdminDeAmbientes" />
            </template>
          </UFormField>

          <!-- Grupo, e não UFormField: o UFormField dá o mesmo id e o mesmo nome às 2 chaves. -->
          <div role="group" aria-labelledby="aff-niveis-titulo" aria-describedby="aff-niveis-explica" class="text-sm">
            <p id="aff-niveis-titulo" class="font-medium text-default">
              {{ t.niveis.titulo }}
            </p>
            <div class="flex min-h-8 flex-wrap items-center gap-x-6 gap-y-2">
              <USwitch id="aff-nivel-workspace" v-model="form.porWorkspace" :label="t.niveis.chaves.workspace" />
              <USwitch id="aff-nivel-usuario" v-model="form.porUsuario" :label="t.niveis.chaves.usuario" />
            </div>
            <p id="aff-niveis-explica" class="mt-2 text-muted">
              {{ t.niveis.chaves.explica }}
            </p>
          </div>

          <template v-if="form.porUsuario">
            <UFormField :label="t.inicial.titulo" name="default_value" :help="t.inicial.ajuda">
              <USwitch v-model="form.default_value" :label="form.default_value ? t.inicial.on : t.inicial.off" class="min-h-8" />
            </UFormField>
            <UFormField :label="t.feature.attr.docs" name="docs_url" :help="t.docs.ajuda">
              <UInput v-model="form.docs_url" placeholder="https://docs.example.com/feature" class="w-full" />
            </UFormField>
          </template>

          <p class="text-sm text-muted sm:col-span-2" aria-live="polite">
            <span class="font-medium text-highlighted">{{ t.regras.resultado }}:</span> {{ resultado }} {{ t.niveis.ajuda }}
          </p>
        </div>
      </div>

      <div class="space-y-4">
        <h3 class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
          {{ t.datas.secao }}
          <UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" />
        </h3>
        <div class="grid gap-4 sm:grid-cols-2">
          <UFormField name="tipo" :label="t.tipo.titulo" :help="t.tipo.opcoes[form.tipo].explica">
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

          <UFormField name="liga" :label="original.ambiente ? t.datas.ligou : t.virada.titulo" :help="virada ? t.virada.ajuda : t.ambiente.ajuda">
            <UInput :model-value="ligaNoAmbiente" disabled trailing-icon="i-lucide-lock" class="w-full" />
          </UFormField>

          <template v-if="form.tipo === 'exigeAcao'">
            <UFormField name="avisoEm" :label="t.datas.aviso" :help="t.datas.avisoAjuda">
              <UInput type="date" :model-value="form.avisoEm ?? ''" class="w-full" @update:model-value="v => dia('avisoEm', v)" />
            </UFormField>
            <UFormField name="obrigatoriaEm" :label="t.datas.obrigatoria" :help="erroObrigatoria ? undefined : t.datas.obrigatoriaAjuda" :error="erroObrigatoria">
              <UInput type="date" :model-value="form.obrigatoriaEm ?? ''" class="w-full" @update:model-value="v => dia('obrigatoriaEm', v)" />
            </UFormField>
          </template>

          <UFormField v-if="form.tipo !== 'operacao'" name="sairDoCodigoAte" :label="t.datas.sair" :help="ajudaDoSair" :error="erroSair">
            <UInput type="date" :model-value="form.sairDoCodigoAte ?? ''" class="w-full" @update:model-value="v => dia('sairDoCodigoAte', v)" />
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
