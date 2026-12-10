<script setup lang="ts">
/**
 * O PDF desenhado em HTML: as páginas do documento e, na versão assinada, o certificado de conclusão na última página.
 * É maquete: o texto do contrato é dado do cliente e fica em português; o certificado segue o idioma da tela.
 *
 * `destaque` marca o lugar da assinatura de quem está assinando; `adotada` mostra a assinatura dele depois do clique.
 */
import type { Envelope } from './mocks'
import { dataHoraSeg, hashEmBlocos } from './formato'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  envelope: Envelope
  versao: 'original' | 'assinado'
  destaque?: number
  adotada?: { tipo: 'desenho', src: string } | { tipo: 'texto', nome: string }
}>()

const loc = computed(() => props.t.locale)
const quem = computed(() => props.envelope.participantes.filter(p => p.papel !== 'viewer'))
const assinatura = (id: number) => props.envelope.participantes.find(p => p.id === id)!
const empresa = computed(() => props.envelope.title.split(' · ')[1] ?? 'Contratada')

const clausulas = [
  ['1. Objeto', 'O presente instrumento tem por objeto a prestação dos serviços descritos no Anexo I, nas condições, prazos e valores aqui definidos, pela CONTRATADA à CONTRATANTE.'],
  ['2. Prazo', 'O contrato vigora de 01/01/2027 a 31/12/2027 e pode ser prorrogado por acordo escrito entre as partes, com antecedência mínima de 30 dias.'],
  ['3. Preço e pagamento', 'Pelos serviços, a CONTRATANTE paga à CONTRATADA o valor mensal de R$ 18.400,00, até o 10º dia útil do mês seguinte ao da prestação, mediante nota fiscal.'],
  ['4. Obrigações da CONTRATADA', 'Executar os serviços com pessoal próprio e qualificado, cumprir as normas de segurança do canteiro e manter em dia os encargos trabalhistas e previdenciários.'],
  ['5. Obrigações da CONTRATANTE', 'Fornecer as informações e os acessos necessários, acompanhar a execução e efetuar os pagamentos nos prazos combinados.'],
  ['6. Rescisão', 'Qualquer das partes pode rescindir o contrato mediante aviso prévio de 30 dias. O descumprimento de cláusula autoriza a rescisão imediata.'],
  ['7. Assinatura eletrônica', 'As partes reconhecem a validade da assinatura eletrônica deste instrumento, nos termos da MP 2.200-2/2001, art. 10, § 2º, e da Lei 14.063/2020.'],
]
</script>

