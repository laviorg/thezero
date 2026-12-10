import { Wordmark } from "@/components/brand/logo";
import { PageShell } from "@/components/layout/page-shell";
import { AboutPageJsonLd } from "@/components/news/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { ABOUT_DESCRIPTION, ABOUT_TITLE } from "@/lib/titles";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = buildPageMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: "/sobre",
  brand: "never",
  imagePath: "/opengraph-image",
  imageAlt: ABOUT_TITLE,
});

export default function AboutPage() {
  return (
    <PageShell width="narrow">
      <AboutPageJsonLd description={ABOUT_DESCRIPTION} />
      <Wordmark className="mb-10 h-10 w-auto text-fg sm:h-12" />
      <p className="eyebrow page-kicker">Sobre</p>
      <h1 className="font-display mt-4 text-[clamp(2.4rem,7vw,4.6rem)] font-extrabold leading-[0.98] tracking-tight text-balance">
        Tecnologia explicada com fonte, preço em real e opinião clara.
      </h1>
      <div className="mt-10 space-y-6 text-lg leading-8 text-fg/90">
        <p>
          <Link href="/" className="text-accent">The Zero</Link> é um site brasileiro de notícias e guias de tecnologia. Cobrimos
          IA, computadores, celulares e outros dispositivos, aplicativos e
          jogos, sempre com a pergunta que importa para quem mora aqui: o que
          muda para você, quanto custa em reais e se vale a compra.
        </p>
        <p>
          Cada texto informa de onde vem cada número, data e citação, com link
          para a fonte: comunicado oficial, documentação, página da loja ou
          decisão de órgão público. Quando não há confirmação para o Brasil, o
          texto diz isso claramente.
        </p>
        <p>
          Instagram{" "}
          <a
            className="text-accent underline decoration-accent/40 underline-offset-4"
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.social.instagramHandle}
          </a>
          . YouTube{" "}
          <a
            className="text-accent underline decoration-accent/40 underline-offset-4"
            href={site.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.social.youtubeHandle}
          </a>
          . Threads{" "}
          <a
            className="text-accent underline decoration-accent/40 underline-offset-4"
            href={site.social.threads}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.social.threadsHandle}
          </a>
          . X{" "}
          <a
            className="text-accent underline decoration-accent/40 underline-offset-4"
            href={site.social.x}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.social.xHandle}
          </a>
          . Idioma: pt-BR. Casa: {site.domain}.
        </p>
      </div>

      {/*
        TODO(publisher): razão social — não consta em src/lib/site.ts nem no restante do repositório.
        TODO(publisher): CNPJ — não consta no repositório. Não inventar.
        TODO(publisher): endereço físico — não consta no repositório. Não inventar.
        TODO(publisher): editor responsável (pessoa física) — o byline é a redação (`site.defaultAuthor`). Não há perfil de pessoa.
        TODO(publisher): telefone — não consta no repositório.
      */}
      <section id="quem-publica" className="mt-14 border-t border-border pt-10">
        <h2 className="text-2xl font-semibold tracking-tight">
          Quem publica
        </h2>
        <div className="mt-6 space-y-4 text-base leading-7 text-fg/90">
          <p>
            The Zero é um newsroom independente de tecnologia, publicado no
            Brasil. Fundado e editado por Nicholas Nishimura, São
            Paulo–SP. Não somos assessoria, loja de hype nem agregador. A
            pauta, o critério e o texto são da casa. Quando um fabricante
            empresta ou envia um produto, a matéria diz.
          </p>
          <dl className="grid gap-4 border border-border bg-surface px-5 py-5 sm:grid-cols-2">
            <div>
              <dt className="text-[0.65rem] tracking-[0.16em] text-muted uppercase">
                Publicação
              </dt>
              <dd className="mt-1 text-fg">{site.name}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] tracking-[0.16em] text-muted uppercase">
                Site
              </dt>
              <dd className="mt-1 text-fg">{site.domain}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] tracking-[0.16em] text-muted uppercase">
                Redação
              </dt>
              <dd className="mt-1">
                <a className="text-accent" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.65rem] tracking-[0.16em] text-muted uppercase">
                Idioma e país
              </dt>
              <dd className="mt-1 text-fg">pt-BR · Brasil</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[0.65rem] tracking-[0.16em] text-muted uppercase">
                Responsável editorial
              </dt>
              <dd className="mt-1 text-fg">
                Nicholas Nishimura, fundador e editor · São Paulo–SP
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[0.65rem] tracking-[0.16em] text-muted uppercase">
                Autores das matérias
              </dt>
              <dd className="mt-1 text-fg">
                Todas as matérias são assinadas por Nicholas Nishimura. Veja{" "}
                <Link href="/autores" className="text-accent">
                  Autores
                </Link>
                .
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[0.65rem] tracking-[0.16em] text-muted uppercase">
                Redes
              </dt>
              <dd className="mt-1 text-fg">
                Instagram {site.social.instagramHandle}
                {" · "}
                YouTube {site.social.youtubeHandle}
                {" · "}
                Threads {site.social.threadsHandle}
                {" · "}
                X {site.social.xHandle}
              </dd>
            </div>
          </dl>
          <p>
            Ruído zero, dado bruto: cobrimos IA, computadores, dispositivos,
            apps e jogos em português do Brasil, com opinião, número e
            fonte. Sem
            página feita só para anúncio.
          </p>
          <p>
            Quando houver publicidade no site, ela financia o newsroom.{" "}
            <strong className="text-fg">Não compra a pauta.</strong> O
            critério de avaliação está em{" "}
            <Link href="/como-testamos" className="text-accent">
              Como avaliamos
            </Link>
            . Independência, correção e fonte estão na{" "}
            <Link href="/politica-editorial" className="text-accent">
              política editorial
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <h2 className="text-2xl font-semibold tracking-tight">O que publicamos</h2>
        <div className="mt-6 space-y-4 text-base leading-7 text-fg/90">
          <p>
            Notícias de tecnologia com contexto para quem lê do Brasil,
            guias de compra, comparativos, a série{" "}
            <Link href="/vale-a-pena" className="text-accent">Vale a pena?</Link>{" "}
            e tutoriais. O foco é ajudar o leitor a decidir: o que muda, quanto
            custa em reais, para quem serve e o que fica de fora.
          </p>
          <p>
            Guias de compra e comparativos seguem o método descrito em{" "}
            <Link href="/como-testamos" className="text-accent">Como avaliamos</Link>.
            As regras de independência, fonte e correção estão na{" "}
            <Link href="/politica-editorial" className="text-accent">política editorial</Link>.
          </p>
        </div>
      </section>

      <p className="mt-12 text-muted">
        Pauta, correção, parceria:{" "}
        <a className="text-accent" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        {" "}
        ou a página de{" "}
        <Link href="/contato" className="text-accent">
          contato
        </Link>
        . Quem assina:{" "}
        <Link href="/autores" className="text-accent">
          Autores
        </Link>
        . Método em{" "}
        <Link href="/como-testamos" className="text-accent">
          Como avaliamos
        </Link>
        . Regras da casa na{" "}
        <Link href="/politica-editorial" className="text-accent">
          política editorial
        </Link>
        . Privacidade e termos no rodapé.{" "}
        <Link href="/" className="text-accent">
          Voltar ao newsroom
        </Link>
        .
      </p>
    </PageShell>
  );
}
