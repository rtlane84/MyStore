const products = [
 ['Flexi Dragon',24,'Toys & fidgets','A playful articulated dragon concept in lavender. Demo design; final dimensions and age guidance to be confirmed.'],
 ['Pocket Robot',16,'Toys & fidgets','A cheerful pocket-size robot fidget concept in mint and peach. Demo design; final details to be confirmed.'],
 ['Equipment Tags',18,'Specialty parts','Custom equipment identification tag concepts for plant and workshop organization. Text, mounting, and material are scoped per request.'],
 ['Maintenance Tool Tray',28,'Specialty parts','A bench organizer concept for maintenance tools. Custom slot sizes can be discussed for your equipment.']
]
const productDetails = [
 {purpose:'A little creature with plenty of personality.',size:'Concept; dimensions to be confirmed',color:'Lavender',care:'Concept preview. Final toy design, age suitability, and care instructions are not yet established.'},
 {purpose:'A playful little desk companion.',size:'Concept; dimensions to be confirmed',color:'Mint & peach',care:'Concept preview. Final toy design, age suitability, and care instructions are not yet established.'},
 {purpose:'Identification made for your setup.',size:'Custom dimensions by request',color:'Orange',care:'Prototype concept for identification only. Not a certified safety label or a chemical-contact or pressure-rated component. Material and environment must be reviewed before production.'},
 {purpose:'Keep maintenance essentials within reach.',size:'Custom fit by request',color:'Blue',care:'Workshop organization concept. Not intended for process-fluid contact, pressure service, or safety-critical use. Material and environmental suitability require review.'}
]
function productPhoto(i){return `<div class="catalog-photo photo-${i}" role="img" aria-label="${products[i][0]} — generated concept image"></div>`}
const modal=document.querySelector('dialog')
let cart={}
try { cart=JSON.parse(localStorage.getItem('layerform-ui-cart')||'{}') || {} } catch {}
const selectedColors={}
const palettes=[['Lavender','Sage','Peach'],['Mint & peach','Lilac & mint','Peach & lilac'],['Orange','Mint','Lilac'],['Blue','Plum','Teal']]
const hues=[0,130,270]
const swatchColors=[['#b8a0ce','#9fbda6','#e6b79c'],['#abc9b8','#b8a0ce','#e6b79c'],['#df9c56','#91b9a8','#b8a0ce'],['#405d7b','#795b88','#4d8987']]
function update(){
 localStorage.setItem('layerform-ui-cart',JSON.stringify(cart))
 count.textContent=Object.values(cart).reduce((a,b)=>a+b,0)
}
let activeCategory = ''
function filterProducts(button){
 activeCategory = button.dataset.category
 document.querySelectorAll('.category-filters button').forEach(item => item.setAttribute('aria-pressed', String(item === button)))
 render()
}
function render(){
 const grid=document.querySelector('.products')
 if(!grid)return
 grid.innerHTML=products.map(([name,price,category],i)=>
 activeCategory && activeCategory!==category?'':`<button onclick="detail(${i})"><span class="product-image">${productPhoto(i)}</span><span class="product-category">${category}</span><div class=row><strong>${name}</strong> <span>$${price}</span></div><p>${productDetails[i].purpose}</p></button>`).join('')
}
function show(title,html){
 modal.classList.remove('product-dialog','cart-drawer')
 document.getElementById('dialog-title').textContent=title
 content.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
const productSlugs = ['flexi-dragon', 'pocket-robot', 'equipment-tags', 'maintenance-tool-tray']
function productUrl(i){return `product.html?item=${productSlugs[i]}`}
function colorPicker(i){
 const selected=selectedColors[i]||0
 return `<fieldset class="color-picker"><legend>Color <span id="color-name-${i}">${palettes[i][selected]}</span></legend><div class="swatches">${palettes[i].map((name,c)=>`<button type="button" aria-label="${name}" aria-pressed="${c===selected}" style="--swatch:${swatchColors[i][c]}" onclick="selectColor(${i},${c})"></button>`).join('')}</div><small>Illustrative color preview</small></fieldset>`
}
function selectColor(i,c){
 selectedColors[i]=c
 document.querySelectorAll('.color-picker').forEach(picker=>{
 picker.querySelector('legend span').textContent=palettes[i][c]
 picker.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===c)))
 })
 document.querySelectorAll(`.photo-${i}`).forEach(photo=>photo.style.filter=`hue-rotate(${hues[c]}deg)`)
}
function detail(i){
 const [name,price,category]=products[i], d=productDetails[i]
 show(name,`${productPhoto(i)}<div class="quick-meta"><span>${category}</span><strong>$${price} <small>USD</small></strong></div><p class="quick-purpose">${d.purpose}</p>${colorPicker(i)}<details><summary>Size & details</summary><p>${d.size}. ${d.care}</p></details><details><summary>Production & delivery</summary><p>Launch timing and shipping estimates will be confirmed before ordering opens.</p></details><div class="purchase-bar"><button class="cta" onclick="change(${i},1)">Add to cart · $${price}</button><small>Collection preview · checkout coming soon</small></div><a class="detail-link" href="${productUrl(i)}">View full details</a>`)
 modal.classList.add('product-dialog')
 selectColor(i,selectedColors[i]||0)
}
function renderProductPage(){
 const target=document.getElementById('product-page')
 if(!target)return
 const i=productSlugs.indexOf(new URLSearchParams(location.search).get('item'))
 if(i<0){
  target.innerHTML='<h1>Product not found</h1><p>This product isn’t in the collection.</p><a class="text-link" href="index.html#shop">Explore the collection</a>'
  document.title='Product not found — Layerform'
  return
 }
 const [name,price,category,description]=products[i]
 const {size,color,care}=productDetails[i]
 document.title=`${name} — Layerform`
 document.querySelector('meta[name="description"]').content=description
 target.innerHTML=`<a class="back-link" href="index.html#shop">Back to the collection</a><div class="product-page-layout"><figure>${productPhoto(i)}<figcaption>Concept image · ${color}</figcaption></figure><div class="product-page-copy"><span class="eyebrow">${category}</span><h1>${name}</h1><p class="product-price">$${price} <span>USD</span></p><p>${description}</p><dl class="product-specs"><div><dt>Size / fit</dt><dd>${size}</dd></div><div><dt>Shown in</dt><dd>${color}</dd></div><div><dt>Includes</dt><dd>Contents to be confirmed with the final design.</dd></div></dl>${colorPicker(i)}<div class="purchase-bar"><button class="button button-dark" onclick="change(${i},1)">Add to cart · $${price}</button></div><p class="preview-note">Collection preview. Images are generated concepts. Products and prices are examples; checkout is not open yet.</p><details><summary>Use & care</summary><p>${care}</p></details><details><summary>Production & delivery</summary><p>Production times and shipping details will be available when this product launches.</p></details><a class="text-link" href="custom.html">Need a different fit or a personal detail?</a><div class="share-row"><button class="text-link" id="copy-product-link">Copy product link</button><span id="share-status" role="status"></span></div></div></div>`
 document.getElementById('copy-product-link').addEventListener('click',async()=>{
  const status=document.getElementById('share-status')
  try{await navigator.clipboard.writeText(location.href);status.textContent='Link copied.'}
  catch{status.textContent='Copy the address from your browser to share this product.'}
 })
}
function change(i,n,c=selectedColors[i]||0){
 const key=`${i}-${c}`
 cart[key]=Math.max(0,(cart[key]||0)+n)
 if(!cart[key])delete cart[key]
 update();bag()
}
function removeItem(key){delete cart[key];update();bag()}
function bag(){
 let total=0
 const rows=Object.keys(cart).map(key=>{
 const [i,c]=key.split('-').map(Number), [name,price]=products[i]
 total+=price*cart[key]
 return `<article class="cart-item"><div style="filter:hue-rotate(${hues[c]}deg)">${productPhoto(i)}</div><div class="cart-item-copy"><strong>${name}</strong><span>${palettes[i][c]}</span><div class="quantity-control"><button aria-label="Decrease ${name}" onclick="change(${i},-1,${c})">−</button><span aria-label="Quantity">${cart[key]}</span><button aria-label="Increase ${name}" onclick="change(${i},1,${c})">+</button></div></div><div class="cart-item-end"><strong>$${price*cart[key]}</strong><button onclick="removeItem('${key}')" aria-label="Remove ${name}">Remove</button></div></article>`
 }).join('')
 show('Your cart',rows?`<div class="cart-items">${rows}</div><div class="cart-summary"><div class="row"><span>Subtotal</span><strong>$${total} <small>USD</small></strong></div><p>Shipping and taxes calculated when checkout opens.</p><button class="cta" onclick="review()">Preview checkout</button><small>Demo store · no payment will be taken</small><button class="continue-shopping" onclick="modal.close()">Continue shopping</button></div>`:`<div class="empty-cart"><span class="empty-cart-icon" aria-hidden="true">＋</span><h4>A little room for something good.</h4><p>Your cart is waiting for your first find.</p><a class="cta" href="index.html#shop" onclick="modal.close()">Browse prints</a></div>`)
 modal.classList.add('cart-drawer')
}
function review(){
 show('Checkout preview',Object.keys(cart).map(key=>{const [i,c]=key.split('-').map(Number);return `<article>${cart[key]} × ${products[i][0]}<p>${palettes[i][c]} · $${cart[key]*products[i][1]}</p></article>`}).join('')+'<p>Checkout is coming soon. Your selections are saved on this device; no order has been placed.</p><button class="cta" onclick="bag()">Back to cart</button>')
}
function searchShop(){
 show('Search','<input type=search placeholder="Search products" oninput="results(this.value)"><div id=matches></div>')
 results('')
 modal.querySelector('input').focus()
}
function results(q){
 matches.innerHTML=products.map(([name,price,...rest],i)=>[name,...rest].join(' ').toLowerCase().includes(q.trim().toLowerCase())?`<article><button onclick="detail(${i})">${name} · $${price}</button></article>`:'').join('')||'<p>No products found.</p>'
}
function about(){show('About Layerform','<p>Layerform explores small, useful objects for the home and desk. Each design uses the ridges and curves of 3D printing to give everyday pieces their texture.</p>')}
function faq(){show('FAQ','<p>This is a preview catalog of toys, fidgets, and specialty workshop parts. Images are generated concepts and checkout is not open yet.</p><p>For plant or workshop requests, send dimensions, intended use, and operating environment so suitability can be reviewed.</p>')}
update()
render()
renderProductPage()
function contact(){show('Contact','<p>Questions about a product or a custom part? Email us at <a href="mailto:ronnie@lanetechwv.com"><u>ronnie@lanetechwv.com</u></a>.</p>')}

modal.addEventListener('click',event=>{if(event.target===modal){const r=modal.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)modal.close()}})
