'use strict';

// ─── Seller Listings Data ────────────────────────────────────────────────────
// All listings are for the same card: 1996-97 Topps Chrome Kobe Bryant RC Auto PSA 10
const LISTINGS = [
  {
    id: 1,
    seller: { name: "KobeCardKing", avatar: "👑", rating: 4.98, reviews: 2341, badges: ["top", "verified"] },
    type: "auction",
    price: 4850000,
    buyNow: 5500000,
    bids: 23,
    endsIn: 3600 * 2 + 1800,
    shipping: 0,
    location: "台北市",
  },
  {
    id: 2,
    seller: { name: "VintageHoops88", avatar: "🏀", rating: 4.95, reviews: 876, badges: ["verified"] },
    type: "buynow",
    price: 4200000,
    buyNow: null,
    bids: null,
    endsIn: null,
    shipping: 0,
    location: "高雄市",
  },
  {
    id: 3,
    seller: { name: "PSA_Collector_TW", avatar: "🛡️", rating: 5.00, reviews: 412, badges: ["top", "verified"] },
    type: "auction",
    price: 3980000,
    buyNow: 4800000,
    bids: 9,
    endsIn: 3600 * 18,
    shipping: 150,
    location: "台中市",
  },
  {
    id: 4,
    seller: { name: "MambaMindset24", avatar: "🐍", rating: 4.91, reviews: 1588, badges: ["top"] },
    type: "buynow",
    price: 5100000,
    buyNow: null,
    bids: null,
    endsIn: null,
    shipping: 0,
    location: "新北市",
  },
  {
    id: 5,
    seller: { name: "LakersCardShop", avatar: "🟡", rating: 4.87, reviews: 3204, badges: ["verified"] },
    type: "auction",
    price: 4450000,
    buyNow: 5200000,
    bids: 17,
    endsIn: 3600 * 6 + 900,
    shipping: 0,
    location: "台北市",
  },
  {
    id: 6,
    seller: { name: "GemMintOnly", avatar: "💎", rating: 4.99, reviews: 654, badges: ["top", "verified"] },
    type: "buynow",
    price: 4680000,
    buyNow: null,
    bids: null,
    endsIn: null,
    shipping: 0,
    location: "桃園市",
  },
  {
    id: 7,
    seller: { name: "SportsCards_Pro", avatar: "🏆", rating: 4.82, reviews: 5671, badges: ["verified"] },
    type: "auction",
    price: 3750000,
    buyNow: null,
    bids: 31,
    endsIn: 3600 * 1 + 200,
    shipping: 200,
    location: "台南市",
  },
  {
    id: 8,
    seller: { name: "BlackMamba_Cards", avatar: "⚡", rating: 4.94, reviews: 920, badges: ["top"] },
    type: "auction",
    price: 4100000,
    buyNow: 4900000,
    bids: 12,
    endsIn: 3600 * 36,
    shipping: 0,
    location: "新竹市",
  },
  {
    id: 9,
    seller: { name: "ChromeRefractor99", avatar: "🌈", rating: 4.79, reviews: 287, badges: [] },
    type: "buynow",
    price: 3900000,
    buyNow: null,
    bids: null,
    endsIn: null,
    shipping: 100,
    location: "嘉義市",
  },
  {
    id: 10,
    seller: { name: "ToppsGuru_TW", avatar: "⭐", rating: 4.96, reviews: 1102, badges: ["verified"] },
    type: "auction",
    price: 4720000,
    buyNow: 5300000,
    bids: 6,
    endsIn: 3600 * 48,
    shipping: 0,
    location: "台北市",
  },
  {
    id: 11,
    seller: { name: "RookieCardVault", avatar: "🔒", rating: 4.88, reviews: 743, badges: ["verified"] },
    type: "buynow",
    price: 4350000,
    buyNow: null,
    bids: null,
    endsIn: null,
    shipping: 0,
    location: "台中市",
  },
  {
    id: 12,
    seller: { name: "HoopDreams_Cards", avatar: "🌟", rating: 4.73, reviews: 198, badges: [] },
    type: "auction",
    price: 3620000,
    buyNow: null,
    bids: 44,
    endsIn: 3600 * 0 + 1800,
    shipping: 150,
    location: "花蓮縣",
  },
  {
    id: 13,
    seller: { name: "GoldLabel_TW", avatar: "🥇", rating: 4.97, reviews: 2089, badges: ["top", "verified"] },
    type: "buynow",
    price: 5250000,
    buyNow: null,
    bids: null,
    endsIn: null,
    shipping: 0,
    location: "台北市",
  },
  {
    id: 14,
    seller: { name: "NBAMemorabilia", avatar: "🎽", rating: 4.85, reviews: 4312, badges: ["verified"] },
    type: "auction",
    price: 4030000,
    buyNow: 4600000,
    bids: 19,
    endsIn: 3600 * 9,
    shipping: 0,
    location: "新北市",
  },
  {
    id: 15,
    seller: { name: "PurpleGold_Shop", avatar: "💜", rating: 4.92, reviews: 567, badges: ["top"] },
    type: "buynow",
    price: 4480000,
    buyNow: null,
    bids: null,
    endsIn: null,
    shipping: 0,
    location: "台北市",
  },
  {
    id: 16,
    seller: { name: "CardAuthentics", avatar: "🔍", rating: 4.99, reviews: 1834, badges: ["top", "verified"] },
    type: "auction",
    price: 4600000,
    buyNow: 5100000,
    bids: 8,
    endsIn: 3600 * 72,
    shipping: 0,
    location: "台北市",
  },
  {
    id: 17,
    seller: { name: "SlamDunk_Cards", avatar: "🏅", rating: 4.76, reviews: 341, badges: [] },
    type: "buynow",
    price: 3850000,
    buyNow: null,
    bids: null,
    endsIn: null,
    shipping: 250,
    location: "宜蘭縣",
  },
  {
    id: 18,
    seller: { name: "Number8_Collector", avatar: "8️⃣", rating: 4.93, reviews: 1456, badges: ["verified"] },
    type: "auction",
    price: 4280000,
    buyNow: 4950000,
    bids: 15,
    endsIn: 3600 * 14,
    shipping: 0,
    location: "高雄市",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function fmtPrice(n) {
  if (n >= 1000000) return `NT$ ${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1)}M`;
  return `NT$ ${n.toLocaleString()}`;
}
function fmtTime(secs) {
  if (secs <= 0) return '已結標';
  const d = Math.floor(secs / 86400);
  const h = Math.floor((secs % 86400) / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (d > 0)  return `${d}d ${h}h`;
  if (h > 0)  return `${h}h ${m}m`;
  if (m > 0)  return `${m}m ${s}s`;
  return `${s}s`;
}

// ─── Render ───────────────────────────────────────────────────────────────────
function buildBadges(badges) {
  return badges.map(b => {
    if (b === 'top')      return `<span class="seller-badge badge-top">TOP 賣家</span>`;
    if (b === 'verified') return `<span class="seller-badge badge-verified">✓ 認證</span>`;
    return '';
  }).join('');
}

function buildRow(listing) {
  const urgent    = listing.endsIn !== null && listing.endsIn < 3600 * 3;
  const isAuction = listing.type === 'auction';

  const sellerCell = `
    <td>
      <div class="seller-cell">
        <div class="seller-avatar">${listing.seller.avatar}</div>
        <div class="seller-info">
          <div class="seller-name">${listing.seller.name}${buildBadges(listing.seller.badges)}</div>
          <div class="seller-rating"><span class="star">★</span> ${listing.seller.rating.toFixed(2)} &nbsp;·&nbsp; ${listing.seller.reviews.toLocaleString()} 評價</div>
        </div>
      </div>
    </td>`;

  const typeCell = `<td><span class="${isAuction ? 'type-auction' : 'type-buynow'}">${isAuction ? '🔨 競標' : '🏷 直購'}</span></td>`;

  const priceCell = `
    <td>
      <div class="price-main">${fmtPrice(listing.price)}</div>
      ${listing.buyNow ? `<div class="price-note">直購 ${fmtPrice(listing.buyNow)}</div>` : ''}
    </td>`;

  const shipCell = listing.shipping === 0
    ? `<td><span class="ship-free">免運費</span></td>`
    : `<td><span class="ship-paid">NT$ ${listing.shipping}</span></td>`;

  const bidsCell = isAuction
    ? `<td>
        <div class="bids-cell">
          <span class="bids-count">${listing.bids} 次出價</span>
          <span class="timer ${urgent ? '' : 'safe'}" data-id="${listing.id}">${fmtTime(listing.endsIn)}</span>
        </div>
      </td>`
    : `<td><span class="bids-count">—</span></td>`;

  const locationCell = `<td><span class="location">📍 ${listing.location}</span></td>`;

  const actionCell = isAuction
    ? `<td><button class="btn-bid-sm" onclick="openBidModal(${listing.id})">出價</button></td>`
    : `<td><button class="btn-buy-sm" onclick="openBuyModal(${listing.id})">立即購買</button></td>`;

  return `<tr data-id="${listing.id}" data-type="${listing.type}">
    ${sellerCell}${typeCell}${priceCell}${shipCell}${bidsCell}${locationCell}${actionCell}
  </tr>`;
}

let currentFilter = 'all';

function getFiltered() {
  const sort = document.getElementById('listing-sort').value;
  let list = LISTINGS.filter(l => currentFilter === 'all' || l.type === currentFilter);

  if (sort === 'price-asc')  list = list.slice().sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list = list.slice().sort((a, b) => b.price - a.price);
  if (sort === 'ending')     list = list.slice().sort((a, b) => {
    if (a.endsIn === null && b.endsIn === null) return 0;
    if (a.endsIn === null) return 1;
    if (b.endsIn === null) return -1;
    return a.endsIn - b.endsIn;
  });
  if (sort === 'rating')     list = list.slice().sort((a, b) => b.seller.rating - a.seller.rating);
  return list;
}

function renderListings() {
  const filtered = getFiltered();
  document.getElementById('listings-tbody').innerHTML = filtered.map(buildRow).join('');
  document.getElementById('listings-count').textContent = `${filtered.length} 筆`;
}

// ─── Countdown ────────────────────────────────────────────────────────────────
function startCountdown() {
  setInterval(() => {
    LISTINGS.forEach(l => { if (l.endsIn !== null && l.endsIn > 0) l.endsIn--; });
    document.querySelectorAll('[data-id]').forEach(el => {
      const row = el.closest('tr');
      if (!row) return;
      const id  = parseInt(row.dataset.id);
      const listing = LISTINGS.find(l => l.id === id);
      if (!listing || listing.endsIn === null) return;
      const timerEl = row.querySelector('.timer');
      if (!timerEl) return;
      const urgent = listing.endsIn < 3600 * 3;
      timerEl.textContent = fmtTime(listing.endsIn);
      timerEl.classList.toggle('safe', !urgent);
    });
  }, 1000);
}

// ─── Modals ───────────────────────────────────────────────────────────────────
function openBidModal(id) {
  const l = LISTINGS.find(x => x.id === id);
  const minBid = l.price + 50000;
  document.getElementById('modal-body').innerHTML = `
    <div class="modal-title">🔨 競標出價</div>
    <div class="modal-sub">${l.seller.name} · 剩餘 ${fmtTime(l.endsIn)}</div>
    <div class="modal-price-row">
      <div>
        <div class="modal-price-label">目前最高出價</div>
        <div class="modal-price-big">${fmtPrice(l.price)}</div>
      </div>
    </div>
    <div style="font-size:.82rem;color:var(--muted);margin-bottom:8px;">最低加價：NT$ 50,000 ｜ 最低出價金額：${fmtPrice(minBid)}</div>
    <div class="modal-input-row">
      <input class="modal-input" type="number" id="bid-input" placeholder="${minBid}" min="${minBid}" step="10000" />
    </div>
    <button class="modal-btn-confirm" onclick="confirmBid(${id})">確認出價</button>
    <div class="modal-note">出價即代表同意交易條款。若得標，須於 48 小時內完成付款。</div>`;
  document.getElementById('modal-overlay').classList.add('open');
}

function openBuyModal(id) {
  const l = LISTINGS.find(x => x.id === id);
  document.getElementById('modal-body').innerHTML = `
    <div class="modal-title">🏷 立即購買確認</div>
    <div class="modal-sub">${l.seller.name} · 評分 ★ ${l.seller.rating.toFixed(2)}</div>
    <div class="modal-price-row">
      <div>
        <div class="modal-price-label">購買金額</div>
        <div class="modal-price-big">${fmtPrice(l.price)}</div>
      </div>
    </div>
    <div style="font-size:.84rem;color:var(--muted);margin-bottom:16px;">運費：${l.shipping === 0 ? '<span style="color:var(--green)">免運費</span>' : `NT$ ${l.shipping}`}&nbsp;·&nbsp;地點：${l.location}</div>
    <button class="modal-btn-confirm" onclick="confirmBuy(${id})">確認購買</button>
    <div class="modal-note">點擊確認即完成訂購，系統將引導您完成付款流程。</div>`;
  document.getElementById('modal-overlay').classList.add('open');
}

function confirmBid(id) {
  const l = LISTINGS.find(x => x.id === id);
  const val = parseInt(document.getElementById('bid-input').value);
  const min = l.price + 50000;
  if (!val || val < min) { alert(`出價金額需至少 ${fmtPrice(min)}`); return; }
  l.price = val; l.bids++;
  alert(`✅ 出價成功！\n金額：${fmtPrice(val)}\n您目前是最高出價者。`);
  closeModal();
  renderListings();
}

function confirmBuy(id) {
  alert('✅ 購買成功！系統將引導您完成付款（示範用）');
  closeModal();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderListings();
  startCountdown();

  document.getElementById('listing-sort').addEventListener('change', renderListings);

  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderListings();
    });
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
});
