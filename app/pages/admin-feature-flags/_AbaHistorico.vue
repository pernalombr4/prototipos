<script setup lang="ts">
/**
 * NOVO. Aba Histórico da tela da flag (parte 4: RF301 a RF304; e a virada pelo "Sistema", RF405).
 *
 * Rodada 11: a tabela vira linha do tempo (UTimeline do Nuxt UI), como o "Change history" do
 * LaunchDarkly e a aba History do PostHog: 1 linha do tempo por flag, com filtro, e não 1 por aba.
 * - Agrupada por dia (Hoje, Ontem, a data), do mais recente ao mais antigo.
 * - Cada evento é 1 frase com o autor e a hora: "Bruna Tavares desligou a flag no workspace Cliente B".
 * - Mudança de campo leva o antes e o depois numa linha menor embaixo.
 * - Registros de uma ação só (o mesmo `lote`) viram 1 evento: vários workspaces incluídos, ou a mudança
 *   de nível com os workspaces que saíram da lista junto. A lista de nomes passa de 3 com "e mais N".
 * - Os botões de nível (Todos, Ambiente, Workspace, Usuário) e a busca filtram. A busca vem preenchida
 *   quando se chega pelo "Ver o histórico" de um workspace, na aba Workspaces.
 * Toda mudança feita no protótipo (aba Dados, aba Workspaces, aba Features do workspace) entra aqui na hora.
 */
import type { TimelineItem } from '@nuxt/ui'
import type { Textos } from './textos'
import type { Nivel, Registro } from './mocks'
import { workspaces } from './mocks'
import { data } from './apoio'
import { ADMIN_DE_AMBIENTES, useFlags } from './estado'

const props = defineProps<{ t: Textos, flagId: number, marcarNovo: boolean }>()
const { historico } = useFlags()

const nivel = ref<Nivel>()
const busca = useState('aff-historico-busca', () => '')
const abertos = ref<string[]>([])

const iconesDoNivel = { ambiente: 'i-lucide-globe', workspace: 'i-lucide-building-2', usuario: 'i-lucide-user' } as const
const coresDoNivel = { ambiente: 'primary', workspace: 'info', usuario: 'warning' } as const
const fundoDoNivel = { ambiente: 'bg-primary/10 text-primary', workspace: 'bg-info/10 text-info', usuario: 'bg-warning/10 text-warning' } as const

const FUSO = 'America/Sao_Paulo'
const ms = (iso: string) => new Date(iso).getTime()
const diaDe = (iso: string) => new Date(iso).toLocaleDateString('sv-SE', { timeZone: FUSO })
const hora = (iso: string) => new Date(iso).toLocaleTimeString(props.t.locale, { hour: '2-digit', minute: '2-digit', timeZone: FUSO })
const nomeDoWs = (referencia: string) => workspaces.find(w => w.reference === referencia)?.name ?? referencia

function autor(quem: string) {
  if (quem === 'Sistema') return props.t.historico.sistema
  if (quem === ADMIN_DE_AMBIENTES) return props.t.historico.adminDeAmbientes
  return quem
}

/** O texto de um valor guardado no histórico (chave do dicionário, data ou texto livre). */
function valor(r: Registro, v: string | null) {
  const t = props.t
  if (v === null) return r.nivel === 'workspace' ? t.historico.foraDaLista : t.historico.semValor
  const [grupo, chave] = v.split('.') as [string, string]
  if (grupo === 'ambiente') return chave === 'on' ? t.ambiente.on : t.ambiente.off
  if (grupo === 'niveis') return t.niveis[chave as 'nenhum' | 'workspace' | 'usuario' | 'ambos']
  if (grupo === 'inicial') return chave === 'on' ? t.inicial.on : t.inicial.off
  if (grupo === 'ws') return chave === 'ligada' ? t.abaWs.ligada : t.abaWs.desligada
  if (grupo === 'porte') return t.porte[chave as 'large' | 'medium' | 'small']
  if (grupo === 'pref') return t.historico.pref[chave as 'forcadaLigada' | 'forcadaDesligada']
  if (grupo === 'tipo') return t.tipo.opcoes[chave as 'lancamento' | 'exigeAcao' | 'beta' | 'operacao'].label
  if (/^\d{4}-\d{2}-\d{2}T/.test(v)) return data(v, t.locale, true)
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return data(`${v}T12:00`, t.locale)
  return v
}

function campo(r: Registro) {
  return props.t.historico.alvo[r.alvo.slice(5) as keyof Textos['historico']['alvo']]
}

