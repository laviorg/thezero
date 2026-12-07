import { PageShell } from "@/components/layout/page-shell";
import { ArticleCard } from "@/components/news/article-card";
import { Breadcrumbs } from "@/components/news/breadcrumbs";
import { HubIntro } from "@/components/news/hub-intro";
import {
  BreadcrumbJsonLd,
  CollectionPageJsonLd,
} from "@/components/news/json-ld";
import { SectionHeading } from "@/components/news/section-heading";
import { getCategory, getSubcategory } from "@/lib/categories";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getActiveSubcategories,
  getPostsBySubcategory,
} from "@/lib/posts";
import { HOME_CRUMB_LABEL, isIndexableHub } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import { subcategoryPageTitle } from "@/lib/titles";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type SubcategoryPageProps = {
  params: Promise<{ category: string; subcategory: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getActiveSubcategories().map((subcategory) => ({
    category: subcategory.parent,
    subcategory: subcategory.slug,
  }));
}

export async function generateMetadata({
  params,
}: SubcategoryPageProps): Promise<Metadata> {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const category = getCategory(categorySlug);
  const subcategory = getSubcategory(categorySlug, subcategorySlug);
  if (!category || !subcategory) return {};

  const title = subcategoryPageTitle(subcategory);
  const description = `${subcategory.label} no The Zero. ${subcategory.description}`;
  const postCount = getPostsBySubcategory(category.slug, subcategory.slug).length;

  return buildPageMetadata({
    title: subcategory.seoTitle,
    description,
    path: subcategory.href,
    brand: "always",
    imagePath: `${subcategory.href}/opengraph-image`,
    imageAlt: title,
    noIndex: !isIndexableHub(postCount),
  });
}

export default async function SubcategoryPage({
  params,
}: SubcategoryPageProps) {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const category = getCategory(categorySlug);
  const subcategory = getSubcategory(categorySlug, subcategorySlug);
  if (!category || !subcategory) notFound();

  const posts = getPostsBySubcategory(category.slug, subcategory.slug);


  const featured = posts[0];
  const rest = posts.slice(1);
  const pageUrl = absoluteUrl(subcategory.href);
  const siblings = getActiveSubcategories(category.slug).filter(
    (item) => item.slug !== subcategory.slug,
  );

  return (
    <PageShell>
      <CollectionPageJsonLd
        name={subcategory.label}
        description={`${subcategory.label} no The Zero. ${subcategory.description}`}
        url={pageUrl}
        items={posts.map((post) => ({
          name: post.title,
          url: absoluteUrl(post.href),
        }))}
      />
      <BreadcrumbJsonLd
        items={[
          { name: HOME_CRUMB_LABEL, url: site.url },
          { name: category.label, url: absoluteUrl(category.href) },
          { name: subcategory.label, url: pageUrl },
        ]}
      />

      <header className="newsroom-masthead max-w-4xl border-b border-border border-l border-l-accent/40 pb-5 pl-4 sm:pl-5">
        <Breadcrumbs
          items={[
            { href: "/", label: HOME_CRUMB_LABEL },
            { href: category.href, label: category.label },
            { label: subcategory.label },
          ]}
        />
        <p className="eyebrow page-kicker">{category.label}</p>
        <h1 className="page-title mt-2 font-extrabold text-balance">
          {subcategory.label}
        </h1>
        <p className="lede mt-3 text-pretty">{subcategory.description}</p>
        <p className="mt-4 text-[0.72rem] tracking-[0.14em] text-muted uppercase">
          {posts.length === 1 ? "1 matéria" : `${posts.length} matérias`}
        </p>
      </header>
      <HubIntro path={subcategory.href} />
      {subcategory.href === "/computadores/componentes" ? (
        <p className="mt-4 max-w-3xl">
          Já tem as peças em mente? Use a{" "}
          <Link href="/ferramentas/montar-pc" className="underline underline-offset-2">
            ferramenta para montar um PC
          </Link>{" "}
          para revisar a configuração.
        </p>
      ) : null}

      {featured ? (
        <div className="mt-6 max-w-4xl">
          <ArticleCard post={featured} layout="lead" headingLevel="h2" />
        </div>
      ) : (
        <p className="mt-6 text-muted">
          Ainda não há matérias em destaque neste caderno. Veja a <Link href={category.href} className="underline">editoria {category.label}</Link>.
        </p>
      )}

      {rest.length > 0 ? (
        <section className="mt-9 border-t border-border pt-7">
          <SectionHeading title={`Mais em ${subcategory.label}`} as="h2" />
          <div className="mt-5 grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {rest.map((post) => (
              <ArticleCard
                key={post.slug}
                post={post}
                layout="standard"
                headingLevel="h3"
              />
            ))}
          </div>
        </section>
      ) : null}

      <nav
        aria-label={`Mais assuntos em ${category.label}`}
        className="mt-10 flex flex-wrap gap-2 border-t border-border pt-5"
      >
        <Link href={category.href} className="chip-link">
          Tudo em {category.label}
        </Link>
        {siblings.map((item) => (
          <Link key={item.slug} href={item.href} className="chip-link">
            {item.label}
          </Link>
        ))}
      </nav>
    </PageShell>
  );
}
