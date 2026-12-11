<script setup lang="ts">
/**
 * PROPOSTA. A configuração da base, em camadas: Geral (nome, dono, validade e aviso), Campos, Permissões por cargo,
 * grupo ou membro, na base inteira ou numa coleção, e Uso pela IA (ligar, só publicadas e válidas, ler anexos, quais
 * agentes). Só quem administra a base abre. Trabalha numa cópia; Salvar grava.
 * Maquete: a contagem "prontos para a IA" sai do estado dos anexos dos mocks.
 */
import type { Base, CampoDaBase, Permissao } from './mocks'
import { agentes, cargos, entradas, grupos, iaLe, membros, novoId } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{ t: Textos, base: Base | null }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ excluir: [base: Base] }>()
const toast = useToast()

const r = ref<Base | null>(null)
watch(aberto, (v) => { if (v && props.base) { r.value = structuredClone(toRaw(props.base)); aba.value = 'geral' } })
const aba = ref<'geral' | 'campos' | 'permissoes' | 'ia'>('geral')

function salvar() {
  if (!props.base || !r.value) return
  Object.assign(props.base, structuredClone(toRaw(r.value)))
  aberto.value = false
  toast.add({ title: props.t.config.salvo, color: 'success', icon: 'i-lucide-check' })
}

/* ---------- Campos ---------- */

function novoCampo() {
  r.value?.campos.push({ id: `c${novoId()}`, nome: '', tipo: 'texto' })
}
function mudarTipo(c: CampoDaBase, tipo: CampoDaBase['tipo']) {
  c.tipo = tipo
  if (tipo === 'lista' && !c.opcoes) c.opcoes = []
}

/* ---------- Permissões ---------- */

function novaRegra() {
  r.value?.permissoes.push({ id: novoId(), tipo: 'cargo', quem: cargos[1]!, nivel: 'ver', colecaoId: null })
}
const opcoesDeQuem = (p: Permissao) => p.tipo === 'cargo' ? cargos.filter(c => c !== 'Owner') : p.tipo === 'grupo' ? grupos : membros
const iconeDoTipo = { cargo: 'i-lucide-id-card', grupo: 'i-lucide-users', membro: 'i-lucide-user' } as const
function trocarTipo(p: Permissao, tipo: Permissao['tipo']) {
  p.tipo = tipo
  p.quem = opcoesDeQuem(p)[0]!
}
const onde = computed(() => [{ value: null, label: props.t.config.baseInteira }, ...(r.value?.colecoes ?? []).map(c => ({ value: c.id, label: c.nome }))])

/* ---------- Uso pela IA ---------- */

const escolhaDeAgentes = computed({
  get: () => r.value?.ia.agentes === 'todos' ? 'todos' : 'escolhidos',
  set: (v: string) => { if (r.value) r.value.ia.agentes = v === 'todos' ? 'todos' : [] },
})
const agentesEscolhidos = computed({
  get: () => Array.isArray(r.value?.ia.agentes) ? r.value!.ia.agentes : [],
  set: (ids: number[]) => { if (r.value) r.value.ia.agentes = ids },
})
const pronto = computed(() => {
  if (!r.value) return { n: 0, a: 0, preparando: 0 }
  const doBase = entradas.value.filter(e => e.baseId === r.value!.id && iaLe(e, r.value!))
  const anexos = doBase.flatMap(e => e.anexos)
  return { n: doBase.length, a: anexos.filter(a => a.status === 'pronto').length, preparando: anexos.filter(a => a.status === 'fila' || a.status === 'indexando').length }
})

const abas = computed(() => [
  { label: props.t.config.abas.geral, value: 'geral', icon: 'i-lucide-sliders-horizontal' },
  { label: props.t.config.abas.campos, value: 'campos', icon: 'i-lucide-list-tree' },
  { label: props.t.config.abas.permissoes, value: 'permissoes', icon: 'i-lucide-shield' },
  { label: props.t.config.abas.ia, value: 'ia', icon: 'i-lucide-bot' },
])
const validades = computed(() => [0, 6, 12, 24].map(v => ({ value: v, label: props.t.validade.opcoes[v]! })))
const avisos = computed(() => [0, 7, 15, 30, 60].map(v => ({ value: v, label: props.t.config.avisoDias(v) })))
</script>

