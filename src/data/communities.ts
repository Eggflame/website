// LinkedIn groups shown on the creators page, each with its own logo.
// `members` is rounded down from the count on the group's page (checked
// 30 Nov 2026); the creators page and the hero show their total as "8M+", so
// update those when these change.
export const communities: {
  name: string;
  members: string;
  url: string;
  icon: string;
  iconClass: string;
}[] = [
  {
    name: "AI & Machine Learning",
    members: "2M+",
    url: "https://www.linkedin.com/groups/961087/",
    icon: "brain-network",
    iconClass: "h-8 w-8 text-[#55a0b3] dark:text-[#7cc3d2]",
  },
  {
    name: "Data Science",
    members: "1M+",
    url: "https://www.linkedin.com/groups/3063585/",
    icon: "brain-network",
    iconClass: "h-8 w-8 text-[#55a0b3] dark:text-[#7cc3d2]",
  },
  {
    name: "Enterprise AI & Analytics",
    members: "1M+",
    url: "https://www.linkedin.com/groups/40057/",
    icon: "brain-network",
    iconClass: "h-8 w-8 text-[#55a0b3] dark:text-[#7cc3d2]",
  },
  {
    name: "Python Developers",
    members: "2.8M+",
    url: "https://www.linkedin.com/groups/25827/",
    icon: "python",
    iconClass: "h-7 w-7",
  },
  {
    name: "Java Developers",
    members: "1M+",
    url: "https://www.linkedin.com/groups/3983267/",
    icon: "java",
    iconClass: "h-7 w-7",
  },
];
