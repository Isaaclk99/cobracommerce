async function renderProduct(){
  const container = document.getElementById('product-detail');
  if(!container) return;
  const products = await Store.loadProducts();
  const id = new URLSearchParams(location.search).get('id');
  const p = products.find(x => x.id===id) || products[0];
  container.innerHTML = `
    <div class="row">
      <div style="flex:1;min-width:280px">
        <img src="${p.image}" alt="${p.title}" style="width:100%;height:auto;border-radius:16px;border:1px solid var(--border)"/>
      </div>
      <div style="flex:1;min-width:280px">
        <h1>${p.title}</h1>
        <p class="price" id="price" data-price-usd="${p.priceUSD}">${Store.format(p.priceUSD)}</p>
        <p>${p.description}</p>
        <div class="row">
          <input id="qty" type="number" class="input" value="1" min="1" style="width:100px"/>
          <button id="add" class="btn primary">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('add').addEventListener('click', ()=>{
    const qty = parseInt(document.getElementById('qty').value || '1', 10);
    Store.addToCart({ id: p.id, title: p.title, priceUSD: p.priceUSD, qty });
  });
  const priceEl = document.getElementById('price');
  document.addEventListener('prices:rerender', () => {
    const usd = parseFloat(priceEl.getAttribute('data-price-usd'));
    priceEl.textContent = Store.format(usd);
  });
}
document.addEventListener('DOMContentLoaded', renderProduct);
