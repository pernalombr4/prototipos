<script setup lang="ts">
/**
 * NOVO. Aba Plano do workspace: a assinatura (plano, status, período, próxima renovação, plano pendente),
 * trocar plano ou assinar um, as cotas do período e a carteira que paga o que passa da cota.
 *
 * Usa o que o back já tem no en-plans: assinatura por workspace, troca com upgrade na hora e downgrade
 * agendado para a renovação, criação de assinatura pelo admin e as cotas por workspace.
 */
import type { Textos } from './textos'
import type { CodigoDoPlano } from './mocks'
import { cotasDoPlano, planos } from './mocks'
import { useCreditos } from './estado'
import { data, num } from './apoio'
import CotasDoPeriodo from './_CotasDoPeriodo.vue'

const props = defineProps<{ t: Textos, workspaceId: number, estadoCotas: 'normal' | 'carregando' | 'erro' }>()
const emit = defineEmits<{ abrirCarteira: [id: number], tentarDeNovo: [] }>()

const { assinaturaDoWorkspace, plano, workspace, carteira, planosLigados, trocarPlano, cancelarTroca, assinar } = useCreditos()
const toast = useToast()

const tp = computed(() => props.t.plano)
const a = computed(() => assinaturaDoWorkspace(props.workspaceId))
const ws = computed(() => workspace(props.workspaceId)!)
const cart = computed(() => carteira(ws.value.carteira))
const d = (iso: string) => data(iso, props.t.locale)
const iaDo = (code: CodigoDoPlano) => cotasDoPlano[code].find(q => q.produto === 'ai_credits')!.incluido

const linhas = computed(() => {
  if (!a.value) return []
  const l = [
    { rotulo: tp.value.planoAtual, valor: plano(a.value.plano)!.name, selo: true },
    { rotulo: tp.value.status, valor: tp.value.statusOpcoes[a.value.status] },
    { rotulo: tp.value.periodo, valor: tp.value.periodoValor(d(a.value.current_period_start), d(a.value.current_period_end)) },
    { rotulo: tp.value.renovacao, valor: d(a.value.current_period_end) },
    { rotulo: tp.value.renovaPor, valor: a.value.stripe ? tp.value.porStripe : tp.value.porAdmin },
  ]
  if (a.value.planoPendente) l.push({ rotulo: tp.value.pendente, valor: tp.value.pendenteValor(plano(a.value.planoPendente)!.name, d(a.value.current_period_end)) })
  return l
})

/* Trocar plano ou assinar */
const modal = ref(false)
const destino = ref<CodigoDoPlano>('standard')
const gravando = ref(false)
const sobe = (code: CodigoDoPlano) => !!a.value && plano(code)!.sort > plano(a.value.plano)!.sort
const semSubir = computed(() => {
  if (!a.value) return null
  const m = tp.value.modal.semSubir
  if (!a.value.stripe) return m.local
  if (a.value.status === 'past_due') return m.atraso
  if (!planosLigados.value) return m.desligados
  return null
})
const opcoes = computed(() => planos.map(p => ({
  value: p.code,
  label: a.value?.plano === p.code ? `${p.name} ${tp.value.modal.atual}` : p.name,
  description: tp.value.modal.porPeriodo(num(iaDo(p.code), props.t.locale)),
  disabled: sobe(p.code) && !!semSubir.value,
})))
const efeito = computed(() => {
  const m = tp.value.modal
  if (!a.value) return m.novo(num(iaDo(destino.value), props.t.locale))
  const atual = plano(a.value.plano)!
  const novo = plano(destino.value)!
  if (novo.sort === atual.sort) return m.igual
  if (novo.sort > atual.sort) return m.upgrade(num(iaDo(novo.code), props.t.locale), d(a.value.current_period_end))
  return m.downgrade(atual.name, d(a.value.current_period_end), num(iaDo(novo.code), props.t.locale))
})
const corDoEfeito = computed(() => {
  if (!a.value) return { cor: 'info' as const, icone: 'i-lucide-calendar-clock' }
  if (mesmo.value) return { cor: 'neutral' as const, icone: 'i-lucide-info' }
  if (sobe(destino.value) && a.value.stripe) return { cor: 'warning' as const, icone: 'i-lucide-credit-card' }
  return { cor: 'info' as const, icone: 'i-lucide-calendar-clock' }
})
const mesmo = computed(() => a.value?.plano === destino.value)

function abrirModal() {
  destino.value = a.value ? (opcoes.value.find(o => o.value !== a.value!.plano && !o.disabled)?.value ?? a.value.plano) : 'standard'
  modal.value = true
}
async function confirmar() {
  gravando.value = true
  await new Promise(r => setTimeout(r, 500))
  const nome = plano(destino.value)!.name
  if (!a.value) {
    assinar(props.workspaceId, destino.value)
    toast.add({ title: tp.value.modal.okAssinar(nome), color: 'success', icon: 'i-lucide-circle-check' })
  }
  else {
    const subindo = plano(destino.value)!.sort > plano(a.value.plano)!.sort
    const fim = d(a.value.current_period_end)
    trocarPlano(props.workspaceId, destino.value)
    toast.add({ title: subindo ? tp.value.modal.okUpgrade(nome) : tp.value.modal.okDowngrade(nome, fim), color: 'success', icon: 'i-lucide-circle-check' })
  }
  gravando.value = false
  modal.value = false
}
function cancelarAgendada() {
  cancelarTroca(props.workspaceId)
  toast.add({ title: tp.value.trocaCancelada, color: 'success', icon: 'i-lucide-circle-check' })
}
</script>

