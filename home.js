export default function loadHome() {
  const content = document.getElementById("content");
  const container = document.createElement("div");
  container.classList.add("tab-content");

  const heading = document.createElement("h1");
  heading.textContent = "Welcome to Hearth & Crumb";

  const copy = document.createElement("p");
  copy.textContent = "Artisanal sourdough, wood-fired dishes, and seasonal ingredients crafted fresh daily.";

  container.append(heading, copy);
  content.appendChild(container);
}
