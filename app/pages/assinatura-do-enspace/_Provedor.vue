<script setup lang="ts">
/**
 * Integrações › Apps › EnspaceSign. PROPOSTA inteira: a página que hoje não existe.
 *
 * Segue a página de provedor do protótipo do módulo (logo, nome, estado e abas), sem a parte de credencial: o provedor
 * ENSPACE já vem pronto. As abas dizem o padrão dos envelopes, a prova que o ENSPACE guarda e o uso no mês.
 */
import { nivelDe } from './mocks'
import { estado } from './estado'
import type { Textos } from './textos'
import LogoDoProvedor from './_LogoDoProvedor.vue'
import Nivel from './_Nivel.vue'
import Verificacoes from './_Verificacoes.vue'

const props = defineProps<{ t: Textos }>()
const emit = defineEmits<{ voltar: [], validar: [], novo: [], fluxo: [], tarefa: [], construtor: [] }>()
const toast = useToast()
const p = computed(() => props.t.provedor)

const aba = defineModel<'padrao' | 'prova' | 'uso'>('aba', { default: 'padrao' })
const abas = computed(() => [
  { label: p.value.abas.padrao, value: 'padrao', icon: 'i-lucide-sliders-horizontal' },
  { label: p.value.abas.prova, value: 'prova', icon: 'i-lucide-shield-check' },
  { label: p.value.abas.uso, value: 'uso', icon: 'i-lucide-chart-column' },
])

const f = reactive(JSON.parse(JSON.stringify(estado.provedor)) as typeof estado.provedor)
const mudou = computed(() => JSON.stringify(f) !== JSON.stringify(estado.provedor))
const nivel = computed(() => nivelDe([f.verificacaoPadrao]))
const prazos = computed(() => [3, 7, 15, 30].map(n => ({ label: p.value.dias(n), value: n })))
const intervalos = computed(() => [1, 2, 3].map(n => ({ label: p.value.intervalo(n), value: n })))

const salvando = ref(false)
function salvar() {
  salvando.value = true
  setTimeout(() => {
    Object.assign(estado.provedor, JSON.parse(JSON.stringify(f)))
    salvando.value = false
    toast.add({ title: props.t.geral.salvo, icon: 'i-lucide-check', color: 'success' })
  }, 600)
}

const ondeUsar = [
  { chave: 'envelope', icone: 'i-lucide-file-plus-2', ir: () => emit('novo') },
  { chave: 'fluxo', icone: 'i-lucide-workflow', ir: () => emit('fluxo') },
  { chave: 'categoria', icone: 'i-lucide-list-checks', ir: () => emit('tarefa') },
  { chave: 'formulario', icone: 'i-lucide-text-cursor-input', ir: () => emit('construtor') },
] as const

const uso = [
  { chave: 'concluidos', n: 38, cor: 'text-success', icone: 'i-lucide-check-circle' },
  { chave: 'aguardando', n: 9, cor: 'text-info', icone: 'i-lucide-clock' },
  { chave: 'recusados', n: 2, cor: 'text-error', icone: 'i-lucide-circle-x' },
] as const
</script>

