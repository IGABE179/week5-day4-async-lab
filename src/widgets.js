import { getJSON } from "./api.js"

// Text from APIs is set with textContent (never innerHTML), so it is always safe.

// 5. Random quote: loading -> success / error
export function setupQuote({ button, status, quoteEl, authorEl }) {
  button.addEventListener("click", async () => {
    button.disabled = true
    status.textContent = "Loading…"
    try {
      const { quote, author } = await getJSON("https://dummyjson.com/quotes/random")
      quoteEl.textContent = `“${quote}”`
      authorEl.textContent = `— ${author}`
      status.textContent = ""
    } catch (error) {
      status.textContent = `Could not load a quote: ${error.message}. Please try again.`
    } finally {
      button.disabled = false
    }
  })
}

// 6. Product grid: skeleton while loading, then cards built from destructured data
export async function loadProducts({ grid, status }) {
  grid.innerHTML = Array.from(
    { length: 6 },
    () => `<div class="animate-pulse rounded-xl bg-white p-4 ring-1 ring-slate-200">
      <div class="aspect-square rounded-lg bg-slate-200"></div>
      <div class="mt-3 h-4 w-3/4 rounded bg-slate-200"></div>
      <div class="mt-2 h-4 w-1/3 rounded bg-slate-200"></div>
    </div>`,
  ).join("")

  try {
    const { products } = await getJSON("https://dummyjson.com/products?limit=12")
    if (products.length === 0) {
      grid.replaceChildren()
      status.textContent = "No products found."
      return
    }
    grid.replaceChildren(
      ...products.map(({ title, price, thumbnail, rating }) => {
        const card = document.createElement("article")
        card.className = "rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200"

        const img = document.createElement("img")
        img.src = thumbnail
        img.alt = title
        img.loading = "lazy"
        img.className = "aspect-square w-full rounded-lg bg-slate-50 object-cover"

        const name = document.createElement("h3")
        name.className = "mt-3 font-semibold"
        name.textContent = title

        const details = document.createElement("p")
        details.className = "text-sm text-slate-600"
        details.textContent = `$${price} · ★ ${rating}`

        card.append(img, name, details)
        return card
      }),
    )
    status.textContent = `Loaded ${products.length} products.`
  } catch (error) {
    grid.replaceChildren()
    status.textContent = `Could not load products: ${error.message}`
  }
}

// 7. Kigali weather from Open-Meteo
export async function loadWeather({ el }) {
  el.textContent = "Loading the weather…"
  try {
    const { current } = await getJSON(
      "https://api.open-meteo.com/v1/forecast?latitude=-1.94&longitude=30.06&current=temperature_2m",
    )
    el.textContent = `${current.temperature_2m} °C in Kigali right now`
  } catch (error) {
    el.textContent = `Could not load the weather: ${error.message}`
  }
}

// 8. Promise.all: users and posts in parallel, then posts per user
export async function loadUsersWithPosts({ list, status }) {
  status.textContent = "Loading users and posts…"
  try {
    const [users, posts] = await Promise.all([
      getJSON("https://jsonplaceholder.typicode.com/users"),
      getJSON("https://jsonplaceholder.typicode.com/posts"),
    ])
    list.replaceChildren(
      ...users.map(({ id, name }) => {
        const count = posts.filter(({ userId }) => userId === id).length
        const li = document.createElement("li")
        li.className = "flex justify-between rounded-lg bg-slate-50 px-3 py-2"
        li.textContent = name
        const badge = document.createElement("span")
        badge.className = "text-sm text-slate-500"
        badge.textContent = `${count} posts`
        li.append(badge)
        return li
      }),
    )
    status.textContent = `Loaded ${users.length} users and ${posts.length} posts in parallel.`
  } catch (error) {
    status.textContent = `Promise.all failed: ${error.message}`
  }
}

// 9. Promise.allSettled: one URL is deliberately broken, the working data still shows
export async function loadSettled({ list }) {
  const requests = [
    { label: "Users", url: "https://jsonplaceholder.typicode.com/users" },
    { label: "Broken URL", url: "https://jsonplaceholder.typicode.com/this-does-not-exist" },
    { label: "Todos", url: "https://jsonplaceholder.typicode.com/todos" },
  ]

  const results = await Promise.allSettled(requests.map(({ url }) => getJSON(url)))

  list.replaceChildren(
    ...results.map((result, i) => {
      const li = document.createElement("li")
      const ok = result.status === "fulfilled"
      li.className = `rounded-lg px-3 py-2 ${ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`
      li.textContent = ok
        ? `✅ ${requests[i].label}: ${result.value.length} items`
        : `❌ ${requests[i].label}: ${result.reason.message}`
      return li
    }),
  )
}