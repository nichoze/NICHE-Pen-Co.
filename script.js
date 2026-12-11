/* NICHÈ Pen Co. Complete Front-end Demo
   HTML + CSS + Vanilla JavaScript. Data is saved in this browser using localStorage.
   This is not a secure multi-user backend and does not process real payments. */
/* Product descriptions shown in the product preview (keyed by product id) */
const productDescriptions = {
  1: 'A smooth blue gel pen that glides across the page. Made for notes you will want to reread.',
  2: 'The timeless black ballpen. Clean lines, steady ink, and reliable for every page.',
  3: 'A classic red ballpen for corrections, highlights, and the little things that deserve attention.',
  4: 'The everyday blue ballpen. Simple, dependable, and always ready for your next note.',
  5: 'A ballpen dressed in soft florals, made for journals, letters, and gentle handwriting.',
  6: 'Two tips in one pen. Switch between strokes and let your ideas move as freely as you do.',
  7: 'A weighty metal pen with a polished finish. Made for signatures, meetings, and big decisions.',
  8: 'A fine tip for fine details. Neat, precise lines for planners, lists, and careful handwriting.',
  9: 'A fountain pen for writers who like to slow down. Every stroke feels deliberate and elegant.',
  10: 'A gel pen with a shimmer of glitter. Turn ordinary pages into something that sparkles.',
  11: 'A ballpen with a sweet heart design, perfect for love notes and favorite pages.',
  12: 'A playful kawaii ballpen that adds a little joy to every study session and sticky note.',
  13: 'A soft lavender gel pen with a dreamy glide. Calm color for calm, thoughtful writing.',
  14: 'Many colors in one pen. Organize, highlight, and sketch without ever switching tools.',
  15: 'A pastel cream pen with a gentle, quiet charm. Soft on the eyes and lovely in the hand.',
  16: 'A pastel pink pen for dreamers, planners, and everyone who loves a soft touch of color.',
  17: 'A sleek premium black ballpen with a refined finish. Understated, polished, and made to last.',
  18: 'Our signature gold ballpen. A little luxury for the words that matter most.',
  19: 'A rose gold ballpen with a warm, graceful shine. Elegant enough to give as a gift.',
  20: 'A smooth black gel pen with deep, bold ink. Crisp lines from the first stroke to the last.',
  21: 'A ballpen with a bright star design, made for wishes, doodles, and big dreams.',
  22: 'A see-through ballpen that shows off its inner workings. Simple, light, and effortlessly clean.',
  23: 'A white gel pen for dark pages and delicate details. Perfect for art, lettering, and accents.'
};
/* "Best for" line shown in the product preview (keyed by product id) */
const productUses = {
  1: 'Everyday notes and smooth journaling',
  2: 'School work, forms, and daily writing',
  3: 'Corrections, highlights, and checking work',
  4: 'Class notes and everyday writing',
  5: 'Journals, letters, and gentle handwriting',
  6: 'Planners, sketches, and creative notes',
  7: 'Signatures, meetings, and professional use',
  8: 'Planners, lists, and neat small handwriting',
  9: 'Letters, calligraphy, and slow writing',
  10: 'Decorating journals and festive notes',
  11: 'Love notes, cards, and favorite pages',
  12: 'Study sessions and sticky notes',
  13: 'Calm journaling and thoughtful writing',
  14: 'Color-coded notes and quick sketches',
  15: 'Soft-toned journaling and daily planning',
  16: 'Planners, diaries, and pastel setups',
  17: 'Office work and refined everyday writing',
  18: 'Gifts, signatures, and special moments',
  19: 'Gifts, desk styling, and elegant writing',
  20: 'Bold notes and crisp everyday writing',
  21: 'Doodles, wish lists, and playful notes',
  22: 'Everyday writing and clean, simple style',
  23: 'Dark pages, lettering, and art accents'
};
const defaultDescription = 'A lovely everyday writing essential from the NICHÈ collection.';
const starterProducts = [
  { id: 1, name: 'Blue Gel Pen', image: 'BlueGelPen', category: 'Gel', price: 25, stock: 18 },
  {
    id: 2,
    name: 'Classic Black Ballpen',
    image: 'ClassicBlackBallpen',
    category: 'Classic',
    price: 12,
    stock: 25,
  },
  {
    id: 3,
    name: 'Classic Red Ballpen',
    image: 'ClassicRedBallpen',
    category: 'Classic',
    price: 12,
    stock: 20,
  },
  {
    id: 4,
    name: 'Classic Blue Ballpen',
    image: 'ClassicBlueBallpen',
    category: 'Classic',
    price: 12,
    stock: 30,
  },
  {
    id: 5,
    name: 'Cute Floral Ballpen',
    image: 'CuteFloralBallpen',
    category: 'Cute',
    price: 22,
    stock: 0,
  },
  { id: 6, name: 'Dual Tip Pen', image: 'DualTipPen', category: 'Special', price: 35, stock: 10 },
  {
    id: 7,
    name: 'Executive Metal Pen',
    image: 'ExecutiveMetalPen',
    category: 'Special',
    price: 120,
    stock: 5,
  },
  {
    id: 8,
    name: 'Fine Tip Ballpen',
    image: 'FineTipBallpen',
    category: 'Classic',
    price: 18,
    stock: 15,
  },
  { id: 9, name: 'Fountain Pen', image: 'FountainPen', category: 'Special', price: 150, stock: 0 },
  {
    id: 10,
    name: 'Glitter Gel Pen',
    image: 'GlitterGelPen',
    category: 'Gel',
    price: 28,
    stock: 14,
  },
  {
    id: 11,
    name: 'Heart Design Ballpen',
    image: 'HeartDesignBallpen',
    category: 'Cute',
    price: 20,
    stock: 10,
  },
  {
    id: 12,
    name: 'Kawaii Ballpen',
    image: 'KawaiiBallpen',
    category: 'Cute',
    price: 25,
    stock: 12,
  },
  {
    id: 13,
    name: 'Lavender Gel Pen',
    image: 'LavenderGelPen',
    category: 'Gel',
    price: 25,
    stock: 16,
  },
  {
    id: 14,
    name: 'Multi-Color Pen',
    image: 'MultiColorPen',
    category: 'Special',
    price: 45,
    stock: 0,
  },
  {
    id: 15,
    name: 'Pastel Cream Pen',
    image: 'PastelCreamPen',
    category: 'Cute',
    price: 20,
    stock: 15,
  },
  {
    id: 16,
    name: 'Pastel Pink Pen',
    image: 'PastelPinkPen',
    category: 'Cute',
    price: 20,
    stock: 15,
  },
  {
    id: 17,
    name: 'Premium Black Ballpen',
    image: 'PremiumBlackBallpen',
    category: 'Special',
    price: 95,
    stock: 6,
  },
  {
    id: 18,
    name: 'Premium Gold Ballpen',
    image: 'PremiumGoldBallpen',
    category: 'Special',
    price: 110,
    stock: 6,
  },
  {
    id: 19,
    name: 'Rose Gold Ballpen',
    image: 'RoseGoldBallpen',
    category: 'Special',
    price: 105,
    stock: 0,
  },
  {
    id: 20,
    name: 'Smooth Gel Black Pen',
    image: 'SmoothGelBlackPen',
    category: 'Gel',
    price: 25,
    stock: 18,
  },
  {
    id: 21,
    name: 'Star Design Ballpen',
    image: 'StarDesignBallpen',
    category: 'Cute',
    price: 20,
    stock: 10,
  },
  {
    id: 22,
    name: 'Transparent Ballpen',
    image: 'TransparentBallpen',
    category: 'Classic',
    price: 10,
    stock: 20,
  },
  { id: 23, name: 'White Gel Pen', image: 'WhiteGelPen', category: 'Gel', price: 30, stock: 0 },
];
const STORE = {
  products: 'niche_complete_v3_products',
  cart: 'niche_complete_v3_cart',
  orders: 'niche_complete_v3_orders',
  users: 'niche_complete_v3_users',
  session: 'niche_complete_v3_session',
  wishlist: 'niche_complete_v3_wishlist',
};
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error('NICHÈ storage error:', error);
    toast('Your browser could not save this change. Check available storage.');
    return false;
  }
};
const escapeHTML = (value) =>
  String(value ?? '').replace(
    /[&<>\"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char],
  );
let products = read(STORE.products, starterProducts),
  cart = read(STORE.cart, []),
  orders = read(STORE.orders, []),
  users = read(STORE.users, []),
  wishlist = read(STORE.wishlist, []),
  session = read(STORE.session, null);
if (!Array.isArray(products) || !products.length) products = starterProducts.map((p) => ({ ...p }));
if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(orders)) orders = [];
if (!Array.isArray(users)) users = [];
if (!Array.isArray(wishlist)) wishlist = [];
let category = 'All',
  stockFilter = 'all',
  appliedCoupon = '',
  accountMode = 'login',
  toastTimer,
  checkoutAfterLogin = false;
