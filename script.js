// ====== CHAT ADMIN ======
function openChat() {
  let phone = "6285760281861"; // Ganti dengan nomor WhatsApp admin
  let message = encodeURIComponent(
    "Halo Admin, saya mau pesan Susu Kedelai Eyang Ju."
  );
  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}

// ====== KERANJANG BELANJA ======
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Tambah produk ke keranjang
function addToCart(productName, price) {
  let existingProduct = cart.find((item) => item.name === productName);
  if (existingProduct) {
    existingProduct.qty++;
  } else {
    cart.push({ name: productName, price: price, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${productName} ditambahkan ke keranjang.`);
}

// Menampilkan isi keranjang (untuk halaman checkout/cart)
// script.js - versi baru tombol qty berfungsi penuh

document.addEventListener("DOMContentLoaded", () => {
  displayCart();
});

function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartList = document.getElementById("cart-list");
  let totalPrice = 0;

  if (!cartList) return; // kalau bukan di halaman checkout

  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    totalPrice += item.price * item.qty;

    let div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-price">Rp ${item.price.toLocaleString()}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="updateQty(${index}, -1)">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
      </div>
      <button class="remove-btn" onclick="removeItem(${index})">Hapus</button>
    `;
    cartList.appendChild(div);
  });

  document.getElementById(
    "total-price"
  ).textContent = `Rp ${totalPrice.toLocaleString()}`;
}

function updateQty(index, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index]) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// checkout function example
function checkoutOrder() {
  alert("Pesanan berhasil diproses. Data akan dikirim ke admin.");
  localStorage.removeItem("cart");
  displayCart();
}

// Hapus produk dari keranjang
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Checkout - Simpan data pengiriman
function checkoutOrder() {
  let name = document.getElementById("customer-name").value;
  let phone = document.getElementById("customer-phone").value;
  let address = document.getElementById("customer-address").value;
  let payment = document.getElementById("payment-method").value;

  if (!name || !phone || !address || !payment) {
    alert("Harap isi semua data checkout!");
    return;
  }

  // Hitung total harga
  let totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  // Nomor pembayaran sesuai metode
  let paymentNumber = {
    GoPay: "08xxxxxxx (GoPay)",
    OVO: "08xxxxxxx (OVO)",
    Dana: "08xxxxxxx (Dana)",
    ShopeePay: "08xxxxxxx (ShopeePay)",
  };

  // Pesan untuk Admin
  let adminMessage = `*PESANAN BARU SUSU KEDELAI EYANG JU*%0A
Nama: ${name}%0A
No HP: ${phone}%0A
Alamat: ${address}%0A
Metode Pembayaran: ${payment}%0A
----------------------%0A`;

  cart.forEach((item) => {
    adminMessage += `${item.name} x ${item.qty} = Rp ${(
      item.price * item.qty
    ).toLocaleString()}%0A`;
  });

  adminMessage += `----------------------%0A
Total: Rp ${totalPrice.toLocaleString()}%0A
----------------------%0A
*Silakan transfer ke:* ${paymentNumber[payment]}%0A
Setelah transfer, *kirim bukti pembayaran* ini ke WhatsApp admin agar pesanan segera diproses.%0A
Terima kasih 🙏`;

  // Pesan untuk Pembeli
  let buyerMessage = `Terima kasih ${name} telah memesan *Susu Kedelai Eyang Ju*%0A
Total pesanan Anda: Rp ${totalPrice.toLocaleString()}%0A
Metode pembayaran: ${payment}%0A
Silakan transfer ke: ${paymentNumber[payment]}%0A
Jika sudah transfer, *balas chat ini dengan bukti pembayaran* agar pesanan segera kami proses.%0A
🙏 Terima kasih.`;

  // Nomor WhatsApp
  let adminPhone = "6285760281861"; // Ganti nomor admin
  let buyerPhone = phone.startsWith("62") ? phone : "62" + phone.substring(1);

  // Simpan keranjang
  localStorage.removeItem("cart");

  // Buka WA Admin terlebih dahulu
  window.open(`https://wa.me/${adminPhone}?text=${adminMessage}`, "_blank");

  // Tampilkan link untuk chat pembeli setelah ke admin
  setTimeout(() => {
    if (confirm("Buka chat WhatsApp ke pembeli untuk konfirmasi?")) {
      window.open(`https://wa.me/${buyerPhone}?text=${buyerMessage}`, "_blank");
    }
    // Kembali ke halaman utama
    window.location.href = "index.html";
  }, 1500);
}
function toggleMenu() {
  document.getElementById("nav-menu").classList.toggle("show");
}
function toggleMenu() {
  const menu = document.querySelector("nav ul");
  menu.classList.toggle("show");
}
