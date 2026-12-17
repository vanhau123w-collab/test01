"use strict";
/* ============ Dữ liệu mẫu ============ */
let seq = 100;
const uid = p => p + (++seq);
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); d.setHours(9 + (n % 8), 15 + (n * 7) % 40, 0, 0); return d.toISOString(); };

let products = [
  {id:"SP01", sku:"CF-001", name:"Cà phê hạt Arabica 500g", category:"Đồ uống", price:185000, cost:120000, stock:42, unit:"gói"},
  {id:"SP02", sku:"CF-002", name:"Cà phê hòa tan hộp 20 gói", category:"Đồ uống", price:68000, cost:45000, stock:8, unit:"hộp"},
  {id:"SP03", sku:"TR-001", name:"Trà xanh Thái Nguyên 200g", category:"Đồ uống", price:95000, cost:60000, stock:26, unit:"gói"},
  {id:"SP04", sku:"NG-001", name:"Nước ngọt lon 330ml (lốc 6)", category:"Đồ uống", price:54000, cost:38000, stock:60, unit:"lốc"},
  {id:"SP05", sku:"SU-001", name:"Sữa tươi tiệt trùng 1L", category:"Thực phẩm", price:36000, cost:27000, stock:35, unit:"hộp"},
  {id:"SP06", sku:"MI-001", name:"Mì gói thùng 30 gói", category:"Thực phẩm", price:128000, cost:98000, stock:14, unit:"thùng"},
  {id:"SP07", sku:"BA-001", name:"Bánh quy bơ hộp 400g", category:"Thực phẩm", price:72000, cost:48000, stock:0, unit:"hộp"},
  {id:"SP08", sku:"GA-001", name:"Gạo ST25 túi 5kg", category:"Thực phẩm", price:175000, cost:140000, stock:19, unit:"túi"},
  {id:"SP09", sku:"DG-001", name:"Dầu gội 650ml", category:"Chăm sóc cá nhân", price:112000, cost:78000, stock:22, unit:"chai"},
  {id:"SP10", sku:"ST-001", name:"Sữa tắm 800ml", category:"Chăm sóc cá nhân", price:135000, cost:92000, stock:6, unit:"chai"},
  {id:"SP11", sku:"KB-001", name:"Kem đánh răng 180g", category:"Chăm sóc cá nhân", price:45000, cost:29000, stock:48, unit:"tuýp"},
  {id:"SP12", sku:"VS-001", name:"Nước rửa chén 3.6kg", category:"Gia dụng", price:98000, cost:66000, stock:17, unit:"can"},
  {id:"SP13", sku:"VS-002", name:"Bột giặt 4.5kg", category:"Gia dụng", price:210000, cost:155000, stock:11, unit:"túi"},
  {id:"SP14", sku:"GD-001", name:"Khăn giấy rút hộp 180 tờ", category:"Gia dụng", price:28000, cost:17000, stock:73, unit:"hộp"},
];

let customers = [
  {id:"KH01", name:"Nguyễn Văn An", phone:"0901 234 567", email:"an.nguyen@gmail.com", address:"Dĩ An, Bình Dương"},
  {id:"KH02", name:"Trần Thị Bích", phone:"0912 345 678", email:"bich.tran@gmail.com", address:"Thủ Đức, TP.HCM"},
  {id:"KH03", name:"Lê Hoàng Cường", phone:"0933 456 789", email:"cuong.le@gmail.com", address:"Thuận An, Bình Dương"},
  {id:"KH04", name:"Phạm Thu Dung", phone:"0977 567 890", email:"dung.pham@gmail.com", address:"Biên Hòa, Đồng Nai"},
  {id:"KH05", name:"Võ Minh Đức", phone:"0988 678 901", email:"duc.vo@gmail.com", address:"Dĩ An, Bình Dương"},
  {id:"KH06", name:"Khách lẻ", phone:"—", email:"—", address:"Mua tại quầy"},
];

function makeOrder(id, custId, items, discount, payment, status, date){
  const c = customers.find(x => x.id === custId);
  const lines = items.map(([pid, qty]) => {
    const p = products.find(x => x.id === pid);
    return {productId:pid, name:p.name, category:p.category, price:p.price, qty};
  });
  const subtotal = lines.reduce((s,l) => s + l.price*l.qty, 0);
  return {id, customerId:custId, customerName:c.name, items:lines, subtotal,
          discount, total: Math.round(subtotal*(1-discount/100)), payment, status, date,
          stockRestored: status === "Đã hủy"};
}
let orders = [
  makeOrder("DH1001","KH01",[["SP01",2],["SP03",1]],0,"Chuyển khoản","Hoàn thành",daysAgo(6)),
  makeOrder("DH1002","KH02",[["SP06",1],["SP05",4]],5,"Tiền mặt","Hoàn thành",daysAgo(5)),
  makeOrder("DH1003","KH06",[["SP04",2],["SP14",3]],0,"Tiền mặt","Hoàn thành",daysAgo(5)),
  makeOrder("DH1004","KH03",[["SP13",1],["SP12",1],["SP11",2]],10,"Thẻ","Hoàn thành",daysAgo(4)),
  makeOrder("DH1005","KH04",[["SP09",1],["SP10",1]],0,"Ví điện tử","Hoàn thành",daysAgo(3)),
  makeOrder("DH1006","KH01",[["SP08",2]],0,"Chuyển khoản","Hoàn thành",daysAgo(2)),
  makeOrder("DH1007","KH05",[["SP02",3],["SP05",2]],5,"Tiền mặt","Đã hủy",daysAgo(2)),
  makeOrder("DH1008","KH02",[["SP01",1],["SP14",2],["SP11",1]],0,"Chuyển khoản","Hoàn thành",daysAgo(1)),
  makeOrder("DH1009","KH03",[["SP06",2],["SP04",1]],0,"Tiền mặt","Đang giao",daysAgo(1)),
  makeOrder("DH1010","KH04",[["SP03",2],["SP09",1]],10,"Ví điện tử","Chờ xử lý",daysAgo(0)),
  makeOrder("DH1011","KH06",[["SP05",2],["SP14",1]],0,"Tiền mặt","Hoàn thành",daysAgo(0)),
];
let orderSeq = 1012;
let cart = new Map(); // productId -> qty
let posCategory = "";

