/**
 * O dado do protótipo "Nó HTTP com arquivo e token com renovação". Fictício, sem API.
 *
 * Estrutura lida no develop e no código em 2026-12-08:
 * - o nó HTTP guarda url, method, headers, queryParams, body, authentication (id da credencial), output_schema e
 *   timeout. `corpo`, `camposJson`, `partes`, `arquivoDoCorpo`, `tipoDoConteudo`, `resposta`, `nomeDoArquivo` e `tiposAceitos` são invenção do
 *   protótipo (a proposta);
 * - a credencial do workspace tem nome, slug, tipo (jwt, basic_auth, api_key) e o valor cifrado. O tipo `renovavel`
 *   e os campos de login são invenção do protótipo;
 * - o arquivo que passa de um nó para outro é um `UploadFile` do SDK reduzido a `id`, `name`, `url` e `mime`, o mesmo
 *   formato da saída `signed_document` do nó de Assinatura.
 *
 * Tribunal, escritório, pessoas, números de processo e endereços são inventados. Os endereços usam os domínios
 * reservados `example.com`, `example.org` e `example.net`.
 */
import { ref } from 'vue'
import type { UploadFile } from '@be-enlighten/enspace-sdk-schemas'

export const workspace = { nome: 'Jurídico Aurora', slug: 'juridico-aurora' }
export const pessoaLogada = { nome: 'Renata Moura', iniciais: 'RM' }
export const fluxo = { id: 2032, nome: 'Certidão do processo' }
/** O "agora" do protótipo, fixo para os horários darem sempre o mesmo resultado. */
export const AGORA = new Date(2026, 11, 8, 14, 20, 0)

export type ArquivoDoWorkspace = Pick<UploadFile, 'id' | 'name' | 'url' | 'mime'>

/* ------------------------------------------------------------------ *
 * Credenciais (Configurações › Integrações › Credenciais)             *
 * ------------------------------------------------------------------ */

/** `renovavel` é a proposta: token obtido por uma chamada de login e renovado sozinho. */
export type TipoDeCredencial = 'jwt' | 'basic_auth' | 'api_key' | 'renovavel'
export type Validade = 'exp' | 'resposta' | 'fixa'

export interface Credencial {
  id: number
  nome: string
  slug: string
  tipo: TipoDeCredencial
  criadaEm: Date
  /** Só no tipo `renovavel` (invenção do protótipo). */
  login?: {
    metodo: 'POST' | 'GET'
    url: string
    corpo: string
    caminhoDoToken: string
    validade: Validade
    caminhoDaValidade: string
    minutos: number
    cabecalho: string
    prefixo: string
  }
  /** Situação do token guardado. Só no tipo `renovavel` (invenção do protótipo). */
  token?: { estado: 'valido' | 'falhou' | 'nunca', ate?: Date, quando?: Date, motivo?: string }
}

const credenciaisIniciais = (): Credencial[] => [
  {
    id: 41, nome: 'API do tribunal', slug: 'api-do-tribunal', tipo: 'renovavel', criadaEm: new Date(2026, 11, 2, 9, 12),
    login: {
      metodo: 'POST', url: 'https://api.tribunal.example.org/auth/login',
      corpo: '{\n  "usuario": "integracao.aurora",\n  "senha": "••••••••••"\n}',
      caminhoDoToken: 'access_token', validade: 'exp', caminhoDaValidade: 'expires_in', minutos: 60,
      cabecalho: 'Authorization', prefixo: 'Bearer',
    },
    token: { estado: 'valido', ate: new Date(2026, 11, 8, 14, 59) },
  },
  {
    id: 38, nome: 'Sistema jurídico', slug: 'sistema-juridico', tipo: 'renovavel', criadaEm: new Date(2026, 10, 21, 16, 40),
    login: {
      metodo: 'POST', url: 'https://sistema-juridico.example.net/api/token',
      corpo: '{\n  "client_id": "aurora",\n  "client_secret": "••••••••••"\n}',
      caminhoDoToken: 'data.token', validade: 'resposta', caminhoDaValidade: 'data.expires_in', minutos: 30,
      cabecalho: 'Authorization', prefixo: 'Bearer',
    },
    token: { estado: 'falhou', quando: new Date(2026, 11, 8, 14, 2), motivo: '401 Unauthorized' },
  },
  { id: 27, nome: 'Gerador de PDF', slug: 'gerador-de-pdf', tipo: 'api_key', criadaEm: new Date(2026, 9, 14, 11, 5) },
  { id: 19, nome: 'Token do portal de publicações (fixo)', slug: 'token-do-portal-de-publicacoes-fixo', tipo: 'jwt', criadaEm: new Date(2026, 7, 30, 8, 47) },
  { id: 11, nome: 'Correspondente em Campinas', slug: 'correspondente-em-campinas', tipo: 'basic_auth', criadaEm: new Date(2026, 5, 3, 17, 22) },
]

