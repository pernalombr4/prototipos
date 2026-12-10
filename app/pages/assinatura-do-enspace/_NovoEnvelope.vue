<script setup lang="ts">
/**
 * Novo envelope. Cópia do modal do develop (3 abas: Envelope, Documento, Participantes; Ordem, Nome, E-mail e Papel).
 *
 * PROPOSTA, só com a Assinatura ENSPACE:
 * - Credencial some do caminho: o provedor não pede;
 * - "Tipo de documento" e "Prazo para assinar" na aba Envelope;
 * - a coluna Verificação por participante, com o padrão da página do provedor, e o Celular quando o canal pede;
 * - o nível jurídico ao vivo no rodapé e os 2 avisos: o tipo pede ICP-Brasil (leva à Certisign) ou pede avançada
 *   (exige o código de todos);
 * - o botão principal é Enviar para assinatura: o envelope sai na hora.
 */
import type { Papel, ProvedorId, TipoDeDocumento, Verificacao } from './mocks'
import { nivelDe, provedorPorId, provedores, tiposDeDocumento, verificacoes } from './mocks'
import { criarEnvelope, estado } from './estado'
import { iconeDaVerificacao } from './cores'
import type { Textos } from './textos'
import Nivel from './_Nivel.vue'

const props = defineProps<{ t: Textos }>()
const aberto = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ criado: [number] }>()
const toast = useToast()
const v = computed(() => props.t.novo)

interface Linha { ordem: number, nome: string, email: string, papel: Papel, verificacao: Verificacao[], celular: string }
const novaLinha = (o: Partial<Linha> = {}): Linha => ({ ordem: 1, nome: '', email: '', papel: 'signer', verificacao: [...estado.provedor.verificacaoPadrao], celular: '', ...o })

const aba = ref('envelope')
const titulo = ref('')
const descricao = ref('')
const provedor = ref<ProvedorId>('enspace')
const credencial = ref<string | undefined>()
const tipo = ref<TipoDeDocumento>('contrato')
const prazo = ref(estado.provedor.prazoDias)
const arquivos = ref<string[]>([])
const chancela = ref(false)
const linhas = ref<Linha[]>([])

watch(aberto, (a) => {
  if (!a) return
  aba.value = 'envelope'
  titulo.value = 'Aditivo de prazo · Obra Vila Verde (60 dias)'
  descricao.value = ''
  provedor.value = 'enspace'
  credencial.value = undefined
  tipo.value = 'contrato'
  prazo.value = estado.provedor.prazoDias
  arquivos.value = ['aditivo-prazo-vila-verde-60-dias.pdf']
  linhas.value = [
    novaLinha({ nome: 'Rafael Souza', email: 'rafael.souza@empreiteira.example' }),
    novaLinha({ ordem: 2, nome: 'Bruno Tavares', email: 'bruno.tavares@vertice.example', papel: 'approver' }),
  ]
}, { immediate: true })

const enspace = computed(() => provedor.value === 'enspace')
const itensProvedor = computed(() => provedores.map(p => ({ label: p.id === 'enspace' ? props.t.provedor.titulo : p.nome, value: p.id })))
const itensCredencial = computed(() => (provedorPorId.get(provedor.value)?.credenciais ?? []).map(c => ({ label: c, value: c })))
const itensTipo = computed(() => tiposDeDocumento.map(x => ({ label: props.t.tiposDoc[x.id]!, value: x.id })))
const itensPapel = computed(() => (['signer', 'approver', 'witness', 'viewer'] as Papel[]).map(p => ({ label: props.t.papeis[p]!, value: p })))
const itensVerificacao = computed(() => verificacoes.map(x => ({ label: props.t.verificacoes[x]!.curto, value: x, icon: iconeDaVerificacao[x] })))
const prazos = computed(() => [3, 7, 15, 30].map(n => ({ label: props.t.provedor.dias(n), value: n })))
watch(provedor, () => { credencial.value = itensCredencial.value[0]?.value })

