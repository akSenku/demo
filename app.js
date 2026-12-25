const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // Replace with the shop WhatsApp number, country code included.
const DEFAULT_PRODUCTS = [
 {id:1,name:"Essential Heavy Tee",category:"T-Shirts",price:799,tag:"BESTSELLER",description:"A clean everyday essential.",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"Utility Overshirt",category:"Shirts",price:1499,tag:"NEW DROP",description:"An easy layer with structure.",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"Relaxed Cargo",category:"Bottomwear",price:1799,tag:"TRIO SELECT",description:"Everyday utility, refined.",image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"Monochrome Hoodie",category:"Outerwear",price:1899,tag:"LIMITED",description:"A relaxed layer for cooler days.",image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"Core Polo",category:"T-Shirts",price:999,tag:"CORE",description:"A sharper take on a classic.",image:"https://images.unsplash.com/photo-1625910513413-5fc45e5d6f3c?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"Everyday Shirt",category:"Shirts",price:1299,tag:"ESSENTIAL",description:"Clean lines. Easy styling.",image:"https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=900&q=85"}
];
const $=s=>document.querySelector(s);
let products=load("trio-products",DEFAULT_PRODUCTS),cart=load("trio-cart",[]),filter="All";
function load(k,fallback){try{const v=localStorage.getItem(k);return v?JSON.parse(v):fallback}catch{return fallback}}
function save(){localStorage.setItem("trio-products",JSON.stringify(products));localStorage.setItem("trio-cart",JSON.stringify(cart))}
function money(n){return "₹"+Number(n||0).toLocaleString("en-IN")}
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function renderProducts(){const list=filter==="All"?products:products.filter(p=>p.category===filter);$("#product-total").textContent=String(list.length).padStart(2,"0")+" PIECES";$("#product-grid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><img loading="lazy" src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.src='https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80'"><span class="product-tag">${esc(p.tag||p.category)}</span><button class="quick-add" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">+</button></div><div class="product-meta"><div><h3>${esc(p.name)}</h3><p>${esc(p.description||p.category)}</p></div><span class="product-price">${money(p.price)}</span></div></article>`).join("")||'<p class="small-muted">No products in this category yet.</p>';document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.add))))}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function addToCart(id){const p=products.find(x=>x.id===id);if(!p)return;const line=cart.find(x=>x.id===id);if(line)line.qty++;else cart.push({id,qty:1});save();renderCart();toast("ADDED TO YOUR BAG")}
function renderCart(){const count=cart.reduce((n,x)=>n+x.qty,0),total=cart.reduce((n,x)=>{const p=products.find(y=>y.id===x.id);return n+(p?p.price*x.qty:0)},0);$("#cart-count").textContent=count;$("#drawer-count").textContent="("+count+")";$("#cart-total").textContent=money(total);$("#cart-items").innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return p?`<div class="cart-line"><img src="${esc(p.image)}" alt=""><div><h4>${esc(p.name)}</h4><p>${money(p.price)} × ${x.qty}</p><button class="remove-item" data-remove="${p.id}">REMOVE</button></div><b>${money(p.price*x.qty)}</b></div>`:""}).join("")||'<p class="small-muted">Your bag is waiting for its first piece.</p>';document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart=cart.filter(x=>x.id!==Number(b.dataset.remove));save();renderCart()}))}
function open(id){$("#"+id).classList.add("open")}function close(id){$("#"+id).classList.remove("open")}
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>close(b.dataset.close)));
$("#cart-open").addEventListener("click",()=>open("cart-overlay"));$("#admin-open").addEventListener("click",()=>open("admin-overlay"));
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
function whatsapp(message){if(WHATSAPP_NUMBER.includes("X")){toast("Add your WhatsApp number in app.js first");return}window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message),"_blank","noopener")}
$("#checkout").addEventListener("click",()=>{if(!cart.length){toast("Your bag is empty");return}const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return p?`${p.name} × ${x.qty} — ${money(p.price*x.qty)}`:""}).filter(Boolean);const total=cart.reduce((n,x)=>n+(products.find(y=>y.id===x.id)?.price||0)*x.qty,0);whatsapp("Hello TRIO! I'd like to order:\n"+lines.join("\n")+"\nSubtotal: "+money(total)+"\nPlease confirm sizes, availability and delivery.");});
$("#contact-whatsapp").addEventListener("click",e=>{e.preventDefault();whatsapp("Hello TRIO! I'd like to know more about your collection.")});
$("#admin-login-btn").addEventListener("click",()=>{if($("#admin-pin").value!=="1234"){toast("Incorrect demo PIN");return}$("#admin-login").hidden=true;$("#admin-panel").hidden=false;renderAdmin()});
$("#admin-logout").addEventListener("click",()=>{$("#admin-panel").hidden=true;$("#admin-login").hidden=false;$("#admin-pin").value=""});
function renderAdmin(){$("#admin-product-count").textContent=products.length;$("#admin-list").innerHTML=products.map(p=>`<div class="admin-row"><span>${esc(p.name)} · ${money(p.price)}</span><button data-delete="${p.id}">DELETE</button></div>`).join("");document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{products=products.filter(p=>p.id!==Number(b.dataset.delete));save();renderProducts();renderAdmin()}))}
$("#save-product").addEventListener("click",()=>{const name=$("#p-name").value.trim(),price=Number($("#p-price").value),image=$("#p-image").value.trim();if(!name||!price||!image){toast("Enter name, price and image URL");return}products.unshift({id:Date.now(),name,price,category:$("#p-category").value,image,description:$("#p-description").value.trim(),tag:"NEW"});save();renderProducts();renderAdmin();["#p-name","#p-price","#p-image","#p-description"].forEach(s=>$(s).value="");toast("PRODUCT SAVED ON THIS DEVICE")});
$("#menu-toggle").addEventListener("click",()=>{document.querySelector(".desktop-nav").classList.toggle("mobile-open");const nav=document.querySelector(".desktop-nav");Object.assign(nav.style,{display:nav.classList.contains("mobile-open")?"flex":"",position:"absolute",top:"70px",left:"0",right:"0",padding:"24px",background:"#101010",flexDirection:"column",gap:"22px"})});
$("#year").textContent=new Date().getFullYear();renderProducts();renderCart();