export const credenciais = ref<Credencial[]>(credenciaisIniciais())

/* ------------------------------------------------------------------ *
 * Arquivos que o nó HTTP pode enviar                                   *
 * ------------------------------------------------------------------ */

export interface VariavelDeArquivo {
  /** O caminho da variável, como o nó guarda (`{{...}}`). */
  chave: string
  grupo: 'item' | 'nos'
  /** Campo do item ou "<nó> › <saída>". */
  rotulo: string
  exemplo: ArquivoDoWorkspace
}

export const variaveisDeArquivo: VariavelDeArquivo[] = [
  { chave: 'item.peticao_inicial', grupo: 'item', rotulo: 'Petição inicial', exemplo: { id: 90412, name: 'peticao-inicial-0004512-33.pdf', url: '#', mime: 'application/pdf' } },
  { chave: 'item.procuracao', grupo: 'item', rotulo: 'Procuração', exemplo: { id: 90413, name: 'procuracao-assinada.pdf', url: '#', mime: 'application/pdf' } },
  { chave: 'item.documentos_do_cliente', grupo: 'item', rotulo: 'Documentos do cliente', exemplo: { id: 90420, name: 'rg-e-cpf.jpg', url: '#', mime: 'image/jpeg' } },
  { chave: 'nodes.assinatura.signed_document', grupo: 'nos', rotulo: 'Assinar procuração › Documento assinado', exemplo: { id: 90501, name: 'procuracao-assinado.pdf', url: '#', mime: 'application/pdf' } },
  { chave: 'nodes.gerar_minuta.file', grupo: 'nos', rotulo: 'Gerar minuta › Arquivo gerado', exemplo: { id: 90502, name: 'minuta-recurso.docx', url: '#', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' } },
]

/* ------------------------------------------------------------------ *
 * Configuração dos 2 nós HTTP do fluxo                                 *
 * ------------------------------------------------------------------ */

export type Metodo = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS'
/** `json` e `construtor` existem hoje; `formulario` (multipart) e `arquivo` (binário) são a proposta. */
export type ModoDoCorpo = 'json' | 'construtor' | 'formulario' | 'arquivo'
/** Na proposta, o 1º nível do corpo: `json` reúne os modos `json` e `construtor`. */
export type FormatoDoCorpo = 'json' | 'formulario' | 'arquivo'
/** `dados` é o que o nó faz hoje (JSON ou texto); `automatico` e `arquivo` são a proposta. */
export type FormatoDaResposta = 'automatico' | 'dados' | 'arquivo'
export type TipoAceito = 'pdf' | 'imagem' | 'word' | 'qualquer'

export interface Parte { chave: string, tipo: 'texto' | 'arquivo', valor: string }
export interface ChaveValor { chave: string, valor: string }

export interface ConfiguracaoHttp {
  nome: string
  metodo: Metodo
  url: string
  credencial: number | null
  timeout: number
  corpo: ModoDoCorpo
  corpoJson: string
  camposJson: ChaveValor[]
  partes: Parte[]
  arquivoDoCorpo: string | null
  tipoDoConteudo: string
  parametros: ChaveValor[]
  cabecalhos: ChaveValor[]
  resposta: FormatoDaResposta
  nomeDoArquivo: string
  tiposAceitos: TipoAceito[]
}

export type IdDoNoHttp = 'protocolar' | 'certidao'

export const configuracoesIniciais = (): Record<IdDoNoHttp, ConfiguracaoHttp> => ({
  protocolar: {
    nome: 'Protocolar petição',
    metodo: 'POST',
    url: 'https://api.tribunal.example.org/processos/{{nodes.trig.numero_do_processo}}/peticoes',
    credencial: 41,
    timeout: 60000,
    corpo: 'formulario',
    corpoJson: '{\n  "tipo": "peticao_inicial"\n}',
    camposJson: [{ chave: 'tipo', valor: 'peticao_inicial' }, { chave: 'processo', valor: '{{nodes.trig.numero_do_processo}}' }],
    partes: [
      { chave: 'tipo', tipo: 'texto', valor: 'peticao_inicial' },
      { chave: 'arquivo', tipo: 'arquivo', valor: 'item.peticao_inicial' },
      { chave: 'anexo', tipo: 'arquivo', valor: 'item.procuracao' },
    ],
    arquivoDoCorpo: 'item.peticao_inicial',
    tipoDoConteudo: 'application/pdf',
    parametros: [],
    cabecalhos: [{ chave: 'accept', valor: 'application/json' }],
    resposta: 'automatico',
    nomeDoArquivo: '',
    tiposAceitos: ['pdf'],
  },
  certidao: {
    nome: 'Baixar certidão do processo',
    metodo: 'GET',
    url: 'https://api.tribunal.example.org/processos/{{nodes.trig.numero_do_processo}}/certidao',
    credencial: 41,
    timeout: 30000,
    corpo: 'json',
    corpoJson: 'null',
    camposJson: [],
    partes: [],
    arquivoDoCorpo: null,
    tipoDoConteudo: '',
    parametros: [{ chave: 'formato', valor: 'pdf' }],
    cabecalhos: [{ chave: 'accept', valor: 'application/pdf' }],
    resposta: 'arquivo',
    nomeDoArquivo: 'certidao-{{nodes.trig.numero_do_processo}}',
    tiposAceitos: ['pdf'],
  },
})

export const configuracoes = ref<Record<IdDoNoHttp, ConfiguracaoHttp>>(configuracoesIniciais())

/** Como o nó HTTP é hoje no develop: corpo JSON, resposta em dados e credencial com token fixo. */
export const configuracaoDeHoje = (id: IdDoNoHttp): ConfiguracaoHttp => ({
  ...configuracoesIniciais()[id],
  credencial: 19,
  corpo: 'json',
  resposta: 'dados',
  cabecalhos: [{ chave: 'content-type', valor: 'application/json' }, { chave: 'accept', valor: 'application/json' }],
})

/* ------------------------------------------------------------------ *
 * Execução do fluxo                                                    *
 * ------------------------------------------------------------------ */

export const item = { referencia: 'PRO7F2A1C9E0B4D4E86A3C51D0E2B97A', numero: '0004512-33.2026.8.26.0100' }

export type Cenario = 'sucesso' | 'naoEArquivo' | 'acimaDoLimite' | 'falhaNoToken' | 'tokenRecusado'

/** O arquivo que a execução de sucesso guardou no workspace: a saída do nó "Baixar certidão do processo". */
export const certidaoGuardada: ArquivoDoWorkspace & { size: number } = {
  id: 91877,
  name: 'certidao-0004512-33.2026.8.26.0100.pdf',
  url: '#',
  mime: 'application/pdf',
  size: 284_310,
}

export function reiniciarDados() {
  credenciais.value = credenciaisIniciais()
  configuracoes.value = configuracoesIniciais()
}

export const doisDigitos = (n: number) => String(n).padStart(2, '0')
export const horaDe = (d: Date) => `${doisDigitos(d.getHours())}:${doisDigitos(d.getMinutes())}`
export const horaComSegundos = (d: Date) => `${horaDe(d)}:${doisDigitos(d.getSeconds())}`

export function tamanhoLegivel(bytes: number, locale: string) {
  const f = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(n)
  if (bytes >= 1024 * 1024) return `${f(bytes / 1024 / 1024)} MB`
  return `${f(bytes / 1024)} KB`
}

export function slugDe(nome: string) {
  return nome.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