/* ============ Tiện ích ============ */
const $ = s => document.querySelector(s);
const fmt = n => new Intl.NumberFormat("vi-VN",{style:"currency",currency:"VND",maximumFractionDigits:0}).format(n);
const fmtShort = n => n >= 1e6 ? (n/1e6).toFixed(n % 1e6 ? 1 : 0).replace(".",",") + " tr" : Math.round(n/1000) + "k";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d");
const fmtDate = iso => new Date(iso).toLocaleString("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});
const sameDay = (iso, d) => { const x = new Date(iso); return x.getFullYear()===d.getFullYear() && x.getMonth()===d.getMonth() && x.getDate()===d.getDate(); };
const initials = name => name.trim().split(/\s+/).slice(-2).map(w => w[0]).join("").toUpperCase();
const validOrders = () => orders.filter(o => o.status !== "Đã hủy");
const categories = () => [...new Set(products.map(p => p.category))].sort();

let toastTimer;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

/* ============ Điều hướng ============ */
const NAV = [
  ["dashboard","Tổng quan",'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'],
  ["pos","Bán hàng",'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>'],
  ["products","Sản phẩm",'<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>'],
  ["orders","Đơn hàng",'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8"/>'],
  ["customers","Khách hàng",'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>'],
  ["reports","Báo cáo",'<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>'],
];
$("#nav").innerHTML = NAV.map(([id,label,icon]) =>
  `<button class="nav-btn" data-view="${id}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>${label}</button>`).join("");

function showView(id){
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + id));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === id));
  window.scrollTo({top:0});
}
document.addEventListener("click", e => {
  const nav = e.target.closest("[data-view]"); if (nav) showView(nav.dataset.view);
  const go = e.target.closest("[data-goto]"); if (go) showView(go.dataset.goto);
});

