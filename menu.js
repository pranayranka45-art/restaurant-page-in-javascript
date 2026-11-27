export default function loadMenu() {
  const content = document.getElementById("content");
  const container = document.createElement("div");
  container.classList.add("tab-content");

  const heading = document.createElement("h1");
  heading.textContent = "Menu";

  const dishes = [
    { name: "Sushi", price: "$20" },
    { name: "Pizza", price: "$10" },
    { name: "Dessert", price: "$10" },
  ];

  dishes.forEach((dish) => {
    const item = document.createElement("div");
    item.classList.add("menu-item");
    item.innerHTML = `<h3>${dish.name}</h3><span>${dish.price}</span>`;
    container.appendChild(item);
  });

  content.prepend(heading);
  content.appendChild(container);
}
