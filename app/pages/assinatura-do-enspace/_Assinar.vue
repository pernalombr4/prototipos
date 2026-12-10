<script setup lang="ts">
/**
 * A página pública de quem assina. PROPOSTA inteira, dentro da casca de Acesso Externo do develop.
 *
 * Sem conta, pelo link único do e-mail: confirmar a identidade (código por canal, com tentativas e reenvio), ler o
 * documento até o fim, adotar a assinatura (desenhar ou digitar), aceitar o meio eletrônico e assinar. Pode recusar
 * com motivo. Termina no comprovante. O padrão é o do mercado (Clicksign, ZapSign, Pipedrive, Jotform); o que é do
 * ENSPACE: o aceite cobre o consentimento dos EUA e a LGPD no mesmo texto, e a hora e o IP saem do servidor.
 *
 * `gerado` vem da porta do formulário: o documento acabou de ser gerado e a pessoa já está na página.
 */
import type { Verificacao } from './mocks'
import { HOJE, workspace } from './mocks'
import { envelopePorId, estado, registrarAssinatura, registrarRecusa } from './estado'
import { dataHora, dataHoraSeg } from './formato'
import type { Textos } from './textos'
import Documento from './_Documento.vue'

type Passo = 'email' | 'codigo' | 'ler' | 'assinar' | 'pronto' | 'recusado' | 'expirado'
const props = defineProps<{ t: Textos, id: number, participante: number, passoInicial?: Passo, gerado?: boolean }>()
const toast = useToast()

const e = computed(() => envelopePorId(props.id)!)
const p = computed(() => e.value.participantes.find(x => x.id === props.participante)!)
const u = computed(() => props.t.publico)
const loc = computed(() => props.t.locale)

/* ---------- os canais que esta pessoa confirma, na ordem ---------- */
const canais = computed(() => p.value.verificacao.filter((v): v is Exclude<Verificacao, 'link' | 'selfieDocumento'> => v === 'codigoEmail' || v === 'codigoSms' || v === 'codigoWhatsapp'))
const canalAtual = ref(0)
const passo = ref<Passo>(props.passoInicial ?? (props.gerado ? (canais.value.length ? 'codigo' : 'ler') : 'email'))
const indiceDoPasso = computed(() => ({ email: -1, codigo: 0, ler: 1, assinar: 2, pronto: 3, recusado: 3, expirado: -1 })[passo.value])
const passos = computed(() => u.value.passos.map((titulo, i) => ({ title: titulo, value: i, icon: ['i-lucide-shield-check', 'i-lucide-file-text', 'i-lucide-pen-line'][i] })))

/* ---------- código ---------- */
const CODIGO = '482915'
const codigo = ref<string[]>([])
const tentativas = ref(5)
const erroCodigo = ref(false)
const conferindo = ref(false)
const espera = ref(30)
let relogio: ReturnType<typeof setInterval> | undefined
function iniciarEspera() {
  espera.value = 30
  clearInterval(relogio)
  relogio = setInterval(() => { espera.value = Math.max(0, espera.value - 1) }, 1000)
}
watch(passo, (x) => { if (x === 'codigo') iniciarEspera() }, { immediate: true })
const raiz = ref<HTMLElement | null>(null)
watch(passo, () => nextTick(() => raiz.value?.scrollIntoView({ block: 'start', behavior: 'smooth' })))
onBeforeUnmount(() => clearInterval(relogio))

const mascara = (s: string) => s.includes('@') ? s.replace(/^(.)(.*)(@.*)$/, (_, a, b, c) => `${a}${'*'.repeat(Math.min(6, b.length))}${c}`) : s
const destino = computed(() => {
  const c = canais.value[canalAtual.value]
  if (c === 'codigoEmail') return { canal: u.value.verificar.canalEmail, para: mascara(p.value.email), icone: 'i-lucide-mail' }
  if (c === 'codigoWhatsapp') return { canal: u.value.verificar.canalWhatsapp, para: p.value.telefone ?? '+55 11 9****-4821', icone: 'i-lucide-message-circle' }
  return { canal: u.value.verificar.canalSms, para: p.value.telefone ?? '+55 11 9****-4821', icone: 'i-lucide-message-square' }
})

