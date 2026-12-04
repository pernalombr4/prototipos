<script setup lang="ts">
/**
 * Timesheet nas tarefas rápidas, rodada 1.
 *
 * O que a tela prova (detalhe no DECISOES.md, "Rodada 1"):
 * 1. MVP: o timer no topo (com ou sem tarefa), o campo "Tempo registrado" na
 *    tarefa, o lançamento digitado, 1 timer por pessoa, a tag de tempo no
 *    cartão e a coluna na tabela pelo construtor de visualizações, a coluna
 *    reservada "Timesheet" na extração e o tempo aberto na tarefa concluída;
 * 2. fase 2: a página Timesheet (meu e da equipe), timer esquecido e aviso de
 *    sobreposição;
 * 3. fase 3: jornada de trabalho, aprovação e configurações; rodada 10: o
 *    envio no ritmo de cada pessoa (diário, semanal, mensal, a cada lançamento
 *    ou intervalo livre), com status por lançamento e conflito de grupos;
 * 4. fase 4 (rodada 12): o tempo no item. Categorias › Contratos com a coluna,
 *    a ordenação e o filtro "Tempo registrado"; o campo no item e o tempo na
 *    pasta Tarefas; a troca de item da tarefa com aviso; e a página Timesheet
 *    agrupada e filtrada pelo item e pelos campos da categoria.
 *
 * O dado é o `mocks.ts`; nada sai do navegador.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import type { Cenario, Fase, Papel } from './estado'
import { EU, useTimesheet } from './estado'
import { categorias } from './mocks'
import { categoriaPorId, useItens } from './itens'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import TelaCategoria from './_TelaCategoria.vue'
import PainelDaTarefa from './_PainelDaTarefa.vue'
import TelaTarefasRapidas from './_TelaTarefasRapidas.vue'
import TelaTimesheet from './_TelaTimesheet.vue'
import TimerDoTopo from './_TimerDoTopo.vue'

definePageMeta({
  titulo: 'Timesheet nas tarefas rápidas',
  descricao: 'Fase 4: tempo no item, com a coluna, o filtro e o campo Tempo registrado em Categorias › Contratos, o tempo na pasta Tarefas do item, a troca de item da tarefa com aviso e o timesheet agrupado e filtrado por item e pelos campos da categoria. Antes: timer no topo e na tarefa, 1 por pessoa, lançamento digitado, tempo como tag do cartão e coluna da tabela, coluna Timesheet na extração, tarefa concluída em modo leitura, página de timesheet por dia, semana, mês, ano ou intervalo, jornada no modelo do ClickUp, aprovação e ritmo de envio em camadas (padrão, grupo e pessoa), envio diário, semanal, mensal, a cada lançamento ou em intervalo livre, status e trava por lançamento, envio complementar, conflito de pessoa em 2 grupos, revisão do envio em tela cheia com a tarefa aberta por cima, pontos para conferir e ajuste apontado na linha ou no pedido de alterações, e Meus envios com contadores, barras por dia e o último passo de cada envio.',
  status: 'em-revisao',
  atualizado: '2026-12-04',
  tela: 'Tarefas Rápidas',
})

const ts = useTimesheet()
const { t } = ts
const it = useItens()

const tarefaAberta = ref<number | null>(null)
/* Rodada 7: a grade do timesheet (e a revisão do aprovador) abre a tarefa pelo nome, por cima da tela. */
provide('abrirTarefa', (id: number) => (tarefaAberta.value = id))
const trilha = computed(() => (ts.tela.value === 'categoria'
  ? [t.value.casca.itens.categorias!, categoriaPorId(it.categoriaAberta.value)?.nome ?? '']
  : [t.value.casca.itens.tarefas!, ts.tela.value === 'timesheet' ? t.value.casca.itens.timesheet! : t.value.casca.itens.rapidas!]))
