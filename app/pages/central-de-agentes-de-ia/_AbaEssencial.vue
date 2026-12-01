<script setup lang="ts">
/**
 * Aba Essencial. Continua com os campos de hoje na mesma ordem: nome,
 * descrição, instruções, ferramentas, modelo, tipo e status.
 *
 * PROPOSTA:
 * - Ferramentas vira um resumo com o link para a aba própria (o endereço fica);
 * - "Modelo" vira "Modelo padrão" com o nome do modelo, agrupado por empresa
 *   como no chat, e ganha "Modelos permitidos no chat" (demanda 2);
 * - "Sugestões na conversa nova" (PESQUISA: Notion, GPTs, Copilot Studio), em
 *   repetidor como as Regras, até 4 (correção da redatora em 2026-12-01);
 * - 1 coluna, na ordem do produto (correção da redatora em 2026-12-01: as 2
 *   colunas quebravam a ordem de leitura do formulário);
 * - o resumo das Ferramentas diz quando o agente segue o padrão do workspace.
 */
import type { Textos } from './textos'
import type { Agente } from './mocks'
import { modeloPorId, nomeDoProvedor, iconeDoProvedor, provedoresEmOrdem, ferramentaPorSlug } from './catalogo'
import { conhecimentoDoAgente, fixadosCabemNo, segueFerramentasDoWorkspace, useArquivos, useEscopo, usePoliticas } from './estado'

const props = defineProps<{ t: Textos, a: Agente, erro: boolean }>()
const emit = defineEmits<{ ir: [aba: 'ferramentas' | 'conhecimento'] }>()
const politicas = usePoliticas()
const mostra = useEscopo()
const arquivos = useArquivos()

const e = computed(() => props.t.essencial)
const MAX_INSTRUCOES = 20000

/* Modelos liberados nas Políticas, agrupados por empresa como no seletor do chat. */
/* Modelo que não comporta os documentos fixados do agente. */
const fixados = computed(() => conhecimentoDoAgente(props.a, arquivos.value).fixados)
const naoCabe = (id: string) => !fixadosCabemNo(modeloPorId(id)?.contexto ?? 0, fixados.value)

const itensDeModelo = computed(() => provedoresEmOrdem
  .map(p => politicas.value.modelos.map(modeloPorId).filter(m => m?.provider === p))
  .filter(g => g.length)
  .map(g => [
    { type: 'label' as const, label: nomeDoProvedor[g[0]!.provider] },
    ...g.map(m => ({ value: m!.id, label: m!.name, icon: iconeDoProvedor[m!.provider], naoCabe: naoCabe(m!.id) })),
  ]))

/* O padrão entra sempre entre os permitidos. */
watch(() => props.a.model, (m) => {
  if (m && !props.a.modelosPermitidos.includes(m)) props.a.modelosPermitidos.push(m)
}, { immediate: true })

const permitidos = computed({
  get: () => props.a.modelosPermitidos,
  set: (v: string[]) => { props.a.modelosPermitidos = v.includes(props.a.model) ? v : [props.a.model, ...v] },
})

function soPadrao() { props.a.modelosPermitidos = [props.a.model] }
function recomendados() {
  const prov = modeloPorId(props.a.model)?.provider
  props.a.modelosPermitidos = politicas.value.modelos.filter(id => modeloPorId(id)?.provider === prov && !naoCabe(id))
}

const MAX_SUGESTOES = 4
const MAX_SUGESTAO = 60
/* A linha nova já recebe o foco, para digitar sem clicar de novo. */
const listaDeSugestoes = ref<{ $el: HTMLElement } | null>(null)
function adicionarSugestao() {
  if (props.a.sugestoes.length >= MAX_SUGESTOES) return
  props.a.sugestoes.push('')
  nextTick(() => [...(listaDeSugestoes.value?.$el.querySelectorAll('input') ?? [])].at(-1)?.focus())
}
function removerSugestao(i: number) { props.a.sugestoes.splice(i, 1) }

