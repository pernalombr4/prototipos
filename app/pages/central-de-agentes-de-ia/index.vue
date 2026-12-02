<script setup lang="ts">
import CascaDasConfiguracoes from './_CascaDasConfiguracoes.vue'
import Central from './_Central.vue'
import CriarAgente from './_CriarAgente.vue'
import EditorDoAgente from './_EditorDoAgente.vue'
import ChatFlutuante from './_ChatFlutuante.vue'
import ConhecimentoDoWorkspace from './_ConhecimentoDoWorkspace.vue'
import Execucoes from './_Execucoes.vue'
import Politicas from './_Politicas.vue'
import Plugins from './_Plugins.vue'
import { textos } from './textos'
import EsqueletoDaAba from './_EsqueletoDaAba.vue'
import type { DropdownMenuItem } from '@nuxt/ui'
import { cargosQueGerenciamAgentes } from './mocks'
import { FORA_DO_MVP, useEscopo, useTela, useVazioSemInstalacao, type EstadoDoCartao, type EstadoDosDados } from './estado'

import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'

definePageMeta({
  titulo: 'Central de Agentes de IA',
  descricao: 'Criar, testar e acompanhar agentes: modelos permitidos, confirmação antes de agir, conhecimento, skills, plugins e conectores, histórico de versões e execuções.',
  status: 'em-revisao',
  atualizado: '2026-12-01',
  tela: 'Proposta',
})

const t = useTextos(textos)
const tela = useTela()
/* Vazio = nada instalado em Skills, Manuais, Plugins e Conectores (estado.ts). */
useVazioSemInstalacao()

const mostra = useEscopo()
const abas = computed(() => [
  { value: 'agentes', label: t.value.abas.agentes, icon: 'i-lucide-bot' },
  { value: 'conhecimento', label: t.value.abas.conhecimento, icon: 'i-lucide-library' },
  /* Rodada 7: Plugins no lugar de Manuais de revisão; no MVP, só as Skills. */
  mostra('plugins')
    ? { value: 'plugins', label: t.value.abas.plugins, icon: 'i-lucide-package' }
    : { value: 'plugins', label: t.value.abas.skillsEManuais, icon: 'i-lucide-sparkles', ajuda: 'skillsEManuais' },
  ...(mostra('execucoes') ? [{ value: 'execucoes', label: t.value.abas.execucoes, icon: 'i-lucide-activity' }] : []),
  ...(mostra('politicas') ? [{ value: 'politicas', label: t.value.abas.politicas, icon: 'i-lucide-shield-check' }] : []),
])
/* Trocar para o MVP fecha o que saiu do escopo. */
watch(() => tela.value.escopo, () => {
  if (!abas.value.some(a => a.value === tela.value.aba)) tela.value.aba = 'agentes'
  if (!mostra('confirmacao') && tela.value.chatAberto && ['confirmacao', 'lote'].includes(tela.value.cenario)) tela.value.chatAberto = false
})

/* ───────────── Estados da tela: sem permissão e erro (PROPOSTA) ───────────── */

const tentando = ref(false)
function tentarDeNovo() {
  tentando.value = true
  setTimeout(() => {
    tentando.value = false
    tela.value.dados = 'carregando'
    setTimeout(() => { tela.value.dados = 'cheio' }, 900)
  }, 500)
}

/*
 * ───────────── Andaime ─────────────
 * Correção da redatora em 2026-12-01: "os estados nao sao esses. estado é:
 * inicial, cheio, vazio, sem permissao... qualquer coisa assim. o resto que
 * voce botou ali é atalho". O Estado vale para a aba aberta; os Atalhos abrem
 * uma camada já no ponto que se quer ver.
 */

const estadosDosDados: EstadoDosDados[] = ['carregando', 'cheio', 'vazio', 'semPermissao', 'erro']
function mudarDados(d: EstadoDosDados) {
  const s = tela.value
  s.dados = d
  s.criarAberto = false
  s.editorAberto = false
  s.chatAberto = false
  s.execucaoAberta = null
}

type Atalho = 'criar' | 'editor' | 'skills' | 'testar' | 'historico' | 'execucao' | 'chat' | 'minuta' | 'fixo'
const iconeDoAtalho: Record<Atalho, string> = {
  criar: 'i-lucide-plus',
  editor: 'i-lucide-pencil',
  skills: 'i-lucide-sparkles',
  testar: 'i-lucide-flask-conical',
  historico: 'i-lucide-history',
  execucao: 'i-lucide-activity',
  chat: 'i-lucide-shield-check',
  minuta: 'i-lucide-file-text',
  fixo: 'i-lucide-lock',
}
const gruposDeAtalhos: { grupo: string, itens: Atalho[] }[] = [
  { grupo: 'agentes', itens: ['criar', 'editor', 'skills', 'testar', 'historico'] },
  { grupo: 'execucoes', itens: ['execucao'] },
  { grupo: 'chat', itens: ['chat', 'minuta', 'fixo'] },
]
/* O atalho some quando o que ele abre está fora do escopo. */
const recursoDoAtalho: Partial<Record<Atalho, Parameters<typeof mostra>[0]>> = { historico: 'historico', execucao: 'execucoes', chat: 'confirmacao', fixo: 'modelosPermitidos' }
const atalhos = computed<DropdownMenuItem[][]>(() => gruposDeAtalhos
  .map(g => ({ ...g, itens: g.itens.filter(a => !recursoDoAtalho[a] || mostra(recursoDoAtalho[a]!)) }))
  .filter(g => g.itens.length)
  .map(g => [
    { type: 'label', label: t.value.andaime.grupos[g.grupo] },
    ...g.itens.map(a => ({ label: t.value.andaime.atalho[a], icon: iconeDoAtalho[a], onSelect: () => irPara(a) })),
  ]))

