// Lista de Produtos com Pratos Japoneses e Imagens
const products = [
  {
    id: 1,
    name: "Combo Futomaki Odisseia",
    price: 49.90,
    desc: "Seleção deliciosa de futomakis variados servidos na tábua de madeira.",
    image: "./img/k1.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=500&q=80",
    addons: [
      { name: "Molho Shoyu Extra", price: 3.00 },
      { name: "Tarê Artesanal", price: 4.00 },
      { name: "Gengibre Extra", price: 3.50 }
    ]
  },
  {
    id: 2,
    name: "Barca Nigiri & Hosomaki",
    price: 68.00,
    desc: "Combinado especial com salmão fresco, hosomakis e gengibre.",
    image: "./img/k2.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80",
    addons: [
      { name: "Porção de Wasabi", price: 3.00 },
      { name: "Cream Cheese Extra", price: 5.00 }
    ]
  },
  {
    id: 3,
    name: "Hot Roll Crocante",
    price: 36.50,
    desc: "Empanados crocantes recheados com salmão e finalizados com molho tarê e gergelim.",
    image: "./img/k3.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=500&q=80",
    addons: [
      { name: "Cebolinha Extra", price: 2.00 },
      { name: "Molho Tarê Extra", price: 4.00 }
    ]
  },
  {
    id: 4,
    name: "Combo Temaki & Hot Roll",
    price: 54.90,
    desc: "Temaki caprichado de salmão acompanhado de hot rolls variados.",
    image: "./img/k4.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=500&q=80",
    addons: [
      { name: "Sem Arroz (Só Salmão)", price: 8.00 },
      { name: "Cream Cheese Extra", price: 5.00 }
    ]
  },
  {
    id: 5,
    name: "Uramaki Salmão Especial",
    price: 42.00,
    desc: "Uramakis recheados com salmão fresco e envoltos em gergelim duplo.",
    image: "./img/k5.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=500&q=80",
    addons: [
      { name: "Molho Shoyu Extra", price: 3.00 },
      { name: "Wasabi Extra", price: 3.00 }
    ]
  }
];

let cart = [];
let currentProduct = null;
let modalQuantity = 1;

// Exibir os produtos na tela
function renderProducts() {
  const grid = document.getElementById('menu-grid');
  grid.innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.image}" alt="${p.name}" class="card-img" onerror="this.onerror=null; this.src='${p.fallbackImage}'">
      <div class="card-content">
        <div>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
        </div>
        <div>
          <div class="price">R$ ${p.price.toFixed(2).replace('.', ',')}</div>
          <button class="add-btn" onclick="openModal(${p.id})">Monte seu Pedido</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Lógica do Modal de Seleção
function openModal(productId) {
  currentProduct = products.find(p => p.id === productId);
  modalQuantity = 1;
  document.getElementById('modal-qty').innerText = modalQuantity;
  document.getElementById('modal-title').innerText = currentProduct.name;

  const modalBody = document.getElementById('modal-body');
  
  if (currentProduct.addons && currentProduct.addons.length > 0) {
    modalBody.innerHTML = `
      <p style="margin-bottom:0.8rem; font-size:0.9rem; color:#666;">Deseja algum adicional?</p>
      <div class="addon-group">
        ${currentProduct.addons.map((addon, index) => `
          <label class="addon-item">
            <span>
              <input type="checkbox" id="addon-${index}">
              ${addon.name}
            </span>
            <strong>+ R$ ${addon.price.toFixed(2).replace('.', ',')}</strong>
          </label>
        `).join('')}
      </div>
    `;
  } else {
    modalBody.innerHTML = '<p style="color:#666;">Este produto não possui adicionais.</p>';
  }

  document.getElementById('option-modal').classList.add('open');
}

function closeModal() {
  document.getElementById('option-modal').classList.remove('open');
}

function changeModalQty(delta) {
  if (modalQuantity + delta >= 1) {
    modalQuantity += delta;
    document.getElementById('modal-qty').innerText = modalQuantity;
  }
}

function confirmAddToCart() {
  const selectedAddons = [];
  let unitPrice = currentProduct.price;

  if (currentProduct.addons) {
    currentProduct.addons.forEach((addon, index) => {
      const checkbox = document.getElementById(`addon-${index}`);
      if (checkbox && checkbox.checked) {
        selectedAddons.push({ name: addon.name, price: addon.price });
        unitPrice += addon.price;
      }
    });
  }

  cart.push({
    cartItemId: Date.now(),
    name: currentProduct.name,
    unitPrice: unitPrice,
    addons: selectedAddons,
    quantity: modalQuantity
  });

  closeModal();
  updateCart();
  toggleCart();
}

// Lógica do Carrinho
function updateCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cart-count').innerText = totalCount;
  
  const cartItems = document.getElementById('cart-items');
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-msg">Seu carrinho está vazio.</p>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item-card">
        <div class="cart-item-title">${item.name}</div>
        ${item.addons.length > 0 ? `
          <div class="cart-item-addons">+ ${item.addons.map(a => a.name).join(', ')}</div>
        ` : ''}
        <div class="cart-item-bottom">
          <div class="quantity-control">
            <button onclick="changeCartItemQty(${item.cartItemId}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeCartItemQty(${item.cartItemId}, 1)">+</button>
          </div>
          <strong>R$ ${(item.unitPrice * item.quantity).toFixed(2).replace('.', ',')}</strong>
        </div>
      </div>
    `).join('');
  }

  const grandTotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  document.getElementById('cart-total').innerText = grandTotal.toFixed(2).replace('.', ',');
}

function changeCartItemQty(cartItemId, delta) {
  const itemIndex = cart.findIndex(i => i.cartItemId === cartItemId);
  if (itemIndex > -1) {
    cart[itemIndex].quantity += delta;
    if (cart[itemIndex].quantity <= 0) {
      cart.splice(itemIndex, 1);
    }
  }
  updateCart();
}

function toggleCart() {
  document.getElementById('cart-drawer').classList.toggle('open');
}

// Envio para o WhatsApp
function sendWhatsApp() {
  if (cart.length === 0) return alert('Seu carrinho está vazio!');
  
  let text = "Olá! Gostaria de fazer o seguinte pedido (Uma Odisseia Gastronômica):\n\n";
  
  cart.forEach(item => {
    text += `*${item.quantity}x ${item.name}*\n`;
    if (item.addons.length > 0) {
      text += `  Adicionais: ${item.addons.map(a => a.name).join(', ')}\n`;
    }
    text += `  Subtotal: R$ ${(item.unitPrice * item.quantity).toFixed(2)}\n\n`;
  });
  
  const total = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  text += `*Total do Pedido:* R$ ${total.toFixed(2)}`;
  
  const phone = "5513988746710"; // Substitua pelo seu número real com DDD
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
}

// Inicializar a exibição
renderProducts();