<template>
  <div class="space-y-6">
    <UAlert
      v-if="!planosLigados"
      color="warning"
      variant="subtle"
      icon="i-lucide-power-off"
      :title="tp.desligadosTitulo"
      :description="tp.desligadosTexto"
    />

    <!-- Sem plano -->
    <UEmpty
      v-if="!a"
      icon="i-lucide-package-open"
      :title="tp.semPlanoTitulo"
      :description="tp.semPlanoTexto"
      :actions="[{ label: tp.assinar, icon: 'i-lucide-plus', onClick: abrirModal }]"
      variant="naked"
      class="py-10"
    />

    <template v-else>
      <!-- Assinatura -->
      <section class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-semibold text-highlighted">
            {{ tp.assinatura }}
          </h3>
          <div class="flex gap-2">
            <UButton v-if="a.planoPendente" :label="tp.cancelarTroca" icon="i-lucide-undo-2" size="sm" color="neutral" variant="ghost" @click="cancelarAgendada" />
            <UTooltip :text="tp.modal.pendenteBloqueia" :disabled="!a.planoPendente">
              <span>
                <UButton :label="tp.trocar" icon="i-lucide-arrow-up-down" size="sm" color="neutral" variant="outline" :disabled="!!a.planoPendente" @click="abrirModal" />
              </span>
            </UTooltip>
          </div>
        </div>
        <dl class="grid gap-x-6 gap-y-3 sm:grid-cols-2 xl:grid-cols-3">
          <div v-for="l in linhas" :key="l.rotulo" class="min-w-0">
            <dt class="text-xs text-muted">
              {{ l.rotulo }}
            </dt>
            <dd class="mt-0.5 text-sm text-highlighted">
              <UBadge v-if="l.selo" :label="l.valor" variant="subtle" size="md" />
              <span v-else>{{ l.valor }}</span>
            </dd>
          </div>
        </dl>
      </section>

      <USeparator />

      <CotasDoPeriodo :t="t" :workspace-id="workspaceId" :estado="estadoCotas" @tentar-de-novo="emit('tentarDeNovo')" />

      <USeparator />

      <!-- Carteira que paga o excedente -->
      <section v-if="cart" class="flex flex-wrap items-start justify-between gap-4">
        <div class="max-w-xl space-y-1">
          <h3 class="text-sm font-semibold text-highlighted">
            {{ tp.carteiraTitulo }}
          </h3>
          <p class="text-sm text-muted">
            {{ tp.carteiraTexto }}
          </p>
          <p class="pt-1 text-sm text-toned">
            {{ cart.dono.email }} ·
            <span v-if="cart.modo === 'ilimitado'" class="font-medium text-primary-700 dark:text-primary-400">∞ {{ t.modo.saldoIlimitado }}</span>
            <span v-else :class="(cart.balance ?? 0) < 1 ? 'text-error-700 dark:text-error-400' : ''">{{ t.carteira.creditos(num(cart.balance ?? 0, t.locale)) }}</span>
          </p>
        </div>
        <UButton :label="tp.abrirCarteira" icon="i-lucide-wallet" size="sm" color="neutral" variant="outline" @click="emit('abrirCarteira', cart.id)" />
      </section>
    </template>

    <!-- Trocar plano / assinar -->
    <UModal
      v-model:open="modal"
      :title="a ? tp.modal.titulo : tp.modal.assinarTitulo"
      :description="ws.name"
      :ui="{ footer: 'justify-end' }"
    >
      <template #body>
        <div class="space-y-4">
          <UFormField :label="tp.modal.campo" required>
            <USelect v-model="destino" :items="opcoes" class="w-full" :ui="{ content: 'min-w-72' }" />
            <template v-if="semSubir" #help>
              <span class="flex items-center gap-1.5">
                <UIcon name="i-lucide-lock" class="size-3.5 shrink-0" />
                {{ semSubir }}
              </span>
            </template>
          </UFormField>
          <UAlert
            :color="corDoEfeito.cor"
            variant="subtle"
            :icon="corDoEfeito.icone"
            :description="efeito"
          />
        </div>
      </template>
      <template #footer>
        <UButton :label="t.tabela.cancelar" color="neutral" variant="outline" :disabled="gravando" @click="modal = false" />
        <UButton :label="a ? tp.modal.confirmar : tp.modal.confirmarAssinar" :loading="gravando" :disabled="mesmo" @click="confirmar" />
      </template>
    </UModal>
  </div>
</template>