function confirmarCodigo() {
  conferindo.value = true
  setTimeout(() => {
    conferindo.value = false
    if (codigo.value.join('') !== CODIGO) {
      tentativas.value--
      erroCodigo.value = true
      codigo.value = []
      return
    }
    erroCodigo.value = false
    codigo.value = []
    if (canalAtual.value < canais.value.length - 1) {
      canalAtual.value++
      tentativas.value = 5
      iniciarEspera()
      return
    }
    passo.value = 'ler'
  }, 700)
}
watch(codigo, (c) => { if (c.join('').length === 6 && !conferindo.value) confirmarCodigo() }, { deep: true })

/* ---------- ler até o fim ---------- */
const leuTudo = ref(false)
const paginaVisivel = ref(1)
function rolou(ev: Event) {
  const el = ev.target as HTMLElement
  const fim = el.scrollTop + el.clientHeight >= el.scrollHeight - 24
  if (fim) leuTudo.value = true
  paginaVisivel.value = Math.min(e.value.documento.paginas, 1 + Math.floor((el.scrollTop + el.clientHeight / 2) / (el.scrollHeight / e.value.documento.paginas)))
}

/* ---------- adotar a assinatura ---------- */
const modo = ref<'desenhar' | 'digitar'>('desenhar')
const nome = ref(p.value.nome)
const cpf = ref('')
const aceite = ref(false)
const desenho = ref<string | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
let desenhando = false
function ctx() {
  const c = canvas.value!
  const x = c.getContext('2d')!
  x.lineWidth = 2.4
  x.lineCap = 'round'
  x.lineJoin = 'round'
  x.strokeStyle = '#1e3a8a'
  return x
}
function ponto(ev: PointerEvent) {
  const r = canvas.value!.getBoundingClientRect()
  return { x: (ev.clientX - r.left) * (canvas.value!.width / r.width), y: (ev.clientY - r.top) * (canvas.value!.height / r.height) }
}
function comecar(ev: PointerEvent) {
  desenhando = true
  canvas.value!.setPointerCapture(ev.pointerId)
  const { x, y } = ponto(ev)
  const c = ctx()
  c.beginPath()
  c.moveTo(x, y)
}
function mover(ev: PointerEvent) {
  if (!desenhando) return
  const { x, y } = ponto(ev)
  const c = ctx()
  c.lineTo(x, y)
  c.stroke()
}
function terminar() {
  if (!desenhando) return
  desenhando = false
  desenho.value = canvas.value!.toDataURL('image/png')
}
function limpar() {
  const c = canvas.value
  if (!c) return
  c.getContext('2d')!.clearRect(0, 0, c.width, c.height)
  desenho.value = null
}
const temAssinatura = computed(() => modo.value === 'desenhar' ? !!desenho.value : !!nome.value.trim())
const adotada = computed(() => modo.value === 'desenhar' && desenho.value ? { tipo: 'desenho' as const, src: desenho.value } : { tipo: 'texto' as const, nome: nome.value })
const mascararCpf = (v: string) => v.replace(/\D/g, '').slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2')

const consentimentoAberto = ref(false)
const assinando = ref(false)
const quando = ref('')
function assinar() {
  assinando.value = true
  setTimeout(() => {
    registrarAssinatura(e.value.id, p.value.id, { verificacao: p.value.verificacao, ip: '177.92.64.118', navegador: 'Chrome 131 · Windows' })
    if (cpf.value) p.value.cpf = `***.${cpf.value.slice(4, 7)}.***-${cpf.value.slice(-2)}`
    quando.value = dataHoraSeg(new Date().toISOString(), loc.value)
    assinando.value = false
    passo.value = 'pronto'
  }, 1100)
}

/* ---------- recusa ---------- */
const recusaAberta = ref(false)
const motivo = ref('')
function recusar() {
  registrarRecusa(e.value.id, p.value.id, motivo.value.trim())
  recusaAberta.value = false
  passo.value = 'recusado'
}

const remetente = 'Ana Ribeiro'
const concluido = computed(() => e.value.status === 'completed')
</script>

