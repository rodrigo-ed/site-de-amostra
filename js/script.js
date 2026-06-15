/* ═══════════════════════════════════════════════
 CONFIGURAÇÃO — edite aqui
═══════════════════════════════════════════════ */
const CONFIG = {
    storeName: "TechStore",
    whatsapp: "5581991246738",  // ← número do comerciante (DDI+DDD+número)
    currency: "R$",
    deliveryFee: 12.00,
};

const PRODUCTS = [
    // ── Capas & Proteção
    { id: 1, name: "Capa MagSafe Premium", cat: "Capas & Proteção", compat: "iPhone 14/15", price: 89.90, emoji: "📱", desc: "Silicone líquido com suporte MagSafe integrado. Proteção militar drop-test 2m." },
    { id: 2, name: "Capinha Anti-Impacto", cat: "Capas & Proteção", compat: "Samsung/Moto/Xiaomi", price: 39.90, emoji: "🛡️", desc: "TPU dupla camada resistente. Disponível para os principais modelos." },
    { id: 3, name: "Película Vidro 9H (Kit 2)", cat: "Capas & Proteção", compat: "Vários modelos", price: 24.90, emoji: "🔲", desc: "Vidro temperado 9H com oleofóbico, borda preta. Kit com 2 unidades." },
    { id: 4, name: "Capa Notebook 15.6\"", cat: "Capas & Proteção", compat: "Universal 15.6\"", price: 69.00, emoji: "💼", desc: "Neoprene acolchoado, zíper YKK, bolso frontal. Compatível com qualquer marca." },
    // ── Carregamento
    { id: 5, name: "Carregador 65W GaN", cat: "Carregamento", compat: "USB-C / USB-A", price: 149.90, emoji: "⚡", desc: "GaN compact, 2x USB-C + 1x USB-A. Carrega notebook + 2 celulares ao mesmo tempo." },
    { id: 6, name: "Cabo USB-C 240W 2m", cat: "Carregamento", compat: "USB-C", price: 49.90, emoji: "🔌", desc: "Nylon trançado, suporta 240W e transferência 40Gbps. Certificado USB4." },
    { id: 7, name: "Carregador Wireless 15W", cat: "Carregamento", compat: "Qi / MagSafe", price: 79.90, emoji: "🔋", desc: "15W MagSafe e 10W Qi. Design flat, LED indicador. Cabo USB-C incluído." },
    { id: 8, name: "Power Bank 20000mAh", cat: "Carregamento", compat: "Universal", price: 189.00, emoji: "🪫", desc: "20000mAh, saída 22.5W, display LED. Carrega notebook via USB-C PD." },
    // ── Áudio
    { id: 9, name: "Fone TWS ANC Pro", cat: "Áudio", compat: "Bluetooth 5.3", price: 259.90, emoji: "🎧", desc: "Cancelamento de ruído ativo, 30h de bateria, driver 12mm, IPX5." },
    { id: 10, name: "Headset Gamer USB", cat: "Áudio", compat: "PC / Notebook", price: 199.90, emoji: "🎮", desc: "Driver 50mm, microfone com cancelamento de ruído, RGB, virtual 7.1." },
    { id: 11, name: "Fone com Fio USB-C Hi-Res", cat: "Áudio", compat: "USB-C", price: 59.90, emoji: "🎵", desc: "Hi-Res Audio, DAC integrado, microfone omnidirecional, controle inline." },
    // ── Periféricos
    { id: 12, name: "Mouse Sem Fio Silent", cat: "Periféricos", compat: "2.4GHz / BT", price: 129.90, emoji: "🖱️", desc: "Dual mode 2.4GHz + Bluetooth. Bateria 90 dias. Silent click. Ergonômico." },
    { id: 13, name: "Teclado Mecânico 75%", cat: "Periféricos", compat: "USB / Bluetooth", price: 299.00, emoji: "⌨️", desc: "Switch Outemu Red, retroiluminado RGB, conexão tripla (USB+BT5+2.4G)." },
    { id: 14, name: "Hub USB-C 7-em-1", cat: "Periféricos", compat: "USB-C", price: 139.90, emoji: "🔗", desc: "HDMI 4K, 3x USB-A, SD/microSD, USB-C PD 100W passthrough. Alumínio." },
    { id: 15, name: "Suporte Notebook Ajustável", cat: "Periféricos", compat: "Universal", price: 89.90, emoji: "🖥️", desc: "Alumínio, 6 ângulos, ergonômico, ventilação otimizada. Dobrável compacto." },
    { id: 16, name: "Mousepad XXL 90×40cm", cat: "Periféricos", compat: "Universal", price: 69.90, emoji: "🟦", desc: "Superfície Speed, base antiderrapante 5mm, bordas costuradas reforçadas." },
];