function irPara(e: Atalho) {
  const s = tela.value
  s.dados = 'cheio'
  s.criarAberto = e === 'criar'
  s.editorAberto = ['editor', 'skills', 'testar', 'historico'].includes(e)
  s.chatAberto = ['chat', 'minuta', 'fixo'].includes(e)
  s.aba = e === 'execucao' ? 'execucoes' : 'agentes'
  s.execucaoAberta = e === 'execucao' ? 4821 : null
  s.versaoEmFoco = null
  if (s.editorAberto) {
    s.editando = 'respostas-a-oficios'
    s.abaDoEditor = e === 'testar' ? 'testar' : e === 'historico' ? 'historico' : e === 'skills' ? 'skills' : 'essencial'
  }
  if (e === 'chat') { s.chatAgente = 'respostas-a-oficios'; s.cenario = 'confirmacao'; s.cartao = 'pendente' }
  if (e === 'minuta') { s.chatAgente = 'respostas-a-oficios'; s.cenario = 'minuta' }
  if (e === 'fixo') { s.chatAgente = 'revisor-de-contratos'; s.cenario = 'novo' }
}

const cartoes: (EstadoDoCartao | 'lote')[] = ['pendente', 'confirmado', 'cancelado', 'erro', 'lote']
function mostrarCartao(c: EstadoDoCartao | 'lote') {
  if (c === 'lote') { tela.value.cenario = 'lote'; tela.value.cartao = 'pendente' }
  else { tela.value.cenario = 'confirmacao'; tela.value.cartao = c }
}
const cartaoAtivo = computed(() => tela.value.cenario === 'lote' ? 'lote' : tela.value.cartao)
</script>

