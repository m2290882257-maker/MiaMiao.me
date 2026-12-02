const baseUrl = (process.env.SITE_BASE_URL ?? "http://127.0.0.1:3000").replace(/\/$/, "");
const routes = [
  ["/", "Mia Miao"],
  ["/work", "Work"],
  ["/about", "About"],
  ["/awards", "Awards"],
  ["/photos", "Photos"],
  ["/tools", "Tools"],
  ["/travel", "Travel"],
];

for (const [route, expectedText] of routes) {
  const response = await fetch(`${baseUrl}${route}`, { redirect: "manual" });
  const body = await response.text();
  if (response.status !== 200 || !body.includes(expectedText)) {
    throw new Error(`${route} failed: status ${response.status}, expected ${JSON.stringify(expectedText)}`);
  }
}

const missing = await fetch(`${baseUrl}/__smoke_missing_page__`, { redirect: "manual" });
if (missing.status !== 404) throw new Error(`Missing page returned ${missing.status}, expected 404`);

console.log(`Site smoke passed: ${routes.length} pages and 404 recovery`);
