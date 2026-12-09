<script setup lang="ts">
/**
 * NOVO. Confirmação da troca do "Uso de créditos" da carteira: a faixa de cima mostra o modo de antes e o
 * de depois com o saldo registrado; a lista mostra, por workspace atendido, o plano e o que acontece com o
 * uso de IA. Com plano, o uso dentro da cota não passa pela carteira (o back só confere saldo no excedente
 * e no workspace sem plano).
 */
import type { Textos } from './textos'
import type { ModoDeUso } from './mocks'
import { useCreditos } from './estado'
import { num } from './apoio'

const props = defineProps<{ t: Textos, carteiraId: number, novoModo: ModoDeUso }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ confirmado: [] }>()
const { carteira, workspace, assinaturaDoWorkspace, plano } = useCreditos()

const tm = computed(() => props.t.modo)
const c = computed(() => carteira(props.carteiraId)!)
const ilimitado = computed(() => props.novoModo === 'ilimitado')
const saldo = computed(() => c.value.balance ?? 0)
const semSaldo = computed(() => saldo.value < 1)

const efeitos = {
  livre: { icon: 'i-lucide-infinity', cor: 'text-success-700 dark:text-success-400' },
  bloqueado: { icon: 'i-lucide-lock', cor: 'text-error-700 dark:text-error-400' },
  cota: { icon: 'i-lucide-gauge', cor: 'text-warning-700 dark:text-warning-300' },
  limite: { icon: 'i-lucide-gauge', cor: 'text-toned' },
} as const

const linhas = computed(() => c.value.workspaces.map((id) => {
  const a = assinaturaDoWorkspace(id)
  const efeito: keyof typeof efeitos = ilimitado.value ? 'livre' : !semSaldo.value ? 'limite' : a ? 'cota' : 'bloqueado'
  return { id, nome: workspace(id)?.name ?? `#${id}`, plano: a ? plano(a.plano)!.name : null, efeito }
}))

const notas = computed(() => {
  if (ilimitado.value) return [{ icon: 'i-lucide-receipt', texto: tm.value.notaIlimitado }]
  const n = []
  if (semSaldo.value && linhas.value.length) n.push({ icon: 'i-lucide-wallet', texto: tm.value.notaBloqueio })
  if (linhas.value.some(l => l.plano)) n.push({ icon: 'i-lucide-package', texto: tm.value.notaLimitado })
  return n
})

const de = computed(() => ilimitado.value
  ? { label: tm.value.limitado, icon: 'i-lucide-gauge' }
  : { label: tm.value.ilimitado, icon: 'i-lucide-infinity' })
const para = computed(() => ilimitado.value
  ? { label: tm.value.ilimitado, icon: 'i-lucide-infinity' }
  : { label: tm.value.limitado, icon: 'i-lucide-gauge' })

const gravando = ref(false)
async function confirmar() {
  gravando.value = true
  await new Promise(r => setTimeout(r, 450))
  gravando.value = false
  aberto.value = false
  emit('confirmado')
}

const grade = 'grid grid-cols-[minmax(0,1fr)_7rem_13rem] items-center gap-4 px-3'
</script>

<template>
  <UModal
    v-model:open="aberto"
    :title="ilimitado ? tm.tituloIlimitado : tm.tituloLimitado"
    :description="tm.descricao(linhas.length)"
    :ui="{ content: 'sm:max-w-2xl', footer: 'justify-end' }"
  >
    <template #body>
      <div class="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-elevated/50 px-3 py-2.5">
        <div class="flex items-center gap-2">
          <UBadge :label="de.label" :icon="de.icon" color="neutral" variant="subtle" />
          <UIcon name="i-lucide-arrow-right" class="size-4 shrink-0 text-muted" />
          <UBadge :label="para.label" :icon="para.icon" :color="ilimitado ? 'primary' : 'warning'" variant="subtle" />
        </div>
        <p class="text-sm">
          <span class="text-muted">{{ tm.saldoRegistrado }}</span>
          <span class="ms-2 font-medium tabular-nums" :class="semSaldo ? 'text-error-700 dark:text-error-400' : 'text-highlighted'">
            {{ t.carteira.creditos(num(saldo, t.locale)) }}
          </span>
        </p>
      </div>

      <div v-if="linhas.length" class="mt-4">
        <div :class="grade" class="pb-2 text-xs font-medium text-muted">
          <span>{{ tm.col.workspace }}</span>
          <span>{{ tm.col.plano }}</span>
          <span>{{ tm.col.depois }}</span>
        </div>
        <ul class="divide-y divide-default rounded-lg border border-default">
          <li v-for="l in linhas" :key="l.id" :class="grade" class="py-2.5">
            <div class="flex min-w-0 items-center gap-2.5">
              <span class="flex size-8 shrink-0 items-center justify-center rounded-md bg-elevated">
                <UIcon name="i-lucide-briefcase" class="size-4 text-muted" />
              </span>
              <div class="min-w-0">
                <p class="truncate text-sm font-medium text-highlighted">
                  {{ l.nome }}
                </p>
                <p class="text-xs text-muted">
                  #{{ l.id }}
                </p>
              </div>
            </div>
            <div>
              <UBadge v-if="l.plano" :label="l.plano" variant="subtle" size="sm" />
              <span v-else class="text-sm text-muted">{{ tm.semPlano }}</span>
            </div>
            <p class="flex items-center gap-1.5 text-sm font-medium" :class="efeitos[l.efeito].cor">
              <UIcon :name="efeitos[l.efeito].icon" class="size-4 shrink-0" />
              {{ tm.efeito[l.efeito] }}
            </p>
          </li>
        </ul>
      </div>
      <p v-else class="mt-4 text-sm text-muted">
        {{ tm.semWorkspace }}
      </p>

      <ul v-if="notas.length" class="mt-3 space-y-1.5">
        <li v-for="n in notas" :key="n.texto" class="flex items-center gap-1.5 text-xs text-muted">
          <UIcon :name="n.icon" class="size-3.5 shrink-0" />
          {{ n.texto }}
        </li>
      </ul>
    </template>

    <template #footer>
      <UButton :label="t.tabela.cancelar" color="neutral" variant="outline" :disabled="gravando" @click="aberto = false" />
      <UButton
        :label="ilimitado ? tm.confirmarIlimitado : tm.confirmarLimitado"
        :icon="para.icon"
        :color="ilimitado ? 'primary' : 'warning'"
        :loading="gravando"
        @click="confirmar"
      />
    </template>
  </UModal>
</template>
