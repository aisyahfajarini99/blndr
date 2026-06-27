// ===========================================
//  BLNDR — script.js
//  Semua fungsi JavaScript ada di sini
// ===========================================

// ---------- 1. DATA PRODUK ----------
// Array = kumpulan data (daftar produk kita)
const products = [
  {
    id: 1,
    name: "Tropical Blast",
    desc: "Mangga, nanas, jeruk, dan kelapa segar",
    price: 35000,
    emoji: "🥭",
    bg: "orange",
    badge: "hot",
    badgeText: "Terlaris"
  },
  {
    id: 2,
    name: "Green Power",
    desc: "Bayam, apel hijau, lemon, dan jahe",
    price: 38000,
    emoji: "🥬",
    bg: "green",
    badge: "new",
    badgeText: "Baru"
  },
  {
    id: 3,
    name: "Berry Bliss",
    desc: "Stroberi, blueberry, raspberry, dan yogurt",
    price: 42000,
    emoji: "🍓",
    bg: "pink",
    badge: "promo",
    badgeText: "Promo"
  },
  {
    id: 4,
    name: "Purple Rain",
    desc: "Anggur ungu, bit, blackcurrant, dan susu almond",
    price: 40000,
    emoji: "🍇",
    bg: "purple",
    badge: "",
    badgeText: ""
  },
  {
    id: 5,
    name: "Sunrise Sip",
    desc: "Wortel, jeruk, kunyit, dan madu",
    price: 33000,
    emoji: "🍊",
    bg: "orange",
    badge: "hot",
    badgeText: "Favorit"
  },
  {
    id: 6,
    name: "Coco Dream",
    desc: "Pisang, kelapa muda, vanilla, dan susu oat",
    price: 36000,
    emoji: "🥥",
    bg: "green",
    badge: "new",
    badgeText: "Baru"
  },
  {
    id: 7,
    name: "Watermelon Wave",
    desc: "Semangka, lemon, mint segar, dan es batu",
    price: 30000,
    emoji: "🍉",
    bg: "pink",
    badge: "",
    badgeText: ""
  },
  {
    id: 8,
    name: "Avocado Dream",
    desc: "Alpukat, coklat, pisang, dan susu oat",
    price: 45000,
    emoji: "🥑",
    bg: "green",
    badge: "promo",
    badgeText: "Promo"
  }
];

// ---------- 2. KERANJANG BELANJA (CART) ----------
// Ambil data cart dari localStorage (penyimpanan browser)
// Kalau belum ada, mulai dengan array kosong []
let cart = JSON.parse(localStorage.getItem('blndr-cart')) || [];

// Fungsi untuk menyimpan cart ke localStorage
function saveCart() {
  localStorage.setItem('blndr-cart', JSON.stringify(cart));
}

// Fungsi untuk menambahkan produk ke cart
function addToCart(productId) {
  // Cari produk berdasarkan id
  const product = products.find(p => p.id === productId);

  // Cek apakah produk sudah ada di cart
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    // Kalau sudah ada, tambah jumlahnya
    existing.qty += 1;
  } else {
    // Kalau belum ada, tambahkan produk baru dengan qty 1
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartCount();
  showAlert(`🧃 ${product.name} ditambahkan ke keranjang!`);
}

// Fungsi untuk menghapus item dari cart
function removeFromCart(productId) {
  // Filter = buat array baru tanpa item yang dihapus
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartCount();
  renderCart(); // Refresh tampilan cart
}

// Fungsi untuk menghitung total item di cart
function getTotalItems() {
  // reduce = menjumlahkan semua qty
  return cart.reduce((total, item) => total + item.qty, 0);
}

// Fungsi untuk menghitung total harga
function getTotalPrice() {
  return cart.reduce((total, item) => total + (item.price * item.qty), 0);
}

// Fungsi untuk update angka di ikon keranjang
function updateCartCount() {
  const cartCount = document.querySelector('.cart-count');
  if (cartCount) {
    const total = getTotalItems();
    cartCount.textContent = total;
    // Sembunyikan badge kalau cart kosong
    cartCount.style.display = total > 0 ? 'flex' : 'none';
  }
}

