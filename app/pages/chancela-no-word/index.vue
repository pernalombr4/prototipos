<script setup lang="ts">
/**
 * Chancela no plugin do Word.
 *
 * A demanda: o plugin do ENSPACE para o Word ganha conexão com a chancela do usuário (Gestão de Membros) e com a
 * chancela única, para chancelar o documento aberto.
 *
 * A tela: a janela do Word (casca, não vai ao produto) com o painel do plugin (casca) e a 3ª aba, Chancela
 * (proposta). Enquanto a aba está aberta, as páginas mostram a prévia da chancela no canto escolhido.
 *
 * Tudo em memória. Recarregar volta ao começo.
 */
import briefingMd from './BRIEFING.md?raw'
import pesquisaMd from './PESQUISA.md?raw'
import decisoesMd from './DECISOES.md?raw'
import JanelaDoWord from './_JanelaDoWord.vue'
import PainelDoPlugin, { type Aba } from './_PainelDoPlugin.vue'
import PaginaDoWord, { type Previa } from './_PaginaDoWord.vue'
import AbaChancela from './_AbaChancela.vue'
import { configuracaoInicial, documento, pessoas, workspace } from './mocks'
import { textos } from './textos'

definePageMeta({
  titulo: 'Chancela no plugin do Word',
  descricao: 'O painel do plugin do Word ganha a aba Chancela: a chancela do usuário ou a chancela única, no canto e no tamanho escolhidos, com prévia nas páginas e o PDF chancelado salvo no item.',
  status: 'em-revisao',
  atualizado: '2026-12-05',
  tela: 'Word › painel do ENSPACE › aba Chancela',
})

const t = useTextos(textos)

/* ------------------------------------------------------------------ *
 * ANDAIME: versão, quem está no plugin e falha. Não é proposta.       *
 * ------------------------------------------------------------------ */
type Versao = 'hoje' | 'proposta'
const versao = ref<Versao>('proposta')
const quem = ref<'com' | 'sem'>('com')
const falharAoAplicar = ref(false)

const pessoa = computed(() => quem.value === 'com' ? pessoas[0]! : pessoas[1]!)

/* ------------------------------------------------------------------ *
 * Estado da tela                                                      *
 * ------------------------------------------------------------------ */
const painelAberto = ref(true)
const aba = ref<Aba>('chancela')
const config = ref(configuracaoInicial())
const fase = ref<'formulario' | 'aplicando' | 'pronto' | 'falha'>('formulario')

/** Trocar de pessoa no andaime abre a aba como ela abre para essa pessoa: Chancela do usuário, no formulário. */
watch(quem, () => {
  config.value.tipo = 'user'
  fase.value = 'formulario'
})

watch(versao, (v) => {
  aba.value = v === 'hoje' ? 'assistentes' : 'chancela'
  painelAberto.value = true
  fase.value = 'formulario'
})

const palavras = computed(() => documento.paginas.flatMap(p => [p.titulo, ...p.paragrafos]).join(' ').split(/\s+/).filter(Boolean).length)

/** A prévia aparece com a aba Chancela aberta, o formato PDF e uma chancela que dá para mostrar. */
const previa = computed<Previa | null>(() => {
  if (versao.value !== 'proposta' || !painelAberto.value || aba.value !== 'chancela') return null
  if (!['formulario', 'aplicando'].includes(fase.value)) return null
  const c = config.value
  if (c.formato !== 'pdf') return null
  const limitar = (n?: number) => Math.min(80, Math.max(1, n || 1))
  if (c.tipo === 'user') {
    const p = pessoa.value
    if (!p.custom_seal) return null
    const tam = p.seal_configuration
    const personalizado = tam?.size_type === 'personalized'
    return {
      canto: c.posicao,
      largura: personalizado ? limitar(tam?.width) : 80,
      altura: personalizado ? limitar(tam?.height) : 80,
      nome: p.nome,
      rotulo: `${p.nome} · ${workspace.nome}`,
      url: null,
    }
  }
  const personalizado = c.tamanho.size_type === 'personalized'
  return {
    canto: c.posicao,
    largura: personalizado ? limitar(c.tamanho.width) : 80,
    altura: personalizado ? limitar(c.tamanho.height) : 80,
    nome: workspace.nome,
    rotulo: `${workspace.nome} · ${t.value.chancela.tipos.unique.label}`,
    url: c.imagem?.url || null,
    vazia: !c.imagem,
  }
})