/* ============ Modal ============ */
function openModal(html, wide){
  const box = $("#modalBox");
  box.className = "modal" + (wide ? " wide" : "");
  box.innerHTML = html;
  $("#overlay").classList.add("open");
  const first = box.querySelector("input,select,textarea,button.btn-primary");
  if (first) setTimeout(() => first.focus(), 30);
}
function closeModal(){ $("#overlay").classList.remove("open"); $("#modalBox").innerHTML = ""; }
$("#overlay").addEventListener("click", e => { if (e.target.id === "overlay") closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
const modalHead = title => `<div class="modal-head"><h2>${title}</h2>
  <button class="btn btn-icon" onclick="closeModal()" aria-label="Đóng">✕</button></div>`;

function confirmDialog(title, message, confirmLabel, onConfirm){
  openModal(`${modalHead(title)}<p class="sub" style="margin-bottom:4px">${message}</p>
    <div class="modal-foot"><button class="btn" onclick="closeModal()">Hủy bỏ</button>
    <button class="btn btn-danger" id="confirmYes">${confirmLabel}</button></div>`);
  $("#confirmYes").onclick = () => { closeModal(); onConfirm(); };
}

/* ============ Tổng quan ============ */
function statusBadge(s){
  const map = {"Hoàn thành":"badge-ok","Chờ xử lý":"badge-warn","Đang giao":"badge-info","Đã hủy":"badge-danger"};
  return `<span class="badge ${map[s] || "badge-grey"}">${esc(s)}</span>`;
}
function stockBadge(p){
  if (p.stock <= 0) return `<span class="badge badge-danger">Hết hàng</span>`;
  if (p.stock <= 10) return `<span class="badge badge-warn">Sắp hết · còn ${p.stock}</span>`;
  return `<span class="badge badge-ok">Còn ${p.stock}</span>`;
}
const statCard = (icon, bg, color, val, lbl) => `
  <div class="stat"><div class="ic" style="background:${bg};color:${color}">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></div>
    <div class="val">${val}</div><div class="lbl">${lbl}</div></div>`;

function renderDashboard(){
  const today = new Date();
  $("#todayLabel").textContent = "Hôm nay, " + today.toLocaleDateString("vi-VN",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const valid = validOrders();
  const todayOrders = valid.filter(o => sameDay(o.date, today));
  const revenueToday = todayOrders.reduce((s,o) => s + o.total, 0);
  const revenueTotal = valid.reduce((s,o) => s + o.total, 0);
  const low = products.filter(p => p.stock <= 10);
  $("#statCards").innerHTML =
    statCard('<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',"var(--ok-soft)","var(--ok)",fmt(revenueToday),`Doanh thu hôm nay · ${todayOrders.length} đơn`) +
    statCard('<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/>',"var(--info-soft)","var(--info)",fmt(revenueTotal),`Tổng doanh thu · ${valid.length} đơn`) +
    statCard('<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',"var(--brand-soft)","var(--brand-dark)",products.length,`Sản phẩm · ${products.reduce((s,p)=>s+p.stock,0)} món trong kho`) +
    statCard('<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4M12 17h.01"/>',"var(--warn-soft)","var(--warn)",low.length,"Sản phẩm sắp hết hoặc hết hàng");

  // Biểu đồ 7 ngày
  const days = [...Array(7)].map((_,i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d; });
  const sums = days.map(d => valid.filter(o => sameDay(o.date, d)).reduce((s,o) => s + o.total, 0));
  const max = Math.max(...sums, 1);
  $("#weekTotal").textContent = "Tổng: " + fmt(sums.reduce((a,b)=>a+b,0));
  $("#weekChart").innerHTML = days.map((d,i) => `
    <div class="bar-col" title="${d.toLocaleDateString("vi-VN")}: ${fmt(sums[i])}">
      <div class="bar-val">${sums[i] ? fmtShort(sums[i]) : ""}</div>
      <div class="bar ${i===6?"today":""}" style="height:${Math.max(3, sums[i]/max*118)}px"></div>
      <div class="bar-lbl">${i===6 ? "Hôm nay" : d.toLocaleDateString("vi-VN",{weekday:"short"})}</div>
    </div>`).join("");

  $("#lowStockList").innerHTML = low.length ? low.slice().sort((a,b)=>a.stock-b.stock).map(p => `
    <div class="row-item"><div class="grow"><div class="bold ellipsis">${esc(p.name)}</div>
    <div class="small muted">${esc(p.sku)} · ${esc(p.category)}</div></div>${stockBadge(p)}</div>`).join("")
    : `<p class="sub">Kho đang ổn, chưa có sản phẩm nào sắp hết.</p>`;

  $("#recentOrders").innerHTML = orders.slice().sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,5).map(o => `
    <div class="row-item"><div class="avatar">${initials(o.customerName)}</div>
      <div class="grow"><div class="bold ellipsis">${esc(o.id)} · ${esc(o.customerName)}</div>
      <div class="small muted">${fmtDate(o.date)} · ${o.items.reduce((s,l)=>s+l.qty,0)} món</div></div>
      <div style="text-align:right"><div class="bold money">${fmt(o.total)}</div>${statusBadge(o.status)}</div></div>`).join("");

  const sold = {};
  valid.forEach(o => o.items.forEach(l => { sold[l.name] = (sold[l.name]||0) + l.qty; }));
  const top = Object.entries(sold).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const topMax = top.length ? top[0][1] : 1;
  $("#topProducts").innerHTML = top.length ? top.map(([name,qty]) => `
    <div style="padding:9px 0;border-bottom:1px solid var(--line)">
      <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px">
        <span class="bold ellipsis">${esc(name)}</span><span class="muted small" style="white-space:nowrap">đã bán ${qty}</span></div>
      <div class="progress"><i style="width:${qty/topMax*100}%"></i></div></div>`).join("")
    : `<p class="sub">Chưa có đơn hàng nào.</p>`;
}

/* ============ Bán hàng (POS) ============ */
function renderPos(){
  const q = norm($("#posSearch").value);
  $("#posChips").innerHTML = ["", ...categories()].map(c =>
    `<button class="chip ${posCategory===c?"active":""}" data-cat="${esc(c)}">${c || "Tất cả"}</button>`).join("");
  document.querySelectorAll("#posChips .chip").forEach(ch => ch.onclick = () => { posCategory = ch.dataset.cat; renderPos(); });

  const list = products.filter(p =>
    (!posCategory || p.category === posCategory) &&
    (!q || norm(p.name).includes(q) || norm(p.sku).includes(q)));
  $("#posGrid").innerHTML = list.length ? list.map(p => `
    <button class="product-card" data-add="${p.id}" ${p.stock<=0?"disabled":""} aria-label="Thêm ${esc(p.name)} vào giỏ">
      <span class="small muted">${esc(p.sku)} · ${esc(p.category)}</span>
      <span class="pname">${esc(p.name)}</span>
      <span>${stockBadge(p)}</span>
      <span class="pprice money">${fmt(p.price)}</span>
    </button>`).join("")
    : `<div class="empty" style="grid-column:1/-1"><b>Không tìm thấy sản phẩm</b>Thử đổi từ khóa hoặc danh mục khác.</div>`;
  document.querySelectorAll("[data-add]").forEach(b => b.onclick = () => addToCart(b.dataset.add));
  renderCart();
}
function addToCart(id){
  const p = products.find(x => x.id === id);
  const cur = cart.get(id) || 0;
  if (cur >= p.stock) { toast(`“${p.name}” chỉ còn ${p.stock} ${p.unit} trong kho.`); return; }
  cart.set(id, cur + 1);
  renderCart();
}
function setQty(id, qty){
  const p = products.find(x => x.id === id);
  if (qty <= 0) cart.delete(id);
  else if (qty > p.stock) { toast(`“${p.name}” chỉ còn ${p.stock} ${p.unit} trong kho.`); cart.set(id, p.stock); }
  else cart.set(id, qty);
  renderCart();
}
function cartTotals(){
  let subtotal = 0, count = 0;
  cart.forEach((qty,id) => { const p = products.find(x=>x.id===id); subtotal += p.price*qty; count += qty; });
  const discount = Math.min(100, Math.max(0, Number($("#cartDiscount").value) || 0));
  return {subtotal, count, discount, total: Math.round(subtotal*(1-discount/100))};
}
function renderCart(){
  const custSel = $("#cartCustomer");
  const keep = custSel.value;
  custSel.innerHTML = customers.map(c => `<option value="${c.id}">${esc(c.name)}${c.phone!=="—" ? " · " + esc(c.phone) : ""}</option>`).join("");
  if (customers.some(c => c.id === keep)) custSel.value = keep;

  const items = [...cart.entries()];
  $("#cartCount").textContent = cartTotals().count + " món";
  $("#cartItems").innerHTML = items.length ? items.map(([id,qty]) => {
    const p = products.find(x => x.id === id);
    return `<div class="cart-item">
      <div class="grow"><div class="bold ellipsis">${esc(p.name)}</div>
      <div class="small muted money">${fmt(p.price)} / ${esc(p.unit)}</div></div>
      <div class="qty"><button data-dec="${id}" aria-label="Giảm số lượng">−</button><span>${qty}</span><button data-inc="${id}" aria-label="Tăng số lượng">+</button></div>
      <div class="bold money" style="min-width:86px;text-align:right">${fmt(p.price*qty)}</div>
    </div>`;
  }).join("") : `<p class="sub" style="padding:14px 0">Giỏ đang trống. Bấm vào sản phẩm bên trái để thêm vào giỏ.</p>`;
  document.querySelectorAll("[data-inc]").forEach(b => b.onclick = () => setQty(b.dataset.inc, (cart.get(b.dataset.inc)||0)+1));
  document.querySelectorAll("[data-dec]").forEach(b => b.onclick = () => setQty(b.dataset.dec, (cart.get(b.dataset.dec)||0)-1));

  const t = cartTotals();
  $("#cartTotals").innerHTML = `
    <div class="line"><span class="muted">Tạm tính</span><span class="money">${fmt(t.subtotal)}</span></div>
    <div class="line"><span class="muted">Giảm giá (${t.discount}%)</span><span class="money">− ${fmt(t.subtotal - t.total)}</span></div>
    <div class="line grand"><span>Tổng thanh toán</span><span class="money">${fmt(t.total)}</span></div>`;
}
$("#posSearch").addEventListener("input", renderPos);
$("#cartDiscount").addEventListener("input", renderCart);
$("#clearCartBtn").onclick = () => { cart.clear(); $("#cartDiscount").value = 0; renderCart(); toast("Đã xóa giỏ hàng."); };

$("#checkoutBtn").onclick = () => {
  if (!cart.size) { toast("Giỏ hàng đang trống, hãy chọn sản phẩm trước."); return; }
  const t = cartTotals();
  const cust = customers.find(c => c.id === $("#cartCustomer").value) || customers[customers.length-1];
  const lines = [...cart.entries()].map(([id,qty]) => {
    const p = products.find(x => x.id === id);
    p.stock -= qty;
    return {productId:id, name:p.name, category:p.category, price:p.price, qty};
  });
  const order = {id:"DH" + (orderSeq++), customerId:cust.id, customerName:cust.name, items:lines,
    subtotal:t.subtotal, discount:t.discount, total:t.total,
    payment:$("#cartPayment").value, status:"Hoàn thành", date:new Date().toISOString(), stockRestored:false};
  orders.unshift(order);
  cart.clear(); $("#cartDiscount").value = 0;
  renderAll();
  showInvoice(order);
  toast("Đã tạo đơn " + order.id + " · " + fmt(order.total));
};

function invoiceText(o){
  const rows = o.items.map(l => `${l.name}  x${l.qty}  ${fmt(l.price)}  =  ${fmt(l.price*l.qty)}`).join("\n");
  return `HÓA ĐƠN BÁN HÀNG\nCửa hàng của Hậu\n------------------------------\nMã đơn: ${o.id}\nNgày: ${fmtDate(o.date)}\nKhách hàng: ${o.customerName}\nThanh toán: ${o.payment}\n------------------------------\n${rows}\n------------------------------\nTạm tính: ${fmt(o.subtotal)}\nGiảm giá (${o.discount}%): -${fmt(o.subtotal-o.total)}\nTỔNG CỘNG: ${fmt(o.total)}\n\nCảm ơn quý khách!`;
}
function showInvoice(o){
  openModal(`${modalHead("Hóa đơn " + esc(o.id))}
    <div class="invoice">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px">
        <div><b>Cửa hàng của Hậu</b><div class="small muted">${fmtDate(o.date)}</div></div>
        ${statusBadge(o.status)}
      </div>
      <p class="small" style="margin:12px 0 4px">Khách hàng: <b>${esc(o.customerName)}</b> · Thanh toán: ${esc(o.payment)}</p>
      ${o.items.map(l => `<div class="row-item"><div class="grow"><div class="bold">${esc(l.name)}</div>
        <div class="small muted money">${fmt(l.price)} × ${l.qty}</div></div>
        <div class="bold money">${fmt(l.price*l.qty)}</div></div>`).join("")}
      <div class="totals">
        <div class="line"><span class="muted">Tạm tính</span><span class="money">${fmt(o.subtotal)}</span></div>
        <div class="line"><span class="muted">Giảm giá (${o.discount}%)</span><span class="money">− ${fmt(o.subtotal-o.total)}</span></div>
        <div class="line grand"><span>Tổng cộng</span><span class="money">${fmt(o.total)}</span></div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="dlInvoice">Tải hóa đơn (.txt)</button>
      <button class="btn btn-primary" onclick="closeModal()">Đóng</button>
    </div>`, true);
  $("#dlInvoice").onclick = () => download(`hoa-don-${o.id}.txt`, invoiceText(o), "text/plain;charset=utf-8");
}
function download(name, content, type){
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + content], {type}));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ============ Sản phẩm ============ */
function renderProducts(){
  const q = norm($("#productSearch").value);
  const catSel = $("#productCategory"), keep = catSel.value;
  catSel.innerHTML = `<option value="">Mọi danh mục</option>` + categories().map(c => `<option ${c===keep?"selected":""}>${esc(c)}</option>`).join("");
  const cat = catSel.value, stockF = $("#productStock").value;
  const list = products.filter(p =>
    (!cat || p.category === cat) &&
    (!q || norm(p.name).includes(q) || norm(p.sku).includes(q)) &&
    (!stockF || (stockF==="in" && p.stock>10) || (stockF==="low" && p.stock>0 && p.stock<=10) || (stockF==="out" && p.stock<=0)));
  $("#productSummary").textContent = `${products.length} sản phẩm · giá trị tồn kho ${fmt(products.reduce((s,p)=>s+p.cost*p.stock,0))} (theo giá vốn)`;
  $("#productTable").innerHTML = list.length ? `<table>
    <thead><tr><th>Sản phẩm</th><th>Danh mục</th><th class="num">Giá bán</th><th class="num">Giá vốn</th><th>Tồn kho</th><th></th></tr></thead>
    <tbody>${list.map(p => `<tr>
      <td class="cell-main"><b>${esc(p.name)}</b><div class="small muted">${esc(p.sku)} · đơn vị: ${esc(p.unit)}</div></td>
      <td data-lbl="Danh mục">${esc(p.category)}</td>
      <td data-lbl="Giá bán" class="num money bold">${fmt(p.price)}</td>
      <td data-lbl="Giá vốn" class="num money muted">${fmt(p.cost)}</td>
      <td data-lbl="Tồn kho">${stockBadge(p)}</td>
      <td class="cell-actions"><div class="actions">
        <button class="btn btn-sm" data-edit-p="${p.id}">Sửa</button>
        <button class="btn btn-sm" data-del-p="${p.id}">Xóa</button>
      </div></td></tr>`).join("")}</tbody></table>`
    : `<div class="empty"><b>Không có sản phẩm nào khớp</b>Thử đổi từ khóa hoặc bộ lọc.</div>`;
  document.querySelectorAll("[data-edit-p]").forEach(b => b.onclick = () => productForm(products.find(p=>p.id===b.dataset.editP)));
  document.querySelectorAll("[data-del-p]").forEach(b => b.onclick = () => {
    const p = products.find(x => x.id === b.dataset.delP);
    confirmDialog("Xóa sản phẩm", `Xóa “<b>${esc(p.name)}</b>” khỏi danh mục? Các đơn hàng cũ vẫn giữ nguyên thông tin.`, "Xóa sản phẩm", () => {
      products = products.filter(x => x.id !== p.id);
      cart.delete(p.id);
      renderAll(); toast("Đã xóa sản phẩm " + p.name);
    });
  });
}
["productSearch","productCategory","productStock"].forEach(id =>
  $("#"+id).addEventListener("input", renderProducts));
