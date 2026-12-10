# Async Lab

Week 5 · Day 4 classwork (SheCanCode): Promises, async/await and fetch.

## Structure

- `day4.js` · Part 1 (predict the order) and Part 2 (`wait`, `countdown`, `coinFlip`). Run with `node day4.js`.
- `src/api.js` · `getJSON(url)`, which checks `response.ok`
- `src/widgets.js` · random quote, product grid with a skeleton, Kigali weather, `Promise.all` (users + posts) and `Promise.allSettled` (one broken URL)
- `src/main.js` · starts every widget

## Run it

```bash
npm install
npm run dev
```

Test the error states by changing a URL, and slow networks with DevTools → Network → Slow 4G.

## Part 1. Predict the order

Prediction and result: **1, 4, 6, 3, 5, 2**. 1, 4 and 6 are synchronous (the async function runs until its first `await`); 3 and 5 are Promise callbacks (microtasks), so they run next; 2 is a `setTimeout` callback (a task), so it runs last even with 0 ms.

## Self-check answers

1. **Why not block:** JavaScript has one thread; waiting would freeze the whole page (no clicks, no scrolling) until the request finished.
2. **Order:** synchronous code, then Promise callbacks (microtasks), then `setTimeout` callbacks (tasks).
3. **Promise states:** pending, fulfilled, rejected.
4. **An async function returns:** always a Promise.
5. **Why check `response.ok`:** `fetch` only rejects on network failure; a 404 or 500 still "succeeds", so we must check and throw ourselves.
6. **`await` in `forEach`:** `forEach` doesn't wait for the promises. Use `for…of` for one-by-one, or `Promise.all(items.map(async …))` for parallel.
7. **allSettled instead of all:** when some requests may fail and you still want to show what worked (`Promise.all` rejects as soon as one fails).
8. **Three UI states:** loading, success (or empty), error.