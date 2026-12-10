/* =====================================================================
   XTRADA+ — CONFIGURAÇÃO CENTRAL
   Altere APENAS este arquivo para trocar links, produtos e respostas.
   Qualquer valor vazio ou que contenha "INSERIR" é tratado como
   "link não configurado": o botão não navega e mostra um aviso.
   ===================================================================== */

const LINKS = {
  cursoPrimeiroCliente: "https://pay.kiwify.com.br/YM11dbd",
  guiaRendaExtra: "INSERIR_LINK_CHECKOUT_GUIA_RENDA_EXTRA",
  buscadorLeads: "https://pay.hotmart.com/L108875599S",
  comboAutomacoes: "https://pay.hotmart.com/K108875680T",
  fabricaConteudo: "https://pay.hotmart.com/C108875643G",
  recepcionistaIa: "https://pay.hotmart.com/C108875665F",
  instagram: "https://www.instagram.com/xtrada.inc/",
  tiktok: "https://www.tiktok.com/@xtradax",
  politicaPrivacidade: "INSERIR_LINK_POLITICA_PRIVACIDADE",
  termosUso: "INSERIR_LINK_TERMOS_USO"
};

/* Para adicionar um produto, copie um bloco abaixo e ajuste os campos.
   - linkKey: nome da chave em LINKS com o checkout do produto.
   - billing: texto exibido abaixo do preço (deixe "" para ocultar).
   - features: lista de itens (deixe [] para ocultar).
   - featured: true destaca o card. */
const PRODUCTS = [
  {
    id: "buscador-leads-ia",
    type: "Automação n8n",
    name: "Buscador de Leads com IA",
    description:
      "Encontre empresas locais no Google Maps, use IA para identificar leads que combinam com sua oferta e gerar rascunhos de e-mails personalizados.",
    image: "assets/buscador-de-leads-ia.webp",
    price: "9,99",
    billing: "Pagamento único",
    cta: "Ver na Hotmart",
    linkKey: "buscadorLeads",
    featured: false
  },
  {
    id: "combo-automacoes-ia",
    type: "Combo · 3 automações n8n",
    name: "Combo Automações com IA (3 automações)",
    description:
      "Reúne três automações: Buscador de Leads com IA, Fábrica de Conteúdo com IA e Recepcionista com IA.",
    image: "assets/combo-automacoes-ia.webp",
    price: "27,99",
    billing: "Pagamento único",
    cta: "Ver na Hotmart",
    linkKey: "comboAutomacoes",
    featured: false
  },
  {
    id: "fabrica-conteudo-ia",
    type: "Automação n8n",
    name: "Fábrica de Conteúdo com IA",
    description:
      "Transforme um artigo, post de blog ou transcrição de vídeo em rascunhos de carrossel, Reels ou TikTok, LinkedIn e X.",
    image: "assets/fabrica-de-conteudo-ia.webp",
    price: "9,99",
    billing: "Pagamento único",
    cta: "Ver na Hotmart",
    linkKey: "fabricaConteudo",
    featured: false
  },
  {
    id: "recepcionista-ia",
    type: "Automação n8n",
    name: "Recepcionista com IA",
    description:
      "Atenda mensagens no WhatsApp e Instagram, colete pedidos de agendamento e encaminhe conversas para atendimento humano quando necessário.",
    image: "assets/recepcionista-ia.webp",
    price: "9,99",
    billing: "Pagamento único",
    cta: "Ver na Hotmart",
    linkKey: "recepcionistaIa",
    featured: false
  },
  {
    id: "primeiro-cliente-ia",
    type: "Curso",
    name: "Primeiro Cliente com IA",
    description:
      "Aprenda a utilizar inteligência artificial para criar conteúdos de Instagram para pequenos negócios, como padarias, salões, pet shops e barbearias. Conheça o processo de criação de conteúdo e aprenda a buscar seu primeiro cliente.",
    features: [
      "8 aulas curtas",
      "Conteúdo prático",
      "Aplicação em pequenos negócios",
      "Garantia informada de 7 dias"
    ],
    price: "9,99",
    billing: "Pagamento único",
    cta: "Quero conhecer o curso",
    linkKey: "cursoPrimeiroCliente",
    featured: true
  },
  {
    id: "renda-extra-organizacao",
    type: "Guia digital",
    name: "Renda Extra + Organização Financeira",
    description:
      "Um guia digital voltado para quem deseja desenvolver uma visão mais organizada sobre renda extra e organização financeira.",
    features: [],
    priceLabel: "Em breve",
    cta: "Em breve",
    linkKey: "guiaRendaExtra",
    featured: false
  }
];

/* Respostas do FAQ. Textos que começam com "[PREENCHER" aparecem
   destacados na página até serem substituídos pela informação real. */
const FAQ = [
  {
    q: "Preciso saber programar?",
    a: "Não. Os conteúdos da Xtrada+ são pensados para quem está começando e focam no uso prático de ferramentas digitais e inteligência artificial."
  },
  {
    q: "Os cursos são indicados para iniciantes?",
    a: "Sim. A proposta da Xtrada+ é tornar a tecnologia acessível, com conteúdos voltados para quem está dando os primeiros passos no universo digital."
  },
  {
    q: "Como recebo acesso após a compra?",
    a: "No curso Primeiro Cliente com IA, logo depois da confirmação do pagamento você recebe o acesso por e-mail, e o conteúdo fica liberado na área de membros da Kiwify. [PREENCHER: como é a entrega do guia Renda Extra + Organização Financeira.]"
  },
  {
    q: "Qual é a forma de pagamento?",
    a: "O pagamento é feito no checkout externo de cada produto. O curso Primeiro Cliente com IA custa R$ 9,99 em pagamento único. [PREENCHER: formas de pagamento habilitadas no checkout — Pix, cartão, boleto, parcelamento.]"
  },
  {
    q: "Posso estudar pelo celular?",
    a: "[PREENCHER: confirme se a plataforma/arquivos podem ser acessados pelo celular.]"
  },
  {
    q: "Como funciona a garantia do curso Primeiro Cliente com IA?",
    a: "O curso Primeiro Cliente com IA tem garantia de 7 dias. Se achar que não é para você, peça o reembolso pela própria Kiwify em até 7 dias e receba 100% do valor de volta, sem precisar explicar."
  }
];
