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

const corDoDia = (d: Date) => {
  if (!ts.faseAte('fase3')) return 'text-highlighted'
  const meta = ts.jornadaNoDia(props.quem, d)
  const v = totalDoDia(d)
  if (!meta) return v ? 'text-warning' : 'text-dimmed'
  return v > meta ? 'text-warning' : v >= meta ? 'text-success' : 'text-highlighted'
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="overflow-x-auto rounded-lg border border-default">
      <table class="w-full min-w-[46rem] text-sm">
        <thead>
          <tr class="bg-elevated/50 text-xs text-muted">
            <th class="px-3 py-2 text-left font-medium">{{ t.timesheet.tarefa }}</th>
            <th
              v-for="d in dias"
              :key="d.getTime()"
              class="w-20 px-1 py-2 text-center font-medium"
              :class="mesmoDia(d, hoje) ? 'text-primary' : ''"
            >
              <span class="block uppercase">{{ t.dias[(d.getDay() + 6) % 7] }}</span>
              <span class="block text-[11px] font-normal">{{ d.getDate() }}</span>
            </th>
            <th class="w-24 px-3 py-2 text-right font-medium">{{ t.timesheet.total }}</th>
            <th class="w-8" />
          </tr>
        </thead>
        <tbody>
          <template v-for="(tarefa, i) in linhas" :key="tarefa">
            <tr class="animate-[entrada_.2s_ease-out_both] border-t border-default" :style="{ animationDelay: `${i * 25}ms` }">
              <td class="px-3 py-1.5">
                <button
                  type="button"
                  class="flex w-full min-w-0 items-center gap-1.5 text-left"
                  :aria-expanded="expandidas.includes(tarefa)"
                  @click="expandidas = expandidas.includes(tarefa) ? expandidas.filter(x => x !== tarefa) : [...expandidas, tarefa]"
                >
                  <UIcon :name="expandidas.includes(tarefa) ? 'i-lucide-chevron-down' : 'i-lucide-chevron-right'" class="size-3.5 shrink-0 text-muted" />
                  <span class="min-w-0 truncate" :class="tarefa === SEM ? 'italic text-muted' : 'text-highlighted'">{{ tarefa === SEM ? t.geral.semTarefa : ts.nomeDaTarefa(tarefa) }}</span>
                  <UIcon v-if="ts.tarefaPorId(tarefa)?.status === 'completed'" name="i-lucide-circle-check" class="size-3.5 shrink-0 text-success" :aria-label="t.status.completed" />
                  <span v-if="rodandoNa(tarefa)" class="size-1.5 shrink-0 animate-[pulso-suave_1.6s_ease-in-out_infinite] rounded-full bg-primary" :aria-label="t.timesheet.rodandoAgora" />
                </button>
              </td>
              <td v-for="d in dias" :key="d.getTime()" class="px-1 py-1 text-center" :class="mesmoDia(d, hoje) ? 'bg-primary/5' : ''">
                <span v-if="travada || futuro(d)" class="block py-1 tabular-nums" :class="celula(tarefa, d) ? 'text-highlighted' : 'text-dimmed'">
                  {{ celula(tarefa, d) ? duracao(celula(tarefa, d)) : '-' }}
                </span>
                <input
                  v-else
                  :value="rascunho[chave(tarefa, d)] ?? (celula(tarefa, d) ? duracao(celula(tarefa, d)) : '')"
                  class="w-full rounded-md border border-transparent bg-transparent px-1 py-1 text-center tabular-nums text-highlighted outline-none transition-colors placeholder:text-dimmed hover:border-default focus:border-primary focus:bg-default"
                  placeholder="-"
                  :aria-label="`${tarefa === SEM ? t.geral.semTarefa : ts.nomeDaTarefa(tarefa)}, ${formatoDia.format(d)}`"
                  @focus="aoFocar(tarefa, d)"
                  @input="(e) => (rascunho[chave(tarefa, d)] = (e.target as HTMLInputElement).value)"
                  @blur="aoSair(tarefa, d)"
                  @keydown.enter="(e) => (e.target as HTMLInputElement).blur()"
                >
              </td>
              <td class="whitespace-nowrap px-3 py-1.5 text-right font-semibold tabular-nums text-highlighted">{{ duracao(totalDaLinha(tarefa)) }}</td>
              <td class="pr-1">
                <UDropdownMenu v-if="!travada" :items="acoesDaLinha(tarefa)" :content="{ align: 'end' }">
                  <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.timesheet.linhaAcoes" />
                </UDropdownMenu>
              </td>
            </tr>
            <!-- Lançamentos da linha -->
            <tr v-if="expandidas.includes(tarefa)" class="bg-elevated/30">
              <td :colspan="dias.length + 3" class="px-3 py-2">
                <ul class="flex animate-[entrada_.2s_ease-out] flex-col gap-0.5 pl-5">
                  <li v-if="!daSemana.filter(l => (l.tarefa ?? SEM) === tarefa).length" class="text-xs text-muted">{{ t.campo.nenhum }}</li>
                  <li
                    v-for="l in daSemana.filter(x => (x.tarefa ?? SEM) === tarefa).sort((a, b) => a.inicio.getTime() - b.inicio.getTime())"
                    :key="l.id"
                    class="flex items-center gap-2 rounded-md px-1.5 py-0.5 hover:bg-elevated"
                  >
                    <UIcon :name="l.editado ? 'i-lucide-pencil-line' : l.origem === 'timer' ? 'i-lucide-timer' : 'i-lucide-keyboard'" class="size-3.5 text-muted" :aria-label="l.editado ? t.campo.origem.editado : t.campo.origem[l.origem]" />
                    <span class="w-28 text-xs text-toned">{{ formatoDia.format(l.inicio) }}</span>
                    <span class="w-24 text-xs tabular-nums text-muted">{{ formatoHora.format(l.inicio) }}-{{ formatoHora.format(l.fim) }}</span>
                    <span class="min-w-0 flex-1 truncate text-xs text-muted">{{ l.nota }}</span>
                    <UIcon v-if="l.faturavel" name="i-lucide-circle-dollar-sign" class="size-3.5 text-success" :aria-label="t.form.faturavel" />
                    <span class="w-14 text-right text-xs font-medium tabular-nums text-highlighted">{{ duracao(ts.minutos(l)) }}</span>
                    <UDropdownMenu v-if="!travada && ts.podeEditar(l)" :items="acoesDoLancamento(l.id)" :content="{ align: 'end' }">
                      <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" :aria-label="t.campo.acoesDoLancamento" />
                    </UDropdownMenu>
                    <span v-else class="w-6" />
                  </li>
                </ul>
              </td>
            </tr>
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
        </tbody>
        <tfoot>
          <tr class="border-t border-default bg-elevated/50 text-xs">
            <td class="px-3 py-2">
              <USelectMenu
                v-if="!travada"
                v-model="novaLinha"
                :items="opcoesDeTarefa"
                value-key="value"
                size="xs"
                icon="i-lucide-plus"
                variant="ghost"
                :placeholder="t.timesheet.adicionarTarefa"
                :search-input="{ placeholder: t.timesheet.buscarTarefa }"
                class="w-52"
              />
            </td>
            <td v-for="d in dias" :key="d.getTime()" class="px-1 py-2 text-center">
              <span class="block font-semibold tabular-nums" :class="corDoDia(d)">{{ totalDoDia(d) ? duracao(totalDoDia(d)) : '-' }}</span>
              <span v-if="ts.faseAte('fase3') && ts.jornadaNoDia(quem, d)" class="block text-[11px] text-muted">/ {{ duracao(ts.jornadaNoDia(quem, d)) }}</span>
            </td>
            <td class="whitespace-nowrap px-3 py-2 text-right text-sm font-bold tabular-nums text-highlighted">{{ duracao(totalDaSemana) }}</td>
            <td />
          </tr>
        </tfoot>
      </table>
    </div>
    <p class="min-h-4 text-xs text-muted" aria-live="polite">
      <template v-if="diferencaFocada > 0.5">{{ t.timesheet.celulaCria(duracao(diferencaFocada)) }}</template>
      <template v-else-if="diferencaFocada < -0.5"><span class="text-warning">{{ t.timesheet.celulaMenor }}</span></template>
    </p>
  </div>
</template>
