<script setup lang="ts">
/**
 * E-mail enviado em arquivo: exportar o e-mail como PDF, PNG ou JPEG.
 *
 * A demanda (2026-12-08): o cliente envia o e-mail, tira print, cola num .docx e converte em PDF para guardar como
 * comprovante. O ENSPACE passa a gerar o arquivo do e-mail, na fase 1 em PDF e em imagem.
 *
 * As 3 telas da jornada, pelo menu lateral:
 *  1. Configurações › E-mails › E-mails Enviados: "Exportar" no menu da linha e no topo da janela Ver E-mail;
 *  2. Categorias › Contratos › item, pasta E-mails: o mesmo, mais "Salvar num campo do item";
 *  3. Configurações › Estrutura › Spaceflow › fluxo 524: a seção "Arquivo do e-mail" no nó E-mail, com o arquivo
 *     na saída do nó.
 *
 * Tudo em memória. Recarregar volta ao começo.
 */
import type { UploadFile } from '@be-enlighten/enspace-sdk-schemas'
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import CascaDoEnspace from './_CascaDoEnspace.vue'
import ListaDeEmails from './_ListaDeEmails.vue'
import VerEmail from './_VerEmail.vue'
import ExportarEmail from './_ExportarEmail.vue'
import TelaDoItem from './_TelaDoItem.vue'
import EditorDoSpaceflow from './_EditorDoSpaceflow.vue'
import ModalDoNoEmail from './_ModalDoNoEmail.vue'
import type { ConfiguracaoDoNo } from './_ModalDoNoEmail.vue'
import type { EmailEnviado } from './mocks'
import { camposDeArquivo, emails, emailsDoItem, emailsIniciais, fluxo, item, pessoaLogada, reiniciarDados, workspace } from './mocks'
import { textos } from './textos'

definePageMeta({
  titulo: 'E-mail enviado em arquivo',
  descricao: 'Exportar o e-mail enviado em PDF, PNG ou JPEG: na tela E-mails Enviados, na pasta E-mails do item (com Salvar no item) e como saída do nó E-mail no Spaceflow.',
  status: 'em-revisao',
  atualizado: '2026-12-08',
  tela: 'E-mails Enviados, pasta E-mails do item e nó E-mail do Spaceflow',
})

const t = useTextos(textos)

/* ------------------------------------------------------------------ *
 * ANDAIME: tela, versão e estado. Não é proposta.                     *
 * ------------------------------------------------------------------ */
type Tela = 'enviados' | 'item' | 'spaceflow'
type Estado = 'cheio' | 'vazio' | 'carregando' | 'erro'

const tela = ref<Tela>('enviados')
const versao = ref<'hoje' | 'proposta'>('proposta')
const estado = ref<Estado>('cheio')
const simularFalha = ref(false)
const estados: { value: Estado, label: string }[] = [
  { value: 'cheio', label: 'Com e-mails' },
  { value: 'vazio', label: 'Sem e-mails' },
  { value: 'carregando', label: 'Carregando' },
  { value: 'erro', label: 'Erro ao carregar' },
]

/* ---------- listas ---------- */

const listaDoItem = computed(() => emailsDoItem(emails.value))
const pasta = ref('emails')
const destaque = ref<string | null>(null)

function recarregar() {
  estado.value = 'carregando'
  setTimeout(() => { estado.value = 'cheio' }, 900)
}

/* ---------- Ver E-mail e Exportar ---------- */

const emailAberto = ref<EmailEnviado | null>(null)
const verAberto = ref(false)
const exportarAberto = ref(false)

function ver(e: EmailEnviado) {
  emailAberto.value = e
  verAberto.value = true
}

function exportar(e: EmailEnviado) {
  emailAberto.value = e
  exportarAberto.value = true
}

const toast = useToast()

function baixado(nome: string) {
  toast.add({ title: t.value.exportar.toastBaixado(nome), color: 'success', icon: 'i-lucide-circle-check' })
}

function salvo(nome: string, slug: string) {
  const campo = camposDeArquivo.value.find(c => c.slug === slug)
  if (!campo) return
  campo.arquivos.push({ id: Date.now(), name: nome, url: '#', mime: nome.endsWith('.pdf') ? 'application/pdf' : nome.endsWith('.png') ? 'image/png' : 'image/jpeg' } as UploadFile)
  destaque.value = slug
  setTimeout(() => { if (destaque.value === slug) destaque.value = null }, 12000)
  toast.add({
    title: t.value.exportar.toastSalvo(nome, campo.nome),
    color: 'success',
    duration: 10000,
    icon: 'i-lucide-circle-check',
    actions: [{ label: t.value.exportar.verNoItem, color: 'neutral', variant: 'outline', icon: 'i-lucide-arrow-right', onClick: () => { pasta.value = 'visaoGeral' } }],
  })
}

/* ---------- Reenviar (cópia do develop: confirmação Sim e Não) ---------- */

const reenviarAberto = ref(false)
const reenviando = ref(false)
function pedirReenvio(e: EmailEnviado) {
  emailAberto.value = e
  reenviarAberto.value = true
}
async function reenviar() {
  reenviando.value = true
  await new Promise(r => setTimeout(r, 700))
  reenviando.value = false
  reenviarAberto.value = false
  toast.add({ title: t.value.enviados.reenviado, color: 'success', icon: 'i-lucide-circle-check' })
}

/* ---------- Spaceflow ---------- */

