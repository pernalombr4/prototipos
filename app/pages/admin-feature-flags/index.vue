<script setup lang="ts">
/**
 * Feature flags em 3 níveis no admin (ambiente, workspace e usuário).
 *
 * A demanda: controlar no admin, sem deploy, se uma funcionalidade está desligada, ligada por
 * workspace, em beta ou ligada para todos, partindo da tela de Features como ela é hoje e só
 * acrescentando. Épico em app/pages/timesheet/requisitos/0-feature-flags/.
 *
 * Telas: só as que mudam. Lista de flags (com a gaveta da flag no clique), página da flag e página do
 * workspace (aba Funcionalidades). O resto do admin aparece só no menu e nos rótulos das abas. Tudo em memória: recarregar volta ao começo. A tela vai na URL
 * (?tela=flag&id=11&aba=workspaces) para dar link direto.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDoAdmin from './_CascaDoAdmin.vue'
import ListaDeFlags from './_ListaDeFlags.vue'
import TelaDaFlag from './_TelaDaFlag.vue'
import TelaDoWorkspace from './_TelaDoWorkspace.vue'
import { useFlags } from './estado'
import { textos } from './textos'

definePageMeta({
  titulo: 'Feature flags no admin',
  descricao: 'Ligar uma funcionalidade no ambiente, por workspace ou por usuário, no admin e sem deploy: regras de quem pode mudar a flag, lista de workspaces, porte, histórico, datas do lançamento e saída do código.',
  status: 'em-revisao',
  atualizado: '2026-12-03',
  tela: 'ENSPACE Admin › Product › Features',
})

const t = useTextos(textos)
const { reiniciar: reiniciarDados, flag, chegaDoAdminDeAmbientes } = useFlags()

/* ANDAIME: o valor no ambiente chega do admin de ambientes, que não existe no protótipo. Este botão
 * faz o papel dele na flag aberta, para ver a cadeia, a lista e o histórico reagirem. */
const flagAberta = computed(() => gaveta.value ?? (lugar.value.tela === 'flag' ? lugar.value.id ?? null : null))
const ambienteDaFlagAberta = computed(() => flagAberta.value ? flag(flagAberta.value)?.ambiente : undefined)

type Tela = 'flags' | 'flag' | 'workspace' | 'fora'
interface Lugar { tela: Tela, id?: number, aba?: string, fora?: string }

const lugar = useState<Lugar>('aff-lugar', () => ({ tela: 'flags' }))
const pilha = useState<Lugar[]>('aff-pilha', () => [])
const gaveta = useState<number | null>('aff-gaveta', () => null)
const abaDaGaveta = ref('dados')
const marcarNovo = useState('aff-marcar-novo', () => true)
const estadoLista = useState<'normal' | 'carregando' | 'vazio' | 'erro'>('aff-estado-lista', () => 'normal')
const versao = ref(0)

const router = useRouter()
const route = useRoute()

function ir(destino: Lugar, empilhar = true) {
  if (empilhar) pilha.value.push({ ...lugar.value })
  gaveta.value = null
  lugar.value = destino
  const q: Record<string, string> = { tela: destino.tela }
  if (destino.id) q.id = String(destino.id)
  if (destino.aba) q.aba = destino.aba
  router.replace({ query: q })
}
function voltar() {
  const anterior = pilha.value.pop()
  if (anterior) ir(anterior, false)
}

/* Link direto (?tela=). No site estático a página é gerada sem query: lê da barra de endereço. */
onNuxtReady(() => {
  const q = new URLSearchParams(window.location.search)
  const tela = q.get('tela') as Tela | null
  if (tela && ['flags', 'flag', 'workspace'].includes(tela)) {
    lugar.value = { tela, id: q.get('id') ? Number(q.get('id')) : undefined, aba: q.get('aba') ?? undefined }
  }
})

const aba = computed({
  get: () => lugar.value.aba ?? (lugar.value.tela === 'workspace' ? 'funcionalidades' : 'dados'),
  set: (v: string) => {
    lugar.value = { ...lugar.value, aba: v }
    router.replace({ query: { ...route.query, aba: v } })
  },
})

const ativoNoMenu = computed(() => lugar.value.tela === 'fora' ? lugar.value.fora ?? '' : lugar.value.tela === 'workspace' ? 'Workspaces' : 'Features')
const titulo = computed(() => ({
  flags: t.value.casca.tituloFeatures,
  flag: t.value.casca.tituloFeature,
  workspace: t.value.casca.tituloWorkspace,
  fora: lugar.value.fora ?? '',
})[lugar.value.tela])

function doMenu(rotulo: string) {
  if (rotulo === 'Features') ir({ tela: 'flags' })
  else ir({ tela: 'fora', fora: rotulo })
}

function abrirNaGaveta(id: number) {
  abaDaGaveta.value = 'dados'
  gaveta.value = id
}

/* ------------------------------------------------------------------ *
 * ANDAIME. Não é proposta.                                            *
 * ------------------------------------------------------------------ */
