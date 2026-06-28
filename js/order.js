const categories = {
  coffee: '커피',
  latte: '라떼',
  noncoffee: '논커피',
  smoothie: '스무디',
  dessert: '디저트',
  subscription: '정기구독'
};

const products = [
  { id: 'ice-americano-410', cat: 'coffee', name: '410ml 아이스아메리카노', price: 1200, desc: '까치커피바 대표 가성비 아메리카노', img: 'assets/coffee.jpg', badge: '대표' },
  { id: 'americano', cat: 'coffee', name: '아메리카노', price: 3800, desc: '깔끔한 산미와 고소한 밸런스', img: 'assets/coffee.jpg', badge: 'HOT/ICE' },
  { id: 'latte410', cat: 'coffee', name: '410ml 카페라떼', price: 1700, desc: '부드러운 우유와 에스프레소', img: 'assets/coffee.jpg', badge: '추천' },
  { id: 'cafe-latte', cat: 'coffee', name: '카페라떼', price: 4500, desc: '고소하고 부드러운 기본 라떼', img: 'assets/coffee.jpg', badge: 'HOT/ICE' },
  { id: 'coldbrew', cat: 'coffee', name: '콜드브루 커피', price: 3800, desc: '디카페인 변경 가능', img: 'assets/coffee.jpg', badge: '디카페인' },
  { id: 'coldbrew-latte', cat: 'coffee', name: '콜드브루 라떼', price: 4400, desc: '디카페인 변경 가능', img: 'assets/coffee.jpg', badge: '디카페인' },
  { id: 'handdrip', cat: 'coffee', name: '핸드드립커피', price: 5000, desc: '신선한 원두로 정성껏 내리는 커피', img: 'assets/coffee.jpg', badge: 'SIGNATURE' },
  { id: 'choco-latte', cat: 'latte', name: '더블초코라떼', price: 4500, desc: '진한 초콜릿 풍미의 달콤한 라떼', img: 'assets/brownie.jpg', badge: '달콤' },
  { id: 'mocha', cat: 'latte', name: '까치마시멜로모카', price: 5500, desc: '마시멜로와 모카의 부드러운 조합', img: 'assets/coffee.jpg', badge: '추천' },
  { id: 'ggachi-latte', cat: 'latte', name: '까치라떼', price: 5500, desc: '까치커피바의 시그니처 라떼', img: 'assets/coffee.jpg', badge: 'SIGNATURE' },
  { id: 'mango-sorbet', cat: 'noncoffee', name: '망고소르베', price: 3900, desc: '상큼한 망고 베이스 논커피', img: 'assets/keyring.jpg', badge: '상큼' },
  { id: 'strawberry-smoothie-non', cat: 'noncoffee', name: '오리지널딸기스무디', price: 6000, desc: '딸기 과육감이 느껴지는 스무디', img: 'assets/brownie.jpg', badge: 'ICE' },
  { id: 'mango-smoothie-non', cat: 'noncoffee', name: '오리지널망고스무디', price: 6000, desc: '진한 망고 향의 부드러운 스무디', img: 'assets/keyring.jpg', badge: 'ICE' },
  { id: 'blueberry-smoothie-non', cat: 'noncoffee', name: '오리지널블루베리스무디', price: 6000, desc: '블루베리의 산뜻한 단맛', img: 'assets/coffee.jpg', badge: 'ICE' },
  { id: 'strawberry-smoothie', cat: 'smoothie', name: '오리지널딸기스무디', price: 6000, desc: '딸기 베이스의 시원한 음료', img: 'assets/brownie.jpg', badge: 'BEST' },
  { id: 'mango-smoothie', cat: 'smoothie', name: '오리지널망고스무디', price: 6000, desc: '망고 베이스의 시원한 음료', img: 'assets/keyring.jpg', badge: 'ICE' },
  { id: 'blueberry-smoothie', cat: 'smoothie', name: '오리지널블루베리스무디', price: 6000, desc: '블루베리 베이스의 시원한 음료', img: 'assets/coffee.jpg', badge: 'ICE' },
  { id: 'ggachi-smoothie', cat: 'smoothie', name: '까치라떼', price: 5500, desc: '고소하고 달콤한 시그니처 음료', img: 'assets/coffee.jpg', badge: '추천' },
  { id: 'brownie', cat: 'dessert', name: '더블초코 브라우니', price: 4500, desc: '매장에서 직접 굽는 쫀득한 수제 브라우니', img: 'assets/brownie.jpg', badge: 'SIGNATURE' },
  { id: 'madeleine', cat: 'dessert', name: '까치 마들렌', price: 2900, desc: '겉은 바삭, 속은 촉촉한 마들렌', img: 'assets/madeleine.jpg', badge: 'SIGNATURE' },
  { id: 'sub10', cat: 'subscription', name: '10일권 정기구독', price: 10000, desc: '아메리카노 410ML 매일 1잔', img: 'assets/coffee.jpg', badge: 'BEST' },
  { id: 'sub20', cat: 'subscription', name: '20일권 정기구독', price: 19900, desc: '아메리카노 410ML 매일 1잔', img: 'assets/coffee.jpg', badge: '구독' },
  { id: 'sub30', cat: 'subscription', name: '30일권 정기구독', price: 29700, desc: '하루 990원으로 즐기는 커피', img: 'assets/coffee.jpg', badge: '할인' }
];

