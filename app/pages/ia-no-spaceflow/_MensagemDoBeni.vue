<script setup lang="ts">
/**
 * Uma mensagem da conversa com o Beni. Tudo aqui é PROPOSTA: o chat do develop só mostra texto (print dev-04).
 *
 * Os tipos: o pedido da pessoa, a resposta em texto, o raciocínio em passos (em português, sem nome de ferramenta),
 * a pergunta com opções, o plano com Aprovar e montar, a montagem com Parar, o resumo com Voltar à versão anterior,
 * a revisão nó a nó (alternativa do andaime), a validação, o teste com 1 item, a explicação que acende os nós, o
 * diagnóstico da falha e o erro com Tentar de novo.
 */
import type { Grafo } from './mocks'
import type { Mensagem } from './conversa'
import type { Textos } from './textos'
import { caixasDeEnvio, caminhoDoTeste, chaveDoNo, itensDeTeste } from './mocks'

const props = defineProps<{
  t: Textos
  msg: Mensagem
  grafo: Grafo
  /** Sem permissão de editar: os botões que mudam o fluxo somem. */
  soLeitura: boolean
  mostrarMarcas: boolean
  fluxoAtivo: boolean
}>()
const emit = defineEmits<{
  acao: [nome: string, valor?: unknown]
  destacar: [ids: string[]]
}>()

const b = computed(() => props.t.beni)
const nomeDe = (id: string) => {
  const n = props.grafo.nodes.find(x => x.id === id)
  return props.t.nos.nomes[n ? chaveDoNo(n) : id]?.t ?? id
}

/* O que o plano usa do workspace: o "catálogo fechado" à vista. */
const usaDoPlano = computed(() => props.msg.tipo === 'plano' && props.msg.pedido === 'diretoria'
  ? ['Valor total', 'Cargo Diretoria (2)']
  : ['Solicitações de compra', 'Valor total', 'Status', 'Solicitante', 'Cargo Financeiro (3)', caixasDeEnvio[0]!])

const pendentes = computed(() => props.grafo.nodes.filter(n => n.data.pendencia))

const nomesDosPassos = (passos: string[]) => passos.map(p => p.startsWith('ligacoes')
  ? b.value.montagem.ligacoes(Number(p.split(':')[1]))
  : props.t.nos.nomes[p]?.t ?? nomeDe(p)) // pelo id: o que foi montado, mesmo depois de desfazer

/* Teste com 1 item */
const itens = computed(() => itensDeTeste.map(i => ({ value: i.id, label: `${i.id} · ${i.titulo}` })))
const caminho = computed(() => props.msg.tipo === 'teste' && props.msg.simulado && props.msg.item
  ? caminhoDoTeste(props.grafo, props.msg.item, props.msg.ramo)
  : [])
const passaPorAprovacao = computed(() => caminho.value.some(p => p.resultado === 'aprovadoSimulado' || p.resultado === 'recusadoSimulado'))
const corDoTom = { ok: 'success', aviso: 'warning', neutro: 'neutral' } as const
const iconeDoTom = { ok: 'i-lucide-circle-check', aviso: 'i-lucide-circle-alert', neutro: 'i-lucide-circle-dashed' } as const

/* Explicação: cada passo acende os nós dele no canvas */
const nosDaExplicacao = [['inicio'], ['valor', 'financeiro'], ['direto'], ['aprovada', 'avisoAprovada'], ['avisoRecusa']]

const caixaEscolhida = ref<string | undefined>(undefined)
</script>

