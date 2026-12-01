<script setup lang="ts">
/**
 * PROPOSTA (rodada 7, pedido da redatora em 2026-12-01: "deve ter a opçao de
 * exportar tambem entao! porque aí conseguimos trocar de um workspace pra
 * outro"): importar skill, manual de revisão ou plugin a partir de um arquivo.
 *
 * Formatos (PESQUISA.md, "as outras IAs exportam skill e plugin?"):
 * - skill: .zip ou SKILL.md no padrão Agent Skills, que o Claude, o ChatGPT,
 *   o Gemini e o GitHub Copilot exportam ou leem;
 * - plugin: .zip no padrão Agent Plugins (plugin.json, skills/ e mcp.json);
 * - manual de revisão: só o .zip exportado de outro workspace do ENSPACE.
 *
 * Passo 2 mostra o que entra, o que entra com ajuste (nome repetido, conector
 * que falta instalar) e o que fica de fora, com o motivo (script, hook,
 * comando, conector que o ENSPACE não tem). Nada é criado antes de Importar.
 *
 * MAQUETE: o arquivo não é lido. Qualquer arquivo, ou "Usar um arquivo de
 * exemplo", leva ao conteúdo de exemplo abaixo.
 */
import type { Textos } from './textos'
import LogoDoConector from './_LogoDoConector.vue'
import { EU, type Manual } from './mocks'
import type { Plugin, Skill } from './plugins'
import { espera, useConectores, useManuais, usePlugins, useSkills } from './estado'

type Tipo = 'skill' | 'manual' | 'plugin'
type Grupo = 'entra' | 'ajuste' | 'fora'
interface Linha {
  id: string
  grupo: Grupo
  icone: string
  nome: string
  detalhe?: string
  marcado: boolean
  /** skill, apoio (arquivo de apoio), conector, manual ou fora */
  papel: 'skill' | 'apoio' | 'conector' | 'manual' | 'fora'
  conflito?: string
  escolha?: 'manter' | 'substituir'
  conector?: string
}

const props = defineProps<{ t: Textos, tipo: Tipo }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ importado: [p: Plugin | null] }>()
const im = computed(() => props.t.plugins.importacao)
const skills = useSkills()
const manuais = useManuais()
const plugins = usePlugins()
const conectores = useConectores()
const toast = useToast()

const passo = ref<'arquivo' | 'revisar'>('arquivo')
const arquivo = ref<File | null>(null)
const exemplo = ref(false)
const lendo = ref(false)
const linhas = ref<Linha[]>([])
watch(aberto, (v) => {
  if (!v) return
  passo.value = 'arquivo'
  arquivo.value = null
  exemplo.value = false
})

const ORIGENS: Record<Tipo, string[]> = {
  skill: ['ENSPACE', 'Claude', 'ChatGPT', 'Gemini', 'GitHub Copilot'],
  manual: ['ENSPACE'],
  plugin: ['ENSPACE', 'ChatGPT', 'Codex', 'Cursor', 'GitHub Copilot'],
}
const ACEITA: Record<Tipo, string> = { skill: '.zip,.md', manual: '.zip', plugin: '.zip' }

