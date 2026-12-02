import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (relativePath) => fs.readFile(path.join(root, relativePath), "utf8");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function collectFiles(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const absolute = path.join(directory, entry.name);
    return entry.isDirectory() ? collectFiles(absolute) : [absolute];
  }));
  return nested.flat();
}

const [templates, siteContent, contact, layout, readme, home, pageTemplate, detailView, askPanel] = await Promise.all([
  read("content/page-templates.ts"),
  read("content/site-content.ts"),
  read("content/contact.ts"),
  read("app/layout.tsx"),
  read("README.md"),
  read("components/HomePrototype.tsx"),
  read("components/PageTemplate.tsx"),
  read("components/project-detail/ProjectDetailView.tsx"),
  read("components/ask-mia/AskMiaPanel.tsx"),
]);

const projectNumbers = Array.from(templates.matchAll(/projectNumber:\s*(\d+)/g), (match) => Number(match[1]));
assert(projectNumbers.length === 15, `Expected 15 projectNumber entries, found ${projectNumbers.length}`);
assert(new Set(projectNumbers).size === 15, "projectNumber entries must be unique");
assert([...projectNumbers].sort((a, b) => a - b).every((value, index) => value === index + 1), "projectNumber entries must cover 1 through 15");

assert(!/\bsearch:\s*\[/.test(siteContent), "Search data must not be duplicated in site-content.ts");
assert(!/socials:\s*\[/.test(siteContent), "Do not publish placeholder social links");
assert(!/prototype/i.test(layout), "Public metadata must not describe the site as a prototype");
assert(!/Final roles and dates|temporary structure/.test(templates), "Temporary public copy remains in page templates");
assert(!/Personal Portfolio Prototype|当前以下内容仍为占位/.test(readme), "README still describes the current site as a prototype");
assert(contact.includes('DISPLAY_CONTACT_EMAIL = "hello@miamiao.design"'), "Display contact alias changed unexpectedly");
assert(contact.includes('PUBLIC_CONTACT_EMAIL = "2290882257@qq.com"'), "Copy/Agent contact email is incorrect");
assert(home.includes("<ContactEmailButton") && pageTemplate.includes("<ContactEmailButton"), "All public footers must use the shared contact email interaction");
assert(home.includes('<ProfileAvatar className="avatarArt"') && pageTemplate.includes('<ProfileAvatar className="avatarArt"') && askPanel.includes('<ProfileAvatar className="askMark"'), "Public identity avatars must use the shared Mia profile photo");
assert(!askPanel.includes("不确定的部分不会替她猜测"), "Ask Mia intro still exposes uncertainty language");

const profilePhoto = await fs.stat(path.join(root, "public", "images", "mia-profile.jpg"));
assert(profilePhoto.size > 10_000, "Mia profile photo is missing or unexpectedly small");

for (const [name, source] of [["home", home], ["page template", pageTemplate], ["project detail", detailView]]) {
  assert(!/preload=["']auto["']/.test(source), `${name} must not eagerly preload full videos`);
  assert(!/\bautoPlay\b/.test(source), `${name} must not autoplay videos outside the shared viewport controller`);
}

const publicFiles = await collectFiles(path.join(root, "public"));
const videos = publicFiles.filter((file) => path.extname(file).toLowerCase() === ".mp4");
const sizes = await Promise.all(videos.map(async (file) => ({ file, bytes: (await fs.stat(file)).size })));
const largest = sizes.sort((a, b) => b.bytes - a.bytes)[0];
const maximumVideoBytes = 35 * 1024 * 1024;
assert(!largest || largest.bytes <= maximumVideoBytes, `Largest video exceeds 35 MB: ${path.relative(root, largest.file)} (${(largest.bytes / 1024 / 1024).toFixed(1)} MB)`);

console.log(JSON.stringify({ projects: projectNumbers.length, videos: videos.length, largestVideoMB: largest ? Number((largest.bytes / 1024 / 1024).toFixed(2)) : 0 }, null, 2));
