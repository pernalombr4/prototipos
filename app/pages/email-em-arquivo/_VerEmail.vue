<script setup lang="ts">
/**
 * A janela lateral "Ver E-mail", aberta pelo menu da linha na lista de e-mails enviados.
 *
 * ⚠️ Cópia do develop (print dev-03): o assunto como título, o X, as abas E-mail e Anexos, "Configurações de leitura"
 * com a chave "Limpar Cores do E-mail", e "Corpo do E-mail" com o corpo. Hoje a janela mostra só o corpo: sem
 * remetente, destinatários nem data.
 *
 * PROPOSTA (só na versão Proposta):
 *  1. o botão "Exportar" ao lado do título, com contorno e ícone;
 *  2. o cabeçalho do e-mail acima do corpo: De, Para, Cc, Data do envio e Status. É o mesmo cabeçalho do arquivo.
 */
import type { EmailEnviado } from './mocks'
import { tamanhoLegivel } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  email: EmailEnviado | null
  versao: 'hoje' | 'proposta'
}>()

const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ exportar: [email: EmailEnviado] }>()

const aba = ref<'email' | 'anexos'>('email')
const limparCores = ref(false)
watch(aberto, (a) => { if (a) aba.value = 'email' })

const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)
const corDoStatus = (s: string) => ({ sent: 'success', error: 'error', cancel: 'neutral', send: 'warning', processing: 'info' } as const)[s as 'sent'] ?? 'neutral'

const cabecalho = computed(() => {
  const e = props.email
  if (!e) return []
  const a = props.t.arquivo
  return [
    { rotulo: a.de, valor: e.sender },
    { rotulo: a.para, valor: e.email_list.join(', ') },
    ...(e.cc.length ? [{ rotulo: a.cc, valor: e.cc.join(', ') }] : []),
    { rotulo: a.data, valor: `${quando(e.created_at)} (${a.fuso})` },
  ]
})
</script>

<template>
  <USlideover
    v-model:open="aberto"
    :title="email?.subject ?? ''"
    :close="{ 'aria-label': t.ver.fechar }"
    :ui="{ content: 'sm:max-w-2xl', title: 'pr-2 line-clamp-2' }"
  >
    <template #actions>
      <!-- PROPOSTA -->
      <UButton
        v-if="versao === 'proposta' && email"
        :label="t.ver.exportar"
        icon="i-lucide-file-down"
        color="neutral"
        variant="outline"
        size="sm"
        class="shrink-0"
        @click="emit('exportar', email)"
      />
    </template>

    <template #body>
      <div v-if="email" class="flex flex-col gap-4">
        <UTabs
          v-model="aba"
          :items="[{ label: t.ver.abaEmail, value: 'email' }, { label: t.ver.abaAnexos, value: 'anexos' }]"
          :content="false"
          size="sm"
          class="w-full"
        />

        <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <div v-if="aba === 'email'" key="email" class="flex flex-col gap-4">
            <section class="flex flex-col gap-2">
              <h3 class="text-sm font-semibold text-highlighted">{{ t.ver.configLeitura }}</h3>
              <USwitch v-model="limparCores" :label="t.ver.limparCores" size="sm" />
            </section>

            <!-- PROPOSTA: o cabeçalho do e-mail -->
            <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 -translate-y-1">
              <section v-if="versao === 'proposta'" class="rounded-md border border-default bg-elevated/40 p-3">
                <dl class="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1.5 text-sm">
                  <template v-for="l in cabecalho" :key="l.rotulo">
                    <dt class="text-muted">{{ l.rotulo }}</dt>
                    <dd class="break-words text-default">{{ l.valor }}</dd>
                  </template>
                  <dt class="text-muted">{{ t.arquivo.status }}</dt>
                  <dd><UBadge :color="corDoStatus(email.status)" variant="subtle" size="sm">{{ t.enviados.status[email.status] }}</UBadge></dd>
                  <template v-if="email.erro">
                    <dt class="text-muted">{{ t.arquivo.motivo }}</dt>
                    <dd class="text-error">{{ email.erro }}</dd>
                  </template>
                </dl>
              </section>
            </Transition>

            <section class="flex flex-col gap-2">
              <h3 class="text-sm font-semibold text-highlighted">{{ t.ver.corpo }}</h3>
              <!-- eslint-disable-next-line vue/no-v-html -->
              <div class="rounded-md border border-default p-4 text-sm leading-relaxed text-default [&_p]:my-2" v-html="email.body" />
            </section>
          </div>

          <div v-else key="anexos" class="flex flex-col gap-2">
            <h3 class="text-sm font-semibold text-highlighted">{{ t.ver.anexosDoEmail }}</h3>
            <ul v-if="email.attachments.length" class="flex flex-col divide-y divide-default rounded-md border border-default">
              <li v-for="a in email.attachments" :key="a.id" class="flex items-center gap-3 px-3 py-2 text-sm">
                <UIcon name="i-lucide-paperclip" class="size-4 text-muted" />
                <span class="flex-1 truncate">{{ a.name }}</span>
                <span class="text-xs text-muted">{{ tamanhoLegivel(a.size, t.locale) }}</span>
              </li>
            </ul>
            <div v-else class="flex flex-col items-center gap-2 py-8 text-sm text-muted">
              <UIcon name="i-lucide-inbox" class="size-7" />
              {{ t.ver.semDados }}
            </div>
          </div>
        </Transition>
      </div>
    </template>
  </USlideover>
</template>
