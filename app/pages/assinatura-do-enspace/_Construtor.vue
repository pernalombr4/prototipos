<script setup lang="ts">
/**
 * Estrutura › Categorias › Contratos de prestação › Formulários, o construtor. Cópia do construtor do develop (código do
 * front, branch develop, lido em 2026-12-10, e o print do protótipo `formulario-anonimo`): seta de voltar, nome, selo
 * de visibilidade, engrenagem; Respostas e Blocos; "Atualizado Em"; Construtor e Preview; "Não Agrupado"; blocos com
 * borda tracejada grossa, o nome do campo, "Remover Campo" e a ordenação; o botão no canto do bloco abre o menu Remover
 * Bloco, Esconder Campo, Largura, Conteúdo Adicional e Configurações; Configurações abre uma janela, não uma lateral.
 *
 * PROPOSTA: a assinatura deixa de ser campo e vira recurso do formulário. Um cartão fixo depois dos blocos liga ou
 * desliga "Assinatura ao enviar"; ele não se arrasta, não tem ordenação nem "Remover Campo". Configurações abre a
 * janela com as seções da assinatura. O Preview mostra a etapa final. O envelope (da EnspaceSign ou de um provedor
 * conectado) fica ligado ao item criado.
 */
import type { TipoDeDocumento } from './mocks'
import { blocosDoFormulario, modelosDeDocumento, nivelDe, provedorPorId, provedores, tiposDeDocumento } from './mocks'
import { estado } from './estado'
import type { Textos } from './textos'
import LogoDoProvedor from './_LogoDoProvedor.vue'
import Nivel from './_Nivel.vue'
import Verificacoes from './_Verificacoes.vue'

const props = defineProps<{ t: Textos }>()
const emit = defineEmits<{ abrirFormulario: [] }>()
const toast = useToast()
const c = computed(() => props.t.construtor)
const k = computed(() => props.t.construtor.campo)

const aba = ref<'construtor' | 'preview'>('construtor')
const painel = ref(false)
const f = reactive(JSON.parse(JSON.stringify(estado.campo)) as typeof estado.campo)
watch(painel, (a) => { if (a) Object.assign(f, JSON.parse(JSON.stringify(estado.campo))) })

const enspace = computed(() => f.provedor === 'enspace')
const nomeDoProvedor = (id: string) => id === 'enspace' ? props.t.provedor.titulo : provedorPorId.get(id as never)!.nome
const itensProvedor = computed(() => provedores.map(p => ({ label: nomeDoProvedor(p.id), value: p.id })))
const itensCredencial = computed(() => (provedorPorId.get(f.provedor)?.credenciais ?? []).map(x => ({ label: x, value: x })))
watch(() => f.provedor, () => { f.credencial = itensCredencial.value[0]?.value ?? '' })
const itensTipo = computed(() => tiposDeDocumento.map(x => ({ label: props.t.tiposDoc[x.id]!, value: x.id as TipoDeDocumento })))
const itensDoc = computed(() => [
  { label: k.value.docModelo, value: 'modelo', ajuda: k.value.docModeloDesc },
  { label: k.value.docRespostas, value: 'respostas', ajuda: k.value.docRespostasDesc },
])
const itensQuem = computed(() => (['quemPreenche', 'emailDoCampo', 'membro'] as const).map(x => ({ label: k.value.quemOpcoes[x]!, value: x })))

const nivel = computed(() => nivelDe([f.verificacao]))
const minimo = computed(() => tiposDeDocumento.find(x => x.id === f.tipo)!.minimo)
const pedeQualificada = computed(() => enspace.value && minimo.value === 'qualificada')

function aplicar() {
  Object.assign(estado.campo, JSON.parse(JSON.stringify(f)))
  painel.value = false
  toast.add({ title: props.t.geral.salvo, icon: 'i-lucide-check', color: 'success' })
}

