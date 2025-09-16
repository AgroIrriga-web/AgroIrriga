async function renderProducts() {
  const container = document.getElementById("product-list");
  try {
    const res = await fetch("products.json");
    const products = await res.json();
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
  } catch (err) {
    container.innerHTML = "<p>Erro ao carregar produtos.</p>";
    console.error(err);
  }
}
document.addEventListener("DOMContentLoaded", renderProducts);
