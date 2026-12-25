import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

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
function renderProducts(){if(!$("#product-grid"))return;const list=filter==="All"?products:products.filter(p=>p.category===filter);$("#product-total").textContent=String(list.length).padStart(2,"0")+" PIECES";$("#product-grid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><img loading="lazy" src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.src='https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80'"><span class="product-tag">${esc(p.tag||p.category)}</span><button class="quick-add" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">+</button></div><div class="product-meta"><div><h3>${esc(p.name)}</h3><p>${esc(p.description||p.category)}</p></div><span class="product-price">${money(p.price)}</span></div></article>`).join("")||'<p class="small-muted">No products in this category yet.</p>';document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.add))))}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function addToCart(id){const p=products.find(x=>x.id===id);if(!p)return;const line=cart.find(x=>x.id===id);if(line)line.qty++;else cart.push({id,qty:1});save();renderCart();toast("ADDED TO YOUR BAG")}
function renderCart(){if(!$("#cart-count"))return;const count=cart.reduce((n,x)=>n+x.qty,0),total=cart.reduce((n,x)=>{const p=products.find(y=>y.id===x.id);return n+(p?p.price*x.qty:0)},0);$("#cart-count").textContent=count;$("#drawer-count").textContent="("+count+")";$("#cart-total").textContent=money(total);$("#cart-items").innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return p?`<div class="cart-line"><img src="${esc(p.image)}" alt=""><div><h4>${esc(p.name)}</h4><p>${money(p.price)} × ${x.qty}</p><button class="remove-item" data-remove="${p.id}">REMOVE</button></div><b>${money(p.price*x.qty)}</b></div>`:""}).join("")||'<p class="small-muted">Your bag is waiting for its first piece.</p>';document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart=cart.filter(x=>x.id!==Number(b.dataset.remove));save();renderCart()}))}
function open(id){$("#"+id).classList.add("open")}function close(id){$("#"+id).classList.remove("open")}
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>close(b.dataset.close)));
$("#cart-open").addEventListener("click",()=>open("cart-overlay"));$("#admin-open").addEventListener("click",()=>open("admin-overlay"));
if($("#filters"))$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
function whatsapp(message){if(WHATSAPP_NUMBER.includes("X")){toast("Add your WhatsApp number in app.js first");return}window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message),"_blank","noopener")}
$("#checkout").addEventListener("click",()=>{if(!cart.length){toast("Your bag is empty");return}const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return p?`${p.name} × ${x.qty} — ${money(p.price*x.qty)}`:""}).filter(Boolean);const total=cart.reduce((n,x)=>n+(products.find(y=>y.id===x.id)?.price||0)*x.qty,0);whatsapp("Hello TRIO! I'd like to order:\n"+lines.join("\n")+"\nSubtotal: "+money(total)+"\nPlease confirm sizes, availability and delivery.");});
$("#contact-whatsapp").addEventListener("click",e=>{e.preventDefault();whatsapp("Hello TRIO! I'd like to know more about your collection.")});
$("#admin-login-btn").addEventListener("click",()=>{if($("#admin-pin").value!=="1234"){toast("Incorrect demo PIN");return}$("#admin-login").hidden=true;$("#admin-panel").hidden=false;renderAdmin()});
$("#admin-logout").addEventListener("click",()=>{$("#admin-panel").hidden=true;$("#admin-login").hidden=false;$("#admin-pin").value=""});
function renderAdmin(){$("#admin-product-count").textContent=products.length;$("#admin-list").innerHTML=products.map(p=>`<div class="admin-row"><span>${esc(p.name)} · ${money(p.price)}</span><button data-delete="${p.id}">DELETE</button></div>`).join("");document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{products=products.filter(p=>p.id!==Number(b.dataset.delete));save();renderProducts();renderAdmin()}))}
$("#save-product").addEventListener("click",()=>{const name=$("#p-name").value.trim(),price=Number($("#p-price").value),image=$("#p-image").value.trim();if(!name||!price||!image){toast("Enter name, price and image URL");return}products.unshift({id:Date.now(),name,price,category:$("#p-category").value,image,description:$("#p-description").value.trim(),tag:"NEW"});save();renderProducts();renderAdmin();["#p-name","#p-price","#p-image","#p-description"].forEach(s=>$(s).value="");toast("PRODUCT SAVED ON THIS DEVICE")});
$("#menu-toggle").addEventListener("click",()=>{document.querySelector(".desktop-nav").classList.toggle("mobile-open");const nav=document.querySelector(".desktop-nav");Object.assign(nav.style,{display:nav.classList.contains("mobile-open")?"flex":"",position:"absolute",top:"70px",left:"0",right:"0",padding:"24px",background:"#101010",flexDirection:"column",gap:"22px"})});
$("#year").textContent=new Date().getFullYear();renderProducts();renderCart();

// Real TRIO shirt model: auto-rotates and can also be dragged by the visitor.
function initShirtViewer(){
  const canvas = document.querySelector("#shirt-3d");
  if (!canvas) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 4.2);
  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x252525, 2.1));
  const key = new THREE.DirectionalLight(0xffffff, 3.0); key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xdfff48, 1.7); rim.position.set(-4, 1, -3); scene.add(rim);
  const modelRoot = new THREE.Group(); scene.add(modelRoot);
  let shirt = null;
  const loader = new GLTFLoader();
  loader.load("assets/trio-shirt.glb", (gltf) => {
    shirt = gltf.scene;
    const box = new THREE.Box3().setFromObject(shirt);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    shirt.position.sub(center);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    shirt.scale.setScalar(2.55 / maxDim);
    modelRoot.add(shirt);
  }, undefined, (error) => {
    console.error("Could not load assets/trio-shirt.glb", error);
    canvas.insertAdjacentHTML("afterend", '<p class="model-error">3D model could not load. Check that assets/trio-shirt.glb is in the assets folder.</p>');
  });
  let dragging = false, previousX = 0, previousY = 0, targetY = 0, targetX = 0;
  canvas.addEventListener("pointerdown", e => { dragging = true; previousX=e.clientX; previousY=e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", e => { if(!dragging) return; targetY += (e.clientX-previousX)*0.009; targetX += (e.clientY-previousY)*0.004; previousX=e.clientX; previousY=e.clientY; });
  const stopDrag = () => dragging = false;
  canvas.addEventListener("pointerup", stopDrag); canvas.addEventListener("pointercancel", stopDrag);
  canvas.addEventListener("pointerleave", stopDrag);
  function resize(){
    const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight);
    renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
  }
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas); else window.addEventListener("resize",resize);
  resize();
  function animate(){
    requestAnimationFrame(animate);
    if(!dragging) targetY += 0.0045;
    modelRoot.rotation.y += (targetY-modelRoot.rotation.y)*0.08;
    modelRoot.rotation.x += (Math.max(-0.35,Math.min(0.35,targetX))-modelRoot.rotation.x)*0.08;
    renderer.render(scene,camera);
  }
  animate();
}
initShirtViewer();
