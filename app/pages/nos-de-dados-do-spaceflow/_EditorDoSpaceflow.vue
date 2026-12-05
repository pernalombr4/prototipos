<script setup lang="ts">
/**
 * O editor do Spaceflow, copiado do develop (print dev-01, 05/12/2026): painel do fluxo à esquerda, abas, área de
 * montagem e a paleta "Nós Disponíveis".
 *
 * PROPOSTA, e só isto:
 *  1. painel do fluxo: o campo FUSO DO FLUXO em DETALHES e a seção EXECUÇÃO (tela 7);
 *  2. paleta: o Iterador ativo, sem o selo Em Breve, e o nó novo Tarefas do item no grupo Ações;
 *  3. a área de montagem do fluxo proposto, com os nós e as saídas novas.
 * O modo "Hoje e proposta" (os 2 empilhados) é andaime de avaliação: o produto mostra uma área de montagem por vez.
 */
import type { ChaveDoFluxo, Painel } from './mocks'
import type { Textos } from './textos'
import { contagem, desenhos } from './mocks'
import AreaDeMontagem from './_AreaDeMontagem.vue'
import AjudaDoCampo from './_AjudaDoCampo.vue'
import SelecaoComAjuda from './_SelecaoComAjuda.vue'

const props = defineProps<{
  t: Textos
  fluxo: ChaveDoFluxo
  versao: 'hoje' | 'proposta' | 'lado'
  destacarHttp: boolean
}>()
const emit = defineEmits<{ abrir: [painel: Painel] }>()

const fuso = defineModel<string>('fuso', { required: true })
const porItem = defineModel<boolean>('porItem', { required: true })
const novoDisparo = defineModel<'esperar' | 'ignorar'>('novoDisparo', { required: true })
const paletaAberta = defineModel<boolean>('paleta', { default: false })

const proposta = computed(() => props.versao !== 'hoje')
const desenho = computed(() => desenhos[props.fluxo])
const nomes = computed(() => props.t.fluxos[props.fluxo])
const fusos = computed(() => Object.entries(props.t.fluxo.fusos).map(([value, label]) => ({ value, label })))
const novosDisparos = computed(() => (['esperar', 'ignorar'] as const).map(k => ({ value: k, label: props.t.fluxo.novosDisparos[k].label, ajuda: props.t.fluxo.novosDisparos[k].ajuda })))

const painelRecolhido = ref(false)
const referencia = computed(() => props.fluxo === 'lembretes' ? 'wf-8Qm2LrT0aZ4kXv1PcN7yHd3B' : 'wf-2Jt6WsE9pK0uRb5QnF8zLc1M')

/* ---------- paleta ---------- */
const grupos = computed(() => {
  const g = props.t.paleta.grupos
  return [
    { chave: 'triggers', nome: g.triggers, n: 1, icone: 'i-lucide-zap', cor: 'bg-sky-400' },
    { chave: 'acoes', nome: g.acoes, n: proposta.value ? 7 : 6, icone: 'i-lucide-play', cor: 'bg-blue-800' },
    { chave: 'ia', nome: g.ia, n: 4, icone: 'i-lucide-sparkles', cor: 'bg-emerald-300' },
    { chave: 'logica', nome: g.logica, n: 8, icone: 'i-lucide-git-fork', cor: 'bg-amber-500' },
    { chave: 'documentacao', nome: g.documentacao, n: 1, icone: 'i-lucide-file-text', cor: 'bg-teal-400' },
    { chave: 'integracoes', nome: g.integracoes, n: 2, icone: 'i-lucide-blend', cor: 'bg-cyan-400' },
  ]
})
const grupoAberto = ref<string[]>(['logica'])
watch(() => props.fluxo, f => { grupoAberto.value = [f === 'lembretes' ? 'logica' : 'acoes'] }, { immediate: true })
function alternar(chave: string) {
  grupoAberto.value = grupoAberto.value.includes(chave) ? grupoAberto.value.filter(x => x !== chave) : [...grupoAberto.value, chave]
}
const busca = ref('')

