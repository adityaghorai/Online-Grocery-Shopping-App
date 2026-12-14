// FreshCart Vanilla JS Storefront Engine

const PRODUCTS = [
  {
    id: 1,
    name: "Kashmiri Red Apples",
    category: "Fruits",
    unit: "1 kg",
    price: 160,
    mrp: 200,
    rating: 4.8,
    reviewsCount: 142,
    img: "images/prod_1.jpg",
    origin: "Shimla & Kashmir Orchards",
    shelfLife: "7-10 Days (Refrigerated)",
    nutrition: "52 kcal / 100g • High Fiber & Vitamin C",
    desc: "Crisp, naturally sweet handpicked red apples packed fresh from Himalayan orchards. Ideal for snacking, salads, and juicing.",
    variants: [
      { label: "500 g", price: 85, mrp: 105 },
      { label: "1 kg", price: 160, mrp: 200 },
      { label: "2 kg Family Pack", price: 300, mrp: 390 }
    ]
  },
  {
    id: 2,
    name: "Organic Yelakki Bananas",
    category: "Fruits",
    unit: "1 Dozen (12 pcs)",
    price: 65,
    mrp: 80,
    rating: 4.7,
    reviewsCount: 98,
    img: "images/prod_2.jpg",
    origin: "Nadia Organic Farms, WB",
    shelfLife: "3-4 Days at Room Temp",
    nutrition: "89 kcal / 100g • Potassium & Vitamin B6",
    desc: "Naturally ripened, chemical-free sweet bananas. Great for morning smoothies, pre-workout energy, and kids' tiffins.",
    variants: [
      { label: "6 pcs", price: 35, mrp: 45 },
      { label: "1 Dozen", price: 65, mrp: 80 },
      { label: "2 Dozen", price: 120, mrp: 155 }
    ]
  },
  {
    id: 3,
    name: "Fresh Orange Carrots",
    category: "Vegetables",
    unit: "500 g",
    price: 38,
    mrp: 50,
    rating: 4.6,
    reviewsCount: 74,
    img: "images/prod_3.jpg",
    origin: "Hooghly Fresh Produce",
    shelfLife: "6-8 Days (Chilled)",
    nutrition: "41 kcal / 100g • Rich in Beta-Carotene",
    desc: "Crunchy, sweet tender carrots washed and packed hygienically. Perfect for stir-fries, curries, salads, and desserts.",
    variants: [
      { label: "500 g", price: 38, mrp: 50 },
      { label: "1 kg", price: 72, mrp: 95 }
    ]
  },
  {
    id: 4,
    name: "Green Broccoli Florets",
    category: "Vegetables",
    unit: "1 pc (~350 g)",
    price: 68,
    mrp: 90,
    rating: 4.7,
    reviewsCount: 61,
    img: "images/prod_4.jpg",
    origin: "Kalimpong Hydroponic Farms",
    shelfLife: "4-5 Days (Refrigerated)",
    nutrition: "34 kcal / 100g • Vitamin K, C & Folate",
    desc: "Firm, deep-green broccoli heads harvested at peak freshness. Rich in antioxidants and ideal for roasting, steaming, or pasta.",
    variants: [
      { label: "1 pc (~350 g)", price: 68, mrp: 90 },
      { label: "2 pcs (~700 g)", price: 129, mrp: 175 }
    ]
  },
  {
    id: 5,
    name: "Tri-Color Bell Peppers",
    category: "Vegetables",
    unit: "500 g",
    price: 95,
    mrp: 125,
    rating: 4.8,
    reviewsCount: 53,
    img: "images/prod_5.jpg",
    origin: "Nashik Polyhouse Farms",
    shelfLife: "5-7 Days (Refrigerated)",
    nutrition: "31 kcal / 100g • Vitamin C Powerhouse",
    desc: "Crisp red, yellow, and green capsicums with sweet crunch. Adds vibrant color and flavor to pizzas, noodles, and salads.",
    variants: [
      { label: "250 g", price: 52, mrp: 68 },
      { label: "500 g", price: 95, mrp: 125 }
    ]
  },
  {
    id: 6,
    name: "Tender Baby Spinach",
    category: "Vegetables",
    unit: "250 g",
    price: 32,
    mrp: 45,
    rating: 4.5,
    reviewsCount: 47,
    img: "images/prod_6.jpg",
    origin: "Local Greenhouse, WB",
    shelfLife: "2-3 Days (Refrigerated)",
    nutrition: "23 kcal / 100g • Iron, Calcium & Magnesium",
    desc: "Triple-washed tender palak leaves ready to cook or blend into green smoothies.",
    variants: [
      { label: "250 g", price: 32, mrp: 45 },
      { label: "500 g", price: 60, mrp: 85 }
    ]
  },
  {
    id: 7,
    name: "Fresh Farm Full-Cream Milk",
    category: "Dairy & Eggs",
    unit: "1 Litre",
    price: 68,
    mrp: 72,
    rating: 4.9,
    reviewsCount: 310,
    img: "images/prod_7.jpg",
    origin: "Bengal Dairy Co-op",
    shelfLife: "2 Days (Keep at 4°C)",
    nutrition: "62 kcal / 100ml • 3.2g Protein & Calcium",
    desc: "Pasteurized, preservative-free pure cow milk delivered chilled every morning.",
    variants: [
      { label: "500 ml", price: 35, mrp: 38 },
      { label: "1 Litre", price: 68, mrp: 72 },
      { label: "2 Litre Pack", price: 132, mrp: 144 }
    ]
  },
  {
    id: 8,
    name: "Free-Range Brown Eggs",
    category: "Dairy & Eggs",
    unit: "Pack of 12",
    price: 118,
    mrp: 140,
    rating: 4.8,
    reviewsCount: 185,
    img: "images/prod_8.jpg",
    origin: "HappyHen Poultry Farms",
    shelfLife: "14 Days (Refrigerated)",
    nutrition: "6g High-Quality Protein per Egg",
    desc: "Protein-rich farm fresh brown eggs from free-range hens fed on natural grains.",
    variants: [
      { label: "Pack of 6", price: 62, mrp: 75 },
      { label: "Pack of 12", price: 118, mrp: 140 },
      { label: "Tray of 30", price: 280, mrp: 340 }
    ]
  },
  {
    id: 9,
    name: "Aged Cheddar Cheese Block",
    category: "Dairy & Eggs",
    unit: "200 g",
    price: 195,
    mrp: 230,
    rating: 4.7,
    reviewsCount: 89,
    img: "images/prod_9.jpg",
    origin: "Artisan Creamery",
    shelfLife: "45 Days (Refrigerated)",
    nutrition: "402 kcal / 100g • Rich Calcium & Protein",
    desc: "Smooth, sharp aged cheddar block that melts effortlessly over sandwiches, burgers, and baked dishes.",
    variants: [
      { label: "200 g", price: 195, mrp: 230 },
      { label: "400 g", price: 375, mrp: 450 }
    ]
  },
  {
    id: 10,
    name: "Whole Grain Artisan Bread",
    category: "Bakery",
    unit: "400 g Loaf",
    price: 55,
    mrp: 65,
    rating: 4.7,
    reviewsCount: 120,
    img: "images/prod_10.jpg",
    origin: "FreshCart In-House Bakery",
    shelfLife: "4 Days",
    nutrition: "247 kcal / 100g • 100% Whole Wheat",
    desc: "Soft, nutty whole wheat loaf baked fresh daily with zero maida and zero artificial preservatives.",
    variants: [
      { label: "400 g Loaf", price: 55, mrp: 65 },
      { label: "800 g Jumbo Loaf", price: 105, mrp: 125 }
    ]
  },
  {
    id: 11,
    name: "Royal Aged Basmati Rice",
    category: "Pantry",
    unit: "1 kg",
    price: 145,
    mrp: 180,
    rating: 4.9,
    reviewsCount: 240,
    img: "images/prod_11.jpg",
    origin: "Punjab Heritage Mills",
    shelfLife: "12 Months",
    nutrition: "356 kcal / 100g • Extra-Long Slender Grain",
    desc: "2-year aged aromatic extra-long grain Basmati rice that cooks fluffy and non-sticky for biryani and pulao.",
    variants: [
      { label: "1 kg", price: 145, mrp: 180 },
      { label: "5 kg Bag", price: 690, mrp: 860 }
    ]
  },
  {
    id: 12,
    name: "Durum Wheat Penne Pasta",
    category: "Pantry",
    unit: "500 g",
    price: 110,
    mrp: 135,
    rating: 4.6,
    reviewsCount: 64,
    img: "images/prod_12.jpg",
    origin: "Mediterranean Imports",
    shelfLife: "18 Months",
    nutrition: "350 kcal / 100g • 12g Protein",
    desc: "Authentic 100% durum wheat semolina penne that holds al dente texture and pairs well with red or white sauces.",
    variants: [
      { label: "500 g", price: 110, mrp: 135 },
      { label: "1 kg", price: 205, mrp: 260 }
    ]
  },
  {
    id: 13,
    name: "Extra Virgin Olive Oil",
    category: "Pantry",
    unit: "500 ml",
    price: 499,
    mrp: 620,
    rating: 4.8,
    reviewsCount: 112,
    img: "images/prod_13.jpg",
    origin: "Cold-Pressed Spanish Olives",
    shelfLife: "24 Months",
    nutrition: "Heart-Healthy Monounsaturated Fats",
    desc: "First cold-pressed extra virgin olive oil with rich fruity aroma for dressings, sauteing, and roasting.",
    variants: [
      { label: "250 ml", price: 275, mrp: 340 },
      { label: "500 ml", price: 499, mrp: 620 },
      { label: "1 Litre", price: 940, mrp: 1180 }
    ]
  },
  {
    id: 14,
    name: "Cold-Pressed Valencia Orange Juice",
    category: "Beverages",
    unit: "1 Litre",
    price: 125,
    mrp: 150,
    rating: 4.7,
    reviewsCount: 93,
    img: "images/prod_14.jpg",
    origin: "Nagpur Citrus Orchards",
    shelfLife: "5 Days (Chilled)",
    nutrition: "45 kcal / 100ml • No Added Sugar",
    desc: "100% pure cold-pressed orange juice with zero added sugar, water, or concentrates.",
    variants: [
      { label: "250 ml", price: 45, mrp: 55 },
      { label: "1 Litre", price: 125, mrp: 150 }
    ]
  },
  {
    id: 15,
    name: "Crunchy Honey Oat Granola",
    category: "Bakery",
    unit: "400 g",
    price: 215,
    mrp: 260,
    rating: 4.8,
    reviewsCount: 77,
    img: "images/prod_15.jpg",
    origin: "NutriBake Kitchen",
    shelfLife: "6 Months",
    nutrition: "410 kcal / 100g • Rolled Oats & Almonds",
    desc: "Toasted rolled oats with wildflower honey, roasted almonds, and pumpkin seeds for a crunchy breakfast.",
    variants: [
      { label: "400 g", price: 215, mrp: 260 },
      { label: "800 g", price: 399, mrp: 490 }
    ]
  },
  {
    id: 16,
    name: "Fresh Exotic Salad Bowl Mix",
    category: "Vegetables",
    unit: "300 g",
    price: 85,
    mrp: 110,
    rating: 4.6,
    reviewsCount: 59,
    img: "images/prod_16.jpg",
    origin: "Hydroponic Greens Co.",
    shelfLife: "3 Days (Refrigerated)",
    nutrition: "20 kcal / 100g • Ready-to-Eat Washed",
    desc: "Crisp mix of iceberg lettuce, cherry tomatoes, purple cabbage, and cucumber—washed and ready to toss.",
    variants: [
      { label: "300 g", price: 85, mrp: 110 },
      { label: "600 g", price: 160, mrp: 210 }
    ]
  }
];