<template>
  <div ref="raiz" class="w-full scroll-mt-6 space-y-4">
    <!-- E-mail com o link -->
    <section v-if="passo === 'email'" class="overflow-hidden rounded-xl border border-default bg-default shadow-lg">
      <div class="border-b border-default bg-elevated/50 px-5 py-3 text-xs text-muted">
        <p class="font-medium text-highlighted">{{ u.email.assunto(workspace.nome) }}</p>
        <p>{{ u.email.de }}</p>
      </div>
      <div class="space-y-4 px-6 py-6 text-sm text-toned">
        <span class="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><UIcon name="i-lucide-signature" class="size-5" /></span>
        <p class="text-highlighted">{{ u.email.ola(p.nome.split(' ')[0]!) }}</p>
        <p>{{ u.email.texto(`${remetente} (${workspace.nome})`, e.title) }}</p>
        <p>{{ u.email.prazo(dataHora(e.expires_at, loc)) }}</p>
        <UButton :label="u.email.botao" icon="i-lucide-arrow-right" trailing size="lg" @click="passo = canais.length ? 'codigo' : 'ler'" />
        <p class="flex items-center gap-1.5 text-xs text-muted"><UIcon name="i-lucide-lock" class="size-3.5" />{{ u.email.seguranca }}</p>
      </div>
    </section>

    <!-- Link expirado -->
    <section v-else-if="passo === 'expirado'" class="rounded-xl border border-default bg-default p-8 text-center shadow-lg">
      <UIcon name="i-lucide-link-2-off" class="mx-auto size-10 text-warning" />
      <h1 class="mt-3 text-lg font-semibold text-highlighted">{{ u.expirado.titulo }}</h1>
      <p class="mt-1 text-sm text-muted">{{ u.expirado.texto(workspace.nome) }}</p>
    </section>

    <template v-else>
      <!-- Cabeçalho do documento e passos -->
      <section class="rounded-xl border border-default bg-default px-5 py-4 shadow-lg">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="min-w-0">
            <p class="text-xs text-muted">{{ u.ler.de(workspace.nome) }}</p>
            <h1 class="truncate text-base font-semibold text-highlighted">{{ e.title }}</h1>
          </div>
          <UBadge :label="p.nome" icon="i-lucide-user" color="neutral" variant="outline" />
        </div>
        <UStepper v-if="indiceDoPasso >= 0 && indiceDoPasso < 3" :model-value="indiceDoPasso" :items="passos" size="xs" disabled class="mt-4" />
      </section>

      <Transition mode="out-in" enter-active-class="transition-[opacity,transform] duration-200 ease-out" enter-from-class="opacity-0 translate-y-1" leave-active-class="transition-opacity duration-100" leave-to-class="opacity-0">
        <!-- Confirmar identidade -->
        <section v-if="passo === 'codigo'" :key="`codigo-${canalAtual}`" class="rounded-xl border border-default bg-default p-6 shadow-lg">
          <div class="mx-auto max-w-sm space-y-4 text-center">
            <span class="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary"><UIcon :name="destino.icone" class="size-6" /></span>
            <h2 class="text-lg font-semibold text-highlighted">{{ u.verificar.titulo }}</h2>
            <p class="text-sm text-muted">{{ u.verificar.texto(destino.canal, destino.para) }}</p>
            <UPinInput v-model="codigo" :length="6" otp type="number" size="xl" :color="erroCodigo ? 'error' : 'primary'" :highlight="erroCodigo" :disabled="conferindo || tentativas <= 0" class="justify-center" :aria-label="u.verificar.codigo" />
            <p v-if="erroCodigo" class="text-sm text-error" role="alert">{{ u.verificar.errado(tentativas) }}</p>
            <UButton :label="u.verificar.confirmar" block size="lg" :loading="conferindo" :disabled="codigo.join('').length < 6" @click="confirmarCodigo" />
            <UButton
              :label="espera ? u.verificar.reenviarEm(espera) : u.verificar.reenviar"
              icon="i-lucide-rotate-cw"
              color="neutral"
              variant="link"
              size="sm"
              :disabled="espera > 0"
              @click="iniciarEspera(); toast.add({ title: u.verificar.reenviar, icon: 'i-lucide-send', color: 'neutral' })"
            />
            <p v-if="canalAtual < canais.length - 1" class="text-xs text-muted">{{ u.verificar.proximo }}</p>
            <p class="rounded-md bg-elevated/60 px-3 py-1.5 text-xs text-muted">{{ u.verificar.dica }}</p>
          </div>
        </section>

        <!-- Ler o documento -->
        <section v-else-if="passo === 'ler'" key="ler" class="overflow-hidden rounded-xl border border-default bg-default shadow-lg">
          <header class="flex flex-wrap items-center justify-between gap-2 border-b border-default px-5 py-3">
            <h2 class="font-semibold text-highlighted">{{ u.ler.titulo }}</h2>
            <span class="flex items-center gap-2">
              <span class="text-xs tabular-nums text-muted">{{ u.ler.pagina(paginaVisivel, e.documento.paginas) }}</span>
              <UButton :label="u.ler.baixar" icon="i-lucide-download" color="neutral" variant="ghost" size="xs" />
            </span>
          </header>
          <div class="max-h-[52vh] overflow-y-auto bg-elevated/40 p-4" tabindex="0" :aria-label="u.ler.titulo" @scroll="rolou">
            <Documento :t="t" :envelope="e" versao="original" :destaque="p.id" />
          </div>
          <footer class="flex flex-wrap items-center justify-between gap-3 border-t border-default px-5 py-3">
            <UButton :label="u.ler.recusar" icon="i-lucide-x" color="neutral" variant="ghost" @click="recusaAberta = true" />
            <span class="flex items-center gap-3">
              <Transition enter-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-active-class="transition-opacity duration-150" leave-to-class="opacity-0">
                <span v-if="!leuTudo" class="flex items-center gap-1 text-xs text-muted"><UIcon name="i-lucide-arrow-down" class="size-3.5 animate-bounce" />{{ u.ler.rolar }}</span>
              </Transition>
              <UButton :label="u.ler.continuar" icon="i-lucide-arrow-right" trailing :disabled="!leuTudo" @click="passo = 'assinar'" />
            </span>
          </footer>
        </section>

        <!-- Adotar e assinar -->
        <section v-else-if="passo === 'assinar'" key="assinar" class="space-y-5 rounded-xl border border-default bg-default p-6 shadow-lg">
          <h2 class="text-lg font-semibold text-highlighted">{{ u.assinar.titulo }}</h2>
          <div class="grid gap-4 sm:grid-cols-2">
            <UFormField :label="u.assinar.nome">
              <UInput v-model="nome" class="w-full" disabled />
            </UFormField>
            <UFormField v-if="estado.provedor.pedirCpf" :label="u.assinar.cpf" :help="u.assinar.cpfAjuda">
              <UInput :model-value="cpf" inputmode="numeric" placeholder="000.000.000-00" class="w-full" @update:model-value="(v) => (cpf = mascararCpf(String(v)))" />
            </UFormField>
          </div>

          <div class="space-y-2">
            <UTabs v-model="modo" :items="[{ label: u.assinar.desenhar, value: 'desenhar', icon: 'i-lucide-pen-tool' }, { label: u.assinar.digitar, value: 'digitar', icon: 'i-lucide-type' }]" :content="false" size="sm" variant="pill" color="neutral" />
            <div v-show="modo === 'desenhar'" class="relative">
              <canvas
                ref="canvas"
                width="640"
                height="180"
                class="h-40 w-full touch-none rounded-lg border-2 border-dashed border-accented bg-white"
                :aria-label="u.assinar.desenheAqui"
                @pointerdown="comecar"
                @pointermove="mover"
                @pointerup="terminar"
                @pointerleave="terminar"
              />
              <span v-if="!desenho" class="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-neutral-400">{{ u.assinar.desenheAqui }}</span>
              <span class="pointer-events-none absolute inset-x-8 bottom-8 border-t border-neutral-300" />
              <UButton v-if="desenho" :label="u.assinar.limpar" icon="i-lucide-eraser" color="neutral" variant="outline" size="xs" class="absolute right-2 top-2" @click="limpar" />
            </div>
            <div v-show="modo === 'digitar'" class="flex h-40 items-center justify-center rounded-lg border-2 border-dashed border-accented bg-white">
              <span class="assinatura-cursiva text-4xl text-blue-900">{{ nome }}</span>
            </div>
          </div>

          <div class="flex items-start gap-3 rounded-lg bg-elevated/50 p-3">
            <UCheckbox v-model="aceite" class="mt-0.5" :aria-label="u.assinar.aceite" />
            <p class="text-sm text-toned">
              {{ u.assinar.aceite }}
              <button type="button" class="text-primary underline-offset-2 hover:underline" @click="consentimentoAberto = true">{{ u.assinar.termos }}</button>
              ·
              <button type="button" class="text-primary underline-offset-2 hover:underline" @click="consentimentoAberto = true">{{ u.assinar.privacidade }}</button>
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3">
            <UButton :label="t.geral.voltar" icon="i-lucide-arrow-left" color="neutral" variant="ghost" @click="passo = 'ler'" />
            <span class="flex items-center gap-3">
              <span v-if="!temAssinatura || !aceite" class="text-xs text-muted">{{ u.assinar.falta }}</span>
              <UButton :label="assinando ? u.assinar.assinando : u.assinar.botao" icon="i-lucide-pen-line" size="lg" :loading="assinando" :disabled="!temAssinatura || !aceite" @click="assinar" />
            </span>
          </div>
        </section>

        <!-- Pronto -->
        <section v-else-if="passo === 'pronto'" key="pronto" class="space-y-5 rounded-xl border border-default bg-default p-6 text-center shadow-lg">
          <span class="mx-auto flex size-14 animate-[entrada_.4s_ease-out_both] items-center justify-center rounded-full bg-success/10 text-success"><UIcon name="i-lucide-check" class="size-7" /></span>
          <div>
            <h2 class="text-lg font-semibold text-highlighted">{{ u.pronto.titulo }}</h2>
            <p class="mt-1 text-sm text-muted">{{ u.pronto.texto(quando || dataHoraSeg(HOJE, loc)) }}</p>
            <p class="mt-1 text-sm text-muted">{{ concluido ? u.pronto.copiaJa(p.email) : u.pronto.copia(p.email) }}</p>
          </div>
          <div class="mx-auto max-w-sm rounded-lg border border-default p-4 text-left text-sm">
            <p class="text-xs font-medium uppercase tracking-wide text-muted">{{ u.pronto.comprovante }}</p>
            <p class="mt-1 text-highlighted">{{ e.title }}</p>
            <p class="font-mono text-xs text-muted">{{ e.reference }}</p>
            <template v-if="concluido && e.assinado">
              <p class="mt-2 text-xs text-muted">{{ u.pronto.codigo }}</p>
              <p class="font-mono text-sm text-highlighted">{{ e.assinado.codigo }}</p>
            </template>
          </div>
          <UButton v-if="concluido" :label="u.pronto.baixar" icon="i-lucide-download" color="neutral" variant="outline" />
          <p class="text-xs text-muted">{{ u.pronto.fechar }}</p>
        </section>

        <!-- Recusado -->
        <section v-else-if="passo === 'recusado'" key="recusado" class="rounded-xl border border-default bg-default p-8 text-center shadow-lg">
          <UIcon name="i-lucide-circle-x" class="mx-auto size-10 text-error" />
          <h2 class="mt-3 text-lg font-semibold text-highlighted">{{ u.recusa.feito }}</h2>
          <p class="mt-1 text-sm text-muted">{{ u.recusa.feitoTexto(workspace.nome) }}</p>
        </section>
      </Transition>
    </template>

    <UModal v-model:open="recusaAberta" :title="u.recusa.titulo" :description="u.recusa.texto">
      <template #body>
        <UFormField :label="u.recusa.motivo" required>
          <UTextarea v-model="motivo" :placeholder="u.recusa.placeholder" :rows="3" autofocus class="w-full" />
        </UFormField>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton :label="t.geral.cancelar" color="neutral" variant="ghost" @click="recusaAberta = false" />
          <UButton :label="u.recusa.confirmar" color="error" icon="i-lucide-x" :disabled="!motivo.trim()" @click="recusar" />
        </div>
      </template>
    </UModal>

    <UModal v-model:open="consentimentoAberto" :title="u.consentimento.titulo">
      <template #body>
        <ul class="list-disc space-y-2 pl-5 text-sm text-toned">
          <li v-for="(it, i) in u.consentimento.itens" :key="i">{{ it }}</li>
        </ul>
      </template>
      <template #footer>
        <div class="flex w-full justify-end"><UButton :label="u.consentimento.entendi" @click="consentimentoAberto = false" /></div>
      </template>
    </UModal>
  </div>
</template>

<style scoped>
.assinatura-cursiva { font-family: 'Segoe Script', 'Brush Script MT', 'Snell Roundhand', cursive; }
</style>
