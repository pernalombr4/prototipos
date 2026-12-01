<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): o formulário da skill de instruções, na gaveta estreita
 * (1 coluna, como Essencial e Personalização).
 *
 * - Quando usar: é o texto que o agente lê para decidir se carrega a skill; as
 *   instruções só entram na conversa quando o pedido combina. É o desenho das
 *   skills do Claude (nome e descrição sempre à vista, corpo sob demanda).
 * - Instruções: o mesmo campo de texto das instruções do agente.
 * - Arquivos de apoio: modelo, tabela ou exemplo que a skill consulta.
 * - Agentes que usam: liga e desliga a skill nos agentes daqui mesmo; o
 *   cadastro do agente mostra o mesmo vínculo na aba Skills.
 * - Skill do ENSPACE abre só para leitura, com "Duplicar para editar".
 */
import type { Textos } from './textos'
import { EU } from './mocks'
import type { Skill } from './plugins'
import { espera, useAgentes, useSkills } from './estado'

const props = defineProps<{ t: Textos, skill: Skill | null }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ duplicar: [k: Skill] }>()
const s = computed(() => props.t.plugins.skills)
const f = computed(() => props.t.plugins.skills.form)
const skills = useSkills()
const agentes = useAgentes()
const toast = useToast()

const LIMITE = { nome: 64, quando: 300, instrucoes: 10000 }

const vazia = (): Skill => ({
  id: `sk-${Date.now()}`, nome: '', quandoUsar: '', instrucoes: '', tipo: 'instrucoes', icone: 'i-lucide-sparkles',
  origem: 'workspace', plugin: null, status: 'active', dono: EU, atualizadoEm: '2026-12-01', usos30d: 0, arquivos: [],
})
const k = ref<Skill>(vazia())
const usadaPor = ref<string[]>([])
const tentou = ref(false)
const salvando = ref(false)

const ativa = computed({
  get: () => k.value.status === 'active',
  set: (v: boolean) => { k.value.status = v ? 'active' : 'inactive' },
})
const nova = computed(() => !skills.value.some(x => x.id === k.value.id))
const soLeitura = computed(() => k.value.origem === 'enspace')

watch(aberto, (v) => {
  if (!v) return
  k.value = props.skill ? JSON.parse(JSON.stringify(props.skill)) : vazia()
  usadaPor.value = agentes.value.filter(a => a.skills.includes(k.value.id)).map(a => a.slug)
  tentou.value = false
})

const itensDeAgente = computed(() => agentes.value.map(a => ({ value: a.slug, label: a.name, chip: { color: 'neutral' as const, style: { background: a.cor } } })))

const faltando = computed(() => [!k.value.nome.trim() && f.value.nome, !k.value.quandoUsar.trim() && f.value.quando, !k.value.instrucoes.trim() && f.value.instrucoes].filter(Boolean) as string[])

/* Arquivos de apoio: a janela de arquivo do sistema; o escolhido entra pelo nome. */
const seletor = ref<HTMLInputElement | null>(null)
function aoEscolher(e: Event) {
  const entrada = e.target as HTMLInputElement
  for (const arq of Array.from(entrada.files ?? [])) k.value.arquivos.push(arq.name)
  entrada.value = ''
}

async function salvar() {
  tentou.value = true
  if (faltando.value.length) return
  salvando.value = true
  await espera(600)
  k.value.atualizadoEm = '2026-12-01'
  const i = skills.value.findIndex(x => x.id === k.value.id)
  const copia = JSON.parse(JSON.stringify(k.value))
  const eraNova = i < 0
  if (eraNova) skills.value.unshift(copia)
  else skills.value[i] = copia
  for (const a of agentes.value) {
    const tem = a.skills.includes(k.value.id)
    const quer = usadaPor.value.includes(a.slug)
    if (quer && !tem) a.skills.push(k.value.id)
    if (!quer && tem) a.skills = a.skills.filter(x => x !== k.value.id)
  }
  salvando.value = false
  aberto.value = false
  toast.add({ title: eraNova ? s.value.criada(k.value.nome) : s.value.salva(k.value.nome), icon: 'i-lucide-check', color: 'success' })
}
</script>

