const products = [
  { id: 1, name: "Smartphone Nova 128", category: "Tecnologia", price: 185000, image: "assets/smartphone.jpg", alt: "Smartphone preto", desc: "Tela ampla, 128 GB e bateria de longa duração." },
  { id: 2, name: "Fones Wireless Air", category: "Tecnologia", price: 35000, image: "assets/headphones.jpg", alt: "Fones de ouvido sem fios", desc: "Som envolvente e chamadas nítidas." },
  { id: 3, name: "Relógio Smart Fit", category: "Tecnologia", price: 42000, image: "assets/watch.webp", alt: "Relógio inteligente verde", desc: "Monitoramento diário e notificações no pulso." },
  { id: 4, name: "Cafeteira Aroma", category: "Casa", price: 58000, image: "assets/espresso-machine.jpg", alt: "Máquina de café espresso", desc: "Café fresco, simples e rápido todas as manhãs." },
  { id: 5, name: "Ventilador Silent", category: "Casa", price: 68000, image: "assets/fan.jpg", alt: "Ventilador de pé", desc: "Airflow potente com funcionamento silencioso." },
  { id: 6, name: "Mochila Urban", category: "Moda", price: 24000, image: "assets/backpack.jpg", alt: "Mochila preta", desc: "Design resistente para trabalho e viagens." },
  { id: 7, name: "Kit Escritório Essencial", category: "Escritório", price: 31000, image: "assets/stationery.jpg", alt: "Caderno e lápis coloridos", desc: "Organização prática para o seu dia profissional." },
  { id: 8, name: "Básicos Familiares", category: "Alimentos", price: 19000, image: "assets/groceries.jpg", alt: "Produtos frescos num mercado", desc: "Produtos seleccionados para o consumo diário." }
];

const categories = [
  ["Tecnologia", "assets/smartphone.jpg"], ["Casa", "assets/fan.jpg"], ["Moda", "assets/backpack.jpg"],
  ["Escritório", "assets/stationery.jpg"], ["Alimentos", "assets/groceries.jpg"], ["Mais", "assets/shopping.jpg"]
];

let cart = JSON.parse(localStorage.getItem("kambamart-cart") || "[]");
let activeCategory = "";
let searchTerm = "";

const money = value => new Intl.NumberFormat("pt-AO", { maximumFractionDigits: 0 }).format(value) + " Kz";

function renderCategories() {
  const grid = document.querySelector("#categoryGrid");
  grid.innerHTML = categories.map(([name, image]) =>
    `<button class="category-card" type="button" data-category="${name}" aria-pressed="${activeCategory === name}">
      <img class="category-photo" src="${image}" alt="" loading="lazy"><strong>${name}</strong>
    </button>`
  ).join("");
  const select = document.querySelector("#categoryFilter");
  select.innerHTML = `<option value="">Todas categorias</option>` +
    categories.map(([name]) => `<option value="${name}">${name}</option>`).join("");
  select.value = activeCategory;
}

function renderProducts() {
  const grid = document.querySelector("#productGrid");
  const filtered = products.filter(product =>
    (!activeCategory || activeCategory === "Mais" || product.category === activeCategory) &&
    (!searchTerm || `${product.name} ${product.category} ${product.desc}`.toLowerCase().includes(searchTerm))
  );
  document.querySelector("#productCount").textContent = `${filtered.length} produto${filtered.length === 1 ? "" : "s"}`;
  document.querySelector("#emptyProducts").classList.toggle("hidden", filtered.length > 0);
  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image"><img src="${product.image}" alt="${product.alt}" loading="lazy"></div>
      <div class="product-info">
        <span class="product-cat">${product.category}</span>
        <h3>${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-buy">
          <strong>${money(product.price)}</strong>
          <button type="button" data-add="${product.id}">Adicionar</button>
        </div>
      </div>
    </article>`).join("");
}

function saveCart() {
  localStorage.setItem("kambamart-cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector("#cartCount").textContent = count;
  const items = document.querySelector("#cartItems");
  if (!cart.length) {
    items.innerHTML = `<div class="empty">O seu carrinho está vazio.</div>`;
  } else {
    items.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      return `<div class="cart-row">
        <img class="cart-thumbnail" src="${product.image}" alt="" loading="lazy">
        <div><strong>${product.name}</strong><small>${money(product.price)}</small>
          <div class="qty-controls">
            <button type="button" data-qty="-1" data-id="${product.id}" aria-label="Diminuir">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-qty="1" data-id="${product.id}" aria-label="Aumentar">+</button>
          </div>
        </div>
        <button class="icon-btn" type="button" data-remove="${product.id}" aria-label="Remover">×</button>
      </div>`;
    }).join("");
  }
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  document.querySelector("#cartTotal").textContent = money(total);
}

function openOverlay(element) {
  document.querySelector("#scrim").classList.remove("hidden");
  element.classList.remove("hidden");
  if (element.id === "cartDrawer") element.classList.add("open");
}

function closeOverlays() {
  document.querySelector("#scrim").classList.add("hidden");
  document.querySelector("#cartDrawer").classList.remove("open");
  document.querySelectorAll(".modal").forEach(modal => modal.classList.add("hidden"));
}

function toast(message) {
  const element = document.querySelector("#toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => element.classList.remove("show"), 2400);
}

document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  if (add) {
    const id = Number(add.dataset.add);
    const item = cart.find(entry => entry.id === id);
    item ? item.quantity++ : cart.push({ id, quantity: 1 });
    saveCart();
    toast("Produto adicionado ao carrinho");
  }
  const category = event.target.closest("[data-category]");
  if (category) {
    activeCategory = category.dataset.category;
    document.querySelector("#categoryFilter").value = activeCategory;
    renderCategories();
    renderProducts();
    document.querySelector("#produtos").scrollIntoView({ behavior: "smooth" });
  }
  const quantity = event.target.closest("[data-qty]");
  if (quantity) {
    const id = Number(quantity.dataset.id);
    const item = cart.find(entry => entry.id === id);
    item.quantity += Number(quantity.dataset.qty);
    if (item.quantity < 1) cart = cart.filter(entry => entry.id !== id);
    saveCart();
  }
  const remove = event.target.closest("[data-remove]");
  if (remove) {
    cart = cart.filter(entry => entry.id !== Number(remove.dataset.remove));
    saveCart();
  }
  if (event.target.closest("[data-close]") || event.target === document.querySelector("#scrim")) closeOverlays();
});

document.querySelector("#categoryFilter").addEventListener("change", event => {
  activeCategory = event.target.value;
  renderCategories();
  renderProducts();
});
document.querySelector("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  searchTerm = document.querySelector("#searchInput").value.trim().toLowerCase();
  renderProducts();
  document.querySelector("#produtos").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#searchInput").addEventListener("input", event => {
  if (!event.target.value) {
    searchTerm = "";
    renderProducts();
  }
});
document.querySelector("#cartOpen").addEventListener("click", () => openOverlay(document.querySelector("#cartDrawer")));
document.querySelector("#checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return toast("Adicione um produto primeiro");
  closeOverlays();
  openOverlay(document.querySelector("#checkoutModal"));
});

document.querySelector("#checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#checkoutMessage").textContent = "Pedido demonstrativo registado com sucesso.";
  cart = [];
  saveCart();
});

renderCategories();
renderProducts();
renderCart();
