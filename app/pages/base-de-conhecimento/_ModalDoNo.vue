<script setup lang="ts">
/**
 * PROPOSTA. A configuração do nó "Base de conhecimento" e do nó de Início com a base como entidade do evento, no formato
 * do modal de nó do develop: faixa ENTRADA à esquerda, faixa SAÍDA à direita que abre os Dados de Saída (cópia de
 * `WorkflowNodeEditorModal.vue`), campos com o "?" e Cancelar e Salvar e fechar. O Início copia os campos de
 * `WorkflowNodeTriggerForm.vue` (Iniciar por, Entidade do Evento, Quando ... for); o que é novo é a base na lista de
 * entidades, o evento Vencida e as coleções.
 */
import type { TreeItem } from '@nuxt/ui'
import type { ConfigDoGatilho, ConfigDoNo } from './mocks'
import { bases } from './mocks'
import type { Textos } from './textos'
import Ajuda from './_Ajuda.vue'

const props = defineProps<{ t: Textos, modo: 'no' | 'gatilho' }>()
const aberto = defineModel<boolean>('open', { default: false })
const no = defineModel<ConfigDoNo>('no', { required: true })
const gatilho = defineModel<ConfigDoGatilho>('gatilho', { required: true })
const emit = defineEmits<{ salvar: [] }>()

const comNome = (c: ConfigDoNo): ConfigDoNo => ({ ...structuredClone(toRaw(c)), nome: c.nome || props.t.noKb.titulo })
const rNo = ref<ConfigDoNo>(comNome(no.value))
const rGatilho = ref<ConfigDoGatilho>(structuredClone(toRaw(gatilho.value)))
const saidaAberta = ref(false)
const busca = ref('')
watch(aberto, (v) => {
  if (!v) return
  rNo.value = comNome(no.value)
  rGatilho.value = structuredClone(toRaw(gatilho.value))
  saidaAberta.value = false
  busca.value = ''
})

function salvar() {
  if (props.modo === 'no') no.value = structuredClone(toRaw(rNo.value))
  else gatilho.value = structuredClone(toRaw(rGatilho.value))
  emit('salvar')
  aberto.value = false
}

const aj = computed(() => props.t.noKb.ajudas)
const ins = computed(() => props.t.noKb.instrucoes)
const base = computed(() => bases.value.find(b => b.id === (props.modo === 'no' ? rNo.value.baseId : rGatilho.value.baseId)))
const opcoesDeBase = computed(() => bases.value.map(b => ({ value: b.id, label: b.nome, icon: b.icone })))
const operacoes = computed(() => (['buscarCampos', 'buscarSignificado', 'ler', 'criar', 'atualizar', 'arquivar'] as const).map(o => ({ value: o, label: props.t.noKb.operacoes[o]!, ajuda: props.t.noKb.operacoesAjuda[o]! })))
const camposDaBase = computed(() => (base.value?.campos ?? []).map(c => ({ value: c.id, label: c.nome })))
const colecoes = computed(() => [{ value: null, label: props.t.entrada.semColecao }, ...(base.value?.colecoes ?? []).map(c => ({ value: c.id, label: c.nome }))])

/* ---------- Início ---------- */

const g = computed(() => props.t.gatilho)
const tipos = computed(() => (['manual', 'events', 'webhook', 'cron', 'mailbox'] as const).map(v => ({ value: v, label: g.value.tipos[v]!, description: g.value.tiposAjuda[v] })))
const entidades = computed(() => [
  { value: 'membros', label: g.value.membros, disabled: true },
  { value: 'tarefas', label: g.value.tarefas },
  ...g.value.categorias.map((c, i) => ({ value: `item:${i}`, label: `${g.value.prefixoItens} ${c}` })),
  ...bases.value.map(b => ({ value: `kb:${b.id}`, label: `${g.value.prefixoBase} ${b.nome}` })),
])
const entidade = computed({
  get: () => rGatilho.value.entidade || undefined,
  set: (v?: string) => {
    rGatilho.value.entidade = v ?? ''
    rGatilho.value.baseId = v?.startsWith('kb:') ? Number(v.slice(3)) : 0
    rGatilho.value.colecoes = []
  },
})
const eventos = computed(() => (['criada', 'atualizada', 'excluida', 'venceu'] as const).map(e => ({ value: e, label: g.value.eventos[e]!, description: g.value.eventosAjuda[e]! })))
const ehBase = computed(() => rGatilho.value.tipo === 'events' && rGatilho.value.entidade.startsWith('kb:'))