$("#addProductBtn").onclick = () => productForm(null);

function productForm(p){
  const isNew = !p;
  p = p || {sku:"", name:"", category:categories()[0] || "Khác", price:"", cost:"", stock:"", unit:"cái"};
  openModal(`${modalHead(isNew ? "Thêm sản phẩm" : "Sửa sản phẩm")}
    <form id="pForm">
      <div class="field"><label for="fName">Tên sản phẩm *</label><input id="fName" required value="${esc(p.name)}" placeholder="Ví dụ: Cà phê hạt 500g"></div>
      <div class="field-row">
        <div class="field"><label for="fSku">Mã SKU *</label><input id="fSku" required value="${esc(p.sku)}" placeholder="CF-003"></div>
        <div class="field"><label for="fCat">Danh mục *</label><input id="fCat" required value="${esc(p.category)}" list="catList">
          <datalist id="catList">${categories().map(c=>`<option value="${esc(c)}">`).join("")}</datalist></div>
      </div>
      <div class="field-row">
        <div class="field"><label for="fPrice">Giá bán (VNĐ) *</label><input id="fPrice" type="number" min="0" step="1000" required value="${p.price}"></div>
        <div class="field"><label for="fCost">Giá vốn (VNĐ)</label><input id="fCost" type="number" min="0" step="1000" value="${p.cost}"></div>
      </div>
      <div class="field-row">
        <div class="field"><label for="fStock">Tồn kho *</label><input id="fStock" type="number" min="0" step="1" required value="${p.stock}"></div>
        <div class="field"><label for="fUnit">Đơn vị tính</label><input id="fUnit" value="${esc(p.unit)}" placeholder="cái, hộp, gói…"></div>
      </div>
      <div class="modal-foot"><button type="button" class="btn" onclick="closeModal()">Hủy bỏ</button>
      <button type="submit" class="btn btn-primary">${isNew ? "Thêm sản phẩm" : "Lưu thay đổi"}</button></div>
    </form>`);
  $("#pForm").onsubmit = e => {
    e.preventDefault();
    const data = {name:$("#fName").value.trim(), sku:$("#fSku").value.trim(), category:$("#fCat").value.trim(),
      price:Number($("#fPrice").value)||0, cost:Number($("#fCost").value)||0,
      stock:Math.max(0, Math.floor(Number($("#fStock").value)||0)), unit:$("#fUnit").value.trim() || "cái"};
    if (products.some(x => norm(x.sku) === norm(data.sku) && (isNew || x.id !== p.id))) {
      toast("Mã SKU “" + data.sku + "” đã tồn tại, hãy chọn mã khác."); return;
    }
    if (isNew) products.unshift({id:uid("SP"), ...data});
    else Object.assign(p, data);
    closeModal(); renderAll();
    toast(isNew ? "Đã thêm sản phẩm " + data.name : "Đã cập nhật " + data.name);
  };
}