let currentCat = 'coffee';
let dine = '매장';
let cart = new Map();

const productGrid = document.getElementById('productGrid');
const catTitle = document.getElementById('catTitle');
const cartList = document.getElementById('cartList');
const subtotalEl = document.getElementById('subtotal');
const discountEl = document.getElementById('discount');
const totalEl = document.getElementById('total');
const checkout = document.getElementById('checkout');
const dineLabel = document.getElementById('dineLabel');
const modal = document.getElementById('orderModal');

function won(n) {
  return n.toLocaleString('ko-KR') + '원';
}

function renderProducts() {
  catTitle.textContent = categories[currentCat];
  const list = products.filter(p => p.cat === currentCat);
  productGrid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-img"><img src="${p.img}" alt="${p.name}"></div>
      <div class="product-info">
        <small>${p.badge}</small>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-bottom">
          <strong>${won(p.price)}</strong>
          <button class="add-btn" data-add="${p.id}" aria-label="${p.name} 담기">+</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderCart() {
  const items = [...cart.values()];
  if (!items.length) {
    cartList.innerHTML = '<div class="cart-empty">아직 담긴 메뉴가 없습니다.<br>왼쪽에서 메뉴를 선택해 주세요.</div>';
  } else {
    cartList.innerHTML = items.map(item => `
      <div class="cart-item">
        <div>
          <h3>${item.name}</h3>
          <small>${won(item.price)} · ${dine}</small>
          <div class="qty">
            <button data-minus="${item.id}">−</button>
            <strong>${item.qty}</strong>
            <button data-plus="${item.id}">+</button>
          </div>
        </div>
        <div class="cart-price">${won(item.price * item.qty)}</div>
      </div>
    `).join('');
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = items.some(item => item.cat === 'subscription') ? 0 : 0;
  subtotalEl.textContent = won(subtotal);
  discountEl.textContent = won(discount);
  totalEl.textContent = won(subtotal - discount);
  checkout.disabled = items.length === 0;
}

function addProduct(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  const prev = cart.get(id);
  cart.set(id, { ...p, qty: prev ? prev.qty + 1 : 1 });
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.get(id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart.delete(id);
  else cart.set(id, item);
  renderCart();
}

document.querySelectorAll('.kiosk-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.kiosk-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = btn.dataset.cat;
    renderProducts();
  });
});

document.querySelectorAll('.dine-toggle button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.dine-toggle button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    dine = btn.dataset.dine;
    dineLabel.textContent = dine;
    renderCart();
  });
});

document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  const plus = e.target.closest('[data-plus]');
  const minus = e.target.closest('[data-minus]');
  if (add) addProduct(add.dataset.add);
  if (plus) changeQty(plus.dataset.plus, 1);
  if (minus) changeQty(minus.dataset.minus, -1);
});

checkout.addEventListener('click', () => {
  modal.classList.add('show');
});

document.getElementById('resetOrder').addEventListener('click', () => {
  cart.clear();
  modal.classList.remove('show');
  renderCart();
});

renderProducts();
renderCart();