const $ = (id) => document.getElementById(id),
  money = (n) => '₱' + Number(n || 0).toFixed(2),
  imagePath = (p) => 'images/' + p + '.jpg';
function toast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2500);
}
function persist() {
  save(STORE.products, products);
  save(STORE.cart, cart);
  save(STORE.orders, orders);
  save(STORE.users, users);
  save(STORE.wishlist, wishlist);
  save(STORE.session, session);
}
function imageFallback(img, name) {
  let tries = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'PNG'];
  let i = 0;
  img.onerror = () => {
    i++;
    if (i < tries.length) img.src = 'images/' + name + '.' + tries[i];
    else {
      img.onerror = null;
      img.alt = name + ' image not found — check your images folder';
      img.style.opacity = '.25';
    }
  };
}
function getDescription(p) {
  return p.description || productDescriptions[p.id] || defaultDescription;
}
function shortDescription(p) {
  const text = getDescription(p);
  const end = text.indexOf('. ');
  return end === -1 ? text : text.slice(0, end + 1);
}
function getBestFor(p) {
  return p.bestFor || productUses[p.id] || '';
}
function renderRelated(p) {
  const wrap = $('previewRelatedWrap');
  const related = products
    .filter((x) => x.id !== p.id && x.category === p.category)
    .sort((a, b) => (b.stock > 0) - (a.stock > 0))
    .slice(0, 3);
  wrap.hidden = !related.length;
  $('previewRelated').innerHTML = related
    .map(
      (x) =>
        `<button type="button" class="related-item" data-related="${x.id}" aria-label="View ${escapeHTML(x.name)}"><img src="${imagePath(x.image)}" alt="${escapeHTML(x.name)}"><span class="related-name">${escapeHTML(x.name)}</span><span class="related-price">${money(x.price)}</span></button>`
    )
    .join('');
  document.querySelectorAll('.related-item img').forEach((img) => {
    const item = products.find((x) => x.name === img.alt);
    if (item) imageFallback(img, item.image);
  });
}

