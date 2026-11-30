<script setup lang="ts">
/**
 * PROPOSTA (fase 2): a grade semanal do timesheet, cópia da "Minha planilha de
 * horas" do ClickUp (30/11/2026). Uma linha por tarefa, uma coluna por dia e o
 * total. Regras do ClickUp que ficam:
 * - digitar numa célula um valor MAIOR cria um lançamento da diferença
 *   (origem: digitado). Um valor MENOR não apaga nada sozinho: a linha se abre
 *   para a pessoa editar ou excluir o lançamento certo;
 * - "+ Adicionar tarefa" põe uma linha vazia na semana;
 * - o menu do lançamento: Alterar data, Mover para outra tarefa, Remover da
 *   tarefa, Excluir (com Desfazer).
 * Fase 3: o rodapé compara o dia com a jornada; semana enviada ou aprovada trava.
 */
import { useTimesheet } from './estado'
import { diasDaSemana, duracao, lerDuracao, mesmoDia, somarDias } from './tempo'

const props = defineProps<{
  quem: number
  segunda: Date
  ocultarFds: boolean
  /** false: só leitura (timesheet de outra pessoa sem permissão de editar). */
  editavel: boolean
}>()

const ts = useTimesheet()
const { t } = ts
const toast = useToast()
const SEM = 0

const fimDaSemana = computed(() => somarDias(props.segunda, 7))
const todosOsDias = computed(() => diasDaSemana(props.segunda))
const dias = computed(() => todosOsDias.value.filter(d => !props.ocultarFds || ![0, 6].includes(d.getDay())))
const hoje = computed(() => new Date(ts.minutoAgora.value))
const futuro = (d: Date) => d > hoje.value && !mesmoDia(d, hoje.value)

const travada = computed(() => !props.editavel || (ts.faseAte('fase3') && ts.semanaTravada(props.quem) && !ts.ehOwner.value))

const daSemana = computed(() => ts.lancamentos.value.filter(l => l.quem === props.quem && l.inicio >= props.segunda && l.inicio < fimDaSemana.value))
const extras = ref<number[]>([])
watch(() => [props.segunda.getTime(), props.quem], () => (extras.value = []))

const linhas = computed(() => {
  const ids = new Set<number>(daSemana.value.map(l => l.tarefa ?? SEM))
  for (const e of extras.value) ids.add(e)
  const timer = ts.timerDe(props.quem)
  if (timer && timer.inicio < fimDaSemana.value) ids.add(timer.tarefa ?? SEM)
  return [...ids].sort((a, b) => (a === SEM ? 1 : b === SEM ? -1 : a - b))
})

const celula = (tarefa: number, d: Date) => daSemana.value
  .filter(l => (l.tarefa ?? SEM) === tarefa && mesmoDia(l.inicio, d))
  .reduce((a, l) => a + ts.minutos(l), 0)
const totalDaLinha = (tarefa: number) => daSemana.value.filter(l => (l.tarefa ?? SEM) === tarefa).reduce((a, l) => a + ts.minutos(l), 0)
const totalDoDia = (d: Date) => daSemana.value.filter(l => mesmoDia(l.inicio, d)).reduce((a, l) => a + ts.minutos(l), 0)
const totalDaSemana = computed(() => daSemana.value.reduce((a, l) => a + ts.minutos(l), 0))
const rodandoNa = (tarefa: number) => {
  const x = ts.timerDe(props.quem)
  return !!x && (x.tarefa ?? SEM) === tarefa
}

/* ---------- edição da célula ---------- */
const rascunho = ref<Record<string, string>>({})
const focada = ref<{ chave: string, tarefa: number, dia: Date } | null>(null)
const chave = (tarefa: number, d: Date) => `${tarefa}-${d.getDate()}`

function aoFocar(tarefa: number, d: Date) {
  const k = chave(tarefa, d)
  const v = celula(tarefa, d)
  rascunho.value[k] = v ? duracao(v) : ''
  focada.value = { chave: k, tarefa, dia: d }
}
const diferencaFocada = computed(() => {
  const f = focada.value
  if (!f) return 0
  const novo = rascunho.value[f.chave]?.trim() ? lerDuracao(rascunho.value[f.chave]!) : 0
  return novo === null ? 0 : novo - celula(f.tarefa, f.dia)
})

