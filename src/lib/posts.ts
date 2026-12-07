import fs from "node:fs";
import path from "node:path";
/** Lido do disco (não via import) para os scripts node com alias-hooks continuarem resolvendo. */
let revisionsCache: Record<string, { date: string; note: string }[]> | undefined;
function readRevisions() {
  if (!revisionsCache) {
    try {
      revisionsCache = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/revisions.json"), "utf8"));
    } catch {
      revisionsCache = {};
    }
  }
  return revisionsCache!;
}
import matter from "gray-matter";
import {
  CATEGORY_SLUGS,
  SUBCATEGORY_SLUGS,
  getCategory,
  getSubcategory,
  isCategorySlug,
  subcategoryList,
  type CategorySlug,
  type Subcategory,
  type SubcategorySlug,
} from "@/lib/categories";
import { readingTimeMinutes, toIsoDate } from "@/lib/format";
import {
  isEvergreenFormat,
  isNewsFormat,
  isReviewArchiveFormat,
  parsePostFormat,
  type PostFormat,
} from "@/lib/post-format";
import {
  parseTutorialPlatform,
  type TutorialPlatform,
} from "@/lib/tutorial-groups";
import { selectMostRecentPublication } from "@/lib/publication-order";
import {
  REVIEW_BUCKET_LIST,
  assignReviewBucket,
  getReviewBucket,
  type ReviewBucket,
} from "@/lib/review-buckets";
import { getAuthorBySlug } from "@/lib/authors";
import { parseVerdictCard, type VerdictCardData } from "@/lib/verdict-card";
import { postMatchesQuery } from "@/lib/search-match";
import { countPostWords } from "@/lib/word-count";

export { isEvergreenFormat, isNewsFormat, type PostFormat };

export type PostFrontmatter = {
  title: string;
  /** Núcleo do `<title>` / OG quando a manchete é longa demais para a SERP. */
  seoTitle?: string;
  /**
   * Meta description quando o excerpt passa de ~160 caracteres.
   * O excerpt longo continua como dek na página.
   */
  seoDescription?: string;
  excerpt: string;
  category: CategorySlug;
  subcategory?: SubcategorySlug;
  date: string;
  updated?: string;
  author?: string;
  /** Temporary: keep the page live, drop it from the index. */
  noindex?: boolean;
  /** Histórico de mudanças reais: `changelog: [{ data, nota }]` no frontmatter. */
  changelog?: { date: string; note: string }[];
  /** Promessas de anúncio (só as que estão no texto): status ficha | corte | adiado | papel. */
  promessas?: { empresa: string; promessa: string; data: string; status: "ficha" | "corte" | "adiado" | "papel" }[];
  /** Card de veredito (reviews e "Vale a pena?"). */
  veredito?: VerdictCardData;
  /**
   * Legacy frontmatter. Parsed so old files still load.
   * Does not choose the home hero.
   */
  featured?: boolean;
  /** Legacy. Ignored. The home hero is the newest news post. */
  featuredPriority?: number;
  draft?: boolean;
  kicker?: string;
  cover?: string;
  coverAlt?: string;
  coverCredit?: string;
  /** `cover_source: real`: foto de produto, mostrada inteira na página (sem recorte quadrado). */
  coverReal?: boolean;
  /**
   * Orthogonal to editoria. Omitted frontmatter stays `noticia`.
   * Evergreen formats stay off the news stream. `review` | `guia` |
   * `comparativo` also feed `/reviews`. `vale-a-pena` and `tutorial`
   * have their own hubs.
   */
  format: PostFormat;
  /** Só em `tutorial`. Agrupa `/tutoriais`. Sem rota própria. */
  platform?: TutorialPlatform;
};