function productCard(p) {
  let available = p.stock > 0,
    saved = wishlist.includes(p.id);
  return `<article class="product-card" data-open="${p.id}" tabindex="0" aria-label="View details for ${escapeHTML(p.name)}"><div class="product-image-wrap"><span class="stock-badge ${available ? '' : 'unavailable'}">${available ? '✓ AVAILABLE' : '✕ UNAVAILABLE'}</span><button type="button" class="heart-button ${saved ? 'saved' : ''}" data-wish="${p.id}" aria-pressed="${saved}" aria-label="${saved ? 'Remove from wishlist' : 'Add to wishlist'}">${saved ? '♥' : '♡'}</button><img class="product-image" src="${imagePath(p.image)}" alt="${escapeHTML(p.name)}"></div><div class="product-info"><div class="product-category">${escapeHTML(p.category)} collection</div><h3 class="product-name">${escapeHTML(p.name)}</h3><p class="product-blurb">${escapeHTML(shortDescription(p))}</p><div class="product-price">${money(p.price)}</div><div class="stock-line ${available ? '' : 'out'}">${available ? p.stock + ' pieces remaining' : 'Currently unavailable — 0 in stock'}</div><div class="product-actions"><button class="add-button" data-add="${p.id}" ${available ? '' : 'disabled'}>${available ? 'Add to Cart +' : 'Unavailable'}</button><button class="buy-button" data-buy="${p.id}" ${available ? '' : 'disabled'}>Buy Now →</button></div></div></article>`;
}
function renderProducts() {
  let q = $('searchInput').value.trim().toLowerCase();
  let list = products.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      (stockFilter === 'all' || (stockFilter === 'available' ? p.stock > 0 : p.stock <= 0)) &&
      (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)),
  );
  let sort = $('sortSelect').value;
  if (sort === 'price-low') list.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') list.sort((a, b) => b.price - a.price);
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'stock') list.sort((a, b) => b.stock - a.stock);
  $('productGrid').innerHTML = list.length
    ? list.map(productCard).join('')
    : '<div class="no-products">No pens found. Try another search or filter.</div>';
  $('productCount').textContent = list.length + ' products shown';
  document
    .querySelectorAll('.product-image')
    .forEach((img) =>
      imageFallback(
        img,
        img.closest('.product-card').querySelector('.product-name').textContent
          ? products.find((p) => p.name === img.alt)?.image
          : '',
      ),
    );
}
function getProduct(id) {
  return products.find((p) => p.id === Number(id));
}
function addToCart(id) {
  let p = getProduct(id);
  if (!p || p.stock <= 0) return toast('Sorry, this product is unavailable.');
  let item = cart.find((x) => x.id === p.id);
  if ((item?.quantity || 0) >= p.stock) return toast('You have reached the available stock.');
  if (item) item.quantity++;
  else cart.push({ id: p.id, quantity: 1 });
  persist();
  renderCart();
  toast(p.name + ' added to your cart.');
}
function changeQty(id, delta) {
  let item = cart.find((x) => x.id === Number(id)),
    p = getProduct(id);
  if (!item || !p) return;
  if (item.quantity + delta < 1) {
    cart = cart.filter((x) => x.id !== Number(id));
  } else if (item.quantity + delta > p.stock) {
    toast('Only ' + p.stock + ' pieces are available.');
    return;
  } else item.quantity += delta;
  persist();
  renderCart();
  renderProducts();
}
function removeCart(id) {
  cart = cart.filter((x) => x.id !== Number(id));
  persist();
  renderCart();
  toast('Item removed from cart.');
}
function subtotal() {
  return cart.reduce((sum, item) => sum + (getProduct(item.id)?.price || 0) * item.quantity, 0);
}
function cartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}
function renderCart() {
  $('cartCount').textContent = cartCount();
  $('drawerCount').textContent = '(' + cartCount() + ')';
  $('cartSubtotal').textContent = money(subtotal());
  $('cartItems').innerHTML = cart.length
    ? cart
        .map((item) => {
          let p = getProduct(item.id);
          if (!p) return '';
          return `<div class="cart-row"><img src="${imagePath(p.image)}" alt="${escapeHTML(p.name)}"><div><div class="cart-row-name">${escapeHTML(p.name)}</div><div class="cart-row-price">${money(p.price)} each</div><div class="quantity-controls"><button data-minus="${p.id}">−</button><span>${item.quantity}</span><button data-plus="${p.id}">+</button></div></div><div class="cart-row-side"><div class="cart-row-total">${money(p.price * item.quantity)}</div><button class="cart-remove-inline" data-remove="${p.id}" type="button" aria-label="Remove ${escapeHTML(p.name)} from cart">Remove</button></div></div>`;
        })
        .join('')
    : '<div class="empty-cart">Your cart is waiting for a little something.<br>Find a pen you love and add it here.</div>';
  document.querySelectorAll('.cart-row img').forEach((img) => {
    let p = products.find((x) => x.name === img.alt);
    if (p) imageFallback(img, p.image);
  });
  $('checkoutBtn').disabled = !cart.length;
}
function openPanel(id) {
  closeAll();
  const panel = $(id);
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
  $('overlay').classList.add('show');
}
function closeAll() {
  $$('.drawer,.modal').forEach((el) => {
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
  });
  $('overlay').classList.remove('show');
}
function $$(selector) {
  return [...document.querySelectorAll(selector)];
}
function openCart() {
  renderCart();
  $('cartDrawer').classList.add('open');
  $('cartDrawer').setAttribute('aria-hidden', 'false');
  $('overlay').classList.add('show');
}
function checkout() {
  if (!cart.length) return toast('Your cart is empty.');
  if (!session) {
    checkoutAfterLogin = true;
    toast('Please sign in or create an account before checkout.');
    openAccount();
    return;
  }
  const form = $('checkoutForm');
  form.elements.email.value = session.email || '';
  form.elements.name.value = session.name || '';
  form.elements.email.readOnly = true;
  closeAll();
  $('checkoutModal').classList.add('open');
  $('checkoutModal').setAttribute('aria-hidden', 'false');
  $('overlay').classList.add('show');
  updateTotals();
}
function discountAmount() {
  let s = subtotal();
  if (appliedCoupon === 'NICHOZE') return s * 0.35;
  if (appliedCoupon === 'WELCOME') return s * 0.25;
  return 0;
}
function updateTotals() {
  let s = subtotal(),
    ship = s >= 500 ? 0 : 50,
    d = discountAmount();
  $('checkoutSubtotal').textContent = money(s);
  $('shippingFee').textContent = ship === 0 ? 'FREE' : money(ship);
  $('discountValue').textContent = '-' + money(d);
  $('checkoutTotal').textContent = money(Math.max(0, s + ship - d));
}
$('applyCoupon').addEventListener('click', () => {
  let code = $('couponInput').value.trim().toUpperCase();
  if (code === 'NICHOZE' || code === 'WELCOME') {
    appliedCoupon = code;
    toast(code + ' discount applied!');
  } else {
    appliedCoupon = '';
    toast('Invalid coupon code. Try NICHOZE or WELCOME.');
  }
  updateTotals();
});
$('checkoutForm').addEventListener('change', (e) => {
  if (e.target.name === 'payment')
    $('paymentNote').textContent =
      e.target.value + ' selected. Demo checkout only; no actual payment is collected.';
});
$('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!session) {
    checkoutAfterLogin = true;
    closeAll();
    openAccount();
    return toast('Please sign in before placing an order.');
  }
  if (!cart.length) return toast('Your cart is empty.');
  for (let item of cart) {
    let p = getProduct(item.id);
    if (!p || item.quantity > p.stock) return toast('Stock changed. Please review your cart.');
  }
  let data = new FormData(e.target),
    s = subtotal(),
    ship = s >= 500 ? 0 : 50,
    d = discountAmount();
  let order = {
    id: 'NC' + Date.now().toString().slice(-7),
    date: new Date().toLocaleString(),
    customer: data.get('name').trim(),
    email: session.email,
    phone: data.get('phone').trim(),
    address: data.get('address').trim(),
    payment: data.get('payment'),
    items: cart.map((x) => ({
      id: x.id,
      name: getProduct(x.id).name,
      image: getProduct(x.id).image,
      price: getProduct(x.id).price,
      quantity: x.quantity,
    })),
    subtotal: s,
    shipping: ship,
    discount: d,
    total: Math.max(0, s + ship - d),
    status: 'Order placed',
  };
  cart.forEach((item) => (getProduct(item.id).stock -= item.quantity));
  orders.unshift(order);
  cart = [];
  appliedCoupon = '';
  persist();
  renderProducts();
  renderCart();
  closeAll();
  e.target.reset();
  $('couponInput').value = '';
  toast('Order ' + order.id + ' placed successfully!');
  showReceipt(order);
});
function showReceipt(o) {
  let msg = `Thank you, ${escapeHTML(o.customer)}!\nOrder number: ${escapeHTML(o.id)}\nPayment: ${escapeHTML(o.payment)}\nTotal: ${money(o.total)}\nStatus: ${escapeHTML(o.status)}\n\nYour order is saved in this browser's demo order history.`;
  alert(msg);
}
function updateHeaderAccount() {
  if (session) {
    $('accountBtn').textContent = 'Hi, ' + session.name.split(' ')[0] + ' ▾';
    $('accountBtn').title = 'Account options';
    $('accountBtn').setAttribute('aria-expanded', String(!$('accountMenu').hidden));
    $('accountBtn').onclick = () => {
      $('accountMenu').hidden = !$('accountMenu').hidden;
      $('accountBtn').setAttribute('aria-expanded', String(!$('accountMenu').hidden));
    };
  } else {
    $('accountBtn').textContent = 'Sign in';
    $('accountBtn').title = 'Sign in or create an account';
    $('accountBtn').setAttribute('aria-expanded', 'false');
    $('accountBtn').onclick = () => openAccount();
    $('accountMenu').hidden = true;
  }
}
$('viewOrdersMenu').addEventListener('click', () => {
  $('accountMenu').hidden = true;
  openOrders();
});
$('logoutBtn').addEventListener('click', () => {
  if (!session) return;
  if (confirm('Are you sure you want to log out of NICHÈ?')) {
    session = null;
    persist();
    updateHeaderAccount();
    closeAll();
    toast('You have been logged out.');
  }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.account-menu-wrap')) $('accountMenu').hidden = true;
});
function openAccount() {
  accountMode = 'login';
  $('accountTitle').textContent = 'Customer sign in';
  $('accountSubmit').textContent = 'Sign in';
  $('accountName').required = false;
  $('accountName').parentElement.style.display = 'none';
  $('toggleAccountMode').textContent = 'Need an account? Register';
  $('accountForm').reset();
  openPanel('accountModal');
}
$('toggleAccountMode').addEventListener('click', () => {
  accountMode = accountMode === 'login' ? 'register' : 'login';
  $('accountTitle').textContent =
    accountMode === 'login' ? 'Customer sign in' : 'Create an account';
  $('accountSubmit').textContent = accountMode === 'login' ? 'Sign in' : 'Create account';
  $('accountName').required = accountMode === 'register';
  $('accountName').parentElement.style.display = accountMode === 'login' ? 'none' : 'flex';
  $('toggleAccountMode').textContent =
    accountMode === 'login' ? 'Need an account? Register' : 'Already registered? Sign in';
});
$('accountForm').addEventListener('submit', (e) => {
  e.preventDefault();
  let name = $('accountName').value.trim(),
    email = $('accountEmail').value.trim().toLowerCase(),
    password = $('accountPassword').value;
  if (accountMode === 'register') {
    if (users.some((u) => u.email === email))
      return toast('An account with this email already exists.');
    users.push({ name, email, password });
    session = { name, email };
    toast('Account created. Welcome to NICHÈ!');
  } else {
    let user = users.find((u) => u.email === email && u.password === password);
    if (!user) return toast('Account not found. Register first or check your details.');
    session = { name: user.name, email: user.email };
    toast('Welcome back, ' + user.name + '!');
  }
  persist();
  updateHeaderAccount();
  closeAll();
  const continueCheckout = checkoutAfterLogin;
  checkoutAfterLogin = false;
  if (continueCheckout) checkout();
});
function sameCustomerOrder(o) {
  if (!session || !o) return false;
  const orderEmail = String(o.email || '')
    .trim()
    .toLowerCase();
  const accountEmail = String(session.email || '')
    .trim()
    .toLowerCase();
  const orderName = String(o.customer || '')
    .trim()
    .toLowerCase();
  const accountName = String(session.name || '')
    .trim()
    .toLowerCase();
  return (
    (orderEmail && accountEmail && orderEmail === accountEmail) ||
    (!orderEmail && orderName && accountName && orderName === accountName)
  );
}
function openOrders() {
  if (!session) return openAccount();
  // Match by account email first; use the account name only for older orders without an email.
  let mine = orders.filter(sameCustomerOrder);
  $('customerOrders').innerHTML = mine.length
    ? mine.map(customerOrderHTML).join('')
    : '<p class="muted">You have no orders yet. Orders placed while signed in will appear here.</p>';
  openPanel('ordersModal');
}
function customerOrderHTML(o) {
  const itemPhotos = o.items
    .map((i) => {
      const image = i.image || getProduct(i.id)?.image;
      return `<div class="ordered-product"><img src="${image ? imagePath(image) : ''}" alt="${escapeHTML(i.name)}" ${image ? '' : 'hidden'}><div><strong>${escapeHTML(i.name)}</strong><span>${i.quantity} × ${money(i.price)}</span></div></div>`;
    })
    .join('');
  const canCancel = o.status === 'Order placed' || o.status === 'Processing';
  const canConfirm = o.status === 'Out for delivery' || (o.status === 'Delivered' && !o.receivedAt);
  const received = Boolean(o.receivedAt);
  const canRemove = canCancel || received || o.status === 'Cancelled';
  return `<div class="order-card customer-order-card">
  <div class="customer-order-heading"><h3>Order ${escapeHTML(o.id)}</h3>${canRemove ? `<div class="customer-order-actions">${canCancel ? `<button class="cancel-order-button" data-cancel-order="${escapeHTML(o.id)}" type="button">Cancel order</button>` : ''}<button class="remove-order-button" data-delete-order="${escapeHTML(o.id)}" type="button">Remove order</button></div>` : ''}</div>
  <p class="customer-order-date">${escapeHTML(o.date)}</p>
  <div class="ordered-products">${itemPhotos}</div>
  <p><b>Total: ${money(o.total)}</b> · ${escapeHTML(o.payment)}</p>
  <p>Status: <b class="order-status-text">${escapeHTML(o.status)}</b></p>
  ${canConfirm ? `<button class="received-order-button" type="button" data-order-received="${escapeHTML(o.id)}">✓ I received this order</button>` : received ? `<p class="received-confirmation">✓ You confirmed that this order was received.</p>` : o.status === 'Cancelled' ? `<p class="cancelled-confirmation">This order has been cancelled.</p>` : o.status === 'Order placed' || o.status === 'Processing' ? `<p class="order-action-hint">You can cancel or remove this order before it is packed.</p>` : `<p class="order-action-hint">Cancellation and removal are unavailable once an order is packed.</p>`}
 </div>`;
}
function orderHTML(o) {
  return `<div class="order-card"><h3>Order ${escapeHTML(o.id)}</h3><p>${escapeHTML(o.date)} · ${o.items.map((i) => escapeHTML(i.name) + ' × ' + i.quantity).join(', ')}</p><p><b>Total: ${money(o.total)}</b> · ${escapeHTML(o.payment)}</p><p>Status: <b>${escapeHTML(o.status)}</b></p></div>`;
}
function toggleWish(id) {
  id = Number(id);
  wishlist.includes(id) ? (wishlist = wishlist.filter((x) => x !== id)) : wishlist.push(id);
  persist();
  $('wishCount').textContent = wishlist.length;
  renderProducts();
  if (previewProductId !== null && Number(previewProductId) === id) updatePreviewWish();
}
function updatePreviewWish() {
  if (previewProductId === null) return;
  const saved = wishlist.includes(Number(previewProductId));
  const btn = $('previewWish'),
    photoHeart = $('previewImageWish');
  btn.classList.toggle('saved', saved);
  btn.innerHTML = saved
    ? '<span class="wishlist-heart-icon" aria-hidden="true">♥</span><span>Added to Wishlist</span>'
    : '<span class="wishlist-heart-icon" aria-hidden="true">♡</span><span>Add to Wishlist</span>';
  btn.setAttribute('aria-pressed', String(saved));
  btn.setAttribute('aria-label', saved ? 'Remove from wishlist' : 'Add to wishlist');
  photoHeart.classList.toggle('saved', saved);
  photoHeart.textContent = saved ? '♥' : '♡';
  photoHeart.setAttribute('aria-pressed', String(saved));
  photoHeart.setAttribute('aria-label', saved ? 'Remove from wishlist' : 'Add to wishlist');
}
function openWishlist() {
  $('wishlistItems').innerHTML = wishlist.length
    ? wishlist
        .map((id) => {
          let p = getProduct(id);
          return p
            ? `<div class="cart-row wishlist-row"><img src="${imagePath(p.image)}" alt="${escapeHTML(p.name)}"><div><div class="cart-row-name">${escapeHTML(p.name)}</div><div>${money(p.price)}</div></div><div class="wishlist-actions"><button class="add-button" data-add="${p.id}" ${p.stock ? '' : 'disabled'}>Add</button><button class="remove-button wishlist-remove-button" data-unwish="${p.id}">Remove</button></div></div>`
            : '';
        })
        .join('')
    : '<div class="empty-cart">Your wishlist is empty.</div>';
  openPanel('wishlistModal');
}
function allowedOrderStatuses(status) {
  const map = {
    'Order placed': ['Order placed', 'Processing', 'Cancelled'],
    Processing: ['Processing', 'Packed', 'Cancelled'],
    Packed: ['Packed', 'Shipped'],
    Shipped: ['Shipped', 'Out for delivery'],
    'Out for delivery': ['Out for delivery'],
    Delivered: ['Delivered'],
    Cancelled: ['Cancelled'],
  };
  return map[status] || [status];
}
function adminStatusHint(status) {
  if (status === 'Order placed' || status === 'Processing')
    return 'The customer may cancel this order before it is packed.';
  if (status === 'Packed' || status === 'Shipped' || status === 'Out for delivery')
    return 'Cancellation is locked after packing. The customer confirms receipt.';
  if (status === 'Delivered') return 'The customer has confirmed receipt.';
  return 'This order has been cancelled.';
}
function updateOrderStatus(order, newStatus) {
  const allowed = allowedOrderStatuses(order.status);
  if (!allowed.includes(newStatus) || newStatus === order.status) return false;
  if (newStatus === 'Cancelled') {
    order.items.forEach((item) => {
      const product = getProduct(item.id);
      if (product) product.stock += Number(item.quantity) || 0;
    });
    order.cancelledAt = new Date().toLocaleString();
  }
  order.status = newStatus;
  order.updatedAt = new Date().toLocaleString();
  persist();
  renderProducts();
  return true;
}
function adminLogin() {
  if ($('adminPassword').value !== 'nicheadmin') return toast('Incorrect demo admin password.');
  $('adminLogin').hidden = true;
  $('adminPanel').hidden = false;
  renderAdmin('overview');
}
function renderAdmin(tab) {
  $$('[data-admin-tab]').forEach((b) => b.classList.toggle('active', b.dataset.adminTab === tab));
  let content = $('adminContent');
  if (tab === 'overview') {
    let revenue = orders.reduce((s, o) => s + o.total, 0);
    content.innerHTML = `<div class="stat-grid"><div class="stat-card"><span>Total products</span><strong>${products.length}</strong></div><div class="stat-card"><span>Total orders</span><strong>${orders.length}</strong></div><div class="stat-card"><span>Demo sales</span><strong>${money(revenue)}</strong></div></div><h3>Recent orders</h3>${orders.slice(0, 5).map(orderHTML).join('') || '<p class="muted">No orders have been placed.</p>'}`;
  }
  if (tab === 'products') {
    content.innerHTML = `<button class="primary-button admin-add" id="addProductBtn">+ Add product</button><div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>Product</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead><tbody>${products.map((p) => `<tr><td>${escapeHTML(p.name)}</td><td>${money(p.price)}</td><td>${p.stock}</td><td>${p.stock ? 'Available' : 'Unavailable'}</td><td><button data-edit="${p.id}">Edit</button><button data-delete="${p.id}">Delete</button></td></tr>`).join('')}</tbody></table></div>`;
  }
  if (tab === 'orders') {
    content.innerHTML = orders.length
      ? orders
          .map((o) => {
            const choices = allowedOrderStatuses(o.status);
            return `<div class="order-card admin-order-card"><div class="admin-order-heading"><h3>${escapeHTML(o.id)} — ${escapeHTML(o.customer)}</h3><button type="button" class="admin-remove-order" data-admin-delete-order="${escapeHTML(o.id)}">Remove order</button></div><p>${o.items.map((i) => escapeHTML(i.name) + ' × ' + i.quantity).join(', ')} · ${money(o.total)}</p><label>Update status<select data-status="${escapeHTML(o.id)}">${choices.map((s) => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></label><p class="order-action-hint">${adminStatusHint(o.status)}</p></div>`;
          })
          .join('')
      : '<p class="muted">No customer orders yet.</p>';
  }
}
$('adminBtn').addEventListener('click', () => {
  if (!$('adminPanel').hidden) {
    openPanel('adminModal');
    return;
  }
  $('adminLogin').hidden = false;
  $('adminPanel').hidden = true;
  $('adminPassword').value = '';
  openPanel('adminModal');
});
$('adminLoginBtn').addEventListener('click', adminLogin);
$('adminPassword').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') adminLogin();
});
// Admin navigation tabs live outside adminContent, so handle their clicks on the parent panel.
$('adminPanel').addEventListener('click', (e) => {
  const tab = e.target.closest('[data-admin-tab]');
  if (tab) {
    e.preventDefault();
    renderAdmin(tab.dataset.adminTab);
  }
});
$('adminContent').addEventListener('click', (e) => {
  let orderRemove = e.target.closest('[data-admin-delete-order]');
  if (orderRemove) {
    const orderId = orderRemove.dataset.adminDeleteOrder;
    const order = orders.find((o) => o.id === orderId);
    if (order && confirm('Permanently remove order ' + orderId + ' from the store records?')) {
      if (order.status === 'Order placed' || order.status === 'Processing') {
        order.items.forEach((item) => {
          const product = getProduct(item.id);
          if (product) product.stock += Number(item.quantity) || 0;
        });
      }
      orders = orders.filter((o) => o.id !== orderId);
      persist();
      renderProducts();
      renderAdmin('orders');
      toast('Order removed from admin records.');
    }
    return;
  }
  let tab = e.target.closest('[data-admin-tab]');
  if (tab) return renderAdmin(tab.dataset.adminTab);
  if (e.target.id === 'addProductBtn') {
    let name = prompt('Product name:');
    if (!name) return;
    let price = Number(prompt('Price in pesos:', '20')),
      stock = Number(prompt('Initial stock:', '10'));
    if (!Number.isFinite(price) || price < 0 || !Number.isInteger(stock) || stock < 0)
      return toast('Enter a valid price and whole-number stock.');
    let id = Math.max(0, ...products.map((p) => p.id)) + 1;
    products.push({
      id,
      name,
      image: name.replace(/[^a-z0-9]/gi, ''),
      category: prompt('Category: Classic, Gel, Cute, or Special', 'Special') || 'Special',
      price,
      stock,
    });
    persist();
    renderProducts();
    renderAdmin('products');
    toast('Product added. Add its matching image to the images folder.');
  }
  let edit = e.target.closest('[data-edit]');
  if (edit) {
    let p = getProduct(edit.dataset.edit);
    let price = Number(prompt('New price:', p.price)),
      stock = Number(prompt('New stock:', p.stock));
    if (Number.isFinite(price) && price >= 0 && Number.isInteger(stock) && stock >= 0) {
      p.price = price;
      p.stock = stock;
      persist();
      renderProducts();
      renderAdmin('products');
      toast('Product updated.');
    }
  }
  let del = e.target.closest('[data-delete]');
  if (del) {
    let p = getProduct(del.dataset.delete);
    if (confirm('Delete ' + p.name + '?')) {
      products = products.filter((x) => x.id !== p.id);
      cart = cart.filter((x) => x.id !== p.id);
      wishlist = wishlist.filter((x) => x !== p.id);
      persist();
      renderProducts();
      renderCart();
      renderAdmin('products');
      toast('Product deleted.');
    }
  }
});
$('adminContent').addEventListener('change', (e) => {
  const select = e.target.closest('[data-status]');
  if (!select) return;
  const order = orders.find((item) => item.id === select.dataset.status);
  if (!order) return;
  if (updateOrderStatus(order, select.value)) {
    toast('Order status updated to ' + select.value + '.');
    renderAdmin('orders');
  } else {
    toast('That status change is not allowed.');
    renderAdmin('orders');
  }
});
$('productGrid').addEventListener('click', (e) => {
  let wish = e.target.closest('[data-wish]');
  if (wish) {
    e.stopPropagation();
    toggleWish(wish.dataset.wish);
    return;
  }
  let add = e.target.closest('[data-add]');
  if (add) {
    e.stopPropagation();
    addToCart(add.dataset.add);
    return;
  }
  let buy = e.target.closest('[data-buy]');
  if (buy) {
    e.stopPropagation();
    let p = getProduct(buy.dataset.buy);
    if (!p || p.stock < 1) return;
    let existing = cart.find((x) => x.id === p.id);
    if (existing) {
      if (existing.quantity >= p.stock) return toast('No more stock available.');
      existing.quantity++;
    } else cart.push({ id: p.id, quantity: 1 });
    persist();
    renderCart();
    checkout();
    return;
  }
});
$('cartItems').addEventListener('click', (e) => {
  let plus = e.target.closest('[data-plus]'),
    minus = e.target.closest('[data-minus]'),
    remove = e.target.closest('[data-remove]');
  if (plus) changeQty(plus.dataset.plus, 1);
  if (minus) changeQty(minus.dataset.minus, -1);
  if (remove) removeCart(remove.dataset.remove);
});
$('wishlistItems').addEventListener('click', (e) => {
  let un = e.target.closest('[data-unwish]'),
    add = e.target.closest('[data-add]');
  if (un) {
    toggleWish(un.dataset.unwish);
    openWishlist();
  }
  if (add) addToCart(add.dataset.add);
});
$('customerOrders').addEventListener('click', (e) => {
  if (!session) return;
  const findOwnedOrder = (id) => orders.find((o) => o.id === id && sameCustomerOrder(o));
  const received = e.target.closest('[data-order-received]');
  if (received) {
    const order = findOwnedOrder(received.dataset.orderReceived);
    if (
      !order ||
      !(order.status === 'Out for delivery' || (order.status === 'Delivered' && !order.receivedAt))
    )
      return;
    if (confirm('Have you physically received order ' + order.id + '?')) {
      order.status = 'Delivered';
      order.receivedAt = new Date().toLocaleString();
      persist();
      openOrders();
      toast('Thank you! Your order is confirmed as received.');
    }
    return;
  }
  const cancel = e.target.closest('[data-cancel-order]');
  if (cancel) {
    const order = findOwnedOrder(cancel.dataset.cancelOrder);
    if (!order || !(order.status === 'Order placed' || order.status === 'Processing'))
      return toast('Orders can only be cancelled before they are packed.');
    if (confirm('Cancel order ' + order.id + '?')) {
      order.items.forEach((item) => {
        const product = getProduct(item.id);
        if (product) product.stock += item.quantity;
      });
      order.status = 'Cancelled';
      order.cancelledAt = new Date().toLocaleString();
      persist();
      renderProducts();
      openOrders();
      toast('Order cancelled. Stock has been restored.');
    }
    return;
  }
  const remove = e.target.closest('[data-delete-order]');
  if (remove) {
    const order = findOwnedOrder(remove.dataset.deleteOrder);
    if (
      !order ||
      !(
        order.status === 'Order placed' ||
        order.status === 'Processing' ||
        order.status === 'Cancelled' ||
        Boolean(order.receivedAt)
      )
    )
      return toast(
        'You can remove an order before it is packed, after cancellation, or after confirming receipt.',
      );
    const promptText = order.receivedAt
      ? 'Remove this received order ' + order.id + ' from your order history?'
      : order.status === 'Cancelled'
        ? 'Remove cancelled order ' + order.id + ' from your order history?'
        : 'Remove order ' + order.id + ' from your order history before it is packed?';
    if (confirm(promptText + ' This cannot be undone.')) {
      if (order.status === 'Order placed' || order.status === 'Processing') {
        order.items.forEach((item) => {
          const product = getProduct(item.id);
          if (product) product.stock += Number(item.quantity) || 0;
        });
      }
      orders = orders.filter((o) => o.id !== order.id);
      persist();
      renderProducts();
      openOrders();
      toast('Order removed from your history.');
    }
  }
});
$('categoryList').addEventListener('click', (e) => {
  let c = e.target.closest('[data-category]'),
    s = e.target.closest('[data-stock]');
  if (c) {
    category = c.dataset.category;
    stockFilter = 'all';
    $$('[data-category]').forEach((x) => x.classList.toggle('active', x === c));
    $$('[data-stock]').forEach((x) => x.classList.remove('active'));
  }
  if (s) {
    stockFilter = s.dataset.stock;
    category = 'All';
    $$('[data-category]').forEach((x) =>
      x.classList.toggle('active', x.dataset.category === 'All'),
    );
    $$('[data-stock]').forEach((x) => x.classList.toggle('active', x === s));
  }
  renderProducts();
});
$('searchInput').addEventListener('input', renderProducts);
$('sortSelect').addEventListener('change', renderProducts);
$('cartBtn').addEventListener('click', openCart);
$('wishlistBtn').addEventListener('click', openWishlist);
$('checkoutBtn').addEventListener('click', checkout);
$$('[data-close]').forEach((b) =>
  b.addEventListener('click', () => {
    if (b.dataset.close === 'account') checkoutAfterLogin = false;
    closeAll();
  }),
);
$('overlay').addEventListener('click', closeAll);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAll();
});