const expandidas = ref<number[]>([])
function aoSair(tarefa: number, d: Date) {
  const k = chave(tarefa, d)
  const texto = rascunho.value[k] ?? ''
  focada.value = null
  delete rascunho.value[k]
  const novo = texto.trim() ? lerDuracao(texto) : 0
  if (novo === null) return
  const diff = novo - celula(tarefa, d)
  if (Math.abs(diff) < 0.5) return
  if (diff < 0) {
    if (!expandidas.value.includes(tarefa)) expandidas.value = [...expandidas.value, tarefa]
    toast.add({ icon: 'i-lucide-info', color: 'warning', title: t.value.timesheet.celulaMenor })
    return
  }
  // O lançamento novo começa onde o último do dia terminou (ou às 9:00) e não passa de agora.
  const doDia = daSemana.value.filter(l => mesmoDia(l.inicio, d)).sort((a, b) => b.fim.getTime() - a.fim.getTime())
  let inicio = doDia[0]?.fim ?? new Date(d.getFullYear(), d.getMonth(), d.getDate(), 9, 0)
  let fim = new Date(inicio.getTime() + diff * 60000)
  if (mesmoDia(d, hoje.value) && fim > hoje.value) { fim = hoje.value; inicio = new Date(fim.getTime() - diff * 60000) }
  ts.registrar({ quem: props.quem, tarefa: tarefa === SEM ? null : tarefa, inicio, fim, nota: '', faturavel: false })
}

/* ---------- linhas ---------- */
const opcoesDeTarefa = computed(() => ts.tarefas.value
  .filter(x => !linhas.value.includes(x.id) && (ts.ehOwner.value || ts.participa(x, props.quem)))
  .map(x => ({ value: x.id, label: x.name })))
const novaLinha = ref<number | undefined>()
watch(novaLinha, (v) => { if (v) { extras.value = [...extras.value, v]; novaLinha.value = undefined } })

function minhasAbertas() {
  extras.value = [...new Set([...extras.value, ...ts.tarefas.value.filter(x => x.status !== 'completed' && ts.participa(x, props.quem)).map(x => x.id)])]
}
function repetirSemanaPassada() {
  const ini = somarDias(props.segunda, -7)
  const ids = ts.lancamentos.value.filter(l => l.quem === props.quem && l.inicio >= ini && l.inicio < props.segunda && l.tarefa).map(l => l.tarefa!)
  extras.value = [...new Set([...extras.value, ...ids])]
}

function excluirLinha(tarefa: number) {
  const removidos = daSemana.value.filter(l => (l.tarefa ?? SEM) === tarefa)
  const ids = new Set(removidos.map(l => l.id))
  ts.lancamentos.value = ts.lancamentos.value.filter(l => !ids.has(l.id))
  extras.value = extras.value.filter(x => x !== tarefa)
  toast.add({
    icon: 'i-lucide-trash-2', title: t.value.toasts.linhaExcluida(removidos.length),
    actions: [{ label: t.value.geral.desfazer, color: 'neutral', variant: 'outline', onClick: () => { ts.lancamentos.value = [...ts.lancamentos.value, ...removidos] } }],
  })
}
const acoesDaLinha = (tarefa: number) => [[
  { label: t.value.timesheet.excluirLinha, icon: 'i-lucide-trash-2', color: 'error' as const, disabled: !totalDaLinha(tarefa), onSelect: () => excluirLinha(tarefa) },
]]

/* ---------- menu do lançamento ---------- */
const formatoDia = computed(() => new Intl.DateTimeFormat(t.value.locale, { weekday: 'short', day: '2-digit', month: '2-digit' }))
const formatoHora = computed(() => new Intl.DateTimeFormat(t.value.locale, { hour: '2-digit', minute: '2-digit' }))
function acoesDoLancamento(id: number) {
  const l = ts.lancamentos.value.find(x => x.id === id)!
  return [[
    {
      label: t.value.timesheet.menu.alterarData, icon: 'i-lucide-calendar',
      children: todosOsDias.value.filter(d => !futuro(d) && !mesmoDia(d, l.inicio)).map(d => ({
        label: formatoDia.value.format(d),
        onSelect: () => {
          const desloc = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - new Date(l.inicio.getFullYear(), l.inicio.getMonth(), l.inicio.getDate()).getTime()
          ts.atualizar(l.id, { inicio: new Date(l.inicio.getTime() + desloc), fim: new Date(l.fim.getTime() + desloc) })
          toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.salvo })
        },
      })),
    },
    {
      label: t.value.timesheet.menu.moverTarefa, icon: 'i-lucide-move-right',
      children: ts.tarefas.value.filter(x => x.id !== l.tarefa && (ts.ehOwner.value || ts.participa(x, props.quem))).map(x => ({
        label: x.name,
        onSelect: () => { ts.atualizar(l.id, { tarefa: x.id }); toast.add({ icon: 'i-lucide-circle-check', color: 'success', title: t.value.toasts.movido(x.name) }) },
      })),
    },
    { label: t.value.timesheet.menu.removerTarefa, icon: 'i-lucide-unlink', disabled: !l.tarefa, onSelect: () => ts.atualizar(l.id, { tarefa: null }) },
  ], [
    { label: t.value.timesheet.menu.excluir, icon: 'i-lucide-trash-2', color: 'error' as const, onSelect: () => ts.excluir(l.id) },
  ]]
}

