<script setup lang="ts">
/**
 * Assinatura do ENSPACE: a assinatura própria reformulada como o 6º provedor do módulo de assinaturas, com 2 portas
 * (o envelope avulso e o campo Assinatura do formulário) e 1 motor (envelope, verificação, PDF selado, trilha).
 *
 * Telas por dentro, numa porta só: Apps e a página do provedor; Assinaturas (lista, Novo envelope, detalhe); o nó do
 * Spaceflow e a tarefa Integração do fluxo da categoria; o construtor do formulário com o campo Assinatura; a tela do item; e as páginas públicas (quem assina, o formulário de
 * acesso externo e a validação).
 *
 * Tudo em memória. Recarregar volta ao começo.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import { ENVELOPE, workspace } from './mocks'
import { estado, reiniciarEstado } from './estado'
import { textos } from './textos'
import { textos as textosDoModulo } from '../modulo-de-assinaturas/textos'
import type { Destino } from '../modulo-de-assinaturas/_CascaDoEnspace.vue'
import CascaDoEnspace from '../modulo-de-assinaturas/_CascaDoEnspace.vue'
import CascaPublica from '../formulario-anonimo/_CascaPublica.vue'
import Apps from './_Apps.vue'
import Provedor from './_Provedor.vue'
import Envelopes from './_Envelopes.vue'
import Envelope from './_Envelope.vue'
import NovoEnvelope from './_NovoEnvelope.vue'
import Construtor from './_Construtor.vue'
import Item from './_Item.vue'
import Assinar from './_Assinar.vue'
import FormularioExterno from './_FormularioExterno.vue'
import Validar from './_Validar.vue'
import Fluxo from './_Fluxo.vue'
import TarefaIntegracao from './_TarefaIntegracao.vue'
import { registrarAssinatura } from './estado'

definePageMeta({
  titulo: 'Assinatura do ENSPACE',
  descricao: 'A assinatura própria do ENSPACE sai do campo do item e vira o 6º provedor do módulo de assinaturas, sem credencial (fase 1). Na fase 2, o bloco Assinatura do formulário gera o documento e abre a assinatura na mesma tela, como o Jotform. Quem assina confirma a identidade por código, lê o documento e assina sem conta; o PDF sai selado, com certificado de conclusão, trilha do servidor e página pública de validação. Na configuração, o nível jurídico (simples ou avançada) e o aviso dos documentos que pedem ICP-Brasil.',
  status: 'em-revisao',
  atualizado: '2026-12-10',
  tela: 'Integrações › Apps; Módulos › Assinaturas; Spaceflow; Tarefas; Estrutura › Formulários; tela do item; páginas públicas de assinatura e validação',
})

const t = useTextos(textos)
const tm = useTextos(textosDoModulo)

type Tela =
  | { tipo: 'provedor', aba?: 'padrao' | 'prova' | 'uso' }
  | { tipo: 'apps' | 'envelopes' | 'construtor' | 'item' | 'formulario' | 'validar' | 'fluxo' | 'tarefa' }
  | { tipo: 'envelope', id: number }
  | { tipo: 'assinar', id: number, participante: number, passo?: 'email' | 'codigo' | 'ler' | 'assinar' | 'expirado' }
const tela = ref<Tela>({ tipo: 'provedor' })
const anterior = ref<Tela>({ tipo: 'envelopes' })
const n = ref(0)

function ir(x: Tela) {
  if (x.tipo === 'envelope' && tela.value.tipo !== 'envelope') anterior.value = tela.value
  tela.value = x
  n.value++
}
function irDaCasca(d: Destino) {
  if (d === 'assinaturas') ir({ tipo: 'envelopes' })
  else if (d === 'apps') ir({ tipo: 'apps' })
  else if (d === 'spaceflows') ir({ tipo: 'fluxo' })
  else if (d === 'tarefas') ir({ tipo: 'tarefa' })
}

const publica = computed(() => ['assinar', 'formulario', 'validar'].includes(tela.value.tipo))

const ativo = computed(() => {
  const x = tela.value.tipo
  if (x === 'apps' || x === 'provedor') return 'apps'
  if (x === 'construtor') return 'estrutura'
  if (x === 'item') return 'categorias'
  if (x === 'fluxo') return 'spaceflows'
  if (x === 'tarefa') return 'tarefas'
  return 'assinaturas'
})

const trilha = computed(() => {
  const tr = t.value.trilha
  const x = tela.value
  if (x.tipo === 'apps') return [workspace.nome, tr.configuracoes, tr.integracoes, tr.apps]
  if (x.tipo === 'provedor') return [workspace.nome, tr.configuracoes, tr.integracoes, tr.apps, t.value.provedor.titulo]
  if (x.tipo === 'construtor') return [workspace.nome, tr.configuracoes, tr.dados, tr.categorias, 'Contratos de prestação', tr.formularios, 'contrato-de-prestacao', 'builder']
  if (x.tipo === 'item') return [workspace.nome, 'Contratos de prestação', 'CTR-0187']
  if (x.tipo === 'fluxo') return [workspace.nome, tr.spaceflows, 'Integração de terceirizados']
  if (x.tipo === 'tarefa') return [workspace.nome, tr.tarefas, '#2291']
  if (x.tipo === 'envelope') return [workspace.nome, tr.modulos, tr.assinaturas, estado.envelopes.find(e => e.id === x.id)?.reference ?? '']
  return [workspace.nome, tr.modulos, tr.assinaturas]
})

/* ------------------------------------------------------------------ *
 * ANDAIME: atalhos. Não é proposta.                                   *
 * ------------------------------------------------------------------ */
