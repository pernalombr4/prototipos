<script setup lang="ts">
/**
 * PROPOSTA (rodada 7, pedido da redatora em 2026-12-01: "pode usar o beni pra
 * criar skill, mas nao pode usar pra criar plugin. adicione pra criar plugin
 * tambem"): a pessoa descreve a área ou o processo, e o BENI propõe o pacote,
 * com nome, descrição, skills novas e os conectores que a área pede. Tudo
 * aparece marcado para revisar; desmarcar tira do pacote. Nada é criado antes
 * de "Criar plugin".
 *
 * MAQUETE: não chama IA. O nome sai do trecho antes dos dois-pontos; cada
 * trecho separado por vírgula ou " e " vira uma skill; os conectores saem por
 * palavra (e-mail, WhatsApp, assinatura).
 */
import type { Textos } from './textos'
import LogoDoConector from './_LogoDoConector.vue'
import { EU } from './mocks'
import type { Plugin, Skill } from './plugins'
import { espera, useConectores, usePlugins, useSkills } from './estado'

const props = defineProps<{ t: Textos }>()
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ criado: [p: Plugin] }>()
const b = computed(() => props.t.plugins.pluginComBeni)
const pl = computed(() => props.t.plugins)
const conectores = useConectores()
const plugins = usePlugins()
const skills = useSkills()
const toast = useToast()

const passo = ref<'descrever' | 'revisar'>('descrever')
const texto = ref('')
const pensando = ref(false)
const proposta = ref({ nome: '', descricao: '', skills: [] as { nome: string, marcada: boolean }[], conectores: [] as { id: string, marcado: boolean }[] })
watch(aberto, (v) => {
  if (v) {
    passo.value = 'descrever'
    texto.value = ''
  }
})

const maiuscula = (x: string) => x.charAt(0).toUpperCase() + x.slice(1)
const PALAVRAS: Record<string, RegExp> = {
  sendgrid: /e-?mail|correo/i,
  whatsapp: /whatsapp/i,
  clicksign: /assinatura|assinar|signature|sign|firma/i,
}

async function propor() {
  pensando.value = true
  await espera(1400)
  const [cabeca, ...resto] = texto.value.split(':')
  const corpo = resto.join(':') || cabeca!
  const area = cabeca!.trim().replace(/[.!?]$/, '')
  const nome = maiuscula(area.length > 48 ? `${area.slice(0, 45).trimEnd()}...` : area)
  const partes = corpo.split(/,|;|\s+e\s+|\s+and\s+|\s+y\s+|\n/).map(x => x.trim().replace(/[.!?]$/, '')).filter(x => x.length > 3)
  proposta.value = {
    nome,
    descricao: b.value.descricaoDe(area.charAt(0).toLowerCase() + area.slice(1)),
    skills: partes.slice(0, 6).map(x => ({ nome: maiuscula(x.length > 60 ? `${x.slice(0, 57).trimEnd()}...` : x), marcada: true })),
    conectores: Object.entries(PALAVRAS).filter(([, re]) => re.test(texto.value)).map(([id]) => ({ id, marcado: true })),
  }
  pensando.value = false
  passo.value = 'revisar'
}

const conectorPorId = (id: string) => conectores.value.find(c => c.id === id)!
const podeCriar = computed(() => proposta.value.nome.trim() && proposta.value.skills.some(k => k.marcada))

function criar() {
  if (!podeCriar.value) return
  const id = `p-${Date.now()}`
  const novas: Skill[] = proposta.value.skills.filter(k => k.marcada).map((k, i) => ({
    id: `sk-${Date.now()}-${i}`,
    nome: k.nome,
    quandoUsar: b.value.quandoUsar(k.nome.charAt(0).toLowerCase() + k.nome.slice(1)),
    instrucoes: b.value.instrucoes,
    tipo: 'instrucoes',
    icone: 'i-lucide-sparkles',
    origem: 'workspace',
    plugin: id,
    status: 'active',
    dono: EU,
    atualizadoEm: '2026-12-01',
    usos30d: 0,
    arquivos: [],
  }))
  skills.value.push(...novas)
  const p: Plugin = {
    id,
    nome: proposta.value.nome.trim(),
    descricao: proposta.value.descricao.trim(),
    icone: 'i-lucide-package',
    cor: '#64748b',
    origem: 'workspace',
    autor: EU,
    versao: '1',
    atualizadoEm: '2026-12-01',
    instalado: true,
    skills: novas.map(k => k.id),
    conectores: proposta.value.conectores.filter(c => c.marcado).map(c => c.id),
    ferramentas: [],
  }
  plugins.value.push(p)
  aberto.value = false
  toast.add({ title: pl.value.criado(p.nome), icon: 'i-lucide-package-plus', color: 'success' })
  emit('criado', p)
}
</script>