/* ============ Đơn hàng ============ */
function renderOrders(){
  const q = norm($("#orderSearch").value), st = $("#orderStatus").value;
  const list = orders.slice().sort((a,b)=>new Date(b.date)-new Date(a.date)).filter(o =>
    (!st || o.status === st) && (!q || norm(o.id).includes(q) || norm(o.customerName).includes(q)));
  $("#orderSummary").textContent = `${orders.length} đơn · ${orders.filter(o=>o.status==="Chờ xử lý").length} đơn đang chờ xử lý`;
  $("#orderTable").innerHTML = list.length ? `<table>
    <thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>Ngày tạo</th><th class="num">Tổng tiền</th><th>Thanh toán</th><th>Trạng thái</th><th></th></tr></thead>
    <tbody>${list.map(o => `<tr>
      <td class="cell-main"><b>${esc(o.id)}</b><div class="small muted">${o.items.reduce((s,l)=>s+l.qty,0)} món</div></td>
      <td data-lbl="Khách hàng">${esc(o.customerName)}</td>
      <td data-lbl="Ngày tạo">${fmtDate(o.date)}</td>
      <td data-lbl="Tổng tiền" class="num money bold">${fmt(o.total)}</td>
      <td data-lbl="Thanh toán">${esc(o.payment)}</td>
      <td data-lbl="Trạng thái">${statusBadge(o.status)}</td>
      <td class="cell-actions"><div class="actions"><button class="btn btn-sm" data-order="${o.id}">Chi tiết</button></div></td>
    </tr>`).join("")}</tbody></table>`
    : `<div class="empty"><b>Không có đơn hàng nào khớp</b>Thử đổi từ khóa hoặc trạng thái.</div>`;
  document.querySelectorAll("[data-order]").forEach(b => b.onclick = () => orderDetail(orders.find(o=>o.id===b.dataset.order)));
}
["orderSearch","orderStatus"].forEach(id => $("#"+id).addEventListener("input", renderOrders));

