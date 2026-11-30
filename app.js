const NUM="256742433680";
const wa=t=>`https://wa.me/${NUM}?text=${encodeURIComponent(t)}`;
const ICON={
Phones:'<svg viewBox="0 0 48 48"><rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 8h6"/></svg>',
Tablets:'<svg viewBox="0 0 48 48"><rect x="6" y="9" width="36" height="30" rx="4"/><circle cx="40" cy="24" r=".6"/></svg>',
Audio:'<svg viewBox="0 0 48 48"><path d="M8 28v-4a16 16 0 0 1 32 0v4"/><rect x="6" y="28" width="8" height="12" rx="3"/><rect x="34" y="28" width="8" height="12" rx="3"/></svg>',
Power:'<svg viewBox="0 0 48 48"><rect x="12" y="6" width="24" height="36" rx="5"/><path d="M26 16l-5 9h6l-5 9"/></svg>',
Wearables:'<svg viewBox="0 0 48 48"><rect x="14" y="12" width="20" height="24" rx="6"/><path d="M18 12l2-8h8l2 8M18 36l2 8h8l2-8"/></svg>',
"Home appliances":'<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="26" rx="3"/><path d="M18 40h12M24 34v6"/></svg>',
"Personal care":'<svg viewBox="0 0 48 48"><path d="M8 18h22a6 6 0 0 1 0 12H8z"/><path d="M30 24h10M14 30v10"/></svg>',
Other:'<svg viewBox="0 0 48 48"><rect x="10" y="10" width="28" height="28" rx="6"/></svg>'};
const iconFor=c=>ICON[c]||ICON.Other;
const DEFAULTS=[["Phones", "itel A300+", 520000, "An everyday itel smartphone for calls, messaging, social apps and photos."], ["Phones", "itel Power 80", 780000, "From itel’s Power series, made for people who want a phone that lasts through the day."], ["Phones", "itel CITY 200s", 650000, "A stylish itel CITY series smartphone for everyday use."], ["Phones", "itel S25 Ultra", 1150000, "A flagship-style itel S series smartphone for people who want more from their phone."], ["Phones", "itel A100C", 420000, "An affordable itel A series smartphone for calls, chat and everyday apps."], ["Phones", "itel A50", 330000, "A simple, dependable itel A series smartphone for everyday use."], ["Tablets", "VistaTab 32", 780000, "A VistaTab tablet for streaming, reading, video calls and learning."], ["Tablets", "VistaTab 11", 520000, "A VistaTab tablet for videos, study and browsing."], ["Tablets", "VistaTab 30 Pro", 680000, "A step-up VistaTab tablet for work, study and entertainment."], ["Audio", "BudsFit 5", 95000, "True wireless itel earbuds for music, calls and everyday listening."], ["Audio", "BudsNeo 3", 75000, "Compact wireless itel earbuds for music and calls on the go."], ["Audio", "BudsAir 5", 85000, "Wireless itel earbuds made for easy daily listening."], ["Audio", "N65 Neckband", 45000, "A wireless itel neckband headset that sits around your neck, handy for calls and music."], ["Audio", "T1 Neo", 55000, "Simple wireless itel earbuds for music and calls."], ["Power", "Tank 70 Power Bank", 150000, "A high-capacity itel power bank to keep your devices charged when you are away from a socket."], ["Power", "PowerPulse Turbo 27", 120000, "An itel power bank built for fast charging on the go."], ["Power", "PowerEasy I 10000 Nano", 65000, "A compact itel power bank that fits easily in a pocket or bag."], ["Power", "65W GaN Charger", 95000, "A compact fast charger from itel for phones and other devices."], ["Power", "CableFlow 3A Pro", 25000, "A charging and data cable from itel for everyday use."], ["Wearables", "Smart Watch Fit O20 Ultra", 160000, "An itel smart watch for tracking your day, with notifications on your wrist."], ["Wearables", "Smart Watch Storm Ultra", 190000, "A bold itel smart watch for an active lifestyle."], ["Wearables", "Smart Watch 1", 120000, "A simple itel smart watch for time, notifications and daily activity."], ["Home appliances", "Air Fryer 5L", 380000, "A 5-litre air fryer from itel for cooking with little oil, good for family meals."], ["Home appliances", "Blender M1", 160000, "An itel blender for smoothies, juices and everyday blending."], ["Home appliances", "Electric Kettle 1A", 90000, "An itel electric kettle for quickly boiling water for tea, coffee and more."], ["Home appliances", "Standing Fan 16 Inch", 220000, "A 16-inch itel standing fan to keep your room cool."], ["Home appliances", "QLED 4K TV G Series", 1900000, "An itel QLED 4K TV for movies, sport and entertainment."], ["Home appliances", "EcoChill Air Conditioner 12000 BTU/h", 1650000, "An itel EcoChill air conditioner rated at 12,000 BTU/h for cooling a room."], ["Personal care", "Hair Clipper Classic 5", 85000, "An itel hair clipper for home haircuts and neat trims."], ["Personal care", "Hair Dryer Premium", 110000, "An itel hair dryer for quick, everyday drying and styling."], ["Power", "oraimo Traveler 15 20000mAh Power Bank", 65000, "A 20,000mAh power bank with 15W fast charging and two-way Type-C, so one port charges your phone and recharges the bank.", "https://cdn-img.oraimo.com/AO/product/2026/01/14/oraimo-traveler-15-20000mah-15w-fast-charge-power-bank-OPB-1201P-13.png"], ["Personal care", "oraimo EasyCut Adjustable Hair Clipper", 48000, "A super powerful, adjustable cordless hair clipper with a 150-minute runtime for home haircuts.", "https://cdn-img.oraimo.com/GH/product/2025/07/14/oraimo-Hair-Clipper-EasyCut-OCL-230-0.png"], ["Power", "oraimo PowerJet 130 27600mAh 130W Power Bank", 195000, "A 27,600mAh power bank with 130W Type-C fast charging, strong enough for laptops as well as phones.", "https://cdn-img.oraimo.com/NG/product/2024/08/14/OPB-727SQ.png"], ["Audio", "oraimo BoomPop N Wireless Headphones", 99000, "Over-ear wireless headphones with hybrid noise cancellation.", "https://cdn-img.oraimo.com/GH/product/2025/07/14/oraimo-Wireless-Headphones-BoomPop-N-OHP-915N-0.png"], ["Audio", "oraimo OpenSnap N2 Open-Ear Earbuds", 78000, "Open-ear true wireless earbuds with quick charging, deep bass and smart adaptive volume.", "https://cdn-img.oraimo.com/GH/product/2026/04/09/OPN-374N-AMBERGOLD-MAIN.png"], ["Wearables", "oraimo Watch 6 Nano Smart Watch", 69000, "A smart watch with a 1.52-inch full-touch TFT screen and AI-generated watch faces.", "https://cdn-img.oraimo.com/BD/product/2025/08/28/OSW-807N-BLACK.png"], ["Personal care", "oraimo SmartTrimmer Cordless Electric Trimmer", 39000, "A cordless electric trimmer with a powerful motor for home grooming.", "https://cdn-img.oraimo.com/GH/product/2025/02/19/smarttrimmer-otr-210.png"], ["Home appliances", "oraimo SmartAirFryer 5L 1500W", 178000, "A 5-litre, 1,500W air fryer with a visible cooking window, for crispy food with less oil.", "https://cdn-img.oraimo.com/NG/product/2024/05/23/oraimo-air-fryer.png"], ["Wearables", "oraimo Watch Muse AMOLED Smart Watch", 145000, "A smart watch with a 1.32-inch AMOLED screen, IP68 water resistance and AI-generated watch faces.", "https://cdn-img.oraimo.com/KE/product/2025/05/23/oraimo-watch-muse-OSW-831N-4.png"], ["Audio", "oraimo Necklace Lite Neckband Headphones", 37000, "A neckband headset with up to 30 hours of playtime and call vibration alerts.", "https://cdn-img.oraimo.com/GH/product/2024/06/20/OEB-311-GOLD.png"], ["Audio", "oraimo BoomPop Lite ENC Headphones", 68000, "Over-ear wireless headphones with ENC for clearer calls and up to 60 hours of playtime.", "https://cdn-img.oraimo.com/NG/product/2025/01/08/OHP-317-GREY.png"], ["Power", "oraimo PowerNova Q21 20000mAh Power Bank", 60000, "A 20,000mAh power bank with 22.5W charging, compatible with QC3.0 and PD3.0.", "https://cdn-img.oraimo.com/GH/product/2025/07/03/oraimo-power-bank-powernova-q21-opb-7200q.png"], ["Power", "oraimo Traveler 12 Byte 20000mAh Power Bank", 54000, "A 20,000mAh power bank with 12W output and Type-C in and out.", "https://cdn-img.oraimo.com/KE/product/2024/09/03/OPB-1205N.png"], ["Home appliances", "oraimo MultiPot 3L Electric Cooker", 93000, "A 3-litre, energy-saving electric cooker that works as a multi-purpose pot.", "https://cdn-img.oraimo.com/KE/product/2025/09/28/oraimo-Electric-Cooker-OHP-261A.png"], ["Audio", "oraimo SpaceBuds Air Earbuds", 38000, "True wireless earbuds with a comfortable half-in-ear fit and up to 38 hours of playtime.", "https://cdn-img.oraimo.com/MA/product/2025/10/20/OTW-324S-WHITE-New-Rope.png"], ["Power", "oraimo PowerNova L11 10000mAh Power Bank", 62000, "A 10,000mAh power bank with 22.5W fast charging, small enough to be flight friendly.", "https://cdn-img.oraimo.com/AO/product/2026/01/04/OPB-7103c.png"], ["Personal care", "oraimo Smart Clipper 2 Professional Hair Clipper", 65000, "A professional cordless hair clipper with about 2.5 hours of runtime.", "https://cdn-img.oraimo.com/album/opc-cl30/opc-cl30.png"], ["Audio", "oraimo BoomPop Pro ANC Headphones", 145000, "Over-ear wireless headphones with hybrid noise cancellation and touch-and-swipe controls.", "https://cdn-img.oraimo.com/PK/product/2025/05/20/oraimo-BoomPop-Pro-OHP-917-wireless-headphones-GREY.png"], ["Audio", "oraimo SpaceBox Pro 80W Karaoke Speaker", 245000, "An 80W portable Bluetooth speaker with customised karaoke effects.", "https://cdn-img.oraimo.com/MA/product/2025/06/18/speaker-spacebox-pro-obs-682.png"], ["Power", "oraimo PowerNova QF1 27000mAh Power Bank", 80000, "A 27,000mAh power bank with 22.5W charging, enough to charge a phone about 5.5 times.", "https://cdn-img.oraimo.com/GH/product/2025/07/11/oraimo-power-bank-powernova-qf1-opb-7270q-0.png"], ["Power", "oraimo MagPower 15 10000mAh Wireless Power Bank", 77000, "A 10,000mAh power bank with wireless and wired charging and a strong magnetic attachment.", "https://cdn-img.oraimo.com/GH/product/2025/01/09/magpower-15-opb-7102w-1.png"], ["Home appliances", "oraimo AromaGlow Wall-mounted Aroma Diffuser", 49000, "A waterless, wall-mounted aromatherapy diffuser with an intelligent sensor light.", "https://cdn-img.oraimo.com/GH/product/2025/06/17/oraimo-oil-diffuser-aromglow-oad-212a.png"], ["Home appliances", "oraimo SmartLamp Tube RGB Magnetic Light", 59000, "A magnetic tube light with colourful RGB modes and up to 18 hours of battery life.", "https://cdn-img.oraimo.com/KE/product/2024/10/16/OML-501A-680.png"], ["Personal care", "oraimo Smart Trimmer 2 Precision Dial Trimmer", 39000, "A precision trimmer with a dial for 20 length settings, a digital LCD display and IPX7 waterproofing.", "https://cdn-img.oraimo.com/album/opc-tr13n/opc-tr13n.png"]];
const fmt=n=>"UGX "+Number(n).toLocaleString("en-UG");
const $=id=>document.getElementById(id);
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl=u=>/^https?:\/\//i.test(u||"");
const LIVE=!!(SUPABASE_URL&&SUPABASE_KEY&&window.supabase);
const sb=LIVE?supabase.createClient(SUPABASE_URL,SUPABASE_KEY):null;
const LS={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let P=[],prodErr="",saved=new Set(),cat="All",cart={},curId=null,editId=null,atab="orders";
let user=null,notice="",mode="in";
const STATUS=["Received","Confirmed","Ready for pick-up","Collected"];
const byId=id=>P.find(p=>p.id===id);
const fromRow=r=>({id:r.id,cat:r.category,name:r.name,price:Number(r.price_ugx),desc:r.description||"",img:r.image_url||"",stock:r.in_stock});
const must=({data,error})=>{if(error)throw error;if(!data||!data.length)throw new Error("Nothing was saved. Make sure you are signed in as the admin.")};

const API={
async init(){if(LIVE){const{data}=await sb.auth.getSession();if(data.session)await API.load(data.session.user)}else user=LS.get("wg_session",null)},
async load(u){const{data}=await sb.from("profiles").select("name,role").eq("id",u.id).single();user={id:u.id,email:u.email,name:(data&&data.name)||u.email,role:(data&&data.role)||"customer"}},
demo(email,pw){const all=[{id:"admin",name:"Admin (demo)",email:"admin@demo.test",pw:"admin123",role:"admin"},...LS.get("wg_users",[])];const u=all.find(x=>x.email===email&&x.pw===pw);if(!u)throw new Error("Wrong email or password.");user={id:u.id,email:u.email,name:u.name,role:u.role};LS.set("wg_session",user)},
async signUp(name,email,pw){if(LIVE){const{data,error}=await sb.auth.signUp({email,password:pw,options:{data:{name}}});if(error)throw error;if(!data.session)throw new Error("Check your email to confirm your account, then sign in.");await API.load(data.user)}else{const us=LS.get("wg_users",[]);if(us.some(x=>x.email===email))throw new Error("An account with this email already exists.");us.push({id:"u"+Date.now(),name,email,pw,role:"customer"});LS.set("wg_users",us);API.demo(email,pw)}},
async signIn(email,pw){if(LIVE){const{data,error}=await sb.auth.signInWithPassword({email,password:pw});if(error)throw error;await API.load(data.user)}else API.demo(email,pw)},
async signOut(){if(LIVE)await sb.auth.signOut();LS.set("wg_session",null);user=null},
async products(){if(LIVE){const{data,error}=await sb.from("products").select("*").order("id");if(error)throw error;return data.map(fromRow)}
let l=LS.get("wg_products_v2",null);if(!l){l=DEFAULTS.map((d,i)=>({id:i+1,cat:d[0],name:d[1],price:d[2],desc:d[3],img:d[4]||"",stock:true}));LS.set("wg_products_v2",l)}return l},
async saveProduct(p){if(LIVE){const row={name:p.name,category:p.cat,price_ugx:p.price,description:p.desc,image_url:p.img||null,in_stock:p.stock};if(p.id)must(await sb.from("products").update(row).eq("id",p.id).select());else must(await sb.from("products").insert(row).select())}
else{const l=LS.get("wg_products_v2",[]);if(p.id){const i=l.findIndex(x=>x.id===p.id);if(i>-1)l[i]=p}else{p.id=l.reduce((m,x)=>Math.max(m,x.id),0)+1;l.push(p)}LS.set("wg_products_v2",l)}},
async deleteProduct(id){if(LIVE)must(await sb.from("products").delete().eq("id",id).select());else LS.set("wg_products_v2",LS.get("wg_products_v2",[]).filter(x=>x.id!==id))},
async savedLoad(){if(LIVE&&user){const{data,error}=await sb.from("saved_products").select("product_id");if(error)throw error;return new Set(data.map(x=>x.product_id))}return new Set(LS.get("wg_saved",[]))},
async savedToggle(id,on){if(LIVE&&user){if(on){const{error}=await sb.from("saved_products").insert({user_id:user.id,product_id:id});if(error)throw error}else{const{error}=await sb.from("saved_products").delete().eq("user_id",user.id).eq("product_id",id);if(error)throw error}}else{const s=new Set(LS.get("wg_saved",[]));if(on)s.add(id);else s.delete(id);LS.set("wg_saved",[...s])}},
async mergeSaved(){if(!(LIVE&&user))return;const l=LS.get("wg_saved",[]);if(!l.length)return;try{await sb.from("saved_products").upsert(l.map(product_id=>({user_id:user.id,product_id})),{onConflict:"user_id,product_id",ignoreDuplicates:true});LS.set("wg_saved",[])}catch(e){}},
async place(items){if(LIVE){const{data,error}=await sb.rpc("place_order",{p_items:items});if(error)throw error;return data}
const ls=items.map(i=>{const p=byId(i.id);if(!p||!p.stock)throw new Error("An item in your bag is no longer available");return{id:p.id,name:p.name,qty:i.qty,price:p.price}});
const os=LS.get("wg_orders",[]);const r={customer_name:user.name,items:ls,total_ugx:ls.reduce((a,x)=>a+x.qty*x.price,0),user_id:user.id,order_no:1001+os.length,status:"Received",created_at:new Date().toISOString()};os.push(r);LS.set("wg_orders",os);return r},
async orders(all){if(LIVE){let q=sb.from("orders").select("*").order("created_at",{ascending:false});if(!all)q=q.eq("user_id",user.id);const{data,error}=await q;if(error)throw error;return data}return LS.get("wg_orders",[]).filter(o=>all||o.user_id===user.id).reverse()},
async setStatus(no,st){if(LIVE)must(await sb.from("orders").update({status:st}).eq("order_no",no).select());else{const os=LS.get("wg_orders",[]);os.forEach(x=>{if(x.order_no===no)x.status=st});LS.set("wg_orders",os)}}
};
async function afterAuth(){await API.mergeSaved();try{saved=await API.savedLoad()}catch(e){saved=new Set()}}

/* ---------- shop ---------- */
const art=p=>p.img&&safeUrl(p.img)?`<div class="art"><img src="${esc(p.img)}" alt="" loading="lazy"></div>`:`<div class="art" aria-hidden="true">${iconFor(p.cat)}</div>`;
const heart=id=>{const on=saved.has(id);return `<button class="heart" data-heart="${id}" aria-pressed="${on}" aria-label="${on?"Remove from saved":"Save for later"}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/></svg></button>`};
const addBtn=p=>`<button class="add" data-add="${p.id}"${p.stock?"":" disabled"}>${p.stock?"Add to bag":"Out of stock"}</button>`;
const card=p=>`<article class="card" data-open="${p.id}">${art(p)}<div class="cat">${esc(p.cat)}</div><h3><button class="pname" data-open="${p.id}">${esc(p.name)}</button></h3><div class="price">${fmt(p.price)}</div><div class="crow">${addBtn(p)}${heart(p.id)}</div></article>`;
function chips(){const cs=["All",...new Set(P.map(p=>p.cat))];$("chips").innerHTML=cs.map(c=>`<button class="chip" aria-pressed="${c===cat}" data-c="${esc(c)}">${esc(c)}</button>`).join("")}
function grid(){const l=P.filter(p=>cat==="All"||p.cat===cat);$("grid").innerHTML=prodErr?`<p>Could not load products: ${esc(prodErr)}</p>`:l.length?l.map(card).join(""):"<p>No products here yet.</p>"}
function sgrid(){const l=P.filter(p=>saved.has(p.id));$("sgrid").innerHTML=l.length?l.map(card).join(""):'<p>Nothing saved yet. Tap the heart on a product to keep it for later.</p><p><a class="btn" href="#shop">Browse the shop</a></p>'}
function tiles(){const cs=[...new Set(P.map(p=>p.cat))];$("tiles").innerHTML=cs.map(c=>`<a class="tile" href="#shop" data-c="${esc(c)}"><div class="art" aria-hidden="true">${iconFor(c)}</div><h3>${esc(c)}</h3><p>${P.filter(p=>p.cat===c).length} products</p></a>`).join("")}
function bag(){
const ids=Object.keys(cart).filter(i=>byId(+i));cart=Object.fromEntries(ids.map(i=>[i,cart[i]]));
const n=ids.reduce((s,i)=>s+cart[i],0),t=ids.reduce((s,i)=>s+cart[i]*byId(+i).price,0);
$("count").textContent=n;$("total").textContent=fmt(t);
$("items").innerHTML=ids.length?ids.map(i=>`<div class="row"><div><div>${esc(byId(+i).name)}</div><div class="qty"><button data-d="-1" data-id="${i}" aria-label="Remove one">−</button>${cart[i]}<button data-d="1" data-id="${i}" aria-label="Add one">+</button></div></div><div>${fmt(cart[i]*byId(+i).price)}</div></div>`).join(""):'<p class="empty">Your bag is empty. Add something from the shop.</p>';
}
function renderShop(){chips();grid();sgrid();tiles();bag()}
function refresh(){grid();sgrid();if(!$("v-product").hidden)productView(curId)}
function addToBag(id,btn){cart[id]=(cart[id]||0)+1;bag();if(btn){const t=btn.textContent;btn.textContent="Added";setTimeout(()=>{btn.textContent=t},900)}}
async function toggleSave(id){const on=!saved.has(id);try{await API.savedToggle(id,on);if(on)saved.add(id);else saved.delete(id)}catch(e){alert("Could not update saved items: "+e.message);return}refresh()}
function cardClick(e){const h=e.target.closest("[data-heart]");if(h){toggleSave(+h.dataset.heart);return}const a=e.target.closest("[data-add]");if(a){addToBag(+a.dataset.add,a);return}const o=e.target.closest("[data-open]");if(o)location.hash="product-"+o.dataset.open}
function bindCards(el){el.onclick=cardClick}
function related(p){const d=x=>Math.abs(x.price-p.price);
const same=P.filter(x=>x.cat===p.cat&&x.id!==p.id).sort((a,b)=>d(a)-d(b));
const rest=P.filter(x=>x.cat!==p.cat&&x.stock).sort((a,b)=>d(a)-d(b));
return[...same,...rest].slice(0,4)}
function productView(id){curId=id;const el=$("productv"),p=byId(id);
if(!p){el.innerHTML='<p style="padding:72px 0 16px">This product could not be found.</p><a class="btn" href="#shop">Back to shop</a>';return}
document.title=p.name+" — Weng Gadgets";
const rel=related(p);
el.innerHTML=`<nav class="crumbs" aria-label="Breadcrumb"><a href="#shop" data-c="All">Shop</a> › <a href="#shop" data-c="${esc(p.cat)}">${esc(p.cat)}</a> › ${esc(p.name)}</nav>
<div class="pp"><div class="big">${art(p)}</div><div><div class="cat">${esc(p.cat)}</div><h1>${esc(p.name)}</h1><div class="price">${fmt(p.price)}</div><p class="ppdesc">${esc(p.desc||"")}</p><div class="pbuy">${addBtn(p)}${heart(p.id)}</div><ul class="facts"><li>${p.stock?"In stock":"Currently out of stock"}</li><li>Pick up at itel Home Gulu, opposite Gulu Main Market</li><li>Need full specifications? <a class="link" target="_blank" rel="noopener" href="${wa("Hello Weng Gadgets, I’d like more details on "+p.name+".")}">Ask us on WhatsApp</a></li></ul></div></div>
${rel.length?`<h2>You may also like</h2><div class="grid">${rel.map(card).join("")}</div>`:""}`}

const hi=wa("Hello Weng Gadgets, I have a question.");
$("wa2").href=hi;$("wa3").href=hi;
bindCards($("grid"));bindCards($("sgrid"));
$("productv").onclick=e=>{const c=e.target.closest("a[data-c]");if(c){cat=c.dataset.c;chips();grid();return}cardClick(e)};
$("chips").onclick=e=>{const c=e.target.dataset.c;if(c){cat=c;chips();grid()}};
$("items").onclick=e=>{const i=e.target.dataset.id;if(i===undefined)return;cart[i]+=+e.target.dataset.d;if(cart[i]<1)delete cart[i];bag()};
$("close").onclick=()=>$("dlg").close();
$("dlg").onclick=e=>{if(e.target===$("dlg"))$("dlg").close()};
$("tiles").onclick=e=>{const t=e.target.closest(".tile");if(t){cat=t.dataset.c;chips();grid()}};
const OR="https://cdn-img.oraimo.com/";
const SL=[
{c:"Phones",t:"Smartphones",d:"Stay connected with everyday itel smartphones.",img:"https://www.itel-life.com/fileadmin/assets/img/plp/A300_/Spec_A300__Midnight_black.png"},
{c:"Tablets",t:"Tablets",d:"Big screens for streaming, study and video calls.",img:"images/vistatab-32-banner.jpg",banner:true},
{c:"Audio",t:"Audio",d:"Earbuds, headphones and speakers for every day.",img:OR+"PK/product/2025/05/20/oraimo-BoomPop-Pro-OHP-917-wireless-headphones-GREY.png"},
{c:"Power",t:"Power",d:"Power banks and chargers to keep you going.",img:OR+"NG/product/2024/08/14/OPB-727SQ.png"},
{c:"Wearables",t:"Wearables",d:"Track your fitness and health with smart watches.",img:OR+"KE/product/2025/05/23/oraimo-watch-muse-OSW-831N-4.png"},
{c:"Home appliances",t:"Home appliances",d:"Air fryers, fans, kettles and more for your home.",img:OR+"NG/product/2024/05/23/oraimo-air-fryer.png"},
{c:"Personal care",t:"Personal care",d:"Clippers, trimmers and hair dryers for home grooming.",img:OR+"GH/product/2025/07/14/oraimo-Hair-Clipper-EasyCut-OCL-230-0.png"}
];
let si=0,timer=null;
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
function slide(){const s=SL[si],el=$("slides");
el.className="slides "+(s.banner?"has-img":"has-pic");
if(s.banner)el.style.setProperty("--img",`url(${s.img})`);else el.style.removeProperty("--img");
el.innerHTML=`<div class="stext"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><a class="btn" href="#shop" data-c="${esc(s.c)}">Shop ${esc(s.t.toLowerCase())}</a></div>${s.banner?"":`<div class="spic"><img src="${esc(s.img)}" alt="${esc(s.t)}" loading="lazy"></div>`}<div class="pn"><button data-s="-1" aria-label="Previous slide">Previous</button><span class="dots">${SL.map((x,i)=>`<button class="dot" data-i="${i}" aria-label="Slide ${i+1}: ${esc(x.t)}" aria-current="${i===si}"></button>`).join("")}</span><button data-s="1" aria-label="Next slide">Next</button></div>`;
const im=el.querySelector(".spic img");if(im)im.addEventListener("error",()=>{el.querySelector(".spic").innerHTML=`<div class="art" aria-hidden="true">${iconFor(s.c)}</div>`})}
function stop(){clearInterval(timer);timer=null;$("slides").setAttribute("aria-live","polite")}
function play(){stop();if(reduceMotion||document.hidden)return;$("slides").setAttribute("aria-live","off");timer=setInterval(()=>{si=(si+1)%SL.length;slide()},5500)}
$("slides").onclick=e=>{const b=e.target.closest("[data-s],[data-i],[data-c]");if(!b)return;
if(b.dataset.c){cat=b.dataset.c;chips();grid();return}
si=b.dataset.i!==undefined?+b.dataset.i:(si+ +b.dataset.s+SL.length)%SL.length;slide();
const f=$("slides").querySelector(b.dataset.i!==undefined?`[data-i="${si}"]`:`[data-s="${b.dataset.s}"]`);if(f)f.focus()};
$("slides").addEventListener("mouseenter",stop);$("slides").addEventListener("mouseleave",play);
$("slides").addEventListener("focusin",stop);$("slides").addEventListener("focusout",play);
document.addEventListener("visibilitychange",()=>document.hidden?stop():play());
const PG={support:["Support","Questions about an order, pick-up or a product? Message us on WhatsApp on 0742 433 680 or email wenggadgets@gmail.com. We are open 8:00 am to 6:00 pm."],privacy:["Privacy policy","We only use the details you send us, such as your name and order, to process your order. We do not sell your information. This text is a placeholder; replace it with your final policy."],terms:["Terms &amp; conditions","Prices are indicative and confirmed on WhatsApp before payment. Orders are collected at itel Home Gulu, opposite Gulu Main Market. This text is a placeholder; replace it with your final terms."]};

/* ---------- account ---------- */
const demoNote=()=>LIVE?"":'<p class="note">Demo mode: accounts, orders and product edits are saved only in this browser until Supabase is connected.</p>';
function navUser(){$("acct").textContent=user?user.name.split(" ")[0]:"Sign in";$("n-orders").hidden=!user;$("n-admin").hidden=!(user&&user.role==="admin")}
function acctView(){const el=$("account");
if(user){el.innerHTML=`<h2>Hi, ${esc(user.name)}</h2><p>${esc(user.email)}${user.role==="admin"?" · Admin":""}</p><p><a class="btn" href="#orders">My orders</a> <a class="btn ghost" href="#saved">Saved items</a> ${user.role==="admin"?'<a class="btn ghost" href="#admin">Admin</a> ':""}<button class="btn ghost" id="so">Sign out</button></p>${demoNote()}`;$("so").onclick=async()=>{await API.signOut();await afterAuth();navUser();renderShop();route()};return}
const up=mode==="up";
el.innerHTML=`<h2>${up?"Create account":"Sign in"}</h2>${notice?`<p>${esc(notice)}</p>`:""}<form id="af" class="af">${up?'<input name="name" placeholder="Full name" autocomplete="name" required>':""}<input name="email" type="email" placeholder="Email" autocomplete="email" required><input name="pw" type="password" placeholder="Password (6+ characters)" minlength="6" autocomplete="${up?"new-password":"current-password"}" required><button class="btn" type="submit">${up?"Create account":"Sign in"}</button></form><p id="aerr" role="alert" style="color:var(--brand)"></p><p><button class="link" id="sw">${up?"Have an account? Sign in":"New here? Create an account"}</button></p>${demoNote()}`;
$("sw").onclick=()=>{mode=up?"in":"up";notice="";acctView()};
$("af").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);try{if(up)await API.signUp(f.get("name").trim(),f.get("email").trim(),f.get("pw"));else await API.signIn(f.get("email").trim(),f.get("pw"));notice="";await afterAuth();navUser();renderShop();location.hash=Object.keys(cart).length?"shop":"orders";route()}catch(x){$("aerr").textContent=x.message}}}

