<script setup lang="ts">
/**
 * Créditos de IA no admin: 2 propostas na mesma casca.
 *
 * 1. Carteira com uso ilimitado: o modo de uso na carteira (Créditos limitados ou Uso ilimitado).
 * 2. Renovação dos créditos de IA pelo plano: a aba Plano do workspace, com a assinatura e as cotas do
 *    período, a troca de plano, as cotas nos Detalhes da Assinatura e a renovação manual das vencidas.
 *
 * Telas: só as que mudam. O resto do admin aparece só no menu. Tudo em memória: recarregar volta ao
 * começo. A tela vai na URL (?tela=carteira&id=1418) para dar link direto.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDoAdmin from './_CascaDoAdmin.vue'
import ListaDeCarteiras from './_ListaDeCarteiras.vue'
import TelaDaCarteira from './_TelaDaCarteira.vue'
import TelaDoWorkspace from './_TelaDoWorkspace.vue'
import Assinaturas from './_Assinaturas.vue'
import TelaDaAssinatura from './_TelaDaAssinatura.vue'
import { useCreditos } from './estado'
import { textos } from './textos'

definePageMeta({
  titulo: 'Créditos de IA no admin',
  descricao: 'Carteira com uso ilimitado e a renovação mensal dos créditos de IA pela cota do plano: aba Plano no workspace, cotas do período e troca de plano.',
  status: 'em-revisao',
  atualizado: '2026-12-09',
  tela: 'ENSPACE Admin › Financeiro › Wallets e Workspaces',
})

const t = useTextos(textos)
const { reiniciar: reiniciarDados, planosLigados } = useCreditos()

type Tela = 'carteiras' | 'carteira' | 'workspace' | 'assinaturas' | 'assinatura' | 'fora'
interface Lugar { tela: Tela, id?: number, aba?: string, fora?: string }

const lugar = useState<Lugar>('cia-lugar', () => ({ tela: 'carteiras' }))
const pilha = useState<Lugar[]>('cia-pilha', () => [])
const estadoCotas = useState<'normal' | 'carregando' | 'erro'>('cia-estado-cotas', () => 'normal')
const versao = ref(0)
const router = useRouter()

function ir(destino: Lugar, empilhar = true) {
  if (empilhar) pilha.value.push({ ...lugar.value })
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

onNuxtReady(() => {
  const q = new URLSearchParams(window.location.search)
  const tela = q.get('tela') as Tela | null
  if (tela && ['carteiras', 'carteira', 'workspace', 'assinaturas', 'assinatura'].includes(tela))
    lugar.value = { tela, id: q.get('id') ? Number(q.get('id')) : undefined, aba: q.get('aba') ?? undefined }
})

const aba = computed({
  get: () => lugar.value.aba ?? 'data',
  set: (v: string) => {
    lugar.value = { ...lugar.value, aba: v }
    router.replace({ query: { tela: lugar.value.tela, ...(lugar.value.id ? { id: String(lugar.value.id) } : {}), aba: v } })
  },
})

const ativoNoMenu = computed(() => ({
  carteiras: 'Wallets', carteira: 'Wallets', workspace: 'Workspaces', assinaturas: 'Assinaturas', assinatura: 'Assinaturas', fora: lugar.value.fora ?? '',
})[lugar.value.tela])
const titulo = computed(() => {
  const x = t.value.casca.titulos
  return ({ carteiras: x.carteiras, carteira: x.carteira, workspace: x.workspace, assinaturas: x.assinaturas, assinatura: x.assinatura, fora: lugar.value.fora ?? '' })[lugar.value.tela]
})

function doMenu(rotulo: string) {
  if (rotulo === 'Wallets') ir({ tela: 'carteiras' })
  else if (rotulo === 'Assinaturas') ir({ tela: 'assinaturas' })
  else ir({ tela: 'fora', fora: rotulo })
}

/* ANDAIME. Não é proposta. */
const atalhos = computed(() => {
  const a = t.value.andaime.atalhos
  return [
    { chave: 'carteiras', rotulo: a.carteiras, icone: 'i-lucide-wallet', destino: { tela: 'carteiras' } as Lugar },
    { chave: 'ilimitada', rotulo: a.ilimitada, icone: 'i-lucide-infinity', destino: { tela: 'carteira', id: 1418, aba: 'data' } as Lugar },
    { chave: 'semSaldo', rotulo: a.semSaldo, icone: 'i-lucide-wallet-minimal', destino: { tela: 'carteira', id: 1415, aba: 'data' } as Lugar },
    { chave: 'wsPlano', rotulo: a.wsPlano, icone: 'i-lucide-package', destino: { tela: 'workspace', id: 3, aba: 'plano' } as Lugar },
    { chave: 'wsExcedente', rotulo: a.wsExcedente, icone: 'i-lucide-trending-up', destino: { tela: 'workspace', id: 4, aba: 'plano' } as Lugar },
    { chave: 'wsSemPlano', rotulo: a.wsSemPlano, icone: 'i-lucide-package-open', destino: { tela: 'workspace', id: 1, aba: 'plano' } as Lugar },
    { chave: 'assinaturas', rotulo: a.assinaturas, icone: 'i-lucide-credit-card', destino: { tela: 'assinaturas' } as Lugar },
  ]
})
const atalhoAtivo = (d: Lugar) => lugar.value.tela === d.tela && (d.id === undefined || lugar.value.id === d.id)