<template>
  <USlideover v-model:open="aberto" side="right" :ui="{ content: 'w-[95vw] max-w-3xl' }">
    <template #header>
      <div class="flex min-w-0 flex-1 items-center gap-3">
        <span class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><UIcon :name="k.icone" class="size-5" /></span>
        <div class="min-w-0 flex-1">
          <h2 class="truncate text-lg font-semibold text-highlighted">{{ nova ? s.form.nova : k.nome }}</h2>
          <p class="text-xs text-muted">{{ s.tipos.instrucoes }} · {{ s.origens[k.origem] }}</p>
        </div>
        <UButton icon="i-lucide-x" color="neutral" variant="ghost" :aria-label="t.editor.cancelar" @click="aberto = false" />
      </div>
    </template>

    <template #body>
      <div class="space-y-6">
        <UAlert
          v-if="soLeitura"
          color="neutral"
          variant="subtle"
          icon="i-lucide-badge-check"
          :description="s.form.doEnspace"
          :actions="[{ label: s.acoes.duplicarParaEditar, icon: 'i-lucide-copy', color: 'neutral', variant: 'outline', onClick: () => { aberto = false; emit('duplicar', k) } }]"
        />
        <UAlert v-if="tentou && faltando.length" color="error" variant="subtle" icon="i-lucide-circle-alert" :title="t.editor.obrigatorios" :description="faltando.join(', ')" />

        <fieldset :disabled="soLeitura" class="space-y-6">
          <UFormField :label="f.nome" required :error="tentou && !k.nome.trim() ? ' ' : false">
            <template #hint><span class="text-xs tabular-nums text-dimmed">{{ k.nome.length }}/{{ LIMITE.nome }}</span></template>
            <UInput v-model="k.nome" :placeholder="f.nomePlaceholder" :maxlength="LIMITE.nome" class="w-full" />
          </UFormField>

          <UFormField :label="f.quando" :help="f.quandoAjuda" required :error="tentou && !k.quandoUsar.trim() ? ' ' : false">
            <template #hint><span class="text-xs tabular-nums text-dimmed">{{ k.quandoUsar.length }}/{{ LIMITE.quando }}</span></template>
            <UTextarea v-model="k.quandoUsar" :placeholder="f.quandoPlaceholder" :rows="2" autoresize :maxlength="LIMITE.quando" class="w-full" />
          </UFormField>

          <UFormField :label="f.instrucoes" :help="f.instrucoesAjuda" required :error="tentou && !k.instrucoes.trim() ? ' ' : false">
            <template #hint><span class="text-xs tabular-nums text-dimmed">{{ k.instrucoes.length.toLocaleString() }}/{{ LIMITE.instrucoes.toLocaleString() }}</span></template>
            <UTextarea v-model="k.instrucoes" :placeholder="f.instrucoesPlaceholder" :rows="10" autoresize :maxrows="22" :maxlength="LIMITE.instrucoes" class="w-full font-mono text-[13px]" />
          </UFormField>

          <UFormField :label="f.arquivos" :help="f.arquivosAjuda">
            <input ref="seletor" type="file" multiple class="hidden" accept=".pdf,.docx,.xlsx,.txt,.md" @change="aoEscolher">
            <ul v-if="k.arquivos.length" class="mb-2 divide-y divide-default rounded-lg border border-default">
              <li v-for="(arq, i) in k.arquivos" :key="arq + i" class="flex items-center gap-2 px-3 py-2 text-sm">
                <UIcon name="i-lucide-paperclip" class="size-4 shrink-0 text-muted" />
                <span class="min-w-0 flex-1 truncate text-default">{{ arq }}</span>
                <UButton v-if="!soLeitura" icon="i-lucide-x" color="neutral" variant="ghost" size="xs" :aria-label="`${f.removerArquivo}: ${arq}`" @click="k.arquivos.splice(i, 1)" />
              </li>
            </ul>
            <UButton v-if="!soLeitura" :label="f.adicionarArquivo" icon="i-lucide-upload" color="neutral" variant="outline" size="sm" @click="seletor?.click()" />
            <p v-else-if="!k.arquivos.length" class="text-sm text-dimmed">{{ f.semArquivos }}</p>
          </UFormField>

          <UFormField :label="f.agentes" :help="f.agentesAjuda">
            <USelectMenu v-model="usadaPor" :items="itensDeAgente" value-key="value" multiple :placeholder="f.agentesPlaceholder" class="w-full" icon="i-lucide-bot" />
          </UFormField>

          <USwitch v-model="ativa" :label="f.ativa" :description="f.ativaAjuda" />
        </fieldset>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton :label="t.editor.cancelar" color="neutral" variant="subtle" @click="aberto = false" />
        <UButton v-if="!soLeitura" :label="nova ? s.form.criar : t.editor.salvar" :icon="nova ? 'i-lucide-check' : 'i-lucide-save'" :loading="salvando" @click="salvar" />
      </div>
    </template>
  </USlideover>
</template>
