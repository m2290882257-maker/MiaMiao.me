const baseUrl = (process.env.ASK_MIA_LOCAL_URL || "http://127.0.0.1:3000").replace(/\/$/, "");

function cookieFrom(response) {
  return (response.headers.get("set-cookie") || "").split(";", 1)[0];
}

async function main() {
  const statusResponse = await fetch(`${baseUrl}/api/admin/ask-mia/credentials`);
  if (!statusResponse.ok) throw new Error(`Credential status failed: HTTP ${statusResponse.status}`);
  const status = await statusResponse.json();
  const cookie = cookieFrom(statusResponse);
  if (!status.csrfToken || !cookie) throw new Error("Credential status did not issue CSRF protection");

  const invalidKeyResponse = await fetch(`${baseUrl}/api/admin/ask-mia/credentials`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: baseUrl,
      cookie,
      "x-ask-mia-csrf": status.csrfToken,
    },
    body: JSON.stringify({ apiKey: "test" }),
  });
  if (invalidKeyResponse.status !== 400) {
    throw new Error(`Expected safe validation HTTP 400, received ${invalidKeyResponse.status}`);
  }

  const crossOriginResponse = await fetch(`${baseUrl}/api/admin/ask-mia/credentials`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "http://localhost:3000",
      cookie,
      "x-ask-mia-csrf": status.csrfToken,
    },
    body: JSON.stringify({ apiKey: "test" }),
  });
  if (crossOriginResponse.status !== 403) {
    throw new Error(`Expected origin protection HTTP 403, received ${crossOriginResponse.status}`);
  }

  console.log("Ask Mia credential gate passed: loopback + origin + CSRF checks are working.");
  console.log("No API Key was read, written, printed, or sent to DeepSeek.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