function tentarDeNovo() {
  estadoCotas.value = 'carregando'
  setTimeout(() => { estadoCotas.value = 'normal' }, 900)
}
function reiniciar() {
  reiniciarDados()
  estadoCotas.value = 'normal'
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
        <ListaDeCarteiras v-if="lugar.tela === 'carteiras'" :key="`carteiras-${versao}`" :t="t" @abrir="(id) => ir({ tela: 'carteira', id, aba: 'data' })" />
        <TelaDaCarteira
          v-else-if="lugar.tela === 'carteira' && lugar.id"
          :key="`carteira-${lugar.id}-${versao}`"
          v-model:aba="aba"
          :t="t"
          :carteira-id="lugar.id"
        />
        <TelaDoWorkspace
          v-else-if="lugar.tela === 'workspace' && lugar.id"
          :key="`workspace-${lugar.id}-${versao}`"
          v-model:aba="aba"
          :t="t"
          :workspace-id="lugar.id"
          :estado-cotas="estadoCotas"
          @abrir-carteira="(id) => ir({ tela: 'carteira', id, aba: 'data' })"
          @tentar-de-novo="tentarDeNovo"
        />
        <Assinaturas v-else-if="lugar.tela === 'assinaturas'" :key="`assinaturas-${versao}`" :t="t" @abrir="(id) => ir({ tela: 'assinatura', id })" />
        <TelaDaAssinatura
          v-else-if="lugar.tela === 'assinatura' && lugar.id"
          :key="`assinatura-${lugar.id}-${versao}`"
          :t="t"
          :assinatura-id="lugar.id"
          :estado-cotas="estadoCotas"
          @abrir-workspace="(id) => ir({ tela: 'workspace', id, aba: 'plano' })"
          @tentar-de-novo="tentarDeNovo"
        />
        <div v-else key="fora" class="p-6">
          <UEmpty icon="i-lucide-panel-top-dashed" :title="t.casca.foraTitulo" :description="t.casca.foraTexto" variant="naked" class="py-24" />
        </div>
      </Transition>
    </CascaDoAdmin>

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
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.planos }}</span>
        <UFieldGroup size="xs">
          <UButton :label="t.andaime.ligados" size="xs" :color="planosLigados ? 'primary' : 'neutral'" :variant="planosLigados ? 'solid' : 'outline'" @click="planosLigados = true" />
          <UButton :label="t.andaime.desligados" size="xs" :color="!planosLigados ? 'primary' : 'neutral'" :variant="!planosLigados ? 'solid' : 'outline'" @click="planosLigados = false" />
        </UFieldGroup>
        <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.cotas }}</span>
        <UFieldGroup size="xs">
          <UButton
            v-for="e in (['normal', 'carregando', 'erro'] as const)"
            :key="e"
            :label="t.andaime.estados[e]"
            size="xs"
            :color="estadoCotas === e ? 'primary' : 'neutral'"
            :variant="estadoCotas === e ? 'solid' : 'outline'"
            @click="estadoCotas = e"
          />
        </UFieldGroup>
        <UButton :label="t.andaime.reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.porTras }}</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/creditos-de-ia-no-admin"
          />
        </span>
      </div>
    </div>
  </div>
</template>