const novoAberto = ref(false)

const atalhos = computed(() => [
  [
    { type: 'label' as const, label: 'Quem envia' },
    { label: 'Integrações > Apps', icon: 'i-lucide-layout-grid', onSelect: () => ir({ tipo: 'apps' }) },
    { label: 'Página da EnspaceSign', icon: 'i-lucide-signature', onSelect: () => ir({ tipo: 'provedor' }) },
    { label: 'Lista de envelopes', icon: 'i-lucide-list', onSelect: () => ir({ tipo: 'envelopes' }) },
    { label: 'Novo envelope com a EnspaceSign', icon: 'i-lucide-file-plus-2', onSelect: () => { ir({ tipo: 'envelopes' }); novoAberto.value = true } },
    { label: 'Envelope concluído, com a prova', icon: 'i-lucide-file-check', onSelect: () => ir({ tipo: 'envelope', id: ENVELOPE.contratoLima }) },
    { label: 'Envelope aguardando, na fila', icon: 'i-lucide-clock', onSelect: () => ir({ tipo: 'envelope', id: ENVELOPE.propostaPrado }) },
    { label: 'Envelope simples (só o link)', icon: 'i-lucide-shield', onSelect: () => ir({ tipo: 'envelope', id: ENVELOPE.termoObra }) },
    { label: 'Envelope recusado, com o motivo', icon: 'i-lucide-circle-x', onSelect: () => ir({ tipo: 'envelope', id: ENVELOPE.aditivoSouza }) },
  ],
  [
    { type: 'label' as const, label: 'Fluxos (fase 1)' },
    { label: 'Nó do Spaceflow com a EnspaceSign', icon: 'i-lucide-workflow', onSelect: () => ir({ tipo: 'fluxo' }) },
    { label: 'Tarefa Integração do fluxo da categoria', icon: 'i-lucide-list-checks', onSelect: () => ir({ tipo: 'tarefa' }) },
  ],
  [
    { type: 'label' as const, label: 'Porta do formulário (fase 2)' },
    { label: 'Construtor com o campo Assinatura', icon: 'i-lucide-text-cursor-input', onSelect: () => ir({ tipo: 'construtor' }) },
    { label: 'Item assinado e editado depois', icon: 'i-lucide-file-diff', onSelect: () => { estado.itemEditado = true; ir({ tipo: 'item' }) } },
    { label: 'Formulário de acesso externo', icon: 'i-lucide-globe', onSelect: () => ir({ tipo: 'formulario' }) },
  ],
  [
    { type: 'label' as const, label: 'Quem assina (página pública)' },
    { label: 'E-mail com o link', icon: 'i-lucide-mail', onSelect: () => ir({ tipo: 'assinar', id: ENVELOPE.propostaPrado, participante: 1, passo: 'email' }) },
    { label: 'Confirmar identidade por código', icon: 'i-lucide-key-round', onSelect: () => ir({ tipo: 'assinar', id: ENVELOPE.propostaPrado, participante: 1, passo: 'codigo' }) },
    { label: 'Ler o documento', icon: 'i-lucide-file-text', onSelect: () => ir({ tipo: 'assinar', id: ENVELOPE.propostaPrado, participante: 1, passo: 'ler' }) },
    { label: 'Adotar a assinatura', icon: 'i-lucide-pen-line', onSelect: () => ir({ tipo: 'assinar', id: ENVELOPE.propostaPrado, participante: 1, passo: 'assinar' }) },
    { label: 'Link expirado', icon: 'i-lucide-link-2-off', onSelect: () => ir({ tipo: 'assinar', id: ENVELOPE.propostaPrado, participante: 1, passo: 'expirado' }) },
    { label: 'Validar documento', icon: 'i-lucide-badge-check', onSelect: () => ir({ tipo: 'validar' }) },
  ],
])

