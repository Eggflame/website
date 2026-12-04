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

// .github/workflows/deploy.yml builds the development site
// (www-dev.eggflame.com) and pull request previews with NOINDEX=true. Only
// production (www.eggflame.com) may be crawled and indexed; a local build
// counts as production, so audits see the real site.
export const INDEXABLE = process.env.NOINDEX !== "true";