<template>
  <!-- Pedido da pessoa -->
  <div v-if="msg.tipo === 'usuario'" class="flex flex-col items-end gap-1">
    <UBadge
      v-if="msg.anexo"
      color="neutral"
      variant="outline"
      size="sm"
      :icon="msg.anexo.tipo === 'no' ? 'i-lucide-box' : 'i-lucide-play'"
    >{{ msg.anexo.tipo === 'no' ? b.anexos.no(nomeDe(msg.anexo.id)) : b.anexos.execucao(msg.anexo.id) }}</UBadge>
    <p class="max-w-[85%] whitespace-pre-line rounded-2xl rounded-br-sm bg-primary/10 px-3 py-2 text-sm text-highlighted">
      {{ msg.opcao ? b.pergunta.opcoes[msg.opcao] : msg.chave ? b.sugestoes[msg.chave] : msg.texto }}
    </p>
  </div>

  <!-- Resposta em texto -->
  <p v-else-if="msg.tipo === 'resposta'" class="text-sm leading-relaxed text-default">
    {{ msg.chave === 'desfeito' ? b.resumo.desfeito : b.respostas[msg.chave] }}
  </p>
  <p v-else-if="msg.tipo === 'sobreNo'" class="text-sm leading-relaxed text-default">
    {{ b.respostas.sobreNo(nomeDe(msg.no), t.nos.nomes[msg.no]?.d ?? '') }}
  </p>

  <!-- Raciocínio em passos, em português -->
  <div v-else-if="msg.tipo === 'pensando'" class="space-y-1.5 rounded-lg border border-default bg-elevated/40 px-3 py-2.5" role="status" aria-live="polite">
    <p class="flex items-center gap-1.5 text-xs font-semibold text-muted">
      <UIcon :name="msg.feitos < msg.passos.length ? 'i-lucide-loader-circle' : 'i-lucide-brain'" class="size-3.5" :class="msg.feitos < msg.passos.length ? 'animate-spin' : ''" />
      {{ b.pensando }}
    </p>
    <ul class="space-y-1">
      <li
        v-for="(p, i) in msg.passos.slice(0, Math.min(msg.passos.length, msg.feitos + 1))"
        :key="p"
        class="flex items-center gap-2 text-xs"
        :class="i < msg.feitos ? 'text-muted' : 'text-highlighted'"
        :style="{ animation: 'entrada .25s ease-out backwards' }"
      >
        <UIcon :name="i < msg.feitos ? 'i-lucide-check' : 'i-lucide-dot'" class="size-3.5 shrink-0" :class="i < msg.feitos ? 'text-success' : 'text-primary'" />
        {{ b.passos[p] }}
      </li>
    </ul>
  </div>

  <!-- Pergunta com opções -->
  <div v-else-if="msg.tipo === 'pergunta'" class="space-y-2">
    <p class="text-sm text-default">{{ b.pergunta.achei }}</p>
    <p class="text-sm font-semibold text-highlighted">{{ b.pergunta.texto }}</p>
    <div class="flex flex-col items-start gap-1.5">
      <UButton
        v-for="o in (['financeiro', 'gestor'] as const)"
        :key="o"
        :label="b.pergunta.opcoes[o]"
        size="sm"
        :color="msg.escolhida === o ? 'primary' : 'neutral'"
        :variant="msg.escolhida === o ? 'solid' : 'outline'"
        :icon="o === 'financeiro' ? 'i-lucide-users' : 'i-lucide-user-round'"
        :disabled="msg.escolhida === 'financeiro' && o !== 'financeiro'"
        class="transition-transform hover:-translate-y-0.5"
        @click="emit('acao', 'responder', o)"
      />
    </div>
    <p v-if="!msg.escolhida" class="text-xs text-muted">{{ b.pergunta.outra }}</p>
  </div>

  <!-- Plano -->
  <div v-else-if="msg.tipo === 'plano'" class="overflow-hidden rounded-lg border" :class="msg.estado === 'recusado' ? 'border-default opacity-70' : 'border-primary/40'">
    <div class="flex items-center gap-2 border-b border-default bg-primary/5 px-3 py-2">
      <UIcon name="i-lucide-list-ordered" class="size-4 text-primary" />
      <p class="flex-1 text-sm font-semibold text-highlighted">{{ b.plano.titulo }}</p>
      <UBadge v-if="msg.estado === 'aprovado'" color="success" variant="subtle" size="sm" icon="i-lucide-check">{{ b.plano.aprovado }}</UBadge>
      <UBadge v-else-if="msg.estado === 'recusado'" color="neutral" variant="subtle" size="sm" icon="i-lucide-x">{{ b.plano.recusado }}</UBadge>
    </div>
    <div class="space-y-3 px-3 py-3">
      <!-- PROPOSTA (rodada 4): o nome do fluxo novo vem no plano, sugerido pelo Beni e editável até aprovar -->
      <div v-if="msg.pedido === 'criar'">
        <label :for="`nome-do-plano-${msg.id}`" class="mb-1 block text-xs font-medium text-muted">{{ b.plano.nome }}</label>
        <UInput
          v-if="msg.estado === 'aberto' && !soLeitura"
          :id="`nome-do-plano-${msg.id}`"
          :model-value="msg.nome ?? t.fluxo.novoNome"
          size="sm"
          class="w-full"
          @update:model-value="v => emit('acao', 'nomear', String(v))"
        />
        <p v-else class="text-sm font-medium text-highlighted">{{ msg.nome?.trim() || t.fluxo.novoNome }}</p>
      </div>
      <p class="text-xs text-muted">{{ b.plano.intro }}</p>
      <ol class="space-y-1.5">
        <li v-for="(p, i) in (msg.pedido === 'diretoria' ? b.plano.diretoria : b.plano.criar)" :key="i" class="flex gap-2 text-sm text-default">
          <span class="flex size-5 shrink-0 items-center justify-center rounded-full bg-elevated text-[11px] font-semibold text-toned">{{ i + 1 }}</span>
          <span>{{ p }}</span>
        </li>
      </ol>
      <div>
        <p class="mb-1 text-xs font-medium text-muted">{{ b.plano.usa }}</p>
        <div class="flex flex-wrap gap-1">
          <UBadge v-for="u in usaDoPlano" :key="u" color="neutral" variant="subtle" size="sm">{{ u }}</UBadge>
        </div>
      </div>
      <p v-if="msg.pedido === 'criar'" class="flex items-center gap-1.5 text-xs text-muted">
        <UIcon name="i-lucide-power-off" class="size-3.5 shrink-0" />{{ b.plano.desligado }}
      </p>
      <div v-if="msg.estado === 'aberto' && !soLeitura" class="flex flex-wrap gap-2 pt-1">
        <UButton :label="b.plano.aprovar" icon="i-lucide-hammer" size="sm" @click="emit('acao', 'aprovarPlano')" />
        <UButton :label="b.plano.ajustar" icon="i-lucide-message-square-diff" size="sm" color="neutral" variant="outline" @click="emit('acao', 'ajustarPlano')" />
        <UButton :label="b.plano.recusar" icon="i-lucide-x" size="sm" color="neutral" variant="outline" @click="emit('acao', 'recusarPlano')" />
      </div>
    </div>
  </div>

  <!-- Montagem no canvas -->
  <div v-else-if="msg.tipo === 'montagem'" class="space-y-2 rounded-lg border border-default px-3 py-2.5">
    <p class="flex items-center gap-2 text-sm font-semibold text-highlighted">
      <UIcon :name="msg.estado === 'montando' ? 'i-lucide-loader-circle' : msg.estado === 'pronto' ? 'i-lucide-circle-check' : 'i-lucide-circle-pause'" class="size-4" :class="msg.estado === 'montando' ? 'animate-spin text-primary' : msg.estado === 'pronto' ? 'text-success' : 'text-warning'" />
      <span class="flex-1">{{ msg.estado === 'pronto' ? b.montagem.pronta : b.montagem.titulo }}</span>
      <span class="text-xs font-normal text-muted">{{ msg.feitos }}/{{ msg.passos.length }}</span>
    </p>
    <UProgress :model-value="msg.feitos" :max="msg.passos.length" size="xs" :color="msg.estado === 'parado' ? 'warning' : 'primary'" />
    <ul class="space-y-1" aria-live="polite">
      <li
        v-for="(p, i) in nomesDosPassos(msg.passos)"
        :key="i"
        class="flex items-center gap-2 text-xs transition-colors"
        :class="i < msg.feitos ? 'text-default' : 'text-dimmed'"
      >
        <UIcon :name="i < msg.feitos ? 'i-lucide-check' : i === msg.feitos && msg.estado === 'montando' ? 'i-lucide-loader' : 'i-lucide-circle'" class="size-3.5 shrink-0" :class="i < msg.feitos ? 'text-success' : i === msg.feitos && msg.estado === 'montando' ? 'animate-spin text-primary' : ''" />
        {{ p }}
      </li>
    </ul>
    <UButton v-if="msg.estado === 'montando'" :label="b.montagem.parar" icon="i-lucide-square" size="xs" color="neutral" variant="outline" @click="emit('acao', 'parar')" />
    <template v-else-if="msg.estado === 'parado'">
      <p class="text-xs text-default">{{ b.montagem.parado(msg.feitos, msg.passos.length) }}</p>
      <div class="flex flex-wrap gap-2">
        <UButton :label="b.montagem.continuar" icon="i-lucide-play" size="xs" @click="emit('acao', 'continuar')" />
        <UButton :label="b.resumo.voltar" icon="i-lucide-undo-2" size="xs" color="neutral" variant="outline" @click="emit('acao', 'voltar')" />
      </div>
    </template>
  </div>

  <!-- Resumo do que mudou -->
  <div v-else-if="msg.tipo === 'resumo'" class="space-y-2.5">
    <template v-if="msg.desfeito">
      <p class="flex items-center gap-1.5 text-sm text-muted line-through decoration-(--ui-border-accented)">
        {{ msg.pedido === 'criar' ? b.resumo.criado(msg.nos, msg.ligacoes) : msg.pedido === 'correcao' ? b.resumo.corrigido : b.resumo.alterado(msg.nos, msg.ligacoes) }}
      </p>
    </template>
    <template v-else>
      <p class="text-sm text-default">
        <template v-if="msg.pedido === 'correcao'">{{ b.resumo.corrigido }} {{ b.resumo.naoRoda }}</template>
        <template v-else>
          {{ msg.pedido === 'criar' ? b.resumo.criado(msg.nos, msg.ligacoes) : b.resumo.alterado(msg.nos, msg.ligacoes) }}
          {{ fluxoAtivo && msg.versao ? b.resumo.versao(msg.versao) : b.resumo.desligado }}
        </template>
      </p>
      <div v-if="pendentes.length" class="rounded-md border border-warning/50 bg-warning/5 px-2.5 py-2">
        <p class="text-xs font-semibold text-highlighted">{{ b.resumo.pendencias(pendentes.length) }}</p>
        <button
          v-for="p in pendentes"
          :key="p.id"
          type="button"
          class="mt-1 flex w-full items-center gap-1.5 rounded text-left text-xs text-default underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-primary"
          @click="emit('acao', 'abrirNo', p.id)"
        >
          <UIcon name="i-lucide-circle-alert" class="size-3.5 shrink-0 text-warning" />
          {{ nomeDe(p.id) }}: {{ t.nos.pendencias.caixa }}
        </button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        <UButton
          :label="mostrarMarcas ? b.resumo.esconderMudancas : b.resumo.verMudancas"
          :icon="mostrarMarcas ? 'i-lucide-eye-off' : 'i-lucide-eye'"
          size="xs"
          color="neutral"
          variant="outline"
          @click="emit('acao', 'alternarMarcas')"
        />
        <UButton :label="b.resumo.voltar" icon="i-lucide-undo-2" size="xs" color="neutral" variant="outline" @click="emit('acao', 'voltar')" />
        <UButton v-if="msg.pedido !== 'correcao'" :label="b.resumo.validar" icon="i-lucide-shield-check" size="xs" color="neutral" variant="outline" @click="emit('acao', 'validar')" />
        <UButton :label="msg.pedido === 'correcao' ? b.diagnostico.testar : b.resumo.testar" icon="i-lucide-flask-conical" size="xs" color="primary" variant="soft" @click="emit('acao', 'testar')" />
      </div>
    </template>
  </div>

  <!-- Revisão nó a nó (alternativa do andaime) -->
  <div v-else-if="msg.tipo === 'revisao'" class="space-y-2 rounded-lg border border-default px-3 py-2.5">
    <p class="text-sm font-semibold text-highlighted">{{ b.revisao.titulo }}</p>
    <p class="text-xs text-muted">{{ b.revisao.intro }}</p>
    <ul class="divide-y divide-(--ui-border)">
      <li
        v-for="id in msg.nos"
        :key="id"
        class="flex items-center gap-2 py-1.5"
        @mouseenter="emit('destacar', [id])"
        @mouseleave="emit('destacar', [])"
        @focusin="emit('destacar', [id])"
        @focusout="emit('destacar', [])"
      >
        <span class="min-w-0 flex-1 truncate text-sm text-default">{{ nomeDe(id) }}</span>
        <template v-if="msg.decisoes[id]">
          <UBadge :color="msg.decisoes[id] === 'aceito' ? 'success' : 'neutral'" variant="subtle" size="sm">{{ msg.decisoes[id] === 'aceito' ? b.revisao.aceito : b.revisao.recusado }}</UBadge>
        </template>
        <template v-else-if="!msg.concluida">
          <UButton icon="i-lucide-check" size="xs" color="success" variant="soft" :aria-label="`${b.revisao.aceitar}: ${nomeDe(id)}`" @click="emit('acao', 'decidir', { id, decisao: 'aceito' })" />
          <UButton icon="i-lucide-x" size="xs" color="neutral" variant="soft" :aria-label="`${b.revisao.recusar}: ${nomeDe(id)}`" @click="emit('acao', 'decidir', { id, decisao: 'recusado' })" />
        </template>
      </li>
    </ul>
    <div v-if="!msg.concluida" class="flex flex-wrap gap-2">
      <UButton :label="b.revisao.aceitarTodos" icon="i-lucide-check-check" size="xs" color="neutral" variant="outline" @click="emit('acao', 'aceitarTodos')" />
      <UButton :label="b.revisao.concluir" size="xs" @click="emit('acao', 'concluirRevisao')" />
    </div>
    <template v-else>
      <p class="text-xs text-default">
        {{ b.revisao.feito(Object.values(msg.decisoes).filter(d => d === 'aceito').length, Object.values(msg.decisoes).filter(d => d === 'recusado').length) }}
      </p>
      <div class="flex flex-wrap gap-1.5">
        <UButton :label="b.resumo.validar" icon="i-lucide-shield-check" size="xs" color="neutral" variant="outline" @click="emit('acao', 'validar')" />
        <UButton :label="b.resumo.testar" icon="i-lucide-flask-conical" size="xs" color="primary" variant="soft" @click="emit('acao', 'testar')" />
      </div>
    </template>
  </div>

  <!-- Validação -->
  <div v-else-if="msg.tipo === 'validacao'" class="space-y-2 rounded-lg border px-3 py-2.5" :class="msg.resolvida ? 'border-success/40' : 'border-warning/50'">
    <p class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
      <UIcon :name="msg.resolvida ? 'i-lucide-shield-check' : 'i-lucide-shield-alert'" class="size-4" :class="msg.resolvida ? 'text-success' : 'text-warning'" />
      {{ b.validacao.titulo }}
    </p>
    <p v-if="msg.resolvida" class="text-sm text-default">{{ b.validacao.ok }}</p>
    <template v-else>
      <p class="text-sm text-default">{{ b.validacao.problemas(1) }}</p>
      <p class="text-sm text-default">{{ b.validacao.caixa }}</p>
      <div class="flex items-center gap-2">
        <USelect v-model="caixaEscolhida" :items="caixasDeEnvio" :placeholder="b.validacao.escolher" size="sm" class="min-w-0 flex-1" :aria-label="b.validacao.escolher" :disabled="soLeitura" />
        <UButton :label="b.validacao.aplicar" size="sm" :disabled="!caixaEscolhida || soLeitura" @click="emit('acao', 'aplicarCaixa', caixaEscolhida)" />
      </div>
    </template>
  </div>

  <!-- Teste com 1 item -->
  <div v-else-if="msg.tipo === 'teste'" class="space-y-2.5 rounded-lg border border-default px-3 py-2.5">
    <p class="flex items-center gap-1.5 text-sm font-semibold text-highlighted">
      <UIcon name="i-lucide-flask-conical" class="size-4 text-primary" />{{ b.teste.titulo }}
    </p>
    <p class="text-xs text-muted">{{ b.teste.intro }}</p>
    <div class="flex items-center gap-2">
      <USelect
        :model-value="msg.item ?? undefined"
        :items="itens"
        :placeholder="b.teste.item"
        size="sm"
        class="min-w-0 flex-1"
        :aria-label="b.teste.item"
        @update:model-value="v => emit('acao', 'escolherItem', v)"
      />
      <UButton :label="b.teste.simular" icon="i-lucide-play" size="sm" :disabled="!msg.item" @click="emit('acao', 'simular')" />
    </div>
    <template v-if="msg.simulado && caminho.length">
      <p class="text-xs font-semibold text-highlighted">{{ b.teste.caminho(msg.item!) }}</p>
      <div v-if="passaPorAprovacao" class="flex flex-wrap items-center gap-1.5">
        <span class="text-xs text-muted">{{ b.teste.naAprovacao }}</span>
        <UButton
          v-for="r in (['aprovado', 'recusado'] as const)"
          :key="r"
          :label="t.nos.saidas[r]"
          size="xs"
          :color="msg.ramo === r ? 'primary' : 'neutral'"
          :variant="msg.ramo === r ? 'solid' : 'outline'"
          :aria-pressed="msg.ramo === r"
          @click="emit('acao', 'ramo', r)"
        />
      </div>
      <ol class="space-y-1">
        <li
          v-for="(p, i) in caminho"
          :key="p.no"
          class="flex items-center gap-2 text-xs"
          :style="{ animation: `entrada .25s ease-out ${i * 60}ms backwards` }"
          @mouseenter="emit('destacar', [p.no])"
          @mouseleave="emit('destacar', caminho.map(c => c.no))"
        >
          <UIcon :name="iconeDoTom[p.tom]" class="size-3.5 shrink-0" :class="p.tom === 'ok' ? 'text-success' : p.tom === 'aviso' ? 'text-warning' : 'text-muted'" />
          <span class="min-w-0 flex-1 truncate text-default">{{ nomeDe(p.no) }}</span>
          <UBadge :color="corDoTom[p.tom]" variant="subtle" size="sm">{{ b.teste.resultados[p.resultado] }}</UBadge>
        </li>
      </ol>
      <p class="flex items-center gap-1.5 rounded-md bg-elevated/60 px-2 py-1.5 text-xs text-default">
        <UIcon name="i-lucide-shield" class="size-3.5 shrink-0 text-primary" />{{ b.teste.nadaGravado }}
      </p>
      <UButton v-if="!fluxoAtivo && !soLeitura" :label="b.teste.ativar" icon="i-lucide-power" size="sm" @click="emit('acao', 'ativar')" />
    </template>
  </div>

  <!-- Explicação: cada passo acende os nós -->
  <div v-else-if="msg.tipo === 'explicacao'" class="space-y-2">
    <p class="text-sm text-default">{{ b.explicacao.intro(grafo.nodes.length) }}</p>
    <ol class="space-y-1">
      <li
        v-for="(p, i) in b.explicacao.passos"
        :key="i"
        tabindex="0"
        class="flex cursor-default gap-2 rounded-md px-2 py-1.5 text-sm text-default transition-colors hover:bg-primary/5 focus-visible:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary"
        :style="{ animation: `entrada .3s ease-out ${i * 60}ms backwards` }"
        @mouseenter="emit('destacar', nosDaExplicacao[i]!)"
        @focus="emit('destacar', nosDaExplicacao[i]!)"
        @mouseleave="emit('destacar', [])"
        @blur="emit('destacar', [])"
      >
        <span class="flex size-5 shrink-0 items-center justify-center rounded-full bg-elevated text-[11px] font-semibold text-toned">{{ i + 1 }}</span>
        <span>{{ p }}</span>
      </li>
    </ol>
    <p class="flex items-center gap-1.5 text-xs text-muted"><UIcon name="i-lucide-activity" class="size-3.5" />{{ b.explicacao.rodape }}</p>
  </div>

  <!-- Diagnóstico da falha -->
  <div v-else-if="msg.tipo === 'diagnostico'" class="space-y-2.5">
    <p class="text-sm font-semibold text-highlighted">{{ b.diagnostico.intro }}</p>
    <p class="text-sm text-default">{{ b.diagnostico.causa }}</p>
    <div class="rounded-lg border border-default">
      <p class="border-b border-default px-3 py-1.5 text-xs font-semibold text-muted">{{ b.diagnostico.correcao }} · {{ nomeDe('aprovada') }}</p>
      <dl class="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1.5 px-3 py-2 text-sm">
        <dt class="text-xs text-muted">{{ b.diagnostico.hoje }}</dt>
        <dd><span class="rounded bg-error/10 px-1.5 py-0.5 font-mono text-xs text-highlighted line-through decoration-error">Status = Aprovado</span></dd>
        <dt class="text-xs text-muted">{{ b.diagnostico.depois }}</dt>
        <dd><span class="rounded bg-success/10 px-1.5 py-0.5 font-mono text-xs text-highlighted">Status = Aprovada</span></dd>
      </dl>
    </div>
    <UBadge v-if="msg.aplicado" color="success" variant="subtle" size="sm" icon="i-lucide-check">{{ b.diagnostico.aplicada }}</UBadge>
    <UButton v-else-if="!soLeitura" :label="b.diagnostico.aplicar" icon="i-lucide-wrench" size="sm" @click="emit('acao', 'aplicarCorrecao')" />
  </div>

  <!-- Erro -->
  <div v-else-if="msg.tipo === 'erro'" class="flex items-center gap-2 rounded-lg border border-error/40 bg-error/5 px-3 py-2" role="alert">
    <UIcon name="i-lucide-cloud-off" class="size-4 shrink-0 text-error" />
    <span class="flex-1 text-sm text-default">{{ b.erro.texto }}</span>
    <UButton v-if="!msg.resolvido" :label="b.erro.tentar" icon="i-lucide-rotate-ccw" size="xs" color="neutral" variant="outline" @click="emit('acao', 'tentarDeNovo')" />
  </div>
</template>