const seguePadrao = computed(() => segueFerramentasDoWorkspace(props.a, politicas.value))
const ligadas = computed(() => Object.keys(props.a.ferramentas))
const pedem = computed(() => Object.values(props.a.ferramentas).filter(x => x === 'confirmar').length)
const grupos = computed(() => [...new Set(ligadas.value.map(s => ferramentaPorSlug(s).grupo))])

const tipos = computed(() => (['chat', 'reviewer'] as const).map(k => ({ value: k, label: e.value.tipos[k], description: e.value.tiposDescricao[k] })))
const statusOpcoes = computed(() => (['active', 'inactive'] as const).map(k => ({ value: k, label: e.value.statusOpcoes[k] })))

const nomeDoModelo = (id: string) => modeloPorId(id)?.name ?? id
</script>

<template>
  <div class="max-w-3xl space-y-5">
      <UFormField :label="e.nome" required :error="erro && !a.name.trim() ? ' ' : false">
        <UInput v-model="a.name" :placeholder="e.nomePlaceholder" class="w-full" :maxlength="80" />
      </UFormField>

      <UFormField :label="e.descricao" :help="e.descricaoAjuda" required :error="erro && !a.description.trim() ? ' ' : false">
        <UTextarea v-model="a.description" :placeholder="e.descricaoPlaceholder" :rows="2" autoresize class="w-full" :maxlength="300" />
      </UFormField>

      <UFormField :label="e.instrucoes" :help="e.instrucoesAjuda" required :error="erro && !a.instructions?.trim() ? ' ' : false">
        <template #hint>
          <span class="text-xs tabular-nums text-dimmed">{{ e.caracteres(a.instructions?.length ?? 0, MAX_INSTRUCOES) }}</span>
        </template>
        <UTextarea v-model="a.instructions!" :placeholder="e.instrucoesPlaceholder" :rows="12" autoresize :maxrows="24" class="w-full font-mono text-[13px]" :maxlength="MAX_INSTRUCOES" />
      </UFormField>

      <UFormField v-if="mostra('sugestoes')" :label="e.sugestoes" :help="e.sugestoesAjuda">
        <TransitionGroup ref="listaDeSugestoes" tag="ol" class="space-y-2" enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
          <li v-for="(_, i) in a.sugestoes" :key="i" class="flex items-start gap-2">
            <span class="mt-1.5 w-5 text-right text-xs tabular-nums text-dimmed">{{ i + 1 }}.</span>
            <div class="min-w-0 flex-1">
              <UInput v-model="a.sugestoes[i]" :maxlength="MAX_SUGESTAO" :placeholder="e.sugestaoPlaceholder" class="w-full" :aria-label="`${e.sugestoes} ${i + 1}`" />
              <p class="mt-0.5 text-right text-xs tabular-nums text-dimmed">{{ t.personalizacao.restam(MAX_SUGESTAO - (a.sugestoes[i]?.length ?? 0)) }}</p>
            </div>
            <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="sm" :aria-label="e.removerSugestao" @click="removerSugestao(i)" />
          </li>
        </TransitionGroup>
        <div class="mt-2 flex flex-wrap items-center gap-3">
          <UButton :label="e.adicionarSugestao" icon="i-lucide-plus" color="neutral" variant="outline" size="sm" :disabled="a.sugestoes.length >= MAX_SUGESTOES" @click="adicionarSugestao" />
          <span v-if="a.sugestoes.length >= MAX_SUGESTOES" class="text-xs text-muted">{{ e.limiteSugestoes }}</span>
        </div>
      </UFormField>

      <UFormField :label="e.modeloPadrao" :help="e.modeloPadraoAjuda">
        <USelectMenu v-model="a.model" :items="itensDeModelo" value-key="value" class="w-full" :search-input="{ placeholder: t.seletorDeModelo.buscar }">
          <template #leading>
            <UIcon v-if="modeloPorId(a.model)" :name="iconeDoProvedor[modeloPorId(a.model)!.provider]" class="size-4" />
          </template>
          <template #default>{{ nomeDoModelo(a.model) }}</template>
          <template #item-trailing="{ item }">
            <span v-if="(item as any).naoCabe" class="text-xs text-error">{{ t.seletorDeModelo.naoCabe }}</span>
            <span v-else-if="mostra('politicas') && (item as any).value === politicas.modeloPadrao" class="text-xs text-muted">{{ e.padraoDoWorkspace }}</span>
          </template>
        </USelectMenu>
      </UFormField>

      <UFormField v-if="mostra('modelosPermitidos')" :label="e.modelosPermitidos" :help="e.modelosPermitidosAjuda">
        <USelectMenu
          v-model="permitidos"
          :items="itensDeModelo"
          value-key="value"
          multiple
          class="w-full"
          :placeholder="e.modelosPermitidosPlaceholder"
          :search-input="{ placeholder: t.seletorDeModelo.buscar }"
        >
          <template #default>
            <span class="flex flex-wrap gap-1 py-0.5">
              <UBadge
                v-for="id in permitidos"
                :key="id"
                :label="nomeDoModelo(id)"
                :icon="id === a.model ? 'i-lucide-star' : undefined"
                :color="id === a.model ? 'primary' : 'neutral'"
                variant="soft"
                size="sm"
              />
            </span>
          </template>
          <template #item-trailing="{ item }">
            <span v-if="(item as any).value === a.model" class="text-xs text-primary">{{ t.seletorDeModelo.padraoCurto }}</span>
            <span v-else-if="(item as any).naoCabe" class="text-xs text-error">{{ t.seletorDeModelo.naoCabe }}</span>
          </template>
        </USelectMenu>
        <div class="mt-1.5 flex flex-wrap gap-x-3">
          <UButton :label="e.atalhoSoPadrao" color="neutral" variant="link" size="xs" class="px-0" @click="soPadrao" />
          <UButton :label="e.atalhoRecomendados" color="neutral" variant="link" size="xs" class="px-0" @click="recomendados" />
        </div>
        <p v-if="permitidos.length === 1" class="mt-1 flex items-center gap-1 text-xs text-muted">
          <UIcon name="i-lucide-lock" class="size-3" />{{ t.seletorDeModelo.fixo }}
        </p>
      </UFormField>

      <!-- Ferramentas: o resumo fica aqui, a escolha vai para a aba própria -->
      <div class="rounded-lg border border-default p-3">
        <div class="mb-1 flex items-center gap-2">
          <UIcon name="i-lucide-wrench" class="size-4 text-muted" />
          <span class="text-sm font-medium text-highlighted">{{ e.ferramentas }}</span>
        </div>
        <p class="text-sm text-muted">{{ !ligadas.length ? e.ferramentasNenhuma : mostra('confirmacao') ? e.ferramentasResumo(ligadas.length, pedem) : e.ferramentasLigadas(ligadas.length) }}</p>
        <p v-if="seguePadrao && mostra('politicas')" class="mt-1 flex items-center gap-1.5 text-xs text-info">
          <UIcon name="i-lucide-building-2" class="size-3.5 shrink-0" />{{ e.ferramentasSeguePadrao }}
        </p>
        <div v-if="grupos.length" class="mt-2 flex flex-wrap gap-1">
          <UBadge v-for="g in grupos" :key="g" :label="t.ferramentas.grupos[g]" color="neutral" variant="outline" size="sm" />
        </div>
        <UButton :label="e.configurarFerramentas" trailing-icon="i-lucide-arrow-right" color="neutral" variant="outline" size="sm" class="mt-3" @click="emit('ir', 'ferramentas')" />
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
      <UFormField :label="e.tipo">
        <USelect v-model="a.type" :items="tipos" value-key="value" class="w-full">
          <template #item-label="{ item }">
            <span class="flex flex-col">
              <span>{{ item.label }}</span>
              <span class="text-xs text-muted">{{ item.description }}</span>
            </span>
          </template>
        </USelect>
      </UFormField>

      <UFormField :label="e.status" :help="e.statusAjuda">
        <USelect v-model="a.status" :items="statusOpcoes" value-key="value" class="w-full" />
      </UFormField>
      </div>
  </div>
</template>