<template>
  <USlideover v-model:open="aberto" :title="r ? t.config.titulo(r.nome) : ''" :close="{ 'aria-label': t.entrada.fechar }" :ui="{ content: 'max-w-3xl', body: 'p-0 sm:p-0' }">
    <template #body>
      <div v-if="r" class="flex min-h-full flex-col">
        <UTabs v-model="aba" :items="abas" :content="false" variant="link" size="sm" class="sticky top-0 z-10 bg-default px-5 pt-2" />

        <div class="flex flex-col gap-5 p-5">
          <!-- Geral -->
          <template v-if="aba === 'geral'">
            <UFormField :label="t.config.nome" required><UInput v-model="r.nome" class="w-full" /></UFormField>
            <UFormField :label="t.config.descricao"><UTextarea v-model="r.descricao" :rows="2" autoresize class="w-full" /></UFormField>
            <UFormField :label="t.config.dono" :help="t.config.donoAjuda"><USelect v-model="r.dono" :items="membros" class="w-full" /></UFormField>
            <div class="grid gap-4 sm:grid-cols-2">
              <UFormField :label="t.config.validadePadrao" :help="t.novaBase.validadeAjuda"><USelect v-model="r.validadePadrao" :items="validades" class="w-full" /></UFormField>
              <UFormField :label="t.config.aviso"><USelect v-model="r.avisoDias" :items="avisos" :disabled="!r.validadePadrao" class="w-full" /></UFormField>
            </div>
            <USeparator />
            <div class="flex items-center justify-between gap-3 rounded-md border border-error/30 p-3">
              <div>
                <p class="text-sm font-medium text-error">{{ t.config.perigo }}</p>
                <p class="text-xs text-muted">{{ t.config.perigoTexto }}</p>
              </div>
              <UButton :label="t.bases.excluir" icon="i-lucide-trash-2" color="error" variant="outline" size="sm" @click="props.base && emit('excluir', props.base)" />
            </div>
          </template>

          <!-- Campos -->
          <template v-else-if="aba === 'campos'">
            <p class="text-sm text-muted">{{ t.config.camposTexto }}</p>
            <TransitionGroup tag="ul" class="flex flex-col gap-2" enter-active-class="transition duration-200" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-150" leave-to-class="opacity-0">
              <li v-for="c in r.campos" :key="c.id" class="flex flex-col gap-2 rounded-md border border-default p-3">
                <div class="flex items-end gap-2">
                  <UFormField :label="t.config.nomeDoCampo" class="flex-1"><UInput v-model="c.nome" class="w-full" /></UFormField>
                  <UFormField :label="t.config.tipoDoCampo" class="w-36">
                    <USelect :model-value="c.tipo" :items="(['lista', 'texto', 'numero', 'data'] as const).map(x => ({ value: x, label: t.config.tipos[x] }))" class="w-full" @update:model-value="(v: any) => mudarTipo(c, v)" />
                  </UFormField>
                  <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" :aria-label="t.config.removerCampo(c.nome)" @click="r.campos = r.campos.filter(x => x.id !== c.id)" />
                </div>
                <UFormField v-if="c.tipo === 'lista'" :label="t.config.opcoes">
                  <UInputTags v-model="c.opcoes" :placeholder="t.config.opcoesPh" class="w-full" />
                </UFormField>
              </li>
            </TransitionGroup>
            <UButton :label="t.config.novoCampo" icon="i-lucide-plus" color="neutral" variant="outline" size="sm" class="self-start" @click="novoCampo" />
          </template>

          <!-- Permissões -->
          <template v-else-if="aba === 'permissoes'">
            <p class="text-sm text-muted">{{ t.config.permissoesTexto }}</p>
            <UAlert color="info" variant="subtle" icon="i-lucide-crown" :description="t.config.ownerSempre" />
            <div class="overflow-x-auto rounded-md border border-default">
              <table class="w-full text-sm">
                <thead class="bg-elevated/40 text-xs text-muted">
                  <tr>
                    <th scope="col" class="px-3 py-2 text-left font-medium">{{ t.config.quem }}</th>
                    <th scope="col" class="px-3 py-2 text-left font-medium">
                      <span class="flex items-center gap-1">{{ t.config.nivel }}
                        <UPopover mode="hover" :open-delay="150"><UButton icon="i-lucide-info" color="neutral" variant="link" size="xs" class="p-0 text-dimmed" :aria-label="t.lista.sobreColuna(t.config.nivel)" />
                          <template #content><p class="max-w-xs p-3 text-xs text-default">{{ t.config.niveisAjuda }}</p></template>
                        </UPopover>
                      </span>
                    </th>
                    <th scope="col" class="px-3 py-2 text-left font-medium">{{ t.config.onde }}</th>
                    <th scope="col" class="w-10" />
                  </tr>
                </thead>
                <TransitionGroup tag="tbody" class="divide-y divide-default" enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
                  <tr v-for="p in r.permissoes" :key="p.id">
                    <td class="px-3 py-2">
                      <div class="flex items-center gap-1.5">
                        <USelect :model-value="p.tipo" :items="(['cargo', 'grupo', 'membro'] as const).map(x => ({ value: x, label: t.config.tipoQuem[x], icon: iconeDoTipo[x] }))" :icon="iconeDoTipo[p.tipo]" size="sm" class="w-32" :aria-label="t.config.quem" @update:model-value="(v: any) => trocarTipo(p, v)" />
                        <USelect v-model="p.quem" :items="opcoesDeQuem(p)" size="sm" class="w-40" :aria-label="t.config.quem" />
                      </div>
                    </td>
                    <td class="px-3 py-2"><USelect v-model="p.nivel" :items="(['ver', 'editar', 'administrar'] as const).map(x => ({ value: x, label: t.config.niveis[x] }))" size="sm" class="w-36" :aria-label="t.config.nivel" /></td>
                    <td class="px-3 py-2"><USelect v-model="p.colecaoId" :items="onde" size="sm" class="w-36" :aria-label="t.config.onde" /></td>
                    <td class="px-1 py-2"><UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="t.config.removerRegra" @click="r.permissoes = r.permissoes.filter(x => x.id !== p.id)" /></td>
                  </tr>
                </TransitionGroup>
              </table>
            </div>
            <UButton :label="t.config.adicionarRegra" icon="i-lucide-plus" color="neutral" variant="outline" size="sm" class="self-start" @click="novaRegra" />
          </template>

          <!-- Uso pela IA -->
          <template v-else>
            <USwitch v-model="r.ia.ativa" :label="t.config.iaAtiva" :description="t.config.iaAtivaAjuda" />
            <div class="flex flex-col gap-4 border-l-2 border-default pl-4 transition-opacity" :class="!r.ia.ativa && 'pointer-events-none opacity-50'" :aria-disabled="!r.ia.ativa">
              <USwitch v-model="r.ia.soValidas" :label="t.config.soValidas" :description="t.config.soValidasAjuda" :disabled="!r.ia.ativa" />
              <USwitch v-model="r.ia.lerAnexos" :label="t.config.lerAnexos" :description="t.config.lerAnexosAjuda" :disabled="!r.ia.ativa" />
              <UFormField :label="t.config.quaisAgentes">
                <URadioGroup v-model="escolhaDeAgentes" :items="[{ value: 'todos', label: t.config.todosAgentes }, { value: 'escolhidos', label: t.config.agentesEscolhidos }]" :disabled="!r.ia.ativa" />
              </UFormField>
              <USelectMenu
                v-if="escolhaDeAgentes === 'escolhidos'"
                v-model="agentesEscolhidos"
                :items="agentes.map(a => ({ value: a.id, label: a.name, icon: 'i-lucide-bot' }))"
                value-key="value"
                multiple
                :disabled="!r.ia.ativa"
                class="w-full"
                :aria-label="t.config.quaisAgentes"
              />
              <div class="flex items-start gap-2 rounded-md bg-elevated/50 p-3 text-sm">
                <UIcon name="i-lucide-database-zap" class="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  <span class="block text-default">{{ t.config.prontoParaIa(pronto.n, pronto.a) }}</span>
                  <span v-if="pronto.preparando" class="block text-xs text-muted">{{ t.config.preparando(pronto.preparando) }}</span>
                </span>
              </div>
            </div>
          </template>
        </div>
      </div>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.config.cancelar" color="neutral" variant="outline" @click="aberto = false" />
        <UButton :label="t.config.salvar" icon="i-lucide-check" @click="salvar" />
      </div>
    </template>
  </USlideover>
</template>
