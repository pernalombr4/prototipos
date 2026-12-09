<script setup lang="ts">
/**
 * PROPOSTA. O painel do domínio, à direita, como o painel de "Template de Email" do develop (print dev-06).
 *
 * De cima para baixo:
 *  1. o domínio, o estado e o texto do estado; na falha, o motivo (qual registro sumiu e desde quando);
 *  2. "Conferido em..." e o botão "Verificar agora", com carregamento no botão;
 *  3. os registros, em 2 grupos pelo que cada um libera: "Autenticação do envio" (obrigatório) e "Política DMARC"
 *     (recomendado). Cada grupo diz, em 1 frase, o que se perde sem ele. Cada registro tem Tipo, Nome, Valor com o
 *     botão de copiar, e o próprio estado;
 *  4. "Onde o domínio é usado": as caixas, o remetente padrão e os nós de E-mail dos fluxos. É o que mostra o
 *     tamanho do estrago antes de excluir ou quando a verificação falha (nenhuma referência faz isso; PESQUISA.md).
 */
import type { Dominio, EstadoDoDominio, GrupoDeRegistro } from './mocks'
import { caixas, remetentePadrao, situacaoDe, usosEmFluxos } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  dominio: Dominio | null
  verificando: boolean
}>()

const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ verificar: [dominio: Dominio], criarCaixa: [dominio: Dominio] }>()

const toast = useToast()
const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)
const dia = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short' }).format(d)

const corDo: Record<EstadoDoDominio, 'success' | 'warning' | 'error'> = { verificado: 'success', pendente: 'warning', falhou: 'error' }
const iconeDo: Record<EstadoDoDominio, string> = { verificado: 'i-lucide-circle-check', pendente: 'i-lucide-clock', falhou: 'i-lucide-circle-alert' }

const grupos: GrupoDeRegistro[] = ['envio', 'dmarc']
const registrosDo = (g: GrupoDeRegistro) => props.dominio?.registros.filter(r => r.grupo === g) ?? []
function estadoDoGrupo(g: GrupoDeRegistro): EstadoDoDominio {
  const r = registrosDo(g)
  if (r.some(x => x.estado === 'falhou')) return 'falhou'
  if (r.some(x => x.estado === 'pendente')) return 'pendente'
  return 'verificado'
}

const caixasDoDominio = computed(() => props.dominio ? caixas.value.filter(c => c.dominioId === props.dominio!.id) : [])
const padraoAqui = computed(() => caixasDoDominio.value.find(c => c.id === remetentePadrao.value) ?? null)
const nosAqui = computed(() => caixasDoDominio.value.flatMap(c => (usosEmFluxos[c.id] ?? []).map(u => ({ ...u, caixa: c.email }))))

const copiado = ref<string | null>(null)
async function copiar(valor: string) {
  try {
    await navigator.clipboard.writeText(valor)
  }
  catch {}
  copiado.value = valor
  toast.add({ title: props.t.detalhe.copiado, color: 'success', icon: 'i-lucide-circle-check' })
  setTimeout(() => { copiado.value = null }, 1600)
}
</script>

