import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { REVIEW_BUCKET_LIST } from "./review-buckets.ts";
import { site } from "./site.ts";
import {
  ABOUT_DESCRIPTION,
  ABOUT_TITLE,
  AUTHORS_TITLE,
  CONTACT_TITLE,
  EDITORIAL_POLICY_TITLE,
  HEADLINE_MAX,
  HOME_H1,
  HOME_TITLE,
  HOW_WE_TEST_TITLE,
  PRIVACY_TITLE,
  TERMS_TITLE,
  TITLE_HARD_MAX,
  TITLE_SOFT_MAX,
  articlePageTitle,
  articleSchemaHeadline,
  composePageTitle,
  reviewBucketPageTitle,
  reviewsPageTitle,
  contactPageTitle,
  authorsPageTitle,
  editorialPolicyPageTitle,
  fitTitle,
  homePageTitle,
  howWeTestPageTitle,
  privacyPageTitle,
  searchPageTitle,
  termsPageTitle,
  titleLength,
  tutorialsPageTitle,
  valeAPenaPageTitle,
  aboutPageTitle,
} from "./titles.ts";

describe("composePageTitle", () => {
  it("appends brand on short hub cores", () => {
    assert.equal(composePageTitle("Ferramentas de IA", "always"), "Ferramentas de IA | The Zero");
  });

  it("does not double the brand", () => {
    assert.equal(homePageTitle(), HOME_TITLE);
    assert.equal(composePageTitle(ABOUT_TITLE, "always"), ABOUT_TITLE);
  });

  it("gives the home the brand query and keeps /sobre about the page", () => {
    assert.equal(
      HOME_TITLE,
      "The Zero: notícias de tecnologia do Brasil | Ruído zero, dado bruto",
    );
    assert.equal(homePageTitle(), HOME_TITLE);
    assert.match(homePageTitle(), /^The Zero\b/u);
    assert.ok(titleLength(homePageTitle()) <= TITLE_HARD_MAX);
    assert.equal(HOME_H1, "The Zero — Ruído zero, dado bruto");
    assert.match(HOME_H1, /The Zero/u);
    assert.notEqual(HOME_H1, homePageTitle());

    assert.equal(ABOUT_TITLE, "Quem somos e como trabalhamos | The Zero");
    assert.equal(aboutPageTitle(), ABOUT_TITLE);
    assert.equal(ABOUT_TITLE.startsWith("Sobre o The Zero"), false);
    assert.notEqual(aboutPageTitle(), homePageTitle());

    assert.notEqual(ABOUT_DESCRIPTION, site.description);
    assert.equal(ABOUT_DESCRIPTION.includes("Ruído zero"), false);
    assert.match(ABOUT_DESCRIPTION, /assin/u);
    assert.match(ABOUT_DESCRIPTION, /avalia/u);
    assert.match(ABOUT_DESCRIPTION, /fonte/u);
    assert.ok([...ABOUT_DESCRIPTION].length <= 155);
  });

  it("omits brand on long article cores so the claim survives", () => {
    const core =
      "Cursor não é IA que escreve código. É autocomplete que entende o repo";
    const composed = composePageTitle(core, "auto");
    assert.equal(composed.includes("The Zero"), false);
    assert.ok(titleLength(composed) <= TITLE_HARD_MAX);
  });

  it("keeps brand when the composed title still fits the soft max", () => {
    const composed = composePageTitle("AMD encarece GPU de IA em 10%. Ryzen escapou", "auto");
    assert.equal(composed, "AMD encarece GPU de IA em 10%. Ryzen escapou | The Zero");
    assert.ok(titleLength(composed) <= TITLE_SOFT_MAX);
  });
});

describe("fitTitle", () => {
  it("cuts on a word boundary, not mid-token", () => {
    const fitted = fitTitle(
      "The Walking Dead: Streets of Survival troca drama arrastado por porrada pixelada de R$ 67",
      70,
    );
    assert.ok(titleLength(fitted) <= 70);
    assert.equal(/\s$/u.test(fitted), false);
    assert.doesNotMatch(fitted, /porrad$/u);
    assert.match(fitted, /Survival|Walking Dead|R\$ 67/u);
  });

  it("prefers the first sentence when it already names the entity", () => {
    assert.equal(
      fitTitle(
        "O KaBuM enfiou um vendedor de IA no WhatsApp. Sem menu numérico, sem cerimônia",
        70,
      ),
      "O KaBuM enfiou um vendedor de IA no WhatsApp",
    );
  });
});