/* Conteúdo de exemplo de cada tipo (fictício) */
const EXEMPLO = computed(() => ({
  skill: {
    arquivo: 'calcular-prazo-trabalhista.zip',
    formato: 'Agent Skills (SKILL.md)',
    linhas: [
      { id: 'a', grupo: 'entra', papel: 'skill', icone: 'i-lucide-sparkles', nome: 'Calcular prazo trabalhista', detalhe: 'Quando a pessoa perguntar o prazo de um recurso ou de uma reclamação trabalhista.', marcado: true },
      { id: 'b', grupo: 'entra', papel: 'apoio', icone: 'i-lucide-file-text', nome: 'referencias/feriados-2027.md', detalhe: im.value.arquivoDeApoio, marcado: true },
      { id: 'c', grupo: 'fora', papel: 'fora', icone: 'i-lucide-file-code', nome: 'scripts/contar_dias_uteis.py', detalhe: im.value.motivos.script, marcado: false },
    ],
  },
  manual: {
    arquivo: 'revisao-de-nda.zip',
    formato: 'Manual de revisão do ENSPACE',
    linhas: [
      { id: 'a', grupo: 'entra', papel: 'manual', icone: 'i-lucide-book-open-check', nome: 'Revisão de acordo de confidencialidade', detalhe: '4 regras · 3 itens obrigatórios · parecer em lista de conferência', marcado: true },
    ],
  },
  plugin: {
    arquivo: 'contencioso.zip',
    formato: 'Agent Plugins (plugin.json)',
    nome: 'Contencioso',
    descricao: 'Audiências, ofícios e sentenças do contencioso cível.',
    linhas: [
      { id: 'a', grupo: 'entra', papel: 'skill', icone: 'i-lucide-sparkles', nome: 'Preparar audiência', detalhe: 'Quando a pessoa pedir o roteiro de uma audiência marcada.', marcado: true },
      { id: 'b', grupo: 'entra', papel: 'skill', icone: 'i-lucide-sparkles', nome: 'Resumir sentença', detalhe: 'Quando a pessoa enviar uma sentença e pedir o resumo.', marcado: true },
      { id: 'c', grupo: 'ajuste', papel: 'skill', icone: 'i-lucide-sparkles', nome: 'Responder ofício judicial', detalhe: im.value.nomeRepetido, conflito: 'sk1', escolha: 'manter', marcado: true },
      { id: 'd', grupo: 'ajuste', papel: 'conector', icone: 'i-lucide-mail', nome: 'SendGrid', detalhe: im.value.conectorInstalado, conector: 'sendgrid', marcado: true },
      { id: 'e', grupo: 'ajuste', papel: 'conector', icone: 'i-lucide-signature', nome: 'DocuSign', detalhe: im.value.conectorAInstalar, conector: 'docusign', marcado: true },
      { id: 'f', grupo: 'fora', papel: 'fora', icone: 'i-lucide-plug', nome: 'Google Drive (mcp.json)', detalhe: im.value.motivos.semConector, marcado: false },
      { id: 'g', grupo: 'fora', papel: 'fora', icone: 'i-lucide-terminal', nome: 'commands/nova-peticao.md', detalhe: im.value.motivos.comando, marcado: false },
      { id: 'h', grupo: 'fora', papel: 'fora', icone: 'i-lucide-webhook', nome: 'hooks/antes-de-enviar.json', detalhe: im.value.motivos.hook, marcado: false },
    ],
  },
}[props.tipo]) as { arquivo: string, formato: string, nome?: string, descricao?: string, linhas: Linha[] })

const nomeDoArquivo = computed(() => (exemplo.value || !arquivo.value) ? EXEMPLO.value.arquivo : arquivo.value.name)

async function ler(comExemplo = false) {
  exemplo.value = comExemplo
  lendo.value = true
  await espera(1100)
  linhas.value = JSON.parse(JSON.stringify(EXEMPLO.value.linhas))
  lendo.value = false
  passo.value = 'revisar'
}

const grupos = computed(() => ([
  { chave: 'entra', titulo: im.value.entra, icone: 'i-lucide-circle-check', cor: 'text-success' },
  { chave: 'ajuste', titulo: im.value.entraComAjuste, icone: 'i-lucide-triangle-alert', cor: 'text-warning' },
  { chave: 'fora', titulo: im.value.ficaDeFora, icone: 'i-lucide-circle-minus', cor: 'text-muted' },
] as const).map(g => ({ ...g, lista: linhas.value.filter(l => l.grupo === g.chave) })).filter(g => g.lista.length))
const marcadas = computed(() => linhas.value.filter(l => l.grupo !== 'fora' && l.marcado))
const escolhas = computed(() => [
  { value: 'manter', label: im.value.manterAsDuas },
  { value: 'substituir', label: im.value.substituir },
])

const instrucoesDeExemplo = '1. Confirme com a pessoa os dados que faltam.\n2. Siga as etapas do processo.\n3. Mostre a conta ou a fonte de cada resposta.'
function novaSkill(l: Linha, i: number, plugin: string | null, apoio: string[]): Skill {
  return {
    id: `sk-imp-${Date.now()}-${i}`,
    nome: l.nome,
    quandoUsar: l.detalhe === im.value.nomeRepetido ? 'Quando a pessoa enviar um ofício judicial e pedir a resposta.' : l.detalhe ?? '',
    instrucoes: instrucoesDeExemplo,
    tipo: 'instrucoes',
    icone: 'i-lucide-sparkles',
    origem: 'workspace',
    plugin,
    status: 'active',
    dono: EU,
    atualizadoEm: '2026-12-01',
    usos30d: 0,
    arquivos: apoio,
  }
}

