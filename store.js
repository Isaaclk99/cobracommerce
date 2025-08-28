// Simple store for currency, cart, and products
const Store = {
  fxRates: { USD: 1, MMK: 2100 },
  currency: localStorage.getItem('currency') || 'USD',

  format(amountUSD){
    const rate = this.fxRates[this.currency] || 1;
    const val = amountUSD * rate;
    const symbol = this.currency === 'USD' ? '$' : 'MMK ';
    return symbol + (this.currency === 'USD' ? val.toFixed(2) : Math.round(val).toLocaleString());
  },

  setCurrency(cur){
    this.currency = cur;
    localStorage.setItem('currency', cur);
    document.dispatchEvent(new CustomEvent('currency:change', { detail: cur }));
  },

  getCart(){
    try { return JSON.parse(localStorage.getItem('cart')||'[]'); }
    catch{ return []; }
  },
  saveCart(items){
    localStorage.setItem('cart', JSON.stringify(items));
    document.dispatchEvent(new Event('cart:update'));
  },
  addToCart(item){ // {id, title, priceUSD, qty}
    const cart = this.getCart();
    const idx = cart.findIndex(x => x.id === item.id);
    if(idx >= 0){ cart[idx].qty += item.qty || 1; }
    else { cart.push({ ...item, qty: item.qty || 1 }); }
    this.saveCart(cart);
  },
  updateQty(id, qty){
    const cart = this.getCart().map(x => x.id===id?{...x, qty: Math.max(1, qty)}:x);
    this.saveCart(cart);
  },
  remove(id){
    const cart = this.getCart().filter(x => x.id!==id);
    this.saveCart(cart);
  },
  clear(){
    this.saveCart([]);
  },

  async loadProducts(){
    const res = await fetch('./assets/data/products.json');
    return res.json();
  }
};

// header helpers
function renderHeader(){
  const el = document.getElementById('app-header');
  if(!el) return;
  const cartCount = Store.getCart().reduce((a,b)=>a+b.qty,0);
  el.innerHTML = `
    <div class="brand"><a href="./index.html">E‑Commerce (Vanilla)</a></div>
    <nav class="nav">
      <a href="./products.html">Products</a>
      <a href="./cart.html">Cart <span class="badge" id="cart-count">${cartCount}</span></a>
      <select id="currency-select" class="input">
        <option value="USD"${Store.currency==='USD'?' selected':''}>USD</option>
        <option value="MMK"${Store.currency==='MMK'?' selected':''}>MMK</option>
      </select>
    </nav>
  `;
  el.querySelector('#currency-select').addEventListener('change', (e)=> Store.setCurrency(e.target.value));
}

document.addEventListener('DOMContentLoaded', renderHeader);
document.addEventListener('cart:update', renderHeader);
document.addEventListener('currency:change', () => {
  // let each page re-render prices
  document.dispatchEvent(new Event('prices:rerender'));
});
