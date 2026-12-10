// 4. Reusable helper: fetch does NOT reject on 404/500, so we check response.ok ourselves
export async function getJSON(url) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`)
  }
  return response.json()
}