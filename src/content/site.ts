/**
 * Todos os textos do site. Edite aqui; os componentes só leem.
 * Placeholders a preencher: [SEU E-MAIL], [SEU WHATSAPP], [DATA E LOCAL].
 */

export const site = {
  name: "Ortus",
  title: "Ortus · A luz chega pra todos.",
  description:
    "Software sob medida, SaaS e produtos próprios para empresas de todos os tamanhos. Feito em João Pessoa, onde o dia começa primeiro.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ortustec.com",
  domain: "ortustec.com",
  coordinates: "7°09’S 34°47’W",
  city: "João Pessoa, PB",
  email: "[SEU E-MAIL]",
  whatsapp: "[SEU WHATSAPP]",
} as const;

/** `n`: o número da seção, igual ao rótulo dela na página. */
export const nav = [
  { href: "#fazemos", label: "O que fazemos", n: "02" },
  { href: "#jeito", label: "Como trabalhamos", n: "04" },
  { href: "#antes-do-sol", label: "Antes do Sol", n: "06" },
] as const;

export const cta = {
  talk: "Vamos conversar",
  services: "O que fazemos",
} as const;

export const hero = {
  eyebrow: "7°09’S 34°47’W · Ponta do Seixas, João Pessoa",
  title: "Comece antes.",
  subtitle: "Sua concorrência ainda está na planilha.",
  body: site.description,
  globeLabel: { place: "Ponta do Seixas", line: "O dia começa aqui." },
  stats: {
    sunrise: { label: "Nascer do sol hoje", note: "Na Ponta do Seixas. Antes de todo mundo." },
    now: { label: "Agora em João Pessoa", note: "Durma tranquilo. A gente acorda cedo." },
    audience: {
      label: "Para quem",
      value: "Empresas de todos os tamanhos. Só B2B.",
      note: "Do mercadinho à indústria.",
    },
  },
} as const;

export const manifesto = {
  label: "01 · Manifesto",
  note: "Ortus vem do latim: o nascer do sol.",
  lines: [
    "Tem gente que acha que tecnologia é pra poucos.",
    "A gente acha que é pra quem acorda cedo e quer fazer melhor.",
    "Sem caixa-preta. Sem ninguém deixado pra trás.",
    "Do jeito certo, desde o começo.",
    "Porque todo dia o sol nasce primeiro aqui.",
  ],
  signature: { lead: "Ortus.", slogan: "A luz chega pra todos." },
} as const;

/** `corner`: qual quarto do módulo do núcleo acende (0 = sup. esq., 1 = sup. dir., 2 = inf. esq., 3 = inf. dir.) */
export const services = {
  label: "02 · O que fazemos",
  title: "Software do jeito certo.",
  intro: "A solidez de um grande sistema de gestão, com a proximidade de quem atende pelo nome.",
  items: [
    {
      n: "01",
      title: "Software sob medida.",
      body: "Um sistema feito para o jeito que a sua empresa trabalha. Seu estoque sai da planilha e vai para um sistema que avisa quando falta produto.",
      corner: 0,
    },
    {
      n: "02",
      title: "Software como serviço.",
      body: "Sistemas prontos, que você usa pelo navegador. O sistema cresce junto com a sua empresa.",
      corner: 1,
    },
    {
      n: "03",
      title: "Produtos próprios ou sob demanda.",
      body: "Ferramentas para problemas que muita empresa tem. Quando o seu problema é só seu, a gente constrói junto.",
      corner: 3,
    },
  ],
} as const;

export type StockStatus = "ok" | "buy" | "out";

export const dawn = {
  label: "03 · Da planilha ao sistema",
  title: "Sinta o dia clarear.",
  subtitle: "O que era planilha confusa agora é um sistema simples.",
  sheet: {
    title: "Estoque de hoje.",
    updated: "Atualizado agora",
    columns: ["Produto", "Em estoque", "Situação"],
    rows: [
      { product: "Café torrado 500 g", qty: 42, status: "ok" },
      { product: "Filtro de papel", qty: 3, status: "buy" },
      { product: "Açúcar demerara", qty: 18, status: "ok" },
      { product: "Copo 300 ml", qty: 0, status: "out" },
    ] satisfies { product: string; qty: number; status: StockStatus }[],
    statusLabel: {
      ok: { icon: "✓", text: "Em dia" },
      buy: { icon: "▲", text: "Comprar" },
      out: { icon: "■", text: "Faltou" },
    } satisfies Record<StockStatus, { icon: string; text: string }>,
    note: "O sistema avisa quando falta produto.",
  },
} as const;

