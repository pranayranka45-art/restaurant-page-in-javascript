export default function loadContact() {
  const content = document.getElementById("content");
  const container = document.createElement("div");
  container.classList.add("tab-content");

  const heading = document.createElement("h1");
  heading.textContent = "Contact Us";

  const info = document.createElement("p");
  info.textContent = "123 Baker Street • Open Tue–Sun, 11am–10pm • (555) 234-5678";

  container.append(heading, info);
  content.appendChild(container);
}