/* ---------- orders ---------- */
const ordCard=(o,admin)=>{const i=STATUS.indexOf(o.status),items=(o.items||[]).map(x=>`${x.qty} × ${esc(x.name)}`).join(", ");
const track=o.status==="Cancelled"?'<p style="margin:0">This order was cancelled.</p>':`<ul class="steps">${STATUS.map((x,k)=>`<li class="${k<=i?"on":""}">${x}</li>`).join("")}</ul>`;
const sel=admin?`<select data-no="${o.order_no}" aria-label="Order status">${[...STATUS,"Cancelled"].map(x=>`<option${x===o.status?" selected":""}>${x}</option>`).join("")}</select>`:"";
return `<article class="ord"><div class="oh"><b>Order #${o.order_no}${admin?" · "+esc(o.customer_name):""}</b><span>${new Date(o.created_at).toLocaleDateString("en-UG",{day:"numeric",month:"short",year:"numeric"})}</span></div>${admin?sel:track}<div style="font-size:14px;color:var(--mute)">${items}</div><div class="oh"><span>Total</span><b>${fmt(o.total_ugx)}</b></div></article>`};
async function ordersView(){const el=$("ordersv");
if(!user){el.innerHTML='<h2>My orders</h2><p>Sign in to see and track your orders.</p><a class="btn" href="#account">Sign in</a>';return}
el.innerHTML="<h2>My orders</h2><p>Loading…</p>";
try{const os=await API.orders(false);el.innerHTML="<h2>My orders</h2>"+(os.length?os.map(o=>ordCard(o,false)).join(""):'<p>No orders yet.</p><a class="btn" href="#shop">Start shopping</a>')}catch(e){el.innerHTML="<h2>My orders</h2><p>Could not load orders: "+esc(e.message)+"</p>"}}

