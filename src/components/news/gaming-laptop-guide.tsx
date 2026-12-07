import { getPostBySlug } from "@/lib/posts";
import Link from "next/link";

const guideLinks = [
  {
    slug: "notebook-gamer-ate-7-mil-brasil",
    label: "Notebook gamer até R$ 7 mil",
    detail: "O que conferir na placa de vídeo, na tela e na memória antes de comprar.",
  },
  {
    slug: "rtx-3050-vs-4050-notebook",
    label: "RTX 3050 ou RTX 4050 de notebook?",
    detail: "Compare as duas GPUs e veja por que o limite de potência importa.",
  },
  {
    slug: "ram-soldada-notebook-arrependimento",
    label: "A memória RAM pode ser ampliada?",
    detail: "Aprenda a identificar memória soldada e quando ela limita o upgrade.",
  },
  {
    slug: "pc-gamer-ate-4-mil-2026",
    label: "Alternativa: PC gamer até R$ 4 mil",
    detail: "Se você não precisa de portabilidade, compare com um PC de mesa.",
  },
] as const;

export function GamingLaptopGuide() {
  const availableGuides = guideLinks.flatMap((guide) => {
    const post = getPostBySlug(guide.slug);
    return post && !post.noindex ? [{ ...guide, href: post.href }] : [];
  });

  if (availableGuides.length === 0) return null;

  return (
    <section
      aria-labelledby="gaming-laptop-guide-title"
      className="mt-6 max-w-4xl border border-border bg-surface p-4 sm:p-6"
    >
      <p className="eyebrow">Guia de compra</p>
      <h2 id="gaming-laptop-guide-title" className="mt-2 text-xl font-bold text-fg sm:text-2xl">
        Como escolher um notebook gamer
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Comece pelos jogos que você quer rodar e pelo seu orçamento. Depois,
        compare a potência da placa de vídeo (TGP), a tela e se a memória pode
        ser ampliada. Confira os guias antes de fechar a compra.
      </p>
      <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
        {availableGuides.map((guide) => (
          <li key={guide.slug} className="min-w-0 border-t border-border">
            <Link
              href={guide.href}
              className="block min-h-11 py-3 leading-snug text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="block font-semibold underline decoration-accent underline-offset-4">
                {guide.label}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                {guide.detail}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
