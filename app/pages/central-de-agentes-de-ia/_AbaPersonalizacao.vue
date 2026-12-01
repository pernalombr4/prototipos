<script setup lang="ts">
/**
 * Aba Personalização, em 1 coluna (correção da redatora em 2026-12-01: "eu
 * diria que uma coluna unica faz mais sentido aí").
 *
 * PROPOSTA:
 * - o "Ícone" sai. No lugar dele entra o Mascote BENI, com os campos que o
 *   cadastro do develop já guarda (`beniTheme`, lido pela skill
 *   investigar-codigo em 2026-12-01): cor do corpo, final do gradiente, cor
 *   dos olhos e acessório de cabeça, com os 6 acessórios do produto. Os temas
 *   prontos são atalho para as 3 cores, como o estúdio do pacote do BENI faz;
 * - cada regra é uma linha com o contador de 255 caracteres à vista, em vez
 *   de descobrir o limite só ao salvar (achado do develop, BRIEFING).
 */
import type { Textos } from './textos'
import type { AcessorioDoBeni, Agente } from './mocks'
import AvatarDoAgente from './_AvatarDoAgente.vue'

const props = defineProps<{ t: Textos, a: Agente, erro: boolean }>()
const p = computed(() => props.t.personalizacao)
const LIMITE = 255

if (!props.a.beni) props.a.beni = { corFim: '#2563eb', olhos: '#e6fbff', acessorio: null }
const beni = computed(() => props.a.beni!)

const temas = [
  { chave: 'azul', corpo: '#60a5fa', fim: '#2563eb', olhos: '#e6fbff' },
  { chave: 'violeta', corpo: '#7c3aed', fim: '#4f46e5', olhos: '#e6fbff' },
  { chave: 'esmeralda', corpo: '#10b981', fim: '#047857', olhos: '#e6fbff' },
  { chave: 'ambar', corpo: '#f59e0b', fim: '#ea580c', olhos: '#fef3c7' },
  { chave: 'rosa', corpo: '#ec4899', fim: '#be185d', olhos: '#fdf2f8' },
  { chave: 'grafite', corpo: '#64748b', fim: '#334155', olhos: '#e6fbff' },
]
const temaAtual = computed(() => temas.find(x => x.corpo === props.a.cor && x.fim === beni.value.corFim && x.olhos === beni.value.olhos)?.chave)
function aplicarTema(x: typeof temas[number]) {
  props.a.cor = x.corpo
  beni.value.corFim = x.fim
  beni.value.olhos = x.olhos
}

/* As 3 cores, cada uma num botão com a amostra que abre o seletor. */
const cores = computed(() => [
  { chave: 'corpo', rotulo: p.value.corCorpo, valor: props.a.cor, definir: (v: string) => { props.a.cor = v } },
  { chave: 'fim', rotulo: p.value.corFim, valor: beni.value.corFim ?? '#2563eb', definir: (v: string) => { beni.value.corFim = v } },
  { chave: 'olhos', rotulo: p.value.corOlhos, valor: beni.value.olhos ?? '#e6fbff', definir: (v: string) => { beni.value.olhos = v } },
])

const ACESSORIOS: AcessorioDoBeni[] = ['beanie', 'crown', 'helmet', 'partyhat', 'santahat', 'stanhat']
const acessorios = computed(() => [
  { value: 'nenhum', label: p.value.acessorios.nenhum },
  ...ACESSORIOS.map(k => ({ value: k, label: p.value.acessorios[k] })),
])
const acessorio = computed({
  get: () => beni.value.acessorio ?? 'nenhum',
  set: (v: string) => { beni.value.acessorio = v === 'nenhum' ? null : v as AcessorioDoBeni },
})

const estilos = computed(() => Object.entries(p.value.estilos).map(([value, label]) => ({ value, label })))

/* A linha nova já recebe o foco, para digitar sem clicar de novo. */
const listaDeRegras = ref<{ $el: HTMLElement } | null>(null)
function adicionar() {
  props.a.rules.push('')
  nextTick(() => [...(listaDeRegras.value?.$el.querySelectorAll('textarea') ?? [])].at(-1)?.focus())
}
function remover(i: number) { props.a.rules.splice(i, 1) }
</script>