/* ANDAIME: a jornada, passo a passo. Não é proposta. */
type Passo = { rotulo: string, tela?: Tela, novo?: boolean }
const P = ENVELOPE
const jornadas: { id: string, nome: string, passos: Passo[] }[] = [
  { id: 'avulso', nome: 'Envelope avulso', passos: [
    { rotulo: 'Apps', tela: { tipo: 'apps' } },
    { rotulo: 'EnspaceSign', tela: { tipo: 'provedor' } },
    { rotulo: 'Novo envelope', tela: { tipo: 'envelopes' }, novo: true },
    { rotulo: 'E-mail', tela: { tipo: 'assinar', id: P.propostaPrado, participante: 1, passo: 'email' } },
    { rotulo: 'Código', tela: { tipo: 'assinar', id: P.propostaPrado, participante: 1, passo: 'codigo' } },
    { rotulo: 'Ler', tela: { tipo: 'assinar', id: P.propostaPrado, participante: 1, passo: 'ler' } },
    { rotulo: 'Assinar', tela: { tipo: 'assinar', id: P.propostaPrado, participante: 1, passo: 'assinar' } },
    { rotulo: 'Envelope concluído', tela: { tipo: 'envelope', id: P.contratoLima } },
    { rotulo: 'Validar', tela: { tipo: 'validar' } },
  ] },
  { id: 'spaceflow', nome: 'Spaceflow', passos: [
    { rotulo: 'Onde usar', tela: { tipo: 'provedor', aba: 'uso' } },
    { rotulo: 'Nó do Spaceflow', tela: { tipo: 'fluxo' } },
    { rotulo: 'E-mail', tela: { tipo: 'assinar', id: P.termoObra, participante: 2, passo: 'email' } },
    { rotulo: 'Ler', tela: { tipo: 'assinar', id: P.termoObra, participante: 2, passo: 'ler' } },
    { rotulo: 'Envelope', tela: { tipo: 'envelope', id: P.termoObra } },
  ] },
  { id: 'categoria', nome: 'Fluxo da categoria', passos: [
    { rotulo: 'Tarefa Integração', tela: { tipo: 'tarefa' } },
    { rotulo: 'Código', tela: { tipo: 'assinar', id: P.fornecimentoFerro, participante: 2, passo: 'codigo' } },
    { rotulo: 'Assinar', tela: { tipo: 'assinar', id: P.fornecimentoFerro, participante: 2, passo: 'assinar' } },
    { rotulo: 'Envelope', tela: { tipo: 'envelope', id: P.fornecimentoFerro } },
  ] },
  { id: 'formulario', nome: 'Formulário (fase 2)', passos: [
    { rotulo: 'Construtor', tela: { tipo: 'construtor' } },
    { rotulo: 'Formulário externo', tela: { tipo: 'formulario' } },
    { rotulo: 'Item', tela: { tipo: 'item' } },
    { rotulo: 'Envelope', tela: { tipo: 'envelope', id: P.contratoLima } },
  ] },
]
const jornada = ref('avulso')
const passos = computed(() => jornadas.find(j => j.id === jornada.value)!.passos)
const igual = (a: Tela, b: Tela) => JSON.stringify({ ...a, passo: undefined }) === JSON.stringify({ ...b, passo: undefined }) && (!('passo' in b) || (a as { passo?: string }).passo === b.passo)
const atual = computed(() => passos.value.findIndex(x => x.tela && igual(tela.value, x.tela) && !!x.novo === novoAberto.value))
function irPasso(i: number) {
  const x = passos.value[i]
  if (!x?.tela) return
  novoAberto.value = false
  ir(JSON.parse(JSON.stringify(x.tela)))
  if (x.novo) novoAberto.value = true
}
watch(tela, (x) => {
  if (atual.value >= 0) return
  const j = jornadas.find(jj => jj.passos.some(pp => pp.tela && igual(x, pp.tela)))
  if (j) jornada.value = j.id
})