/* ═══════════════════════════════════════════════
   ESTADO
═══════════════════════════════════════════════ */
let cart = {};
let activeCategory = "Todos";
const categories = ["Todos", ...new Set(PRODUCTS.map(p => p.cat))];

/* ═══════════════════════════════════════════════
   RENDER
═══════════════════════════════════════════════ */
function initCategories() {
    const wrap = document.getElementById('categoriesWrap');
    categories.forEach(c => {
        const btn = document.createElement('button');
        btn.className = 'cat-btn' + (c === activeCategory ? ' active' : '');
        btn.textContent = c;
        btn.onclick = () => filterCategory(c);
        wrap.appendChild(btn);
    });
}

function filterCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll('.cat-btn').forEach((b, i) => {
        b.classList.toggle('active', categories[i] === cat);
    });
    document.getElementById('sectionTitle').textContent =
        cat === "Todos" ? "Todos os Produtos" : cat;
    renderProducts();
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const filtered = activeCategory === "Todos"
        ? PRODUCTS
        : PRODUCTS.filter(p => p.cat === activeCategory);

    document.getElementById('sectionCount').textContent =
        `${filtered.length} produto${filtered.length !== 1 ? 's' : ''}`;

    grid.innerHTML = '';
    filtered.forEach((p, i) => {
        const inCart = cart[p.id] || 0;
        const el = document.createElement('div');
        el.className = 'card';
        el.style.animationDelay = `${i * 0.04}s`;
        el.innerHTML = `
      <div class="card-img">${p.emoji}</div>
      <div class="card-body">
        <div class="card-meta">
          <span class="card-tag">${p.cat}</span>
          <span class="card-compat">${p.compat}</span>
        </div>
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-footer">
          <div class="card-price">
            <small>${CONFIG.currency}</small>
            ${fmtNum(p.price)}
          </div>
          <div id="ctrl-${p.id}">
            ${inCart === 0
                ? `<button class="add-btn" onclick="addItem(${p.id})">+</button>`
                : `<div class="qty-control">
                   <button class="qty-btn" onclick="changeQty(${p.id},-1)">−</button>
                   <span class="qty-num">${inCart}</span>
                   <button class="qty-btn" onclick="changeQty(${p.id},1)">+</button>
                 </div>`
            }
          </div>
        </div>
      </div>`;
        grid.appendChild(el);
    });
}

/* ═══════════════════════════════════════════════
   CART LOGIC
═══════════════════════════════════════════════ */
function addItem(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateAll();
    showToast("✓ Adicionado ao carrinho");
}

function changeQty(id, delta) {
    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) delete cart[id];
    updateAll();
}

function updateAll() {
    updateBadge();
    updateCartDrawer();
    renderProducts();
}

function updateBadge() {
    const total = Object.values(cart).reduce((a, b) => a + b, 0);
    const badge = document.getElementById('cartBadge');
    badge.textContent = total;
    badge.classList.remove('bump');
    void badge.offsetWidth;
    badge.classList.add('bump');
    document.getElementById('checkoutBtn').disabled = total === 0;
}

function updateCartDrawer() {
    const container = document.getElementById('cartItems');
    const items = Object.entries(cart);

    if (items.length === 0) {
        container.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <p>Carrinho vazio.<br>Adicione produtos para continuar!</p>
      </div>`;
        document.getElementById('drawerTotal').textContent = `${CONFIG.currency} 0,00`;
        return;
    }

    container.innerHTML = '';
    let subtotal = 0;
    items.forEach(([idStr, qty]) => {
        const p = PRODUCTS.find(x => x.id === +idStr);
        if (!p) return;
        subtotal += p.price * qty;
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
      <div class="ci-emoji">${p.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${p.name}</div>
        <div class="ci-price">${CONFIG.currency} ${fmtNum(p.price * qty)}</div>
      </div>
      <div class="ci-qty">
        <button class="ci-qty-btn" onclick="changeQty(${p.id},-1)">−</button>
        <span class="ci-qty-num">${qty}</span>
        <button class="ci-qty-btn" onclick="changeQty(${p.id},1)">+</button>
      </div>`;
        container.appendChild(el);
    });

    document.getElementById('drawerTotal').textContent =
        `${CONFIG.currency} ${fmtNum(subtotal)}`;
}

