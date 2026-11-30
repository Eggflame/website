// JSON-LD (schema.org) for search engines, rendered by Layout.astro's
// `structuredData` prop. Check changes at https://validator.schema.org.
import { SITE } from "../config/site.mjs";
import type { faqCategories } from "../data/faq";

const absolute = (path: string) => new URL(path, SITE.url).href;

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.title,
  url: absolute("/"),
  logo: absolute("/eggflame_logo.svg"),
  description: SITE.description,
  email: SITE.email,
};

export async function faqPage(categories: typeof faqCategories) {
  const questions = categories.flatMap((category) => category.questions);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: await Promise.all(
      questions.map(async ({ id, question, html }) => ({
        "@type": "Question",
        name: question,
        url: absolute(`/faq#${id}`),
        acceptedAnswer: { "@type": "Answer", text: await html() },
      })),
    ),
  };
}

/** JSON for a <script> tag: "<" is escaped so answer HTML can't close it. */
export const toJsonLd = (data: object) =>
  JSON.stringify(data).replaceAll("<", "\\u003c");
