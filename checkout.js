function renderCheckout(){
  const items = Store.getCart();
  const totalUSD = items.reduce((a,b)=> a + b.priceUSD * b.qty, 0) + (items.length?5:0);
  const totalEl = document.getElementById('total');
  const methodEl = document.getElementById('method');

  function updateTotal(){ totalEl.textContent = Store.format(totalUSD); }
  updateTotal();
  document.addEventListener('prices:rerender', updateTotal);

  document.getElementById('pay').addEventListener('click', ()=>{
    const method = methodEl.value; // KBZPAY, WAVE, STRIPE, PAYPAL
    // Mock redirects
    if(method==='KBZPAY') location.href = 'https://mock.kbzpay.example/qr?amount='+totalUSD;
    else if(method==='WAVE') location.href = 'https://mock.wave.example/pay?amount='+totalUSD;
    else if(method==='STRIPE') alert('Stripe client secret (mock): pi_123_secret_abc');
    else if(method==='PAYPAL') location.href = 'https://www.paypal.com/checkoutnow?token=mock';
  });
}
document.addEventListener('DOMContentLoaded', renderCheckout);
