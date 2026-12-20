const products = [
  {name:'Sample Rice',price:65,gst:5,stock:40},
  {name:'Sample Ghee',price:480,gst:12,stock:15},
  {name:'Sample Tea',price:180,gst:18,stock:25}
];
const orders = [];
let balance = 500;
const $ = id => document.getElementById(id);
const money = x => '₹' + Number(x).toFixed(2);
const round = n => Math.round((n + Number.EPSILON)*100)/100;
products.forEach((p,i) => {const o=document.createElement('option');o.value=i;o.textContent=p.name+' · '+money(p.price);$('product').append(o);});
function figures(){const p=products[Number($('product').value)],qty=Number($('qty').value);
const subtotal=round(p.price*qty),tax=round(subtotal*p.gst/100);return {p,qty,subtotal,tax,total:round(subtotal+tax)};}
function row(left,right){const d=document.createElement('div');d.className='row';const a=document.createElement('span'),b=document.createElement('strong');a.textContent=left;b.textContent=right;d.append(a,b);return d;}
function render(){ $('sales').textContent=money(orders.reduce((a,o)=>a+o.total,0));$('count').textContent=orders.length;$('due').textContent=money(balance);
$('stock').replaceChildren(...products.map(p=>row(p.name,p.stock+' units')));
$('orders').replaceChildren(...(orders.length?orders.map(o=>row('#'+o.id+' · '+o.name+' · '+o.mode,money(o.total))):[row('No demo orders yet','')]));
const f=figures();$('preview').textContent='Subtotal '+money(f.subtotal)+' + GST '+money(f.tax)+' = '+money(f.total);}
$('product').onchange=render;$('qty').oninput=render;
$('bill').onsubmit=e=>{e.preventDefault();const f=figures();
if(!Number.isInteger(f.qty)||f.qty<1||f.qty>f.p.stock){$('message').textContent='Choose an available quantity.';return;}
f.p.stock-=f.qty;const mode=$('mode').value;orders.push({id:orders.length+1,name:f.p.name,mode,total:f.total});
if(mode==='Khata')balance=round(balance+f.total);$('message').textContent='Order placed.';render();};
$('settle').onsubmit=e=>{e.preventDefault();const amount=Number($('amount').value);
if(!Number.isFinite(amount)||amount<=0||amount>balance){$('settleMsg').textContent='Enter an amount within the outstanding balance.';return;}
balance=round(balance-amount);$('settleMsg').textContent='Payment recorded.';$('amount').value='';render();};render();