let previewProductId = null;
function openProductPreview(id) {
  const p = getProduct(id);
  if (!p) return;
  previewProductId = p.id;
  $('previewName').textContent = p.name;
  $('previewCategory').textContent = p.category.toUpperCase() + ' COLLECTION';
  $('previewPrice').textContent = money(p.price);
  $('previewDescription').textContent = getDescription(p);
  const bestFor = getBestFor(p);
  $('previewBestFor').hidden = !bestFor;
  $('previewBestFor').innerHTML = bestFor ? '<b>Best for:</b> ' + escapeHTML(bestFor) : '';
  renderRelated(p);
  $('previewStock').textContent =
    p.stock > 0 ? p.stock + ' pieces remaining' : 'Currently unavailable — 0 in stock';
  $('previewBadge').textContent = p.stock > 0 ? '✓ AVAILABLE' : '✕ UNAVAILABLE';
  $('previewBadge').classList.toggle('unavailable', p.stock <= 0);
  const img = $('previewImage');
  img.src = imagePath(p.image);
  img.alt = p.name;
  imageFallback(img, p.image);
  $('previewAdd').disabled = p.stock <= 0;
  $('previewBuy').disabled = p.stock <= 0;
  updatePreviewWish();
  $('previewAdd').textContent = p.stock > 0 ? 'Add to Cart +' : 'Unavailable';
  $('productPreviewModal').classList.add('open');
  $('productPreviewModal').setAttribute('aria-hidden', 'false');
  $('overlay').classList.add('show');
}
$('productGrid').addEventListener('click', (e) => {
  if (e.target.closest('button')) return;
  const card = e.target.closest('[data-open]');
  if (card) openProductPreview(card.dataset.open);
});
$('productGrid').addEventListener('keydown', (e) => {
  const card = e.target.closest('.product-card[data-open]');
  if (!card || e.target.closest('button')) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openProductPreview(card.dataset.open);
  }
});
function togglePreviewWishlist() {
  if (previewProductId === null) return;
  toggleWish(previewProductId);
  updatePreviewWish();
  toast(
    wishlist.includes(Number(previewProductId)) ? 'Added to wishlist ♥' : 'Removed from wishlist',
  );
}
$('previewRelated').addEventListener('click', (e) => {
  const item = e.target.closest('[data-related]');
  if (!item) return;
  openProductPreview(item.dataset.related);
  $('productPreviewModal').scrollTop = 0;
});
$('previewWish').addEventListener('click', togglePreviewWishlist);
$('previewImageWish').addEventListener('click', togglePreviewWishlist);
$('previewAdd').addEventListener('click', () => {
  if (previewProductId !== null) addToCart(previewProductId);
  closeAll();
});
$('previewBuy').addEventListener('click', () => {
  if (previewProductId === null) return;
  const p = getProduct(previewProductId);
  if (!p || p.stock < 1) return;
  let item = cart.find((x) => x.id === p.id);
  if (item) {
    if (item.quantity >= p.stock) return toast('No more stock available.');
    item.quantity++;
  } else cart.push({ id: p.id, quantity: 1 });
  persist();
  renderCart();
  closeAll();
  checkout();
});

updateHeaderAccount();
$('wishCount').textContent = wishlist.length;
renderProducts();
renderCart();