<template>
  <div class="min-h-0 flex-1 overflow-y-auto">
    <div class="mx-auto max-w-5xl space-y-5 px-6 py-5">
      <UButton :label="t.geral.voltar" icon="i-lucide-arrow-left" color="neutral" variant="ghost" size="sm" @click="emit('voltar')" />

      <header class="flex flex-wrap items-start gap-4">
        <span class="flex size-14 items-center justify-center rounded-xl border border-default bg-default">
          <UIcon name="i-lucide-signature" class="size-7 text-primary" />
        </span>
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="text-xl font-semibold text-highlighted">{{ p.titulo }}</h1>
            <UBadge :label="t.apps.pronto" color="success" variant="subtle" icon="i-lucide-circle-check" />
          </div>
          <p class="max-w-2xl text-sm text-muted">{{ p.desc }}</p>
          <div class="flex flex-wrap items-center gap-3 pt-1 text-xs text-muted">
            <LogoDoProvedor id="enspace" tamanho="sm" />
            <span class="flex items-center gap-1"><UIcon name="i-lucide-package-check" class="size-3.5" />{{ p.incluido }}</span>
            <span class="flex items-center gap-1"><UIcon name="i-lucide-key-round" class="size-3.5" />{{ p.semCredencial }}</span>
          </div>
        </div>
      </header>

      <UTabs v-model="aba" :items="abas" :content="false" variant="link" color="primary" class="border-b border-default" />

      <Transition mode="out-in" enter-active-class="transition-[opacity,transform] duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition-opacity duration-100" leave-to-class="opacity-0">
        <!-- Padrão dos envelopes -->
        <div v-if="aba === 'padrao'" key="padrao" class="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <section class="space-y-5 rounded-lg border border-default bg-default p-5">
            <p class="text-sm text-muted">{{ p.padraoDesc }}</p>
            <UFormField :label="p.verificacao" :help="p.verificacaoAjuda">
              <Verificacoes v-model="f.verificacaoPadrao" :t="t" class="mt-1" />
            </UFormField>
            <div class="grid gap-4 sm:grid-cols-2">
              <UFormField :label="p.prazo">
                <USelect v-model="f.prazoDias" :items="prazos" value-key="value" class="w-full" />
              </UFormField>
            </div>
            <USeparator />
            <div class="space-y-4">
              <div class="flex flex-wrap items-center gap-3">
                <USwitch v-model="f.lembretes" :label="p.lembretes" />
                <USelect v-if="f.lembretes" v-model="f.intervaloLembrete" :items="intervalos" value-key="value" size="sm" class="w-36 animate-[entrada_.2s_ease-out_both]" :aria-label="p.lembretes" />
              </div>
              <USwitch v-model="f.pausarNaRecusa" :label="p.pausar" />
              <USwitch v-model="f.pedirCpf" :label="p.cpf" :description="p.cpfAjuda" />
            </div>
            <div class="flex justify-end gap-2 border-t border-default pt-4">
              <UButton :label="t.geral.salvar" icon="i-lucide-save" :loading="salvando" :disabled="!mudou" @click="salvar" />
            </div>
          </section>

          <aside class="space-y-3 rounded-lg border border-default bg-default p-4 lg:sticky lg:top-0">
            <h2 class="text-sm font-semibold text-highlighted">{{ p.nivelAtual }}</h2>
            <Nivel :t="t" :nivel="nivel" />
          </aside>
        </div>

        <!-- Prova e validade -->
        <div v-else-if="aba === 'prova'" key="prova" class="space-y-5">
          <UAlert
            color="warning"
            variant="subtle"
            icon="i-lucide-badge-alert"
            :title="p.prova.icp"
            :description="p.prova.icpTexto"
          />
          <section class="rounded-lg border border-default bg-default p-5">
            <h2 class="font-semibold text-highlighted">{{ p.prova.titulo }}</h2>
            <ul class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <li v-for="(it, i) in p.prova.itens" :key="it.titulo" class="flex animate-[entrada_.3s_ease-out_both] gap-3" :style="{ animationDelay: `${i * 40}ms` }">
                <span class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><UIcon :name="it.icone" class="size-4" /></span>
                <span>
                  <span class="block text-sm font-medium text-highlighted">{{ it.titulo }}</span>
                  <span class="block text-sm text-muted">{{ it.texto }}</span>
                </span>
              </li>
            </ul>
          </section>
          <div class="grid gap-5 lg:grid-cols-2">
            <section class="space-y-2 rounded-lg border border-default bg-default p-5">
              <h2 class="flex items-center gap-2 font-semibold text-highlighted"><UIcon name="i-lucide-scale" class="size-4 text-muted" />{{ p.prova.leis }}</h2>
              <p class="text-sm text-toned">{{ p.prova.leisTexto }}</p>
            </section>
            <section class="flex flex-col items-start gap-2 rounded-lg border border-default bg-default p-5">
              <h2 class="flex items-center gap-2 font-semibold text-highlighted"><UIcon name="i-lucide-badge-check" class="size-4 text-muted" />{{ p.prova.validar }}</h2>
              <p class="text-sm text-muted">{{ p.prova.validarDesc }}</p>
              <UButton :label="p.prova.abrirValidar" icon="i-lucide-external-link" color="neutral" variant="outline" size="sm" class="mt-auto" @click="emit('validar')" />
            </section>
          </div>
        </div>

        <!-- Uso -->
        <div v-else key="uso" class="space-y-5">
          <section class="rounded-lg border border-default bg-default p-5">
            <h2 class="font-semibold text-highlighted">{{ p.ondeUsar.titulo }}</h2>
            <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <button
                v-for="(o, i) in ondeUsar"
                :key="o.chave"
                type="button"
                class="group flex animate-[entrada_.3s_ease-out_both] flex-col items-start gap-2 rounded-lg border border-default p-4 text-left transition-[border-color,background-color,transform] hover:-translate-y-0.5 hover:border-primary/50 hover:bg-elevated/50 focus-visible:outline-2 focus-visible:outline-primary"
                :style="{ animationDelay: `${i * 40}ms` }"
                @click="o.ir()"
              >
                <span class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><UIcon :name="o.icone" class="size-4" /></span>
                <span class="text-sm font-medium text-highlighted">{{ p.ondeUsar.itens[o.chave]!.titulo }}</span>
                <span class="text-sm text-muted">{{ p.ondeUsar.itens[o.chave]!.texto }}</span>
                <span class="mt-auto flex items-center gap-1 pt-1 text-xs font-medium text-primary">{{ p.ondeUsar.abrir }}<UIcon name="i-lucide-arrow-right" class="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
              </button>
            </div>
          </section>
          <section class="rounded-lg border border-default bg-default p-5">
            <h2 class="font-semibold text-highlighted">{{ p.uso.titulo }}</h2>
            <div class="mt-4 grid gap-4 sm:grid-cols-3">
              <div v-for="u in uso" :key="u.chave" class="rounded-lg bg-elevated/50 p-4">
                <p class="flex items-center gap-1.5 text-sm text-muted"><UIcon :name="u.icone" class="size-4" :class="u.cor" />{{ p.uso[u.chave] }}</p>
                <p class="mt-1 text-2xl font-semibold tabular-nums text-highlighted">{{ u.n }}</p>
              </div>
            </div>
          </section>
        </div>
      </Transition>
    </div>
  </div>
</template>