const andaime = ref<HTMLElement | null>(null)
let observador: ResizeObserver | undefined
onMounted(() => {
  const medir = () => document.documentElement.style.setProperty('--altura-do-andaime', `${andaime.value?.offsetHeight ?? 0}px`)
  medir()
  observador = new ResizeObserver(medir)
  if (andaime.value) observador.observe(andaime.value)
})
onBeforeUnmount(() => {
  observador?.disconnect()
  document.documentElement.style.removeProperty('--altura-do-andaime')
})

const diegoAssinou = computed(() => estado.envelopes.find(e => e.id === ENVELOPE.fornecimentoFerro)?.status === 'completed')
function simularAssinatura() {
  registrarAssinatura(ENVELOPE.fornecimentoFerro, 2, { verificacao: ['codigoEmail', 'codigoSms'], ip: '179.104.33.7', navegador: 'Chrome 131 · Android' })
}

function reiniciar() {
  reiniciarEstado()
  ir({ tipo: 'provedor' })
}
const chave = computed(() => `${JSON.stringify(tela.value)}-${n.value}`)
</script>

<template>
  <div>
    <Transition mode="out-in" enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-100" leave-to-class="opacity-0">
      <CascaPublica v-if="publica" key="publica" :t="(t as never)">
        <div class="w-full pb-(--altura-do-andaime)">
          <Transition mode="out-in" enter-active-class="transition-[opacity,transform] duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition-opacity duration-100" leave-to-class="opacity-0">
            <Assinar v-if="tela.tipo === 'assinar'" :key="chave" :t="t" :id="tela.id" :participante="tela.participante" :passo-inicial="tela.passo" />
            <FormularioExterno v-else-if="tela.tipo === 'formulario'" :key="chave" :t="t" />
            <Validar v-else-if="tela.tipo === 'validar'" :key="chave" :t="t" />
          </Transition>
        </div>
      </CascaPublica>

      <CascaDoEnspace v-else key="enspace" :t="tm" :ativo="(ativo as Destino)" :trilha="trilha" :modulo-ligado="true" :menu-de-hoje="false" @ir="irDaCasca">
        <div class="flex min-h-0 flex-1 flex-col pb-(--altura-do-andaime)">
          <Transition mode="out-in" enter-active-class="transition-[opacity,transform] duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition-opacity duration-100" leave-to-class="opacity-0">
            <Apps v-if="tela.tipo === 'apps'" :key="chave" :t="t" @abrir="ir({ tipo: 'provedor' })" />
            <Provedor
              v-else-if="tela.tipo === 'provedor'"
              :key="chave"
              :t="t"
              :aba="tela.aba ?? 'padrao'"
              @voltar="ir({ tipo: 'apps' })"
              @validar="ir({ tipo: 'validar' })"
              @novo="() => { ir({ tipo: 'envelopes' }); novoAberto = true }"
              @fluxo="ir({ tipo: 'fluxo' })"
              @tarefa="ir({ tipo: 'tarefa' })"
              @construtor="ir({ tipo: 'construtor' })"
            />
            <Envelopes v-else-if="tela.tipo === 'envelopes'" :key="chave" :t="t" @abrir="(id) => ir({ tipo: 'envelope', id })" @novo="novoAberto = true" />
            <Envelope
              v-else-if="tela.tipo === 'envelope'"
              :id="tela.id"
              :key="chave"
              :t="t"
              @voltar="ir(anterior)"
              @item="ir({ tipo: 'item' })"
              @validar="ir({ tipo: 'validar' })"
              @fluxo="ir({ tipo: 'fluxo' })"
              @tarefa="ir({ tipo: 'tarefa' })"
            />
            <Construtor v-else-if="tela.tipo === 'construtor'" :key="chave" :t="t" @abrir-formulario="ir({ tipo: 'formulario' })" />
            <Item v-else-if="tela.tipo === 'item'" :key="chave" :t="t" @envelope="(id) => ir({ tipo: 'envelope', id })" />
            <Fluxo v-else-if="tela.tipo === 'fluxo'" :key="chave" :t="t" @envelope="(id) => ir({ tipo: 'envelope', id })" />
            <TarefaIntegracao v-else-if="tela.tipo === 'tarefa'" :key="chave" :t="t" @envelope="(id) => ir({ tipo: 'envelope', id })" />
          </Transition>
        </div>
      </CascaDoEnspace>
    </Transition>

    <NovoEnvelope v-model:open="novoAberto" :t="t" @criado="(id) => ir({ tipo: 'envelope', id })" />

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div ref="andaime" class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-1 border-b border-default px-4 py-2">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Jornada</span>
        <USelect v-model="jornada" :items="jornadas.map(j => ({ label: j.nome, value: j.id }))" value-key="value" size="xs" class="mr-2 w-44" @update:model-value="nextTick(() => irPasso(0))" />
        <UButton icon="i-lucide-chevron-left" size="xs" color="neutral" variant="ghost" :disabled="atual <= 0" aria-label="Passo anterior" @click="irPasso(atual - 1)" />
        <template v-for="(x, i) in passos" :key="`${jornada}-${i}`">
          <UIcon v-if="i > 0" name="i-lucide-chevron-right" class="size-3 text-dimmed" />
          <UButton
            :label="`${i + 1}. ${x.rotulo}`"
            size="xs"
            :color="i === atual ? 'primary' : 'neutral'"
            :variant="i === atual ? 'soft' : 'ghost'"
            @click="irPasso(i)"
          />
        </template>
        <UButton icon="i-lucide-chevron-right" size="xs" color="neutral" variant="ghost" :disabled="atual >= passos.length - 1" aria-label="Próximo passo" @click="irPasso(atual + 1)" />
      </div>
      <div class="flex flex-wrap items-center gap-2 px-4 py-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo</span>
        <UDropdownMenu :items="atalhos" :content="{ align: 'start', side: 'top' }" :ui="{ content: 'max-h-[70vh] w-80' }">
          <UButton label="Ir para" icon="i-lucide-map" trailing-icon="i-lucide-chevron-up" size="xs" color="primary" variant="solid" />
        </UDropdownMenu>
        <UButton v-if="publica" label="Voltar ao ENSPACE" icon="i-lucide-arrow-left" size="xs" color="neutral" variant="outline" @click="ir({ tipo: 'envelopes' })" />
        <UButton v-if="tela.tipo === 'tarefa' && !diegoAssinou" label="Simular: Diego Ferraz assina" icon="i-lucide-pen-line" size="xs" color="neutral" variant="outline" @click="simularAssinatura" />
        <USwitch v-if="tela.tipo === 'item'" v-model="estado.itemEditado" label="Item editado depois da assinatura" size="xs" />
        <UButton label="Reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/assinatura-do-enspace"
          />
        </span>
      </div>
    </div>
  </div>
</template>