watch(() => ts.fase.value, (f) => {
  if (f === 'mvp' && ts.tela.value === 'timesheet') ts.tela.value = 'tarefas'
  if (f !== 'fase4' && ts.tela.value === 'categoria') ts.tela.value = 'tarefas'
  if (f !== 'fase4') it.limparFiltros()
})

/* ------------------------------------------------------------------ *
 * ANDAIME: papel, fase, cenário e o modo da concluída não são          *
 * proposta. Existem para percorrer o que a tela precisa ter.           *
 * ------------------------------------------------------------------ */
const papeis: { valor: Papel, rotulo: string }[] = [
  { valor: 'owner', rotulo: 'Owner' },
  { valor: 'comPermissao', rotulo: 'Cargo com as permissões novas' },
  { valor: 'membro', rotulo: 'Membro sem as permissões' },
  { valor: 'leitor', rotulo: 'Leitor (viewer)' },
]
const fases: { valor: Fase, rotulo: string }[] = [
  { valor: 'mvp', rotulo: 'MVP' },
  { valor: 'fase2', rotulo: 'Fase 2' },
  { valor: 'fase3', rotulo: 'Fase 3' },
  { valor: 'fase4', rotulo: 'Fase 4' },
]
const cenarios: { valor: Cenario, rotulo: string }[] = [
  { valor: 'normal', rotulo: 'Normal' },
  { valor: 'esquecido', rotulo: 'Timer esquecido desde ontem' },
]
// Leitor não tem timer: ao trocar o papel para leitor, o timer de "você" é gravado.
watch(() => ts.papel.value, (p) => { if (p === 'leitor' && ts.timerDe(EU)) ts.parar(EU) })
/** Atalhos para os casos que a tela precisa mostrar, sem procurar no quadro. */
const exemplosBase: { valor: number | string, rotulo: string }[] = [
  { valor: 102, rotulo: 'Sem nenhum tempo registrado' },
  { valor: 101, rotulo: 'Com tempo de 2 pessoas' },
  { valor: 105, rotulo: 'Timer de outra pessoa rodando' },
  { valor: 104, rotulo: 'Aprovação pendente' },
  { valor: 107, rotulo: 'Concluída: formulário do Spaceflow' },
  { valor: 108, rotulo: 'Concluída: tarefa manual' },
  { valor: 109, rotulo: 'Tarefa sem vínculo com você' },
]
/* Rodada 12: os exemplos da fase 4. "item:<id>" abre o item na pasta Tarefas. */
const exemplosDaFase4: { valor: number | string, rotulo: string }[] = [
  { valor: 120, rotulo: 'Elaborar contrato em CT-2291 (troca de item)' },
  { valor: 124, rotulo: 'Elaborar contrato em CT-2310, sem tempo' },
  { valor: 'item:5501', rotulo: 'Item CT-2291 na pasta Tarefas' },
  { valor: 'item:5525', rotulo: 'Item CT-2310, sem tempo' },
]
const exemplos = computed(() => (ts.faseAte('fase4') ? [...exemplosDaFase4, ...exemplosBase] : exemplosBase))
const exemplo = ref<number | string | undefined>()
watch(exemplo, (v) => {
  if (!v) return
  if (typeof v === 'string') {
    tarefaAberta.value = null
    it.abrirItem(Number(v.slice(5)), 'tarefas')
    return
  }
  ts.tela.value = 'tarefas'
  tarefaAberta.value = v
})
watch(tarefaAberta, (id) => { if (id !== exemplo.value) exemplo.value = undefined })
const cenarioSel = computed({ get: () => ts.cenario.value, set: (c: Cenario) => ts.trocarCenario(c) })
/* Rodada 10: o ritmo de envio de "você" (Bruna), como exceção por pessoa. "Pela regra" tira a exceção. */
const ritmos = [
  { valor: 'regra', rotulo: 'Pela regra do workspace' },
  { valor: 'diario', rotulo: 'Diário' },
  { valor: 'semanal', rotulo: 'Semanal' },
  { valor: 'mensal', rotulo: 'Mensal' },
  { valor: 'lancamento', rotulo: 'A cada lançamento' },
  { valor: 'livre', rotulo: 'Intervalo livre, prazo semanal' },
] as const
type OpcaoDeRitmo = typeof ritmos[number]['valor']
const ritmoSel = computed<OpcaoDeRitmo>({
  get: () => { const r = ts.regrasDeEnvio.value.porPessoa[EU]; return r ? (r.livre ? 'livre' : r.ritmo) : 'regra' },
  set: (v) => {
    const { [EU]: _, ...resto } = ts.regrasDeEnvio.value.porPessoa
    ts.regrasDeEnvio.value = { ...ts.regrasDeEnvio.value, porPessoa: v === 'regra' ? resto : { ...resto, [EU]: v === 'livre' ? { ritmo: 'semanal', livre: true } : { ritmo: v, livre: false } } }
  },
})
</script>