function subtotalValue() {
    return Object.entries(cart).reduce((acc, [idStr, qty]) => {
        const p = PRODUCTS.find(x => x.id === +idStr);
        return acc + (p ? p.price * qty : 0);
    }, 0);
}

/* ═══════════════════════════════════════════════
   MODALS / DRAWER
═══════════════════════════════════════════════ */
function toggleCart() {
    document.getElementById('cartDrawer').classList.contains('open') ? closeCart() : openCart();
}
function openCart() {
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeCart() {
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('overlay').classList.remove('open');
    document.body.style.overflow = '';
}
function openCheckout() {
    closeCart();
    buildOrderSummary();
    document.getElementById('modalOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
}
document.getElementById('modalOverlay').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
});

function toggleAddress() {
    const isDelivery = document.getElementById('deliveryType').value === 'delivery';
    document.getElementById('addressFields').style.display = isDelivery ? '' : 'none';
}

function buildOrderSummary() {
    const box = document.getElementById('orderSummary');
    const sub = subtotalValue();
    const isDelivery = document.getElementById('deliveryType').value === 'delivery';
    const fee = isDelivery ? CONFIG.deliveryFee : 0;
    const total = sub + fee;

    let html = '<h3>Resumo do pedido</h3>';
    Object.entries(cart).forEach(([idStr, qty]) => {
        const p = PRODUCTS.find(x => x.id === +idStr);
        if (!p) return;
        html += `<div class="os-item"><span>${qty}x ${p.name}</span><span>${CONFIG.currency} ${fmtNum(p.price * qty)}</span></div>`;
    });
    if (fee > 0) html += `<div class="os-item"><span>📦 Taxa de entrega</span><span>${CONFIG.currency} ${fmtNum(fee)}</span></div>`;
    html += `<div class="os-total"><span>Total</span><span>${CONFIG.currency} ${fmtNum(total)}</span></div>`;
    box.innerHTML = html;
}

/* ═══════════════════════════════════════════════
   WHATSAPP
═══════════════════════════════════════════════ */
function sendWhatsApp() {
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const delivery = document.getElementById('deliveryType').value;
    const address = document.getElementById('custAddress').value.trim();
    const city = document.getElementById('custCity').value.trim();
    const comp = document.getElementById('custComp').value.trim();
    const payment = document.getElementById('custPayment').value;
    const obs = document.getElementById('custObs').value.trim();

    if (!name) { showToast("Informe seu nome"); return; }
    if (!phone) { showToast("Informe seu WhatsApp"); return; }
    if (delivery === 'delivery' && !address) { showToast("Informe seu endereço"); return; }

    const sub = subtotalValue();
    const fee = delivery === 'delivery' ? CONFIG.deliveryFee : 0;
    const total = sub + fee;

    let msg = `*NOVO PEDIDO — ${CONFIG.storeName}*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `*Cliente:* ${name}\n`;
    msg += `*WhatsApp:* ${phone}\n`;

    if (delivery === 'delivery') {
        msg += `\n*Entrega:* Delivery\n`;
        msg += `*Endereço:* ${address}`;
        if (comp) msg += `, ${comp}`;
        if (city) msg += ` — ${city}`;
        msg += `\n`;
    } else {
        msg += `\n*Entrega:* Retirada na loja\n`;
    }

    msg += `\n*ITENS DO PEDIDO:*\n`;
    Object.entries(cart).forEach(([idStr, qty]) => {
        const p = PRODUCTS.find(x => x.id === +idStr);
        if (!p) return;
        msg += `• ${qty}x ${p.name} (${p.compat}) — ${CONFIG.currency} ${fmtNum(p.price * qty)}\n`;
    });

    msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
    if (fee > 0) msg += `Frete: ${CONFIG.currency} ${fmtNum(fee)}\n`;
    msg += `*Total: ${CONFIG.currency} ${fmtNum(total)}*\n`;
    msg += `*Pagamento:* ${payment}\n`;
    if (obs) msg += `\n*Obs:* ${obs}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `Pedido via catálogo digital TechStore`;

    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
}

/* ═══════════════════════════════════════════════
    UTILS
═══════════════════════════════════════════════ */
function fmtNum(n) {
    return n.toFixed(2).replace('.', ',');
}

let toastTimer;
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ═══════════════════════════════════════════════
    INIT
═══════════════════════════════════════════════ */
initCategories();
renderProducts();