<template>
  <UModal v-model:open="aberto" :title="b.titulo" :description="passo === 'descrever' ? b.texto : b.proposta" :ui="{ content: 'max-w-2xl' }">
    <template #body>
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-1"
        leave-active-class="transition duration-100 ease-in"
        leave-to-class="opacity-0"
      >
        <div v-if="passo === 'descrever'" key="descrever" class="space-y-3">
          <UFormField :label="b.campo" required>
            <UTextarea v-model="texto" :placeholder="b.placeholder" :rows="6" autoresize :maxrows="14" class="w-full" autofocus />
          </UFormField>
          <UButton :label="b.usarExemplo" icon="i-lucide-wand-sparkles" color="neutral" variant="link" size="sm" class="px-0" @click="texto = b.exemplo" />
          <p class="flex items-start gap-1.5 text-xs text-muted"><UIcon name="i-lucide-shield-check" class="mt-px size-3.5 shrink-0" />{{ b.revisar }}</p>
        </div>

        <div v-else key="revisar" class="space-y-5">
          <UFormField :label="b.nome" required>
            <UInput v-model="proposta.nome" :maxlength="64" class="w-full" />
          </UFormField>
          <UFormField :label="b.descricao">
            <UTextarea v-model="proposta.descricao" :rows="2" autoresize :maxlength="300" class="w-full" />
          </UFormField>

          <fieldset class="space-y-2">
            <legend class="text-sm font-medium text-highlighted">{{ b.skills }}</legend>
            <ul class="divide-y divide-default rounded-lg border border-default">
              <li v-for="(k, i) in proposta.skills" :key="i" class="flex items-center gap-3 px-3 py-2 animate-[entrada_300ms_ease-out_both]" :style="{ animationDelay: `${i * 50}ms` }">
                <UCheckbox v-model="k.marcada" :aria-label="k.nome" />
                <UIcon name="i-lucide-sparkles" class="size-4 shrink-0 text-primary" />
                <UInput v-model="k.nome" variant="ghost" size="sm" class="min-w-0 flex-1" :class="k.marcada ? '' : 'opacity-50'" :aria-label="b.nome" />
              </li>
            </ul>
            <p class="text-xs text-muted">{{ b.skillsAjuda }}</p>
          </fieldset>

          <fieldset class="space-y-2">
            <legend class="text-sm font-medium text-highlighted">{{ b.conectores }}</legend>
            <ul v-if="proposta.conectores.length" class="divide-y divide-default rounded-lg border border-default">
              <li v-for="c in proposta.conectores" :key="c.id" class="flex items-center gap-3 px-3 py-2">
                <UCheckbox v-model="c.marcado" :aria-label="conectorPorId(c.id).nome" />
                <LogoDoConector :id="c.id" :nome="conectorPorId(c.id).nome" :icone="conectorPorId(c.id).icone" tamanho="sm" />
                <span class="min-w-0 flex-1 text-sm text-highlighted" :class="c.marcado ? '' : 'opacity-50'">{{ conectorPorId(c.id).nome }}</span>
                <UBadge v-if="conectorPorId(c.id).instalado" :label="pl.estaInstalado" icon="i-lucide-circle-check" color="success" variant="subtle" size="sm" />
                <UBadge v-else :label="pl.precisaInstalar" color="neutral" variant="outline" size="sm" />
              </li>
            </ul>
            <p v-else class="text-sm text-dimmed">{{ b.nenhumConector }}</p>
          </fieldset>
        </div>
      </Transition>
    </template>
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <template v-if="passo === 'descrever'">
          <UButton :label="t.editor.cancelar" color="neutral" variant="subtle" @click="aberto = false" />
          <UButton :label="b.propor" icon="i-lucide-sparkles" :loading="pensando" :disabled="!texto.trim()" @click="propor" />
        </template>
        <template v-else>
          <UButton :label="b.voltar" icon="i-lucide-arrow-left" color="neutral" variant="subtle" class="mr-auto" @click="passo = 'descrever'" />
          <UButton :label="t.editor.cancelar" color="neutral" variant="subtle" @click="aberto = false" />
          <UButton :label="b.criar" icon="i-lucide-package-plus" :disabled="!podeCriar" @click="criar" />
        </template>
      </div>
    </template>
  </UModal>
</template>
