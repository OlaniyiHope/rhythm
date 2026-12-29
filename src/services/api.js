export async function api(action, body = {}) {
  const unavailable =
    "Cannot reach the Rhythms of Hope API. Check that the backend is running and the Vite proxy points to its port.";
  let response;
  try {
    response = await fetch("/api/v1/" + action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw Error(unavailable);
  }
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw Error(unavailable + " (HTTP " + response.status + ")");
  const data = await response.json();
  if (!response.ok) throw Error(data.error || "Request failed");
  if (data.url) location.assign(data.url);
  return data;
}
