import { SectionHeading } from "@/components/news/section-heading";
import { getPostBySlug } from "@/lib/posts";
import Link from "next/link";

const guides = [
  {
    slug: "notebook-usado-empresarial-checklist",
    title: "Comprar notebook usado",
    detail: "Antes de pagar, peça para conferir a bateria, os bloqueios da empresa anterior e o que a garantia cobre.",
  },
  {
    slug: "usb-c-cabo-errado-2026",
    title: "Escolher um cabo USB-C",
    detail: "Decida primeiro se precisa carregar, transferir arquivos ou ligar um monitor. A potência impressa não responde às três perguntas.",
  },
  {
    slug: "troca-de-tela-original-vs-paralela",
    title: "Autorizar uma troca de tela",
    detail: "Peça que a assistência identifique a peça e diga por escrito quais funções serão testadas depois do reparo.",
  },
  {
    slug: "garantia-estendida-quando-recusar",
    title: "Aceitar ou recusar garantia estendida",
    detail: "Compare quando a cobertura começa, o que ela exclui e quanto custa em relação ao conserto que você quer cobrir.",
  },
] as const;

export function ReaderGuides() {
  const available = guides.flatMap((guide) => {
    const post = getPostBySlug(guide.slug);
    return post && !post.noindex ? [{ ...guide, href: post.href }] : [];
  });
  if (!available.length) return null;

  return (
    <section aria-labelledby="guias-para-decidir" className="border-b border-border py-6">
      <SectionHeading
        id="guias-para-decidir"
        title="Guias para decidir"
        subtitle="O que conferir antes de comprar, consertar ou pagar por um extra."
      />
      <ul className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {available.map(({ slug, href, title, detail }) => (
          <li key={slug} className="space-y-1">
            <Link href={href} className="font-medium underline decoration-accent underline-offset-4 hover:text-accent">
              {title}
            </Link>
            <p className="text-sm leading-relaxed text-muted">{detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">
        <Link href="/como-testamos" className="underline underline-offset-4">
          Como fazemos essas avaliações
        </Link>
      </p>
    </section>
  );
}