const atalhos = computed(() => [
  { chave: 'lista', rotulo: t.value.andaime.atalhos.lista, icone: 'i-lucide-list', destino: { tela: 'flags' } as Lugar },
  { chave: 'timesheet', rotulo: t.value.andaime.atalhos.timesheet, icone: 'i-lucide-clock', destino: { tela: 'flag', id: 11, aba: 'dados' } as Lugar },
  { chave: 'ambos', rotulo: t.value.andaime.atalhos.ambos, icone: 'i-lucide-layers', destino: { tela: 'flag', id: 2, aba: 'dados' } as Lugar },
  { chave: 'desligada', rotulo: t.value.andaime.atalhos.desligada, icone: 'i-lucide-power-off', destino: { tela: 'flag', id: 5, aba: 'workspaces' } as Lugar },
  { chave: 'workspace', rotulo: t.value.andaime.atalhos.workspace, icone: 'i-lucide-building-2', destino: { tela: 'workspace', id: 2, aba: 'funcionalidades' } as Lugar },
])
function atalhoAtivo(d: Lugar) {
  return lugar.value.tela === d.tela && (d.id === undefined || lugar.value.id === d.id)
}

function reiniciar() {
  reiniciarDados()
  versao.value++
}
</script>

<template>
  <div>
    <CascaDoAdmin :t="t" :ativo="ativoNoMenu" :titulo="titulo" :pode-voltar="pilha.length > 0" @navegar="doMenu" @voltar="voltar">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        leave-active-class="transition duration-100"
        leave-to-class="opacity-0"
      >
        <ListaDeFlags
          v-if="lugar.tela === 'flags'"
          :key="`flags-${versao}`"
          :t="t"
          :marcar-novo="marcarNovo"
          :estado-lista="estadoLista"
          @abrir="abrirNaGaveta"
          @ir-para="(id) => ir({ tela: 'flag', id })"
        />
        <TelaDaFlag
          v-else-if="lugar.tela === 'flag' && lugar.id"
          :key="`flag-${lugar.id}-${versao}`"
          v-model:aba="aba"
          :t="t"
          :flag-id="lugar.id"
          :marcar-novo="marcarNovo"
          @abrir-workspace="(id) => ir({ tela: 'workspace', id, aba: 'funcionalidades' })"
        />
        <TelaDoWorkspace
          v-else-if="lugar.tela === 'workspace' && lugar.id"
          :key="`workspace-${lugar.id}-${versao}`"
          v-model:aba="aba"
          :t="t"
          :workspace-id="lugar.id"
          :marcar-novo="marcarNovo"
          @abrir-flag="(id) => ir({ tela: 'flag', id, aba: 'workspaces' })"
        />
        <div v-else key="fora" class="p-6">
          <UEmpty icon="i-lucide-panel-top-dashed" :title="t.casca.foraTitulo" :description="t.casca.foraTexto" variant="naked" class="py-24" />
        </div>
      </Transition>
    </CascaDoAdmin>

    <!-- Gaveta da flag, como no clique da linha hoje (SharedResizableDrawer, 700 px, barra recolhida) -->
    <USlideover
      :open="gaveta !== null"
      side="right"
      :title="t.tabela.detalhes"
      :ui="{ content: 'w-full sm:max-w-[700px] rounded-l-xl', header: 'sr-only', body: 'p-0 sm:p-0' }"
      @update:open="(v) => { if (!v) gaveta = null }"
    >
      <template #body>
        <TelaDaFlag
          v-if="gaveta !== null"
          :key="`gaveta-${gaveta}-${versao}`"
          v-model:aba="abaDaGaveta"
          :t="t"
          :flag-id="gaveta"
          :marcar-novo="marcarNovo"
          recolhida
          @abrir-workspace="(id) => ir({ tela: 'workspace', id, aba: 'funcionalidades' })"
        />
      </template>
    </USlideover>

    <!-- Andaime -->
    <div data-andaime class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-1.5 px-4 py-2.5">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.irPara }}</span>
        <UButton
          v-for="a in atalhos"
          :key="a.chave"
          :label="a.rotulo"
          :icon="a.icone"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="atalhoAtivo(a.destino) ? 'primary' : 'neutral'"
          :variant="atalhoAtivo(a.destino) ? 'solid' : 'outline'"
          @click="ir({ ...a.destino })"
        />
        <span class="mx-1 h-5 w-px bg-accented" />
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.estadoLista }}</span>
        <UFieldGroup size="xs">
          <UButton
            v-for="e in (['normal', 'carregando', 'vazio', 'erro'] as const)"
            :key="e"
            :label="t.andaime.estados[e]"
            size="xs"
            :color="estadoLista === e ? 'primary' : 'neutral'"
            :variant="estadoLista === e ? 'solid' : 'outline'"
            @click="estadoLista = e; if (lugar.tela !== 'flags') ir({ tela: 'flags' })"
          />
        </UFieldGroup>
        <span class="mx-1 h-5 w-px bg-accented" />
        <USwitch v-model="marcarNovo" :label="t.andaime.marcarNovo" size="sm" :ui="{ label: 'text-xs' }" />
        <UButton :label="t.andaime.reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <UButton
          v-if="flagAberta"
          :label="t.andaime.simular(!ambienteDaFlagAberta)"
          icon="i-lucide-server"
          size="xs"
          color="neutral"
          variant="outline"
          @click="chegaDoAdminDeAmbientes(flagAberta, !ambienteDaFlagAberta)"
        />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.porTras }}</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/admin-feature-flags"
          />
        </span>
      </div>
    </div>
  </div>
</template>
