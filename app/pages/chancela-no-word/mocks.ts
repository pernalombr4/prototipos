/**
 * O dado do protótipo "Chancela no plugin do Word". Fictício, tipado pelo SDK onde o SDK tem o tipo, sem API.
 *
 * O que vem do produto (develop e código, 2026-12-05):
 * - o membro guarda a chancela em `Member.custom_seal` (upload) e o tamanho em `seal_configuration`
 *   (`size_type` automatic ou personalized, `width` e `height` de 1 a 80), em Gestão de Membros › membro › Chancela;
 * - o botão Chancela do membro só aparece com "Habilitar carimbo personalizado em documentos" ligado em
 *   Configurações › Sistema (`enable_stamp_custom`);
 * - o item tem `reference` e `data` (os campos da categoria); o campo de anexos recebe uploads.
 *
 * PROPOSTA do no-de-documentos (rodada 10, 2026-12-07): a imagem da chancela do membro passa a morar no cadastro de
 * chancelas, em Configurações › Chancelas, junto das chancelas do workspace. O botão Chancela do modal do membro não
 * muda na tela e grava no mesmo cadastro; o tamanho continua definido nele.
 *
 * O que é PROPOSTA (não existe no schema): `ConfiguracaoDaChancela`, o vínculo do documento do Word com o item e o
 * resultado do salvamento. Empresas, pessoas e números são inventados.
 */
import type { Item, Member } from '@be-enlighten/enspace-sdk-schemas'

export const workspace = { nome: 'Jurídico Aurora', slug: 'juridico-aurora' }

/* ------------------------------------------------------------------ *
 * Quem está no plugin                                                 *
 * ------------------------------------------------------------------ */

/** Tamanho guardado em Gestão de Membros para a chancela do membro. */
export interface ConfiguracaoDoTamanho {
  size_type: 'automatic' | 'personalized'
  width?: number
  height?: number
}

/** O membro com a chancela da Gestão de Membros. `custom_seal` nulo = sem chancela cadastrada. */
export type Pessoa = Pick<Member, 'id' | 'custom_seal'> & {
  nome: string
  iniciais: string
  /** `seal_configuration` vem do modelo group-members; o schema público do SDK ainda não expõe. */
  seal_configuration: ConfiguracaoDoTamanho | null
}

export const pessoas: Pessoa[] = [
  { id: 7, nome: 'Rafaela Montes', iniciais: 'RM', custom_seal: 901, seal_configuration: { size_type: 'automatic' } },
  { id: 9, nome: 'Otávio Prado', iniciais: 'OP', custom_seal: null, seal_configuration: null },
]

/* ------------------------------------------------------------------ *
 * Os itens onde o PDF pode ser salvo                                  *
 * ------------------------------------------------------------------ */

export interface CampoDeAnexo { slug: string, nome: string }

export interface Categoria { slug: string, nome: string, campos: CampoDeAnexo[] }

export const categorias: Categoria[] = [
  {
    slug: 'contratos',
    nome: 'Contratos',
    campos: [
      { slug: 'contrato_chancelado', nome: 'Contrato chancelado' },
      { slug: 'documentos_anexos', nome: 'Documentos anexos' },
    ],
  },
  {
    slug: 'aditivos',
    nome: 'Aditivos',
    campos: [
      { slug: 'aditivo_assinado', nome: 'Aditivo assinado' },
      { slug: 'anexos', nome: 'Anexos' },
    ],
  },
  {
    slug: 'procuracoes',
    nome: 'Procurações',
    campos: [{ slug: 'procuracao', nome: 'Procuração' }],
  },
]

/** O item como a busca do painel devolve: o schema do SDK mais a categoria e o título lidos de `data`. */
export type ItemDaBusca = Pick<Item, 'id' | 'reference'> & { titulo: string, categoria: string }

const clientes = [
  'Aurora Logística Ltda.', 'Vale do Cedro Agropecuária S.A.', 'Construtora Pedra Azul Ltda.', 'Farmácias Bem Viver S.A.',
  'Transportes Rio Claro Ltda.', 'Instituto Educacional Horizonte', 'Metalúrgica Serra Alta Ltda.', 'Clínica Santa Helena Ltda.',
  'Café Três Montanhas Comércio e Exportação Ltda.', 'Rede de Supermercados Bom Preço', 'Hotel Mirante do Sol Ltda.',
  'Tecelagem Fio de Ouro S.A.', 'Laboratório Vida Plena Ltda.', 'Energia Verde Geração Distribuída Ltda.',
]

const objetos = ['Prestação de serviços', 'Fornecimento', 'Locação de equipamentos', 'Confidencialidade', 'Consultoria']

/** 120 itens: o volume de um workspace jurídico pequeno. A busca é a navegação. */
export const itens: ItemDaBusca[] = Array.from({ length: 120 }, (_, i) => {
  const categoria = i % 9 === 4 ? 'aditivos' : i % 13 === 7 ? 'procuracoes' : 'contratos'
  const prefixo = categoria === 'aditivos' ? 'ADT' : categoria === 'procuracoes' ? 'PRC' : 'CTR'
  const cliente = clientes[i % clientes.length]!
  const titulo = categoria === 'procuracoes' ? `Procuração ad judicia · ${cliente}` : `${objetos[i % objetos.length]} · ${cliente}`
  return { id: 3000 + i, reference: `${prefixo}-${String(201 - i).padStart(4, '0')}`, titulo, categoria }
})

/** O item que o documento aberto já conhece (veio do template do item). */
export const itemDoDocumento = itens.find(i => i.reference === 'CTR-0201')!

/* ------------------------------------------------------------------ *
 * O documento aberto no Word                                          *
 * ------------------------------------------------------------------ */