/* ---------- Dados de Saída ---------- */

type Tipo = 'texto' | 'numero' | 'data' | 'lista' | 'objeto' | 'link'
const ICONE: Record<Tipo, string> = { texto: 'i-lucide-type', numero: 'i-lucide-hash', data: 'i-lucide-calendar', lista: 'i-lucide-list', objeto: 'i-lucide-braces', link: 'i-lucide-link' }
type No = [chave: string, tipo: Tipo, filhos?: No[]]

function arvore(nos: No[], pai = ''): TreeItem[] {
  return nos.map(([chave, tipo, filhos]) => {
    const caminho = pai ? `${pai}.${chave}` : chave
    return {
      label: props.t.noKb.variaveis[chave] ?? base.value?.campos.find(c => c.id === chave)?.nome ?? chave,
      chave: tipo === 'lista' ? `${caminho}[]` : caminho,
      value: caminho,
      icon: ICONE[tipo],
      children: filhos ? arvore(filhos, tipo === 'lista' ? `${caminho}[]` : caminho) : undefined,
    }
  })
}
const camposComoNos = computed<No[]>(() => (base.value?.campos ?? []).map(c => [c.id, c.tipo === 'numero' ? 'numero' : c.tipo === 'data' ? 'data' : 'texto']))

const estrutura = computed<No[]>(() => {
  const campos: No = ['campos', 'objeto', camposComoNos.value]
  if (props.modo === 'gatilho') {
    if (!ehBase.value) return []
    const e = rGatilho.value.evento
    return [['data', 'objeto', [
      ['evento', 'texto'],
      ['base', 'objeto', [['id', 'numero'], ['nome', 'texto']]],
      ['entrada', 'objeto', [
        ['id', 'numero'], ['titulo', 'texto'], ...(e === 'excluida' ? [] : [['conteudo', 'texto'] as No]), ['colecao', 'texto'], campos, ['status', 'texto'],
        ['dono', 'objeto', [['nome', 'texto'], ['email', 'texto']]], ['validade', 'data'],
        ...(e === 'venceu' ? [['diasParaVencer', 'numero'] as No] : []),
        ['criadaEm', 'data'], ['atualizadaEm', 'data'], ...(e === 'excluida' ? [] : [['url', 'link'] as No]),
      ]],
      ...(e === 'atualizada' ? [['anterior', 'objeto', [['titulo', 'texto'], ['conteudo', 'texto'], campos, ['status', 'texto']]] as No] : []),
    ]]]
  }
  const o = rNo.value.operacao
  if (o.startsWith('buscar')) {
    return [['data', 'objeto', [
      ['total', 'numero'],
      ['entradas', 'lista', [
        ['id', 'numero'], ['titulo', 'texto'], ['colecao', 'texto'], campos, ['validade', 'data'],
        ...(o === 'buscarSignificado' ? [['trecho', 'texto'], ['relevancia', 'numero']] as No[] : []),
        ['url', 'link'],
      ]],
    ]]]
  }
  if (o === 'ler') {
    return [['data', 'objeto', [['entrada', 'objeto', [
      ['id', 'numero'], ['titulo', 'texto'], ['conteudo', 'texto'], ['colecao', 'texto'], campos, ['status', 'texto'], ['validade', 'data'], ['versao', 'numero'],
      ['anexos', 'lista', [['nome', 'texto'], ...(rNo.value.lerAnexos ? [['texto', 'texto'] as No] : [])]],
      ['url', 'link'],
    ]]]]]
  }
  if (o === 'arquivar') return [['data', 'objeto', [['entrada', 'objeto', [['id', 'numero'], ['status', 'texto']]]]]]
  return [['data', 'objeto', [['entrada', 'objeto', [['id', 'numero'], ['titulo', 'texto'], ['colecao', 'texto'], ['status', 'texto'], ['versao', 'numero'], ['url', 'link']]]]]]
})

