import { toolCatalog } from "@/content/tools";

export const templateSlugs = ["work", "about", "awards", "travel", "photos", "tools"] as const;

export type TemplateSlug = (typeof templateSlugs)[number];

export type TemplateItem = {
  projectNumber?: number;
  eyebrow: string;
  title: string;
  detail: string;
  meta?: string;
  tone: string;
  media?: {
    kind: "image" | "video";
    src: string;
    alt: string;
    position?: string;
    scale?: number;
    hoverScale?: number;
  };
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
    intro: "A selection of films, spatial experiences, digital products and creative experiments shaped across design and technology.",
    sectionLabel: "Selected projects",
    sectionTitle: "Fifteen projects.\nOne evolving practice.",
    layout: "mosaic",
    items: [
      {
        projectNumber: 15,
        eyebrow: "AIGC & Film",
        title: "Sinking Net",
        detail: "An AIGC wuxia short film set on a stormy coast, following a young swordsman who confronts his past through an old fisherman's net.",
        meta: "AIGC Film",
        tone: "ember",
        media: { kind: "image", src: "/projects/01/sinking-net.jpg", alt: "Sinking Net film artwork", position: "50% 50%", hoverScale: 1.065 },
      },
      {
        projectNumber: 14,
        eyebrow: "AIGC & Film",
        title: "A Glimpse of Ming",
        detail: "Inspired by Xu Xiake's travel writings, this AIGC short film reimagines his journey through hardship, landscapes, and a final encounter with light.",
        meta: "AIGC Film",
        tone: "paper",
        media: { kind: "image", src: "/projects/02/a-glimpse-of-ming.png", alt: "A Glimpse of Ming film artwork", position: "50% 50%", scale: 1.04, hoverScale: 1.09 },
      },
      {
        projectNumber: 13,
        eyebrow: "Spatial Experience",
        title: "Where Birds Meet Us",
        detail: "A site-specific 3D media experience blending bird habitats with sculptural pathways and architectural screens, inviting visitors into the world of birds.",
        meta: "Immersive Media",
        tone: "coral",
        media: { kind: "image", src: "/projects/03/where-birds-meet-us.png", alt: "Where Birds Meet Us spatial media experience", position: "50% 50%", hoverScale: 1.06 },
      },
      {
        projectNumber: 12,
        eyebrow: "Service & System Design",
        title: "Gardenie",
        detail: "A smart gardening service connecting rural growers with urban homes through IoT-based farm management, modular planters, and a companion app.",
        meta: "Service Design",
        tone: "aqua",
        media: { kind: "image", src: "/projects/04/gardenie.jpg", alt: "Gardenie smart gardening service", position: "50% 50%", hoverScale: 1.06 },
      },
      {
        projectNumber: 11,
        eyebrow: "Creative Coding",
        title: "Mist Canvas",
        detail: "A playful digital canvas that recreates drawing on a fogged-up window, with expressive marks made by hand.",
        meta: "Interactive Art",
        tone: "violet",
        media: { kind: "video", src: "/projects/05/mist-canvas-preview.mp4", alt: "Mist Canvas interactive fog-window drawing", position: "50% 50%", hoverScale: 1.055 },
      },
      {
        projectNumber: 10,
        eyebrow: "AI & Product Design",
        title: "Gatherly",
        detail: "A private inspiration workspace that gathers visual references and uses AI to turn images into reusable design keywords.",
        meta: "AI Design Tool",
        tone: "sun",
        media: { kind: "video", src: "/projects/06/gatherly-preview.mp4", alt: "Gatherly private visual inspiration workspace", position: "50% 50%", hoverScale: 1.055 },
      },
      {
        projectNumber: 9,
        eyebrow: "Cultural & Creative Design",
        title: "XIYOUJI",
        detail: "A colorful tabletop game bringing Wuxi's local landmarks and folk traditions to life through playful characters, maps, and cards.",
        meta: "Cultural Board Game",
        tone: "green",
        media: { kind: "image", src: "/projects/07/xiyouji.jpg", alt: "XIYOUJI Wuxi folk-culture tabletop game", position: "50% 50%", hoverScale: 1.06 },
      },
      {
        projectNumber: 8,
        eyebrow: "System & Interaction Design",
        title: "FireLocator",
        detail: "A conceptual fire-rescue system combining drone reconnaissance, personnel positioning, and MR interfaces to support situational awareness and coordinated response.",
        meta: "System Design",
        tone: "blue",
        media: { kind: "image", src: "/projects/08/fire-locator.jpg", alt: "FireLocator emergency response system concept", position: "50% 50%", hoverScale: 1.06 },
      },
      {
        projectNumber: 7,
        eyebrow: "Product & System Design",
        title: "Gait Planet",
        detail: "A smart footwear and companion-app concept combining pressure sensing, gait feedback, and guided exercises to help users better understand their walking patterns.",
        meta: "Wearable Tech",
        tone: "indigo",
        media: { kind: "image", src: "/projects/09/gait-planet.jpg", alt: "Gait Planet smart footwear and companion app", position: "50% 50%", hoverScale: 1.06 },
      },
      {
        projectNumber: 6,
        eyebrow: "Game Design",
        title: "SURBABEL",
        detail: "A sci-fi narrative game exploring civilization and survival through rhythm-based resonance, interwoven worlds, and player choice.",
        meta: "Narrative Game",
        tone: "peach",
        media: { kind: "image", src: "/projects/10/surbabel.jpg", alt: "SURBABEL science-fiction narrative game", position: "50% 50%", hoverScale: 1.06 },
      },
      {
        projectNumber: 5,
        eyebrow: "Stop-Motion Animation",
        title: "Where We Belong",
        detail: "A stop-motion story about a traveler and a boy who waits in an abandoned village, asking what it means to call a place home.",
        meta: "Stop-motion",
        tone: "coral",
        media: { kind: "image", src: "/projects/11/where-we-belong.jpg", alt: "Where We Belong stop-motion animation", position: "50% 50%", hoverScale: 1.06 },
      },
      {
        projectNumber: 4,
        eyebrow: "3D & Motion Design",
        title: "Car Chase",
        detail: "A rainy-night car-chase animation exploring vehicle rigging, camera choreography, and cinematic atmosphere through materials and lighting.",
        meta: "3D Animation",
        tone: "aqua",
        media: { kind: "image", src: "/projects/12/car-chase.jpg", alt: "Car Chase rainy-night 3D animation", position: "50% 50%", hoverScale: 1.06 },
      },
      {
        projectNumber: 3,
        eyebrow: "Motion Design",
        title: "The Last Dance",
        detail: "A particle-based moving image tracing the Chinese white dolphin’s life cycle, visualizing the effects of water pollution to raise awareness of marine conservation.",
        meta: "Moving Image",
        tone: "violet",
        media: { kind: "image", src: "/projects/13/the-last-dance.jpg", alt: "The Last Dance particle-based moving image", position: "50% 50%", hoverScale: 1.06 },
      },
      {
        projectNumber: 2,
        eyebrow: "Digital Product Design",
        title: "Canalways",
        detail: "An AI-powered Grand Canal travel app concept connecting cultural collections, guided exploration, and personalized trip planning in one experience.",
        meta: "UX/UI Design",
        tone: "stone",
        media: { kind: "image", src: "/projects/14/canalways.jpg", alt: "Canalways Grand Canal travel app concept", position: "50% 50%", hoverScale: 1.06 },
      },
      {
        projectNumber: 1,
        eyebrow: "Object & Mixed Media",
        title: "Paprika · Dream Kaleidoscope",
        detail: "A kaleidoscope inspired by Paprika, combining a handcrafted reflective object with TouchDesigner visuals to evoke shifting dreamscapes.",
        meta: "Mixed-Media Art",
        tone: "night",
        media: { kind: "image", src: "/projects/15/paprika.jpg", alt: "Paprika Dream Kaleidoscope mixed-media object", position: "50% 50%", hoverScale: 1.06 },
      },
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
    items: [],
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
    items: [],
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
    items: [],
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
    items: toolCatalog.map((tool) => ({
      eyebrow: tool.category,
      title: tool.name,
      detail: tool.description,
      meta: "Get",
      tone: tool.tone,
    })),
  },
};

export function isTemplateSlug(value: string): value is TemplateSlug {
  return templateSlugs.includes(value as TemplateSlug);
}