describe("articlePageTitle", () => {
  it("uses seoTitle when present", () => {
    assert.equal(
      articlePageTitle({
        title: "Manchete editorial longa demais para caber na SERP com a marca no fim",
        seoTitle: "KaBuM enfiou um vendedor de IA no WhatsApp",
      }),
      "KaBuM enfiou um vendedor de IA no WhatsApp | The Zero",
    );
  });
});

describe("articleSchemaHeadline", () => {
  it("prefers seoTitle and stays within 110 characters", () => {
    assert.equal(
      articleSchemaHeadline({
        title: "Manchete editorial que passa de cento e dez caracteres e ainda continua com a tese inteira na página",
        seoTitle: "KaBuM enfiou um vendedor de IA no WhatsApp",
      }),
      "KaBuM enfiou um vendedor de IA no WhatsApp",
    );

    const title =
      "Um titulo longo demais para o Google Noticias que precisa ser cortado no limite de cento e dez caracteres sem partir a ultima palavra ao meio agora mesmo";
    const headline = articleSchemaHeadline({ title });
    assert.ok(titleLength(headline) <= HEADLINE_MAX);
    assert.equal(headline.includes("The Zero"), false);
    assert.equal(title.startsWith(headline), true);
    assert.notEqual(headline, title);
  });
});

describe("legal page titles", () => {
  it("keeps brand inside the core and stays under the hard max", () => {
    assert.equal(privacyPageTitle(), PRIVACY_TITLE);
    assert.equal(contactPageTitle(), CONTACT_TITLE);
    assert.equal(termsPageTitle(), TERMS_TITLE);
    assert.ok(titleLength(PRIVACY_TITLE) <= TITLE_HARD_MAX);
    assert.ok(titleLength(CONTACT_TITLE) <= TITLE_HARD_MAX);
    assert.ok(titleLength(TERMS_TITLE) <= TITLE_HARD_MAX);
    assert.equal(
      new Set([
        HOME_TITLE,
        ABOUT_TITLE,
        AUTHORS_TITLE,
        PRIVACY_TITLE,
        CONTACT_TITLE,
        TERMS_TITLE,
        HOW_WE_TEST_TITLE,
        EDITORIAL_POLICY_TITLE,
      ]).size,
      8,
    );
    assert.equal(howWeTestPageTitle(), HOW_WE_TEST_TITLE);
    assert.equal(editorialPolicyPageTitle(), EDITORIAL_POLICY_TITLE);
    assert.equal(authorsPageTitle(), AUTHORS_TITLE);
    assert.ok(titleLength(HOW_WE_TEST_TITLE) <= TITLE_HARD_MAX);
    assert.ok(titleLength(EDITORIAL_POLICY_TITLE) <= TITLE_HARD_MAX);
  });
});

describe("reviewsPageTitle", () => {
  it("names the subjects, not the format, and keeps the brand", () => {
    assert.equal(
      reviewsPageTitle(),
      "Guias de compra: hardware, celular e jogos | The Zero",
    );
    assert.ok(titleLength(reviewsPageTitle()) <= TITLE_SOFT_MAX);
  });

  it("gives each product line its own title under the hard max", () => {
    const titles = REVIEW_BUCKET_LIST.map((bucket) =>
      reviewBucketPageTitle(bucket),
    );
    assert.equal(new Set(titles).size, titles.length);
    assert.equal(titles.includes(reviewsPageTitle()), false);
    for (const title of titles) {
      assert.ok(titleLength(title) <= TITLE_HARD_MAX, title);
      assert.match(title, /^Guias de compra: /u);
      assert.match(title, / | The Zero$/u);
    }
  });
});

describe("format hub titles", () => {
  it("keeps Vale a pena and Tutoriais distinct, branded, and under the hard max", () => {
    const vale = valeAPenaPageTitle();
    const tutorials = tutorialsPageTitle();
    assert.equal(vale, "Vale a pena? comprar, esperar ou pular | The Zero");
    assert.equal(tutorials, "Tutoriais: iPhone, Android e jogos | The Zero");
    assert.ok(titleLength(vale) <= TITLE_HARD_MAX);
    assert.ok(titleLength(tutorials) <= TITLE_HARD_MAX);
    assert.notEqual(vale, tutorials);
    assert.notEqual(vale, reviewsPageTitle());
  });
});

describe("searchPageTitle", () => {
  it("keeps the empty hub stable and caps a long query", () => {
    assert.equal(searchPageTitle(), "Busca no newsroom | The Zero");
    const long = searchPageTitle("a".repeat(120));
    assert.ok(titleLength(long) <= TITLE_HARD_MAX);
    assert.match(long, /^Busca: /u);
    assert.match(long, /The Zero$/u);
  });
});
