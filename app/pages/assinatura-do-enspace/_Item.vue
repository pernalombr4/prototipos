<script setup lang="ts">
/**
 * A tela do item criado pelo formulário com assinatura. A base é a tela dedicada do item (nome, referência, abas, campos em 2 colunas).
 *
 * PROPOSTA: no lugar do campo de desenhar, um quadro ao lado dos campos mostra o envelope ligado ao item: status, quem assinou, o PDF assinado e o
 * link para o envelope. Quando um campo usado no documento muda depois da assinatura, o aviso fica logo abaixo das abas
 * e oferece enviar uma nova versão. O documento assinado não muda.
 */
import { ENVELOPE, itemContrato, pessoaPorId } from './mocks'
import { assinados, criarEnvelope, envelopePorId, estado, signatarios } from './estado'
import { corDoParticipante, corDoStatus } from './cores'
import { dataHora } from './formato'
import type { Textos } from './textos'
import LogoDoProvedor from './_LogoDoProvedor.vue'

const props = defineProps<{ t: Textos }>()
const emit = defineEmits<{ envelope: [number] }>()
const toast = useToast()
const i = computed(() => props.t.item)
const loc = computed(() => props.t.locale)

const envelopeId = ref<number>(ENVELOPE.contratoLima)
const e = computed(() => envelopePorId(envelopeId.value)!)
const aba = ref('dados')
const abas = computed(() => [
  { label: i.value.abas.dados, value: 'dados' },
  { label: i.value.abas.arquivos, value: 'arquivos' },
  { label: i.value.abas.historico, value: 'historico' },
  { label: i.value.abas.tarefas, value: 'tarefas' },
])

const valor = (chave: string) => chave === 'valorMensal' && estado.itemEditado ? itemContrato.valorEditado : itemContrato.campos.find(c => c.chave === chave)!.valor
const iniciais = (n: string) => n.split(' ').map(x => x[0]).slice(0, 2).join('')

const mostrarAviso = computed(() => estado.itemEditado && envelopeId.value === ENVELOPE.contratoLima)
const enviando = ref(false)
function novaVersao() {
  enviando.value = true
  setTimeout(() => {
    const antigo = envelopePorId(ENVELOPE.contratoLima)!
    envelopeId.value = criarEnvelope({
      titulo: `${antigo.title} (v2)`,
      provedor: 'enspace',
      tipo: antigo.tipoDeDocumento,
      arquivo: antigo.documento.nome.replace('.pdf', '-v2.pdf'),
      prazoDias: estado.provedor.prazoDias,
      participantes: antigo.participantes.map(p => ({ nome: p.nome, email: p.email, papel: p.papel, ordem: p.ordem, verificacao: p.verificacao, telefone: p.telefone })),
    })
    enviando.value = false
    toast.add({ title: i.value.novaVersaoFeita, description: i.value.novaVersaoDesc, icon: 'i-lucide-send', color: 'success' })
  }, 900)
}
</script>

<template>
  <div class="min-h-0 flex-1 overflow-y-auto">
    <div class="mx-auto max-w-6xl space-y-4 px-6 py-5">
      <header class="flex flex-wrap items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="font-mono text-xs text-muted">{{ itemContrato.reference }}</p>
          <h1 class="text-xl font-semibold text-highlighted">{{ itemContrato.nome }}</h1>
        </div>
        <span class="text-xs text-muted">{{ i.salvo }}</span>
      </header>

      <UTabs v-model="aba" :items="abas" :content="false" variant="link" class="border-b border-default" />

      <Transition enter-active-class="transition-[opacity,transform] duration-200" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition-opacity duration-150" leave-to-class="opacity-0">
        <UAlert
          v-if="mostrarAviso"
          color="warning"
          variant="subtle"
          icon="i-lucide-file-diff"
          :title="i.mudou"
          :description="i.mudouTexto(t.item.nomes.valorMensal!, itemContrato.valorAssinado, itemContrato.valorEditado, pessoaPorId.get(itemContrato.editadoPor)!.nome, dataHora(itemContrato.editadoEm, loc))"
          :actions="[{ label: i.novaVersao, color: 'warning', variant: 'outline', icon: 'i-lucide-send', loading: enviando, onClick: novaVersao }]"
        />
      </Transition>

      <div class="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <section class="grid gap-x-6 gap-y-4 rounded-lg border border-default bg-default p-5 sm:grid-cols-2">
          <div v-for="c in itemContrato.campos" :key="c.chave" class="space-y-1">
            <p class="text-xs font-medium text-muted">{{ i.nomes[c.chave] }}</p>
            <p class="text-sm text-highlighted" :class="c.chave === 'valorMensal' && mostrarAviso && 'font-medium'">{{ valor(c.chave) }}</p>
            <p v-if="c.chave === 'valorMensal' && mostrarAviso" class="flex items-center gap-1 text-xs text-warning"><UIcon name="i-lucide-file-lock-2" class="size-3.5" />{{ i.assinadoNoDocumento(itemContrato.valorAssinado) }}</p>
          </div>
        </section>

        <!-- O envelope ligado ao item -->
        <section class="rounded-lg border border-default bg-default" aria-labelledby="campo-assinatura">
          <header class="flex flex-wrap items-center justify-between gap-2 border-b border-default px-4 py-3">
            <h2 id="campo-assinatura" class="flex items-center gap-2 text-sm font-semibold text-highlighted"><UIcon name="i-lucide-signature" class="size-4 text-primary" />{{ i.campoAssinatura }}</h2>
            <UBadge :key="e.status" :label="t.status[e.status]" :color="corDoStatus[e.status]" variant="soft" class="animate-[entrada_.25s_ease-out_both]" />
          </header>
          <div class="space-y-3 px-4 py-3">
            <div class="flex items-center justify-between gap-2 text-sm">
              <LogoDoProvedor :id="e.provider" tamanho="sm" />
              <span class="text-xs tabular-nums text-muted">{{ e.completed_at ? i.concluidoEm(dataHora(e.completed_at, loc)) : i.assinadoPor(assinados(e), signatarios(e).length) }}</span>
            </div>
            <ul class="divide-y divide-default rounded-md border border-default">
              <li v-for="p in e.participantes" :key="p.id" class="flex items-center gap-2 px-3 py-2">
                <UAvatar :text="iniciais(p.nome)" size="2xs" />
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-sm text-highlighted">{{ p.nome }}</span>
                  <span class="text-xs text-muted">{{ t.papeis[p.papel] }}</span>
                </span>
                <UBadge :label="t.statusParticipante[p.status]" :color="corDoParticipante[p.status]" :variant="p.status === 'queued' ? 'outline' : 'soft'" size="sm" />
              </li>
            </ul>
            <div class="flex flex-wrap gap-2">
              <UButton v-if="e.assinado" :label="i.verDocumento" icon="i-lucide-file-lock-2" color="neutral" variant="outline" size="sm" @click="toast.add({ title: e.assinado!.nome, icon: 'i-lucide-download', color: 'neutral' })" />
              <UButton :label="i.verEnvelope" icon="i-lucide-arrow-up-right" color="neutral" variant="outline" size="sm" @click="emit('envelope', e.id)" />
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