/* ---------- admin ---------- */
async function adminView(){const el=$("adminv");
if(!user||user.role!=="admin"){el.innerHTML='<h2>Admin</h2><p>This page is for the shop admin. Sign in with the admin account.</p><a class="btn" href="#account">Sign in</a>';return}
const tabs=`<div class="chips" role="group" aria-label="Admin sections">${[["orders","Orders"],["products","Products"]].map(t=>`<button class="chip" aria-pressed="${atab===t[0]}" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>`;
el.innerHTML="<h2>Admin</h2>"+tabs+"<p>Loading…</p>";
let body="";
try{
if(atab==="orders"){const os=await API.orders(true);const c=x=>os.filter(o=>o.status===x).length;
body=`<div class="stats"><div><b>${os.length}</b>All</div>${STATUS.map(x=>`<div><b>${c(x)}</b>${x}</div>`).join("")}</div>`+(os.length?os.map(o=>ordCard(o,true)).join(""):"<p>No orders yet.</p>")}
else body=`<p><button class="btn" id="padd">Add product</button></p>`+(P.length?P.map(p=>`<div class="row"><div><b>${esc(p.name)}</b><div class="note" style="margin:0">${esc(p.cat)} · ${fmt(p.price)}${p.stock?"":" · Out of stock"}</div></div><button class="btn ghost" data-edit="${p.id}">Edit</button></div>`).join(""):"<p>No products yet.</p>")}
catch(e){body="<p>Could not load: "+esc(e.message)+"</p>"}
el.innerHTML="<h2>Admin</h2>"+tabs+body+demoNote();
el.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{atab=b.dataset.tab;adminView()});
el.querySelectorAll("select").forEach(sl=>sl.onchange=async()=>{try{await API.setStatus(+sl.dataset.no,sl.value);adminView()}catch(e){alert("Could not update: "+e.message)}});
el.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editor(+b.dataset.edit));
const pa=$("padd");if(pa)pa.onclick=()=>editor(null)}
function editor(id){const p=id?byId(id):{cat:"",name:"",price:"",desc:"",img:"",stock:true};if(!p)return;editId=id;
const E=$("pef").elements;E.pname.value=p.name;E.pcat.value=p.cat;E.pprice.value=p.price;E.pdesc.value=p.desc;E.pimg.value=p.img;E.pstock.checked=p.stock;
$("cats").innerHTML=[...new Set([...Object.keys(ICON).filter(k=>k!=="Other"),...P.map(x=>x.cat)])].map(c=>`<option value="${esc(c)}">`).join("");
$("pet").textContent=id?"Edit product":"Add product";$("pedel").hidden=!id;$("peerr").textContent="";$("pe").showModal()}
$("pef").onsubmit=async e=>{e.preventDefault();const E=e.target.elements;
const p={id:editId,cat:E.pcat.value.trim(),name:E.pname.value.trim(),price:Math.round(+E.pprice.value),desc:E.pdesc.value.trim(),img:E.pimg.value.trim(),stock:E.pstock.checked};
try{await API.saveProduct(p);$("pe").close();P=await API.products();renderShop();adminView()}catch(x){$("peerr").textContent=x.message}};
$("pedel").onclick=async()=>{if(!confirm("Delete this product? This cannot be undone."))return;try{await API.deleteProduct(editId);$("pe").close();P=await API.products();renderShop();adminView()}catch(x){$("peerr").textContent=x.message}};
$("pecancel").onclick=()=>$("pe").close();

/* ---------- checkout ---------- */
$("place").onclick=async()=>{const ids=Object.keys(cart);if(!ids.length)return;
if(!user){$("dlg").close();notice="Sign in or create an account to place your order.";location.hash="account";route();return}
$("place").disabled=true;
try{const o=await API.place(ids.map(i=>({id:+i,qty:cart[i]})));cart={};bag();
const lines=o.items.map(x=>`• ${x.qty} × ${x.name} — ${fmt(x.qty*x.price)}`).join("\n");
const msg=`Hello Weng Gadgets, I placed order #${o.order_no}:\n${lines}\n\nTotal: ${fmt(o.total_ugx)}\nName: ${user.name}\nPick up: itel Home Gulu, opposite Gulu Main Market.`;
$("placed").innerHTML=`<p><b>Order #${o.order_no} placed.</b> Send it on WhatsApp so we can confirm quickly.</p><a class="btn" target="_blank" rel="noopener" href="${wa(msg)}">Send on WhatsApp</a> <a class="btn ghost" href="#orders">Track order</a>`}
catch(e){$("placed").textContent="Could not place the order: "+e.message}
$("place").disabled=false};
$("placed").onclick=e=>{if(e.target.closest("a.ghost"))$("dlg").close()};
$("open").onclick=()=>{$("placed").innerHTML="";$("dlg").showModal()};

