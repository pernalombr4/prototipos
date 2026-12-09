<script setup lang="ts">
/**
 * Nó HTTP com arquivo e token com renovação.
 *
 * A demanda (2026-12-08): um cliente do setor jurídico integra sistemas externos que devolvem PDF e pedem login com
 * token JWT que vence. O nó Requisição HTTP do Spaceflow passa a receber arquivo, enviar arquivo e renovar o token
 * sozinho.
 *
 * As 3 telas da jornada:
 *  1. Configurações › Estrutura › Spaceflow › fluxo 2032: os 2 nós HTTP (Protocolar petição envia arquivo; Baixar
 *     certidão do processo recebe arquivo);
 *  2. a execução do fluxo (aba Execuções), com o sucesso e os 4 erros;
 *  3. Configurações › Integrações › Credenciais: o tipo "Token com renovação".
 *
 * Tudo em memória. Recarregar volta ao começo.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import EditorDoSpaceflow from './_EditorDoSpaceflow.vue'
import ModalDoNoHttp from './_ModalDoNoHttp.vue'
import Execucao from './_Execucao.vue'
import TelaDeCredenciais from './_TelaDeCredenciais.vue'
import ModalDaCredencial from './_ModalDaCredencial.vue'
import type { Cenario, ConfiguracaoHttp, Credencial, IdDoNoHttp } from './mocks'
import { configuracaoDeHoje, configuracoes, credenciais, fluxo, pessoaLogada, reiniciarDados, workspace } from './mocks'
import { textos } from './textos'

definePageMeta({
  titulo: 'Nó HTTP com arquivo e token com renovação',
  descricao: 'O nó Requisição HTTP do Spaceflow recebe arquivo na resposta, envia arquivo no corpo e usa uma credencial que faz o login e renova o token JWT sozinha.',
  status: 'em-revisao',
  atualizado: '2026-12-08',
  tela: 'Nó Requisição HTTP, execução do fluxo e Credenciais',
})

const t = useTextos(textos)
const toast = useToast()

/* ------------------------------------------------------------------ *
 * ANDAIME: tela, versão e cenário. Não é proposta.                    *
 * ------------------------------------------------------------------ */
type Tela = 'editor' | 'execucao' | 'credenciais'

const tela = ref<Tela>('editor')
const versao = ref<'hoje' | 'proposta'>('proposta')
const cenario = ref<Cenario>('sucesso')
const simularFalha = ref(false)
const cenarios: { value: Cenario, label: string }[] = [
  { value: 'sucesso', label: 'Sucesso (token renovado, PDF guardado)' },
  { value: 'naoEArquivo', label: 'Erro: a resposta não é arquivo' },
  { value: 'acimaDoLimite', label: 'Erro: arquivo acima do limite' },
  { value: 'falhaNoToken', label: 'Erro: falha ao obter o token' },
  { value: 'tokenRecusado', label: 'Erro: token recusado após renovar' },
]

/* ---------- nó HTTP ---------- */

const noId = ref<IdDoNoHttp>('certidao')
const noAberto = ref(false)
const abaInicial = ref<'requisicao' | 'resposta'>('requisicao')
const modificados = ref<IdDoNoHttp[]>([])
const deHoje = ref<Record<IdDoNoHttp, ConfiguracaoHttp>>({ protocolar: configuracaoDeHoje('protocolar'), certidao: configuracaoDeHoje('certidao') })

const configDoNo = computed<ConfiguracaoHttp>({
  get: () => versao.value === 'hoje' ? deHoje.value[noId.value] : configuracoes.value[noId.value],
  set: (c) => {
    if (versao.value === 'hoje') deHoje.value[noId.value] = c
    else configuracoes.value[noId.value] = c
  },
})

function abrirNo(id: IdDoNoHttp, aba: 'requisicao' | 'resposta' = 'requisicao') {
  noId.value = id
  abaInicial.value = aba
  noAberto.value = false
  nextTick(() => { noAberto.value = true })
}

function noSalvo() {
  if (!modificados.value.includes(noId.value)) modificados.value.push(noId.value)
}

/* ---------- credenciais ---------- */

const credencialAberta = ref(false)
const credencialEmEdicao = ref<Credencial | null>(null)

function novaCredencial() {
  credencialEmEdicao.value = null
  credencialAberta.value = true
}

function editarCredencial(c: Credencial) {
  credencialEmEdicao.value = c
  credencialAberta.value = true
}

function credencialSalva(nome: string, nova: boolean) {
  toast.add({ title: nova ? t.value.credencial.toastCriada(nome) : t.value.credencial.toastSalva(nome), color: 'success', icon: 'i-lucide-circle-check' })
}

