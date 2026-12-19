export type AboutReport = {
  year: string;
  title: string;
  source: string;
  href: string;
};

export const aboutBiography = [
  "Hi, I'm Mia.",
  "I design and build digital experiences across product, visual systems and creative technology.",
  "My practice moves from research and strategy through interaction, motion and implementation. I like staying close to the complete journey, from the first question to the working experience.",
  "I work between disciplines, turning complex ideas into clear, characterful systems that people can understand and use.",
  "Current focus: independent projects, cultural storytelling and experiments in creative code.",
  "Away from the screen:",
  "Travel, photography and collecting details worth noticing.",
] as const;

export const aboutReports: AboutReport[] = [
  {
    year: "2026",
    title: "A Glimpse of Ming",
    source: "Video Evaluation",
    href: "/reports/a-glimpse-of-ming",
  },
  {
    year: "2026",
    title: "FinalEcho",
    source: "Game design report",
    href: "/work",
  },
  {
    year: "2025",
    title: "XIYOUJI",
    source: "Cultural report",
    href: "/work",
  },
  {
    year: "2024",
    title: "Fire Locator",
    source: "Product report",
    href: "/work",
  },
];