export const documento = {
  nome: 'Contrato de prestação de serviços',
  extensao: 'docx',
  paginas: [
    {
      titulo: 'CONTRATO DE PRESTAÇÃO DE SERVIÇOS',
      paragrafos: [
        'CONTRATANTE: Aurora Logística Ltda., pessoa jurídica de direito privado, doravante denominada CONTRATANTE.',
        'CONTRATADA: Jurídico Aurora Serviços Empresariais Ltda., doravante denominada CONTRATADA.',
        'CLÁUSULA 1. OBJETO. O presente contrato tem por objeto a consultoria em roteirização de frota, conforme a proposta comercial anexa.',
        'CLÁUSULA 2. PREÇO. Pelos serviços, a CONTRATANTE pagará o valor total de R$ 184.500,00, em 12 parcelas mensais iguais.',
        'CLÁUSULA 3. VIGÊNCIA. Este contrato vigora por 12 meses a partir da assinatura, renovável por igual período mediante termo aditivo.',
      ],
    },
    {
      titulo: '',
      paragrafos: [
        'CLÁUSULA 4. OBRIGAÇÕES DA CONTRATADA. Executar os serviços com zelo e técnica, manter equipe qualificada e entregar os relatórios mensais até o 5º dia útil.',
        'CLÁUSULA 5. OBRIGAÇÕES DA CONTRATANTE. Fornecer as informações de rotas, veículos e horários e efetuar os pagamentos nas datas acordadas.',
        'CLÁUSULA 6. CONFIDENCIALIDADE. As partes manterão sigilo sobre as informações trocadas durante a execução deste contrato e por 5 anos após o término.',
        'CLÁUSULA 7. RESCISÃO. Qualquer das partes poderá rescindir este contrato com aviso prévio de 30 dias, sem multa.',
      ],
    },
    {
      titulo: '',
      paragrafos: [
        'CLÁUSULA 8. FORO. Fica eleito o foro da comarca de Belo Horizonte para dirimir questões oriundas deste contrato.',
        'E, por estarem justas e contratadas, as partes assinam o presente instrumento em 2 vias de igual teor.',
        'Belo Horizonte, 5 de dezembro de 2026.',
      ],
    },
  ],
}

/* ------------------------------------------------------------------ *
 * A configuração da chancela no plugin (PROPOSTA)                     *
 * ------------------------------------------------------------------ */

/** Os mesmos valores do nó de Assinatura eletrônica e do nó Gerar documento (S931). */
export type TipoDeChancela = 'user' | 'workspace'
/** Rodada 5: as mesmas opções de Páginas do nó Gerar documento (rodada 9 do `no-de-documentos`). */
export type PaginasDaChancela = 'all' | 'last'

/**
 * PROPOSTA (rodada 9 do `no-de-documentos`): o cadastro de chancelas do workspace, em Configurações › Chancelas. O
 * plugin lê a lista e guarda o `id`; trocar a imagem no cadastro muda o que o plugin aplica. Cópia dos 4 exemplos de
 * lá, sem o número de fluxos.
 */
export interface ChancelaDoWorkspace {
  id: number
  nome: string
  descricao: string
  /** Imagem enviada no cadastro; nulo = o carimbo desenhado do protótipo. */
  url: string | null
}

export const chancelasDoWorkspace: ChancelaDoWorkspace[] = [
  { id: 1, nome: 'Jurídico Aurora', descricao: 'Chancela da matriz.', url: null },
  { id: 2, nome: 'Filial Buenos Aires', descricao: 'Advogada responsável: Lucía Ferreyra.', url: null },
  { id: 3, nome: 'Filial Bogotá', descricao: 'Advogado responsável: Andrés Galeano.', url: null },
  { id: 4, nome: 'Diretoria financeira', descricao: 'Para relatórios e demonstrativos.', url: null },
]

export function chancelaPorId(id: number | undefined) {
  return chancelasDoWorkspace.find(c => c.id === id) ?? null
}
export type Canto = 'top_left' | 'top_center' | 'top_right' | 'bottom_left' | 'bottom_center' | 'bottom_right'
export type Formato = 'pdf' | 'docx'

export interface ConfiguracaoDaChancela {
  formato: Formato
  /** Em "Salvar no item": liga a chancela no PDF. O mesmo `has_seal` da tarefa Gerar documento e do nó de Assinatura eletrônica. */
  comChancela: boolean
  /** Em "Chancelar": onde a chancela entra. `word`: cabeçalho ou rodapé do documento aberto (Office.js); `pdf`: cópia em PDF. */
  ondeAplicar: 'word' | 'pdf'
  /** Em "Chancelar": salvar o arquivo chancelado num item é opcional. */
  salvar: boolean
  tipo: TipoDeChancela
  /** A chancela do cadastro do workspace, quando o tipo é `workspace`. */
  chancela: number | undefined
  paginas: PaginasDaChancela
  posicao: Canto
  tamanho: ConfiguracaoDoTamanho
  /** Onde o arquivo é salvo. */
  item: number | undefined
  campo: string | undefined
  nomeDoArquivo: string
}

export function configuracaoInicial(): ConfiguracaoDaChancela {
  return {
    formato: 'pdf',
    comChancela: true,
    ondeAplicar: 'word',
    salvar: false,
    tipo: 'user',
    chancela: 1,
    paginas: 'all',
    posicao: 'bottom_right',
    tamanho: { size_type: 'automatic' },
    item: itemDoDocumento.id,
    campo: 'contrato_chancelado',
    nomeDoArquivo: documento.nome,
  }
}

/** O "agora" do protótipo, fixo para o resultado dar sempre o mesmo texto. */
export const AGORA = new Date(2026, 11, 5, 15, 42)