interface ItemDaPaleta { chave: string, icone: string, emBreve?: boolean, novo?: boolean, painel?: Painel }
const itens = computed<Record<string, ItemDaPaleta[]>>(() => ({
  acoes: [
    { chave: 'formulario', icone: 'i-lucide-clipboard-list' },
    { chave: 'aprovacao', icone: 'i-lucide-thumbs-up' },
    { chave: 'tarefa', icone: 'i-lucide-square-check' },
    { chave: 'email', icone: 'i-lucide-mail' },
    { chave: 'crud', icone: 'i-lucide-database' },
    { chave: 'comparacao', icone: 'i-lucide-git-compare' },
    ...(proposta.value ? [{ chave: 'tarefasDoItem', icone: 'i-lucide-list-checks', novo: true, painel: 'tarefas' as Painel }] : []),
  ],
  logica: [
    { chave: 'condicionais', icone: 'i-lucide-split' },
    { chave: 'rotas', icone: 'i-lucide-route' },
    { chave: 'mesclar', icone: 'i-lucide-merge' },
    { chave: 'atraso', icone: 'i-lucide-clock' },
    { chave: 'fim', icone: 'i-lucide-circle-dot' },
    { chave: 'loop', icone: 'i-lucide-repeat-2', emBreve: true },
    proposta.value ? { chave: 'iterador', icone: 'i-lucide-list', novo: true, painel: 'iterador' } : { chave: 'iterador', icone: 'i-lucide-list', emBreve: true },
    { chave: 'agregador', icone: 'i-lucide-layers', emBreve: true },
  ],
}))
function visiveis(chave: string) {
  const f = busca.value.trim().toLowerCase()
  return (itens.value[chave] ?? []).filter(i => !f || props.t.paleta.nos[i.chave]!.t.toLowerCase().includes(f))
}
</script>

