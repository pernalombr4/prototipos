<script setup lang="ts">
/**
 * A tela do item, com a pasta E-mails aberta.
 *
 * ⚠️ NADA AQUI É PROPOSTA. O painel da esquerda (referência, categoria, Identificação, Origem e Histórico) e a barra
 * de pastas repetem o protótipo pastas-do-item, que copiou a tela do item em 08/10/2026. A pasta E-mails do item
 * não foi vista no develop nesta rodada (o workspace de exploração não tem categoria com ela); o código mostra que
 * ela usa a mesma lista e a mesma janela da tela E-mails Enviados (BRIEFING, "Não visto").
 *
 * Os campos de arquivo da Visão Geral são dado de exemplo da categoria Contratos: estão aqui para mostrar onde o
 * arquivo cai depois de "Salvar no item".
 */
import type { CampoDeArquivo, EmailEnviado } from './mocks'
import { item } from './mocks'
import type { Textos } from './textos'
import ListaDeEmails from './_ListaDeEmails.vue'

const props = defineProps<{
  t: Textos
  versao: 'hoje' | 'proposta'
  estado: 'cheio' | 'vazio' | 'carregando' | 'erro'
  emails: EmailEnviado[]
  campos: CampoDeArquivo[]
  /** O campo que acabou de receber um arquivo, para o destaque. */
  destaque: string | null
}>()

const pasta = defineModel<string>('pasta', { default: 'emails' })
const emit = defineEmits<{ ver: [email: EmailEnviado], exportar: [email: EmailEnviado], reenviar: [email: EmailEnviado], recarregar: [] }>()

const recolhido = ref(false)

const pastas = computed(() => {
  const a = props.t.item.abas
  return [
    { value: 'visaoGeral', label: a.visaoGeral, icon: 'i-lucide-layout-dashboard' },
    { value: 'comentarios', label: a.comentarios, icon: 'i-lucide-message-circle' },
    { value: 'logs', label: a.logs, icon: 'i-lucide-scroll-text' },
    { value: 'spaceflows', label: a.spaceflows, icon: 'i-lucide-workflow' },
    { value: 'anexos', label: a.anexos, icon: 'i-lucide-paperclip' },
    { value: 'emails', label: a.emails, icon: 'i-lucide-mails', badge: props.emails.length || undefined },
  ]
})

const grupos = computed(() => {
  const i = props.t.item
  return [
    { titulo: i.identificacao, linhas: [{ icone: 'i-lucide-hash', rotulo: i.id, valor: '1184' }] },
    { titulo: i.origem, linhas: [{ icone: 'i-lucide-activity', rotulo: i.status, valor: item.status }] },
    { titulo: i.historico, linhas: [
      { icone: 'i-lucide-calendar', rotulo: i.criadoEm, valor: item.criadoEm },
      { icone: 'i-lucide-calendar-clock', rotulo: i.atualizadoEm, valor: item.atualizadoEm },
    ] },
  ]
})

const iconeDo = (mime: string) => mime.startsWith('image/') ? 'i-lucide-file-image' : 'i-lucide-file-text'
</script>