// ---------- 3. FORMAT HARGA ----------
// Mengubah angka jadi format Rupiah
// Contoh: 35000 → "Rp 35.000"
function formatHarga(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

// ---------- 4. NOTIFIKASI ----------
// Menampilkan notifikasi pop-up sementara
function showAlert(message) {
  const alert = document.getElementById('alert');
  if (!alert) return;

  alert.textContent = message;
  alert.style.display = 'block';

  // Sembunyikan otomatis setelah 2.5 detik
  setTimeout(() => {
    alert.style.display = 'none';
  }, 2500);
}

// ---------- 5. RENDER PRODUK ----------
// Fungsi untuk menampilkan produk di halaman
function renderProducts(container, productList) {
  if (!container) return;

  // Kosongkan container dulu
  container.innerHTML = '';

  // Loop setiap produk dan buat HTML-nya
  productList.forEach(product => {
    const badgeHTML = product.badge
      ? `<span class="badge ${product.badge}">${product.badgeText}</span>`
      : '';

    // Template literal — cara modern menulis HTML di JS
    const cardHTML = `
      <div class="product-card">
        <div class="product-image ${product.bg}">
          ${product.emoji}
        </div>
        <div class="product-info">
          ${badgeHTML}
          <h3>${product.name}</h3>
          <p>${product.desc}</p>
          <div class="product-footer">
            <span class="price">${formatHarga(product.price)}</span>
            <button class="add-btn" onclick="addToCart(${product.id})">
              + Tambah
            </button>
          </div>
        </div>
      </div>
    `;

    // Masukkan HTML ke dalam container
    container.innerHTML += cardHTML;
  });
}

// ---------- 6. RENDER CART ----------
// Menampilkan isi keranjang belanja
function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartEmpty         = document.querySelector('.cart-empty');
  const cartSummary       = document.querySelector('.cart-summary');
  const subtotalEl        = document.getElementById('subtotal');
  const totalEl           = document.getElementById('grand-total');

  if (!cartItemsContainer) return;

  // Kalau cart kosong, tampilkan pesan kosong
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '';
    if (cartEmpty)   cartEmpty.style.display   = 'block';
    if (cartSummary) cartSummary.style.display = 'none';
    return;
  }

  // Kalau ada isi, sembunyikan pesan kosong
  if (cartEmpty)   cartEmpty.style.display   = 'none';
  if (cartSummary) cartSummary.style.display = 'block';

  // Buat HTML untuk setiap item di cart
  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p>${item.qty} x ${formatHarga(item.price)}</p>
      </div>
      <div class="cart-item-price">${formatHarga(item.price * item.qty)}</div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Hapus">
        🗑️
      </button>
    </div>
  `).join(''); // join('') = gabungkan semua string tanpa pemisah

  // Update total harga
  const subtotal = getTotalPrice();
  const ongkir = subtotal > 0 ? 10000 : 0;

  if (subtotalEl) subtotalEl.textContent = formatHarga(subtotal);
  if (totalEl)    totalEl.textContent    = formatHarga(subtotal + ongkir);
}

// ---------- 7. CHECKOUT ----------
function checkout() {
  if (cart.length === 0) {
    showAlert('⚠️ Keranjang kamu masih kosong!');
    return;
  }

  // Kosongkan cart setelah checkout
  cart = [];
  saveCart();
  updateCartCount();
  renderCart();
  showAlert('✅ Pesanan berhasil! Terima kasih sudah order di BLNDR!');
}

// ---------- 8. INISIALISASI HALAMAN ----------
// Kode ini jalan ketika halaman selesai dimuat
document.addEventListener('DOMContentLoaded', function() {

  // Update angka keranjang
  updateCartCount();

  // ---- HALAMAN HOME ----
  // Tampilkan 4 produk unggulan
  const featuredContainer = document.getElementById('featured-products');
  if (featuredContainer) {
    renderProducts(featuredContainer, products.slice(0, 4));
  }

  // ---- HALAMAN PRODUCTS ----
  // Tampilkan semua produk
  const allProductsContainer = document.getElementById('all-products');
  if (allProductsContainer) {
    renderProducts(allProductsContainer, products);
  }

  // ---- FITUR FILTER (di halaman Products) ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // Hapus class active dari semua tombol filter
      filterBtns.forEach(b => b.classList.remove('active'));
      // Tambahkan active ke tombol yang diklik
      this.classList.add('active');

      const filter = this.getAttribute('data-filter');
      let filtered = products;

      // Filter berdasarkan badge
      if (filter !== 'all') {
        filtered = products.filter(p => p.badge === filter);
      }

      renderProducts(allProductsContainer, filtered);
    });
  });

  // ---- HALAMAN CART ----
  renderCart();
});