export type Post = PostFrontmatter & {
  slug: string;
  content: string;
  readingMinutes: number;
  wordCount: number;
  href: string;
  categoryLabel: string;
  subcategoryLabel?: string;
  subcategoryHref?: string;
  author: string;
  authorSlug?: string;
  dateIso: string;
  updatedIso: string;
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function parseFrontmatter(data: Record<string, unknown>, slug: string): PostFrontmatter {
  const title = typeof data.title === "string" ? data.title : "";
  const seoTitleRaw = typeof data.seoTitle === "string" ? data.seoTitle.trim() : "";
  const seoTitle = seoTitleRaw && seoTitleRaw !== title ? seoTitleRaw : undefined;
  const seoDescriptionRaw =
    typeof data.seoDescription === "string" ? data.seoDescription.trim() : "";
  const seoDescription = seoDescriptionRaw || undefined;
  const excerpt = typeof data.excerpt === "string" ? data.excerpt : "";
  const category = typeof data.category === "string" ? data.category : "";
  const subcategory =
    typeof data.subcategory === "string" ? data.subcategory : "";
  const date = typeof data.date === "string" ? data.date : "";

  if (!title || !excerpt || !date || !isCategorySlug(category)) {
    throw new Error(
      `Frontmatter inválido em ${slug}: title, excerpt, date e category (${CATEGORY_SLUGS.join("|")}) são obrigatórios.`,
    );
  }

  const resolvedSubcategory = subcategory
    ? getSubcategory(category, subcategory)
    : undefined;

  if (subcategory && !resolvedSubcategory) {
    throw new Error(
      `Frontmatter inválido em ${slug}: subcategory deve pertencer a ${category} (${SUBCATEGORY_SLUGS.join("|")}).`,
    );
  }

  const cover = typeof data.cover === "string" ? data.cover.trim() : "";
  const coverAlt = typeof data.coverAlt === "string" ? data.coverAlt.trim() : "";
  const coverCredit =
    typeof data.coverCredit === "string" ? data.coverCredit.trim() : "";
  const format = parsePostFormat(data.format, slug);
  const platform = parseTutorialPlatform(data.platform, slug);
  if (platform && format !== "tutorial") {
    throw new Error(
      `Frontmatter inválido em ${slug}: platform só vale em format tutorial.`,
    );
  }

  return {
    title,
    seoTitle,
    seoDescription,
    excerpt,
    category,
    subcategory: resolvedSubcategory?.slug,
    date,
    updated: typeof data.updated === "string" ? data.updated : undefined,
    author: typeof data.author === "string" ? data.author : undefined,
    noindex: data.noindex === true,
    veredito: parseVerdictCard(data.veredito),
    changelog: Array.isArray(data.changelog)
      ? (data.changelog as Record<string, unknown>[])
          .map((e) => ({ date: e?.data instanceof Date ? e.data.toISOString() : String(e?.data ?? ""), note: String(e?.nota ?? "").trim() }))
          .filter((e) => e.note && !Number.isNaN(new Date(e.date).getTime()))
      : undefined,
    promessas: Array.isArray(data.promessas)
      ? (data.promessas as Record<string, unknown>[])
          .map((e) => ({
            empresa: String(e?.empresa ?? "").trim(),
            promessa: String(e?.promessa ?? "").trim(),
            data: String(e?.data ?? "").trim(),
            status: String(e?.status ?? "") as "ficha" | "corte" | "adiado" | "papel",
          }))
          .filter((e) => e.empresa && e.promessa && ["ficha", "corte", "adiado", "papel"].includes(e.status))
      : undefined,
    featured: Boolean(data.featured),
    featuredPriority:
      typeof data.featuredPriority === "number" &&
      Number.isFinite(data.featuredPriority)
        ? data.featuredPriority
        : undefined,
    draft: Boolean(data.draft),
    kicker: typeof data.kicker === "string" ? data.kicker : undefined,
    cover: cover || undefined,
    coverAlt: coverAlt || undefined,
    coverCredit: coverCredit || undefined,
    coverReal: data.cover_source === "real" || undefined,
    format,
    platform,
  };
}

function toPost(slug: string, raw: string): Post | null {
  const { data, content } = matter(raw);
  const frontmatter = parseFrontmatter(data as Record<string, unknown>, slug);

  if (frontmatter.draft && process.env.NODE_ENV === "production") {
    return null;
  }

  const category = getCategory(frontmatter.category);
  if (!category) return null;
  const subcategory = frontmatter.subcategory
    ? getSubcategory(frontmatter.category, frontmatter.subcategory)
    : undefined;

  /** Revisões reais: frontmatter `changelog` + histórico git (scripts/build-revisions.mjs). */
  const gitRevisions = readRevisions()[slug] ?? [];
  frontmatter.changelog = [...(frontmatter.changelog ?? []), ...gitRevisions.map(({ date, note }) => ({ date, note }))]
    .filter((e) => new Date(e.date).getTime() > new Date(toIsoDate(frontmatter.date)).getTime())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  /** dateModified: a revisão real mais recente, se houver. */
  const lastChange = frontmatter.changelog.length
    ? frontmatter.changelog.at(-1)!.date
    : undefined;
  const updated = lastChange ?? frontmatter.updated ?? frontmatter.date;
  const wordCount = countPostWords(content);

  return {
    ...frontmatter,
    slug,
    content: content.trim(),
    readingMinutes: readingTimeMinutes(content),
    wordCount,
    href: `/noticia/${slug}`,
    categoryLabel: category.label,
    subcategoryLabel: subcategory?.label,
    subcategoryHref: subcategory?.href,
    // Todas as matérias saem assinadas por Nicholas Nishimura.
    author: getAuthorBySlug("nicholas")!.name,
    authorSlug: "nicholas",
    dateIso: toIsoDate(frontmatter.date),
    updatedIso: toIsoDate(updated),
  };
}

function readAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const posts = files
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
      return toPost(slug, raw);
    })
    .filter((post): post is Post => post !== null)
    .sort(
      (a, b) =>
        b.dateIso.localeCompare(a.dateIso) || a.slug.localeCompare(b.slug),
    );

  return posts;
}

