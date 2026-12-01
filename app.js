const cart = new Map();
const catBar = document.getElementById('cats');
const catalog = document.getElementById('catalog');
let active = 'All';

const photos = {
  Laptops: ['1517336714731-489689fd1ca8','1496181133206-80ce9b88a853','1593642632823-8f785ba67e45'],
  Desktops: ['1587202372634-32705e3bf49c','1593640408182-31c70c8268f5','1625842268584-8f3296236761'],
  Tablets: ['1544244015-0df4b3ffc6b0','1561154464-82e9adf32764','1542751110-97427bbecf20'],
  GPUs: ['1591488320449-011701bb6704','1591799264318-7e6ef8ddb7ea','1518770660439-4636190af475'],
  CPUs: ['1518770660439-4636190af475','1518773553398-650c184e0bb3','1591799264318-7e6ef8ddb7ea'],
  RAM: ['1562976540-1502c2145186','1591799264318-7e6ef8ddb7ea'],
  Storage: ['1531492746076-161ca9bcad58','1597872200969-2b65d56bd16b'],
  Monitors: ['1527443224154-c4a3942d3acf','1547119957-637f8679db1e','1593640408182-31c70c8268f5'],
  Mice: ['1527864550417-7fd91fc51a46','1615663245857-ac93bb7c39e7'],
  Keyboards: ['1511467687858-23d96c32e4ae','1587829741301-dc798b83add3','1595225476474-87563907a212'],
  Accessories: ['1505740420928-5e560c06d30e','1583394838336-acd977736f90','1484704849700-f032a568e944'],
  Networking: ['1544197150-b99a580bb7a8','1558494949-ef010cbdcc31'],
  Hardware: ['1518770660439-4636190af475','1587202372775-e229f172b9d7','1591799264318-7e6ef8ddb7ea']
};

function money(n){ return '$' + Number(n).toLocaleString(); }
function photoFor(p){
  if (p.image) return p.image;
  const pool = photos[p.category] || photos.Hardware;
  const n = parseInt(String(p.id).replace(/\D/g, ''), 10) || 0;
  const id = pool[n % pool.length];
  return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=900&q=70';
}
function card(p){
  const el = document.createElement('article');
  el.className = 'card';
  el.dataset.id = p.id;
  const src = photoFor(p);
  const badges = (p.badges||[]).map(b => `<span class="badge ${b}">${b}</span>`).join('');
  const was = p.was ? `<span class="was">${money(p.was)}</span>` : '';
  el.innerHTML = `
    <div class="art">
      <img src="${src}" alt="${p.name}" loading="lazy" referrerpolicy="no-referrer" />
      <span class="cat-pill">${p.category}</span>
    </div>
    <div class="card-body">
      <div class="badges">${badges}</div>
      <h3>${p.name}</h3>
      <div class="meta">${p.blurb}</div>
      <div class="rating">${p.rating} ★ · ${p.stock} in stock</div>
      <div class="price-row">
        <span class="price">${money(p.price)}</span>
        ${was}
      </div>
      <button class="add" data-add="${p.id}">Add to cart</button>
    </div>`;
  const img = el.querySelector('img');
  img.onerror = () => { img.src = 'https://picsum.photos/seed/' + encodeURIComponent(p.id) + '/900/600'; };
  return el;
}
function paint(node, list){ node.innerHTML = ''; list.forEach(p => node.appendChild(card(p))); }
function filtered(){
  const q = document.getElementById('q').value.trim().toLowerCase();
  return PRODUCTS.filter(p => (active==='All' || p.category===active) && (`${p.name} ${p.category} ${p.blurb}`.toLowerCase().includes(q)));
}
function render(){
  const list = filtered();
  paint(document.getElementById('trending'), list.filter(p => p.badges?.includes('trending')).slice(0,8));
  paint(document.getElementById('newest'), list.filter(p => p.badges?.includes('new')).slice(0,8));
  paint(document.getElementById('bestsellers'), list.filter(p => p.badges?.includes('best')).slice(0,8));
  paint(document.getElementById('deals'), list.filter(p => p.badges?.includes('deal') || p.was).slice(0,8));
  paint(catalog, list);
  document.getElementById('resultCount').textContent = list.length + ' items';
  document.getElementById('skuCount').textContent = PRODUCTS.length;
}
function categories(){
  const cats = ['All', ...new Set(PRODUCTS.map(p => p.category))];
  catBar.innerHTML = '';
  cats.forEach(c => {
    const b = document.createElement('button');
    b.textContent = c;
    if (c===active) b.classList.add('active');
    b.onclick = () => { active = c; categories(); render(); };
    catBar.appendChild(b);
  });
}
function renderCart(){
  const lines = document.getElementById('cartLines');
  lines.innerHTML = '';
  let total = 0, count = 0;
  cart.forEach((qty, id) => {
    const p = PRODUCTS.find(x => x.id===id);
    if (!p) return;
    total += p.price * qty; count += qty;
    const row = document.createElement('div');
    row.className = 'line';
    row.innerHTML = `<img src="${photoFor(p)}" alt="" referrerpolicy="no-referrer" /><span>${p.name} × ${qty}</span><b>${money(p.price*qty)}</b>`;
    lines.appendChild(row);
  });
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = money(total);
}
document.body.addEventListener('click', e => {
  const id = e.target.closest('[data-add]')?.dataset.add;
  if (!id) return;
  cart.set(id, (cart.get(id)||0)+1);
  renderCart();
  document.getElementById('drawer').hidden = false;
});
document.getElementById('q').addEventListener('input', render);
document.getElementById('cartBtn').onclick = () => { document.getElementById('drawer').hidden = false; };
document.getElementById('closeCart').onclick = () => { document.getElementById('drawer').hidden = true; };
document.getElementById('checkout').onclick = () => alert('Demo checkout — connect payments later.');
categories();
render();
renderCart();