const configInicial = (): ConfiguracaoDoNo => ({
  nome: 'E-mail',
  assunto: emailsIniciais[0]!.subject,
  corpo: '<p>Prezada equipe, o contrato 2026-118 vence em 15/01/2027. Para renovar, responda este e-mail até 10/01/2027.</p>',
  para: ['cliente.teste@example.com'],
  cc: [],
  bcc: [],
  responder: [],
  formato: 'pdf',
  nomeDoArquivo: '',
})
const configDoNo = ref<ConfiguracaoDoNo>(configInicial())
const noAberto = ref(false)
const noModificado = ref(false)

function abrirNo() {
  noAberto.value = false
  nextTick(() => { noAberto.value = true })
}

/* ---------- navegação ---------- */

function irPara(t: Tela) {
  tela.value = t
  verAberto.value = false
  exportarAberto.value = false
  noAberto.value = false
  if (t === 'item') pasta.value = 'emails'
  if (t === 'spaceflow') setTimeout(() => { noAberto.value = true }, 400)
}

function irPeloMenu(chave: string) {
  if (chave === 'enviados') irPara('enviados')
  else if (chave === 'contratos') irPara('item')
  else if (chave === 'spaceflow') irPara('spaceflow')
}

function reiniciar() {
  reiniciarDados()
  configDoNo.value = configInicial()
  noModificado.value = false
  versao.value = 'proposta'
  estado.value = 'cheio'
  simularFalha.value = false
  destaque.value = null
  irPara('enviados')
}

const trilha = computed(() => {
  const r = t.value.trilha
  if (tela.value === 'enviados') return [r.configuracoes, r.emails, r.enviados]
  if (tela.value === 'item') return [r.categorias, r.contratos, item.reference]
  return [r.configuracoes, r.dados, r.spaceflows, fluxo.id]
})
</script>

<template>
  <div>
    <CascaDoEnspace
      :t="t"
      :workspace="workspace.nome"
      :slug="workspace.slug"
      :ativo="tela === 'item' ? 'contratos' : tela"
      :trilha="trilha"
      :iniciais="pessoaLogada.iniciais"
      @ir="irPeloMenu"
    >
      <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
        <ListaDeEmails
          v-if="tela === 'enviados'"
          key="enviados"
          :t="t"
          :emails="emails"
          :versao="versao"
          :estado="estado"
          @ver="ver"
          @exportar="exportar"
          @reenviar="pedirReenvio"
          @recarregar="recarregar"
        />
        <TelaDoItem
          v-else-if="tela === 'item'"
          key="item"
          v-model:pasta="pasta"
          :t="t"
          :versao="versao"
          :estado="estado"
          :emails="listaDoItem"
          :campos="camposDeArquivo"
          :destaque="destaque"
          @ver="ver"
          @exportar="exportar"
          @reenviar="pedirReenvio"
          @recarregar="recarregar"
        />
        <EditorDoSpaceflow
          v-else
          key="spaceflow"
          :t="t"
          :versao="versao"
          :formato="configDoNo.formato"
          :nome-do-no="configDoNo.nome"
          :modificado="noModificado"
          @abrir-no="abrirNo"
        />
      </Transition>
    </CascaDoEnspace>

    <VerEmail v-model:open="verAberto" :t="t" :email="emailAberto" :versao="versao" @exportar="exportar" />

    <ExportarEmail
      v-model:open="exportarAberto"
      :t="t"
      :email="emailAberto"
      :workspace="workspace.nome"
      :gerado-por="pessoaLogada.nome"
      :no-item="tela === 'item'"
      :campos="camposDeArquivo"
      :simular-falha="simularFalha"
      @baixado="baixado"
      @salvo="salvo"
    />

    <ModalDoNoEmail
      v-model:open="noAberto"
      v-model:config="configDoNo"
      :t="t"
      :versao="versao"
      :focar-arquivo="versao === 'proposta'"
      @salvar="noModificado = true"
    />

    <!-- Reenviar (cópia do develop) -->
    <UModal v-model:open="reenviarAberto" :title="t.enviados.reenviadoConfirmar" :description="emailAberto?.subject" :ui="{ content: 'sm:max-w-md' }">
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.enviados.nao" color="neutral" variant="outline" @click="reenviarAberto = false" />
          <UButton :label="t.enviados.sim" :loading="reenviando" @click="reenviar" />
        </div>
      </template>
    </UModal>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo · tela</span>
        <UButton
          v-for="o in ([{ v: 'enviados', r: 'E-mails Enviados' }, { v: 'item', r: 'Pasta E-mails do item' }, { v: 'spaceflow', r: 'Nó E-mail no Spaceflow' }] as const)"
          :key="o.v"
          :label="o.r"
          size="xs"
          class="transition-transform hover:-translate-y-0.5"
          :color="tela === o.v ? 'primary' : 'neutral'"
          :variant="tela === o.v ? 'solid' : 'subtle'"
          @click="irPara(o.v)"
        />
        <USeparator orientation="vertical" class="mx-1 h-5" />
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
        <template v-if="tela !== 'spaceflow'">
          <USelect v-model="estado" :items="estados" size="xs" class="w-40" aria-label="Estado da lista" />
          <USwitch v-if="versao === 'proposta'" v-model="simularFalha" size="xs" label="Simular falha ao gerar" />
        </template>
        <UButton v-else label="Abrir o nó" icon="i-lucide-mouse-pointer-click" size="xs" color="neutral" variant="outline" @click="abrirNo" />
        <UButton label="Reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/email-em-arquivo"
          />
        </span>
      </div>
    </div>
  </div>
</template>