/* ---------- resumo e meta ---------- */
const faturavelDaSemana = computed(() => daSemana.value.filter(l => l.faturavel).reduce((a, l) => a + ts.minutos(l), 0))
const metaDaSemana = computed(() => todosOsDias.value.reduce((a, d) => a + ts.jornadaNoDia(props.quem, d), 0))
const comJornada = computed(() => ts.faseAte('fase3'))
function corDaMeta(v: number, meta: number) {
  if (!meta) return v ? 'warning' as const : 'neutral' as const
  return v > meta ? 'warning' as const : v >= meta ? 'success' as const : 'primary' as const
}
const lancamentosDaLinha = (tarefa: number) => daSemana.value
  .filter(x => (x.tarefa ?? SEM) === tarefa)
  .sort((a, b) => a.inicio.getTime() - b.inicio.getTime())
/** Linha de apoio sob o nome: status e item ligado (ou "Spaceflow"). */
function apoio(tarefa: number) {
  const x = ts.tarefaPorId(tarefa)
  if (!x) return ''
  return [t.value.status[x.status as keyof typeof t.value.status], x.itemNome ?? (x.node_execution ? 'Spaceflow' : '')].filter(Boolean).join(' · ')
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <!-- Resumo da semana -->
    <div class="grid gap-3" :class="comJornada ? 'sm:grid-cols-3' : 'sm:grid-cols-2'">
      <div class="rounded-lg border border-default px-4 py-3">
        <p class="text-xs text-muted">{{ t.timesheet.resumoSemana }}</p>
        <p class="mt-0.5 text-xl font-semibold tabular-nums text-highlighted">{{ duracao(totalDaSemana) }}</p>
      </div>
      <div class="rounded-lg border border-default px-4 py-3">
        <p class="flex items-center gap-1 text-xs text-muted"><UIcon name="i-lucide-circle-dollar-sign" class="size-3.5 text-success" />{{ t.timesheet.resumoFaturavel }}</p>
        <p class="mt-0.5 text-xl font-semibold tabular-nums text-highlighted">{{ duracao(faturavelDaSemana) }}</p>
      </div>
      <div v-if="comJornada" class="rounded-lg border border-default px-4 py-3">
        <p class="text-xs text-muted">{{ t.timesheet.resumoJornada }}</p>
        <p class="mt-0.5 text-xl font-semibold tabular-nums text-highlighted">
          {{ duracao(totalDaSemana) }} <span class="text-sm font-normal text-muted">/ {{ duracao(metaDaSemana) }}</span>
        </p>
        <UProgress :model-value="Math.min(totalDaSemana, metaDaSemana)" :max="metaDaSemana || 1" :color="corDaMeta(totalDaSemana, metaDaSemana)" size="2xs" class="mt-2" />
      </div>
    </div>

    <div class="overflow-x-auto rounded-lg border border-default">
      <table class="w-full min-w-[50rem] table-fixed text-sm">
        <colgroup>
          <col class="w-[34%]">
          <col v-for="d in dias" :key="d.getTime()">
          <col class="w-24">
          <col class="w-10">
        </colgroup>
        <thead>
          <tr class="border-b border-default text-xs text-muted">
            <th class="px-4 py-2.5 text-left font-medium">{{ t.timesheet.tarefa }}</th>
            <th v-for="d in dias" :key="d.getTime()" class="px-1 py-2.5 text-center font-medium" :class="futuro(d) ? 'text-dimmed' : ''">
              <span class="inline-flex items-baseline gap-1 rounded-full px-2 py-0.5" :class="mesmoDia(d, hoje) ? 'bg-primary/15 text-primary' : ''">
                <span class="uppercase">{{ t.dias[(d.getDay() + 6) % 7] }}</span>
                <span class="font-semibold">{{ d.getDate() }}</span>
              </span>
            </th>
            <th class="px-4 py-2.5 text-right font-medium">{{ t.timesheet.total }}</th>
            <th />
          </tr>
        </thead>
        <tbody class="divide-y divide-default">
          <template v-for="(tarefa, i) in linhas" :key="tarefa">
            <tr class="group animate-[entrada_.2s_ease-out_both] transition-colors hover:bg-elevated/40" :style="{ animationDelay: `${i * 25}ms` }">
              <td class="px-4 py-2">
                <button
                  type="button"
                  class="flex w-full min-w-0 items-start gap-2 text-left"
                  :aria-expanded="expandidas.includes(tarefa)"
                  @click="expandidas = expandidas.includes(tarefa) ? expandidas.filter(x => x !== tarefa) : [...expandidas, tarefa]"
                >
                  <UIcon
                    name="i-lucide-chevron-right"
                    class="mt-0.5 size-4 shrink-0 text-muted transition-transform duration-200"
                    :class="expandidas.includes(tarefa) ? 'rotate-90' : ''"
                  />
                  <span class="min-w-0 flex-1">
                    <span class="flex min-w-0 items-center gap-1.5">
                      <span class="truncate" :class="tarefa === SEM ? 'italic text-muted' : 'font-medium text-highlighted'">{{ tarefa === SEM ? t.geral.semTarefa : ts.nomeDaTarefa(tarefa) }}</span>
                      <span v-if="rodandoNa(tarefa)" class="size-1.5 shrink-0 animate-[pulso-suave_1.6s_ease-in-out_infinite] rounded-full bg-primary" :aria-label="t.timesheet.rodandoAgora" />
                    </span>
                    <span v-if="tarefa !== SEM" class="mt-0.5 flex items-center gap-1 truncate text-xs text-muted">
                      <UIcon v-if="ts.tarefaPorId(tarefa)?.status === 'completed'" name="i-lucide-circle-check" class="size-3 shrink-0 text-success" />
                      {{ apoio(tarefa) }}
                    </span>
                  </span>
                </button>
              </td>
              <td v-for="d in dias" :key="d.getTime()" class="px-1.5 py-2 text-center">
                <span v-if="travada || futuro(d)" class="block py-1.5 tabular-nums" :class="celula(tarefa, d) ? 'text-highlighted' : ''">
                  {{ celula(tarefa, d) ? duracao(celula(tarefa, d)) : '' }}
                </span>
                <input
                  v-else
                  :value="rascunho[chave(tarefa, d)] ?? (celula(tarefa, d) ? duracao(celula(tarefa, d)) : '')"
                  class="h-8 w-full rounded-md border border-transparent text-center tabular-nums text-highlighted outline-none transition-colors placeholder:text-transparent hover:border-default hover:placeholder:text-dimmed focus:border-primary focus:bg-default focus:placeholder:text-transparent"
                  :class="celula(tarefa, d) ? 'bg-elevated/70 font-medium' : 'bg-transparent group-hover:bg-elevated/40'"
                  placeholder="+"
                  :aria-label="`${tarefa === SEM ? t.geral.semTarefa : ts.nomeDaTarefa(tarefa)}, ${formatoDia.format(d)}`"
                  @focus="aoFocar(tarefa, d)"
                  @input="(e) => (rascunho[chave(tarefa, d)] = (e.target as HTMLInputElement).value)"
                  @blur="aoSair(tarefa, d)"
                  @keydown.enter="(e) => (e.target as HTMLInputElement).blur()"
                >
              </td>
              <td class="whitespace-nowrap px-4 py-2 text-right font-semibold tabular-nums text-highlighted">{{ duracao(totalDaLinha(tarefa)) }}</td>
              <td class="pr-2 text-right">
                <UDropdownMenu v-if="!travada" :items="acoesDaLinha(tarefa)" :content="{ align: 'end' }">
                  <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.timesheet.linhaAcoes" class="opacity-60 group-hover:opacity-100" />
                </UDropdownMenu>
              </td>
            </tr>

            <!-- Lançamentos da linha: a duração fica na coluna do dia dele -->
            <template v-if="expandidas.includes(tarefa)">
              <tr v-if="!lancamentosDaLinha(tarefa).length" class="bg-elevated/20">
                <td :colspan="dias.length + 3" class="py-2 pl-10 text-xs text-muted">{{ t.campo.nenhum }}</td>
              </tr>
              <tr v-for="l in lancamentosDaLinha(tarefa)" :key="l.id" class="animate-[entrada_.2s_ease-out] bg-elevated/20 text-xs">
                <td class="py-1.5 pl-10 pr-4">
                  <span class="flex min-w-0 items-center gap-2">
                    <UIcon :name="l.editado ? 'i-lucide-pencil-line' : l.origem === 'timer' ? 'i-lucide-timer' : 'i-lucide-keyboard'" class="size-3.5 shrink-0 text-muted" :aria-label="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]" />
                    <span class="shrink-0 tabular-nums text-toned">{{ formatoHora.format(l.inicio) }}-{{ formatoHora.format(l.fim) }}</span>
                    <span class="min-w-0 truncate text-muted">{{ l.nota }}</span>
                    <UIcon v-if="l.faturavel" name="i-lucide-circle-dollar-sign" class="size-3.5 shrink-0 text-success" :aria-label="t.form.faturavel" />
                  </span>
                </td>
                <td v-for="d in dias" :key="d.getTime()" class="px-1.5 py-1.5 text-center tabular-nums">
                  <span v-if="mesmoDia(l.inicio, d)" class="text-highlighted">{{ duracao(ts.minutos(l)) }}</span>
                </td>
                <td />
                <td class="pr-2 text-right">
                  <UDropdownMenu v-if="!travada && ts.podeEditar(l)" :items="acoesDoLancamento(l.id)" :content="{ align: 'end' }">
                    <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.campo.acoesDoLancamento" />
                  </UDropdownMenu>
                </td>
              </tr>
            </template>
          </template>

          <tr v-if="!linhas.length">
            <td :colspan="dias.length + 3" class="px-3 py-8">
              <UEmpty
                icon="i-lucide-calendar-range"
                :title="t.timesheet.vazioTitulo"
                :description="t.timesheet.vazioDescricao"
                :actions="travada ? [] : [
                  { label: t.timesheet.minhasTarefas, icon: 'i-lucide-list-plus', color: 'neutral', variant: 'outline', onClick: minhasAbertas },
                  { label: t.timesheet.semanaPassada, icon: 'i-lucide-repeat', color: 'neutral', variant: 'ghost', onClick: repetirSemanaPassada },
                ]"
                size="sm"
              />
            </td>
          </tr>

          <tr v-if="!travada">
            <td :colspan="dias.length + 3" class="px-3 py-1.5">
              <USelectMenu
                v-model="novaLinha"
                :items="opcoesDeTarefa"
                value-key="value"
                size="sm"
                icon="i-lucide-plus"
                variant="ghost"
                :placeholder="t.timesheet.adicionarTarefa"
                :search-input="{ placeholder: t.timesheet.buscarTarefa }"
                class="w-60"
              />
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr class="border-t border-default bg-elevated/40">
            <td class="px-4 py-2.5 text-xs font-medium text-muted">{{ t.timesheet.totalDoDia }}</td>
            <td v-for="d in dias" :key="d.getTime()" class="px-2 py-2.5 text-center">
              <span class="block text-sm font-semibold tabular-nums" :class="totalDoDia(d) ? 'text-highlighted' : 'text-dimmed'">{{ futuro(d) && !totalDoDia(d) ? '' : duracao(totalDoDia(d)) }}</span>
              <UTooltip
                v-if="comJornada && !futuro(d)"
                :text="ts.jornadaNoDia(quem, d) ? t.timesheet.deMeta(duracao(totalDoDia(d)), duracao(ts.jornadaNoDia(quem, d))) : t.timesheet.semMeta"
              >
                <UProgress
                  :model-value="Math.min(totalDoDia(d), ts.jornadaNoDia(quem, d) || totalDoDia(d))"
                  :max="ts.jornadaNoDia(quem, d) || 1"
                  :color="corDaMeta(totalDoDia(d), ts.jornadaNoDia(quem, d))"
                  size="2xs"
                  class="mx-auto mt-1.5 w-12"
                />
              </UTooltip>
            </td>
            <td class="whitespace-nowrap px-4 py-2.5 text-right text-base font-bold tabular-nums text-highlighted">{{ duracao(totalDaSemana) }}</td>
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
    <p class="-mt-2 min-h-4 text-xs text-muted" aria-live="polite">
      <template v-if="diferencaFocada > 0.5">{{ t.timesheet.celulaCria(duracao(diferencaFocada)) }}</template>
      <template v-else-if="diferencaFocada < -0.5"><span class="text-warning">{{ t.timesheet.celulaMenor }}</span></template>
    </p>
  </div>
</template>
