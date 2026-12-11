<script setup lang="ts">
/**
 * PROPOSTA. "Perguntar ao BENI": mostra o que o BENI encontra para uma pergunta, nos 2 passos que ele faz
 * (candidatas com o trecho e a relevância; depois a entrada inteira). Segue o Uso pela IA de cada base.
 * Sem base, pergunta em todas as que o perfil vê. A pergunta pode chegar da busca da base.
 * Maquete: a relevância é simulada em `mocks.ts`; no produto, é a busca semântica do en-knowledge, com corte em 0,6.
 */
import type { Base, Entrada, Perfil } from './mocks'
import { bases, buscarSignificado, entradas, iaLe, nivelDe, pode } from './mocks'
import type { Textos } from './textos'
import AvatarDoBeni from './_AvatarDoBeni.vue'

const props = defineProps<{ t: Textos, base: Base | null, perfil: Perfil, perguntaInicial?: string }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ lerInteira: [entrada: Entrada] }>()

const EXEMPLOS: Record<number, string[]> = {
  1: ['bloqueio sem saldo no Chile', 'liberar conta no México', 'pedido de extrato Peru'],
  2: ['quanto tempo de licença quando nasce um filho', 'como incluir dependente no plano médico', 'férias'],
  3: ['cliente não consegue trocar a senha', 'reembolso cobrado duas vezes', 'segunda via do boleto'],
  4: ['reembolso', 'senha'],
  0: ['bloqueio sem saldo no Chile', 'licença quando nasce um filho', 'reembolso cobrado duas vezes'],
}

const pergunta = ref('')
const enviada = ref('')
const buscando = ref(false)
watch(aberto, (v) => {
  if (!v) return
  pergunta.value = ''
  enviada.value = ''
  if (props.perguntaInicial) perguntar(props.perguntaInicial)
})

const alvo = computed(() => props.base ? [props.base] : bases.value)
const universo = computed(() => entradas.value.filter((e) => {
  const b = alvo.value.find(x => x.id === e.baseId)
  if (!b || !nivelDe(props.perfil, b, e.colecaoId)) return false
  if (!b.ia.soValidas) return e.status !== 'arquivada' && (e.status === 'publicada' || pode(nivelDe(props.perfil, b, e.colecaoId), 'editar'))
  return iaLe(e, { ...b, ia: { ...b.ia, ativa: true } })
}))
const candidatas = computed(() => enviada.value ? buscarSignificado(universo.value, enviada.value).slice(0, 5) : [])

function perguntar(q?: string) {
  if (q) pergunta.value = q
  if (!pergunta.value.trim()) return
  buscando.value = true
  enviada.value = ''
  setTimeout(() => { enviada.value = pergunta.value; buscando.value = false }, 650)
}

const ondeEsta = (e: Entrada) => {
  const b = bases.value.find(x => x.id === e.baseId)
  return [props.base ? null : b?.nome, b?.colecoes.find(c => c.id === e.colecaoId)?.nome]
}
</script>

<template>
  <USlideover v-model:open="aberto" :title="t.perguntar.titulo" :description="base ? `${base.nome}. ${t.perguntar.descricao}` : t.perguntar.descricaoTodas" :close="{ 'aria-label': t.entrada.fechar }" :ui="{ content: 'max-w-xl' }">
    <template #title>
      <span class="flex items-center gap-2"><AvatarDoBeni tamanho="md" :estado="buscando ? 'working' : 'idle'" />{{ t.perguntar.titulo }}</span>
    </template>
    <template #body>
      <div class="flex flex-col gap-4">
        <form class="flex gap-2" @submit.prevent="perguntar()">
          <UInput v-model="pergunta" :placeholder="t.perguntar.ph" icon="i-lucide-sparkles" class="flex-1" autofocus :aria-label="t.perguntar.titulo" />
          <UButton type="submit" :label="t.perguntar.perguntar" :loading="buscando" :disabled="!pergunta.trim()" />
        </form>
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="text-xs text-muted">{{ t.perguntar.exemplos }}</span>
          <UButton v-for="ex in EXEMPLOS[base?.id ?? 0] ?? []" :key="ex" :label="ex" size="xs" color="neutral" variant="soft" @click="perguntar(ex)" />
        </div>
        <p class="flex items-start gap-2 text-xs text-muted">
          <UIcon name="i-lucide-filter" class="mt-0.5 size-3.5 shrink-0" />{{ !base || base.ia.soValidas ? t.perguntar.soValidas : t.perguntar.todas }}
        </p>

        <div v-if="buscando" class="flex flex-col gap-2" :aria-label="t.perguntar.buscando" aria-busy="true">
          <USkeleton v-for="i in 3" :key="i" class="h-24 w-full" />
        </div>

        <template v-else-if="enviada">
          <p class="text-sm font-medium text-highlighted" role="status">{{ candidatas.length ? t.perguntar.candidatas(candidatas.length) : t.perguntar.nenhuma }}</p>
          <TransitionGroup tag="ol" class="flex flex-col gap-2" enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 translate-y-1">
            <li v-for="(c, i) in candidatas" :key="c.entrada.id" class="flex flex-col gap-2 rounded-md border border-default p-3" :style="{ transitionDelay: `${i * 60}ms` }">
              <div class="flex items-start gap-3">
                <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">{{ i + 1 }}</span>
                <div class="min-w-0 flex-1">
                  <p class="text-sm font-medium text-highlighted">{{ c.entrada.titulo }}</p>
                  <p class="text-xs text-muted">{{ [...ondeEsta(c.entrada), ...Object.values(c.entrada.campos).slice(1, 2)].filter(Boolean).join(' · ') }}</p>
                </div>
                <span class="flex shrink-0 flex-col items-end gap-1">
                  <span class="text-xs tabular-nums text-muted">{{ t.perguntar.relevancia(Math.round(c.score * 100)) }}</span>
                  <UProgress :model-value="Math.round(c.score * 100)" size="xs" class="w-20" aria-hidden="true" />
                </span>
              </div>
              <blockquote class="border-l-2 border-primary/40 pl-3 text-sm text-toned">{{ c.trecho }}</blockquote>
              <UButton :label="t.perguntar.lerInteira" icon="i-lucide-book-open" size="xs" color="neutral" variant="outline" class="self-start" @click="emit('lerInteira', c.entrada)" />
            </li>
          </TransitionGroup>
        </template>

        <UAlert color="neutral" variant="subtle" icon="i-lucide-info" :description="t.perguntar.comoFunciona" />
      </div>
    </template>
  </USlideover>
</template>
