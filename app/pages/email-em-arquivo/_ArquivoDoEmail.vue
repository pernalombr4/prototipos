<script setup lang="ts">
/**
 * PROPOSTA: o arquivo que o ENSPACE gera do e-mail enviado. É o mesmo pela tela e pelo Spaceflow.
 *
 * Ordem do conteúdo, de cima para baixo:
 *  1. faixa de identificação (o que é o documento e o workspace);
 *  2. cabeçalho: De, Para, Cc, Responder para, data com fuso, Assunto, Status (e o motivo, quando deu erro) e o item;
 *     Cco fica fora (decisão da redatora em 2026-12-08);
 *  3. o e-mail como foi enviado: no layout Enspace, o corpo dentro da moldura; no Sem Layout, só o corpo; no modelo do
 *     SendGrid, o conteúdo guardado no ENSPACE;
 *  4. lista de anexos com nome e tamanho;
 *  5. rodapé: quem gerou, quando, o número do e-mail e, no PDF, a página.
 *
 * A prévia segue o tema do protótipo; o arquivo real é sempre claro. A moldura do layout Enspace é aproximada: o HTML
 * real vem do modelo padrão do back.
 */
import type { EmailEnviado, Formato } from './mocks'
import { paginasDo, tamanhoLegivel } from './mocks'
import type { Textos } from './textos'

const props = defineProps<{
  t: Textos
  email: EmailEnviado
  formato: Formato
  workspace: string
  /** Quem gerou: a pessoa (pela tela) ou o fluxo (pelo nó). */
  geradoPor: string
  geradoEm: Date
}>()

const quando = (d: Date) => new Intl.DateTimeFormat(props.t.locale, { dateStyle: 'short', timeStyle: 'short' }).format(d)

const linhas = computed(() => {
  const a = props.t.arquivo
  const e = props.email
  const l: { rotulo: string, valor: string, destaque?: 'status' | 'erro' }[] = [
    { rotulo: a.de, valor: e.sender },
    { rotulo: a.para, valor: (e.email_list.length ? e.email_list : [e.recipient ?? '']).join(', ') },
  ]
  if (e.cc.length) l.push({ rotulo: a.cc, valor: e.cc.join(', ') })
  if (e.reply_list.length) l.push({ rotulo: a.responder, valor: e.reply_list.join(', ') })
  l.push(
    { rotulo: a.data, valor: `${quando(e.created_at)} (${a.fuso})` },
    { rotulo: a.assunto, valor: e.subject },
    { rotulo: a.status, valor: props.t.enviados.status[e.status]!, destaque: 'status' },
  )
  if (e.status === 'error' && e.erro) l.push({ rotulo: a.motivo, valor: e.erro, destaque: 'erro' })
  if (e.item_reference) l.push({ rotulo: a.item, valor: e.item_reference })
  return l
})

/** A cor do status vai no ponto; o texto fica escuro, porque verde e vermelho do tema não passam de 4,5:1 em letra pequena. */
const corDoStatus = computed(() => ({ sent: 'bg-success', error: 'bg-error', cancel: 'bg-(--ui-text-muted)', send: 'bg-warning', processing: 'bg-warning' })[props.email.status])
const paginas = computed(() => paginasDo(props.email))
</script>

<template>
  <article
    class="mx-auto flex w-full flex-col bg-default text-default shadow-md ring-1 ring-default"
    :class="formato === 'pdf' ? 'aspect-[1/1.414] max-w-[34rem] overflow-hidden rounded-sm' : 'max-w-[34rem] rounded-md'"
    :aria-label="t.arquivo.titulo"
  >
    <div class="flex flex-1 flex-col gap-4 px-8 pb-5 pt-7 text-[11px] leading-relaxed">
      <!-- 1. Faixa de identificação -->
      <header class="flex items-center justify-between gap-3 border-b border-default pb-3">
        <span class="flex items-center gap-2 font-semibold text-highlighted">
          <UIcon name="i-lucide-mail-check" class="size-4 text-primary" />
          {{ t.arquivo.titulo }}
        </span>
        <span class="truncate text-muted">{{ workspace }}</span>
      </header>

      <!-- 2. Cabeçalho -->
      <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <template v-for="l in linhas" :key="l.rotulo">
          <dt class="font-medium text-muted">{{ l.rotulo }}</dt>
          <dd
            class="min-w-0 break-words"
            :class="l.destaque === 'status' ? 'flex items-center gap-1.5 font-semibold text-highlighted' : 'text-highlighted'"
          ><span v-if="l.destaque === 'status'" class="size-2 shrink-0 rounded-full" :class="corDoStatus" />{{ l.valor }}</dd>
        </template>
      </dl>

      <!-- 3. O e-mail como foi enviado -->
      <section class="overflow-hidden rounded border border-default">
        <div v-if="email.type === 3" class="flex items-center gap-2 bg-primary px-4 py-2 text-xl font-bold uppercase tracking-[0.2em] text-inverted">
          ENSPACE
        </div>
        <!-- eslint-disable-next-line vue/no-v-html -- HTML fictício do mocks.ts -->
        <div class="space-y-2 px-4 py-3 text-highlighted [&_p]:m-0" v-html="email.body" />
        <p v-if="email.type === 3" class="border-t border-default bg-elevated px-4 py-2 text-[10px] text-toned">{{ t.arquivo.layoutRodape }}</p>
      </section>

      <!-- 4. Anexos -->
      <section>
        <h4 class="mb-1 font-semibold text-highlighted">{{ t.arquivo.anexos(email.attachments.length) }}</h4>
        <p v-if="!email.attachments.length" class="text-muted">{{ t.arquivo.semAnexos }}</p>
        <ul v-else class="space-y-0.5">
          <li v-for="a in email.attachments" :key="a.id" class="flex items-center gap-2">
            <UIcon name="i-lucide-paperclip" class="size-3 shrink-0 text-muted" />
            <span class="min-w-0 flex-1 truncate">{{ a.name }}</span>
            <span class="shrink-0 text-muted">{{ tamanhoLegivel(a.size, t.locale) }}</span>
          </li>
        </ul>
      </section>

      <!-- 5. Rodapé -->
      <footer class="mt-auto flex items-end justify-between gap-4 border-t border-default pt-2 text-[9px] text-muted">
        <span>{{ t.arquivo.rodape(quando(geradoEm), geradoPor, email.id) }}</span>
        <span v-if="formato === 'pdf'" class="shrink-0">{{ t.arquivo.pagina(1, paginas) }}</span>
      </footer>
    </div>
  </article>
</template>