<template>
  <div class="space-y-4">
    <!-- Páginas do documento -->
    <article class="mx-auto aspect-[1/1.32] w-full max-w-2xl overflow-hidden rounded-sm bg-white p-[7%] text-[11px] leading-relaxed text-neutral-800 shadow-md ring-1 ring-black/5">
      <p class="text-[10px] uppercase tracking-widest text-neutral-500">{{ envelope.reference }}</p>
      <h3 class="mt-2 text-base font-semibold text-neutral-900">{{ envelope.title.split(' · ')[0] }}</h3>
      <p class="mt-1 text-neutral-600">Vértice Engenharia Ltda. (CONTRATANTE) e {{ empresa }} (CONTRATADA)</p>
      <div class="mt-5 space-y-3">
        <section v-for="c in clausulas.slice(0, 5)" :key="c[0]">
          <h4 class="font-semibold text-neutral-900">{{ c[0] }}</h4>
          <p>{{ c[1] }}</p>
        </section>
      </div>
      <p v-if="versao === 'assinado' && envelope.assinado" class="mt-6 border-t border-neutral-200 pt-2 font-mono text-[9px] text-neutral-500">{{ t.envelope.prova.codigo }}: {{ envelope.assinado.codigo }} · 1/{{ envelope.assinado.paginas }}</p>
    </article>

    <article class="mx-auto aspect-[1/1.32] w-full max-w-2xl overflow-hidden rounded-sm bg-white p-[7%] text-[11px] leading-relaxed text-neutral-800 shadow-md ring-1 ring-black/5">
      <div class="space-y-3">
        <section v-for="c in clausulas.slice(5)" :key="c[0]">
          <h4 class="font-semibold text-neutral-900">{{ c[0] }}</h4>
          <p>{{ c[1] }}</p>
        </section>
      </div>
      <p class="mt-6">São Paulo, na data da última assinatura eletrônica.</p>
      <div class="mt-8 grid grid-cols-2 gap-x-8 gap-y-10">
        <div v-for="p in quem" :key="p.id" class="relative">
          <div
            class="flex h-14 items-end justify-center rounded-md transition-[background-color,box-shadow] duration-300"
            :class="destaque === p.id && !adotada ? 'animate-pulse bg-amber-100 ring-2 ring-amber-400' : destaque === p.id ? 'bg-amber-50' : ''"
          >
            <template v-if="destaque === p.id && adotada">
              <img v-if="adotada.tipo === 'desenho'" :src="adotada.src" alt="" class="h-12 w-auto animate-[entrada_.3s_ease-out_both]">
              <span v-else class="assinatura-cursiva animate-[entrada_.3s_ease-out_both] text-2xl text-blue-900">{{ adotada.nome }}</span>
            </template>
            <span v-else-if="destaque === p.id" class="mb-4 text-[10px] font-medium text-amber-800">{{ t.publico.ler.aqui }}</span>
            <span v-else-if="assinatura(p.id).status === 'signed' && versao === 'assinado'" class="assinatura-cursiva text-2xl text-blue-900">{{ p.nome }}</span>
          </div>
          <div class="border-t border-neutral-400 pt-1">
            <p class="font-medium text-neutral-900">{{ p.nome }}</p>
            <p class="text-neutral-500">{{ t.papeis[p.papel] }}</p>
          </div>
        </div>
      </div>
      <p v-if="versao === 'assinado' && envelope.assinado" class="mt-10 border-t border-neutral-200 pt-2 font-mono text-[9px] text-neutral-500">{{ t.envelope.prova.codigo }}: {{ envelope.assinado.codigo }} · 2/{{ envelope.assinado.paginas }}</p>
    </article>

    <!-- Certificado de conclusão (só no assinado) -->
    <article v-if="versao === 'assinado' && envelope.assinado" class="mx-auto w-full max-w-2xl rounded-sm bg-white p-[7%] text-[11px] leading-relaxed text-neutral-800 shadow-md ring-1 ring-black/5">
      <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
        <h3 class="text-base font-semibold text-neutral-900">{{ t.envelope.prova.certificado }}</h3>
        <span class="flex items-center gap-1 text-[10px] font-medium text-emerald-700"><UIcon name="i-lucide-stamp" class="size-3.5" />{{ t.envelope.prova.selo }}</span>
      </div>
      <dl class="mt-3 grid grid-cols-[9rem_1fr] gap-x-3 gap-y-1">
        <dt class="text-neutral-500">{{ t.envelope.referencia }}</dt><dd>{{ envelope.reference }}</dd>
        <dt class="text-neutral-500">{{ t.envelope.prova.sha256Original }}</dt><dd class="break-all font-mono text-[9px]">{{ hashEmBlocos(envelope.documento.sha256) }}</dd>
        <dt class="text-neutral-500">{{ t.envelope.concluido }}</dt><dd>{{ envelope.completed_at ? dataHoraSeg(envelope.completed_at, loc) : '' }} (UTC-3)</dd>
      </dl>
      <table class="mt-4 w-full text-left">
        <thead class="border-b border-neutral-200 text-[10px] uppercase tracking-wide text-neutral-500">
          <tr><th class="py-1 pr-2">{{ t.novo.colunas.nome }}</th><th class="py-1 pr-2">{{ t.novo.colunas.verificacao }}</th><th class="py-1 pr-2">IP</th><th class="py-1">{{ t.envelope.eventos.signed }}</th></tr>
        </thead>
        <tbody class="divide-y divide-neutral-100">
          <tr v-for="p in quem" :key="p.id">
            <td class="py-1.5 pr-2"><span class="block font-medium text-neutral-900">{{ p.nome }}</span><span class="text-neutral-500">{{ p.email }}<template v-if="p.cpf"> · CPF {{ p.cpf }}</template></span></td>
            <td class="py-1.5 pr-2">{{ p.verificacao.map(v => t.verificacoes[v]!.curto).join(', ') }}</td>
            <td class="py-1.5 pr-2 font-mono text-[10px]">{{ envelope.eventos.find(e => e.tipo === 'signed' && e.participante === p.id)?.ip }}</td>
            <td class="py-1.5 tabular-nums">{{ p.em ? dataHoraSeg(p.em, loc) : '' }}</td>
          </tr>
        </tbody>
      </table>
      <p class="mt-4 font-mono text-[9px] text-neutral-500">{{ t.envelope.prova.codigo }}: {{ envelope.assinado.codigo }} · {{ envelope.assinado.paginas }}/{{ envelope.assinado.paginas }}</p>
    </article>
  </div>
</template>

<style scoped>
.assinatura-cursiva { font-family: 'Segoe Script', 'Brush Script MT', 'Snell Roundhand', cursive; }
</style>