export function getAllPosts(): Post[] {
  return readAllPosts();
}

export function getIndexablePosts(): Post[] {
  return getAllPosts().filter((post) => !post.noindex);
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getNewsPosts(): Post[] {
  return getAllPosts().filter(isNewsFormat);
}

export function getPostsByFormat(format: PostFormat): Post[] {
  return getIndexablePosts().filter((post) => (post.format ?? "noticia") === format);
}

/** Review archive (`review`, `guia`, `comparativo`), newest first. */
export function getReviewPosts(limit?: number): Post[] {
  const posts = getIndexablePosts().filter(isReviewArchiveFormat);
  return typeof limit === "number" ? posts.slice(0, limit) : posts;
}

export type ReviewBucketGroup = {
  bucket: ReviewBucket;
  posts: Post[];
};

/**
 * Evergreen posts split by product line. `rest` stays on `/reviews` only.
 * Bucket order follows `REVIEW_BUCKET_LIST`. Within a line, newest first.
 */
export function groupReviewPosts(posts = getReviewPosts()): {
  groups: ReviewBucketGroup[];
  rest: Post[];
} {
  const grouped = new Map<string, Post[]>();
  const rest: Post[] = [];

  for (const post of posts) {
    const slug = assignReviewBucket(post);
    if (!slug) {
      rest.push(post);
      continue;
    }
    const list = grouped.get(slug) ?? [];
    list.push(post);
    grouped.set(slug, list);
  }

  return {
    groups: REVIEW_BUCKET_LIST.flatMap((bucket) => {
      const items = grouped.get(bucket.slug);
      return items && items.length > 0 ? [{ bucket, posts: items }] : [];
    }),
    rest,
  };
}

export function getActiveReviewBuckets(): ReviewBucket[] {
  return groupReviewPosts().groups.map((group) => group.bucket);
}

export function getReviewPostsByBucket(slug: string): Post[] {
  if (!getReviewBucket(slug)) return [];
  return getReviewPosts().filter((post) => assignReviewBucket(post) === slug);
}

/** Editorial listings exclude archived articles without changing their direct URLs. */
export function getPostsByCategory(category: CategorySlug): Post[] {
  return getIndexablePosts().filter((post) => post.category === category);
}

export function getPostsBySubcategory(
  category: CategorySlug,
  subcategory: SubcategorySlug,
): Post[] {
  return getIndexablePosts().filter(
    (post) =>
      post.category === category && post.subcategory === subcategory,
  );
}

export function getActiveSubcategories(
  category?: CategorySlug,
): Subcategory[] {
  const active = new Set(
    getAllPosts()
      .filter((post) => post.subcategory)
      .map((post) => `${post.category}/${post.subcategory}`),
  );

  return subcategoryList.filter(
    (subcategory) =>
      (!category || subcategory.parent === category) &&
      active.has(`${subcategory.parent}/${subcategory.slug}`),
  );
}

/**
 * Home hero: the newest `noticia` by publication day.
 * Same day uses an explicit timestamp when `date` has one; otherwise slug
 * order. `featured` and `featuredPriority` are ignored.
 * Evergreen formats stay off the lead even if a caller passes them in.
 */
export function getFeaturedPost(posts = getNewsPosts()): Post | undefined {
  return selectMostRecentPublication(posts.filter(isNewsFormat));
}

const RELATED_STOPWORDS = new Set([
  "brasil", "preco", "vale", "pena", "hoje", "2026", "2025", "como", "quais",
  "para", "com", "sem", "que", "nao", "ainda", "novo", "nova", "chega",
]);

function slugTokens(slug: string): Set<string> {
  return new Set(
    slug.split("-").filter((t) => t.length >= 3 && !RELATED_STOPWORDS.has(t)),
  );
}

/** Internal article paths already linked in the body (relative or absolute). */
export function linkedArticleHrefs(content: string): Set<string> {
  const hrefs = new Set<string>();
  const re = /(?:https?:\/\/(?:www\.)?thezero\.com\.br)?(\/noticia\/[a-z0-9-]+)/gi;
  for (const match of content.matchAll(re)) hrefs.add(match[1].toLowerCase());
  return hrefs;
}

/**
 * Related reading for an article. Topic overlap (shared slug terms) first,
 * then same subcategory, then same category. Inside each tier, articles
 * closest in publication date win, older and newer alike, so links spread
 * across the archive instead of always pointing at the newest posts.
 * With no topical match at all, the newest articles fill the gap.
 * `exclude` drops hrefs already linked in the body (the internal guide).
 */
export function getRelatedPosts(
  post: Post,
  limit = 3,
  options: { exclude?: Set<string> } = {},
): Post[] {
  const exclude = options.exclude ?? new Set<string>();
  const posts = getAllPosts().filter(
    (item) =>
      !item.noindex && item.slug !== post.slug && !exclude.has(item.href),
  );
  const tokens = slugTokens(post.slug);
  const time = Date.parse(post.dateIso) || 0;
  const score = (item: Post) => {
    let overlap = 0;
    for (const t of slugTokens(item.slug)) if (tokens.has(t)) overlap += 1;
    let value = Math.min(overlap, 3) * 10;
    if (item.category === post.category) {
      value += 5;
      if (post.subcategory && item.subcategory === post.subcategory) value += 10;
    }
    return value;
  };
  return posts
    .map((item) => {
      const itemTime = Date.parse(item.dateIso) || 0;
      const value = score(item);
      return {
        item,
        score: value,
        // Tier 0 (no relation): newest first. Otherwise: closest in date.
        distance: value === 0 ? -itemTime : Math.abs(itemTime - time),
      };
    })
    .sort((a, b) => b.score - a.score || a.distance - b.distance)
    .slice(0, limit)
    .map((entry) => entry.item);
}

export function getAdjacentPosts(post: Post) {
  /** Same desk first: subcategory, falling back to the parent category. */
  const all = getIndexablePosts();
  const sameSub = post.subcategory
    ? all.filter(
        (item) =>
          item.category === post.category &&
          item.subcategory === post.subcategory,
      )
    : [];
  const posts =
    sameSub.length > 1
      ? sameSub
      : all.filter((item) => item.category === post.category);
  const index = posts.findIndex((item) => item.slug === post.slug);
  if (index < 0) return { newer: undefined, older: undefined };
  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}

export function latestUpdatedDate(
  posts: { updatedIso: string }[],
): Date | undefined {
  let latest = 0;
  for (const post of posts) {
    const time = new Date(post.updatedIso).getTime();
    if (time > latest) latest = time;
  }
  return latest ? new Date(latest) : undefined;
}

export function getLatestModifiedDate() {
  return latestUpdatedDate(getAllPosts()) ?? new Date();
}

export function searchPosts(query: string): Post[] {
  if (!query.trim()) return [];
  return getAllPosts().filter((post) => postMatchesQuery(post, query));
}
