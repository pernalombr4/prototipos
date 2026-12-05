<script setup lang="ts">
/**
 * A tela do Spaceflow: o editor do fluxo "Demanda aprovada vai para produção" (Configurações › Dados › Spaceflows ›
 * fluxo), com o gatilho, o nó Operações CRUD › Atualizar que grava Status = Em produção e o fim.
 *
 * Cópia do develop via protótipo `nos-de-dados-do-spaceflow` (2026-12-05): editor, painel do fluxo, abas, área de
 * montagem, paleta e painel do nó. Nada aqui é proposta, menos a seção "Regras de tarefas" dentro do painel do
 * Atualizar (`_SpaceflowNoAtualizar.vue`, marcada PROPOSTA).
 *
 * Clicar no nó Atualizar abre o painel. O andaime abre direto por `abrirAtualizar()` (defineExpose).
 * Tudo em memória. Recarregar volta ao começo.
 */
import type { GrupoDeEntrada } from './mocksSpaceflow'
import { atualizarDaProducao, CAMPOS_DO_SPACEFLOW } from './mocksSpaceflow'
import { textos } from './textosSpaceflow'
import SpaceflowEditor from './_SpaceflowEditor.vue'
import SpaceflowPainel from './_SpaceflowPainel.vue'
import SpaceflowNoAtualizar from './_SpaceflowNoAtualizar.vue'

const t = useTextos(textos)

const atualizar = ref(atualizarDaProducao())
const aberto = ref(false)
const painel = ref<InstanceType<typeof SpaceflowPainel> | null>(null)

/* O que estava gravado quando o painel abriu: Cancelar volta a isto. */
let gravado = atualizarDaProducao()
function abrirAtualizar() {
  gravado = JSON.parse(JSON.stringify(atualizar.value))
  aberto.value = true
}
function cancelar() {
  atualizar.value = JSON.parse(JSON.stringify(gravado))
}
function reiniciar() {
  aberto.value = false
  atualizar.value = atualizarDaProducao()
}
defineExpose({ abrirAtualizar, reiniciar })

/* USelect não dispara input nem change no DOM: qualquer mudança na configuração acende o Modificado. */
watch(atualizar, () => { if (aberto.value) painel.value?.marcarModificado() }, { deep: true })

/* Moldura do painel: o título é o tipo do nó com a ação, como no develop. */
const titulo = computed(() => `${t.value.paleta.nos.crud!.t} › ${t.value.crud.acoes.atualizar}`)
const entradas = computed<GrupoDeEntrada[]>(() => [{
  titulo: `${t.value.fluxoExemplo.gatilho!.t} ${t.value.modal.gatilho}`,
  itens: [{ chave: '{{Start.item}}', nome: t.value.modal.item, icone: 'i-lucide-file', filhos: ['Título', ...CAMPOS_DO_SPACEFLOW.map(c => c.name)] }],
}])
const saidas = computed(() => [{ nome: t.value.modal.item, icone: 'i-lucide-file' }])
</script>

<template>
  <div class="flex h-[calc(100dvh-7.5rem)] min-h-[32rem] flex-col">
    <SpaceflowEditor :t="t" @abrir="abrirAtualizar" />

    <SpaceflowPainel
      ref="painel"
      v-model:open="aberto"
      :t="t"
      :titulo="titulo"
      icone="i-lucide-database"
      :entradas="entradas"
      :variaveis-de-saida="saidas"
      @cancelar="cancelar"
    >
      <SpaceflowNoAtualizar v-model:config="atualizar" :t="t" />
    </SpaceflowPainel>
  </div>
</template>
