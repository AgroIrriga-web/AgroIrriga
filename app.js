const products = [
  { id: "p1", title: "Aspersor XYZ", price: 19.90, desc: "Aspersor de alta vazão", img: "https://picsum.photos/200?random=1" },
  { id: "p2", title: "Tubo Gotejador", price: 49.90, desc: "Tubo de irrigação por gotejamento", img: "https://picsum.photos/200?random=2" },
  { id: "p3", title: "Motobomba", price: 399.90, desc: "Motobomba de alta pressão", img: "https://picsum.photos/200?random=3" }
];

function renderProducts() {
  const container = document.getElementById("product-list");
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" style="width:100%; border-radius:5px;">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <p><strong>R$ ${p.price.toFixed(2)}</strong></p>
    `;
    container.appendChild(card);
  });
}
document.addEventListener("DOMContentLoaded", renderProducts);
