<script setup lang="ts">
/**
 * A lista de e-mails enviados: a tela Configurações › E-mails › E-mails Enviados e a pasta E-mails do item usam o mesmo
 * componente no produto (lido no código, develop, 2026-12-08), e aqui também.
 *
 * ⚠️ A lista é cópia do develop (print dev-01): cartão com ícone e título, busca, filtro, atualizar, "ID ↓", colunas
 * Ações (botão ▾), Criado em, Status, Email, E-mail em Cópia, Assunto e Tarefa, paginação e "Mostrando...". Os achados
 * da casca (colunas Email e E-mail em Cópia trocadas, título "Emails Enviados") ficam como estão.
 *
 * PROPOSTA: só o item "Exportar" no menu da linha, abaixo de "Ver E-mail" e "Reenviar E-mail".
 */
import type { DropdownMenuItem, TableColumn } from '@nuxt/ui'
import type { EmailEnviado } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  emails: EmailEnviado[]
  versao: 'hoje' | 'proposta'
  estado: 'cheio' | 'vazio' | 'carregando' | 'erro'
}>()

const emit = defineEmits<{ ver: [email: EmailEnviado], exportar: [email: EmailEnviado], reenviar: [email: EmailEnviado], recarregar: [] }>()

const lista = computed(() => props.estado === 'cheio' ? props.emails : [])

const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)
const corDoStatus = (s: string) => ({ sent: 'success', error: 'error', cancel: 'neutral', send: 'warning', processing: 'info' } as const)[s as 'sent'] ?? 'neutral'

const colunas = computed<TableColumn<EmailEnviado>[]>(() => {
  const c = props.t.enviados.colunas
  return [
    { id: 'acoes', header: c.acoes },
    { accessorKey: 'created_at', header: c.criadoEm },
    { accessorKey: 'status', header: c.status },
    { accessorKey: 'recipient', header: c.email },
    { id: 'emCopia', header: c.emCopia },
    { accessorKey: 'subject', header: c.assunto },
    { accessorKey: 'tarefa', header: c.tarefa },
  ]
})

/** A janela abre depois que o menu fecha: senão o foco que volta ao botão ▾ fecha a janela no primeiro clique. */
const depois = (f: () => void) => () => { setTimeout(f, 160) }

function menuDa(email: EmailEnviado): DropdownMenuItem[][] {
  const e = props.t.enviados
  const itens: DropdownMenuItem[] = [
    { label: e.verEmail, icon: 'i-lucide-mail', onSelect: depois(() => emit('ver', email)) },
    { label: e.reenviar, icon: 'i-lucide-forward', onSelect: depois(() => emit('reenviar', email)) },
  ]
  // PROPOSTA
  if (props.versao === 'proposta') itens.push({ label: e.exportar, icon: 'i-lucide-file-down', onSelect: depois(() => emit('exportar', email)) })
  return [itens]
}
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 pb-20">
    <!-- Cabeçalho (cópia do develop) -->
    <div class="rounded-md border border-default bg-default">
      <div class="flex items-center gap-2 border-b border-default px-2 py-2">
        <span class="flex size-7 items-center justify-center rounded bg-info/80 text-inverted"><UIcon name="i-lucide-mail" class="size-4" /></span>
        <h1 class="flex-1 text-sm font-semibold text-highlighted">{{ t.enviados.titulo }}</h1>
        <UButton icon="i-lucide-settings-2" color="neutral" variant="ghost" size="xs" :aria-label="t.enviados.configurar" />
      </div>
      <div class="flex items-center gap-1 px-1 py-2">
        <UButton icon="i-lucide-search" color="primary" variant="soft" size="xs" :aria-label="t.enviados.buscar" />
        <UButton icon="i-lucide-filter" color="primary" variant="soft" size="xs" :aria-label="t.enviados.filtrar" />
        <UButton class="ml-auto" icon="i-lucide-refresh-cw" color="primary" variant="soft" size="xs" :aria-label="t.enviados.atualizar" @click="emit('recarregar')" />
        <UButton label="ID" trailing-icon="i-lucide-arrow-down" color="primary" variant="soft" size="xs" :aria-label="t.enviados.ordenar" />
      </div>
    </div>

    <!-- Tabela (cópia do develop) -->
    <div class="rounded-md border border-default bg-default">
      <UTable
        :data="lista"
        :columns="colunas"
        :loading="estado === 'carregando'"
        :ui="{ th: 'py-2 text-xs font-medium text-highlighted', td: 'py-2 text-xs', tr: 'transition-colors hover:bg-elevated/30' }"
      >
        <template #acoes-cell="{ row }">
          <UDropdownMenu :items="menuDa(row.original)" :content="{ align: 'start' }">
            <UButton icon="i-lucide-chevron-down" color="neutral" variant="soft" size="xs" :aria-label="`${t.enviados.colunas.acoes}: ${row.original.subject}`" />
          </UDropdownMenu>
        </template>
        <template #created_at-cell="{ row }">{{ quando(row.original.created_at) }}</template>
        <template #status-cell="{ row }">
          <UBadge :color="corDoStatus(row.original.status)" variant="subtle" size="sm">{{ t.enviados.status[row.original.status] }}</UBadge>
        </template>
        <template #recipient-cell="{ row }">{{ row.original.recipient || '-' }}</template>
        <!-- Achado da casca: a coluna "E-mail em Cópia" mostra o Para. Fica como está. -->
        <template #emCopia-cell="{ row }">
          <span class="block max-w-[14rem] truncate">{{ row.original.email_list.join(', ') }}</span>
        </template>
        <template #subject-cell="{ row }">
          <span class="block max-w-[16rem] truncate" :title="row.original.subject">{{ row.original.subject }}</span>
        </template>
        <template #tarefa-cell="{ row }">
          <span class="block max-w-[10rem] truncate">{{ row.original.tarefa || '-' }}</span>
        </template>
        <template #empty>
          <div v-if="estado === 'erro'" class="flex flex-col items-center gap-2 py-8 text-sm text-muted">
            <UIcon name="i-lucide-cloud-off" class="size-6 text-error" />
            {{ t.enviados.erro }}
            <UButton :label="t.enviados.tentarDeNovo" icon="i-lucide-rotate-cw" color="neutral" variant="outline" size="xs" @click="emit('recarregar')" />
          </div>
          <div v-else class="flex flex-col items-center gap-2 py-8 text-sm text-muted">
            <UIcon name="i-lucide-inbox" class="size-7 text-info" />
            {{ t.enviados.vazio }}
          </div>
        </template>
      </UTable>
    </div>

    <!-- Paginação (cópia do develop) -->
    <div class="flex flex-col items-center gap-1 rounded-md border border-default bg-default py-3 text-xs text-muted">
      <div class="flex items-center gap-1">
        <UButton icon="i-lucide-chevron-left" color="neutral" variant="outline" size="xs" disabled :aria-label="t.enviados.paginaAnterior" />
        <UButton label="1" color="primary" variant="outline" size="xs" />
        <UButton icon="i-lucide-chevron-right" color="neutral" variant="outline" size="xs" disabled :aria-label="t.enviados.proximaPagina" />
        <UButton label="50" trailing-icon="i-lucide-chevron-down" color="neutral" variant="outline" size="xs" :aria-label="`${t.enviados.porPagina}: 50`" />
      </div>
      <span>{{ t.enviados.mostrando(lista.length ? 1 : 0, lista.length, lista.length) }}</span>
    </div>
  </div>
</template>
