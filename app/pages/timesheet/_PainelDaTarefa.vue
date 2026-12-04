<script setup lang="ts">
/**
 * O painel lateral da tarefa rápida, copiado do develop (teste-ux, 30/11/2026,
 * print `evidencias/hoje-tarefa-manual-concluida.jpg`): abas Tarefa, Item,
 * Comentários e Logs de Auditoria; título, Reference e a pílula de status crua
 * ("pending", "completed": achado, não proposta); "Detalhes da tarefa" com Nome,
 * Descrição, Responsável, Colaboradores, Prioridade e DATAS; rodapé com Salvar
 * alterações, Guardar progresso e Concluir tarefa.
 *
 * O que muda (PROPOSTA):
 * 1. o campo "Tempo registrado" divide a linha com Prioridade (as duas com
 *    width '6' na grade de 12 colunas que o formulário do produto já usa);
 *    Responsável e Colaboradores voltam à linha inteira, como no develop;
 * 2. a tarefa concluída (dependência, card à parte): hoje, as tarefas do
 *    Spaceflow concluídas mostram só "Esta tarefa já foi concluída." e não
 *    deixam ver o que foi preenchido. A proposta abre em modo leitura, com o
 *    aviso "Concluída por X em Y", e o tempo continua aberto para registro.
 *    A tarefa manual (generic) já abre em leitura e fica como está.
 * 3. fase 4 (rodada 12, RF903 a RF907): o campo "Item" nos detalhes. Hoje o
 *    painel só mostra o item na aba Item (o formulário da tarefa deixa o item
 *    de fora, lido no código do front em 04/12/2026); a troca de item existe
 *    pela API. Trocar ou tirar o item de uma tarefa com lançamentos abre a
 *    confirmação com o que passa ao item novo e o que fica no anterior por estar
 *    enviado ou aprovado. Sem lançamentos, a troca grava direto.
 */
import { iniciais, itensDoWorkspace, pessoaPorId } from './mocks'
import { useTimesheet } from './estado'
import { categoriaPorId, itemPorId, useItens } from './itens'
import { duracao } from './tempo'
import CampoTempo from './_CampoTempo.vue'

const props = defineProps<{
  tarefaId: number | null
}>()
const emit = defineEmits<{ fechar: [] }>()

const ts = useTimesheet()
const { t } = ts
const it = useItens()
const toast = useToast()

const tarefa = computed(() => ts.tarefaPorId(props.tarefaId))