function mudarVerificacao(l: Linha, nova: Verificacao[]) {
  const acrescentou = nova.find(x => !l.verificacao.includes(x))
  if (acrescentou === 'link') l.verificacao = ['link']
  else if (acrescentou) l.verificacao = nova.filter(x => x !== 'link')
  else l.verificacao = nova.length ? nova : ['link']
}
const precisaCelular = (l: Linha) => l.verificacao.some(x => x === 'codigoSms' || x === 'codigoWhatsapp')

const quemAssina = computed(() => linhas.value.filter(l => l.papel !== 'viewer'))
const nivel = computed(() => nivelDe(quemAssina.value.map(l => l.verificacao)))
const minimo = computed(() => tiposDeDocumento.find(x => x.id === tipo.value)!.minimo)
const pedeQualificada = computed(() => enspace.value && minimo.value === 'qualificada')
const pedeAvancada = computed(() => enspace.value && minimo.value === 'avancada' && nivel.value === 'simples')

function exigirCodigo() {
  for (const l of quemAssina.value) if (l.verificacao.includes('link')) l.verificacao = ['codigoEmail']
}
function usarCertisign() {
  provedor.value = 'certisign'
  aba.value = 'envelope'
}

const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
const erros = computed(() => {
  const x: string[] = []
  if (!titulo.value.trim()) x.push('titulo')
  if (!enspace.value && !credencial.value) x.push('credencial')
  if (!arquivos.value.length) x.push('arquivo')
  if (!linhas.value.length || linhas.value.some(l => !l.nome.trim() || !emailOk(l.email))) x.push('participantes')
  if (enspace.value && linhas.value.some(l => precisaCelular(l) && !l.celular.trim())) x.push('celular')
  if (pedeQualificada.value || pedeAvancada.value) x.push('nivel')
  return x
})

const enviando = ref(false)
function enviar() {
  enviando.value = true
  setTimeout(() => {
    const id = criarEnvelope({
      titulo: titulo.value,
      provedor: provedor.value,
      tipo: tipo.value,
      arquivo: arquivos.value[0]!,
      prazoDias: prazo.value,
      participantes: linhas.value.map(l => ({ nome: l.nome, email: l.email, papel: l.papel, ordem: l.ordem, verificacao: l.verificacao, telefone: l.celular || undefined })),
    })
    enviando.value = false
    aberto.value = false
    const primeiros = linhas.value.filter(l => l.ordem === Math.min(...linhas.value.map(x => x.ordem))).length
    toast.add({ title: v.value.enviado, description: v.value.enviadoDesc(primeiros), icon: 'i-lucide-send', color: 'success' })
    emit('criado', id)
  }, 900)
}
function salvarRascunho() {
  aberto.value = false
  toast.add({ title: 'Fora do escopo deste protótipo', description: 'O rascunho funciona como no protótipo do módulo de assinaturas.', icon: 'i-lucide-info', color: 'neutral' })
}

const abas = computed(() => [
  { label: v.value.abas.envelope, value: 'envelope', icon: 'i-lucide-mail' },
  { label: v.value.abas.documento, value: 'documento', icon: 'i-lucide-file-text', badge: arquivos.value.length || undefined },
  { label: v.value.abas.participantes, value: 'participantes', icon: 'i-lucide-users', badge: linhas.value.length || undefined },
])
</script>