<template>
  <CascaDasConfiguracoes :t="t" :workspace="t.workspace" slug="operacoes-juridicas">
    <div class="min-h-0 flex-1 overflow-y-auto px-4 pb-28 pt-3 sm:px-6">
      <UTabs
        v-model="tela.aba"
        :items="abas"
        variant="link"
        :content="false"
        :ui="{ trigger: 'shrink-0' }"
      >
        <!-- PROPOSTA (rodada 6): o "i" de cada aba explica a aba ao passar o mouse -->
        <template #trailing="{ item }">
          <UPopover mode="hover" :open-delay="150" :close-delay="80" :content="{ side: 'bottom', align: 'start', sideOffset: 10 }">
            <span
              role="img"
              tabindex="0"
              :aria-label="t.ajudaDasAbas.rotulo(item.label)"
              class="inline-flex size-4 items-center justify-center rounded-full text-dimmed transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              @click.stop
            >
              <UIcon name="i-lucide-info" class="size-3.5" />
            </span>
            <template #content>
              <div class="max-w-xs p-3">
                <p class="flex items-center gap-1.5 text-sm font-semibold text-highlighted"><UIcon :name="item.icon" class="size-4 text-primary" />{{ item.label }}</p>
                <p class="mt-1 text-sm text-muted">{{ t.ajudaDasAbas[((item as { ajuda?: string }).ajuda ?? item.value) as keyof typeof t.ajudaDasAbas] }}</p>
              </div>
            </template>
          </UPopover>
        </template>
      </UTabs>

      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <EsqueletoDaAba v-if="tela.dados === 'carregando'" :key="`carregando-${tela.aba}`" :aba="tela.aba" :rotulo="t.estadosDaTela.carregando" />

        <!-- PROPOSTA: sem a permissão Gerenciar agentes, a tela diz quem tem -->
        <UEmpty
          v-else-if="tela.dados === 'semPermissao'"
          key="semPermissao"
          icon="i-lucide-lock-keyhole"
          :title="t.estadosDaTela.semPermissao.titulo"
          :description="t.estadosDaTela.semPermissao.texto"
          variant="naked"
          class="mx-auto mt-12 max-w-lg"
        >
          <template #footer>
            <p class="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted">
              <span class="font-medium text-toned">{{ t.estadosDaTela.semPermissao.quemTem }}</span>
              <span class="inline-flex items-center gap-1"><UIcon name="i-lucide-crown" class="size-3.5" />{{ t.politicas.owner }}</span>
              <span v-for="c in cargosQueGerenciamAgentes" :key="c.nome" class="inline-flex items-center gap-1"><UIcon name="i-lucide-users" class="size-3.5" />{{ c.nome }}</span>
            </p>
          </template>
        </UEmpty>

        <!-- PROPOSTA: falha ao carregar, com o tentar de novo no lugar -->
        <UEmpty
          v-else-if="tela.dados === 'erro'"
          key="erro"
          icon="i-lucide-cloud-alert"
          :title="t.estadosDaTela.erro.titulo"
          :description="t.estadosDaTela.erro.texto"
          variant="naked"
          class="mx-auto mt-12 max-w-lg"
          :actions="[{ label: t.estadosDaTela.erro.tentar, icon: 'i-lucide-rotate-cw', color: 'neutral', variant: 'outline', loading: tentando, onClick: tentarDeNovo }]"
        />

        <Central v-else-if="tela.aba === 'agentes'" key="agentes" :t="t" />
        <ConhecimentoDoWorkspace v-else-if="tela.aba === 'conhecimento'" key="conhecimento" :t="t" />
        <Plugins v-else-if="tela.aba === 'plugins'" key="plugins" :t="t" />
        <Execucoes v-else-if="tela.aba === 'execucoes'" key="execucoes" :t="t" />
        <Politicas v-else key="politicas" :t="t" />
      </Transition>
    </div>

    <CriarAgente :t="t" />
    <EditorDoAgente :t="t" />
    <ChatFlutuante :t="t" />

    <!-- O botão do BENI, no canto, como no produto: abre o chat flutuante -->
    <UButton
      v-if="!tela.chatAberto"
      icon="i-lucide-bot-message-square"
      size="xl"
      class="fixed bottom-20 right-5 z-30 rounded-full shadow-lg transition-transform hover:-translate-y-0.5"
      :aria-label="t.chat.abrir"
      @click="tela.chatAberto = true"
    />

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div data-andaime class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5">
        <span class="flex flex-wrap items-center gap-1.5">
          <UTooltip :text="t.andaime.estadoAjuda">
            <span class="mr-0.5 cursor-help text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.estado }}</span>
          </UTooltip>
          <UFieldGroup size="xs">
            <UTooltip v-for="d in estadosDosDados" :key="d" :text="d === 'vazio' && tela.aba === 'politicas' ? t.andaime.semVazio : undefined" :disabled="!(d === 'vazio' && tela.aba === 'politicas')">
              <UButton
                :label="t.andaime.estados[d]"
                :color="tela.dados === d ? 'primary' : 'neutral'"
                :variant="tela.dados === d ? 'solid' : 'subtle'"
                :disabled="d === 'vazio' && tela.aba === 'politicas'"
                :aria-pressed="tela.dados === d"
                @click="mudarDados(d)"
              />
            </UTooltip>
          </UFieldGroup>
        </span>

        <span class="flex flex-wrap items-center gap-1.5">
          <span class="mr-0.5 text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.escopo }}</span>
          <UFieldGroup size="xs">
            <UButton
              v-for="e in (['completo', 'mvp'] as const)"
              :key="e"
              :label="t.andaime.escopos[e]"
              :color="tela.escopo === e ? 'primary' : 'neutral'"
              :variant="tela.escopo === e ? 'solid' : 'subtle'"
              :aria-pressed="tela.escopo === e"
              @click="tela.escopo = e"
            />
          </UFieldGroup>
          <UPopover mode="hover" :content="{ side: 'top', align: 'start', sideOffset: 8 }">
            <UButton icon="i-lucide-info" color="neutral" variant="ghost" size="xs" :aria-label="t.andaime.mvpTitulo" />
            <template #content>
              <div class="max-w-sm space-y-2 p-3 text-sm">
                <p class="font-semibold text-highlighted">{{ t.andaime.mvpTitulo }}</p>
                <p class="text-muted">{{ t.andaime.mvpDentro }}</p>
                <p class="font-medium text-toned">{{ t.andaime.mvpFora }}</p>
                <ul class="list-disc space-y-0.5 pl-5 text-muted">
                  <li v-for="r in FORA_DO_MVP" :key="r">{{ t.andaime.foraDoMvp[r] }}</li>
                </ul>
              </div>
            </template>
          </UPopover>
        </span>

        <UDropdownMenu :items="atalhos" :content="{ side: 'top', align: 'start' }">
          <UButton :label="t.andaime.atalhos" icon="i-lucide-zap" trailing-icon="i-lucide-chevron-up" color="neutral" variant="outline" size="xs" />
        </UDropdownMenu>

        <span v-if="tela.chatAberto && ['confirmacao', 'lote'].includes(tela.cenario)" class="flex flex-wrap items-center gap-1.5">
          <span class="mr-0.5 text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.cartao }}</span>
          <UFieldGroup size="xs">
            <UButton
              v-for="c in cartoes"
              :key="c"
              :label="t.andaime.cartoes[c]"
              :color="cartaoAtivo === c ? 'primary' : 'neutral'"
              :variant="cartaoAtivo === c ? 'solid' : 'subtle'"
              @click="mostrarCartao(c)"
            />
          </UFieldGroup>
        </span>
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t.andaime.porTras }}</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/central-de-agentes-de-ia"
          />
        </span>
      </div>
    </div>
  </CascaDasConfiguracoes>
</template>