/* ---------- fase 4: o campo Item e a confirmação da troca ---------- */
const comItem = computed(() => ts.faseAte('fase4'))
const opcoesDeItem = computed(() => {
  const porCategoria = new Map<string, typeof itensDoWorkspace>()
  for (const i of itensDoWorkspace) porCategoria.set(i.categoria, [...(porCategoria.get(i.categoria) ?? []), i])
  return [...porCategoria.entries()].map(([c, is]) => [
    { type: 'label' as const, label: categoriaPorId(c)?.nome ?? c },
    ...is.map(i => ({ label: `${i.reference} ${i.nome}`, value: i.id, icon: categoriaPorId(c)?.icone })),
  ])
})
const troca = ref<ReturnType<typeof it.resumoDaTroca> | null>(null)
const confirmando = computed({ get: () => !!troca.value, set: (v) => { if (!v) troca.value = null } })
const itemDaTarefa = computed({
  get: () => it.itemDaTarefa(tarefa.value?.id) ?? undefined,
  set: (v: number | null | undefined) => {
    if (!tarefa.value) return
    const novo = v ?? null
    if (novo === it.itemDaTarefa(tarefa.value.id)) return
    const r = it.resumoDaTroca(tarefa.value.id, novo)
    if (r.temLancamentos) troca.value = r
    else gravarTroca(tarefa.value.id, novo)
  },
})
const refDe = (id: number | null) => itemPorId(id)?.reference ?? ''
const frasesDaTroca = computed(() => {
  const r = troca.value
  if (!r) return []
  const x = t.value.item.troca
  const f: { icone: string, texto: string, cor: string }[] = []
  if (r.abertos.length) f.push({ icone: r.novo ? 'i-lucide-arrow-right-left' : 'i-lucide-unlink', cor: 'text-primary', texto: r.novo ? x.passam(r.abertos.length, duracao(r.minAbertos), refDe(r.novo)) : x.ficamSemItem(r.abertos.length, duracao(r.minAbertos)) })
  if (r.aprovados.length) f.push({ icone: 'i-lucide-lock', cor: 'text-success', texto: x.continuamAprovados(r.aprovados.length, duracao(r.minAprovados), refDe(r.antigo)) })
  if (r.enviados.length) f.push({ icone: 'i-lucide-lock', cor: 'text-info', texto: x.continuamEnviados(r.enviados.length, duracao(r.minEnviados), refDe(r.antigo)) })
  return f
})
const gravando = ref(false)
function gravarTroca(id: number, novo: number | null) {
  it.trocarItem(id, novo)
  toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: novo ? t.value.item.troca.trocado(refDe(novo)) : t.value.item.troca.tirado })
}
async function confirmarTroca() {
  const r = troca.value
  if (!r || !tarefa.value) return
  gravando.value = true
  await new Promise(res => setTimeout(res, 350))
  gravarTroca(tarefa.value.id, r.novo)
  gravando.value = false
  troca.value = null
}
const aberto = computed({ get: () => !!tarefa.value, set: (v) => { if (!v) emit('fechar') } })
const concluida = computed(() => tarefa.value?.status === 'completed')
const doSpaceflow = computed(() => !!tarefa.value && tarefa.value.type !== 'generic')

const aba = ref('tarefa')
watch(() => props.tarefaId, () => (aba.value = 'tarefa'))
const abas = computed(() => [
  { label: t.value.painel.abas.tarefa, value: 'tarefa' },
  ...((comItem.value ? it.itemDaTarefa(tarefa.value?.id) : tarefa.value?.item) ? [{ label: t.value.painel.abas.item, value: 'item' }] : []),
  { label: t.value.painel.abas.comentarios, value: 'comentarios' },
  { label: t.value.painel.abas.logs, value: 'logs' },
])

const responsavel = computed(() => pessoaPorId(tarefa.value?.assigned_to))
const colaboradores = computed(() => (tarefa.value?.collaborators ?? []).map(id => pessoaPorId(id)).filter(Boolean))
const formatoData = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit', year: 'numeric' }))
const formatoDataHora = computed(() => new Intl.DateTimeFormat(t.value.locale, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }))
const prioridades = computed(() => (['low', 'normal', 'high', 'urgent'] as const).map(p => ({ value: p, label: t.value.prioridade[p] })))

/** O andaime, o timer do topo e os popovers não fecham o painel. */
function manterAberto(e: Event) {
  const alvo = ((e as CustomEvent).detail?.originalEvent?.target ?? e.target) as Element | null
  if (alvo?.closest?.('[data-andaime], header, [data-reka-popper-content-wrapper], [role="dialog"], [data-sonner-toaster], [role="region"]')) e.preventDefault()
}

const concluindo = ref(false)
async function concluirTarefa() {
  if (!tarefa.value) return
  concluindo.value = true
  await new Promise(r => setTimeout(r, 450))
  ts.concluir(tarefa.value.id)
  concluindo.value = false
}
const palavras = computed(() => {
  const d = tarefa.value?.description ?? ''
  return { p: d.trim() ? d.trim().split(/\s+/).length : 0, c: d.length }
})
</script>

