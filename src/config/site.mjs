export const SITE = {
  title: "Eggflame",
  description:
    "Eggflame connects AI and software companies with trusted creators to reach developers through high-quality, technical content.",
  defaultLanguage: "en",
  url: "https://www.eggflame.com",
  author: "Eggflame",
  email: "reach@eggflame.com",
  ogImage: "/og.jpg",
  // Web3Forms public access key (safe to expose; it only allows form submissions)
  web3formsAccessKey: "8d30c930-66b1-41e1-b53d-6b3c5d173736",
};

// Cloudflare Pages builds the `production` branch for www.eggflame.com. Every
// other branch is a preview: `main` is the development site, and pull requests
// get their own previews. Only production may be crawled and indexed. A local
// build (no CF_PAGES_BRANCH) counts as production, so audits see the real site.
const branch = process.env.CF_PAGES_BRANCH;
export const INDEXABLE = !branch || branch === "production";
