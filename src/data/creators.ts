import type { ImageMetadata } from "astro";
import damien from "../assets/images/damien.jpg";
import lan from "../assets/images/lan.jpg";
import neo from "../assets/images/neo.jpg";
import maria from "../assets/images/maria.jpg";
import arjan from "../assets/images/arjan.jpg";
import robbert from "../assets/images/robbert.jpg";

// Creators shown on the site, with their reach. Only list creators who have
// agreed to appear. Reach is rounded down to a multiple of 5K (e.g. 83,171 ->
// "80K+"); last checked 30 Nov 2026.
// `color` is the icon's colour: the platform's own brand colour.
export const platforms = {
  youtube: {
    icon: "tabler:brand-youtube-filled",
    label: "YouTube",
    color: "text-[#ff0000]",
  },
  linkedin: {
    icon: "tabler:brand-linkedin-filled",
    label: "LinkedIn",
    color: "text-[#0a66c2] dark:text-[#3b8fe0]",
  },
  newsletter: {
    icon: "tabler:mail",
    label: "Newsletter",
    color: "text-gray-500 dark:text-gray-400",
  },
} as const;

type Platform = keyof typeof platforms;

export const creators: {
  name: string;
  image: ImageMetadata;
  reach: { platform: Platform; value: string }[];
  topics: string[];
}[] = [
  {
    name: "Damien Benveniste",
    image: damien,
    reach: [
      { platform: "linkedin", value: "170K+" },
      { platform: "newsletter", value: "80K+" },
    ],
    topics: ["Machine learning", "LLMs"],
  },
  {
    name: "Lan Chu",
    image: lan,
    reach: [{ platform: "linkedin", value: "35K+" }],
    topics: ["Data science", "LLMs", "AI"],
  },
  {
    name: "Neo Kim",
    image: neo,
    reach: [
      { platform: "linkedin", value: "380K+" },
      { platform: "newsletter", value: "255K+" },
    ],
    topics: ["System design", "Backend"],
  },
  {
    name: "Maria Vechtomova",
    image: maria,
    reach: [
      { platform: "linkedin", value: "80K+" },
      { platform: "newsletter", value: "10K+" },
    ],
    topics: ["MLOps", "ML engineering"],
  },
  {
    name: "Arjan Egges",
    image: arjan,
    reach: [
      { platform: "youtube", value: "345K+" },
      { platform: "newsletter", value: "40K+" },
    ],
    topics: ["Python", "Software design"],
  },
  {
    name: "Robbert van Vlijmen",
    image: robbert,
    reach: [{ platform: "linkedin", value: "45K+" }],
    topics: ["AI", "Data science"],
  },
];

/** A creator's photo, e.g. photo("Arjan Egges"). */
export function photo(name: string) {
  const creator = creators.find((creator) => creator.name === name);
  if (!creator) throw new Error(`No photo for ${name}`);
  return creator.image;
}

/** A creator's reach on one platform, e.g. reach("Arjan Egges", "youtube") -> "345K+". */
export function reach(name: string, platform: Platform) {
  const value = creators
    .find((creator) => creator.name === name)
    ?.reach.find((entry) => entry.platform === platform)?.value;
  if (!value) throw new Error(`No ${platform} reach for ${name}`);
  return value;
}
