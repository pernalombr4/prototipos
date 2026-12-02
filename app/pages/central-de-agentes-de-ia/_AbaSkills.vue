<script setup lang="ts">
/**
 * PROPOSTA (rodada 7): a aba Skills do cadastro do agente, depois de
 * Conhecimento. O agente lê o "Quando usar" de cada skill ligada e segue as
 * instruções só quando o pedido combina; assim 10 skills não pesam como 10
 * documentos fixados.
 *
 * Mesma árvore das Políticas (_ArvoreDeSelecao.vue): grupo por plugin, caixa
 * no cabeçalho do grupo e a contagem na base. As skills soltas do workspace
 * ficam em "Do workspace". No Revisor, os manuais de revisão vêm primeiro: é
 * deles que o agente oferece a escolha no chat.
 */
import type { Textos } from './textos'
import ArvoreDeSelecao, { type GrupoDaArvore } from './_ArvoreDeSelecao.vue'
import type { Agente } from './mocks'
import { useEscopo, usePlugins, useTela, useTodasAsSkills } from './estado'

const props = defineProps<{ t: Textos, a: Agente, /** Dentro de uma seção de Recursos ou Atividade: o título fica no cabeçalho da seção. */ secao?: boolean }>()
const s = computed(() => props.t.plugins.skills)
const ab = computed(() => props.t.plugins.abaDoAgente)
const todas = useTodasAsSkills()
const plugins = usePlugins()
const tela = useTela()
const mostra = useEscopo()
const busca = ref('')

/*
 * Manual de revisão só aparece para o Revisor: é ele que oferece o manual no
 * chat (os manuais ganharam sub-aba própria na Central, correção da redatora
 * em 2026-12-01).
 */
const ativas = computed(() => todas.value.filter(k => k.status === 'active' && (k.tipo !== 'manual' || props.a.type === 'reviewer')))

const grupos = computed<GrupoDaArvore[]>(() => {
  const item = (k: (typeof ativas.value)[number]) => ({ id: k.id, rotulo: k.nome, ajuda: k.quandoUsar })
  /* Sem plugins (MVP), agrupa por origem e tipo. */
  if (!mostra('plugins')) {
    const lista: GrupoDaArvore[] = [
      { chave: 'manuais', rotulo: s.value.tipos.manual!, icone: 'i-lucide-book-open-check', itens: ativas.value.filter(k => k.tipo === 'manual').map(item) },
      { chave: 'enspace', rotulo: s.value.origens.enspace!, icone: 'i-lucide-badge-check', itens: ativas.value.filter(k => k.tipo !== 'manual' && k.origem === 'enspace').map(item) },
      { chave: 'workspace', rotulo: s.value.origens.workspace!, icone: 'i-lucide-building-2', itens: ativas.value.filter(k => k.tipo !== 'manual' && k.origem === 'workspace').map(item) },
    ]
    return ordenar(lista.filter(g => g.itens.length))
  }
  const porPlugin: GrupoDaArvore[] = plugins.value
    .filter(p => p.instalado)
    .map(p => ({ chave: p.id, rotulo: p.nome, icone: p.icone, itens: ativas.value.filter(k => k.plugin === p.id).map(item) }))
  /* Fora de plugin instalado: as criadas no workspace e as do ENSPACE instaladas sozinhas, do catálogo. */
  const semPlugin = (k: (typeof ativas.value)[number]) => !plugins.value.some(p => p.id === k.plugin && p.instalado)
  const soltas = ativas.value.filter(k => semPlugin(k) && k.origem === 'workspace')
  const avulsas = ativas.value.filter(k => semPlugin(k) && k.origem === 'enspace')
  if (avulsas.length) porPlugin.push({ chave: 'avulsas', rotulo: s.value.origens.enspace!, icone: 'i-lucide-badge-check', itens: avulsas.map(item) })
  if (soltas.length) porPlugin.push({ chave: 'soltas', rotulo: s.value.origens.workspace!, icone: 'i-lucide-building-2', itens: soltas.map(item) })
  return ordenar(porPlugin.filter(g => g.itens.length))
})
/* No Revisor, o grupo com manual sobe. */
function ordenar(l: GrupoDaArvore[]) {
  if (props.a.type !== 'reviewer') return l
  const temManual = (g: GrupoDaArvore) => g.itens.some(i => todas.value.find(k => k.id === i.id)?.tipo === 'manual')
  return [...l.filter(temManual), ...l.filter(g => !temManual(g))]
}
const abertosNoInicio = computed(() => grupos.value.filter(g => g.itens.some(i => props.a.skills.includes(i.id))).map(g => g.chave))

const ligadas = computed({
  get: () => props.a.skills,
  set: (v: string[]) => { props.a.skills = v },
})
const tipoDe = (id: string) => todas.value.find(k => k.id === id)?.tipo ?? 'instrucoes'

function gerenciar() {
  tela.value.editorAberto = false
  tela.value.aba = 'plugins'
}
</script>

<template>
  <div class="space-y-5">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 v-if="!secao" class="text-base font-semibold text-highlighted">{{ ab.titulo }}</h3>
        <p class="mt-0.5 max-w-2xl text-sm text-muted">{{ ab.texto }}</p>
      </div>
      <UButton :label="ab.gerenciar" icon="i-lucide-external-link" color="neutral" variant="outline" size="sm" @click="gerenciar" />
    </div>

    <UAlert v-if="a.type === 'reviewer'" color="info" variant="subtle" icon="i-lucide-book-open-check" :description="ab.revisor" />

    <UInput v-model="busca" :placeholder="s.buscar" icon="i-lucide-search" size="sm" variant="soft" class="w-56" :aria-label="s.buscar" />

    <ArvoreDeSelecao
      v-model="ligadas"
      :grupos="grupos"
      :busca="busca"
      :abertos-no-inicio="abertosNoInicio"
      :base="ab.contagem(a.skills.filter(id => ativas.some(k => k.id === id)).length, ativas.length)"
      :coluna-nome="ab.colunaSkill"
      :coluna-detalhe="ab.colunaTipo"
      :rotulo-todos="ab.todas"
      :rotulo-abrir="ab.abrirGrupo"
      :vazio="s.nenhuma"
    >
      <template #detalhe="{ item }">
        <UBadge
          :label="s.tipos[tipoDe(item.id)]"
          :icon="tipoDe(item.id) === 'manual' ? 'i-lucide-book-open-check' : 'i-lucide-sparkles'"
          :color="tipoDe(item.id) === 'manual' ? 'warning' : 'neutral'"
          variant="subtle"
          size="sm"
        />
      </template>
    </ArvoreDeSelecao>
  </div>
</template>
