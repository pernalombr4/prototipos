<script setup lang="ts">
/**
 * PROPOSTA. O detalhe da caixa, à direita, como o detalhe da credencial em Integrações › Credenciais cadastradas.
 *
 * Responde de onde vem cada coisa da linha da tabela:
 *  - "Configuração": 3 etapas, cada uma dizendo onde é feita. A caixa nasce no ENSPACE; o encaminhamento é feito no
 *    servidor de e-mail do escritório (estado "Feito fora do ENSPACE" até chegar o 1º e-mail); o envio depende do
 *    domínio, verificado na tela Domínios;
 *  - "Onde a caixa é usada": o remetente padrão do workspace e os nós de E-mail que a escolhem.
 * Embaixo, Deletar e Editar, as ações do menu ⋮ da linha.
 */
import type { CaixaDeEmail } from './mocks'
import { dominioDa, remetentePadrao, usosEmFluxos } from './mocks'
import type { Textos } from './textos'
import ComoReceber from './_ComoReceber.vue'

const props = defineProps<{ t: Textos, caixa: CaixaDeEmail | null }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ editar: [caixa: CaixaDeEmail], deletar: [caixa: CaixaDeEmail], verDominio: [id: number] }>()

const dia = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short' }).format(d)
const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)

type EstadoDaEtapa = 'feito' | 'pendente' | 'fora' | 'falhou' | 'naoSeAplica'
const visualDa: Record<EstadoDaEtapa, { icone: string, cor: 'success' | 'warning' | 'info' | 'error' | 'neutral', classe: string }> = {
  feito: { icone: 'i-lucide-circle-check', cor: 'success', classe: 'text-success' },
  pendente: { icone: 'i-lucide-circle-dashed', cor: 'warning', classe: 'text-warning' },
  fora: { icone: 'i-lucide-external-link', cor: 'info', classe: 'text-info' },
  falhou: { icone: 'i-lucide-circle-alert', cor: 'error', classe: 'text-error' },
  naoSeAplica: { icone: 'i-lucide-circle-minus', cor: 'neutral', classe: 'text-dimmed' },
}

const dominio = computed(() => props.caixa ? dominioDa(props.caixa) : null)

const etapas = computed(() => {
  const c = props.caixa
  if (!c) return []
  const e = props.t.caixa.etapas
  const d = dominio.value
  const encaminhamento = !d
    ? { estado: 'naoSeAplica' as EstadoDaEtapa, texto: e.encaminhar.enspace, onde: undefined }
    : c.ultimoRecebido
      ? { estado: 'feito' as EstadoDaEtapa, texto: e.encaminhar.feito(quando(c.ultimoRecebido)), onde: 'servidor' }
      : { estado: 'fora' as EstadoDaEtapa, texto: e.encaminhar.texto(c.email), receber: true, onde: 'servidor' }
  const doDominio = !d
    ? { estado: 'naoSeAplica' as EstadoDaEtapa, texto: e.dominio.enspace, onde: undefined }
    : d.estado === 'verificado'
      ? { estado: 'feito' as EstadoDaEtapa, texto: e.dominio.feito(d.dominio), onde: 'conferencia' }
      : { estado: (d.estado === 'falhou' ? 'falhou' : 'pendente') as EstadoDaEtapa, texto: d.estado === 'falhou' ? e.dominio.falhou(d.dominio) : e.dominio.pendente(d.dominio), onde: 'conferencia' }
  return [
    { chave: 'criar', titulo: e.criar.titulo, estado: 'feito' as EstadoDaEtapa, texto: e.criar.feito(dia(c.created_at)), onde: 'enspace' },
    { chave: 'encaminhar', titulo: e.encaminhar.titulo, ...encaminhamento },
    { chave: 'dominio', titulo: e.dominio.titulo, ...doDominio, dominioId: d?.id },
  ]
})

const usos = computed(() => props.caixa ? usosEmFluxos[props.caixa.id] ?? [] : [])
const ehPadrao = computed(() => !!props.caixa && remetentePadrao.value === props.caixa.id)
</script>

<template>
  <USlideover
    v-model:open="aberto"
    :title="caixa?.name"
    :description="caixa?.email"
    :close="{ 'aria-label': t.detalhe.fechar }"
    :ui="{ content: 'sm:max-w-xl', body: 'flex flex-col gap-5' }"
  >
    <template #body>
      <template v-if="caixa">
        <section class="flex flex-col gap-2">
          <h3 class="text-sm font-semibold text-highlighted">{{ t.caixa.configuracao }}</h3>
          <ol class="flex flex-col gap-2">
            <li v-for="(e, i) in etapas" :key="e.chave" class="flex items-start gap-3 rounded-md border px-4 py-3" :class="e.estado === 'falhou' ? 'border-error/40 bg-error/5' : 'border-default'">
              <UIcon :name="visualDa[e.estado].icone" class="mt-0.5 size-5 shrink-0" :class="visualDa[e.estado].classe" />
              <div class="flex min-w-0 flex-1 flex-col gap-2">
                <div>
                  <p class="flex flex-wrap items-center gap-2 text-sm font-medium text-highlighted">
                    {{ i + 1 }}. {{ e.titulo }}
                    <UBadge :color="visualDa[e.estado].cor" variant="subtle" size="sm">{{ t.caixa.estadoDaEtapa[e.estado] }}</UBadge>
                  </p>
                  <p class="mt-0.5 text-sm text-muted">{{ e.texto }}</p>
                  <p v-if="e.onde" class="mt-1 flex items-center gap-1 text-xs text-dimmed"><UIcon :name="e.onde === 'enspace' || e.onde === 'conferencia' ? 'i-lucide-app-window' : 'i-lucide-server'" class="size-3.5" />{{ t.caixa.onde[e.onde] }}</p>
                </div>
                <ComoReceber v-if="'receber' in e && e.receber" :t="t" :caixa="caixa" sem-texto />
                <UButton
                  v-if="'dominioId' in e && e.dominioId != null"
                  :label="t.caixa.etapas.dominio.acao"
                  icon="i-lucide-globe"
                  color="neutral"
                  variant="outline"
                  size="xs"
                  class="self-start"
                  @click="emit('verDominio', e.dominioId!)"
                />
              </div>
            </li>
          </ol>
        </section>

        <section class="flex flex-col gap-2">
          <h3 class="text-sm font-semibold text-highlighted">{{ t.caixa.uso }}</h3>
          <ul class="flex flex-col gap-1.5 text-sm">
            <li v-if="ehPadrao" class="flex items-start gap-2"><UIcon name="i-lucide-star" class="mt-0.5 size-4 shrink-0 text-primary" />{{ t.caixa.usoPadrao }}</li>
            <li v-for="u in usos" :key="u.no" class="flex items-start gap-2"><UIcon name="i-lucide-workflow" class="mt-0.5 size-4 shrink-0 text-muted" />{{ t.caixa.usoNo(u.no, u.fluxo) }}</li>
            <li v-if="!ehPadrao && !usos.length" class="text-muted">{{ t.caixa.semUso }}</li>
          </ul>
        </section>
      </template>
    </template>

    <template #footer>
      <div v-if="caixa" class="flex w-full items-center gap-2">
        <UButton :label="t.caixas.deletar" icon="i-lucide-trash-2" color="error" variant="ghost" @click="emit('deletar', caixa)" />
        <UButton class="ml-auto" :label="t.caixa.editar" icon="i-lucide-pencil" color="neutral" variant="outline" @click="emit('editar', caixa)" />
      </div>
    </template>
  </USlideover>
</template>