const FALLBACK_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#dcfce7"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="42" fill="#15803d">FreshCart</text></svg>`
);

// Safe storage helpers
function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeStore(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    // ignore storage quota errors
  }
}

function getCart() {
  return readStore("fc_cart", []);
}

function saveCart(cart) {
  writeStore("fc_cart", cart);
  updateNavBadges();
}

function getWishlist() {
  return readStore("fc_wishlist", []);
}

function toggleWishlist(id) {
  let list = getWishlist();
  if (list.includes(id)) {
    list = list.filter(x => x !== id);
    showToast("Removed from Wishlist");
  } else {
    list.push(id);
    showToast("Added to Wishlist");
  }
  writeStore("fc_wishlist", list);
  return list.includes(id);
}

function getOrders() {
  return readStore("fc_orders", []);
}

function saveOrders(orders) {
  writeStore("fc_orders", orders);
  updateNavBadges();
}

function getPromo() {
  return readStore("fc_promo", "");
}

function setPromo(code) {
  writeStore("fc_promo", code);
}

function addToCart(productId, variantLabel = null, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const variant = variantLabel
    ? product.variants.find(v => v.label === variantLabel) || product.variants[0]
    : product.variants[0];

  const cart = getCart();
  const existing = cart.find(item => item.id === productId && item.variant === variant.label);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      img: product.img,
      variant: variant.label,
      price: variant.price,
      mrp: variant.mrp,
      qty: qty
    });
  }
  saveCart(cart);
  showToast(`Added ${product.name} (${variant.label}) to cart`);
}

