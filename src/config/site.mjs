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

// Only production (www.eggflame.com, built from main) may be crawled and
// indexed. Cloudflare Pages sets CF_PAGES_BRANCH when it builds; every other
// branch is a preview. A local build counts as production, so audits see the
// real site.
const branch = process.env.CF_PAGES_BRANCH;
export const INDEXABLE = !branch || branch === "main";
