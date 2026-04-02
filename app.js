'use strict';

// ─── Product Data ───────────────────────────────────────────────────────────
const CARDS = [
  {
    id: 1,
    set: "1996-97 Topps Chrome",
    title: "Kobe Bryant 新秀簽名卡 RC Auto",
    year: 1996,
    type: "rookie",
    serial: "138/500",
    tags: ["新秀卡", "RC", "Auto"],
    price: 4850000,
    buyNow: null,
    bids: 23,
    endsIn: 3600 * 2 + 1800,
    gradient: "linear-gradient(145deg, #1a2a5e, #0d1a3a)",
    jersey: "🟣",
    hot: true,
    desc: "Kobe Bryant 生涯第一張品牌大廠代表性新秀簽名卡，PSA 10 Gem Mint 等級，市場存量極稀少，是頂級 Kobe 收藏必備品項。",
  },
  {
    id: 2,
    set: "1997-98 Finest Refractor",
    title: "Kobe Bryant Gold Refractor 折射簽名",
    year: 1997,
    type: "refractor",
    serial: "24/25",
    tags: ["折射", "Gold", "Auto", "短印"],
    price: 2380000,
    buyNow: 2800000,
    bids: 8,
    endsIn: 3600 * 18,
    gradient: "linear-gradient(145deg, #2a1a00, #4a3a00)",
    jersey: "⭐",
    hot: true,
    desc: "Finest Refractor 系列折射效果絕美，金色折射版本限量 25 張，目前市面僅有極少數流通，收藏價值與增值空間俱佳。",
  },
  {
    id: 3,
    set: "2000-01 SP Authentic",
    title: "Kobe Bryant SP Authentic Sign of the Times",
    year: 2000,
    type: "auto",
    serial: "無序號",
    tags: ["Auto", "SP", "限量"],
    price: 890000,
    buyNow: 1100000,
    bids: 12,
    endsIn: 3600 * 5,
    gradient: "linear-gradient(145deg, #1a3a2a, #0d2a1a)",
    jersey: "🏆",
    hot: false,
    desc: "SP Authentic 系列 Sign of the Times 為 Upper Deck 旗下最具代表性的簽名系列之一，簽名清晰飽滿，品相極佳。",
  },
  {
    id: 4,
    set: "2003-04 Exquisite Collection",
    title: "Kobe Bryant Exquisite Patch Auto #/75",
    year: 2003,
    type: "patch",
    serial: "12/75",
    tags: ["Patch", "Auto", "球衣塊", "Exquisite"],
    price: 6200000,
    buyNow: null,
    bids: 31,
    endsIn: 3600 * 1 + 720,
    gradient: "linear-gradient(145deg, #3a0a1a, #1a0a0a)",
    jersey: "🔥",
    hot: true,
    desc: "Upper Deck Exquisite Collection 系列頂級 Patch Auto，含有比賽使用球衣碎片，配合 Kobe 親筆簽名，是市場最受追捧的 Kobe 卡之一。",
  },
  {
    id: 5,
    set: "2007-08 Topps Chrome",
    title: "Kobe Bryant Superfractor 1/1",
    year: 2007,
    type: "refractor",
    serial: "1/1",
    tags: ["Superfractor", "1/1", "世界唯一"],
    price: 18000000,
    buyNow: null,
    bids: 7,
    endsIn: 3600 * 72,
    gradient: "linear-gradient(145deg, #0a0a2a, #1a0a3a)",
    jersey: "👑",
    hot: true,
    desc: "Topps Chrome Superfractor 全世界僅此一張，PSA 10 Gem Mint，Kobe 生涯最高峰 2007-08 賽季，無論品相或稀缺度均為市場天花板等級。",
  },
  {
    id: 6,
    set: "1996-97 Fleer Ultra",
    title: "Kobe Bryant Fleer Ultra Rookie 新秀卡",
    year: 1996,
    type: "rookie",
    serial: "無序號",
    tags: ["新秀卡", "RC", "Fleer"],
    price: 320000,
    buyNow: 420000,
    bids: 19,
    endsIn: 3600 * 12,
    gradient: "linear-gradient(145deg, #1a0a3a, #2a1a4e)",
    jersey: "🟡",
    hot: false,
    desc: "Fleer Ultra 系列 Kobe 新秀卡，PSA 10 在同張卡的鑑定母數中比例極低，Gem Mint 品相代表無任何角落磨損、表面無刮痕。",
  },
  {
    id: 7,
    set: "2000-01 SPx",
    title: "Kobe Bryant SPx Winning Materials Jersey Auto",
    year: 2000,
    type: "patch",
    serial: "55/100",
    tags: ["Patch", "Auto", "球衣", "SPx"],
    price: 750000,
    buyNow: 950000,
    bids: 6,
    endsIn: 3600 * 30,
    gradient: "linear-gradient(145deg, #2a2a1a, #1a1a0a)",
    jersey: "💛",
    hot: false,
    desc: "SPx Winning Materials 系列，含有 Lakers 比賽球衣碎片並附有 Kobe 親筆簽名，限量 100 張，品相達 PSA 10。",
  },
  {
    id: 8,
    set: "2003-04 Topps Pristine",
    title: "Kobe Bryant Pristine Personal Endorsements",
    year: 2003,
    type: "auto",
    serial: "無序號",
    tags: ["Auto", "Pristine", "Topps"],
    price: 540000,
    buyNow: 680000,
    bids: 14,
    endsIn: 3600 * 8,
    gradient: "linear-gradient(145deg, #0a1a2a, #1a2a3a)",
    jersey: "✍️",
    hot: false,
    desc: "Topps Pristine 系列採用厚卡設計，保存難度高，PSA 10 在此系列中尤其稀缺，簽名呈現 Kobe 招牌藍色墨水。",
  },
  {
    id: 9,
    set: "1997-98 Metal Universe",
    title: "Kobe Bryant Metal Universe Precious Metal Gems",
    year: 1997,
    type: "refractor",
    serial: "6/100",
    tags: ["PMG", "短印", "金屬質感"],
    price: 2100000,
    buyNow: null,
    bids: 22,
    endsIn: 3600 * 4 + 900,
    gradient: "linear-gradient(145deg, #0a2a1a, #1a3a0a)",
    jersey: "💎",
    hot: true,
    desc: "Precious Metal Gems (PMG) 是 90 年代最具代表性的金屬面版稀缺平行卡之一，綠色版本限量 100 張，Kobe Bryant 版本為頂級收藏品。",
  },
  {
    id: 10,
    set: "2007-08 Exquisite Collection",
    title: "Kobe Bryant Exquisite Logoman Auto #/24",
    year: 2007,
    type: "patch",
    serial: "8/24",
    tags: ["Logoman", "Auto", "NBA Logo", "Exquisite"],
    price: 9500000,
    buyNow: null,
    bids: 18,
    endsIn: 3600 * 24,
    gradient: "linear-gradient(145deg, #2a0a0a, #3a1a00)",
    jersey: "🔶",
    hot: true,
    desc: "含有 NBA 官方球衣上的 LOGO 繡片，為 Patch 卡的最高等級，限量 24 張，配合 Kobe 親筆簽名，屬市場最稀缺商品之一。",
  },
  {
    id: 11,
    set: "2003-04 Ultimate Collection",
    title: "Kobe Bryant Ultimate Signatures Gold",
    year: 2003,
    type: "auto",
    serial: "10/25",
    tags: ["Auto", "Gold", "Ultimate", "短印"],
    price: 1650000,
    buyNow: 2000000,
    bids: 9,
    endsIn: 3600 * 48,
    gradient: "linear-gradient(145deg, #1a1a2a, #2a1a3a)",
    jersey: "🥇",
    hot: false,
    desc: "Upper Deck Ultimate Collection 金版簽名，限量 25 張，金色邊框設計精緻，配合 Kobe 簽名，PSA 10 在此系列中流通量極低。",
  },
  {
    id: 12,
    set: "1996-97 Bowman's Best",
    title: "Kobe Bryant Bowman's Best Refractor RC",
    year: 1996,
    type: "rookie",
    serial: "無序號",
    tags: ["RC", "Refractor", "Bowman", "新秀"],
    price: 880000,
    buyNow: 1100000,
    bids: 27,
    endsIn: 3600 * 6,
    gradient: "linear-gradient(145deg, #1a2a1a, #0a1a0a)",
    jersey: "🌟",
    hot: false,
    desc: "Bowman's Best 新秀折射卡，折射效果在光線下呈現彩虹光澤，PSA 10 代表卡角完整銳利、表面無任何缺陷，是新秀 RC 收藏中的高性價比選擇。",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function fmtPrice(n) {
  if (n >= 1000000) return `NT$ ${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1)}M`;
  if (n >= 10000)   return `NT$ ${Math.round(n / 10000)}萬`;
  return `NT$ ${n.toLocaleString()}`;
}

function fmtTime(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

// ─── Render ───────────────────────────────────────────────────────────────────
function buildCardPlaceholder(card, big = false) {
  const cls = big ? 'modal-card-placeholder' : 'card-placeholder';
  return `
    <div class="${cls}" style="--gradient:${card.gradient}">
      <div class="jersey">${card.jersey}</div>
      <div class="player-name-mini">KOBE BRYANT</div>
      <div class="year-mini">${card.year}-${String(card.year + 1).slice(-2)}</div>
      ${big ? `<div class="auto-sig">Kobe</div>` : ''}
      <div class="card-number-bg">24</div>
    </div>`;
}

function buildCard(card) {
  const urgent = card.endsIn < 3600 * 3;
  return `
    <article class="card" data-id="${card.id}" role="button" tabindex="0">
      <div class="card-image-wrap">
        ${buildCardPlaceholder(card)}
        <div class="badge-psa">PSA 10</div>
        ${card.serial !== '無序號' ? `<div class="badge-serial">${card.serial}</div>` : ''}
        ${card.hot ? `<div class="badge-hot">🔥 熱門</div>` : ''}
      </div>
      <div class="card-body">
        <div class="card-set">${card.set}</div>
        <div class="card-title">${card.title}</div>
        <div class="card-meta">Kobe Bryant · LAL · PSA 10 Gem Mint</div>
        <div class="card-tags">${card.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </div>
      <div class="card-footer">
        <div class="price-block">
          <div class="price-label">目前出價</div>
          <div class="price">${fmtPrice(card.price)}</div>
          <div class="bids">${card.bids} 次出價 · <span class="timer ${urgent ? '' : 'safe'}">${fmtTime(card.endsIn)} 結標</span></div>
        </div>
        ${card.buyNow
          ? `<button class="btn-buynow" data-action="buynow" data-id="${card.id}">立即購買</button>`
          : `<button class="btn-bid" data-action="bid" data-id="${card.id}">出價</button>`
        }
      </div>
    </article>`;
}

function renderGrid(cards) {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = cards.map(buildCard).join('');
  document.getElementById('results-count').textContent = `顯示 ${cards.length} 件`;
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function openModal(card) {
  const urgent = card.endsIn < 3600 * 3;
  document.getElementById('modal-body').innerHTML = `
    <div class="modal-card-top">
      ${buildCardPlaceholder(card, true)}
    </div>
    <div class="modal-info">
      <div class="modal-set">${card.set}</div>
      <div class="modal-title">${card.title}</div>
      <div class="modal-desc">${card.desc}</div>
      <div class="modal-specs">
        <div class="spec"><div class="spec-label">鑑定等級</div><div class="spec-value gold">PSA 10 · Gem Mint</div></div>
        <div class="spec"><div class="spec-label">序號</div><div class="spec-value">${card.serial}</div></div>
        <div class="spec"><div class="spec-label">系列年份</div><div class="spec-value">${card.year}-${String(card.year + 1).slice(-2)}</div></div>
        <div class="spec"><div class="spec-label">出價次數</div><div class="spec-value">${card.bids} 次</div></div>
        <div class="spec"><div class="spec-label">結標時間</div><div class="spec-value ${urgent ? 'gold' : ''}">${fmtTime(card.endsIn)}</div></div>
        <div class="spec"><div class="spec-label">立即購買</div><div class="spec-value">${card.buyNow ? fmtPrice(card.buyNow) : '不適用'}</div></div>
      </div>
      <div class="modal-price-row">
        <div>
          <div class="modal-price-sub">目前最高出價</div>
          <div class="modal-price">${fmtPrice(card.price)}</div>
        </div>
        <div class="modal-actions">
          <button class="btn-bid" onclick="handleBid(${card.id})">立即出價</button>
          ${card.buyNow ? `<button class="btn-buynow" onclick="handleBuyNow(${card.id})">立即購買 ${fmtPrice(card.buyNow)}</button>` : ''}
        </div>
      </div>
    </div>`;
  document.getElementById('modal-overlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

function handleBid(id) {
  const card = CARDS.find(c => c.id === id);
  alert(`您正在對「${card.title}」出價\n目前價格：${fmtPrice(card.price)}\n\n（實際競標功能整合中）`);
}

function handleBuyNow(id) {
  const card = CARDS.find(c => c.id === id);
  alert(`立即購買「${card.title}」\n購買價格：${fmtPrice(card.buyNow)}\n\n（結帳流程整合中）`);
}

// ─── Filters & Sort ───────────────────────────────────────────────────────────
function getFiltered() {
  const sort  = document.getElementById('sort-select').value;
  const year  = document.getElementById('year-select').value;
  const type  = document.getElementById('type-select').value;
  const query = document.getElementById('search-input').value.toLowerCase().trim();

  let list = CARDS.filter(c => {
    if (year !== 'all' && c.year !== parseInt(year)) return false;
    if (type !== 'all' && c.type !== type) return false;
    if (query && !c.title.toLowerCase().includes(query) && !c.set.toLowerCase().includes(query)) return false;
    return true;
  });

  if (sort === 'price-asc')  list = list.slice().sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list = list.slice().sort((a, b) => b.price - a.price);
  if (sort === 'ending')     list = list.slice().sort((a, b) => a.endsIn - b.endsIn);
  if (sort === 'newest')     list = list.slice().sort((a, b) => b.year - a.year);

  return list;
}

function applyFilters() { renderGrid(getFiltered()); }

// ─── Countdown Timer ──────────────────────────────────────────────────────────
function startCountdown() {
  setInterval(() => {
    CARDS.forEach(c => { if (c.endsIn > 0) c.endsIn--; });
    // Update only visible timers without full re-render
    document.querySelectorAll('[data-id]').forEach(el => {
      const card = CARDS.find(c => c.id === parseInt(el.dataset.id));
      if (!card) return;
      const timerEl = el.querySelector('.timer');
      if (!timerEl) return;
      const urgent = card.endsIn < 3600 * 3;
      timerEl.textContent = `${fmtTime(card.endsIn)} 結標`;
      timerEl.classList.toggle('safe', !urgent);
    });
  }, 1000);
}

// ─── Event Listeners ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderGrid(CARDS);
  startCountdown();

  // Filter controls
  ['sort-select', 'year-select', 'type-select'].forEach(id => {
    document.getElementById(id).addEventListener('change', applyFilters);
  });
  document.getElementById('search-input').addEventListener('input', applyFilters);

  // Card click → modal
  document.getElementById('product-grid').addEventListener('click', e => {
    const action = e.target.dataset.action;
    const id     = parseInt(e.target.dataset.id);
    if (action === 'bid')    { e.stopPropagation(); handleBid(id); return; }
    if (action === 'buynow') { e.stopPropagation(); handleBuyNow(id); return; }
    const article = e.target.closest('.card');
    if (article) openModal(CARDS.find(c => c.id === parseInt(article.dataset.id)));
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
});