function orderDetail(o){
  openModal(`${modalHead("Đơn hàng " + esc(o.id))}
    <p class="sub" style="margin-bottom:14px">Khách: <b style="color:var(--ink)">${esc(o.customerName)}</b> ·
      ${fmtDate(o.date)} · Thanh toán: ${esc(o.payment)}</p>
    ${o.items.map(l => `<div class="row-item"><div class="grow"><div class="bold">${esc(l.name)}</div>
      <div class="small muted money">${fmt(l.price)} × ${l.qty}</div></div>
      <div class="bold money">${fmt(l.price*l.qty)}</div></div>`).join("")}
    <div class="totals">
      <div class="line"><span class="muted">Tạm tính</span><span class="money">${fmt(o.subtotal)}</span></div>
      <div class="line"><span class="muted">Giảm giá (${o.discount}%)</span><span class="money">− ${fmt(o.subtotal-o.total)}</span></div>
      <div class="line grand"><span>Tổng cộng</span><span class="money">${fmt(o.total)}</span></div>
    </div>
    <div class="field" style="margin-top:18px"><label for="oStatus">Trạng thái đơn</label>
      <select id="oStatus">${["Chờ xử lý","Đang giao","Hoàn thành","Đã hủy"].map(s =>
        `<option ${s===o.status?"selected":""}>${s}</option>`).join("")}</select>
      <p class="small muted" style="margin:7px 0 0">Hủy đơn sẽ hoàn lại số lượng vào kho; mở lại đơn đã hủy sẽ trừ kho trở lại.</p>
    </div>
    <div class="modal-foot">
      <button class="btn" id="dlInvoice2">Tải hóa đơn (.txt)</button>
      <button class="btn" onclick="closeModal()">Đóng</button>
      <button class="btn btn-primary" id="saveStatus">Lưu trạng thái</button>
    </div>`, true);
  $("#dlInvoice2").onclick = () => download(`hoa-don-${o.id}.txt`, invoiceText(o), "text/plain;charset=utf-8");
  $("#saveStatus").onclick = () => {
    const next = $("#oStatus").value;
    if (next === o.status) { closeModal(); return; }
    if (next === "Đã hủy" && !o.stockRestored) {
      o.items.forEach(l => { const p = products.find(x=>x.id===l.productId); if (p) p.stock += l.qty; });
      o.stockRestored = true;
    } else if (o.status === "Đã hủy" && next !== "Đã hủy" && o.stockRestored) {
      const lacking = o.items.find(l => { const p = products.find(x=>x.id===l.productId); return p && p.stock < l.qty; });
      if (lacking) { toast(`Kho không đủ “${lacking.name}” để mở lại đơn này.`); return; }
      o.items.forEach(l => { const p = products.find(x=>x.id===l.productId); if (p) p.stock -= l.qty; });
      o.stockRestored = false;
    }
    o.status = next;
    closeModal(); renderAll();
    toast(`Đơn ${o.id} đã chuyển sang “${next}”.`);
  };
}

