// LinkedIn groups shown on the creators page, each with its own logo.
// `members` is the count on the group's page (checked 8 Dec 2026). The pages
// show it, and the total of all groups, in millions rounded down with
// `millions()`: to one decimal on the creators page, whole in the hero.
export const communities: {
  name: string;
  members: number;
  url: string;
  icon: string;
  iconClass: string;
}[] = [
  {
    name: "AI & Machine Learning",
    members: 2_052_369,
    url: "https://www.linkedin.com/groups/961087/",
    icon: "brain-network",
    iconClass: "h-8 w-8 text-community",
  },
  {
    name: "Data Science",
    members: 1_126_296,
    url: "https://www.linkedin.com/groups/3063585/",
    icon: "brain-network",
    iconClass: "h-8 w-8 text-community",
  },
  {
    name: "Enterprise AI & Analytics",
    members: 1_058_268,
    url: "https://www.linkedin.com/groups/40057/",
    icon: "brain-network",
    iconClass: "h-8 w-8 text-community",
  },
  {
    name: "Python Developers",
    members: 2_817_908,
    url: "https://www.linkedin.com/groups/25827/",
    icon: "python",
    iconClass: "h-7 w-7",
  },
  {
    name: "Java Developers",
    members: 1_078_153,
    url: "https://www.linkedin.com/groups/3983267/",
    icon: "java",
    iconClass: "h-7 w-7",
  },
];

/**
 * Millions rounded down to `decimals` places, without trailing zeros:
 * 8,132,994 → "8.1M+" (or "8M+" with no decimals), 1,058,268 → "1M+".
 */
export function millions(count: number, decimals = 1): string {
  const scale = 10 ** decimals;
  return `${Math.floor(count / (1_000_000 / scale)) / scale}M+`;
}

/** All groups' members together. */
export const communityMembers = communities.reduce(
  (sum, { members }) => sum + members,
  0,
);
