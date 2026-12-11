const products = [
{id:'pixie',name:'Pixie cut',spec:'4 by 4 full closure · Human hair',price:70000,img:'images/product-pixie.jpg'},
{id:'loose',name:'Loose wave',spec:'4 by 4 T-part closure · 30 inches',price:70000,img:'images/product-loose.jpg'},
{id:'bone',name:'Bone straight',spec:'4 by 4 T-part closure · 30 inches',price:70000,img:'images/product-bone.jpg'},
{id:'upart',name:'U-part',spec:'Body wavy wig · 28 inches',price:70000,img:'images/product-upart.jpg'},
{id:'bangs',name:'Body wave bangs',spec:'4 by 4 T-part closure · 28 inches',price:70000,img:'images/product-bangs.jpg'},
{id:'headband',name:'Headband',spec:'Pixie curls wig · 12 inches',price:65000,img:'images/product-headband.jpg'},
{id:'dolly',name:'Dolly braids',spec:'Detachable ponytail · 10 inches',price:15000,img:'images/product-dolly.jpg'},
{id:'boho',name:'Boho braids',spec:'Detachable ponytail · 16 inches',price:18000,img:'images/product-boho.jpg'},
{id:'barbie',name:'Barbie flip',spec:'Detachable ponytail · 12 inches',price:18000,img:'images/product-barbie.jpg'},
{id:'straightpony',name:'Straight ponytail',spec:'Barrel curls · 28 inches',price:25000,img:'images/product-straightpony.jpg'},
{id:'bodypony',name:'Body wave ponytail',spec:'Detachable ponytail · 20 inches',price:25000,img:'images/product-bodypony.jpg'}
];

const cart = {};
const money = (n) => '₦' + n.toLocaleString('en-US');
const $$ = (s) => document.querySelectorAll(s);

function setQty(id, qty) {
  if (qty > 0) cart[id] = qty; else delete cart[id];
  render();
}

function render() {
  const chosen = products.filter((p) => cart[p.id]);
  const count = chosen.reduce((n, p) => n + cart[p.id], 0);
  const total = chosen.reduce((n, p) => n + cart[p.id] * p.price, 0);

  $$('[data-count]').forEach((el) => { el.textContent = count; });
  $$('[data-total]').forEach((el) => { el.textContent = money(total); });
  $$('[data-show="items"]').forEach((el) => { el.hidden = count === 0; });
  $$('[data-show="empty"]').forEach((el) => { el.hidden = count > 0; });

  document.getElementById('lines').innerHTML = chosen.map((p) => `
    <div class="it"><img src="${p.img}" alt="${p.name}">
      <div style="flex:1"><h4>${p.name}</h4><p>${p.spec}</p>
        <div style="display:flex;align-items:center;gap:8px;margin-top:8px">
          <button class="qb" type="button" aria-label="Decrease quantity" data-qty="${p.id}" data-step="-1">−</button>
          <span style="min-width:24px;text-align:center">${cart[p.id]}</span>
          <button class="qb" type="button" aria-label="Increase quantity" data-qty="${p.id}" data-step="1">+</button>
        </div>
      </div><b>${money(p.price * cart[p.id])}</b></div>`).join('');
}

function show(view) {
  document.getElementById('view-shop').hidden = view !== 'shop';
  document.getElementById('view-checkout').hidden = view !== 'checkout';
  window.scrollTo({ top: 0, behavior: 'instant' });
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.add) setQty(b.dataset.add, (cart[b.dataset.add] || 0) + 1);
  if (b.dataset.qty) setQty(b.dataset.qty, (cart[b.dataset.qty] || 0) + Number(b.dataset.step));
  if (b.dataset.go) show(b.dataset.go);
});

render();