// Lightweight Three.js hero object: abstract rotating sculptural garment form.
import * as THREE from "three";
const mount=$("#three-stage");
try{const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(36,mount.clientWidth/mount.clientHeight,.1,100);camera.position.set(0,0,8);const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(mount.clientWidth,mount.clientHeight);renderer.setClearColor(0x000000,0);mount.appendChild(renderer.domElement);
scene.add(new THREE.AmbientLight(0xffffff,1.5));const key=new THREE.DirectionalLight(0xffffff,3);key.position.set(4,5,6);scene.add(key);const rim=new THREE.PointLight(0xd7ff45,28,18);rim.position.set(-4,-2,3);scene.add(rim);
const group=new THREE.Group();scene.add(group);
const material=new THREE.MeshStandardMaterial({color:0x252525,metalness:.72,roughness:.24});
const bright=new THREE.MeshStandardMaterial({color:0xd7ff45,metalness:.65,roughness:.2});
const torso=new THREE.Mesh(new THREE.CylinderGeometry(.78,.96,2.1,6,1,false),material);torso.scale.set(1,.95,.5);group.add(torso);
const shoulder=new THREE.Mesh(new THREE.TorusGeometry(.9,.12,12,6),bright);shoulder.rotation.x=Math.PI/2;shoulder.position.y=.8;shoulder.scale.set(1,.55,1);group.add(shoulder);
const neck=new THREE.Mesh(new THREE.CylinderGeometry(.23,.3,.42,8),bright);neck.position.y=1.25;group.add(neck);
for(let i=0;i<2;i++){const sleeve=new THREE.Mesh(new THREE.CylinderGeometry(.2,.34,1.55,6),material);sleeve.position.set(i===0?-1.02:1.02,.18,0);sleeve.rotation.z=i===0?-.22:.22;group.add(sleeve)}
const wire=new THREE.Mesh(new THREE.TorusKnotGeometry(1.55,.012,180,8,2,5),new THREE.MeshBasicMaterial({color:0x777777,wireframe:false}));wire.scale.set(1,1.1,.45);group.add(wire);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.05,.008,6,120),bright);ring.rotation.x=1.1;ring.rotation.y=.3;group.add(ring);
let mx=0,my=0;window.addEventListener("pointermove",e=>{mx=(e.clientX/innerWidth-.5)*.35;my=(e.clientY/innerHeight-.5)*.2});
const clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();group.rotation.y=t*.22+mx;group.rotation.x=Math.sin(t*.35)*.08+my;group.position.y=Math.sin(t*.7)*.08;ring.rotation.z=t*.18;renderer.render(scene,camera)}animate();
new ResizeObserver(()=>{const w=mount.clientWidth,h=mount.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}).observe(mount);
}catch(e){mount.innerHTML='<div class="fallback-3d">TRIO<br><span>FORM / 001</span></div>';}
