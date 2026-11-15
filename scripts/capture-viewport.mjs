import { writeFile } from "node:fs/promises";

const [, , debuggerPort, outputPath, widthArg, heightArg, selector, captureMode, pagePath = "/", motionPreference = "no-preference"] = process.argv;
const width = Number(widthArg);
const height = Number(heightArg);

if (!debuggerPort || !outputPath || !width || !height) {
  throw new Error("Usage: node capture-viewport.mjs <port> <output> <width> <height>");
}

const targets = await fetch(`http://127.0.0.1:${debuggerPort}/json`).then((response) => response.json());
const target = targets.find((item) => item.type === "page");

if (!target) {
  throw new Error("No browser page target found.");
}

const socket = new WebSocket(target.webSocketDebuggerUrl);
const pending = new Map();
let messageId = 0;

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++messageId;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.method === "Runtime.exceptionThrown") {
    console.error("Runtime exception:", JSON.stringify(message.params.exceptionDetails));
  }
  if (message.method === "Log.entryAdded" && message.params.entry.level === "error") {
    console.error("Browser log:", message.params.entry.text);
  }
  if (!message.id || !pending.has(message.id)) return;
  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);
  if (message.error) reject(new Error(message.error.message));
  else resolve(message.result);
});

await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

await send("Emulation.setDeviceMetricsOverride", {
  width,
  height,
  deviceScaleFactor: 1,
  mobile: width <= 700,
  screenWidth: width,
  screenHeight: height,
});
await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
await send("Emulation.setEmulatedMedia", {
  features: [{ name: "prefers-reduced-motion", value: motionPreference }],
});
await send("Page.navigate", { url: new URL(pagePath, "http://localhost:3000").href });
await new Promise((resolve) => setTimeout(resolve, 4500));

if (selector === "trail") {
  const points = [[120, 180], [260, 240], [430, 170], [610, 310], [790, 210], [980, 360], [1170, 250]];
  for (const [x, y] of points) {
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
    await new Promise((resolve) => setTimeout(resolve, 95));
  }
  await new Promise((resolve) => setTimeout(resolve, 180));
  console.log("hero trail: pointer path dispatched");
} else if (selector && selector !== "-") {
  const shouldScroll = selector.startsWith("scroll:");
  const targetSelector = shouldScroll ? selector.slice(7) : selector;
  const interaction = await send("Runtime.evaluate", {
    expression: `(() => {
      const element = document.querySelector(${JSON.stringify(targetSelector)});
      if (!element) return "missing";
      if (${shouldScroll}) {
        element.scrollIntoView({ block: "start" });
        return "scrolled";
      }
      element.click();
      return "clicked";
    })()`,
    returnByValue: true,
  });
  console.log(`${targetSelector}: ${interaction.result.value}`);
  await new Promise((resolve) => setTimeout(resolve, 1400));
  const state = await send("Runtime.evaluate", {
    expression: `(() => {
      const target = document.querySelector(${JSON.stringify(targetSelector)});
      return JSON.stringify({
      expanded: target?.getAttribute("aria-expanded"),
      menuClass: document.querySelector(".menuPanel")?.className,
      askClass: document.querySelector(".askPanel")?.className,
      reactKeys: target ? Object.keys(target).filter((key) => key.startsWith("__react")) : [],
      scriptCount: document.querySelectorAll("script[src]").length,
    });
    })()`,
    returnByValue: true,
  });
  console.log(state.result.value);
}

const metrics = captureMode === "full" ? await send("Page.getLayoutMetrics") : null;
const result = await send("Page.captureScreenshot", {
  format: "png",
  captureBeyondViewport: captureMode === "full",
  fromSurface: true,
  ...(metrics ? {
    clip: {
      x: 0,
      y: 0,
      width: metrics.cssContentSize.width,
      height: metrics.cssContentSize.height,
      scale: 1,
    },
  } : {}),
});

await writeFile(outputPath, Buffer.from(result.data, "base64"));
socket.close();