function abrirCredencialDoTribunal() {
  irPara('credenciais')
  const c = credenciais.value.find(c => c.id === 41)
  if (c) setTimeout(() => editarCredencial(c), 300)
}

/* ---------- navegação ---------- */

function irPara(destino: Tela) {
  tela.value = destino
  noAberto.value = false
  credencialAberta.value = false
}

function irPeloMenu(chave: string) {
  if (chave === 'spaceflow') irPara('editor')
  else if (chave === 'credenciais') irPara('credenciais')
}

function reiniciar() {
  reiniciarDados()
  deHoje.value = { protocolar: configuracaoDeHoje('protocolar'), certidao: configuracaoDeHoje('certidao') }
  modificados.value = []
  versao.value = 'proposta'
  cenario.value = 'sucesso'
  simularFalha.value = false
  irPara('editor')
}

const trilha = computed(() => {
  const r = t.value.trilha
  if (tela.value === 'credenciais') return [r.configuracoes, r.integracoes, r.credenciais]
  return [r.configuracoes, r.dados, r.spaceflows, fluxo.id]
})
</script>

<template>
  <div>
    <CascaDoEnspace
      :t="t"
      :workspace="workspace.nome"
      :slug="workspace.slug"
      :ativo="tela === 'credenciais' ? 'credenciais' : 'spaceflow'"
      :trilha="trilha"
      :iniciais="pessoaLogada.iniciais"
      @ir="irPeloMenu"
    >
      <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
        <EditorDoSpaceflow
          v-if="tela === 'editor'"
          key="editor"
          :t="t"
          :modificados="modificados"
          @abrir-no="abrirNo"
          @execucoes="irPara('execucao')"
        />
        <Execucao
          v-else-if="tela === 'execucao'"
          key="execucao"
          :t="t"
          :cenario="cenario"
          @credencial="abrirCredencialDoTribunal"
        />
        <TelaDeCredenciais
          v-else
          key="credenciais"
          :t="t"
          :versao="versao"
          @nova="novaCredencial"
          @editar="editarCredencial"
        />
      </Transition>
    </CascaDoEnspace>

    <ModalDoNoHttp
      :id="noId"
      :key="`${noId}-${versao}`"
      v-model:open="noAberto"
      v-model:config="configDoNo"
      :t="t"
      :versao="versao"
      :aba-inicial="abaInicial"
      @salvar="noSalvo"
      @gerenciar-credenciais="irPara('credenciais')"
    />

    <ModalDaCredencial
      v-model:open="credencialAberta"
      :t="t"
      :versao="versao"
      :credencial="credencialEmEdicao"
      :simular-falha="simularFalha"
      @salva="credencialSalva"
    />

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo · tela</span>
        <UButton
          v-for="o in ([{ v: 'editor', r: 'Fluxo no Spaceflow' }, { v: 'execucao', r: 'Execução' }, { v: 'credenciais', r: 'Credenciais' }] as const)"
          :key="o.v"
          :label="o.r"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="tela === o.v ? 'primary' : 'neutral'"
          :variant="tela === o.v ? 'solid' : 'subtle'"
          @click="irPara(o.v)"
        />
        <USeparator orientation="vertical" class="mx-1 h-5" />
        <template v-if="tela !== 'execucao'">
          <UButton
            v-for="v in (['hoje', 'proposta'] as const)"
            :key="v"
            :label="v === 'hoje' ? 'Como é hoje' : 'Proposta'"
            size="xs"
            class="transition-transform hover:-translate-y-0.5"
            :color="versao === v ? 'primary' : 'neutral'"
            :variant="versao === v ? 'solid' : 'subtle'"
            @click="versao = v"
          />
        </template>
        <template v-if="tela === 'editor'">
          <UButton label="Abrir: enviar arquivo" icon="i-lucide-upload" size="xs" color="neutral" variant="outline" @click="abrirNo('protocolar')" />
          <UButton label="Abrir: receber arquivo" icon="i-lucide-download" size="xs" color="neutral" variant="outline" @click="abrirNo('certidao', 'resposta')" />
        </template>
        <USelect v-else-if="tela === 'execucao'" v-model="cenario" :items="cenarios" size="xs" class="w-72" aria-label="Cenário da execução" />
        <USwitch v-else-if="versao === 'proposta'" v-model="simularFalha" size="xs" label="Simular falha no login" />
        <UButton label="Reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/no-http-com-arquivo"
          />
        </span>
      </div>
    </div>
  </div>
</template>