/* ============ Khách hàng ============ */
function customerStats(id){
  const mine = validOrders().filter(o => o.customerId === id);
  return {count: mine.length, spent: mine.reduce((s,o)=>s+o.total,0)};
}
function renderCustomers(){
  const q = norm($("#customerSearch").value);
  const list = customers.filter(c => !q || norm(c.name).includes(q) || norm(c.phone).includes(q) || norm(c.email).includes(q));
  $("#customerSummary").textContent = `${customers.length} khách hàng trong danh sách`;
  $("#customerTable").innerHTML = list.length ? `<table>
    <thead><tr><th>Khách hàng</th><th>Liên hệ</th><th>Địa chỉ</th><th class="num">Số đơn</th><th class="num">Tổng chi tiêu</th><th></th></tr></thead>
    <tbody>${list.map(c => { const s = customerStats(c.id); return `<tr>
      <td class="cell-main"><div style="display:flex;align-items:center;gap:11px">
        <span class="avatar">${initials(c.name)}</span><b>${esc(c.name)}</b></div></td>
      <td data-lbl="Liên hệ">${esc(c.phone)}<div class="small muted">${esc(c.email)}</div></td>
      <td data-lbl="Địa chỉ">${esc(c.address)}</td>
      <td data-lbl="Số đơn" class="num">${s.count}</td>
      <td data-lbl="Tổng chi tiêu" class="num money bold">${fmt(s.spent)}</td>
      <td class="cell-actions"><div class="actions">
        <button class="btn btn-sm" data-edit-c="${c.id}">Sửa</button>
        <button class="btn btn-sm" data-del-c="${c.id}">Xóa</button>
      </div></td></tr>`; }).join("")}</tbody></table>`
    : `<div class="empty"><b>Không tìm thấy khách hàng</b>Thử đổi từ khóa tìm kiếm.</div>`;
  document.querySelectorAll("[data-edit-c]").forEach(b => b.onclick = () => customerForm(customers.find(c=>c.id===b.dataset.editC)));
  document.querySelectorAll("[data-del-c]").forEach(b => b.onclick = () => {
    const c = customers.find(x => x.id === b.dataset.delC);
    confirmDialog("Xóa khách hàng", `Xóa “<b>${esc(c.name)}</b>” khỏi danh sách? Lịch sử đơn hàng của khách vẫn được giữ.`, "Xóa khách hàng", () => {
      customers = customers.filter(x => x.id !== c.id);
      renderAll(); toast("Đã xóa khách hàng " + c.name);
    });
  });
}
$("#customerSearch").addEventListener("input", renderCustomers);
$("#addCustomerBtn").onclick = () => customerForm(null);

