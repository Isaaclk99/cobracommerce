async function renderProducts(){
  const list = document.getElementById('product-list');
  if(!list) return;
  const products = await Store.loadProducts();
  const q = (new URLSearchParams(location.search)).get('q')?.toLowerCase() || '';
  const filtered = products.filter(p => p.title.toLowerCase().includes(q));
  list.innerHTML = filtered.map(p => `
    <div class="card">
      <img src="${p.image}" alt="${p.title}"/>
      <h3>${p.title}</h3>
      <p class="price" data-price-usd="${p.priceUSD}">${Store.format(p.priceUSD)}</p>
      <div class="row">
        <a class="btn" href="./product.html?id=${encodeURIComponent(p.id)}">View</a>
        <button class="btn primary" data-add="${p.id}">Add to Cart</button>
      </div>
    </div>
  `).join('');
  list.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-add');
      const p = products.find(x => x.id===id);
      Store.addToCart({ id: p.id, title: p.title, priceUSD: p.priceUSD, qty: 1 });
    });
  });
  document.addEventListener('prices:rerender', () => {
    list.querySelectorAll('[data-price-usd]').forEach(el => {
      const usd = parseFloat(el.getAttribute('data-price-usd'));
      el.textContent = Store.format(usd);
    });
  });
}
document.addEventListener('DOMContentLoaded', renderProducts);
