<script setup lang="ts">
/**
 * Conectores no catálogo de Apps, rodada 1.
 *
 * O card do ENSPACE pede 4 cartões novos (ENCOURT, HubSpot, QuickBooks e
 * Salesforce) na tela Configurações › Integrações › Apps, com a mesma estética
 * da tela nova que está no develop. Tudo o que não é dos conectores é cópia do
 * develop de 30/11/2026; a fronteira está no DECISOES.md.
 *
 * O dado é o `mocks.ts`; nada sai do navegador. O único endereço de fora é o do
 * próprio conector, aberto numa aba nova pelo botão "Abrir conector".
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import { integracoes } from './mocks'
import { textos } from './textos'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import Catalogo from './_Catalogo.vue'
import PaginaDoApp from './_PaginaDoApp.vue'

definePageMeta({
  titulo: 'Conectores no catálogo de Apps',
  descricao: 'ENCOURT, HubSpot, QuickBooks e Salesforce na tela nova de Integrações, categoria Conectores: cartão com "Ver conector" e página do conector com "Abrir conector", que abre o endereço numa aba nova. Mesma estética do develop.',
  status: 'em-revisao',
  atualizado: '2026-11-30',
  tela: 'Configurações › Integrações › Apps',
})

const t = useTextos(textos)
const modo = useColorMode()
const escuro = computed(() => modo.value === 'dark')
const toast = useToast()

/** null = catálogo; slug = página da integração. */
const aberta = ref<string | null>(null)
const integracao = computed(() => integracoes.find(i => i.slug === aberta.value) ?? null)

const estado = ref<'normal' | 'carregando' | 'erro'>('normal')
const emBreve = ref(false)
const soNome = ref(false)

const trilha = computed(() => [
  t.value.trilha.configuracoes,
  t.value.trilha.integracoes,
  integracao.value?.name ?? t.value.trilha.apps,
])

const rolagem = ref<HTMLElement | null>(null)

function abrir(slug: string) {
  aberta.value = slug
  rolagem.value?.scrollTo({ top: 0 })
}

function voltar() {
  aberta.value = null
}

/* Recarregar mostra o esqueleto por 0,9 s, como a 1ª carga do produto. */
async function recarregar(proximo: 'normal' | 'erro' = 'normal') {
  estado.value = 'carregando'
  await new Promise(r => setTimeout(r, 900))
  estado.value = proximo
}

function irParaConectores() {
  aberta.value = null
  estado.value = 'normal'
  /* A troca de tela tem transição: espera a seção existir antes de rolar. */
  let tentativas = 0
  const rolar = () => {
    const alvo = document.getElementById('categoria-conectores')
    if (alvo)
      alvo.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else if (tentativas++ < 20)
      setTimeout(rolar, 50)
  }
  rolar()
}

onMounted(() => recarregar())

const estados = [
  { valor: 'normal', rotulo: 'Carregado' },
  { valor: 'carregando', rotulo: 'Carregando' },
  { valor: 'erro', rotulo: 'Erro' },
] as const
</script>

<template>
  <CascaDoEnspace :t="t" workspace="teste ux 2" slug="teste-ux" :trilha="trilha">
    <div ref="rolagem" class="min-h-0 flex-1 overflow-y-auto pb-24">
      <div class="p-4">
        <Transition
          mode="out-in"
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 translate-y-1"
          leave-active-class="transition duration-150 ease-in"
          leave-to-class="opacity-0"
        >
          <PaginaDoApp
            v-if="integracao"
            :key="integracao.slug"
            :t="t"
            :integracao="integracao"
            :escuro="escuro"
            :em-breve="emBreve"
            :so-nome="soNome"
            @voltar="voltar"
          />
          <Catalogo
            v-else
            :t="t"
            :escuro="escuro"
            :estado="estado"
            :em-breve="emBreve"
            :so-nome="soNome"
            @abrir="abrir"
            @provedor="toast.add({ title: t.maquete.provedor, icon: 'i-lucide-info', color: 'neutral' })"
            @tentar="recarregar()"
          />
        </Transition>
      </div>
    </div>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div data-andaime class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5">
        <UButton label="Ir para Conectores" icon="i-lucide-arrow-down" size="xs" color="primary" variant="soft" @click="irParaConectores" />
        <span class="flex flex-wrap items-center gap-1.5">
          <span class="mr-0.5 text-xs font-semibold uppercase tracking-wider text-muted">Catálogo</span>
          <UFieldGroup size="xs">
            <UButton
              v-for="e in estados"
              :key="e.valor"
              :label="e.rotulo"
              :color="estado === e.valor ? 'primary' : 'neutral'"
              :variant="estado === e.valor ? 'solid' : 'subtle'"
              @click="aberta = null; e.valor === 'normal' ? recarregar() : (estado = e.valor)"
            />
          </UFieldGroup>
        </span>
        <USwitch v-model="emBreve" size="xs" label="P3: Salesforce e QuickBooks em breve" />
        <USwitch v-model="soNome" size="xs" label="P2: Salesforce e QuickBooks sem logo" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/conectores-no-catalogo-de-apps"
          />
        </span>
      </div>
    </div>
  </CascaDoEnspace>
</template>