<template>
  <div class="flex min-h-0 flex-1">
    <!-- Painel do item (cópia) -->
    <aside class="relative flex shrink-0 flex-col border-r border-default bg-default transition-[width] duration-200 ease-out" :class="recolhido ? 'w-14' : 'w-60'">
      <div v-if="recolhido" class="flex flex-col items-center gap-3 py-3">
        <span class="flex size-9 items-center justify-center rounded-full ring-2 ring-primary/40"><UIcon name="i-lucide-file" class="size-4 text-highlighted" /></span>
        <UIcon name="i-lucide-hash" class="mt-2 size-4 text-toned" />
        <UIcon name="i-lucide-activity" class="size-4 text-toned" />
        <UIcon name="i-lucide-calendar-plus" class="size-4 text-toned" />
      </div>
      <div v-else class="flex min-w-0 flex-col gap-3 overflow-y-auto p-3">
        <div class="flex items-start gap-2.5">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-full ring-2 ring-default"><UIcon name="i-lucide-file" class="size-5 text-highlighted" /></span>
          <div class="min-w-0 flex-1">
            <p class="break-all text-sm font-semibold leading-snug text-highlighted">{{ item.reference }}</p>
            <p class="text-xs text-toned">{{ item.titulo }}</p>
          </div>
        </div>
        <UBadge :label="item.categoria" icon="i-lucide-briefcase" color="neutral" variant="soft" size="sm" class="self-start" />
        <section v-for="g in grupos" :key="g.titulo" class="flex flex-col gap-1.5">
          <p class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-toned"><span class="size-1 rounded-full bg-primary" />{{ g.titulo }}</p>
          <div class="flex flex-col rounded-lg border border-default">
            <div v-for="l in g.linhas" :key="l.rotulo" class="flex gap-2.5 px-3 py-2">
              <UIcon :name="l.icone" class="mt-0.5 size-4 shrink-0 text-muted" />
              <div class="min-w-0">
                <p class="text-[10px] font-semibold uppercase text-muted">{{ l.rotulo }}</p>
                <p class="text-sm font-semibold text-highlighted">{{ l.valor }}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <UButton
        :icon="recolhido ? 'i-lucide-chevrons-right' : 'i-lucide-chevrons-left'"
        color="neutral" variant="outline" size="xs"
        class="absolute -right-3 bottom-16 z-10 rounded-full bg-default"
        :aria-label="t.item.recolher"
        @click="recolhido = !recolhido"
      />
    </aside>

    <!-- Pastas (cópia) -->
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="shrink-0 border-b border-default px-3 pt-2">
        <UTabs v-model="pasta" :items="pastas" :content="false" variant="link" size="sm" />
      </div>

      <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
        <ListaDeEmails
          v-if="pasta === 'emails'"
          key="emails"
          :t="t"
          :emails="emails"
          :versao="versao"
          :estado="estado"
          @ver="e => emit('ver', e)"
          @exportar="e => emit('exportar', e)"
          @reenviar="e => emit('reenviar', e)"
          @recarregar="emit('recarregar')"
        />

        <div v-else-if="pasta === 'visaoGeral'" key="visao" class="min-h-0 flex-1 overflow-y-auto p-4">
          <section class="rounded-md border border-default bg-default">
            <h2 class="border-b border-default px-4 py-2.5 text-sm font-semibold text-highlighted">{{ t.item.arquivos }}</h2>
            <div class="grid gap-4 p-4 md:grid-cols-3">
              <div
                v-for="c in campos"
                :key="c.slug"
                class="flex flex-col gap-2 rounded-md p-1 transition-shadow duration-700"
                :class="destaque === c.slug ? 'ring-2 ring-primary/50 ring-offset-2 ring-offset-(--ui-bg)' : ''"
              >
                <span class="text-sm font-medium text-highlighted">{{ c.nome }}</span>
                <ul v-if="c.arquivos.length" class="flex flex-col gap-1.5">
                  <TransitionGroup enter-active-class="transition duration-500 ease-out" enter-from-class="opacity-0 -translate-y-1 bg-primary/10">
                    <li v-for="a in c.arquivos" :key="a.id" class="flex items-center gap-2 rounded-md border border-default px-2.5 py-1.5 text-sm">
                      <UIcon :name="iconeDo(a.mime)" class="size-4 shrink-0 text-primary" />
                      <span class="min-w-0 flex-1 truncate" :title="a.name">{{ a.name }}</span>
                      <UBadge v-if="destaque === c.slug && a === c.arquivos[c.arquivos.length - 1]" color="primary" variant="subtle" size="sm">{{ t.item.novo }}</UBadge>
                    </li>
                  </TransitionGroup>
                </ul>
                <div v-else class="flex items-center gap-2 rounded-md border border-dashed border-default px-2.5 py-3 text-sm text-muted">
                  <UIcon name="i-lucide-upload" class="size-4" />{{ t.item.semArquivo }}
                </div>
              </div>
            </div>
          </section>
        </div>

        <div v-else :key="pasta" class="flex flex-1 items-center justify-center text-sm text-muted">
          <UIcon name="i-lucide-folder-open" class="mr-2 size-5" />{{ pastas.find(p => p.value === pasta)?.label }}
        </div>
      </Transition>
    </div>
  </div>
</template>