interface Frase { texto: string, antes?: string, depois?: string }

/** A frase de 1 registro, sem o autor (o autor vai em negrito na frente). */
function frase(r: Registro): Frase {
  const L = props.t.historico.linha
  if (r.nivel === 'workspace') {
    const ws = nomeDoWs(r.alvo)
    if (r.antes === null) return { texto: L.incluiu(ws, r.depois === 'ws.ligada' ? L.ligada : L.desligada) }
    if (r.depois === null) return { texto: L.tirou(ws) }
    return { texto: r.depois === 'ws.ligada' ? L.ligouWs(ws) : L.desligouWs(ws) }
  }
  if (r.nivel === 'usuario') {
    if (r.depois === null) return { texto: L.tirouForcado(r.alvo) }
    return { texto: L.forcou(r.depois === 'pref.forcadaLigada' ? L.ligada : L.desligada, r.alvo) }
  }
  switch (r.alvo) {
    case 'alvo.ambiente':
      if (r.antes === null) return { texto: L.criou(r.depois === 'ambiente.on' ? L.ligada : L.desligada) }
      return { texto: r.depois === 'ambiente.on' ? L.ligouAmbiente : L.desligouAmbiente }
    case 'alvo.virada':
      return { texto: r.depois ? L.marcouVirada(valor(r, r.depois)) : L.tirouVirada }
    case 'alvo.niveis':
      if (r.antes === null) return { texto: L.definiuNiveis(valor(r, r.depois)) }
      return { texto: L.mudouNiveis, antes: valor(r, r.antes), depois: valor(r, r.depois) }
    case 'alvo.foraDoCodigo':
      return { texto: L.foraDoCodigo(valor(r, r.depois)) }
    default:
      if (r.antes === null) return { texto: L.preencheuCampo(campo(r), valor(r, r.depois)) }
      if (r.depois === null) return { texto: L.apagouCampo(campo(r)) }
      return { texto: L.mudouCampo(campo(r)), antes: valor(r, r.antes), depois: valor(r, r.depois) }
  }
}

interface Evento extends TimelineItem {
  chave: string
  quando: string
  quem: string
  nivel: Nivel
  frase: Frase
  /** Workspaces de uma ação em lote, com o título da sublista ("2 workspaces saíram da lista:"). */
  lote?: { titulo?: string, nomes: string[] }
  registros: Registro[]
}

function evento(chave: string, rs: Registro[]): Evento {
  const L = props.t.historico.linha
  const principal = rs.find(r => r.nivel === 'ambiente') ?? rs[0]!
  let f = frase(principal)
  let lote: Evento['lote']
  if (rs.length > 1) {
    const doWs = rs.filter(r => r.nivel === 'workspace')
    const nomes = doWs.map(r => nomeDoWs(r.alvo))
    if (principal.nivel === 'ambiente') lote = { titulo: L.sairam(doWs.length), nomes }
    else if (doWs.every(r => r.antes === null)) {
      f = { texto: L.incluiuVarios(doWs.length, doWs[0]!.depois === 'ws.ligada' ? L.ligada : L.desligada) }
      lote = { nomes }
    }
    else {
      f = { texto: L.tirouVarios(doWs.length) }
      lote = { nomes }
    }
  }
  return {
    value: chave, chave, quando: principal.quando, quem: principal.quem, nivel: principal.nivel,
    frase: f, lote, registros: rs,
    date: hora(principal.quando),
    icon: iconesDoNivel[principal.nivel],
    ui: { indicator: fundoDoNivel[principal.nivel] },
  }
}

const eventos = computed<Evento[]>(() => {
  const rs = historico.value
    .filter(r => r.flagId === props.flagId)
    .sort((a, b) => ms(b.quando) - ms(a.quando) || b.id - a.id)
  const grupos = new Map<string, Registro[]>()
  for (const r of rs) {
    const chave = r.lote ? `lote-${r.lote}` : `r-${r.id}`
    if (!grupos.has(chave)) grupos.set(chave, [])
    grupos.get(chave)!.push(r)
  }
  return [...grupos].map(([chave, g]) => evento(chave, g))
})

const filtrados = computed(() => {
  const q = busca.value.trim().toLowerCase()
  return eventos.value
    .filter(e => !nivel.value || e.registros.some(r => r.nivel === nivel.value))
    .filter(e => !q || e.registros.some(r =>
      [r.quem, autor(r.quem), r.alvo, r.nivel === 'workspace' ? nomeDoWs(r.alvo) : ''].some(x => x.toLowerCase().includes(q))))
})