const ordem = reactive(Object.fromEntries(blocosDoFormulario.map((b, i) => [b.id, i + 1])) as Record<string, number>)
const menuDoBloco = (id: string) => [
  { label: c.value.menu.remover },
  { label: c.value.menu.esconder },
  { label: c.value.menu.largura, children: [{ label: 'w-6/12' }, { label: 'w-full' }] },
  { label: c.value.menu.conteudo, children: [{ label: c.value.menu.acima }, { label: c.value.menu.abaixo }] },
  { label: c.value.menu.configuracoes, onSelect: () => toast.add({ title: c.value.nomes[id], description: props.t.geral.foraDoEscopoDesc, icon: 'i-lucide-info', color: 'neutral' }) },
]

const resumo = computed(() => c.value.resumoAssinatura(k.value.quemOpcoes[estado.campo.quem]!, props.t.tiposDoc[estado.campo.tipo]!))
</script>

<template>
  <div class="min-h-0 flex-1 overflow-y-auto">
    <div class="px-4 py-3">
      <div class="mb-3 flex items-center gap-3">
        <UButton icon="i-lucide-arrow-left" color="neutral" variant="ghost" size="sm" :aria-label="t.geral.voltar" />
        <h1 class="text-xl font-bold text-highlighted">Contratos de prestação</h1>
      </div>

      <section class="mb-4 rounded-lg border border-default bg-default p-4">
        <div class="flex flex-wrap items-center gap-2">
          <UButton icon="i-lucide-arrow-left" color="neutral" variant="ghost" size="xs" :aria-label="t.geral.voltar" />
          <h2 class="text-lg font-semibold text-highlighted">Contrato de prestação</h2>
          <UBadge label="Público" color="warning" variant="subtle" size="sm" />
          <UIcon name="i-lucide-settings" class="ml-auto size-4 text-muted" />
        </div>
        <div class="mt-4 grid max-w-xl grid-cols-2 gap-4">
          <div><p class="text-sm text-toned">{{ c.respostas }}</p><p class="text-2xl text-highlighted">12</p></div>
          <div><p class="text-sm text-toned">{{ c.blocos }}</p><p class="text-2xl text-highlighted">{{ blocosDoFormulario.length }}</p></div>
        </div>
        <p class="mt-3 text-xs text-toned">{{ c.atualizadoEm('08/12/2026 09:20') }}</p>
      </section>

      <section class="rounded-lg border border-default bg-default p-4">
        <h2 class="text-lg font-semibold text-highlighted">{{ c.titulo }}</h2>
        <div class="mt-3 flex gap-6 border-b border-default text-sm">
          <button type="button" class="-mb-px border-b-2 pb-2 transition-colors" :class="aba === 'construtor' ? 'border-primary text-primary' : 'border-transparent text-toned hover:text-highlighted'" @click="aba = 'construtor'">{{ c.abaConstrutor }}</button>
          <button type="button" class="-mb-px border-b-2 pb-2 transition-colors" :class="aba === 'preview' ? 'border-primary text-primary' : 'border-transparent text-toned hover:text-highlighted'" @click="aba = 'preview'">{{ c.abaPreview }}</button>
        </div>

        <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100 ease-in" leave-to-class="opacity-0">
          <div v-if="aba === 'construtor'" key="construtor" class="pt-4">
            <USwitch :model-value="false" :label="c.naoAgrupado" size="sm" disabled class="mb-4" />
            <div class="-m-2 flex flex-wrap">
              <div v-for="(b, i) in blocosDoFormulario" :key="b.id" class="w-full p-2 lg:w-1/2">
                <div
                  class="relative flex min-h-[8.7em] animate-[entrada_.3s_ease-out_both] cursor-move flex-col items-center justify-center gap-1 rounded-xl border-4 border-dashed border-accented p-4 text-center transition-colors hover:border-primary/50"
                  :style="{ animationDelay: `${i * 30}ms` }"
                >
                  <span class="text-sm text-highlighted">{{ c.nomes[b.id] }}</span>
                  <UButton :label="c.removerCampo" color="neutral" variant="outline" size="xs" />
                  <div class="my-2 flex flex-col items-center gap-1" :title="c.ordenacao">
                    <UIcon name="i-lucide-move-horizontal" class="size-4 text-muted" />
                    <UInputNumber v-model="ordem[b.id]" :min="1" :max="blocosDoFormulario.length" size="xs" class="w-28" :aria-label="c.ordenacao" />
                  </div>
                  <UDropdownMenu :items="menuDoBloco(b.id)" :content="{ align: 'start' }">
                    <UButton icon="i-lucide-satellite-dish" color="neutral" variant="ghost" size="xs" class="absolute right-1 top-1" :aria-label="c.configurar" />
                  </UDropdownMenu>
                </div>
              </div>
              <div class="w-full p-2 lg:w-1/2">
                <div class="flex min-h-[8.7em] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-4 border-dashed border-accented px-4 transition-colors duration-500 hover:border-success/70 hover:text-success">
                  <UIcon name="i-lucide-plus" class="size-8" />
                  <span class="text-sm font-semibold">{{ c.adicionarBloco }}</span>
                </div>
              </div>
            </div>

            <div
              class="mt-4 flex animate-[entrada_.3s_ease-out_both] flex-wrap items-center gap-4 rounded-xl border-2 p-4 transition-colors duration-300"
              :class="estado.campo.ativa ? 'border-primary/40 bg-primary/5' : 'border-default bg-elevated/40'"
            >
              <span class="flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors" :class="estado.campo.ativa ? 'bg-primary/10 text-primary' : 'bg-elevated text-muted'">
                <UIcon name="i-lucide-signature" class="size-5" />
              </span>
              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="text-sm font-semibold text-highlighted">{{ c.assinatura.titulo }}</h3>
                  <UBadge :label="c.assinatura.fixo" icon="i-lucide-lock" color="neutral" variant="outline" size="sm" />
                </div>
                <p class="text-sm text-muted">{{ c.assinatura.desc }}</p>
                <Transition mode="out-in" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                  <p v-if="estado.campo.ativa" key="on" class="flex flex-wrap items-center gap-2 text-xs text-toned">
                    <LogoDoProvedor :id="estado.campo.provedor" tamanho="sm" />
                    <span>·</span><span>{{ k.quemOpcoes[estado.campo.quem] }}</span>
                    <span>·</span><span>{{ t.tiposDoc[estado.campo.tipo] }}</span>
                  </p>
                  <p v-else key="off" class="text-xs text-muted">{{ c.assinatura.desligada }}</p>
                </Transition>
              </div>
              <div class="flex shrink-0 items-center gap-3">
                <USwitch v-model="estado.campo.ativa" :aria-label="c.assinatura.ligar" />
                <UButton :label="c.configurar" icon="i-lucide-settings-2" color="neutral" variant="outline" size="sm" :disabled="!estado.campo.ativa" @click="painel = true" />
              </div>
            </div>
          </div>

          <div v-else key="preview" class="flex flex-col gap-3 pt-4">
            <div class="mx-auto flex w-full max-w-lg flex-col gap-3 rounded-lg border border-default p-4">
              <p class="text-center font-semibold text-highlighted">Contrato de prestação</p>
              <div v-for="b in blocosDoFormulario" :key="b.id" class="flex flex-col gap-1">
                <span class="text-xs text-toned">{{ c.nomes[b.id] }}</span>
                <span class="h-8 rounded-md border border-default bg-elevated/40" :class="b.tipo === 'EnTextArea' ? 'h-16' : ''" />
              </div>
              <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
                <div v-if="estado.campo.ativa" class="space-y-3 rounded-lg border border-default bg-elevated/40 p-3">
                  <div>
                    <p class="flex items-center gap-2 text-sm font-medium text-highlighted"><UIcon name="i-lucide-signature" class="size-4 text-primary" />{{ c.preview.etapa }}</p>
                    <p class="mt-1 text-xs text-muted">{{ c.preview.etapaDesc }}</p>
                  </div>
                  <ol class="space-y-2">
                    <li v-for="(p, n) in c.preview.passos" :key="p" class="flex items-center gap-2 text-sm text-toned">
                      <span class="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">{{ n + 1 }}</span>{{ p }}
                    </li>
                  </ol>
                  <p class="flex flex-wrap items-center gap-2 border-t border-default pt-2 text-xs text-muted">
                    <LogoDoProvedor :id="estado.campo.provedor" tamanho="sm" /><span>·</span><span>{{ resumo }}</span>
                  </p>
                </div>
              </Transition>
              <UButton :label="estado.campo.ativa ? c.preview.enviarEAssinar : c.preview.enviar" :icon="estado.campo.ativa ? 'i-lucide-signature' : undefined" block class="pointer-events-none justify-center" />
            </div>
            <UButton icon="i-lucide-external-link" :label="c.preview.abrir" color="neutral" variant="outline" class="self-center" @click="emit('abrirFormulario')" />
          </div>
        </Transition>
      </section>
    </div>

    <!-- Configurações do bloco: janela, como no produto -->
    <UModal v-model:open="painel" :title="k.titulo" :description="k.desc" :ui="{ content: 'max-w-3xl' }">
      <template #body>
        <div class="space-y-6">
          <section class="space-y-3">
            <h3 class="text-xs font-semibold uppercase tracking-wide text-muted">{{ k.secoes.provedor }}</h3>
            <UFormField :label="k.provedor">
              <USelect v-model="f.provedor" :items="itensProvedor" value-key="value" class="w-full" />
            </UFormField>
            <UFormField v-if="!enspace" :label="k.credencial">
              <USelect v-model="f.credencial" :items="itensCredencial" value-key="value" class="w-full" />
            </UFormField>
            <UAlert :color="enspace ? 'info' : 'neutral'" variant="subtle" :icon="enspace ? 'i-lucide-zap' : 'i-lucide-mail'" :description="enspace ? k.enspaceAviso : k.externoAviso(nomeDoProvedor(f.provedor))" />
          </section>

          <USeparator />

          <section class="space-y-3">
            <h3 class="text-xs font-semibold uppercase tracking-wide text-muted">{{ k.secoes.documento }}</h3>
            <UFormField :label="k.documento">
              <USelect v-model="f.documento" :items="itensDoc" value-key="value" class="w-full">
                <template #item-trailing="{ item }">
                  <UTooltip :text="item.ajuda" :content="{ side: 'right', sideOffset: 12 }" :ui="{ content: 'h-auto max-w-72 py-1.5', text: 'whitespace-normal' }">
                    <UIcon name="i-lucide-circle-help" class="size-4 text-muted" :aria-label="c.ajuda" />
                  </UTooltip>
                </template>
              </USelect>
            </UFormField>
            <UFormField v-if="f.documento === 'modelo'" :label="k.modelo">
              <USelect v-model="f.modelo" :items="modelosDeDocumento" class="w-full" />
            </UFormField>
            <UFormField :label="k.tipo" :help="t.novo.tipoAjuda">
              <USelect v-model="f.tipo" :items="itensTipo" value-key="value" class="w-full" />
            </UFormField>
          </section>

          <USeparator />

          <section class="space-y-3">
            <h3 class="text-xs font-semibold uppercase tracking-wide text-muted">{{ k.secoes.quem }}</h3>
            <URadioGroup v-model="f.quem" :items="itensQuem" />
            <USwitch v-model="f.contraAssinatura" :label="k.contra" />
          </section>

          <template v-if="enspace">
            <USeparator />
            <section class="space-y-3">
              <h3 class="text-xs font-semibold uppercase tracking-wide text-muted">{{ k.secoes.verificacao }}</h3>
              <Verificacoes v-model="f.verificacao" :t="t" compacto />
              <Nivel :t="t" :nivel="nivel" :minimo="minimo" />
              <UAlert
                v-if="pedeQualificada"
                color="error"
                variant="subtle"
                icon="i-lucide-badge-alert"
                :description="t.novo.precisaQualificada(t.tiposDoc[f.tipo]!)"
                :actions="[{ label: t.novo.usarCertisign, color: 'error', variant: 'outline', onClick: () => { f.provedor = 'certisign' } }]"
              />
            </section>
          </template>

          <USeparator />
          <section class="space-y-1">
            <h3 class="text-xs font-semibold uppercase tracking-wide text-muted">{{ k.depois }}</h3>
            <p class="text-sm text-toned">{{ k.depoisTexto }}</p>
          </section>
        </div>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.geral.cancelar" color="neutral" variant="ghost" @click="painel = false" />
          <UButton :label="k.aplicar" icon="i-lucide-check" :disabled="pedeQualificada" @click="aplicar" />
        </div>
      </template>
    </UModal>
  </div>
</template>