function importar() {
  const sk = marcadas.value.filter(l => l.papel === 'skill')
  if (props.tipo === 'skill') {
    const apoio = marcadas.value.filter(l => l.papel === 'apoio').map(l => l.nome.split('/').pop()!)
    skills.value.unshift(...sk.map((l, i) => novaSkill(l, i, null, apoio)))
    toast.add({ title: im.value.skillsImportadas(sk.length), description: im.value.skillsImportadasTexto, icon: 'i-lucide-file-down', color: 'success' })
    emit('importado', null)
  }
  else if (props.tipo === 'manual') {
    const nome = marcadas.value[0]!.nome
    const m: Manual = {
      id: `m-imp-${Date.now()}`,
      nome,
      descricao: 'Confere sigilo, prazo, exceções e foro do acordo de confidencialidade.',
      categoria: 'nda',
      icone: 'i-lucide-book-open-check',
      instrucoes: 'Revise o acordo de confidencialidade contra as regras abaixo e aponte o que falta.',
      formato: 'checklist',
      tom: 'formal',
      regras: [
        { id: 'r1', titulo: 'Definição de informação confidencial', descricao: 'O acordo define o que é informação confidencial.', severidade: 'high', categoria: '' },
        { id: 'r2', titulo: 'Prazo do sigilo', descricao: 'O sigilo tem prazo definido depois do fim do acordo.', severidade: 'high', categoria: '' },
        { id: 'r3', titulo: 'Exceções', descricao: 'O acordo lista o que não é confidencial.', severidade: 'medium', categoria: '' },
        { id: 'r4', titulo: 'Foro', descricao: 'O acordo indica o foro.', severidade: 'low', categoria: '' },
      ],
      checklist: [
        { id: 'i1', item: 'Partes qualificadas', obrigatorio: true, categoria: '' },
        { id: 'i2', item: 'Assinatura das partes', obrigatorio: true, categoria: '' },
        { id: 'i3', item: 'Data de início', obrigatorio: true, categoria: '' },
      ],
      sistema: false,
      status: 'active',
      autor: EU,
      atualizadoEm: '2026-12-01',
      revisoes30d: 0,
    }
    manuais.value.unshift(m)
    toast.add({ title: im.value.manualImportado(nome), icon: 'i-lucide-file-down', color: 'success' })
    emit('importado', null)
  }
  else {
    const id = `p-imp-${Date.now()}`
    const ids: string[] = []
    sk.forEach((l, i) => {
      const existente = l.conflito ? skills.value.find(k => k.id === l.conflito) : undefined
      if (existente && l.escolha === 'substituir') {
        existente.atualizadoEm = '2026-12-01'
        existente.plugin = id
        ids.push(existente.id)
        return
      }
      const nova = novaSkill(existente ? { ...l, nome: `${l.nome} 2` } : l, i, id, [])
      skills.value.unshift(nova)
      ids.push(nova.id)
    })
    const p: Plugin = {
      id,
      nome: EXEMPLO.value.nome!,
      descricao: EXEMPLO.value.descricao!,
      icone: 'i-lucide-package',
      cor: '#64748b',
      origem: 'workspace',
      autor: EU,
      versao: '1',
      atualizadoEm: '2026-12-01',
      instalado: true,
      skills: ids,
      conectores: marcadas.value.filter(l => l.papel === 'conector').map(l => l.conector!),
      ferramentas: [],
    }
    plugins.value.push(p)
    toast.add({ title: im.value.pluginImportado(p.nome), icon: 'i-lucide-package-check', color: 'success' })
    emit('importado', p)
  }
  aberto.value = false
}
const conectorInstalado = (id?: string) => !!conectores.value.find(c => c.id === id)?.instalado
</script>