/* Changing reviews: fade reveal in & out every 5 seconds */
const reviewSets = [
  [
    { quote: '“[Placeholder review] It arrived exactly as pictured and sat flawlessly.”', name: 'Customer name', img: 'images/review-1.jpg' },
    { quote: '“[Placeholder review] The quality and the finishing made me come back for a second piece.”', name: 'Customer name', img: 'images/review-2.jpg' },
    { quote: '“[Placeholder review] Easy to order, fast replies, and delivered to my door.”', name: 'Customer name', img: 'images/review-3.jpg' }
  ],
  [
    { quote: '“[Placeholder review] Soft, full, and ready to wear straight out of the box.”', name: 'Customer name', img: 'images/review-4.jpg' },
    { quote: '“[Placeholder review] My revamp came back looking brand new. Worth every naira.”', name: 'Customer name', img: 'images/review-5.jpg' },
    { quote: '“[Placeholder review] The ponytail blended seamlessly and held up all weekend.”', name: 'Customer name', img: 'images/review-6.jpg' }
  ]
];

const revCards = Array.from($$('#reviews .rev-card'));
const revDots = document.querySelector('#reviews .rev-dots');
let revPage = 0;

if (revCards.length && reviewSets.length > 1) {
  if (revDots) {
    revDots.innerHTML = reviewSets.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('');
  }

  setInterval(() => {
    if (document.hidden || document.getElementById('view-shop').hidden) return;
    revPage = (revPage + 1) % reviewSets.length;
    const nextSet = reviewSets[revPage];

    if (revDots) {
      revDots.querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', i === revPage));
    }

    revCards.forEach((card, idx) => {
      const item = nextSet[idx % nextSet.length];
      setTimeout(() => {
        card.classList.add('is-fading');
        setTimeout(() => {
          const q = card.querySelector('.rev-quote');
          const n = card.querySelector('.rev-name');
          const pic = card.querySelector('.rev-pic');
          if (q) q.textContent = item.quote;
          if (n) n.textContent = item.name;
          if (pic) pic.innerHTML = `<img src="${item.img}" alt="Customer wearing Jahd Hair" onerror="this.remove()">`;
          card.classList.remove('is-fading');
        }, 700);
      }, idx * 140);
    });
  }, 5000);
}

/* Top-right phone navigation frosted box & Back to top button */
const mobToggle = document.querySelector('.mob-toggle');
const mobDrawer = document.getElementById('mob-drawer');
const mobBackdrop = document.querySelector('.mob-backdrop');
const bttBtn = document.querySelector('.btt');
const revSec = document.getElementById('reviews');

const positionDrawer = () => {
  if (!mobToggle || !mobDrawer) return;
  const rect = mobToggle.getBoundingClientRect();
  if (rect.height > 0) {
    mobDrawer.style.top = `${Math.max(12, Math.round(rect.bottom + 8))}px`;
  }
};

if (mobToggle && mobDrawer && mobBackdrop) {
  const drawerLinks = Array.from(mobDrawer.querySelectorAll('.mob-drawer-links a'));
  const targets = drawerLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  const setMobMenu = (open) => {
    if (open) positionDrawer();
    mobToggle.classList.toggle('is-open', open);
    mobDrawer.classList.toggle('is-open', open);
    mobBackdrop.classList.toggle('is-open', open);
    mobToggle.setAttribute('aria-expanded', String(open));
    mobDrawer.setAttribute('aria-hidden', String(!open));
  };

  mobToggle.addEventListener('click', () => setMobMenu(!mobDrawer.classList.contains('is-open')));
  mobBackdrop.addEventListener('click', () => setMobMenu(false));
  drawerLinks.forEach((a) => a.addEventListener('click', () => setMobMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobDrawer.classList.contains('is-open')) setMobMenu(false);
  });

  const syncScrollUI = () => {
    let current = '';
    targets.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.5) current = '#' + sec.id;
    });
    drawerLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === current));

    if (mobDrawer.classList.contains('is-open')) positionDrawer();

    if (bttBtn) {
      bttBtn.classList.toggle('is-visible', window.scrollY > 300);
      if (revSec) {
        const r = revSec.getBoundingClientRect();
        const y = window.innerHeight - 36;
        bttBtn.classList.toggle('on-dark', r.top <= y && r.bottom >= y);
      }
    }
  };

  window.addEventListener('scroll', syncScrollUI, { passive: true });
  window.addEventListener('resize', positionDrawer, { passive: true });
  syncScrollUI();
}

if (bttBtn) {
  bttBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