<template>
  <UModal v-model:open="aberto" :title="v.titulo" :description="enspace ? v.subtituloEnspace : v.subtitulo" :ui="{ content: 'max-w-4xl' }">
    <template #body>
      <UTabs v-model="aba" :items="abas" :content="false" variant="link" class="mb-5" />

      <Transition mode="out-in" enter-active-class="transition-opacity duration-150" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-75" leave-to-class="opacity-0">
        <!-- Envelope -->
        <div v-if="aba === 'envelope'" key="envelope" class="space-y-4">
          <UFormField :label="v.tituloCampo" required>
            <UInput v-model="titulo" class="w-full" />
          </UFormField>
          <UFormField :label="v.descricao" :hint="`${descricao.length}/500`">
            <UTextarea v-model="descricao" :maxlength="500" :rows="2" class="w-full" />
          </UFormField>
          <div class="grid gap-4 sm:grid-cols-2">
            <UFormField :label="v.provedor" required>
              <USelect v-model="provedor" :items="itensProvedor" value-key="value" :placeholder="v.selecione" class="w-full" />
            </UFormField>
            <UFormField :label="v.credencial" :required="!enspace" :help="enspace ? v.semCredencial : undefined">
              <USelect v-model="credencial" :items="itensCredencial" value-key="value" :placeholder="v.selecioneCredencial" :disabled="enspace" class="w-full" />
            </UFormField>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <UFormField :label="v.tipo" :help="v.tipoAjuda">
              <USelect v-model="tipo" :items="itensTipo" value-key="value" class="w-full" />
            </UFormField>
            <UFormField v-if="enspace" :label="v.prazo">
              <USelect v-model="prazo" :items="prazos" value-key="value" class="w-full" />
            </UFormField>
            <UFormField v-else :label="v.expira" :help="v.opcional">
              <UInput type="date" class="w-full" />
            </UFormField>
          </div>
        </div>

        <!-- Documento -->
        <div v-else-if="aba === 'documento'" key="documento" class="space-y-4">
          <button type="button" class="flex w-full flex-col items-center gap-2 rounded-lg border-2 border-dashed border-accented px-4 py-8 text-sm text-muted transition-colors hover:border-primary/60 hover:bg-primary/5" @click="arquivos.push('anexo-cronograma-vila-verde.pdf')">
            <UIcon name="i-lucide-upload" class="size-6" />
            {{ v.arraste }}
          </button>
          <TransitionGroup tag="ul" class="space-y-2" enter-active-class="transition-[opacity,transform] duration-200" enter-from-class="opacity-0 -translate-y-1">
            <li v-for="(a, i) in arquivos" :key="a + i" class="flex items-center gap-3 rounded-lg border border-default px-3 py-2">
              <UIcon name="i-lucide-file-text" class="size-5 text-muted" />
              <span class="min-w-0 flex-1 truncate text-sm text-highlighted">{{ a }}</span>
              <UButton icon="i-lucide-trash-2" color="error" variant="ghost" size="xs" :aria-label="t.geral.cancelar" @click="arquivos.splice(i, 1)" />
            </li>
          </TransitionGroup>
          <p class="text-xs text-muted">{{ v.unidos }}</p>
          <USwitch v-model="chancela" :label="v.chancela" />
        </div>

        <!-- Participantes -->
        <div v-else key="participantes" class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <p class="text-xs text-muted">{{ v.ordemDica }}</p>
            <UButton :label="v.adicionar" icon="i-lucide-user-plus" color="primary" variant="soft" size="sm" @click="linhas.push(novaLinha({ ordem: Math.max(1, ...linhas.map(l => l.ordem)) }))" />
          </div>
          <div class="overflow-x-auto rounded-lg border border-default">
            <table class="w-full min-w-[40rem] text-sm">
              <thead class="bg-elevated/50 text-left text-xs font-medium text-muted">
                <tr>
                  <th class="px-2 py-2">{{ v.colunas.ordem }}</th>
                  <th class="px-2 py-2">{{ v.colunas.nome }}</th>
                  <th class="px-2 py-2">{{ v.colunas.email }}</th>
                  <th class="px-2 py-2">{{ v.colunas.papel }}</th>
                  <th v-if="enspace" class="px-2 py-2">{{ v.colunas.verificacao }}</th>
                  <th class="w-10" />
                </tr>
              </thead>
              <TransitionGroup tag="tbody" class="divide-y divide-default" enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0">
                <tr v-for="(l, i) in linhas" :key="i" class="align-top">
                  <td class="px-2 py-2"><UInputNumber v-model="l.ordem" :min="1" :max="9" size="sm" orientation="vertical" class="w-16" :aria-label="v.colunas.ordem" /></td>
                  <td class="px-2 py-2"><UInput v-model="l.nome" size="sm" class="w-full min-w-28" :aria-label="v.colunas.nome" /></td>
                  <td class="px-2 py-2"><UInput v-model="l.email" type="email" size="sm" class="w-full min-w-40" :aria-label="v.colunas.email" :color="l.email && !emailOk(l.email) ? 'error' : undefined" /></td>
                  <td class="px-2 py-2"><USelect v-model="l.papel" :items="itensPapel" value-key="value" size="sm" class="w-28" :aria-label="v.colunas.papel" /></td>
                  <td v-if="enspace" class="space-y-1.5 px-2 py-2">
                    <USelectMenu
                      :model-value="l.verificacao"
                      :items="itensVerificacao"
                      value-key="value"
                      multiple
                      size="sm"
                      class="w-44"
                      :search-input="false"
                      :disabled="l.papel === 'viewer'"
                      :aria-label="v.colunas.verificacao"
                      @update:model-value="(x: Verificacao[]) => mudarVerificacao(l, x)"
                    >
                      <template #default>
                        <span class="flex min-w-0 items-center gap-1">
                          <UIcon v-for="x in l.verificacao" :key="x" :name="iconeDaVerificacao[x]!" class="size-3.5 shrink-0" :class="x === 'link' ? 'text-warning' : 'text-primary'" />
                          <span class="truncate">{{ l.verificacao.map(x => t.verificacoes[x]!.curto).join(', ') }}</span>
                        </span>
                      </template>
                    </USelectMenu>
                    <UInput v-if="precisaCelular(l)" v-model="l.celular" size="sm" class="w-44" :placeholder="'+55 11 9 0000-0000'" :aria-label="v.colunas.celular" :color="!l.celular ? 'warning' : undefined" icon="i-lucide-smartphone" />
                    <p v-if="precisaCelular(l) && !l.celular" class="text-xs text-warning">{{ v.celularFalta }}</p>
                  </td>
                  <td class="px-1 py-2"><UButton icon="i-lucide-trash-2" color="error" variant="ghost" size="sm" :aria-label="t.geral.cancelar" :disabled="linhas.length === 1" @click="linhas.splice(i, 1)" /></td>
                </tr>
              </TransitionGroup>
            </table>
          </div>
        </div>
      </Transition>

      <!-- Nível e avisos (só Assinatura ENSPACE) -->
      <Transition enter-active-class="transition-[opacity,transform] duration-200" enter-from-class="opacity-0 translate-y-1">
        <div v-if="enspace" class="mt-5 space-y-3 border-t border-default pt-4">
          <div class="grid items-center gap-3 sm:grid-cols-[10rem_minmax(0,1fr)]">
            <span class="text-sm font-medium text-highlighted">{{ v.nivel }}</span>
            <Nivel :t="t" :nivel="nivel" :minimo="minimo" />
          </div>
          <UAlert
            v-if="pedeQualificada"
            color="error"
            variant="subtle"
            icon="i-lucide-badge-alert"
            :description="v.precisaQualificada(t.tiposDoc[tipo]!)"
            :actions="[{ label: v.usarCertisign, color: 'error', variant: 'outline', icon: 'i-lucide-arrow-right', onClick: usarCertisign }]"
            class="animate-[entrada_.25s_ease-out_both]"
          />
          <UAlert
            v-else-if="pedeAvancada"
            color="warning"
            variant="subtle"
            icon="i-lucide-shield-alert"
            :description="v.precisaAvancada(t.tiposDoc[tipo]!)"
            :actions="[{ label: v.exigirCodigo, color: 'warning', variant: 'outline', icon: 'i-lucide-mail-check', onClick: exigirCodigo }]"
            class="animate-[entrada_.25s_ease-out_both]"
          />
        </div>
      </Transition>
    </template>

    <template #footer>
      <div class="flex w-full flex-wrap items-center justify-end gap-2">
        <UButton :label="t.geral.cancelar" color="neutral" variant="ghost" @click="aberto = false" />
        <UButton :label="v.salvar" color="neutral" variant="outline" :disabled="!titulo" @click="salvarRascunho" />
        <UButton :label="v.enviar" icon="i-lucide-send" :loading="enviando" :disabled="erros.length > 0" @click="enviar" />
      </div>
    </template>
  </UModal>
</template>
