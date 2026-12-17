"use strict";

// ===== Dữ liệu =====
let products = [
  { id: 1, name: "Cà phê hạt Arabica 500g", price: 185000, stock: 20 },
  { id: 2, name: "Trà xanh Thái Nguyên 200g", price: 95000, stock: 15 },
  { id: 3, name: "Sữa tươi tiệt trùng 1L", price: 36000, stock: 30 },
  { id: 4, name: "Mì gói thùng 30 gói", price: 128000, stock: 10 },
  { id: 5, name: "Bánh quy bơ hộp 400g", price: 72000, stock: 0 },
];
let cart = [];    // [{ id, qty }]
let orders = [];  // [{ id, items, total, date }]
let nextProductId = 6;
let nextOrderId = 1;

// ===== Tiện ích =====
const $ = id => document.getElementById(id);
const money = n => n.toLocaleString("vi-VN") + "₫";
const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let toastTimer;
function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
}

// ===== Hiển thị =====
function render() {
  // Số liệu tổng quan
  $("statRevenue").textContent = money(orders.reduce((sum, o) => sum + o.total, 0));
  $("statOrders").textContent = orders.length;
  $("statProducts").textContent = products.length;

  // Danh sách sản phẩm
  $("productList").innerHTML = products.length ? `
    <table>
      <thead><tr><th>Tên sản phẩm</th><th class="right">Giá</th><th class="right">Tồn kho</th><th></th></tr></thead>
      <tbody>
      ${products.map(p => `
        <tr>
          <td class="name">${esc(p.name)}</td>
          <td data-lbl="Giá" class="right">${money(p.price)}</td>
          <td data-lbl="Tồn kho" class="right">${p.stock > 0 ? p.stock : "Hết hàng"}</td>
          <td class="actions right">
            <button class="btn-small" onclick="addToCart(${p.id})" ${p.stock === 0 ? "disabled" : ""}>Thêm vào giỏ</button>
            <button class="btn-small btn-red" onclick="deleteProduct(${p.id})">Xóa</button>
          </td>
        </tr>`).join("")}
      </tbody>
    </table>`
    : `<p class="empty">Chưa có sản phẩm nào. Thêm sản phẩm ở ô phía trên.</p>`;

  // Giỏ hàng
  let total = 0;
  $("cartList").innerHTML = cart.length ? cart.map(item => {
    const p = products.find(x => x.id === item.id);
    total += p.price * item.qty;
    return `
      <div class="row">
        <div class="grow">
          <b>${esc(p.name)}</b>
          <div class="muted">${money(p.price)} × ${item.qty}</div>
        </div>
        <button class="btn-small" onclick="changeQty(${p.id}, -1)" aria-label="Giảm số lượng">−</button>
        <b>${item.qty}</b>
        <button class="btn-small" onclick="changeQty(${p.id}, 1)" aria-label="Tăng số lượng">+</button>
        <b style="min-width:82px;text-align:right">${money(p.price * item.qty)}</b>
      </div>`;
  }).join("") : `<p class="empty">Giỏ đang trống.<br>Bấm “Thêm vào giỏ” ở sản phẩm muốn bán.</p>`;
  $("cartTotal").textContent = money(total);

  // Đơn hàng
  $("orderList").innerHTML = orders.length ? orders.slice().reverse().map(o => `
    <div class="row">
      <div class="grow">
        <b>Đơn #${o.id}</b> <span class="muted">· ${o.date}</span>
        <div class="muted">${o.items.map(i => esc(i.name) + " ×" + i.qty).join(", ")}</div>
      </div>
      <b>${money(o.total)}</b>
    </div>`).join("")
    : `<p class="empty">Chưa có đơn hàng nào.</p>`;
}

// ===== Thao tác =====
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  const inCart = item ? item.qty : 0;
  if (inCart >= product.stock) {
    toast(`"${product.name}" chỉ còn ${product.stock} trong kho.`);
    return;
  }
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  render();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  const product = products.find(p => p.id === id);
  item.qty += delta;
  if (item.qty > product.stock) {
    item.qty = product.stock;
    toast(`"${product.name}" chỉ còn ${product.stock} trong kho.`);
  }
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  render();
}

function deleteProduct(id) {
  const product = products.find(p => p.id === id);
  products = products.filter(p => p.id !== id);
  cart = cart.filter(i => i.id !== id);
  render();
  toast(`Đã xóa "${product.name}".`);
}

$("addForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = $("newName").value.trim();
  const price = Number($("newPrice").value);
  const stock = Number($("newStock").value);
  if (!name || price < 0 || stock < 0) return;
  products.push({ id: nextProductId++, name, price, stock });
  event.target.reset();
  render();
  toast(`Đã thêm "${name}".`);
});

$("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    toast("Giỏ hàng đang trống.");
    return;
  }
  // Trừ tồn kho và lưu đơn hàng
  const items = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    p.stock -= item.qty;
    return { name: p.name, price: p.price, qty: item.qty };
  });
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  orders.push({
    id: nextOrderId++,
    items,
    total,
    date: new Date().toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }),
  });
  cart = [];
  render();
  toast(`Đã bán xong đơn #${nextOrderId - 1} · ${money(total)}`);
});

render();
