const sellerProducts = [
  ["Smartphone Nova 128", "Tecnologia", 185000, "assets/smartphone.jpg"],
  ["Fones Wireless Air", "Tecnologia", 35000, "assets/headphones.jpg"],
  ["Relógio Smart Fit", "Tecnologia", 42000, "assets/watch.webp"],
  ["Cafeteira Aroma", "Casa", 58000, "assets/espresso-machine.jpg"],
  ["Ventilador Silent", "Casa", 68000, "assets/fan.jpg"],
  ["Mochila Urban", "Moda", 24000, "assets/backpack.jpg"],
  ["Kit Escritório Essencial", "Escritório", 31000, "assets/stationery.jpg"],
  ["Básicos Familiares", "Alimentos", 19000, "assets/groceries.jpg"]
];

const sellerSession = readSession();
const sellerDashboard = document.querySelector("#sellerDashboard");
const accessDenied = document.querySelector("#accessDenied");
const adminContent = document.querySelector("#adminContent");

function formatMoney(value) {
  return new Intl.NumberFormat("pt-AO", { maximumFractionDigits: 0 }).format(value) + " Kz";
}

function renderSellerTab(tab) {
  if (tab === "dashboard") {
    adminContent.innerHTML = `<div class="stats">
      <article><small>Produtos</small><strong>${sellerProducts.length}</strong></article>
      <article><small>Encomendas</small><strong>0</strong></article>
      <article><small>Estado</small><strong>Demonstração</strong></article>
    </div>`;
  } else if (tab === "products") {
    adminContent.innerHTML = `<div class="admin-card"><h2>Catálogo actual</h2><div class="admin-list">
      ${sellerProducts.map(([name, category, price, image]) => `<div class="admin-row"><div class="admin-product"><img src="${image}" alt="" loading="lazy"><span><strong>${name}</strong><small>${category} · ${formatMoney(price)}</small></span></div><button type="button" disabled>Gerir</button></div>`).join("")}
    </div></div>`;
  } else {
    adminContent.innerHTML = `<div class="admin-card"><h2>Vendas</h2><p class="form-note">Ainda não existem pedidos registados nesta demonstração.</p></div>`;
  }
}

if (!sellerSession || sellerSession.role !== "seller") {
  accessDenied.hidden = false;
} else {
  sellerDashboard.hidden = false;
  document.querySelector("#sellerAccount").textContent = sellerSession.email;
  document.querySelectorAll(".admin-tabs button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".admin-tabs button").forEach(tab => tab.classList.remove("active"));
      button.classList.add("active");
      renderSellerTab(button.dataset.tab);
    });
  });
  renderSellerTab("dashboard");
}
