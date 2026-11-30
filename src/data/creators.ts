// Creators shown on the site, with their reach. Only list creators who have
// agreed to appear; round reach numbers down (e.g. "60K+").
export const platforms = {
  youtube: { icon: "tabler:brand-youtube-filled", label: "YouTube" },
  linkedin: { icon: "tabler:brand-linkedin-filled", label: "LinkedIn" },
  newsletter: { icon: "tabler:mail", label: "Newsletter" },
} as const;

type Platform = keyof typeof platforms;

export const creators: {
  name: string;
  image: string;
  reach: { platform: Platform; value: string }[];
  topics: string[];
}[] = [
  {
    name: "Damien Benveniste",
    image: "/images/damien.jpg",
    reach: [
      { platform: "linkedin", value: "173K+" },
      { platform: "newsletter", value: "80K+" },
    ],
    topics: ["Machine learning", "LLMs"],
  },
  {
    name: "Lan Chu",
    image: "/images/lan.jpg",
    reach: [{ platform: "linkedin", value: "35K+" }],
    topics: ["Data science", "LLMs", "AI"],
  },
  {
    name: "Neo Kim",
    image: "/images/neo.jpg",
    reach: [
      { platform: "linkedin", value: "380K+" },
      { platform: "newsletter", value: "250K+" },
    ],
    topics: ["System design", "Backend"],
  },
  {
    name: "Maria Vechtomova",
    image: "/images/maria.jpg",
    reach: [
      { platform: "linkedin", value: "60K+" },
      { platform: "newsletter", value: "13K+" },
    ],
    topics: ["MLOps", "ML engineering"],
  },
  {
    name: "Arjan Egges",
    image: "/images/arjan.jpg",
    reach: [
      { platform: "youtube", value: "300K+" },
      { platform: "newsletter", value: "40K+" },
    ],
    topics: ["Python", "Software design"],
  },
  {
    name: "Robbert van Vlijmen",
    image: "/images/robbert.jpg",
    reach: [{ platform: "linkedin", value: "45K+" }],
    topics: ["AI", "Data science"],
  },
];

/** A creator's reach on one platform, e.g. reach("Arjan Egges", "youtube") -> "300K+". */
export function reach(name: string, platform: Platform) {
  const value = creators
    .find((creator) => creator.name === name)
    ?.reach.find((entry) => entry.platform === platform)?.value;
  if (!value) throw new Error(`No ${platform} reach for ${name}`);
  return value;
}