const dias = computed(() => {
  const hoje = diaDe(new Date().toISOString())
  const ontem = diaDe(new Date(Date.now() - 86400000).toISOString())
  const porDia = new Map<string, Evento[]>()
  for (const e of filtrados.value) {
    const d = diaDe(e.quando)
    if (!porDia.has(d)) porDia.set(d, [])
    porDia.get(d)!.push(e)
  }
  return [...porDia].map(([d, itens]) => ({
    dia: d,
    titulo: d === hoje ? props.t.historico.linha.hoje : d === ontem ? props.t.historico.linha.ontem : data(`${d}T12:00`, props.t.locale),
    itens,
  }))
})

const VISIVEIS = 3
function nomesVisiveis(e: Evento) {
  const nomes = e.lote?.nomes ?? []
  return abertos.value.includes(e.chave) ? nomes : nomes.slice(0, VISIVEIS)
}
function alternar(chave: string) {
  abertos.value = abertos.value.includes(chave) ? abertos.value.filter(c => c !== chave) : [...abertos.value, chave]
}

const niveis: (Nivel | undefined)[] = [undefined, 'ambiente', 'workspace', 'usuario']
</script>

<template>
  <div class="space-y-4">
    <h3 class="flex items-center gap-2 text-lg font-semibold text-highlighted">
      {{ t.historico.titulo }}
      <UBadge v-if="marcarNovo" :label="t.casca.novo" size="sm" variant="soft" />
    </h3>

    <div class="flex flex-wrap items-center gap-3">
      <UFieldGroup size="xs" orientation="horizontal" :aria-label="t.historico.col.nivel">
        <UButton
          v-for="n in niveis"
          :key="n ?? 'todos'"
          :label="n ? t.historico.nivel[n] : t.historico.nivel.todos"
          :icon="n ? iconesDoNivel[n] : 'i-lucide-list'"
          size="xs"
          :variant="nivel === n ? 'solid' : 'ghost'"
          :color="nivel === n ? (n ? coresDoNivel[n] : 'primary') : 'neutral'"
          @click="nivel = n"
        />
      </UFieldGroup>
      <UInput
        v-model="busca"
        icon="i-lucide-search"
        size="sm"
        :placeholder="t.historico.linha.buscar"
        :aria-label="t.historico.linha.buscar"
        class="w-72"
        :ui="{ trailing: 'pe-1' }"
      >
        <template v-if="busca" #trailing>
          <UButton icon="i-lucide-x" color="neutral" variant="link" size="xs" :aria-label="t.historico.linha.limparBusca" @click="busca = ''" />
        </template>
      </UInput>
    </div>

    <UEmpty
      v-if="!dias.length"
      icon="i-lucide-history"
      :title="busca ? t.historico.vazioBusca : t.historico.vazio"
      variant="naked"
      class="py-12"
    />

    <TransitionGroup v-else tag="div" class="space-y-6" enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1">
      <section v-for="d in dias" :key="d.dia" :aria-label="d.titulo">
        <h4 class="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
          {{ d.titulo }}
        </h4>
        <UTimeline :items="d.itens" size="xs" color="neutral" :ui="{ wrapper: 'pb-5', separator: 'bg-accented' }">
          <template #title="{ item }">
            <p class="text-sm font-normal text-toned">
              <span class="font-semibold text-highlighted">{{ autor(item.quem) }}</span>
              {{ item.frase.texto }}
            </p>
          </template>
          <template #description="{ item }">
            <p v-if="item.frase.antes !== undefined" class="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs">
              <span class="text-muted line-through decoration-dimmed">{{ item.frase.antes }}</span>
              <UIcon name="i-lucide-arrow-right" class="size-3 text-dimmed" aria-hidden="true" />
              <span class="font-medium text-highlighted">{{ item.frase.depois }}</span>
            </p>
            <div v-if="item.lote" class="mt-1 text-xs text-muted">
              <span>{{ [item.lote.titulo, nomesVisiveis(item).join(', ')].filter(Boolean).join(' ') }}</span>
              <UButton
                v-if="item.lote.nomes.length > VISIVEIS"
                :label="abertos.includes(item.chave) ? t.historico.linha.esconder : t.historico.linha.maisN(item.lote.nomes.length - VISIVEIS)"
                variant="link"
                color="primary"
                size="xs"
                class="ms-1 p-0"
                @click="alternar(item.chave)"
              />
            </div>
          </template>
        </UTimeline>
      </section>
    </TransitionGroup>
  </div>
</template>