<template>
  <UModal v-model:open="aberto" :title="im.titulo[tipo]" :description="passo === 'arquivo' ? im.texto[tipo] : im.revisar" :ui="{ content: 'max-w-2xl' }">
    <template #body>
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <div v-if="passo === 'arquivo'" key="arquivo" class="space-y-4">
          <UFileUpload
            v-model="arquivo"
            :accept="ACEITA[tipo]"
            :label="im.soltar"
            :description="im.formatos[tipo]"
            icon="i-lucide-file-archive"
            layout="list"
            class="min-h-40 w-full"
          />
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-xs text-muted">{{ im.deOnde }}</span>
            <UBadge v-for="o in ORIGENS[tipo]" :key="o" :label="o" color="neutral" variant="outline" size="sm" />
          </div>
          <UButton :label="im.usarExemplo" icon="i-lucide-file-search" color="neutral" variant="link" size="sm" class="px-0" :disabled="lendo" @click="ler(true)" />
        </div>

        <div v-else key="revisar" class="space-y-5">
          <div class="flex flex-wrap items-center gap-2 rounded-lg bg-elevated/60 px-3 py-2">
            <UIcon name="i-lucide-file-archive" class="size-4 shrink-0 text-muted" />
            <span class="min-w-0 flex-1 truncate text-sm font-medium text-highlighted">{{ nomeDoArquivo }}</span>
            <UBadge :label="im.formatoLido(EXEMPLO.formato)" color="neutral" variant="subtle" size="sm" />
          </div>
          <div v-if="tipo === 'plugin'" class="space-y-0.5">
            <p class="flex items-center gap-1.5 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-package" class="size-4 text-muted" />{{ EXEMPLO.nome }}</p>
            <p class="text-sm text-muted">{{ EXEMPLO.descricao }}</p>
          </div>

          <section v-for="g in grupos" :key="g.chave" class="space-y-2">
            <h3 class="flex items-center gap-1.5 text-sm font-medium text-highlighted">
              <UIcon :name="g.icone" class="size-4" :class="g.cor" />{{ g.titulo }} <span class="font-normal text-muted">({{ g.lista.length }})</span>
            </h3>
            <ul class="divide-y divide-default rounded-lg border border-default">
              <li
                v-for="(l, i) in g.lista"
                :key="l.id"
                class="flex items-start gap-3 px-3 py-2.5 animate-[entrada_300ms_ease-out_both]"
                :style="{ animationDelay: `${i * 40}ms` }"
              >
                <UCheckbox v-if="g.chave !== 'fora'" v-model="l.marcado" class="mt-0.5" :aria-label="l.nome" />
                <LogoDoConector v-if="l.conector" :id="l.conector" :nome="l.nome" :icone="l.icone" tamanho="sm" class="mt-0.5" />
                <UIcon v-else :name="l.icone" class="mt-0.5 size-4 shrink-0" :class="g.chave === 'fora' ? 'text-dimmed' : 'text-muted'" />
                <div class="min-w-0 flex-1" :class="g.chave !== 'fora' && !l.marcado ? 'opacity-50' : ''">
                  <p class="text-sm" :class="g.chave === 'fora' ? 'text-muted line-through decoration-dimmed' : 'text-highlighted'">{{ l.nome }}</p>
                  <p class="text-xs text-muted">{{ l.detalhe }}</p>
                  <USelect v-if="l.conflito" v-model="l.escolha" :items="escolhas" value-key="value" size="xs" class="mt-1.5 w-52" :disabled="!l.marcado" :aria-label="im.nomeRepetido" />
                </div>
                <UBadge v-if="l.papel === 'conector'" :label="conectorInstalado(l.conector) ? t.plugins.estaInstalado : t.plugins.precisaInstalar" :color="conectorInstalado(l.conector) ? 'success' : 'neutral'" :variant="conectorInstalado(l.conector) ? 'subtle' : 'outline'" size="sm" class="shrink-0" />
              </li>
            </ul>
          </section>
        </div>
      </Transition>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <template v-if="passo === 'arquivo'">
          <UButton :label="t.editor.cancelar" color="neutral" variant="subtle" @click="aberto = false" />
          <UButton :label="im.ler" icon="i-lucide-file-search" :loading="lendo" :disabled="!arquivo" @click="ler(false)" />
        </template>
        <template v-else>
          <UButton :label="im.voltar" icon="i-lucide-arrow-left" color="neutral" variant="subtle" class="mr-auto" @click="passo = 'arquivo'" />
          <UButton :label="t.editor.cancelar" color="neutral" variant="subtle" @click="aberto = false" />
          <UButton :label="im.importar(marcadas.length)" icon="i-lucide-file-down" :disabled="!marcadas.length" @click="importar" />
        </template>
      </div>
    </template>
  </UModal>
</template>
