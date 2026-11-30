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
 * 3. fase 3: jornada de trabalho, aprovação da semana e configurações.
 *
 * O dado é o `mocks.ts`; nada sai do navegador.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import type { Cenario, Fase, Papel } from './estado'
import { EU, useTimesheet } from './estado'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import PainelDaTarefa from './_PainelDaTarefa.vue'
import TelaTarefasRapidas from './_TelaTarefasRapidas.vue'
import TelaTimesheet from './_TelaTimesheet.vue'
import TimerDoTopo from './_TimerDoTopo.vue'

definePageMeta({
  titulo: 'Timesheet nas tarefas rápidas',
  descricao: 'Timer no topo e na tarefa, 1 por pessoa, lançamento digitado, tempo como tag do cartão e coluna da tabela, coluna Timesheet na extração, tarefa concluída em modo leitura, página de timesheet por dia, semana, mês, ano ou intervalo, jornada no modelo do ClickUp, aprovação em camadas (padrão, grupo e pessoa) e revisão da semana em tela cheia com a tarefa aberta por cima, pontos para conferir e ajuste apontado na linha ou no pedido de alterações, e Meus envios com contadores, barras por dia e o último passo da semana.',
  status: 'em-revisao',
  atualizado: '2026-11-30',
  tela: 'Tarefas Rápidas',
})

const ts = useTimesheet()
const { t } = ts

const tarefaAberta = ref<number | null>(null)
/* Rodada 7: a grade do timesheet (e a revisão do aprovador) abre a tarefa pelo nome, por cima da tela. */
provide('abrirTarefa', (id: number) => (tarefaAberta.value = id))
const trilha = computed(() => [t.value.casca.itens.tarefas!, ts.tela.value === 'timesheet' ? t.value.casca.itens.timesheet! : t.value.casca.itens.rapidas!])
watch(() => ts.fase.value, (f) => { if (f === 'mvp' && ts.tela.value === 'timesheet') ts.tela.value = 'tarefas' })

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
]
const cenarios: { valor: Cenario, rotulo: string }[] = [
  { valor: 'normal', rotulo: 'Normal' },
  { valor: 'esquecido', rotulo: 'Timer esquecido desde ontem' },
]
// Leitor não tem timer: ao trocar o papel para leitor, o timer de "você" é gravado.
watch(() => ts.papel.value, (p) => { if (p === 'leitor' && ts.timerDe(EU)) ts.parar(EU) })
/** Atalhos para os casos que a tela precisa mostrar, sem procurar no quadro. */
const exemplos = [
  { valor: 102, rotulo: 'Sem nenhum tempo registrado' },
  { valor: 101, rotulo: 'Com tempo de 2 pessoas' },
  { valor: 105, rotulo: 'Timer de outra pessoa rodando' },
  { valor: 104, rotulo: 'Aprovação pendente' },
  { valor: 107, rotulo: 'Concluída: formulário do Spaceflow' },
  { valor: 108, rotulo: 'Concluída: tarefa manual' },
  { valor: 109, rotulo: 'Tarefa sem vínculo com você' },
]
const exemplo = ref<number | undefined>()
watch(exemplo, (id) => {
  if (!id) return
  ts.tela.value = 'tarefas'
  tarefaAberta.value = id
})
watch(tarefaAberta, (id) => { if (id !== exemplo.value) exemplo.value = undefined })
const cenarioSel = computed({ get: () => ts.cenario.value, set: (c: Cenario) => ts.trocarCenario(c) })
</script>

<template>
  <CascaDoEnspace
    :t="t"
    :workspace="t.workspace"
    slug="operacoes-alfa"
    :trilha="trilha"
    :tela="ts.tela.value"
    :com-timesheet="ts.faseAte('fase2')"
    @navegar="(x) => (ts.tela.value = x)"
  >
    <template #timer>
      <TimerDoTopo @abrir-timesheet="ts.tela.value = 'timesheet'" />
    </template>

    <div class="flex min-h-0 flex-1 flex-col pb-20">
      <TelaTarefasRapidas v-if="ts.tela.value === 'tarefas'" @abrir="(id) => (tarefaAberta = id)" />
      <TelaTimesheet v-else />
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
        <span class="flex flex-wrap items-center gap-1.5">
          <span class="mr-0.5 text-xs font-semibold uppercase tracking-wider text-muted">Abrir exemplo</span>
          <USelect v-model="exemplo" :items="exemplos" value-key="valor" label-key="rotulo" placeholder="Escolha uma tarefa" size="xs" class="w-60" />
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
