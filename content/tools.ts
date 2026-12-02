export type ToolCategory =
  | "Creativity"
  | "Coding"
  | "Artificial intelligence"
  | "Browsers"
  | "Management"
  | "Other";

export type ToolDefinition = {
  id: string;
  name: string;
  category: ToolCategory;
  description: string;
  href: string;
  icon: string;
  iconBackground: string;
  tone: string;
};

export const toolCatalog: readonly ToolDefinition[] = [
  { id: "figma", name: "Figma", category: "Creativity", description: "Interface design and collaborative systems.", href: "https://www.figma.com/", icon: "/tools/icons/figma.svg", iconBackground: "#ffffff", tone: "coral" },
  { id: "adobe-creative-cloud", name: "Adobe Creative Cloud", category: "Creativity", description: "Image, type, motion and production tools.", href: "https://www.adobe.com/creativecloud.html", icon: "/tools/icons/adobe-creative-cloud.png", iconBackground: "#ffffff", tone: "coral" },
  { id: "font-book", name: "Font Book", category: "Creativity", description: "Local font collection and type management.", href: "https://support.apple.com/guide/font-book/welcome/mac", icon: "/tools/icons/apple.svg", iconBackground: "#ffffff", tone: "paper" },
  { id: "affinity", name: "Affinity", category: "Creativity", description: "Graphic design, photo editing and publishing.", href: "https://www.affinity.studio/", icon: "/tools/icons/affinity.png", iconBackground: "#171717", tone: "violet" },
  { id: "lottie", name: "Lottie", category: "Creativity", description: "Lightweight motion assets for interfaces.", href: "https://lottiefiles.com/", icon: "/tools/icons/lottie.png", iconBackground: "#ffffff", tone: "green" },
  { id: "spline", name: "Spline", category: "Creativity", description: "Fast spatial studies and interactive 3D.", href: "https://spline.design/", icon: "/tools/icons/spline.png", iconBackground: "#161616", tone: "violet" },
  { id: "spaceduck", name: "SpaceDuck", category: "Creativity", description: "A focused library for color systems.", href: "https://www.spaceduck.com/", icon: "/tools/icons/spaceduck.svg", iconBackground: "#171717", tone: "sun" },
  { id: "miro", name: "Miro", category: "Creativity", description: "Workshops, mapping and shared visual thinking.", href: "https://miro.com/", icon: "/tools/icons/miro.png", iconBackground: "#ffd02f", tone: "sun" },

  { id: "webflow", name: "Webflow", category: "Coding", description: "Visual web building and CMS prototyping.", href: "https://webflow.com/", icon: "/tools/icons/webflow.png", iconBackground: "#ffffff", tone: "blue" },
  { id: "github", name: "GitHub", category: "Coding", description: "Versioning, collaboration and shipping.", href: "https://github.com/", icon: "/tools/icons/github.svg", iconBackground: "#ffffff", tone: "ink" },
  { id: "gsap", name: "GSAP", category: "Coding", description: "Timelines, interaction and scroll choreography.", href: "https://gsap.com/", icon: "/tools/icons/gsap.svg", iconBackground: "#0b0b0b", tone: "green" },
  { id: "hyper", name: "Hyper Terminal", category: "Coding", description: "A minimal terminal for development workflows.", href: "https://hyper.is/", icon: "/tools/icons/hyper.ico", iconBackground: "#ffffff", tone: "paper" },
  { id: "vscode", name: "Visual Studio Code", category: "Coding", description: "Primary editor for product and creative code.", href: "https://code.visualstudio.com/", icon: "/tools/icons/vscode.png", iconBackground: "#ffffff", tone: "blue" },
  { id: "xcode", name: "Xcode", category: "Coding", description: "Native Apple platform design and development.", href: "https://developer.apple.com/xcode/", icon: "/tools/icons/apple.svg", iconBackground: "#ffffff", tone: "blue" },

  { id: "chatgpt", name: "ChatGPT", category: "Artificial intelligence", description: "Research, writing and everyday problem solving.", href: "https://chatgpt.com/", icon: "/tools/icons/chatgpt.png", iconBackground: "#ffffff", tone: "green" },
  { id: "claude", name: "Claude AI", category: "Artificial intelligence", description: "Long-form reasoning and document work.", href: "https://claude.ai/", icon: "/tools/icons/claude.png", iconBackground: "#f0e9de", tone: "peach" },
  { id: "perplexity", name: "Perplexity", category: "Artificial intelligence", description: "Source-led search and research.", href: "https://www.perplexity.ai/", icon: "/tools/icons/perplexity.png", iconBackground: "#ffffff", tone: "green" },
  { id: "codex", name: "Codex", category: "Artificial intelligence", description: "Exploration, implementation and review support.", href: "https://openai.com/codex/", icon: "/tools/icons/codex.svg", iconBackground: "#ffffff", tone: "paper" },

  { id: "arc", name: "Arc", category: "Browsers", description: "Project spaces and focused browsing.", href: "https://arc.net/", icon: "/tools/icons/arc.svg", iconBackground: "#252525", tone: "peach" },
  { id: "dia", name: "Dia", category: "Browsers", description: "An AI-native browser for active workflows.", href: "https://www.diabrowser.com/", icon: "/tools/icons/dia.png", iconBackground: "#ffffff", tone: "violet" },
  { id: "atlas", name: "Atlas", category: "Browsers", description: "OpenAI-assisted browsing and exploration.", href: "https://chatgpt.com/", icon: "/tools/icons/chatgpt.png", iconBackground: "#ffffff", tone: "paper" },
  { id: "comet", name: "Comet", category: "Browsers", description: "Perplexity browsing with contextual research.", href: "https://www.perplexity.ai/comet", icon: "/tools/icons/perplexity.png", iconBackground: "#ffffff", tone: "green" },

  { id: "google-workspace", name: "Google Workspace", category: "Management", description: "Documents, storage and team collaboration.", href: "https://workspace.google.com/", icon: "/tools/icons/google-workspace.png", iconBackground: "#ffffff", tone: "blue" },
  { id: "spark", name: "Spark", category: "Management", description: "Focused email across multiple accounts.", href: "https://sparkmailapp.com/", icon: "/tools/icons/spark.png", iconBackground: "#ffffff", tone: "blue" },
  { id: "slack", name: "Slack", category: "Management", description: "Team communication and project channels.", href: "https://slack.com/", icon: "/tools/icons/slack.png", iconBackground: "#ffffff", tone: "violet" },
  { id: "notion", name: "Notion", category: "Management", description: "Notes, specifications and project knowledge.", href: "https://www.notion.com/", icon: "/tools/icons/notion.png", iconBackground: "#ffffff", tone: "ink" },
  { id: "notion-calendar", name: "Notion Calendar", category: "Management", description: "Calendar planning connected to project context.", href: "https://www.notion.com/product/calendar", icon: "/tools/icons/notion.png", iconBackground: "#ffffff", tone: "ink" },
  { id: "notion-mail", name: "Notion Mail", category: "Management", description: "A flexible inbox shaped around active work.", href: "https://www.notion.com/product/mail", icon: "/tools/icons/notion.png", iconBackground: "#ffffff", tone: "ink" },
  { id: "dropbox", name: "Dropbox", category: "Management", description: "File delivery, backup and shared archives.", href: "https://www.dropbox.com/", icon: "/tools/icons/dropbox.svg", iconBackground: "#ffffff", tone: "blue" },
  { id: "calendar", name: "Calendar", category: "Management", description: "Everyday scheduling across Apple devices.", href: "https://support.apple.com/guide/calendar/welcome/mac", icon: "/tools/icons/apple.svg", iconBackground: "#ffffff", tone: "paper" },
  { id: "loom", name: "Loom", category: "Management", description: "Fast asynchronous walkthroughs and feedback.", href: "https://www.loom.com/", icon: "/tools/icons/loom.png", iconBackground: "#ffffff", tone: "violet" },
  { id: "cal", name: "Cal", category: "Management", description: "Simple public scheduling and availability.", href: "https://cal.com/", icon: "/tools/icons/cal.svg", iconBackground: "#ffffff", tone: "ink" },
  { id: "linear", name: "Linear", category: "Management", description: "Clear issues and a calm delivery rhythm.", href: "https://linear.app/", icon: "/tools/icons/linear.svg", iconBackground: "#151515", tone: "indigo" },
  { id: "zoom", name: "Zoom", category: "Management", description: "Meetings, reviews and remote collaboration.", href: "https://www.zoom.com/", icon: "/tools/icons/zoom.png", iconBackground: "#ffffff", tone: "blue" },
  { id: "clay", name: "Clay", category: "Management", description: "A considered personal relationship manager.", href: "https://clay.earth/", icon: "/tools/icons/clay.ico", iconBackground: "#ffffff", tone: "peach" },
  { id: "amie", name: "Amie", category: "Management", description: "Calendar, tasks and scheduling in one view.", href: "https://amie.so/", icon: "/tools/icons/amie.ico", iconBackground: "#ffffff", tone: "coral" },

  { id: "one-password", name: "1Password", category: "Other", description: "Secure passwords and account credentials.", href: "https://1password.com/", icon: "/tools/icons/1password.png", iconBackground: "#ffffff", tone: "blue" },
  { id: "cleanmymac", name: "CleanMyMac", category: "Other", description: "Storage, maintenance and system housekeeping.", href: "https://cleanmymac.com/", icon: "/tools/icons/cleanmymac.svg", iconBackground: "#ffffff", tone: "blue" },
  { id: "apple-music", name: "Apple Music", category: "Other", description: "Music for focus, travel and visual work.", href: "https://music.apple.com/", icon: "/tools/icons/apple-music.png", iconBackground: "#ffffff", tone: "coral" },
  { id: "tally", name: "Tally", category: "Other", description: "Fast forms with a clean editing model.", href: "https://tally.so/", icon: "/tools/icons/tally.png", iconBackground: "#ffffff", tone: "ink" },
  { id: "speedtest", name: "Speed Test", category: "Other", description: "Quick network performance checks.", href: "https://www.speedtest.net/", icon: "/tools/icons/speedtest.svg", iconBackground: "#ffffff", tone: "blue" },
  { id: "arena", name: "Are.na", category: "Other", description: "Research trails and visual references.", href: "https://www.are.na/", icon: "/tools/icons/arena.ico", iconBackground: "#ffffff", tone: "sun" },
];