<template>
  <USlideover
    v-model:open="aberto"
    :title="dominio?.dominio"
    :close="{ 'aria-label': t.detalhe.fechar }"
    :ui="{ content: 'sm:max-w-2xl', body: 'flex flex-col gap-5' }"
  >
    <template #description>
      <span v-if="dominio" class="flex items-center gap-2">
        <UBadge :color="corDo[dominio.estado]" variant="subtle" size="sm" :icon="iconeDo[dominio.estado]">{{ t.dominios.estado[dominio.estado] }}</UBadge>
        <span class="text-xs text-muted">{{ t.detalhe.conferido(quando(dominio.conferidoEm)) }}</span>
      </span>
    </template>

    <template #body>
      <template v-if="dominio">
        <!-- 1. Estado -->
        <Transition mode="out-in" enter-active-class="transition duration-250 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
          <UAlert
            :key="dominio.estado"
            :color="corDo[dominio.estado]"
            variant="subtle"
            :icon="iconeDo[dominio.estado]"
            :title="dominio.estado === 'falhou' && dominio.motivo ? t.detalhe.motivo(dominio.motivo.registro, dominio.motivo.existiaEm ? dia(dominio.motivo.existiaEm) : undefined) : undefined"
            :description="t.detalhe.estadoTexto[dominio.estado]"
          />
        </Transition>

        <!-- 2. Verificar -->
        <div class="flex flex-wrap items-center gap-2">
          <UButton
            :label="t.detalhe.verificar"
            icon="i-lucide-refresh-cw"
            :loading="verificando"
            :color="dominio.estado === 'verificado' ? 'neutral' : 'primary'"
            :variant="dominio.estado === 'verificado' ? 'outline' : 'solid'"
            @click="emit('verificar', dominio)"
          />
          <UButton
            v-if="dominio.estado === 'verificado'"
            :label="t.detalhe.criarCaixa"
            icon="i-lucide-inbox"
            color="neutral"
            variant="outline"
            @click="emit('criarCaixa', dominio)"
          />
        </div>

        <!-- 3. Registros -->
        <section v-for="g in grupos" :key="g" class="flex flex-col gap-2" :aria-label="t.detalhe.grupos[g]!.titulo">
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="text-sm font-semibold text-highlighted">{{ t.detalhe.grupos[g]!.titulo }}</h3>
            <UBadge color="neutral" variant="outline" size="sm">{{ t.detalhe.grupos[g]!.selo }}</UBadge>
            <UBadge class="ml-auto" :color="corDo[estadoDoGrupo(g)]" variant="subtle" size="sm" :icon="iconeDo[estadoDoGrupo(g)]">{{ t.dominios.estado[estadoDoGrupo(g)] }}</UBadge>
          </div>
          <p class="text-sm text-muted">{{ t.detalhe.grupos[g]!.ajuda }}</p>
          <div class="overflow-x-auto rounded-md border border-default">
            <table class="w-full text-left text-xs">
              <thead class="bg-elevated/50 text-muted">
                <tr>
                  <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.tipo }}</th>
                  <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.nome }}</th>
                  <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.valor }}</th>
                  <th class="px-3 py-2 font-medium">{{ t.detalhe.colunas.estado }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="r in registrosDo(g)" :key="r.nome" class="border-t border-default align-top transition-colors" :class="r.estado === 'falhou' ? 'bg-error/5' : ''">
                  <td class="px-3 py-2 font-mono text-highlighted">{{ r.tipo }}</td>
                  <td class="px-3 py-2">
                    <span class="flex items-center gap-1">
                      <code class="whitespace-nowrap text-highlighted">{{ r.nome }}</code>
                      <UButton :icon="copiado === r.nome ? 'i-lucide-check' : 'i-lucide-copy'" color="neutral" variant="ghost" size="xs" :aria-label="t.detalhe.copiar(t.detalhe.colunas.nome)" @click="copiar(r.nome)" />
                    </span>
                  </td>
                  <td class="px-3 py-2">
                    <span class="flex items-center gap-1">
                      <code class="break-all text-highlighted">{{ r.valor }}</code>
                      <UButton :icon="copiado === r.valor ? 'i-lucide-check' : 'i-lucide-copy'" color="neutral" variant="ghost" size="xs" :aria-label="t.detalhe.copiar(t.detalhe.colunas.valor)" @click="copiar(r.valor)" />
                    </span>
                  </td>
                  <td class="px-3 py-2">
                    <UBadge :color="corDo[r.estado]" variant="subtle" size="sm" :icon="iconeDo[r.estado]">{{ t.dominios.estado[r.estado] }}</UBadge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- 4. Onde é usado -->
        <section class="flex flex-col gap-2 border-t border-default pt-4" :aria-label="t.detalhe.ondeUsado">
          <h3 class="text-sm font-semibold text-highlighted">{{ t.detalhe.ondeUsado }}</h3>
          <p v-if="!caixasDoDominio.length" class="text-sm text-muted">{{ t.detalhe.nada }}</p>
          <template v-else>
            <p class="text-xs font-medium text-muted">{{ t.detalhe.caixas }}</p>
            <ul class="flex flex-col gap-1">
              <li v-for="c in caixasDoDominio" :key="c.id" class="flex flex-wrap items-center gap-2 text-sm">
                <UIcon name="i-lucide-inbox" class="size-4 text-muted" />
                <span class="text-highlighted">{{ c.name }}</span>
                <span class="text-muted">{{ c.email }}</span>
                <UBadge v-if="c.id === remetentePadrao" color="primary" variant="subtle" size="sm" icon="i-lucide-star">{{ t.caixas.proposta.seloPadrao }}</UBadge>
                <UBadge v-if="situacaoDe(c) !== 'envia'" :color="situacaoDe(c) === 'falhou' ? 'error' : 'warning'" variant="subtle" size="sm">{{ t.caixas.proposta.situacao[situacaoDe(c)] }}</UBadge>
              </li>
            </ul>
            <template v-if="padraoAqui">
              <p class="mt-1 text-xs font-medium text-muted">{{ t.detalhe.remetentePadrao }}</p>
              <p class="flex items-center gap-2 text-sm text-highlighted"><UIcon name="i-lucide-star" class="size-4 text-primary" />{{ padraoAqui.email }}</p>
            </template>
            <template v-if="nosAqui.length">
              <p class="mt-1 text-xs font-medium text-muted">{{ t.detalhe.nos }}</p>
              <ul class="flex flex-col gap-1">
                <li v-for="u in nosAqui" :key="`${u.fluxo}-${u.no}`" class="flex items-center gap-2 text-sm text-highlighted">
                  <UIcon name="i-lucide-workflow" class="size-4 text-muted" />{{ t.detalhe.noDoFluxo(u.no, u.fluxo) }}
                </li>
              </ul>
            </template>
          </template>
        </section>
      </template>
    </template>
  </USlideover>
</template>