function filtrar(itens: TreeItem[], q: string): TreeItem[] {
  if (!q) return itens
  return itens.flatMap((i) => {
    const filhos = i.children ? filtrar(i.children, q) : []
    const bate = `${i.label} ${i.chave}`.toLowerCase().includes(q)
    return bate || filhos.length ? [{ ...i, children: bate ? i.children : filhos }] : []
  })
}
const variaveis = computed(() => filtrar(arvore(estrutura.value), busca.value.trim().toLowerCase()))
const chavesAbertas = computed(() => {
  const todas: string[] = []
  const andar = (itens: TreeItem[]) => itens.forEach((i) => { if (i.children?.length) todas.push(String(i.value)); andar(i.children ?? []) })
  andar(variaveis.value)
  return todas
})

const modificado = computed(() => props.modo === 'no' ? JSON.stringify(rNo.value) !== JSON.stringify(comNome(no.value)) : JSON.stringify(rGatilho.value) !== JSON.stringify(gatilho.value))
</script>

<template>
  <UModal
    v-model:open="aberto"
    :close="{ 'aria-label': t.noKb.fechar }"
    :ui="{ content: 'sm:max-w-2xl overflow-visible', body: 'p-0 sm:p-0', header: 'min-h-0 py-3' }"
  >
    <template #title>
      <span class="flex items-center gap-2">
        <UIcon :name="modo === 'no' ? 'i-lucide-library-big' : 'i-lucide-play'" class="size-4 text-muted" />
        {{ modo === 'no' ? (rNo.nome || t.noKb.titulo) : g.titulo }}
      </span>
    </template>
    <template #description><span class="text-xs text-muted">{{ modo === 'no' ? t.noKb.subtitulo : g.subtitulo }}</span></template>

    <template #body>
      <!-- Faixa ENTRADA (cópia do develop) -->
      <span class="pointer-events-none absolute -left-9 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-primary sm:flex" aria-hidden="true">
        <UIcon name="i-lucide-arrow-right-to-line" class="size-4" /><span class="[writing-mode:vertical-rl] rotate-180">{{ t.noKb.entrada }}</span>
      </span>

      <!-- Faixa SAÍDA e Dados de Saída (cópia do develop) -->
      <button
        v-if="!saidaAberta"
        type="button"
        class="absolute -right-11 bottom-12 top-12 hidden w-11 flex-col items-center justify-center gap-4 rounded-r-2xl border border-l-0 border-default bg-muted text-success shadow-xl transition-colors hover:bg-success/5 sm:flex"
        :aria-label="t.noKb.dadosDeSaida"
        @click="saidaAberta = true"
      >
        <UIcon name="i-lucide-arrow-right-from-line" class="size-5" />
        <span class="text-xs font-bold tracking-[0.2em] [writing-mode:vertical-lr]">{{ t.noKb.saida }}</span>
      </button>
      <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="-translate-x-6 opacity-0" leave-active-class="transition duration-150" leave-to-class="-translate-x-6 opacity-0">
        <aside v-if="saidaAberta" class="absolute bottom-4 left-full top-4 hidden w-80 flex-col overflow-hidden rounded-r-2xl border border-l-0 border-default bg-elevated shadow-xl sm:flex">
          <div class="flex shrink-0 items-center justify-between gap-2 border-b border-default bg-success/5 py-3 pl-4 pr-4">
            <UButton icon="i-lucide-panel-right-close" color="neutral" variant="ghost" size="xs" :aria-label="t.noKb.fecharSaida" @click="saidaAberta = false" />
            <span class="flex items-center gap-2">
              <span class="text-sm font-semibold text-highlighted">{{ t.noKb.dadosDeSaida }}</span>
              <span class="flex size-7 items-center justify-center rounded-md bg-success/10"><UIcon name="i-lucide-arrow-right-from-line" class="size-4 text-success" /></span>
            </span>
          </div>
          <p class="shrink-0 px-4 pb-2 pt-3 text-right text-xs leading-relaxed text-muted">{{ t.noKb.dadosDeSaidaTexto }}</p>
          <div class="shrink-0 px-4 pb-2">
            <UInput v-model="busca" size="sm" variant="soft" icon="i-lucide-search" :placeholder="t.noKb.filtrarVariaveis" :aria-label="t.noKb.filtrarVariaveis" class="w-full" />
          </div>
          <div class="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
            <UTree
              v-if="variaveis.length"
              :key="`${modo}-${rNo.operacao}-${rGatilho.evento}-${busca}`"
              :items="variaveis"
              :default-expanded="chavesAbertas"
              :get-key="(i: TreeItem) => String(i.value)"
              size="sm"
              color="neutral"
              :ui="{ link: 'min-w-0', linkLeadingIcon: 'text-dimmed', linkLabel: 'shrink-0 overflow-visible', linkTrailing: 'min-w-0 flex-1 justify-end' }"
            >
              <template #item-trailing="{ item }">
                <code class="min-w-0 truncate pl-2 text-[11px] text-dimmed" :title="(item as any).chave" dir="rtl"><span dir="ltr">{{ (item as any).chave }}</span></code>
              </template>
            </UTree>
            <p v-else class="px-1 py-3 text-center text-xs text-muted">{{ t.noKb.semVariavel }}</p>
          </div>
        </aside>
      </Transition>

      <div class="flex max-h-[68vh] flex-col gap-4 overflow-y-auto px-5 py-4">
        <!-- Nó Base de conhecimento -->
        <template v-if="modo === 'no'">
          <UFormField :label="t.noKb.nomeDoNo" required>
            <template #hint><Ajuda :texto="aj.nome!" /></template>
            <UInput v-model="rNo.nome" class="w-full" />
          </UFormField>
          <UFormField :label="t.noKb.base" required>
            <template #hint><Ajuda :texto="aj.base!" /></template>
            <USelect v-model="rNo.baseId" :items="opcoesDeBase" class="w-full" />
          </UFormField>
          <UFormField :label="t.noKb.operacao" required>
            <template #hint><Ajuda :texto="aj.operacao!" /></template>
            <USelect v-model="rNo.operacao" :items="operacoes" class="w-full">
              <template #item-trailing="{ item }">
                <UTooltip :text="(item as any).ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                  <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="(item as any).ajuda" />
                </UTooltip>
              </template>
            </USelect>
          </UFormField>

          <Transition mode="out-in" enter-active-class="transition duration-200" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
            <div :key="rNo.operacao" class="flex flex-col gap-4">
              <UFormField v-if="rNo.operacao === 'buscarCampos'" :label="t.noKb.filtros" :help="t.noKb.variavelAjuda">
                <template #hint><Ajuda :texto="aj.filtros!" /></template>
                <div class="flex flex-col gap-2">
                  <div v-for="(f, i) in rNo.filtros" :key="i" class="flex items-center gap-2">
                    <USelect v-model="f.campo" :items="camposDaBase" class="w-48" :aria-label="t.noKb.campo" />
                    <span class="text-sm text-muted">=</span>
                    <UInput v-model="f.valor" class="flex-1 font-mono text-xs" :aria-label="t.noKb.valor" />
                    <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.noKb.removerFiltro" @click="rNo.filtros.splice(i, 1)" />
                  </div>
                  <UButton :label="t.noKb.adicionarFiltro" icon="i-lucide-plus" color="neutral" variant="outline" size="xs" class="self-start" @click="rNo.filtros.push({ campo: camposDaBase[0]?.value ?? '', valor: '' })" />
                </div>
              </UFormField>
              <UFormField v-if="rNo.operacao === 'buscarSignificado'" :label="t.noKb.pergunta" :help="t.noKb.variavelAjuda" required>
                <template #hint><Ajuda :texto="aj.pergunta!" /></template>
                <UTextarea v-model="rNo.pergunta" :placeholder="t.noKb.perguntaPh" :rows="2" autoresize class="w-full font-mono text-xs" />
              </UFormField>
              <template v-if="rNo.operacao.startsWith('buscar')">
                <UFormField :label="t.noKb.limite" :help="t.noKb.limiteAjuda">
                  <template #hint><Ajuda :texto="aj.limite!" /></template>
                  <UInputNumber v-model="rNo.limite" :min="1" :max="20" class="w-40" />
                </UFormField>
                <UFormField :label="t.noKb.soValidas" :help="ins.soValidas">
                  <template #hint><Ajuda :texto="aj.soValidas!" /></template>
                  <USwitch v-model="rNo.soValidas" :aria-label="t.noKb.soValidas" />
                </UFormField>
              </template>
              <template v-if="rNo.operacao === 'ler' || rNo.operacao === 'atualizar' || rNo.operacao === 'arquivar'">
                <UFormField :label="t.noKb.idDaEntrada" :help="t.noKb.variavelAjuda" required>
                  <template #hint><Ajuda :texto="aj.entrada!" /></template>
                  <UInput v-model="rNo.entradaId" :placeholder="t.noKb.idPh" class="w-full font-mono text-xs" />
                </UFormField>
                <UFormField v-if="rNo.operacao === 'ler'" :label="t.noKb.lerAnexos" :help="ins.lerAnexos">
                  <template #hint><Ajuda :texto="aj.lerAnexos!" /></template>
                  <USwitch v-model="rNo.lerAnexos" :aria-label="t.noKb.lerAnexos" />
                </UFormField>
              </template>
              <template v-if="rNo.operacao === 'criar' || rNo.operacao === 'atualizar'">
                <UFormField :label="t.noKb.tituloCampo" :help="t.noKb.variavelAjuda" :required="rNo.operacao === 'criar'">
                  <template #hint><Ajuda :texto="aj.titulo!" /></template>
                  <UInput v-model="rNo.titulo" class="w-full font-mono text-xs" />
                </UFormField>
                <UFormField :label="t.noKb.corpoCampo" :help="t.noKb.variavelAjuda">
                  <template #hint><Ajuda :texto="aj.corpo!" /></template>
                  <UTextarea v-model="rNo.corpo" :rows="3" autoresize class="w-full font-mono text-xs" />
                </UFormField>
                <UFormField v-if="rNo.operacao === 'criar'" :label="t.noKb.colecao" :help="ins.colecao">
                  <template #hint><Ajuda :texto="aj.colecao!" /></template>
                  <USelect v-model="rNo.colecaoId" :items="colecoes" class="w-full" />
                </UFormField>
                <UFormField :label="t.noKb.statusNovo">
                  <template #hint><Ajuda :texto="aj.statusNovo!" /></template>
                  <USelect v-model="rNo.statusNovo" :items="[{ value: 'rascunho', label: t.status.rascunho! }, { value: 'publicada', label: t.status.publicada! }]" class="w-full" />
                </UFormField>
              </template>
            </div>
          </Transition>
        </template>

        <!-- Nó de Início, com a base como entidade do evento -->
        <template v-else>
          <UFormField :label="g.iniciarPor" :help="g.iniciarPorInstrucao" required>
            <USelect v-model="rGatilho.tipo" :items="tipos" class="w-full" :ui="{ content: 'min-w-fit' }" />
          </UFormField>
          <p v-if="rGatilho.tipo !== 'events'" class="text-sm text-muted">{{ g.outroTipo }}</p>
          <template v-else>
            <UFormField :label="g.entidade" required>
              <template #hint><Ajuda :texto="g.entidadeAjuda" /></template>
              <USelect v-model="entidade" :items="entidades" class="w-full" />
            </UFormField>
            <p v-if="rGatilho.entidade && !ehBase" class="text-sm text-muted">{{ g.outraEntidade }}</p>
            <template v-if="ehBase">
              <UFormField :label="g.quando" required>
                <template #hint><Ajuda :texto="g.quandoAjuda" /></template>
                <USelect v-model="rGatilho.evento" :items="eventos" class="w-full" :ui="{ content: 'min-w-fit' }" />
              </UFormField>
              <UFormField v-if="rGatilho.evento === 'venceu'" :label="g.antecedencia">
                <template #hint><Ajuda :texto="g.antecedenciaAjuda" /></template>
                <USelect v-model="rGatilho.dias" :items="[0, 7, 15, 30].map(d => ({ value: d, label: d ? g.diasAntes(d) : g.noDia }))" class="w-full" />
              </UFormField>
              <UFormField :label="g.colecoes" :help="g.colecoesInstrucao">
                <template #hint><Ajuda :texto="g.colecoesAjuda" /></template>
                <USelectMenu v-model="rGatilho.colecoes" :items="(base?.colecoes ?? []).map(c => ({ value: c.id, label: c.nome }))" value-key="value" multiple :placeholder="g.todasColecoes" class="w-full" />
              </UFormField>
            </template>
          </template>
        </template>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full items-center gap-2">
        <span v-if="modificado" class="flex items-center gap-1.5 text-sm text-warning"><span class="size-1.5 rounded-full bg-warning" />{{ t.nos.modificado }}</span>
        <UButton class="ml-auto" :label="t.noKb.cancelar" color="neutral" variant="outline" @click="aberto = false" />
        <UButton :label="t.noKb.salvarEFechar" icon="i-lucide-check" @click="salvar" />
      </div>
    </template>
  </UModal>
</template>
