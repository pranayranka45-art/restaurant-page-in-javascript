import "./style.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadReserve from "./reserve.js";
import loadContact from "./contact.js";

const content = document.getElementById("content");

function switchTab(loadFn) {
  content.innerHTML = "";
  loadFn();
}

document.getElementById("home-btn").addEventListener("click", () => switchTab(loadHome));
document.getElementById("menu-btn").addEventListener("click", () => switchTab(loadMenu));
document.getElementById("reserve-btn").addEventListener("click", () => switchTab(loadReserve));
document.getElementById("contact-btn").addEventListener("click", () => switchTab(loadContact));

// Load Home tab by default on initial page load
loadHome();