/* ---------- theme and WhatsApp toggles ---------- */
const SUN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>';
const MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
const sysDark=matchMedia("(prefers-color-scheme: dark)");
const effTheme=()=>document.documentElement.dataset.theme||(sysDark.matches?"dark":"light");
function paintTheme(){const d=effTheme()==="dark";$("theme").innerHTML=d?SUN:MOON;$("theme").setAttribute("aria-label",d?"Switch to light mode":"Switch to dark mode")}
$("theme").onclick=()=>{const n=effTheme()==="dark"?"light":"dark";document.documentElement.dataset.theme=n;try{localStorage.setItem("wg_theme",n)}catch(e){}paintTheme()};
sysDark.addEventListener("change",paintTheme);paintTheme();
$("watoggle").onclick=()=>{const p=$("wapanel"),open=p.hidden;p.hidden=!open;$("watoggle").setAttribute("aria-expanded",String(open));$("watoggle").textContent=open?"Close":"WhatsApp"};
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("wapanel").hidden)$("watoggle").click()});
document.addEventListener("click",e=>{if(!$("wapanel").hidden&&!e.target.closest(".wa-wrap"))$("watoggle").click()});

/* ---------- routing ---------- */
async function route(){const h=location.hash.slice(1)||"home";
const V={shop:"shop",saved:"saved",about:"about",account:"account",orders:"orders",admin:"admin"};const pm=/^product-(\d+)$/.exec(h);const v=pm?"product":V[h]||(PG[h]?"page":"home");
document.title="Weng Gadgets — itel Home Gulu";
["home","shop","product","saved","about","account","orders","admin","page"].forEach(x=>$("v-"+x).hidden=x!==v);
if(v==="page")$("page").innerHTML=`<h2>${PG[h][0]}</h2><p>${PG[h][1]}</p><a class="btn" href="${hi}">Message us on WhatsApp</a>`;
const el=v==="home"&&h!=="home"&&document.getElementById(h);el?el.scrollIntoView():scrollTo(0,0);
if(v==="product")productView(+pm[1]);if(v==="saved")sgrid();if(v==="account")acctView();if(v==="orders")await ordersView();if(v==="admin")await adminView()}
addEventListener("hashchange",route);
slide();play();bag();
(async()=>{await API.init();try{P=await API.products()}catch(e){prodErr=e.message}await afterAuth();navUser();renderShop();route()})();
