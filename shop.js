const products = [
 ['Twist Vase',36,'Home decor','A sculptural violet vase with spiral ridges for dried stems. 22 cm tall.'],
 ['Orbit Planter',22,'Home decor','A tangerine cover pot for a small succulent. Fits a 7 cm nursery pot.'],
 ['Ripple Cup',24,'Desk accessories','A fluted ivory cup for pens and brushes. 13 cm tall.'],
 ['Halo Tray',18,'Desk accessories','A low sage green dish for keys, earbuds and small desk accessories. 14 cm wide.']
]
const modal=document.querySelector('dialog')
const cart=JSON.parse(localStorage.getItem('cart')||'{}')
function update(){
 localStorage.setItem('cart',JSON.stringify(cart))
 count.textContent=Object.values(cart).reduce((a,b)=>a+b,0)
}
function render(){
 const filter=document.querySelector('select')
 document.querySelector('section').innerHTML=products.map(([name,price,category],i)=>
 filter.selectedIndex && filter.value!==category?'':`<button onclick="detail(${i})"><img src="${i}.jpg" alt=""><div class=row><strong>${name}</strong> $${price}</div><p>${category}</p></button>`).join('')
}
function show(title,html){
 document.querySelector('h3').textContent=title
 content.innerHTML=html
 modal.showModal()
 modal.scrollTop=0
}
function detail(i){
 const [name,price,,description]=products[i]
 show(name,`<img src="${i}.jpg" alt="${name}"><p>${description}</p><button class=cta onclick="change(${i},1)">Add to cart · $${price}</button>`)
}
function change(i,n){
 cart[i]=(cart[i]||0)+n
 if(!cart[i])delete cart[i]
 update()
 bag()
}
function bag(){
 let total=0
 const rows=Object.keys(cart).map(i=>{
 const [name,price]=products[i]
 total+=price*cart[i]
 return `<article class=row><img src="${i}.jpg" alt=""><strong>${name}<br>$${price*cart[i]}</strong><button aria-label="Decrease" onclick="change(${i},-1)">−</button>${cart[i]}<button aria-label="Increase" onclick="change(${i},1)">+</button></article>`
 }).join('')
 show('Your cart',rows?rows+`<p>Subtotal · $${total} USD</p><button class=cta onclick="review()">Review demo order</button>`:'<p>Your cart is empty.</p><a class=cta href="#shop" onclick="modal.close()">Shop collection</a>')
}
function review(){
 show('Order preview',Object.keys(cart).map(i=>`<article>${cart[i]} × ${products[i][0]} · $${cart[i]*products[i][1]}</article>`).join('')+'<p>This sample store cannot accept payments or place orders yet.</p><button class=cta onclick="bag()">Back to cart</button>')
}
function searchShop(){
 show('Search','<input type=search placeholder="Search products" oninput="results(this.value)"><div id=matches></div>')
 results('')
 document.querySelector('input').focus()
}
function results(q){
 matches.innerHTML=products.map(([name,price,...rest],i)=>[name,...rest].join(' ').toLowerCase().includes(q.trim().toLowerCase())?`<article><button onclick="detail(${i})">${name} · $${price}</button></article>`:'').join('')||'<p>No products found.</p>'
}
function about(){show('About Layerform','<p>Layerform explores small, useful objects for the home and desk. Each design uses the ridges and curves of 3D printing to give everyday pieces their texture.</p>')}
function faq(){show('FAQ','<strong>Can I order yet?</strong><p>This is a store preview. Products and prices are examples.</p><strong>Can the vase hold water?</strong><p>Use dry stems only. Layered prints may leak.</p>')}
update()
render()
function contact(){show('Contact','<p>Questions about a product or a custom part? Email us at <a href="mailto:ronnie@lanetechwv.com"><u>ronnie@lanetechwv.com</u></a>.</p>')}
