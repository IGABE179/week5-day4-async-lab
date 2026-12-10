

// ===================== Part 1 · Predict the order =====================
// My prediction: 1, 4, 6, 3, 5, 2
// - 1, 4 and 6 are synchronous (the async function runs synchronously until its first await)
// - 3 and 5 are Promise callbacks (microtasks), run next in the order they were queued
// - 2 is a setTimeout callback (a task), so it runs last even with 0 ms
console.log("=== Part 1 · Predict the order ===")
console.log(1)
setTimeout(() => console.log(2), 0)
Promise.resolve().then(() => console.log(3))
;(async () => {
  console.log(4)
  await null
  console.log(5)
})()
console.log(6)

// ===================== Part 2 · Promises by hand =====================

// 2.1 wait(ms) returns a Promise that resolves after ms milliseconds
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// 2.2 countdown(n): n ... 1, one second apart, then "Go!"
async function countdown(n) {
  for (let i = n; i >= 1; i--) {
    console.log(i)
    await wait(1000)
  }
  console.log("Go!")
}

// 2.3 coinFlip(): resolves "heads" or rejects with an Error("tails") after 300 ms
function coinFlip() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) resolve("heads")
      else reject(new Error("tails"))
    }, 300)
  })
}

async function partTwo() {
  await wait(50) // let Part 1 finish printing first
  console.log("\n=== Part 2 · Promises by hand ===")

  console.log("Countdown:")
  await countdown(3)

  // With .then / .catch
  await coinFlip()
    .then((side) => console.log("then/catch: you got", side))
    .catch((error) => console.log("then/catch: you got", error.message))

  // With async/await + try/catch
  try {
    const side = await coinFlip()
    console.log("try/catch: you got", side)
  } catch (error) {
    console.log("try/catch: you got", error.message)
  } finally {
    console.log("Coin flips finished.")
  }
}

partTwo()