import "./style.css"
import { loadProducts, loadSettled, loadUsersWithPosts, loadWeather, setupQuote } from "./widgets.js"

const $ = (selector) => document.querySelector(selector)

setupQuote({ button: $("#quote-btn"), status: $("#quote-status"), quoteEl: $("#quote-text"), authorEl: $("#quote-author") })

// These start together on page load; each handles its own loading and error states
loadProducts({ grid: $("#products"), status: $("#products-status") })
loadWeather({ el: $("#weather") })
loadUsersWithPosts({ list: $("#users"), status: $("#users-status") })
loadSettled({ list: $("#settled") })