<template>
  <CascaDoEnspace
    :t="t"
    :workspace="t.workspace"
    slug="operacoes-alfa"
    :trilha="trilha"
    :tela="ts.tela.value"
    :com-timesheet="ts.faseAte('fase2')"
    :categorias="ts.faseAte('fase4') ? categorias : []"
    :categoria-ativa="it.categoriaAberta.value"
    @navegar="(x) => (ts.tela.value = x)"
    @categoria="it.abrirCategoria"
  >
    <template #timer>
      <TimerDoTopo @abrir-timesheet="ts.tela.value = 'timesheet'" />
    </template>

    <div class="flex min-h-0 flex-1 flex-col pb-20">
      <TelaTarefasRapidas v-if="ts.tela.value === 'tarefas'" @abrir="(id) => (tarefaAberta = id)" />
      <TelaTimesheet v-else-if="ts.tela.value === 'timesheet'" />
      <TelaCategoria v-else />
    </div>

    <PainelDaTarefa :tarefa-id="tarefaAberta" @fechar="tarefaAberta = null" />

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div data-andaime class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5">
        <span class="flex flex-wrap items-center gap-1.5">
          <span class="mr-0.5 text-xs font-semibold uppercase tracking-wider text-muted">Fase</span>
          <UFieldGroup size="xs">
            <UButton
              v-for="f in fases"
              :key="f.valor"
              :label="f.rotulo"
              :color="ts.fase.value === f.valor ? 'primary' : 'neutral'"
              :variant="ts.fase.value === f.valor ? 'solid' : 'subtle'"
              @click="ts.fase.value = f.valor"
            />
          </UFieldGroup>
        </span>
        <span class="flex flex-wrap items-center gap-1.5">
          <span class="mr-0.5 text-xs font-semibold uppercase tracking-wider text-muted">Papel</span>
          <USelect v-model="ts.papel.value" :items="papeis" value-key="valor" label-key="rotulo" size="xs" class="w-56" />
        </span>
        <span class="flex flex-wrap items-center gap-1.5">
          <span class="mr-0.5 text-xs font-semibold uppercase tracking-wider text-muted">Cenário</span>
          <USelect v-model="cenarioSel" :items="cenarios" value-key="valor" label-key="rotulo" size="xs" class="w-56" />
        </span>
        <span v-if="ts.faseAte('fase3')" class="flex flex-wrap items-center gap-1.5">
          <span class="mr-0.5 text-xs font-semibold uppercase tracking-wider text-muted">Ritmo de submissão</span>
          <USelect v-model="ritmoSel" :items="[...ritmos]" value-key="valor" label-key="rotulo" size="xs" class="w-52" />
        </span>
        <span class="flex flex-wrap items-center gap-1.5">
          <span class="mr-0.5 text-xs font-semibold uppercase tracking-wider text-muted">Abrir exemplo</span>
          <USelect v-model="exemplo" :items="exemplos" value-key="valor" label-key="rotulo" placeholder="Escolha uma tarefa" size="xs" class="w-64" />
        </span>
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/timesheet"
          />
        </span>
      </div>
    </div>
  </CascaDoEnspace>
</template>