<template>
  <USlideover
    v-model:open="aberto"
    :modal="false"
    side="right"
    :ui="{ content: 'w-full max-w-[44rem] top-11', body: 'p-0 sm:p-0', header: 'p-0 sm:p-0 min-h-0', footer: 'p-0 sm:p-0' }"
    :close="false"
    :content="{ onInteractOutside: manterAberto }"
  >
    <template #header>
      <div v-if="tarefa" class="w-full">
        <UTabs v-model="aba" :items="abas" variant="link" size="sm" :content="false" class="border-b border-default px-4" />
        <div class="flex items-start gap-3 px-5 pb-3 pt-4">
          <div class="min-w-0 flex-1">
            <h2 class="text-lg font-semibold text-highlighted">{{ tarefa.name }}</h2>
            <p class="mt-0.5 truncate text-xs text-muted">{{ t.painel.reference }}: {{ tarefa.reference }}</p>
          </div>
          <!-- Pílula crua, como o develop mostra (achado) -->
          <UBadge :label="tarefa.status" :color="concluida ? 'success' : 'neutral'" variant="subtle" size="sm" class="mt-1 font-mono" />
          <UButton icon="i-lucide-x" color="neutral" variant="ghost" size="sm" :aria-label="t.painel.fecharPainel" @click="emit('fechar')" />
        </div>
      </div>
    </template>

    <template #body>
      <div v-if="tarefa" class="flex min-h-full">
        <!-- Trilho de ícones do develop (cópia) -->
        <div class="flex w-11 shrink-0 flex-col items-center gap-1 border-r border-default py-3">
          <UButton icon="i-lucide-info" color="primary" variant="soft" size="xs" :aria-label="t.painel.detalhes" />
          <UButton icon="i-lucide-message-square" color="neutral" variant="ghost" size="xs" :aria-label="t.painel.abas.comentarios" />
          <UButton icon="i-lucide-history" color="neutral" variant="ghost" size="xs" :aria-label="t.painel.abas.logs" />
        </div>

        <div class="min-w-0 flex-1 px-5 py-4">
          <template v-if="aba === 'tarefa'">
            <div class="flex animate-[entrada_.25s_ease-out] flex-col gap-5">
              <!-- PROPOSTA (dependência): quem concluiu e quando -->
              <UAlert
                v-if="concluida && doSpaceflow"
                icon="i-lucide-circle-check"
                color="success"
                variant="subtle"
                :title="t.painel.concluidaPor(pessoaPorId(tarefa.completed_by)?.nome ?? '', tarefa.completed_at ? formatoDataHora.format(tarefa.completed_at) : '')"
                :description="t.painel.concluidaLeitura"
                :ui="{ title: 'text-sm', description: 'text-xs' }"
              />

              <!-- Ação do Spaceflow: formulário ou aprovação -->
              <section v-if="tarefa.type === 'form' && tarefa.formulario" class="flex flex-col gap-3">
                <p class="text-sm font-semibold text-highlighted">{{ t.painel.acao }}</p>
                <UFormField v-for="c in tarefa.formulario" :key="c.rotulo" :label="c.rotulo" size="sm">
                  <div v-if="concluida" class="flex min-h-8 items-center gap-2 rounded-md bg-elevated/60 px-2.5 py-1.5 text-sm text-highlighted">
                    <UIcon v-if="c.tipo === 'arquivo'" name="i-lucide-paperclip" class="size-3.5 text-muted" />
                    {{ c.valor }}
                  </div>
                  <UInput v-else :model-value="c.valor" :type="c.tipo === 'numero' ? 'number' : c.tipo === 'data' ? 'date' : c.tipo === 'arquivo' ? 'file' : 'text'" size="sm" class="w-full" />
                </UFormField>
              </section>
              <section v-else-if="tarefa.type === 'approval'" class="flex flex-col gap-2">
                <p class="text-sm font-semibold text-highlighted">{{ t.painel.acao }}</p>
                <div class="flex gap-2">
                  <UButton :label="t.painel.aprovar" icon="i-lucide-check" color="success" variant="soft" size="sm" :disabled="concluida" />
                  <UButton :label="t.painel.rejeitar" icon="i-lucide-x" color="error" variant="soft" size="sm" :disabled="concluida" />
                </div>
              </section>

              <section class="flex flex-col gap-4">
                <p class="text-sm font-semibold text-highlighted">{{ t.painel.detalhes }}</p>
                <UFormField :label="t.painel.nome" required size="sm">
                  <UInput :model-value="tarefa.name" size="sm" class="w-full" :disabled="concluida" />
                </UFormField>
                <UFormField :label="t.painel.descricao" size="sm">
                  <div class="rounded-md border border-default" :class="concluida ? 'opacity-75' : ''">
                    <div class="flex items-center gap-1 border-b border-default px-2 py-1 text-muted">
                      <UIcon name="i-lucide-bold" class="size-3.5" /><UIcon name="i-lucide-italic" class="size-3.5" /><UIcon name="i-lucide-list" class="size-3.5" />
                      <UIcon name="i-lucide-sparkles" class="ml-auto size-3.5 text-primary" />
                    </div>
                    <p class="min-h-14 px-2.5 py-2 text-sm text-toned">{{ tarefa.description }}</p>
                    <p class="border-t border-default px-2.5 py-1 text-right text-xs text-dimmed">{{ t.painel.palavras(palavras.p, palavras.c) }}</p>
                  </div>
                </UFormField>
                <!-- Responsável e Colaboradores: width '12' no modelo, linha inteira (como no develop) -->
                <UFormField :label="t.painel.responsavel" size="sm">
                  <div class="flex h-8 items-center gap-2 rounded-md border border-default px-2" :class="concluida ? 'opacity-75' : ''">
                    <UAvatar v-if="responsavel" :text="iniciais(responsavel.nome)" size="2xs" />
                    <span class="truncate text-sm">{{ responsavel?.nome ?? t.painel.selecione }}</span>
                  </div>
                </UFormField>
                <UFormField :label="t.painel.colaboradores" size="sm">
                  <div class="flex h-8 items-center gap-2 rounded-md border border-default px-2" :class="concluida ? 'opacity-75' : ''">
                    <UAvatarGroup v-if="colaboradores.length" size="2xs" :max="3">
                      <UAvatar v-for="c in colaboradores" :key="c!.id" :text="iniciais(c!.nome)" :alt="c!.nome" />
                    </UAvatarGroup>
                    <span class="truncate text-sm" :class="colaboradores.length ? '' : 'text-dimmed'">{{ colaboradores.length ? colaboradores.map(c => c!.nome.split(' ')[0]).join(', ') : t.painel.selecione }}</span>
                  </div>
                </UFormField>
                <!-- PROPOSTA (fase 4, RF903 a RF907): o item da tarefa, com a confirmação quando há lançamentos -->
                <UFormField v-if="comItem" size="sm" class="animate-[entrada_.3s_ease-out]">
                  <template #label>
                    <span class="flex items-center gap-1.5">
                      {{ t.item.troca.campo }}
                      <UBadge :label="t.campo.novidade" color="primary" variant="subtle" size="xs" />
                    </span>
                  </template>
                  <USelectMenu
                    v-model="itemDaTarefa"
                    :items="opcoesDeItem"
                    value-key="value"
                    :placeholder="t.painel.selecione"
                    :search-input="{ placeholder: t.item.troca.buscar, icon: 'i-lucide-search' }"
                    :clear="{ 'aria-label': t.item.troca.tirar }"
                    :disabled="concluida || !ts.podeRegistrarAlgo.value"
                    icon="i-lucide-file-text"
                    size="sm"
                    class="w-full"
                  >
                    <template #empty>
                      <span class="text-sm text-muted">{{ t.item.troca.nenhum }}</span>
                    </template>
                  </USelectMenu>
                </UFormField>

                <!-- PROPOSTA: Prioridade passa de width '12' para '6' e divide a linha com o
                     campo de tempo (width '6'), na mesma grade de 12 colunas do formulário -->
                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <UFormField :label="t.painel.prioridade" size="sm">
                    <USelect :model-value="tarefa.priority" :items="prioridades" size="sm" class="w-full" :disabled="concluida" />
                  </UFormField>
                  <UFormField size="sm" class="min-w-0 animate-[entrada_.3s_ease-out]">
                    <template #label>
                      <span class="flex items-center gap-1.5">
                        {{ t.campo.rotulo }}
                        <UBadge :label="t.campo.novidade" color="primary" variant="subtle" size="xs" />
                      </span>
                    </template>
                    <CampoTempo :tarefa="tarefa" />
                  </UFormField>
                </div>
              </section>

              <section class="flex flex-col gap-4">
                <p class="text-xs font-semibold tracking-wide text-muted">{{ t.painel.datas }}</p>
                <div class="grid grid-cols-2 gap-4">
                  <UFormField :label="t.painel.vencimento" :description="t.painel.vencimentoAjuda" size="sm">
                    <UInput :model-value="tarefa.due_date ? formatoData.format(tarefa.due_date) : ''" icon="i-lucide-calendar" size="sm" class="w-full" :disabled="concluida" />
                  </UFormField>
                  <UFormField :label="t.painel.prazoFinal" :description="t.painel.prazoFinalAjuda" size="sm">
                    <UInput :placeholder="t.painel.semPrazo" icon="i-lucide-calendar" size="sm" class="w-full" :disabled="concluida" />
                  </UFormField>
                </div>
              </section>
            </div>
          </template>

          <div v-else-if="aba === 'item'" class="rounded-lg border border-default p-4">
            <p class="text-xs text-muted">{{ t.painel.itemVinculado }}</p>
            <p class="mt-1 flex items-center gap-2 text-sm font-medium text-highlighted"><UIcon name="i-lucide-file-text" class="size-4 text-muted" />{{ comItem ? it.rotuloCompleto(it.itemDaTarefa(tarefa.id)) : tarefa.itemNome }}</p>
          </div>
          <div v-else class="py-16 text-center text-sm text-muted">
            {{ abas.find(a => a.value === aba)?.label }}
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <div v-if="tarefa && !concluida && aba === 'tarefa'" class="flex w-full items-center justify-end gap-2 border-t border-default px-5 py-3">
        <UButton :label="t.painel.salvarAlteracoes" color="neutral" variant="outline" size="sm" />
        <UButton :label="t.painel.guardarProgresso" color="neutral" variant="outline" size="sm" />
        <UButton :label="t.painel.concluirTarefa" icon="i-lucide-check" size="sm" :loading="concluindo" @click="concluirTarefa" />
      </div>
    </template>
  </USlideover>

  <!-- PROPOSTA (fase 4, RF905 e RF906): a confirmação da troca de item -->
  <UModal
    v-model:open="confirmando"
    :title="troca?.novo ? t.item.troca.tituloTrocar : t.item.troca.tituloTirar"
    :description="t.item.troca.descricao"
    :ui="{ content: 'sm:max-w-lg' }"
  >
    <template #body>
      <ul class="flex flex-col gap-2.5">
        <li v-for="(f, i) in frasesDaTroca" :key="i" class="flex animate-[entrada_.2s_ease-out_both] items-start gap-2.5 text-sm text-highlighted" :style="{ animationDelay: `${i * 60}ms` }">
          <UIcon :name="f.icone" class="mt-0.5 size-4 shrink-0" :class="f.cor" />
          <span>{{ f.texto }}</span>
        </li>
      </ul>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.geral.cancelar" color="neutral" variant="outline" size="sm" @click="troca = null" />
        <UButton
          :label="troca?.novo ? t.item.troca.confirmarTrocar : t.item.troca.confirmarTirar"
          :icon="troca?.novo ? 'i-lucide-arrow-right-left' : 'i-lucide-unlink'"
          :color="troca?.novo ? 'primary' : 'error'"
          size="sm"
          :loading="gravando"
          @click="confirmarTroca"
        />
      </div>
    </template>
  </UModal>
</template>
