<script setup lang="ts">
/**
 * Configurações › Integrações › Credenciais.
 *
 * ⚠️ Cópia do develop em 2026-12-08 (prints dev-05 e dev-06): busca "Buscar credenciais...", configurar a tabela e
 * "Nova Credencial" à direita, tabela com Ações, Nome, Slug, Tipo e Criado em, rodapé com 25 por página e a paginação.
 * O workspace de exploração não tinha credencial; as linhas são do mock.
 *
 * PROPOSTA: a coluna Token, só com credencial do tipo "Token com renovação": até quando o token vale, ou quando e por
 * que a última renovação falhou. O tipo aparece com o nome legível ("Bearer Token" em vez de "jwt").
 */
import type { EnTableColumn } from '@be-enlighten/enspace-sdk-ui/base'
import type { Credencial } from './mocks'
import { credenciais, horaDe } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, versao: 'hoje' | 'proposta' }>()
const emit = defineEmits<{ nova: [], editar: [c: Credencial] }>()
const idioma = useIdioma()

const busca = ref('')
const proposta = computed(() => props.versao === 'proposta')

const lista = computed(() => credenciais.value
  .filter(c => proposta.value || c.tipo !== 'renovavel')
  .filter(c => !busca.value || c.nome.toLowerCase().includes(busca.value.toLowerCase())))

const colunas = computed<EnTableColumn[]>(() => {
  const c = props.t.tela.colunas
  return [
    { key: 'acoes', label: c.acoes },
    { key: 'nome', label: c.nome, sortable: true },
    { key: 'slug', label: c.slug, sortable: true },
    { key: 'tipo', label: c.tipo, sortable: true },
    ...(proposta.value ? [{ key: 'token', label: c.token }] : []),
    { key: 'criadoEm', label: c.criadoEm, sortable: true },
  ]
})

const data = computed(() => new Intl.DateTimeFormat(props.t.locale, { day: '2-digit', month: '2-digit', year: 'numeric' }))
const linhas = computed(() => lista.value.map(c => ({ ...c, criadoEmTexto: data.value.format(c.criadaEm) })))

const menuDa = (c: Credencial) => [[
  { label: props.t.tela.editar, icon: 'i-lucide-pencil', onSelect: () => emit('editar', c) },
  { label: props.t.tela.excluir, icon: 'i-lucide-trash-2', color: 'error' as const },
]]
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-3">
    <div class="flex items-center gap-2 border-b border-default pb-3">
      <UInput v-model="busca" icon="i-lucide-search" :placeholder="t.tela.buscar" variant="none" class="w-72" />
      <UButton icon="i-lucide-columns-2" color="neutral" variant="ghost" size="sm" class="ml-auto" :aria-label="t.tela.configurar" />
      <UButton :label="t.tela.nova" icon="i-lucide-plus" size="sm" @click="emit('nova')" />
      <UButton icon="i-lucide-chevron-up" color="neutral" variant="ghost" size="sm" :aria-label="t.tela.configurar" />
    </div>

    <EnTable :columns="colunas" :rows="linhas" :pagination="{ page: 1, pageCount: 1, total: linhas.length }" :locale="idioma" class="mt-2">
      <template #cell-acoes="{ row }">
        <UDropdownMenu :items="menuDa(row as Credencial)">
          <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.tela.acoes" />
        </UDropdownMenu>
      </template>
      <template #cell-nome="{ row }">
        <button type="button" class="text-left text-sm text-highlighted hover:text-primary hover:underline" @click="emit('editar', row as Credencial)">{{ (row as Credencial).nome }}</button>
      </template>
      <template #cell-slug="{ row }">
        <span class="font-mono text-xs text-muted">{{ (row as Credencial).slug }}</span>
      </template>
      <template #cell-tipo="{ row }">
        <span class="text-sm">{{ proposta ? t.proposta.tipos[(row as Credencial).tipo] : (row as Credencial).tipo }}</span>
      </template>
      <template #cell-token="{ row }">
        <template v-if="(row as Credencial).token">
          <UBadge
            v-if="(row as Credencial).token!.estado === 'valido'"
            color="success" variant="subtle" size="sm" icon="i-lucide-circle-check"
            :label="t.tela.token.valido(horaDe((row as Credencial).token!.ate!))"
          />
          <UBadge
            v-else-if="(row as Credencial).token!.estado === 'falhou'"
            color="error" variant="subtle" size="sm" icon="i-lucide-circle-x"
            :label="t.tela.token.falhou(horaDe((row as Credencial).token!.quando!), (row as Credencial).token!.motivo!)"
          />
          <UBadge v-else color="neutral" variant="subtle" size="sm" :label="t.tela.token.nunca" />
        </template>
        <span v-else />
      </template>
      <template #cell-criadoEm="{ row }">
        <span class="text-sm text-muted">{{ (row as unknown as { criadoEmTexto: string }).criadoEmTexto }}</span>
      </template>
      <template #empty>
        <p class="py-10 text-center text-sm text-muted">{{ t.tela.vazio }}</p>
      </template>
    </EnTable>
  </div>
</template>
