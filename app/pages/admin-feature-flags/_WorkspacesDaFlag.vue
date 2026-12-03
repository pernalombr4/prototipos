<script setup lang="ts">
/**
 * NOVO (rodada 6). A célula "Workspaces" da lista de flags: os ícones dos workspaces da lista,
 * empilhados como os avatares de usuário, com "+N" depois do 4º, e o popover com a lista inteira.
 *
 * - Ligados primeiro; o ícone do desligado na lista fica mais claro, e o popover separa os 2 grupos.
 * - Flag que não muda por workspace: os ícones ficam apagados, com o alerta, e o popover diz que a
 *   lista não vale e fica guardada.
 * - Sem workspace na lista: a célula fica vazia (só o texto para leitor de tela).
 * O clique abre o popover e não abre a gaveta da flag.
 */
import type { Textos } from './textos'
import { useFlags } from './estado'

const props = defineProps<{ t: Textos, flagId: number, vale: boolean }>()

const { workspacesDaFlag } = useFlags()
const naLista = computed(() => [...workspacesDaFlag(props.flagId)]
  .sort((a, b) => Number(b.ligada) - Number(a.ligada) || a.ws.name.localeCompare(b.ws.name)))
const ligados = computed(() => naLista.value.filter(l => l.ligada))
const desligados = computed(() => naLista.value.filter(l => !l.ligada))
const grupos = computed(() => [
  { chave: 'ligados', titulo: props.t.abaWs.ligada, itens: ligados.value, cor: 'success' as const },
  { chave: 'desligados', titulo: props.t.abaWs.desligada, itens: desligados.value, cor: 'neutral' as const },
].filter(g => g.itens.length))
/* O nome do popover para o leitor de tela; sem ele, o popover herda o "+N" do grupo de ícones. */
const conteudo = computed(() => {
  const c = { align: 'start' as const, 'aria-label': props.t.lista.popTitulo(naLista.value.length) }
  return c
})
</script>

<template>
  <span v-if="!naLista.length" class="sr-only">{{ t.abaWs.vazioTitulo }}</span>
  <UPopover v-else mode="click" :content="conteudo">
    <button
      type="button"
      class="-m-1 inline-flex items-center gap-1.5 rounded-md p-1 transition hover:bg-elevated focus-visible:outline-2 focus-visible:outline-primary"
      :aria-label="t.lista.verLista(naLista.length)"
      @click.stop
    >
      <UAvatarGroup :max="4" size="sm" :class="vale ? '' : 'opacity-40'">
        <UAvatar
          v-for="l in naLista"
          :key="l.workspaceId"
          :icon="l.ws.icon ?? 'i-lucide-briefcase'"
          :alt="l.ws.name"
          :ui="{ icon: l.ligada ? 'text-toned' : 'text-dimmed' }"
        />
      </UAvatarGroup>
      <UIcon v-if="!vale" name="i-lucide-triangle-alert" class="size-3.5 shrink-0 text-warning" />
    </button>

    <template #content>
      <div class="w-80 p-1">
        <p class="px-2 pb-1 pt-1.5 text-xs font-medium uppercase tracking-wide text-muted">
          {{ t.lista.popTitulo(naLista.length) }}
        </p>
        <p v-if="!vale" class="mx-2 mb-1 flex gap-1.5 rounded-md bg-warning/10 p-2 text-xs text-warning">
          <UIcon name="i-lucide-triangle-alert" class="mt-0.5 size-3.5 shrink-0" />
          <span>{{ t.lista.popNaoVale }}</span>
        </p>
        <div class="overflow-y-auto" style="max-height: min(30rem, 70vh)">
          <section v-for="g in grupos" :key="g.chave" class="py-1">
            <p class="flex items-center gap-1.5 px-2 py-1 text-xs text-muted">
              <UBadge :color="g.cor" variant="subtle" size="sm" :label="g.titulo" />
              {{ g.itens.length }}
            </p>
            <ul>
              <li v-for="l in g.itens" :key="l.workspaceId" class="flex items-center gap-2 rounded-md px-2 py-1.5">
                <UAvatar :icon="l.ws.icon ?? 'i-lucide-briefcase'" size="sm" class="shrink-0" :ui="{ icon: l.ligada ? 'text-toned' : 'text-dimmed' }" />
                <span class="min-w-0">
                  <span class="block truncate text-sm text-highlighted">{{ l.ws.name }}</span>
                  <span class="block truncate font-mono text-xs text-muted">{{ l.ws.reference }}</span>
                </span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </template>
  </UPopover>
</template>