function reiniciar() {
  versao.value = 'proposta'
  quem.value = 'com'
  falharAoAplicar.value = false
  painelAberto.value = true
  aba.value = 'chancela'
  config.value = configuracaoInicial()
  fase.value = 'formulario'
}
</script>

<template>
  <div class="flex h-dvh flex-col bg-muted/40 p-3 pb-20">
    <JanelaDoWord
      :t="t"
      :nome="documento.nome"
      :paginas="documento.paginas.length"
      :palavras="palavras"
      :painel-aberto="painelAberto"
      class="flex-1"
      @abrir-painel="painelAberto = true"
    >
      <template #paginas>
        <PaginaDoWord
          v-for="(p, i) in documento.paginas"
          :key="i"
          :titulo="p.titulo"
          :paragrafos="p.paragrafos"
          :numero="i + 1"
          :previa="previa"
          :rotulo-da-previa="i === 0 ? t.chancela.previa : undefined"
        />
      </template>
      <template #painel>
        <Transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="translate-x-6 opacity-0"
          leave-active-class="transition duration-200 ease-in"
          leave-to-class="translate-x-6 opacity-0"
        >
          <PainelDoPlugin
            v-if="painelAberto"
            v-model:aba="aba"
            :t="t"
            :workspace="workspace.nome"
            :com-chancela="versao === 'proposta'"
            @fechar="painelAberto = false"
          >
            <template #chancela>
              <AbaChancela
                :key="quem"
                v-model:config="config"
                v-model:fase="fase"
                :t="t"
                :pessoa="pessoa"
                :paginas="documento.paginas.length"
                :workspace="workspace.nome"
                :falhar-ao-aplicar="falharAoAplicar"
              />
            </template>
          </PainelDoPlugin>
        </Transition>
      </template>
    </JanelaDoWord>

    <!-- ANDAIME DE PROTÓTIPO, não faz parte da proposta -->
    <div class="fixed inset-x-0 bottom-0 z-40 border-t border-default bg-elevated/95 backdrop-blur">
      <div class="flex flex-wrap items-center gap-2 px-4 py-3">
        <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-muted">Protótipo</span>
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
        <template v-if="versao === 'proposta'">
          <USeparator orientation="vertical" class="mx-1 h-5" />
          <UButton
            v-for="q in ([{ v: 'com', l: 'Rafaela, com chancela cadastrada' }, { v: 'sem', l: 'Otávio, sem chancela cadastrada' }] as const)"
            :key="q.v"
            :label="q.l"
            size="xs"
            class="transition-transform hover:-translate-y-0.5"
            :color="quem === q.v ? 'primary' : 'neutral'"
            :variant="quem === q.v ? 'solid' : 'subtle'"
            @click="quem = q.v; fase = 'formulario'"
          />
          <USwitch v-model="falharAoAplicar" size="sm" label="A chancela some ao aplicar" :ui="{ label: 'text-xs text-toned' }" />
        </template>
        <UButton label="Reiniciar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="ghost" @click="reiniciar" />
        <ControlesDePrototipo class="ml-auto" />
        <span class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-muted">Por trás</span>
          <PainelDeContexto
            :briefing="briefingMd"
            :pesquisa="pesquisaMd"
            :decisoes="decisoesMd"
            repositorio="https://github.com/pernalombr4/prototipos/tree/main/app/pages/chancela-no-word"
          />
        </span>
      </div>
    </div>
  </div>
</template>