function customerForm(c){
  const isNew = !c;
  c = c || {name:"", phone:"", email:"", address:""};
  openModal(`${modalHead(isNew ? "Thêm khách hàng" : "Sửa khách hàng")}
    <form id="cForm">
      <div class="field"><label for="cName">Họ tên *</label><input id="cName" required value="${esc(c.name)}" placeholder="Nguyễn Văn A"></div>
      <div class="field-row">
        <div class="field"><label for="cPhone">Số điện thoại</label><input id="cPhone" type="tel" value="${esc(c.phone)}" placeholder="0901 234 567"></div>
        <div class="field"><label for="cEmail">Email</label><input id="cEmail" type="email" value="${esc(c.email)}" placeholder="ten@gmail.com"></div>
      </div>
      <div class="field"><label for="cAddr">Địa chỉ</label><input id="cAddr" value="${esc(c.address)}" placeholder="Dĩ An, Bình Dương"></div>
      <div class="modal-foot"><button type="button" class="btn" onclick="closeModal()">Hủy bỏ</button>
      <button type="submit" class="btn btn-primary">${isNew ? "Thêm khách hàng" : "Lưu thay đổi"}</button></div>
    </form>`);
  $("#cForm").onsubmit = e => {
    e.preventDefault();
    const data = {name:$("#cName").value.trim(), phone:$("#cPhone").value.trim() || "—",
      email:$("#cEmail").value.trim() || "—", address:$("#cAddr").value.trim() || "—"};
    if (isNew) customers.unshift({id:uid("KH"), ...data});
    else { Object.assign(c, data); orders.forEach(o => { if (o.customerId === c.id) o.customerName = data.name; }); }
    closeModal(); renderAll();
    toast(isNew ? "Đã thêm khách hàng " + data.name : "Đã cập nhật " + data.name);
  };
}

/* ============ Báo cáo ============ */
function renderReports(){
  const valid = validOrders();
  const revenue = valid.reduce((s,o)=>s+o.total,0);
  let profit = 0;
  valid.forEach(o => o.items.forEach(l => {
    const p = products.find(x => x.id === l.productId);
    profit += ((p ? p.price - p.cost : 0) * l.qty) * (1 - o.discount/100);
  }));
  const avg = valid.length ? Math.round(revenue/valid.length) : 0;
  const stockValue = products.reduce((s,p)=>s+p.cost*p.stock,0);
  $("#reportStats").innerHTML =
    statCard('<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',"var(--ok-soft)","var(--ok)",fmt(revenue),"Tổng doanh thu") +
    statCard('<path d="m7 17 6-6 4 4 6-7"/><path d="M15 8h6v6"/>',"var(--info-soft)","var(--info)",fmt(Math.round(profit)),"Lợi nhuận ước tính (theo giá vốn)") +
    statCard('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',"var(--brand-soft)","var(--brand-dark)",fmt(avg),`Giá trị đơn trung bình · ${valid.length} đơn`) +
    statCard('<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',"var(--warn-soft)","var(--warn)",fmt(stockValue),"Giá trị tồn kho (theo giá vốn)");

  const byCat = {};
  valid.forEach(o => o.items.forEach(l => {
    byCat[l.category] = (byCat[l.category]||0) + l.price*l.qty*(1-o.discount/100);
  }));
  const cats = Object.entries(byCat).sort((a,b)=>b[1]-a[1]);
  const catMax = cats.length ? cats[0][1] : 1;
  $("#categoryReport").innerHTML = cats.length ? cats.map(([name,val]) => `
    <div style="padding:9px 0;border-bottom:1px solid var(--line)">
      <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:6px">
        <span class="bold">${esc(name)}</span><span class="money bold">${fmt(Math.round(val))}</span></div>
      <div class="progress"><i style="width:${val/catMax*100}%"></i></div></div>`).join("")
    : `<p class="sub">Chưa có dữ liệu doanh thu.</p>`;

  const topCust = customers.map(c => ({c, ...customerStats(c.id)}))
    .filter(x => x.count > 0).sort((a,b)=>b.spent-a.spent).slice(0,5);
  $("#customerReport").innerHTML = topCust.length ? topCust.map(({c,count,spent}) => `
    <div class="row-item"><div class="avatar">${initials(c.name)}</div>
      <div class="grow"><div class="bold ellipsis">${esc(c.name)}</div>
      <div class="small muted">${count} đơn hàng</div></div>
      <div class="bold money">${fmt(spent)}</div></div>`).join("")
    : `<p class="sub">Chưa có khách hàng nào mua hàng.</p>`;
}
const csvCell = v => `"${String(v ?? "").replace(/"/g,'""')}"`;
$("#exportOrdersBtn").onclick = () => {
  const rows = [["Mã đơn","Khách hàng","Ngày tạo","Sản phẩm","Tạm tính","Giảm giá %","Tổng tiền","Thanh toán","Trạng thái"],
    ...orders.map(o => [o.id,o.customerName,fmtDate(o.date),
      o.items.map(l=>`${l.name} x${l.qty}`).join("; "),o.subtotal,o.discount,o.total,o.payment,o.status])];
  download("don-hang.csv", rows.map(r=>r.map(csvCell).join(",")).join("\n"), "text/csv;charset=utf-8");
  toast("Đã xuất danh sách đơn hàng (CSV).");
};
$("#exportProductsBtn").onclick = () => {
  const rows = [["Mã SKU","Tên sản phẩm","Danh mục","Giá bán","Giá vốn","Tồn kho","Đơn vị"],
    ...products.map(p => [p.sku,p.name,p.category,p.price,p.cost,p.stock,p.unit])];
  download("san-pham.csv", rows.map(r=>r.map(csvCell).join(",")).join("\n"), "text/csv;charset=utf-8");
  toast("Đã xuất danh sách sản phẩm (CSV).");
};

/* ============ Khởi tạo ============ */
function renderAll(){
  renderDashboard(); renderPos(); renderProducts(); renderOrders(); renderCustomers(); renderReports();
}
renderAll();
showView("dashboard");
