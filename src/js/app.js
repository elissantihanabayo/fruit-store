/**
 * FreshFruit Website - Interactive Behavior
 * Handles products, filtering, cart, checkout demo, and UI interactions.
 */

const PRODUCTS = [
  { id: 'apple-red', name: 'Fresh Red Apples', category: 'apples', categoryLabel: 'Apples', price: 2500, unit: 'per kg', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800&q=80&auto=format&fit=crop', badge: 'Popular', badgeClass: '', description: 'Crisp, sweet, and perfect for snacking.' },
  { id: 'banana', name: 'Ripe Bananas', category: 'bananas', categoryLabel: 'Bananas', price: 1800, unit: 'per kg', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800&q=80&auto=format&fit=crop', badge: 'Best Value', badgeClass: 'badge-orange', description: 'Naturally sweet and full of energy.' },
  { id: 'orange', name: 'Juicy Oranges', category: 'citrus', categoryLabel: 'Citrus', price: 2200, unit: 'per kg', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=800&q=80&auto=format&fit=crop', badge: 'Fresh', badgeClass: '', description: 'Rich in vitamin C and full of flavor.' },
  { id: 'mango', name: 'Sweet Mangoes', category: 'tropical', categoryLabel: 'Tropical', price: 3000, unit: 'per kg', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=800&q=80&auto=format&fit=crop', badge: 'Seasonal', badgeClass: 'badge-orange', description: 'Sweet, juicy, and tropical.' },
  { id: 'avocado', name: 'Fresh Avocados', category: 'tropical', categoryLabel: 'Tropical', price: 1500, unit: 'per piece', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=800&q=80&auto=format&fit=crop', badge: 'Top Pick', badgeClass: '', description: 'Creamy and perfect for meals.' },
  { id: 'pineapple', name: 'Golden Pineapple', category: 'tropical', categoryLabel: 'Tropical', price: 2800, unit: 'per piece', image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=800&q=80&auto=format&fit=crop', badge: 'Fresh', badgeClass: '', description: 'Sweet and tangy tropical delight.' },
  { id: 'grapes', name: 'Seedless Grapes', category: 'berries', categoryLabel: 'Grapes & Berries', price: 5500, unit: 'per pack', image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=800&q=80&auto=format&fit=crop', badge: 'Premium', badgeClass: 'badge-red', description: 'Juicy, sweet, and ready to enjoy.' },
  { id: 'watermelon', name: 'Fresh Watermelon', category: 'tropical', categoryLabel: 'Tropical', price: 6000, unit: 'per piece', image: 'https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?w=800&q=80&auto=format&fit=crop', badge: 'Family Size', badgeClass: 'badge-orange', description: 'Refreshing and perfect for sharing.' },
  { id: 'lemon', name: 'Fresh Lemons', category: 'citrus', categoryLabel: 'Citrus', price: 1200, unit: 'per kg', image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=800&q=80&auto=format&fit=crop', badge: 'Zesty', badgeClass: '', description: 'Bright, tangy, and versatile.' },
  { id: 'strawberry', name: 'Strawberries', category: 'berries', categoryLabel: 'Grapes & Berries', price: 7500, unit: 'per pack', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&q=80&auto=format&fit=crop', badge: 'Premium', badgeClass: 'badge-red', description: 'Sweet berries for treats and desserts.' },
  { id: 'passion', name: 'Passion Fruits', category: 'tropical', categoryLabel: 'Tropical', price: 3500, unit: 'per kg', image: 'https://images.unsplash.com/photo-1604495772376-9657f0035eb5?w=800&q=80&auto=format&fit=crop', badge: 'Local Favorite', badgeClass: '', description: 'Aromatic and perfect for juice.' },
  { id: 'papaya', name: 'Ripe Papaya', category: 'tropical', categoryLabel: 'Tropical', price: 2400, unit: 'per piece', image: 'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=800&q=80&auto=format&fit=crop', badge: 'Healthy', badgeClass: '', description: 'Soft, sweet, and nutritious.' }
];

/* ---------- State ---------- */
let cart = loadCart();
let activeCategory = 'all';
let searchQuery = '';
let sortBy = 'featured';
const DELIVERY_FEE = 1500;
const FREE_DELIVERY_MIN = 15000;

/* ---------- DOM helpers ---------- */
const $ = (id) => document.getElementById(id);
const formatRWF = (amount) => 'RWF ' + Number(amount).toLocaleString('en-US');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ---------- Theme (Dark Mode) ---------- */
const THEME_KEY = 'freshfruit_theme';

function getPreferredTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch (e) {
    // ignore storage errors
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function applyTheme(theme) {
  const safeTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', safeTheme);

  const toggle = $('themeToggle');
  if (toggle) {
    const isDark = safeTheme === 'dark';
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.setAttribute('aria-pressed', String(isDark));
  }
}

function initTheme() {
  applyTheme(getPreferredTheme());

  // If the user hasn't chosen a theme, follow system changes.
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      let saved = null;
      try { saved = localStorage.getItem(THEME_KEY); } catch (err) { /* ignore */ }
      if (saved !== 'dark' && saved !== 'light') {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', handler);
    else if (mq.addListener) mq.addListener(handler);
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch (e) {
    // ignore storage errors
  }
  showToast(next === 'dark' ? 'Dark mode on.' : 'Light mode on.');
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderProducts();
  updateCartUI();
  bindEvents();
  setYear();
});

function setYear() {
  const y = $('year');
  if (y) y.textContent = new Date().getFullYear();
}

function bindEvents() {
  // Theme toggle
  const themeToggle = $('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Mobile menu
  const menuToggle = $('menuToggle');
  const navLinks = $('navLinks');
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Category filters
  document.querySelectorAll('.category-card[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      document.querySelectorAll('.category-card').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts();
      const shop = $('shop');
      if (shop) shop.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Search
  $('searchBtn').addEventListener('click', handleSearch);
  $('searchInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); handleSearch(); }
  });
  $('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderProducts();
  });

  // Sort
  $('sortSelect').addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  // Cart drawer
  $('cartBtn').addEventListener('click', openCart);
  $('closeCart').addEventListener('click', closeCart);
  $('continueShopping').addEventListener('click', closeCart);
  $('cartOverlay').addEventListener('click', (e) => { if (e.target === $('cartOverlay')) closeCart(); });

  // Checkout
  $('checkoutBtn').addEventListener('click', openCheckout);
  $('closeCheckout').addEventListener('click', closeCheckout);
  $('checkoutModal').addEventListener('click', (e) => { if (e.target === $('checkoutModal')) closeCheckout(); });
  $('checkoutForm').addEventListener('submit', placeOrder);
  $('successClose').addEventListener('click', () => { closeCheckout(); closeCart(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // Promo copy
  $('copyPromoBtn').addEventListener('click', copyPromo);

  // Forms
  $('contactForm').addEventListener('submit', handleContactSubmit);
  $('newsletterForm').addEventListener('submit', handleNewsletterSubmit);

  // Info links
  $('deliveryInfoLink').addEventListener('click', (e) => { e.preventDefault(); showDeliveryInfo(); });
  $('faqLink').addEventListener('click', (e) => { e.preventDefault(); showFAQ(); });
  $('closeInfoModal').addEventListener('click', closeInfoModal);
  $('infoModal').addEventListener('click', (e) => { if (e.target === $('infoModal')) closeInfoModal(); });

  // Escape closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeCheckout();
      closeInfoModal();
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ---------- Products ---------- */
function getFilteredProducts() {
  let list = PRODUCTS.slice();
  if (activeCategory !== 'all') list = list.filter((p) => p.category === activeCategory);
  if (searchQuery) {
    list = list.filter((p) => (`${p.name} ${p.categoryLabel} ${p.description}`).toLowerCase().includes(searchQuery));
  }
  switch (sortBy) {
    case 'price-low': list.sort((a, b) => a.price - b.price); break;
    case 'price-high': list.sort((a, b) => b.price - a.price); break;
    case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
    default: break;
  }
  return list;
}

function renderProducts() {
  const grid = $('productsGrid');
  const noResults = $('noResults');
  const products = getFilteredProducts();

  if (products.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';
  grid.innerHTML = products.map((p) => `
    <article class="product-card">
      <div class="product-media">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
        ${p.badge ? `<span class="product-badge ${p.badgeClass || ''}">${escapeHtml(p.badge)}</span>` : ''}
      </div>
      <div class="product-body">
        <p class="product-category">${escapeHtml(p.categoryLabel)}</p>
        <h3 class="product-name">${escapeHtml(p.name)}</h3>
        <p class="product-meta">${escapeHtml(p.description)}</p>
        <div class="product-bottom">
          <div class="product-price">
            <span class="price-current">${formatRWF(p.price)}</span>
            <span class="price-unit">${escapeHtml(p.unit)}</span>
          </div>
          <button class="add-cart-btn" data-add="${p.id}" aria-label="Add ${escapeHtml(p.name)} to cart">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.add));
  });
}

function handleSearch() {
  searchQuery = $('searchInput').value.trim().toLowerCase();
  renderProducts();
  const shop = $('shop');
  if (shop) shop.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- Cart ---------- */
function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function loadCart() {
  try {
    const raw = localStorage.getItem('freshfruit_cart');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Keep only valid items
    return parsed
      .filter((item) => item && typeof item.id === 'string' && Number(item.qty) > 0)
      .map((item) => ({ id: item.id, qty: Math.min(99, Math.max(1, Math.floor(Number(item.qty)))) }))
      .filter((item) => getProductById(item.id));
  } catch (e) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('freshfruit_cart', JSON.stringify(cart));
  } catch (e) {
    // localStorage may be unavailable (e.g. strict privacy mode); cart still works in-memory
  }
}

function addToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const existing = cart.find((i) => i.id === productId);
  if (existing) {
    existing.qty = Math.min(99, existing.qty + 1);
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart.`);
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveCart();
  updateCartUI();
  renderCheckoutSummary();
}

function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  if (item.qty > 99) item.qty = 99;
  saveCart();
  updateCartUI();
  renderCheckoutSummary();
}

function cartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartSubtotal() {
  return cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function deliveryAmount(subtotal) {
  if (subtotal === 0) return 0;
  return subtotal >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;
}

function updateCartUI() {
  const countEl = $('cartCount');
  countEl.textContent = String(cartCount());

  const subtotal = cartSubtotal();
  const delivery = deliveryAmount(subtotal);
  const total = subtotal + delivery;

  $('cartSubtotal').textContent = formatRWF(subtotal);
  $('cartDelivery').textContent = subtotal === 0 ? 'Calculated at checkout' : (delivery === 0 ? 'Free' : formatRWF(delivery));
  $('cartTotal').textContent = formatRWF(total);

  renderCartItems();
}

function renderCartItems() {
  const container = $('cartItems');
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🧺</div>
        <p>Your cart is empty.</p>
        <a href="#shop" class="btn btn-primary btn-small" id="emptyCartShop">Start Shopping</a>
      </div>
    `;
    const shopLink = container.querySelector('#emptyCartShop');
    if (shopLink) shopLink.addEventListener('click', () => closeCart());
    return;
  }

  container.innerHTML = cart.map((item) => {
    const p = getProductById(item.id);
    if (!p) return '';
    const lineTotal = p.price * item.qty;
    return `
      <div class="cart-item">
        <img class="cart-item-img" src="${p.image}" alt="${escapeHtml(p.name)}" />
        <div class="cart-item-info">
          <p class="cart-item-name">${escapeHtml(p.name)}</p>
          <p class="cart-item-price">${formatRWF(p.price)} ${escapeHtml(p.unit)}</p>
          <div class="cart-qty" aria-label="Quantity controls for ${escapeHtml(p.name)}">
            <button class="qty-btn" data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <span class="cart-line-total">${formatRWF(lineTotal)}</span>
          <button class="remove-item" data-remove="${p.id}" aria-label="Remove ${escapeHtml(p.name)}">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('[data-qty]').forEach((btn) => {
    btn.addEventListener('click', () => changeQty(btn.dataset.qty, Number(btn.dataset.delta)));
  });
  container.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.remove));
  });
}

function openCart() {
  $('cartOverlay').classList.add('open');
  $('cartOverlay').setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}
function closeCart() {
  $('cartOverlay').classList.remove('open');
  $('cartOverlay').setAttribute('aria-hidden', 'true');
  syncBodyScroll();
}

/* ---------- Checkout (demo) ---------- */
function openCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty. Add some fruits first.');
    openCart();
    return;
  }
  renderCheckoutSummary();
  $('checkoutForm').style.display = 'block';
  $('orderSuccess').style.display = 'none';
  $('checkoutForm').reset();
  $('checkoutModal').classList.add('open');
  $('checkoutModal').setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeCheckout() {
  $('checkoutModal').classList.remove('open');
  $('checkoutModal').setAttribute('aria-hidden', 'true');
  syncBodyScroll();
}

function renderCheckoutSummary() {
  const summary = $('checkoutSummary');
  const totalEl = $('checkoutTotal');
  if (!summary || !totalEl) return;

  if (cart.length === 0) {
    summary.innerHTML = '<p style="color:#777;font-size:0.9rem;">Your cart is empty.</p>';
    totalEl.textContent = formatRWF(0);
    return;
  }

  const subtotal = cartSubtotal();
  const delivery = deliveryAmount(subtotal);
  const total = subtotal + delivery;

  const itemsHtml = cart.map((item) => {
    const p = getProductById(item.id);
    if (!p) return '';
    return `
      <div class="summary-item">
        <div class="summary-item-name">
          ${escapeHtml(p.name)}
          <small>${item.qty} x ${formatRWF(p.price)} (${escapeHtml(p.unit)})</small>
        </div>
        <div class="summary-item-price">${formatRWF(p.price * item.qty)}</div>
      </div>
    `;
  }).join('');

  const deliveryHtml = `
    <div class="summary-item">
      <div class="summary-item-name">Delivery<small>${subtotal >= FREE_DELIVERY_MIN ? 'Free delivery applied' : 'Standard delivery'}</small></div>
      <div class="summary-item-price">${delivery === 0 ? 'Free' : formatRWF(delivery)}</div>
    </div>
  `;

  summary.innerHTML = itemsHtml + deliveryHtml;
  totalEl.textContent = formatRWF(total);
}

function placeOrder(e) {
  e.preventDefault();
  if (cart.length === 0) {
    showToast('Your cart is empty.');
    return;
  }
  // Demo checkout: no real payment processing.
  const ref = 'FF-' + Date.now().toString().slice(-8) + '-' + Math.floor(100 + Math.random() * 900);
  $('orderRef').textContent = ref;
  $('checkoutForm').style.display = 'none';
  $('orderSuccess').style.display = 'block';

  cart = [];
  saveCart();
  updateCartUI();
  showToast('Order placed (demo). Thank you!');
}

/* ---------- Promo / Forms ---------- */
async function copyPromo() {
  const code = $('promoCode').textContent.trim();
  try {
    await navigator.clipboard.writeText(code);
    showToast(`Promo code "${code}" copied.`);
  } catch (e) {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = code;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`Promo code "${code}" copied.`);
    } catch (err) {
      showToast(`Promo code: ${code}`);
    }
    document.body.removeChild(ta);
  }
}

function handleContactSubmit(e) {
  e.preventDefault();
  const name = $('contactName').value.trim();
  const note = $('contactFormNote');
  note.classList.remove('error');
  note.textContent = `Thank you${name ? ', ' + name : ''}! Your message was received (demo). We'll get back to you soon.`;
  e.target.reset();
  showToast('Message sent (demo).');
}

function handleNewsletterSubmit(e) {
  e.preventDefault();
  const email = $('newsletterEmail').value.trim();
  const note = $('newsletterNote');
  note.classList.remove('error');
  note.textContent = `Thanks! ${email} has been subscribed (demo).`;
  e.target.reset();
  showToast('Subscribed successfully (demo).');
}

/* ---------- Info modal ---------- */
function openInfoModal(title, html) {
  $('infoModalTitle').textContent = title;
  $('infoModalBody').innerHTML = html;
  $('infoModal').classList.add('open');
  $('infoModal').setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeInfoModal() {
  $('infoModal').classList.remove('open');
  $('infoModal').setAttribute('aria-hidden', 'true');
  syncBodyScroll();
}

function syncBodyScroll() {
  const cartOpen = $('cartOverlay').classList.contains('open');
  const checkoutOpen = $('checkoutModal').classList.contains('open');
  const infoOpen = $('infoModal').classList.contains('open');
  if (!cartOpen && !checkoutOpen && !infoOpen) {
    document.body.classList.remove('modal-open');
  }
}

function showDeliveryInfo() {
  openInfoModal('Delivery Information', `
    <div class="info-content">
      <div class="info-block">
        <h4>Delivery Areas (Kigali)</h4>
        <p>We currently serve selected areas in Kigali, including Gasabo, Kicukiro, and Nyarugenge. Delivery availability may vary by location.</p>
      </div>
      <div class="info-block">
        <h4>Delivery Fee</h4>
        <p>Standard delivery fee: <strong>${formatRWF(DELIVERY_FEE)}</strong>. Orders of <strong>${formatRWF(FREE_DELIVERY_MIN)}+</strong> qualify for free delivery.</p>
      </div>
      <div class="info-block">
        <h4>Delivery Time</h4>
        <p>Same-day or next-day delivery depending on order time and location. You’ll be contacted to confirm delivery details.</p>
      </div>
      <div class="info-block">
        <h4>Note</h4>
        <p>This is a demo website. For real orders, contact FreshFruit directly.</p>
      </div>
    </div>
  `);
}

function showFAQ() {
  openInfoModal('Frequently Asked Questions', `
    <div class="info-content">
      <div class="info-block">
        <h4>How do I place an order?</h4>
        <p>Browse the shop, add fruits to your cart, and proceed to checkout. This demo shows the ordering flow.</p>
      </div>
      <div class="info-block">
        <h4>What payment methods do you accept?</h4>
        <p>Planned options include Mobile Money (MTN MoMo / Airtel Money), cash on delivery, and bank cards. Online payments require merchant integration.</p>
      </div>
      <div class="info-block">
        <h4>Are the fruits fresh?</h4>
        <p>Yes. FreshFruit focuses on quality and freshness, with careful selection and handling.</p>
      </div>
      <div class="info-block">
        <h4>Do you deliver outside Kigali?</h4>
        <p>Currently focused on Kigali. Expansion to other areas can be added as the business grows.</p>
      </div>
    </div>
  `);
}

/* ---------- Toast ---------- */
let toastTimer = null;
function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