<template>
  <div class="flex min-h-0 flex-1">
    <!-- Painel do fluxo (cópia do develop; FUSO e EXECUÇÃO são proposta) -->
    <aside
      class="relative hidden shrink-0 flex-col border-r border-default bg-default transition-[width] duration-200 md:flex"
      :class="painelRecolhido ? 'w-0' : 'w-60'"
    >
      <div v-if="!painelRecolhido" class="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-3 text-xs">
        <div class="flex items-start gap-2">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full border border-default text-muted">
            <UIcon name="i-lucide-file" class="size-5" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold leading-tight text-highlighted">{{ t.fluxo.nomes[fluxo] }}</p>
            <p class="mt-0.5 font-mono text-muted">v1.4.0</p>
            <UBadge color="success" variant="outline" size="sm" icon="i-lucide-circle-check" class="mt-1">{{ t.fluxo.ativo }}</UBadge>
          </div>
          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.editor.mais" />
        </div>

        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.fluxo.controle }}</p>
          <div class="flex items-center gap-2 rounded-md border border-default px-2 py-1.5">
            <UIcon name="i-lucide-circle-check" class="size-3.5 text-success" />
            <span class="flex-1 text-sm text-default">{{ t.fluxo.ativo }}</span>
            <USwitch :model-value="true" size="sm" :aria-label="t.fluxo.ativo" />
          </div>
        </div>

        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.fluxo.identificacao }}</p>
          <div class="rounded-md border border-default px-2 py-1.5">
            <p class="text-[10px] tracking-wider text-muted">{{ t.fluxo.referencia }}</p>
            <p class="break-all text-sm font-medium text-default">{{ referencia }}</p>
          </div>
        </div>

        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.fluxo.detalhes }}</p>
          <div class="rounded-md border border-default px-2 py-1.5">
            <p class="text-[10px] tracking-wider text-muted">{{ t.fluxo.gatilho }}</p>
            <p class="text-sm font-medium text-default">{{ t.fluxo.gatilhos[fluxo] }}</p>
          </div>
          <!-- PROPOSTA: fuso do fluxo -->
          <div v-if="proposta" class="space-y-1 rounded-md border border-primary/30 bg-primary/5 px-2 py-1.5">
            <p class="flex items-center gap-1 text-[10px] tracking-wider text-muted">{{ t.fluxo.fuso }} <AjudaDoCampo :texto="t.fluxo.fusoAjuda" /></p>
            <USelect v-model="fuso" :items="fusos" size="xs" class="w-full" :aria-label="t.fluxo.fuso" />
          </div>
        </div>

        <!-- PROPOSTA: execução (tela 7) -->
        <div v-if="proposta" class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.fluxo.execucao }}</p>
          <div class="space-y-2 rounded-md border border-primary/30 bg-primary/5 px-2 py-2">
            <!-- No fluxo agendado a chave não se aplica: aparece desligada, com a nota -->
            <USwitch
              :model-value="fluxo === 'lembretes' ? false : porItem"
              size="sm"
              :disabled="fluxo === 'lembretes'"
              @update:model-value="v => (porItem = !!v)"
              :label="t.fluxo.porItem"
              :description="fluxo === 'lembretes' ? t.fluxo.soPorItem : t.fluxo.porItemAjuda"
              :ui="{ label: 'text-sm', description: 'text-xs' }"
            />
            <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
              <div v-if="porItem && fluxo !== 'lembretes'" class="space-y-1.5">
                <UFormField :label="t.fluxo.novoDisparo" size="xs" :ui="{ label: 'text-xs font-medium text-default' }">
                  <SelecaoComAjuda v-model="novoDisparo" :items="novosDisparos" :rotulo-da-ajuda="t.modal.sobreAOpcao" />
                </UFormField>
                <p class="flex items-center gap-1 text-[11px] text-muted"><UIcon name="i-lucide-activity" class="size-3" />{{ t.fluxo.agora }}</p>
              </div>
            </Transition>
          </div>
        </div>

        <div class="space-y-1.5">
          <p class="font-semibold tracking-wider text-muted">• {{ t.fluxo.historico }}</p>
          <div class="divide-y divide-(--ui-border) rounded-md border border-default">
            <div class="px-2 py-1.5">
              <p class="text-[10px] tracking-wider text-muted">{{ t.fluxo.criadoEm }}</p>
              <p class="text-sm font-medium text-default">{{ t.fluxo.haDias(64) }}</p>
            </div>
            <div class="px-2 py-1.5">
              <p class="text-[10px] tracking-wider text-muted">{{ t.fluxo.atualizadoEm }}</p>
              <p class="text-sm font-medium text-default">{{ t.fluxo.haDias(2) }}</p>
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        class="absolute -right-3 top-1/2 z-10 flex size-6 items-center justify-center rounded-full border border-default bg-default text-muted shadow-sm transition-colors hover:text-highlighted"
        :aria-label="painelRecolhido ? t.editor.abrirPainel : t.editor.recolherPainel"
        @click="painelRecolhido = !painelRecolhido"
      >
        <UIcon :name="painelRecolhido ? 'i-lucide-chevron-right' : 'i-lucide-chevron-left'" class="size-3.5" />
      </button>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Abas do editor (cópia do develop) -->
      <div class="flex h-11 shrink-0 items-center gap-1 border-b border-default px-3">
        <UButton icon="i-lucide-git-fork" :label="t.editor.abas.editor" color="primary" variant="ghost" size="xs" />
        <UButton icon="i-lucide-play" :label="t.editor.abas.execucoes" color="neutral" variant="ghost" size="xs" />
        <UButton icon="i-lucide-history" :label="t.editor.abas.versoes" color="neutral" variant="ghost" size="xs" />
        <UButton icon="i-lucide-message-circle" :label="t.editor.abas.comentarios" color="neutral" variant="ghost" size="xs" />
        <UButton icon="i-lucide-scroll-text" :label="t.editor.abas.logs" color="neutral" variant="ghost" size="xs" />
        <UButton icon="i-lucide-save" color="neutral" variant="ghost" size="xs" class="ml-auto" :aria-label="t.editor.salvar" />
      </div>

      <div class="relative flex min-h-0 flex-1">
        <Transition mode="out-in" enter-active-class="transition duration-250 ease-out" enter-from-class="opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
          <div :key="`${fluxo}-${versao}`" class="flex min-h-0 min-w-0 flex-1" :class="versao === 'lado' ? 'flex-col divide-y divide-(--ui-border)' : ''">
            <AreaDeMontagem
              v-if="versao !== 'proposta'"
              :t="t"
              :desenho="desenho.hoje"
              :nomes="nomes.hoje"
              :zoom-inicial="versao === 'lado' ? 0.34 : 0.55"
              :destacar-http="destacarHttp"
              :faixa="versao === 'lado' ? { titulo: t.comparar.hoje, resumo: t.comparar.resumo(contagem(desenho.hoje).nos, contagem(desenho.hoje).http), proposta: false } : undefined"
            />
            <AreaDeMontagem
              v-if="versao !== 'hoje'"
              :t="t"
              :desenho="desenho.proposta"
              :nomes="nomes.proposta"
              :zoom-inicial="versao === 'lado' ? 0.34 : 0.62"
              :destacar-http="destacarHttp"
              :faixa="versao === 'lado' ? { titulo: t.comparar.proposta, resumo: t.comparar.resumo(contagem(desenho.proposta).nos, contagem(desenho.proposta).http), proposta: true } : undefined"
              @abrir="p => emit('abrir', p)"
            />
          </div>
        </Transition>

        <!-- Abre a paleta de nós (cópia do develop) -->
        <UTooltip v-if="!paletaAberta" :text="t.editor.adicionarNo">
          <UButton icon="i-lucide-blocks" color="primary" size="lg" class="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full" :aria-label="t.editor.adicionarNo" @click="paletaAberta = true" />
        </UTooltip>

        <!-- Paleta "Nós Disponíveis" (cópia do develop, print dev-01) -->
        <Transition enter-active-class="transition duration-250 ease-out" enter-from-class="translate-x-6 opacity-0" leave-active-class="transition duration-150" leave-to-class="translate-x-6 opacity-0">
          <aside v-if="paletaAberta" class="absolute inset-y-0 right-0 z-20 flex w-80 flex-col border-l border-default bg-default shadow-lg" :aria-label="t.paleta.titulo">
            <div class="flex items-start gap-2 px-4 pt-4">
              <UIcon name="i-lucide-layout-grid" class="mt-0.5 size-5 text-primary" />
              <h3 class="flex-1 text-base font-semibold text-highlighted">{{ t.paleta.titulo }}</h3>
              <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.paleta.fechar" @click="paletaAberta = false" />
            </div>
            <p class="px-4 pt-2 text-xs text-muted">{{ t.paleta.descricao }}</p>
            <div class="px-4 pb-3 pt-3">
              <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.paleta.pesquisar" size="sm" class="w-44" />
            </div>
            <div class="min-h-0 flex-1 overflow-y-auto border-t border-default">
              <div v-for="g in grupos" :key="g.chave" class="border-b border-default">
                <button type="button" class="relative flex w-full items-center gap-2 px-4 py-2.5 text-left transition-colors hover:bg-elevated" :aria-expanded="grupoAberto.includes(g.chave)" @click="alternar(g.chave)">
                  <span class="absolute inset-y-0 left-0 w-1" :class="g.cor" />
                  <UIcon :name="g.icone" class="size-4 text-muted" />
                  <span class="text-sm font-semibold text-highlighted">{{ g.nome }}</span>
                  <UBadge color="neutral" variant="outline" size="sm">{{ g.n }}</UBadge>
                  <UIcon :name="grupoAberto.includes(g.chave) ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" class="ml-auto size-4 text-muted" />
                </button>
                <div v-if="grupoAberto.includes(g.chave) && itens[g.chave]" class="space-y-0.5 px-3 pb-3">
                  <template v-for="(i, ii) in visiveis(g.chave)" :key="i.chave">
                    <!-- Em Breve: inativo -->
                    <div v-if="i.emBreve" class="flex cursor-not-allowed items-start gap-3 rounded-md px-3 py-2 opacity-50">
                      <UIcon :name="i.icone" class="mt-1 size-4 text-muted" />
                      <span class="min-w-0">
                        <span class="flex items-center gap-1.5 text-sm font-medium text-highlighted">
                          {{ t.paleta.nos[i.chave]!.t }}
                          <span class="rounded border border-default px-1 text-[10px] font-normal text-muted">{{ t.paleta.emBreve }}</span>
                        </span>
                        <span class="block text-xs text-muted">{{ t.paleta.nos[i.chave]!.d }}</span>
                      </span>
                    </div>
                    <!-- PROPOSTA: nó novo ou ativado -->
                    <button
                      v-else-if="i.novo"
                      type="button"
                      class="flex w-full items-start gap-3 rounded-md border border-primary/30 bg-primary/5 px-3 py-2 text-left transition hover:-translate-y-0.5 hover:border-primary hover:shadow-sm"
                      :title="t.paleta.adicionar"
                      :style="{ animation: `entrada .3s ease-out ${ii * 30}ms backwards` }"
                      @click="i.painel && emit('abrir', i.painel)"
                    >
                      <UIcon :name="i.icone" class="mt-1 size-4 text-primary" />
                      <span class="min-w-0 flex-1">
                        <span class="flex items-center gap-1.5 text-sm font-medium text-highlighted">
                          {{ t.paleta.nos[i.chave]!.t }}
                          <UBadge color="primary" variant="solid" size="sm">{{ t.paleta.novo }}</UBadge>
                        </span>
                        <span class="block text-xs text-muted">{{ t.paleta.nos[i.chave]!.d }}</span>
                      </span>
                    </button>
                    <div v-else class="flex cursor-grab items-start gap-3 rounded-md px-3 py-2 transition-colors hover:bg-elevated">
                      <UIcon :name="i.icone" class="mt-1 size-4 text-primary" />
                      <span class="min-w-0">
                        <span class="block text-sm font-medium text-highlighted">{{ t.paleta.nos[i.chave]!.t }}</span>
                        <span class="block text-xs text-muted">{{ t.paleta.nos[i.chave]!.d }}</span>
                      </span>
                    </div>
                  </template>
                </div>
              </div>
            </div>
            <p class="flex gap-2 border-t border-default px-4 py-3 text-xs text-muted">
              <UIcon name="i-lucide-lightbulb" class="size-4 shrink-0 text-warning" />
              <span><strong class="text-highlighted">{{ t.paleta.dica }}</strong> {{ t.paleta.dicaTexto }}</span>
            </p>
          </aside>
        </Transition>
      </div>
    </div>
  </div>
</template>
