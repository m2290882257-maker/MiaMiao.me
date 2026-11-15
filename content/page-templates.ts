export const templateSlugs = ["work", "about", "awards", "travel", "photos", "tools"] as const;

export type TemplateSlug = (typeof templateSlugs)[number];

export type TemplateItem = {
  eyebrow: string;
  title: string;
  detail: string;
  meta?: string;
  tone: string;
};

export type TemplatePage = {
  slug: TemplateSlug;
  label: string;
  backgroundWord: string;
  eyebrow: string;
  title: string[];
  intro: string;
  sectionLabel: string;
  sectionTitle: string;
  layout: "mosaic" | "editorial" | "dense" | "travel" | "photos" | "tools";
  items: readonly TemplateItem[];
};

export const pageTemplates: Record<TemplateSlug, TemplatePage> = {
  work: {
    slug: "work",
    label: "Work",
    backgroundWord: "WORK",
    eyebrow: "SELECTED WORK / 2021—2026",
    title: ["Ideas made", "useful, memorable", "and alive."],
    intro: "A selection of digital products, identities and experiments. Every entry is a replaceable template until Mia's final work is supplied.",
    sectionLabel: "Selected projects",
    sectionTitle: "Six ways of solving\na different problem.",
    layout: "mosaic",
    items: [
      { eyebrow: "Identity / Product", title: "A living digital identity", detail: "A flexible system where brand, interface and motion behave as one.", meta: "Case study", tone: "ember" },
      { eyebrow: "Digital product", title: "Interfaces with a point of view", detail: "Clear product systems shaped around real human behaviour.", meta: "Coming soon", tone: "paper" },
      { eyebrow: "Creative technology", title: "Small moments, carefully made", detail: "Expressive prototypes connecting story, interaction and code.", meta: "Experiment", tone: "coral" },
      { eyebrow: "Platform / Strategy", title: "A calmer way through complexity", detail: "An information system that makes a dense service feel effortless.", meta: "Case study", tone: "aqua" },
      { eyebrow: "Culture / Editorial", title: "An archive designed to wander", detail: "A spatial experience for ideas, images and unexpected links.", meta: "In progress", tone: "violet" },
      { eyebrow: "Motion / Systems", title: "Motion with a reason", detail: "A reusable movement language that guides attention without noise.", meta: "Playground", tone: "sun" },
    ],
  },
  about: {
    slug: "about",
    label: "About",
    backgroundWord: "ABOUT",
    eyebrow: "DESIGNER / DEVELOPER / HUMAN",
    title: ["Curious by nature.", "Systematic by", "practice."],
    intro: "Mia works across design and technology, translating complex ideas into clear, characterful digital experiences.",
    sectionLabel: "Biography",
    sectionTitle: "A practice built\nbetween disciplines.",
    layout: "editorial",
    items: [
      { eyebrow: "Profile", title: "Designing the whole experience", detail: "From strategy and structure to interaction and implementation, Mia prefers staying close to the complete product story.", meta: "01", tone: "portrait" },
      { eyebrow: "Experience", title: "Independent practice", detail: "Selected studio, product and cultural collaborations. Final roles and dates will replace this temporary structure.", meta: "2023—Now", tone: "ink" },
      { eyebrow: "Features & interviews", title: "Conversations about craft", detail: "A flexible list for interviews, podcasts and editorial features.", meta: "Archive", tone: "peach" },
      { eyebrow: "Speaking & courses", title: "Sharing what works", detail: "Talks, workshops and courses about systems, interaction and creative code.", meta: "Selected", tone: "blue" },
      { eyebrow: "Writing", title: "Notes from the process", detail: "Short essays about digital craft, tools and ways of working.", meta: "Ongoing", tone: "lime" },
    ],
  },
  awards: {
    slug: "awards",
    label: "Awards",
    backgroundWord: "AWARDS",
    eyebrow: "RECOGNITION / SELECTED ARCHIVE",
    title: ["Good work travels", "further when people", "notice."],
    intro: "A modular archive for awards, nominations and features across digital design platforms.",
    sectionLabel: "Recognition",
    sectionTitle: "Selected by juries.\nMade for people.",
    layout: "dense",
    items: [
      { eyebrow: "Awwwards", title: "Site of the Day", detail: "Living Identity", meta: "SOTD", tone: "green" },
      { eyebrow: "CSS Design Awards", title: "Special Kudos", detail: "Calm Complexity", meta: "WOTD", tone: "blue" },
      { eyebrow: "FWA", title: "FWA of the Day", detail: "Digital Archive", meta: "FWA", tone: "coral" },
      { eyebrow: "Awwwards", title: "Developer Award", detail: "Motion Systems", meta: "DEV", tone: "violet" },
      { eyebrow: "CSS Design Awards", title: "UI Award", detail: "Product Platform", meta: "UI", tone: "sun" },
      { eyebrow: "Design Week", title: "Digital shortlist", detail: "Cultural Experience", meta: "2026", tone: "ink" },
      { eyebrow: "The Brand Identity", title: "Featured project", detail: "Living Identity", meta: "Feature", tone: "paper" },
      { eyebrow: "Mindsparkle", title: "Site of the Day", detail: "Photo Notebook", meta: "SOTD", tone: "peach" },
    ],
  },
  travel: {
    slug: "travel",
    label: "Travel",
    backgroundWord: "TRAVEL",
    eyebrow: "PLACES / DISTANCE / MEMORY",
    title: ["Going somewhere", "changes how you", "look at here."],
    intro: "A personal travel log for upcoming journeys and places already visited, designed as compact visual postcards.",
    sectionLabel: "Upcoming & visited",
    sectionTitle: "A map made from\nsmall memories.",
    layout: "travel",
    items: [
      { eyebrow: "Upcoming", title: "Kyoto, Japan", detail: "Walking, gardens and a slower week.", meta: "Spring 2027", tone: "sakura" },
      { eyebrow: "Upcoming", title: "Copenhagen, Denmark", detail: "Design, food and long northern light.", meta: "Summer 2027", tone: "sky" },
      { eyebrow: "Visited", title: "Lisbon, Portugal", detail: "Hills, tiles and the Atlantic edge.", meta: "2026", tone: "sun" },
      { eyebrow: "Visited", title: "Seoul, South Korea", detail: "Night streets, type and neighbourhood cafés.", meta: "2025", tone: "night" },
      { eyebrow: "Visited", title: "Sydney, Australia", detail: "Salt air, sandstone and coastal walks.", meta: "2025", tone: "ocean" },
      { eyebrow: "Visited", title: "Berlin, Germany", detail: "Archives, concrete and good conversations.", meta: "2024", tone: "stone" },
    ],
  },
  photos: {
    slug: "photos",
    label: "Photos",
    backgroundWord: "PHOTOS",
    eyebrow: "SHOT ON IPHONE / VISUAL NOTEBOOK",
    title: ["Looking slowly.", "Keeping what would", "otherwise disappear."],
    intro: "An image-led template for everyday photography, built as a loose black-and-white mosaic with room for colour studies.",
    sectionLabel: "Selected frames",
    sectionTitle: "A camera roll with\na point of view.",
    layout: "photos",
    items: [
      { eyebrow: "Shanghai", title: "Night bus", detail: "24 mm / 22:18", meta: "P01", tone: "blue" },
      { eyebrow: "Hangzhou", title: "Soft concrete", detail: "48 mm / 08:02", meta: "P02", tone: "stone" },
      { eyebrow: "Shanghai", title: "Sunday market", detail: "24 mm / 11:46", meta: "P03", tone: "peach" },
      { eyebrow: "Suzhou", title: "Last light", detail: "77 mm / 18:31", meta: "P04", tone: "violet" },
      { eyebrow: "Tokyo", title: "Window seat", detail: "24 mm / 15:07", meta: "P05", tone: "green" },
      { eyebrow: "Shanghai", title: "After the rain", detail: "48 mm / 19:12", meta: "P06", tone: "ink" },
      { eyebrow: "Kyoto", title: "Quiet corner", detail: "24 mm / 07:40", meta: "P07", tone: "paper" },
    ],
  },
  tools: {
    slug: "tools",
    label: "Tools",
    backgroundWord: "TOOLS",
    eyebrow: "A WORKING TOOLKIT / 2026",
    title: ["The right tool", "makes room for", "better thinking."],
    intro: "A compact directory of the software used for design, development, AI and keeping work moving.",
    sectionLabel: "Current toolkit",
    sectionTitle: "Used often.\nKept intentionally small.",
    layout: "tools",
    items: [
      { eyebrow: "Creativity", title: "Figma", detail: "Interface design and collaborative systems.", meta: "Get", tone: "coral" },
      { eyebrow: "Creativity", title: "Spline", detail: "Fast spatial studies and interactive 3D.", meta: "Get", tone: "violet" },
      { eyebrow: "Coding", title: "VS Code", detail: "Primary editor for product and creative code.", meta: "Get", tone: "blue" },
      { eyebrow: "Coding", title: "GitHub", detail: "Versioning, collaboration and shipping.", meta: "Get", tone: "ink" },
      { eyebrow: "Motion", title: "GSAP", detail: "Timelines, interaction and scroll choreography.", meta: "Get", tone: "green" },
      { eyebrow: "Artificial intelligence", title: "Codex", detail: "Exploration, implementation and review support.", meta: "Get", tone: "paper" },
      { eyebrow: "Management", title: "Linear", detail: "Clear issues and a calm delivery rhythm.", meta: "Get", tone: "indigo" },
      { eyebrow: "Other", title: "Are.na", detail: "Research trails and visual references.", meta: "Get", tone: "sun" },
      { eyebrow: "Browsers", title: "Arc", detail: "Project spaces and focused browsing.", meta: "Get", tone: "peach" },
    ],
  },
};

export function isTemplateSlug(value: string): value is TemplateSlug {
  return templateSlugs.includes(value as TemplateSlug);
}
