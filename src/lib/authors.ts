export const AUTHOR_SLUGS = ["nicholas"] as const;

export type AuthorSlug = (typeof AUTHOR_SLUGS)[number];

export function isAuthorSlug(value: string): value is AuthorSlug {
  return (AUTHOR_SLUGS as readonly string[]).includes(value);
}

export type AuthorProfile = {
  slug: AuthorSlug;
  name: string;
  role: string;
  href: string;
  avatar: string;
  avatarAlt: string;
  shortBio: string;
  bio: string;
  longBio: string[];
  beats: string[];
};

export const AUTHORS: Record<AuthorSlug, AuthorProfile> = {
  nicholas: {
    slug: "nicholas",
    name: "Nicholas Nishimura",
    role: "Fundador e editor do The Zero",
    href: "/autores/nicholas",
    avatar: "/brand/authors/nicholas.svg",
    avatarAlt:
      "Iniciais NH em um círculo, placeholder do autor Nicholas Nishimura",
    shortBio:
      "Nicholas Nishimura, fundador e editor do The Zero. Ver perfil",
    bio: "Nicholas Nishimura é fundador e editor do The Zero, em São Paulo–SP. Assina todas as matérias do site e faz a revisão editorial de cada texto antes de publicar. Contato: hello@thezero.com.br.",
    longBio: [
      "Nicholas Nishimura fundou o The Zero em São Paulo–SP para responder a pergunta que vem antes de qualquer compra de tecnologia no Brasil: vale o preço daqui, com imposto, garantia e loja brasileira na conta?",
      "Como fundador e editor, Nicholas escolhe as pautas, define o ângulo de cada texto, confere números, datas e citações na fonte primária e assina o que vai ao ar. Nenhuma matéria é publicada sem essa revisão. Quando há erro, a correção entra no próprio texto, com a data de atualização no topo.",
      "A cobertura gira em torno de hardware de PC (placas de vídeo, SSD, processadores), celulares, consoles e portáteis de jogo, e aplicativos e serviços de IA do dia a dia. Guias de compra e comparativos seguem o método descrito em Como avaliamos; notícias seguem a Política editorial.",
      "O ponto de partida de cada texto é o leitor brasileiro. Um lançamento global só vira matéria quando dá para dizer o que ele significa aqui: se chega ao país, quanto custa em reais, se tem garantia local e quais alternativas existem na mesma faixa de preço. Quando um produto não é vendido oficialmente no Brasil, o texto explica as condições de importação, os impostos e os riscos de garantia.",
      "Nos guias de compra e comparativos, a pergunta central é para quem o produto faz sentido, com base na ficha oficial, no preço praticado no Brasil e na documentação do fabricante. Na série Vale a pena?, o texto abre com uma recomendação — comprar, esperar ou pular — seguida de prós, contras e do perfil de quem deve considerar a compra. Preços citados vêm da loja, com a data da consulta, porque a etiqueta muda rápido.",
      "A independência é regra da casa. Fabricantes e assessorias podem sugerir pautas, mas não revisam textos nem influenciam vereditos. Quando um produto é emprestado ou enviado por uma marca, a matéria informa. Links de afiliado, quando existem, são sinalizados e não alteram a recomendação.",
      "O trabalho editorial segue um roteiro simples. Primeiro, a fonte primária: comunicado, documentação, página da loja ou decisão oficial. Depois, a checagem de números, datas, nomes e preços. Por fim, a leitura para o Brasil, com opinião declarada como opinião. Guias e tutoriais trazem o passo a passo e avisam quando um caminho depende de versão de sistema, região ou plano pago. Comparativos colocam os produtos no mesmo patamar de configuração e de data de preço, para a comparação ser justa.",
      "Correções são bem-vindas. Se um fato, número ou crédito estiver errado, basta escrever para a redação; o trecho é corrigido no próprio texto e a data de atualização aparece no topo da matéria. Esse cuidado vale para notícia rápida e para guia evergreen, que volta a ser revisado quando preço, lista de aparelhos ou procedimento mudam de verdade.",
      "Para pautas, correções, dúvidas ou propostas de parceria, o contato é hello@thezero.com.br ou a página de Contato. O The Zero também publica nas redes: Instagram e Threads @hello.the.zero, YouTube @TheZero_Media e X @hello_the_zero.",
    ],
    beats: ["Placas de vídeo e hardware de PC", "Celulares e preço no Brasil", "Consoles e portáteis de jogo", "Aplicativos e segurança digital"],
  },
};

export function getAuthorBySlug(slug?: string): AuthorProfile | undefined {
  if (!slug || !isAuthorSlug(slug)) return undefined;
  return AUTHORS[slug];
}

export function getAuthorByName(name: string): AuthorProfile | undefined {
  const trimmed = name.trim();
  return Object.values(AUTHORS).find((author) => author.name === trimmed);
}

export function resolveAuthor(slugOrName?: string): AuthorProfile | undefined {
  if (!slugOrName) return undefined;
  return getAuthorBySlug(slugOrName) ?? getAuthorByName(slugOrName);
}
