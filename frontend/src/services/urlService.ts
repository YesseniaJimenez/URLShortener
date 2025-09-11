async function shortenUrl(url: string) {
  const response = await fetch("BACKEND_URL/shorten", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ url }),
  });
  if (!response.ok) {
    throw new Error("Failed to shorten URL");
  }
  return response.json();
}

async function searchUrl(shortUrl: string) {
  const response = await fetch(`BACKEND_URL/${shortUrl}`);
  if (!response.ok) {
    throw new Error("Failed to search URL");
  }
  return response.json();
}

export { shortenUrl, searchUrl };