<template>
  <div class="max-w-3xl space-y-6">
    <!-- Mascote BENI: no lugar do ícone, com a prévia ao vivo -->
    <section class="rounded-lg border border-default p-4">
      <div class="mb-4">
        <h3 class="text-sm font-semibold text-highlighted">{{ p.mascote }}</h3>
        <p class="text-xs text-muted">{{ p.mascoteAjuda }}</p>
      </div>
      <div class="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div class="flex shrink-0 items-center justify-center self-center rounded-lg bg-elevated/60 px-6 pb-4 pt-8 sm:self-start">
          <AvatarDoAgente :cor="a.cor" :tema="beni" tamanho="xl" />
        </div>
        <div class="min-w-0 flex-1 space-y-4">
          <UFormField :label="p.tema">
            <div class="flex flex-wrap gap-2" role="radiogroup" :aria-label="p.tema">
              <UTooltip v-for="x in temas" :key="x.chave" :text="p.temas[x.chave]">
                <button
                  type="button"
                  role="radio"
                  :aria-checked="temaAtual === x.chave"
                  :aria-label="p.temas[x.chave]"
                  class="size-8 rounded-full ring-offset-2 ring-offset-(--ui-bg) transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-primary"
                  :class="temaAtual === x.chave ? 'ring-2 ring-primary' : ''"
                  :style="{ backgroundImage: `linear-gradient(135deg, ${x.corpo}, ${x.fim})` }"
                  @click="aplicarTema(x)"
                />
              </UTooltip>
            </div>
          </UFormField>

          <div class="flex flex-wrap gap-x-4 gap-y-3">
            <UFormField v-for="c in cores" :key="c.chave" :label="c.rotulo">
              <UPopover>
                <UButton color="neutral" variant="outline" size="sm" class="font-mono text-xs tabular-nums">
                  <template #leading>
                    <span class="size-4 rounded-full ring ring-default" :style="{ backgroundColor: c.valor }" />
                  </template>
                  {{ c.valor.toUpperCase() }}
                </UButton>
                <template #content>
                  <UColorPicker :model-value="c.valor" class="p-2" @update:model-value="v => v && c.definir(v)" />
                </template>
              </UPopover>
            </UFormField>
          </div>

          <UFormField :label="p.acessorio" :help="p.acessorioAjuda">
            <USelect v-model="acessorio" :items="acessorios" value-key="value" class="w-full sm:w-64" />
          </UFormField>
        </div>
      </div>
    </section>

    <UFormField :label="p.papel" required :error="erro && !a.role.trim() ? ' ' : false">
      <UInput v-model="a.role" :placeholder="p.papelPlaceholder" class="w-full" />
    </UFormField>

    <UFormField :label="p.abordagem" :help="p.abordagemAjuda" required :error="erro && !a.approach.trim() ? ' ' : false">
      <UTextarea v-model="a.approach" :rows="3" autoresize class="w-full" />
    </UFormField>

    <UFormField :label="p.estilo">
      <USelect v-model="a.writing_style" :items="estilos" value-key="value" class="w-full sm:w-64" />
    </UFormField>

    <UFormField :label="p.regras" :help="p.regrasAjuda">
      <TransitionGroup ref="listaDeRegras" tag="ol" class="space-y-2" enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
        <li v-for="(r, i) in a.rules" :key="i" class="flex items-start gap-2">
          <span class="mt-2 w-5 text-right text-xs tabular-nums text-dimmed">{{ i + 1 }}.</span>
          <div class="min-w-0 flex-1">
            <UTextarea
              v-model="a.rules[i]"
              :rows="1"
              autoresize
              class="w-full"
              :color="r.length > LIMITE ? 'error' : 'primary'"
              :highlight="r.length > LIMITE"
              :placeholder="p.regraPlaceholder"
              :aria-label="`${p.regras} ${i + 1}`"
            />
            <p class="mt-0.5 text-right text-xs tabular-nums" :class="r.length > LIMITE ? 'text-error' : r.length > LIMITE - 30 ? 'text-warning' : 'text-dimmed'">
              {{ p.restam(LIMITE - r.length) }}
            </p>
            <p v-if="r.length > LIMITE" class="text-xs text-error">{{ p.estouro }}</p>
          </div>
          <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" size="sm" class="mt-0.5" :aria-label="p.removerRegra" @click="remover(i)" />
        </li>
      </TransitionGroup>
      <UButton :label="p.adicionarRegra" icon="i-lucide-plus" color="neutral" variant="outline" size="sm" class="mt-3" @click="adicionar" />
    </UFormField>
  </div>
</template>
