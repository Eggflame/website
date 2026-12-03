// LinkedIn groups shown on the creators page. `members` is rounded down from
// the count on the group's page (checked 30 Nov 2026); the creators page and
// the hero show their total as "8M+", so update those when these change.
export const communities: {
  name: string;
  members: string;
  url: string;
  icon: string;
  color?: string;
}[] = [
  {
    name: "AI & Machine Learning",
    members: "2M+",
    url: "https://www.linkedin.com/groups/961087/",
    icon: "tabler:cpu",
  },
  {
    name: "Data Science",
    members: "1M+",
    url: "https://www.linkedin.com/groups/3063585/",
    icon: "tabler:chart-bar",
  },
  {
    name: "Enterprise AI & Analytics",
    members: "1M+",
    url: "https://www.linkedin.com/groups/40057/",
    icon: "tabler:stack-2",
  },
  {
    name: "Python Developers",
    members: "2.8M+",
    url: "https://www.linkedin.com/groups/25827/",
    icon: "tabler:brand-python",
    color: "text-[#3776ab] dark:text-[#6aa5d8]",
  },
  {
    name: "Java Developers",
    members: "1M+",
    url: "https://www.linkedin.com/groups/3983267/",
    icon: "tabler:coffee",
    color: "text-[#e76f00] dark:text-[#f89820]",
  },
];