function updateCartQty(productId, variantLabel, delta) {
  let cart = getCart();
  const idx = cart.findIndex(item => item.id === productId && item.variant === variantLabel);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart(cart);
}

function getCartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const mrpTotal = cart.reduce((sum, item) => sum + item.mrp * item.qty, 0);
  const promo = getPromo();
  let discount = 0;
  if (promo === "FRESH20" && subtotal > 0) {
    discount = Math.min(Math.round(subtotal * 0.2), 150);
  } else if (promo === "SAVE50" && subtotal >= 300) {
    discount = 50;
  }
  const delivery = subtotal === 0 || subtotal >= 299 ? 0 : 29;
  const total = Math.max(0, subtotal - discount + delivery);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  return { subtotal, mrpTotal, discount, delivery, total, count, savings: mrpTotal - subtotal + discount, promo };
}

function updateNavBadges() {
  const { count } = getCartTotals();
  document.querySelectorAll("[data-cart-badge]").forEach(el => {
    el.textContent = count;
  });
  const ordersCount = getOrders().length;
  document.querySelectorAll("[data-orders-badge]").forEach(el => {
    el.textContent = ordersCount;
  });
}

function showToast(msg) {
  let toast = document.getElementById("fc-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "fc-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Cart Drawer Controls
function openCartDrawer() {
  renderCartDrawer();
  document.getElementById("drawerBackdrop")?.classList.add("open");
  document.getElementById("cartDrawer")?.classList.add("open");
}

function closeCartDrawer() {
  document.getElementById("drawerBackdrop")?.classList.remove("open");
  document.getElementById("cartDrawer")?.classList.remove("open");
}

function renderCartDrawer() {
  const body = document.getElementById("cartDrawerBody");
  const footer = document.getElementById("cartDrawerFooter");
  if (!body || !footer) return;

  const cart = getCart();
  if (cart.length === 0) {
    body.innerHTML = `
      <div style="text-align:center; padding:3rem 1rem; color:var(--muted);">
        <div style="font-size:3rem; margin-bottom:0.5rem;">🛒</div>
        <h3 style="color:var(--text); margin-bottom:0.35rem;">Your cart is empty</h3>
        <p style="font-size:0.88rem;">Add fresh fruits, veggies, and daily essentials to get started.</p>
      </div>
    `;
    footer.innerHTML = `<button class="btn btn-primary" style="width:100%" onclick="closeCartDrawer()">Continue Shopping</button>`;
    return;
  }

  body.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" onerror="this.src='${FALLBACK_SVG}'">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-meta">${item.variant} • ₹${item.price}</div>
        <div style="margin-top:0.45rem; display:flex; align-items:center; justify-content:space-between;">
          <div class="qty-stepper">
            <button onclick="handleDrawerQty(${item.id}, '${item.variant.replace(/'/g, "\\'")}', -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="handleDrawerQty(${item.id}, '${item.variant.replace(/'/g, "\\'")}', 1)">+</button>
          </div>
          <strong>₹${item.price * item.qty}</strong>
        </div>
      </div>
    </div>
  `).join("");

  const t = getCartTotals();
  footer.innerHTML = `
    <div class="promo-row">
      <input type="text" id="promoInput" placeholder="Promo code (try FRESH20)" value="${t.promo}">
      <button class="btn btn-secondary" onclick="applyPromoCode()">Apply</button>
    </div>
    <div class="summary-line"><span>Subtotal</span><span>₹${t.subtotal}</span></div>
    ${t.discount > 0 ? `<div class="summary-line" style="color:var(--primary)"><span>Promo (${t.promo})</span><span>−₹${t.discount}</span></div>` : ""}
    <div class="summary-line"><span>Delivery Fee ${t.delivery === 0 ? "(Free above ₹299)" : ""}</span><span>${t.delivery === 0 ? "FREE" : "₹" + t.delivery}</span></div>
    <div class="summary-total"><span>Total Payable</span><span>₹${t.total}</span></div>
    <button class="btn btn-primary" style="width:100%; font-size:1rem;" onclick="proceedToPayment()">Proceed to Checkout →</button>
  `;
}

function handleDrawerQty(id, variant, delta) {
  updateCartQty(id, variant, delta);
  renderCartDrawer();
  if (typeof renderProducts === "function") renderProducts();
}

function applyPromoCode() {
  const input = document.getElementById("promoInput");
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (code === "FRESH20" || code === "SAVE50") {
    setPromo(code);
    showToast(`Promo ${code} applied!`);
  } else if (code === "") {
    setPromo("");
    showToast("Promo removed");
  } else {
    showToast("Invalid code. Try FRESH20 or SAVE50");
  }
  renderCartDrawer();
}

function proceedToPayment() {
  const cart = getCart();
  if (cart.length === 0) {
    showToast("Add items to cart first!");
    return;
  }
  window.location.href = "payment.html";
}

function openProductPage(id) {
  window.location.href = `product.html?id=${id}`;
}

document.addEventListener("DOMContentLoaded", updateNavBadges);