export const toolGroups = [
  { id: "used-often", title: "Used often", toolIds: ["figma", "vscode", "codex", "arc"] },
  { id: "creativity", title: "Creativity", toolIds: ["figma", "adobe-creative-cloud", "font-book", "affinity", "lottie", "spline", "spaceduck", "miro"] },
  { id: "coding", title: "Coding", toolIds: ["webflow", "github", "gsap", "hyper", "vscode", "xcode"] },
  { id: "artificial-intelligence", title: "Artificial intelligence", toolIds: ["chatgpt", "claude", "perplexity", "codex"] },
  { id: "browsers", title: "Browsers", toolIds: ["arc", "dia", "atlas", "comet"] },
  { id: "management", title: "Management", toolIds: ["google-workspace", "spark", "slack", "notion", "notion-calendar", "notion-mail", "dropbox", "calendar", "loom", "cal", "linear", "zoom", "clay", "amie"] },
  { id: "other", title: "Other", toolIds: ["one-password", "cleanmymac", "apple-music", "tally", "speedtest", "arena"] },
] as const;

const toolsById = new Map(toolCatalog.map((tool) => [tool.id, tool]));

export function getToolsForGroup(toolIds: readonly string[]) {
  return toolIds.flatMap((toolId) => {
    const tool = toolsById.get(toolId);
    return tool ? [tool] : [];
  });
}