export const howWeWork = {
  label: "04 · Como trabalhamos",
  title: "Feito com você.",
  intro: "A gente escuta antes de escrever a primeira linha de código. Do nascer ao pôr do sol.",
  steps: [
    {
      label: "01 · Escuta",
      title: "“Me mostra como vocês fazem isso hoje?”",
      body: "Reunião, visita técnica ou consultoria. Olho no olho, antes de qualquer proposta.",
    },
    {
      label: "02 · Proposta",
      title: "Escopo, prazo e valor.",
      body: "Sem letra miúda. Você sabe o que vai receber, quando e quanto custa.",
    },
    {
      label: "03 · Construção",
      title: "Do jeito certo, desde o começo.",
      body: "Qualidade, segurança e organização. E você fala com quem faz.",
    },
    {
      label: "04 · Acompanhamento",
      title: "Mandou mensagem, tem resposta.",
      body: "Sempre com o próximo passo e o prazo. Nunca “em breve”.",
    },
  ],
} as const;

export const promises = {
  label: "O que a gente promete",
  items: [
    "Mandou mensagem, tem resposta.",
    "Você fala com quem faz.",
    "Durma tranquilo. A gente acorda cedo.",
  ],
} as const;

export type PillarIcon = "luz" | "gente" | "reto" | "nascer";

export const pillars = {
  label: "05 · Quatro pilares",
  title: "Gente antes de código.",
  intro: "Cada pilar mora numa parte do símbolo: os raios, o núcleo, o ângulo reto e os quatro sóis juntos.",
  items: [
    {
      icon: "luz",
      part: "Os raios",
      name: "Luz",
      title: "Nada fica no escuro.",
      body: "Transparência. Cliente nunca fica sem retorno.",
    },
    {
      icon: "gente",
      part: "Núcleo com núcleo",
      name: "Gente",
      title: "Gente antes de código.",
      body: "Valorização de clientes e de colaboradores. Respeito.",
    },
    {
      icon: "reto",
      part: "O ângulo reto",
      name: "Reto",
      title: "Do jeito certo, desde o começo.",
      body: "Qualidade. Segurança. Organização interna e externa.",
    },
    {
      icon: "nascer",
      part: "O núcleo",
      name: "Nascer",
      title: "Sempre começar algo novo.",
      body: "Valorização da inovação.",
    },
  ] satisfies { icon: PillarIcon; part: string; name: string; title: string; body: string }[],
} as const;

export const antesDoSol = {
  label: "06 · Comunidade",
  title: "Antes do Sol.",
  subtitle: "Um café cedo, uma vez por mês, com clientes e devs em João Pessoa.",
  body: "Sem palestra de vendas. A gente conversa sobre o que está dando certo, o que travou e o que vem por aí. Antes do sol, o café.",
  cta: "Quero um lugar na mesa",
  next: "Próximo encontro: [DATA E LOCAL]",
  graphicLabel: "Sol inteiro: quatro símbolos Orto, núcleo com núcleo",
} as const;

export const contact = {
  label: "07 · Contato",
  title: "Vamos conversar.",
  subtitle: "Mandou mensagem, tem resposta. Com o próximo passo e o prazo.",
  channels: [
    { label: "E-mail", value: site.email },
    { label: "WhatsApp", value: site.whatsapp },
    { label: "Onde", value: "João Pessoa, PB" },
  ],
  form: {
    name: "Seu nome",
    company: "Empresa",
    contact: "E-mail ou WhatsApp",
    need: "O que vocês precisam?",
    today: "Me mostra como vocês fazem isso hoje?",
    submit: "Agende uma visita técnica",
    submitting: "Enviando…",
    aside: "Você fala com quem faz.",
  },
  needs: ["Software sob medida", "Software como serviço", "Um produto", "Ainda não sei"],
  errors: {
    name: "Diz pra gente como você se chama.",
    contact: "Deixa um e-mail ou um WhatsApp com DDD pra gente responder.",
    need: "Escolhe uma das opções.",
    tooLong: "Esse texto passou do tamanho. Resume um pouco?",
    generic: "Desse jeito não deu. Confere os campos marcados.",
  },
  success: {
    label: "✓ Recebido",
    title: "Recebemos.",
    body: "A gente vê com o time e te responde com o próximo passo e o prazo. Sobre:",
  },
} as const;

export const footer = {
  slogan: "A luz chega pra todos.",
  navLabel: "Navegação",
  links: [...nav, { href: "#contato", label: "Contato" }],
  contactLabel: "Fale com a gente",
  year: 2026,
  backToTop: "Voltar ao nascer ↑",
} as const;
