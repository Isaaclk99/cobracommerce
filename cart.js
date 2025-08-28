function calcTotals(items){
  const subtotalUSD = items.reduce((a,b)=> a + b.priceUSD * b.qty, 0);
  const shippingUSD = items.length ? 5 : 0; // flat mock
  const totalUSD = subtotalUSD + shippingUSD;
  return { subtotalUSD, shippingUSD, totalUSD };
}

function renderCart(){
  const tbody = document.getElementById('cart-body');
  const summary = document.getElementById('cart-summary');
  const items = Store.getCart();
  if(!items.length){
    tbody.innerHTML = '<tr><td colspan="5">Your cart is empty.</td></tr>';
    summary.innerHTML = '<p>—</p>';
    return;
  }
  tbody.innerHTML = items.map(it => `
    <tr>
      <td>${it.title}</td>
      <td data-price-usd="${it.priceUSD}">${Store.format(it.priceUSD)}</td>
      <td><input data-qty="${it.id}" type="number" class="input" value="${it.qty}" min="1" style="width:80px"/></td>
      <td data-line-usd="${it.id}">${Store.format(it.priceUSD * it.qty)}</td>
      <td><button class="btn" data-remove="${it.id}">Remove</button></td>
    </tr>
  `).join('');

  tbody.querySelectorAll('[data-qty]').forEach(inp => {
    inp.addEventListener('change', (e)=>{
      const id = e.currentTarget.getAttribute('data-qty');
      const qty = parseInt(e.currentTarget.value||'1',10);
      Store.updateQty(id, qty);
      renderCart();
    });
  });
  tbody.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', (e)=>{
      Store.remove(e.currentTarget.getAttribute('data-remove'));
      renderCart();
    });
  });

  const totals = calcTotals(items);
  summary.innerHTML = `
    <p>Subtotal: <strong data-subtotal="${totals.subtotalUSD}">${Store.format(totals.subtotalUSD)}</strong></p>
    <p>Shipping: <strong data-shipping="${totals.shippingUSD}">${Store.format(totals.shippingUSD)}</strong></p>
    <p>Total: <strong data-total="${totals.totalUSD}">${Store.format(totals.totalUSD)}</strong></p>
    <a class="btn primary" href="./checkout.html">Proceed to Checkout</a>
  `;

  // react to currency changes
  document.addEventListener('prices:rerender', ()=>{
    tbody.querySelectorAll('[data-price-usd]').forEach(el => {
      el.textContent = Store.format(parseFloat(el.getAttribute('data-price-usd')));
    });
    items.forEach(it => {
      const lineEl = tbody.querySelector(`[data-line-usd="${it.id}"]`);
      if(lineEl) lineEl.textContent = Store.format(it.priceUSD * it.qty);
    });
    summary.querySelectorAll('[data-subtotal],[data-shipping],[data-total]').forEach(el=>{
      const val = parseFloat(el.getAttribute('data-subtotal')||el.getAttribute('data-shipping')||el.getAttribute('data-total'));
      el.textContent = Store.format(val);
    });
  });
}

document.addEventListener('DOMContentLoaded', renderCart);
document.addEventListener('cart:update', renderCart);
