// ── DATA PRODUK ─────────────────────────────────────────────────────────────
const produkData = [
  { id: 1, nama: "Rendang Padang Premium", penjual: "Dapur Minang Bu Yetti", harga: 85000, asli: 100000, emoji: "🍖", kategori: "makanan", bg: "#fff3e0", badge: "Best Seller" },
  { id: 2, nama: "Keripik Tempe Renyah", penjual: "UMKM Kang Ade", harga: 25000, asli: 30000, emoji: "🫘", kategori: "makanan", bg: "#f3e5f5", badge: "Diskon" },
  { id: 3, nama: "Kopi Arabika Gayo", penjual: "Kopi Nusantara", harga: 75000, asli: 90000, emoji: "☕", kategori: "minuman", bg: "#efebe9", badge: "Organik" },
  { id: 4, nama: "Teh Herbal Jahe Merah", penjual: "Kebun Sehat", harga: 35000, asli: 45000, emoji: "🫖", kategori: "minuman", bg: "#e8f5e9", badge: "Sehat" },
  { id: 5, nama: "Tas Anyaman Rotan", penjual: "Kerajinan Bu Sari", harga: 150000, asli: 180000, emoji: "👜", kategori: "kerajinan", bg: "#fce4ec", badge: "Handmade" },
  { id: 6, nama: "Batik Tulis Solo", penjual: "Batik Wijaya", harga: 250000, asli: 300000, emoji: "🎨", kategori: "fashion", bg: "#e3f2fd", badge: "Eksklusif" },
  { id: 7, nama: "Dodol Garut Original", penjual: "Oleh-oleh Garut", harga: 45000, asli: 55000, emoji: "🍬", kategori: "makanan", bg: "#fff8e1", badge: "Khas" },
  { id: 8, nama: "Emping Melinjo Pedas", penjual: "Snack Lokal Banten", harga: 30000, asli: 35000, emoji: "🫙", kategori: "makanan", bg: "#f1f8e9", badge: "Pedas" },
  { id: 9, nama: "Sirup Markisa Asli", penjual: "Buah Segar Medan", harga: 40000, asli: 50000, emoji: "🍹", kategori: "minuman", bg: "#fce4ec", badge: "Segar" },
  { id: 10, nama: "Gelang Manik Bali", penjual: "Kerajinan Bali Indah", harga: 55000, asli: 70000, emoji: "📿", kategori: "kerajinan", bg: "#e8eaf6", badge: "Unik" },
  { id: 11, nama: "Kebaya Modern Bordir", penjual: "Butik Nusantara", harga: 320000, asli: 400000, emoji: "👘", kategori: "fashion", bg: "#fdf6ec", badge: "Elegan" },
  { id: 12, nama: "Sambal Bajak Kemasan", penjual: "Dapur Bu Tini", harga: 28000, asli: 35000, emoji: "🌶️", kategori: "makanan", bg: "#ffebee", badge: "Pedas" },
];

let cart = [];
let kategoriAktif = "semua";

// ── RENDER PRODUK ─────────────────────────────────────────────────────────────
function renderProduk(data) {
  const grid = document.getElementById("produkGrid");
  if (data.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#6b7280;padding:60px 0;font-size:16px">Tidak ada produk di kategori ini 😢</div>`;
    return;
  }
  grid.innerHTML = data.map((p, i) => `
    <div class="produk-card" style="animation-delay:${i * 0.06}s">
      <div class="produk-img" style="background:${p.bg}">
        <span>${p.emoji}</span>
        ${p.badge ? `<span class="produk-badge">${p.badge}</span>` : ""}
      </div>
      <div class="produk-info">
        <div class="produk-kategori">${p.kategori}</div>
        <div class="produk-nama">${p.nama}</div>
        <div class="produk-penjual">🏪 ${p.penjual}</div>
        <div class="produk-bawah">
          <div class="produk-harga">
            <small>Rp ${p.asli.toLocaleString("id")}</small>
            Rp ${p.harga.toLocaleString("id")}
          </div>
          <button class="btn-add" onclick="tambahKeKeranjang(${p.id})" title="Tambah ke keranjang">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

// ── FILTER KATEGORI ───────────────────────────────────────────────────────────
function filterKategori(kat, btn) {
  kategoriAktif = kat;
  document.querySelectorAll(".kat-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const filtered = kat === "semua" ? produkData : produkData.filter(p => p.kategori === kat);
  renderProduk(filtered);
}

// ── CART ──────────────────────────────────────────────────────────────────────
function tambahKeKeranjang(id) {
  const produk = produkData.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...produk, qty: 1 });
  }
  updateCart();
  showToast(`${produk.emoji} ${produk.nama} ditambahkan!`);
}

function updateQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  updateCart();
}

function updateCart() {
  const total = cart.reduce((s, c) => s + c.harga * c.qty, 0);
  const totalQty = cart.reduce((s, c) => s + c.qty, 0);

  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("cartTotal").textContent = "Rp " + total.toLocaleString("id");

  const itemsEl = document.getElementById("cartItems");
  const footerEl = document.getElementById("cartFooter");

  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty">Keranjang masih kosong 😢</div>`;
    footerEl.style.display = "none";
  } else {
    footerEl.style.display = "block";
    itemsEl.innerHTML = cart.map(c => `
      <div class="cart-item">
        <div class="cart-item-emoji">${c.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-nama">${c.nama}</div>
          <div class="cart-item-harga">Rp ${(c.harga * c.qty).toLocaleString("id")}</div>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty(${c.id}, -1)">−</button>
          <span class="qty-num">${c.qty}</span>
          <button class="qty-btn" onclick="updateQty(${c.id}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }
}

function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  sidebar.classList.toggle("open");
  overlay.classList.toggle("open");
}

function checkout() {
  if (cart.length === 0) return;
  const total = cart.reduce((s, c) => s + c.harga * c.qty, 0);
  showToast(`✅ Pesanan Rp ${total.toLocaleString("id")} berhasil dibuat!`);
  cart = [];
  updateCart();
  toggleCart();
}

// ── TOAST ─────────────────────────────────────────────────────────────────────
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// ── INIT ──────────────────────────────────────────────────────────────────────
renderProduk(produkData);
