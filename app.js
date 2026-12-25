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
Kitchen:'<svg viewBox="0 0 48 48"><path d="M8 26h28v6a8 8 0 0 1-8 8h-12a8 8 0 0 1-8-8zM36 28h6M14 20c0-4 4-4 4-8M24 20c0-4 4-4 4-8"/></svg>',Accessories:'<svg viewBox="0 0 48 48"><path d="M16 6v10M32 6v10M12 16h24v8a12 12 0 0 1-24 0zM24 36v8"/></svg>',"Computer accessories":'<svg viewBox="0 0 48 48"><rect x="4" y="14" width="40" height="22" rx="4"/><path d="M10 22h2M16 22h2M22 22h2M28 22h2M34 22h2M12 29h24"/></svg>',Other:'<svg viewBox="0 0 48 48"><rect x="10" y="10" width="28" height="28" rx="6"/></svg>'};
const iconFor=c=>ICON[c]||ICON.Other;
const fmt=n=>"UGX "+Number(n).toLocaleString("en-UG");
const $=id=>document.getElementById(id);
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl=u=>/^https?:\/\//i.test(u||"");
const okImg=u=>safeUrl(u)||/^data:image\/(png|jpe?g|webp|gif|avif);base64,/i.test(u||"");
const OCDN="https://cdn-img.oraimo.com/";
const sized=(u,w)=>typeof u==="string"&&u.startsWith(OCDN)&&!u.startsWith(OCDN+"fit-in/")?OCDN+"fit-in/"+w+"x"+w+"/"+u.slice(OCDN.length):u;
const imgAttrs=(u,w)=>{const z=sized(u,w);return z!==u?`src="${esc(z)}" data-o="${esc(u)}" onerror="if(this.dataset.o&&this.src!==this.dataset.o)this.src=this.dataset.o" decoding="async"`:`src="${esc(u)}" decoding="async"`};
const normP=p=>{const im=(Array.isArray(p.images)&&p.images.length?p.images:(p.img?[p.img]:[])).filter(Boolean);return{...p,images:im,img:im[0]||""}};
const MAXIMG=8;
async function shrink(file,max){
if(!/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type))throw new Error("Use JPG, PNG or WebP pictures ("+file.name+" was skipped).");
let bmp;try{bmp=await createImageBitmap(file)}catch(e){throw new Error("Could not read "+file.name+".")}
const k=Math.min(1,max/Math.max(bmp.width,bmp.height)),w=Math.max(1,Math.round(bmp.width*k)),h=Math.max(1,Math.round(bmp.height*k));
const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(bmp,0,0,w,h);
const toBlob=(t,q)=>new Promise(r=>c.toBlob(r,t,q));
let b=await toBlob("image/webp",.85);
if(!b||b.type!=="image/webp")b=await toBlob(file.type==="image/png"?"image/png":"image/jpeg",.85);
if(!b)throw new Error("Could not prepare "+file.name+".");
return b}
const blobToUrl=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(new Error("Could not read the picture."));r.readAsDataURL(b)});
const LIVE=!!(SUPABASE_URL&&SUPABASE_KEY);
const VER=(document.currentScript&&document.currentScript.src.split("v=")[1])||"";
const _ls={};
function loadScript(src){return _ls[src]||(_ls[src]=new Promise((res,rej)=>{const t=document.createElement("script");t.src=src+(src.includes("?")?"":"?v="+VER);t.onload=res;t.onerror=()=>{delete _ls[src];rej(new Error("Could not load "+src))};document.head.appendChild(t)}))}
const idle=(fn,ms)=>("requestIdleCallback"in window)?requestIdleCallback(fn,{timeout:ms||5000}):setTimeout(fn,2000);
const LIB="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.58.0/dist/umd/supabase.js";
let sb=null;
function S(){if(!LIVE)return Promise.reject(new Error("Supabase is not set up"));if(sb)return Promise.resolve(sb);
return loadScript(LIB).then(()=>{sb=sb||window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);return sb})}
async function rest(path,opt){const r=await fetch(SUPABASE_URL+"/rest/v1/"+path,{...opt,headers:{apikey:SUPABASE_KEY,"Content-Type":"application/json",...((opt&&opt.headers)||{})}});if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}
const hasStoredSession=()=>{try{for(let i=0;i<localStorage.length;i++){if(/^sb-.*-auth-token/.test(localStorage.key(i)))return true}}catch(e){}return false};
const LS={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let P=[],prodErr="",saved=new Set(),cat="All",cart={},curId=null,editId=null,atab="orders";
let user=null,notice="",mode="in",back="",pendingSave=null,rank={best:new Map(),pop:new Map()},rkind="best";
const STATUS=["Received","Confirmed","Ready for pick-up","Collected"];
const byId=id=>P.find(p=>p.id===id);
const fromRow=r=>normP({id:r.id,cat:r.category,name:r.name,price:Number(r.price_ugx),desc:r.description||"",img:r.image_url||"",images:Array.isArray(r.images)?r.images:[],stock:r.in_stock,featured:!!r.featured});
const must=({data,error})=>{if(error)throw error;if(!data||!data.length)throw new Error("Nothing was saved. Make sure you are signed in as the admin.")};

const API={
async init(){if(LIVE){const{data}=await sb.auth.getSession();if(data.session)await API.load(data.session.user)}else user=LS.get("wg_session",null)},
async initAll(){if(!LIVE){user=LS.get("wg_session",null);try{saved=await API.savedLoad()}catch(e){saved=new Set()}return}
if(!hasStoredSession())return;await S();const{data}=await sb.auth.getSession();const se=data&&data.session;if(!se)return;
const[pr,sv]=await Promise.all([sb.from("profiles").select("name,role").eq("id",se.user.id).single(),sb.from("saved_products").select("product_id")]);
const d=pr&&pr.data;user={id:se.user.id,email:se.user.email,name:(d&&d.name)||se.user.email,role:(d&&d.role)||"customer"};
saved=new Set(((sv&&sv.data)||[]).map(x=>x.product_id))},
cachedProducts(){if(!LIVE)return null;const l=LS.get("wg_pcache_v1",null);return Array.isArray(l)&&l.length?l.map(normP):null},
async load(u){const{data}=await sb.from("profiles").select("name,role").eq("id",u.id).single();user={id:u.id,email:u.email,name:(data&&data.name)||u.email,role:(data&&data.role)||"customer"}},
demo(email,pw){const all=[{id:"admin",name:"Admin (demo)",email:"admin@demo.test",pw:"admin123",role:"admin"},...LS.get("wg_users",[])];const u=all.find(x=>x.email===email&&x.pw===pw);if(!u)throw new Error("Wrong email or password.");user={id:u.id,email:u.email,name:u.name,role:u.role};LS.set("wg_session",user)},
async signUp(name,email,pw){if(LIVE){const{data,error}=await sb.auth.signUp({email,password:pw,options:{data:{name}}});if(error)throw error;if(!data.session)throw new Error("Check your email to confirm your account, then sign in.");await API.load(data.user)}else{const us=LS.get("wg_users",[]);if(us.some(x=>x.email===email))throw new Error("An account with this email already exists.");us.push({id:"u"+Date.now(),name,email,pw,role:"customer"});LS.set("wg_users",us);API.demo(email,pw)}},
async signIn(email,pw){if(LIVE){const{data,error}=await sb.auth.signInWithPassword({email,password:pw});if(error)throw error;await API.load(data.user)}else API.demo(email,pw)},
async signOut(){if(LIVE)await sb.auth.signOut();LS.set("wg_session",null);user=null},
async products(){if(LIVE){let data;try{data=await rest("products?select=*&order=id")}catch(e){const c=await S(),r=await c.from("products").select("*").order("id");if(r.error)throw r.error;data=r.data}const l=data.map(fromRow);try{localStorage.setItem("wg_pcache_v1",JSON.stringify(l))}catch(e){}return l}
let l=LS.get("wg_products_v11",null);if(!l){await loadScript("demo-data.js");l=window.DEFAULTS.map((d,i)=>({id:i+1,cat:d[0],name:d[1],price:d[2],desc:d[3],img:d[4]||"",images:[d[4],...(d[6]||[])].filter(Boolean),stock:true,featured:!!d[5]}));LS.set("wg_products_v11",l)}return l.map(normP)},
async saveProduct(p){if(LIVE){const row={name:p.name,category:p.cat,price_ugx:p.price,description:p.desc,image_url:(p.images&&p.images[0])||null,images:p.images||[],in_stock:p.stock,featured:!!p.featured};
const run=r=>p.id?sb.from("products").update(r).eq("id",p.id).select():sb.from("products").insert(r).select();
let res=await run(row);
if(res.error&&/featured|images/i.test(res.error.message||"")){delete row.featured;delete row.images;res=await run(row);must(res);throw new Error("Saved, but the best seller pick and the extra pictures were not stored. Run supabase-images.sql and supabase-bestsellers.sql in Supabase first.")}
must(res)}
else{const l=LS.get("wg_products_v11",[]);if(p.id){const i=l.findIndex(x=>x.id===p.id);if(i>-1)l[i]=p}else{p.id=l.reduce((m,x)=>Math.max(m,x.id),0)+1;l.push(p)}try{localStorage.setItem("wg_products_v11",JSON.stringify(l))}catch(e){throw new Error("Browser storage is full. Use fewer or smaller pictures in demo mode.")}}},
async uploadImage(file){const blob=await shrink(file,LIVE?1400:800);
if(!LIVE)return await blobToUrl(blob);
const ext=blob.type==="image/webp"?"webp":blob.type==="image/png"?"png":"jpg",path=Date.now()+"-"+Math.random().toString(36).slice(2,8)+"."+ext;
const{error}=await sb.storage.from("product-images").upload(path,blob,{contentType:blob.type,cacheControl:"31536000"});
if(error)throw new Error(/bucket/i.test(error.message)?"The picture storage is not set up yet. Run supabase-images.sql in Supabase first.":error.message);
return sb.storage.from("product-images").getPublicUrl(path).data.publicUrl},
async deleteProduct(id){if(LIVE)must(await sb.from("products").delete().eq("id",id).select());else LS.set("wg_products_v11",LS.get("wg_products_v11",[]).filter(x=>x.id!==id))},
async savedLoad(){if(!user)return new Set();if(LIVE){const{data,error}=await sb.from("saved_products").select("product_id");if(error)throw error;return new Set(data.map(x=>x.product_id))}return new Set(LS.get("wg_saved_"+user.id,[]))},
async savedToggle(id,on){if(LIVE){if(on){const{error}=await sb.from("saved_products").insert({user_id:user.id,product_id:id});if(error)throw error}else{const{error}=await sb.from("saved_products").delete().eq("user_id",user.id).eq("product_id",id);if(error)throw error}}else{const k="wg_saved_"+user.id,x=new Set(LS.get(k,[]));if(on)x.add(id);else x.delete(id);LS.set(k,[...x])}},
async place(items){if(LIVE){const{data,error}=await sb.rpc("place_order",{p_items:items});if(error)throw error;return data}
const ls=items.map(i=>{const p=byId(i.id);if(!p||!p.stock)throw new Error("An item in your bag is no longer available");return{id:p.id,name:p.name,qty:i.qty,price:p.price}});
const os=LS.get("wg_orders",[]);const r={customer_name:user.name,items:ls,total_ugx:ls.reduce((a,x)=>a+x.qty*x.price,0),user_id:user.id,order_no:1001+os.length,status:"Received",created_at:new Date().toISOString()};os.push(r);LS.set("wg_orders",os);return r},
async orders(all){if(LIVE){let q=sb.from("orders").select("*").order("created_at",{ascending:false});if(!all)q=q.eq("user_id",user.id);const{data,error}=await q;if(error)throw error;return data}return LS.get("wg_orders",[]).filter(o=>all||o.user_id===user.id).reverse()},
async rankings(){const out={best:new Map(),pop:new Map()};
if(LIVE){const post=f=>rest("rpc/"+f,{method:"POST",body:JSON.stringify({n:30})}).then(r=>Array.isArray(r)?r:[],()=>[]);const[a,b]=await Promise.all([post("best_sellers"),post("popular_products")]);a.forEach(r=>out.best.set(r.product_id,Number(r.units)));b.forEach(r=>out.pop.set(r.product_id,Number(r.saves)));return out}
LS.get("wg_orders",[]).forEach(o=>{if(o.status==="Cancelled")return;(o.items||[]).forEach(x=>out.best.set(x.id,(out.best.get(x.id)||0)+x.qty))});
try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("wg_saved_"))LS.get(k,[]).forEach(id=>out.pop.set(id,(out.pop.get(id)||0)+1))}}catch(e){}
return out},
async setStatus(no,st){if(LIVE)must(await sb.from("orders").update({status:st}).eq("order_no",no).select());else{const os=LS.get("wg_orders",[]);os.forEach(x=>{if(x.order_no===no)x.status=st});LS.set("wg_orders",os)}}
};
["init","load","signUp","signIn","signOut","saveProduct","uploadImage","deleteProduct","savedLoad","savedToggle","place","orders","setStatus"].forEach(k=>{const f=API[k];API[k]=async(...a)=>{if(LIVE&&!sb)await S();return f(...a)}});
async function afterAuth(){try{saved=await API.savedLoad()}catch(e){saved=new Set()}}

/* ---------- shop ---------- */
const art=p=>p.img&&okImg(p.img)?`<div class="art"><img ${imgAttrs(p.img,400)} alt="" loading="lazy"></div>`:`<div class="art" aria-hidden="true">${iconFor(p.cat)}</div>`;
const heart=id=>{const on=saved.has(id);return `<button class="heart" data-heart="${id}" aria-pressed="${on}" aria-label="${on?"Remove from saved":"Save for later"}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/></svg></button>`};
const addBtn=p=>`<button class="add" data-add="${p.id}"${p.stock?"":" disabled"}>${p.stock?"Add to bag":"Out of stock"}</button>`;
const card=p=>`<article class="card" data-open="${p.id}">${art(p)}<div class="cat">${esc(p.cat)}</div><h3><button class="pname" data-open="${p.id}">${esc(p.name)}</button></h3><div class="price">${fmt(p.price)}</div><div class="crow">${addBtn(p)}${heart(p.id)}</div></article>`;
const KNOWN_BRANDS=["oraimo","Green Lion","Porodo"];
const brandOf=p=>{const n=p.name.toLowerCase();for(const b of KNOWN_BRANDS)if(n.startsWith(b.toLowerCase()))return b;return "itel"};
let brand="All",maxp=0;
const PR=[[0,"Any price"],[100000,"Under 100,000"],[250000,"Under 250,000"],[500000,"Under 500,000"]];
function chips(){const cs=["All",...new Set(P.map(p=>p.cat))];$("chips").innerHTML=cs.map(c=>`<button class="chip" aria-pressed="${c===cat}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
const bs=["All",...[...new Set(P.map(brandOf))].sort((a,b)=>a.localeCompare(b))];$("bchips").hidden=bs.length<3;$("prchips").innerHTML=PR.map(([v,t])=>`<button class="chip" aria-pressed="${v===maxp}" data-p="${v}">${t}</button>`).join("");
$("bchips").innerHTML=bs.map(b=>`<button class="chip" aria-pressed="${b===brand}" data-b="${esc(b)}">${b==="All"?"All brands":esc(b)}</button>`).join("")}
const PAGE=24;let shown=PAGE,gridKey="";
const gridList=()=>P.filter(p=>(cat==="All"||p.cat===cat)&&(brand==="All"||brandOf(p)===brand)&&(!maxp||p.price<=maxp));
const moreHTML=l=>l.length>shown?`<div class="more-wrap"><button class="btn ghost" data-more="1">Show more (${l.length-shown} left)</button></div>`:"";
let moreIO=null;
function watchMore(){const b=$("grid").querySelector("[data-more]");if(!b||!("IntersectionObserver"in window))return;if(!moreIO)moreIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){moreIO.unobserve(e.target);gridMore()}}),{rootMargin:"600px 0px"});moreIO.observe(b)}
function gridMore(){const l=gridList(),prev=shown;shown+=PAGE;const w=$("grid").querySelector(".more-wrap");if(w)w.remove();$("grid").insertAdjacentHTML("beforeend",l.slice(prev,shown).map(card).join("")+moreHTML(l));watchMore();autoReveal(false)}
function grid(){const key=cat+"|"+brand+"|"+maxp;if(key!==gridKey){gridKey=key;shown=PAGE}const l=gridList();
$("grid").innerHTML=prodErr?`<p>Could not load products: ${esc(prodErr)}</p>`:l.length?l.slice(0,shown).map(card).join("")+moreHTML(l):"<p>No products match these filters yet.</p>";watchMore()}
const acctNav=a=>`<div class="chips" role="navigation" aria-label="Account sections">${[["account","Overview"],["orders","Orders"],["saved","Saved"]].map(([h,t])=>`<a class="chip" href="#${h}"${a===h?' aria-current="page"':""}>${t}</a>`).join("")}</div>`;
function savedView(){$("snav").innerHTML=user?acctNav("saved"):"";$("sgate").innerHTML=user?"":'<p>Sign in to keep the products you like in your account and find them again later.</p><p><a class="btn" href="#account">Sign in</a></p>';$("sgrid").hidden=!user;sgrid()}
function sgrid(){const l=P.filter(p=>saved.has(p.id));$("sgrid").innerHTML=l.length?l.map(card).join(""):'<p>Nothing saved yet. Tap the heart on a product to keep it for later.</p><p><a class="btn" href="#shop">Browse the shop</a></p>'}
const TILEBG={Kitchen:"linear-gradient(135deg,#fffae6,#fdeccf)",Accessories:"linear-gradient(135deg,#f1f6ec,#e1eedb)","Computer accessories":"linear-gradient(135deg,#eef1f7,#dfe7f3)",Phones:"linear-gradient(135deg,#f4f0ff,#dbe7ff)",Tablets:"linear-gradient(135deg,#eef3ff,#e0eaff)",Audio:"linear-gradient(135deg,#fff1f6,#ffe1e6)",Power:"linear-gradient(135deg,#eefcf5,#dcf3ff)",Wearables:"linear-gradient(135deg,#edf2ff,#efe2ff)","Home appliances":"linear-gradient(135deg,#fff6ea,#ffe6d0)","Personal care":"linear-gradient(135deg,#fdf0f6,#ebe5ff)"};
function budgetCounts(){document.querySelectorAll("#budget .bcard").forEach(a=>{const m=+a.dataset.max;a.querySelector(".cnt").textContent=P.filter(p=>p.price<=m).length+" products"})}
const hasPic=p=>p.img&&okImg(p.img);
function tiles(){const cs=[...new Set(P.map(p=>p.cat))];
$("tiles").innerHTML=cs.map(c=>{const list=P.filter(p=>p.cat===c),pic=list.find(p=>hasPic(p)&&p.featured)||list.find(hasPic);
return `<a class="tile cat" href="#shop" data-c="${esc(c)}" style="background:${TILEBG[c]||"var(--bg2)"}"><div class="timg">${pic?`<img ${imgAttrs(pic.img,360)} alt="" loading="lazy">`:`<div class="art" aria-hidden="true">${iconFor(c)}</div>`}</div><h3>${esc(c)}</h3><p>${list.length} products</p></a>`}).join("")}
const BRANDBG={itel:"linear-gradient(135deg,#ece8ff,#d9e6ff)",oraimo:"linear-gradient(135deg,#fff1e4,#ffe0e6)","Green Lion":"linear-gradient(135deg,#e9f7ee,#d6eee2)",Porodo:"linear-gradient(135deg,#e8f0ff,#dde3f4)"};
function brandTiles(){const bs=[...new Set(P.map(brandOf))].sort((a,b)=>a.localeCompare(b));
$("brands").innerHTML=bs.map(b=>{const list=P.filter(p=>brandOf(p)===b),pics=list.filter(hasPic).sort((x,y)=>+!!y.featured-+!!x.featured).slice(0,3);
return `<a class="btile" href="#shop" data-b="${esc(b)}" style="background:${BRANDBG[b]||"var(--bg2)"}"><div class="bimgs">${pics.map(p=>`<img ${imgAttrs(p.img,260)} alt="" loading="lazy">`).join("")}</div><div><div class="bn">${esc(b)}</div><div class="bc">${list.length} products</div></div><span class="go">Shop ${esc(b)} <span aria-hidden="true">→</span></span></a>`}).join("")}
function imgFallback(el){el.addEventListener("error",e=>{const im=e.target;if(!(im instanceof HTMLImageElement))return;if(im.dataset.o&&im.src!==im.dataset.o)return;const t=im.closest("[data-c]");im.outerHTML=t?`<div class="art" aria-hidden="true">${iconFor(t.dataset.c)}</div>`:""},true)}
let hvSig="";
function heroVisual(){const el=$("hv");if(!el)return;const pick=[],seen=new Set();
for(const p of rankOf("best")){if(hasPic(p)&&!seen.has(p.cat)){pick.push(p);seen.add(p.cat)}if(pick.length===3)break}
if(!pick.length)return;
for(const p of rankOf("best")){if(pick.length>=3)break;if(hasPic(p)&&!pick.includes(p))pick.push(p)}
const used=new Set(pick.map(p=>p.cat)),extra=[...new Set(P.map(p=>p.cat))].filter(c=>!used.has(c));
const sig=pick.map(p=>p.id+":"+p.img).join("|");if(sig===hvSig)return;hvSig=sig;
const cards=pick.map((p,i)=>`<a class="hcard h${i}" href="#product-${p.id}" data-c="${esc(p.cat)}" aria-label="${esc(p.name)}"><div class="hi"><img ${imgAttrs(p.img,520)} alt="" decoding="async"></div><div class="ht"><b>${esc(p.name)}</b><span>${fmt(p.price)}</span></div></a>`);
while(cards.length<3&&extra.length){const c=extra.shift(),i=cards.length;cards.push(`<a class="hcard h${i}" href="#shop" data-c="${esc(c)}"><div class="hi"><div class="art" aria-hidden="true">${iconFor(c)}</div></div><div class="ht"><b>${esc(c)}</b><span>Shop now</span></div></a>`)}
el.innerHTML=cards.join("")}
function bag(){
const ids=Object.keys(cart).filter(i=>byId(+i));cart=Object.fromEntries(ids.map(i=>[i,cart[i]]));
const n=ids.reduce((s,i)=>s+cart[i],0),t=ids.reduce((s,i)=>s+cart[i]*byId(+i).price,0);
{const c=$("count"),prev=+c.textContent;c.textContent=n;if(n>prev){c.classList.remove("bump");void c.offsetWidth;c.classList.add("bump")}}$("total").textContent=fmt(t);
$("items").innerHTML=ids.length?ids.map(i=>`<div class="row"><div><div>${esc(byId(+i).name)}</div><div class="qty"><button data-d="-1" data-id="${i}" aria-label="Remove one">−</button>${cart[i]}<button data-d="1" data-id="${i}" aria-label="Add one">+</button></div></div><div>${fmt(cart[i]*byId(+i).price)}</div></div>`).join(""):'<p class="empty">Your bag is empty. Add something from the shop.</p>';
}
function aboutCats(){const el=$("abtcats"),cs=[...new Set(P.map(p=>p.cat))];el.innerHTML=cs.map(c=>`<a class="tile" href="#shop" data-c="${esc(c)}"><div class="art" aria-hidden="true">${iconFor(c)}</div><h3>${esc(c)}</h3><p>${P.filter(p=>p.cat===c).length} products</p></a>`).join("")}
function renderShop(){if(!$("v-shop").hidden){chips();grid()}if(!$("v-about").hidden)aboutCats();if(!$("v-saved").hidden)sgrid();tiles();budgetCounts();brandTiles();railView();bag();autoReveal(false)}
function refresh(){grid();sgrid();railView();if(!$("v-product").hidden)productView(curId)}
function addToBag(id,btn){cart[id]=(cart[id]||0)+1;bag();if(btn){const t=btn.innerHTML;btn.innerHTML=btn.dataset.icon?CHECK_SVG:"Added";btn.classList.add("done");setTimeout(()=>{btn.innerHTML=t;btn.classList.remove("done")},900)}}
async function toggleSave(id){if(!user){pendingSave=id;back=location.hash.slice(1);notice="Sign in or create an account to save items for later.";mode="in";location.hash="account";return}const on=!saved.has(id);try{await API.savedToggle(id,on);if(on)saved.add(id);else saved.delete(id)}catch(e){alert("Could not update saved items: "+e.message);return}refresh();refreshRank();if(on)document.querySelectorAll(`[data-heart="${id}"]`).forEach(h=>{h.classList.add("pop");setTimeout(()=>h.classList.remove("pop"),450)})}
function cardClick(e){if(e.target.closest("[data-more]")){gridMore();return}const h=e.target.closest("[data-heart]");if(h){toggleSave(+h.dataset.heart);return}const a=e.target.closest("[data-add]");if(a){addToBag(+a.dataset.add,a);return}const o=e.target.closest("[data-open]");if(o)location.hash="product-"+o.dataset.open}
function bindCards(el){el.onclick=cardClick}
function related(p){const d=x=>Math.abs(x.price-p.price);
const same=P.filter(x=>x.cat===p.cat&&x.id!==p.id).sort((a,b)=>d(a)-d(b));
const rest=P.filter(x=>x.cat!==p.cat&&x.stock).sort((a,b)=>d(a)-d(b));
return[...same,...rest].slice(0,4)}
let gi=0,galFor=null;
function galHTML(p){const im=p.images.filter(okImg);if(!im.length)return `<div class="big">${art(p)}</div>`;
gi=Math.min(gi,im.length-1);
const nav=im.length>1?`<button class="gnav prev" data-gd="-1" aria-label="Previous picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button class="gnav next" data-gd="1" aria-label="Next picture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`:"";
return `<div class="big"><img class="gimg" ${imgAttrs(im[gi],900)} alt="${esc(p.name)}, picture ${gi+1} of ${im.length}">${nav}</div>${im.length>1?`<div class="thumbs" role="group" aria-label="Pictures of ${esc(p.name)}">${im.map((u,i)=>`<button class="th" data-g="${i}" aria-current="${i===gi}" aria-label="Show picture ${i+1}"><img ${imgAttrs(u,160)} alt="" loading="lazy"></button>`).join("")}</div>`:""}`}
function bindGalErr(){const g=$("gal");if(!g)return;const p=byId(curId);g.querySelectorAll("img").forEach(i=>i.addEventListener("error",()=>{if(i.dataset.o&&i.src!==i.dataset.o)return;if(i.classList.contains("gimg")){i.outerHTML=`<div class="art" aria-hidden="true">${iconFor(p.cat)}</div>`}else i.style.visibility="hidden"}))}
function renderGal(p){$("gal").innerHTML=galHTML(p);bindGalErr()}
function productView(id){if(galFor!==id){gi=0;galFor=id}curId=id;const el=$("productv"),p=byId(id);
if(!p){el.innerHTML='<p style="padding:72px 0 16px">This product could not be found.</p><a class="btn" href="#shop">Back to shop</a>';return}
document.title=p.name+" — Weng Gadgets";
const rel=related(p);
el.innerHTML=`<nav class="crumbs" aria-label="Breadcrumb"><a href="#shop" data-c="All">Shop</a> › <a href="#shop" data-c="${esc(p.cat)}">${esc(p.cat)}</a> › ${esc(p.name)}</nav>
<div class="pp"><div class="gal" id="gal">${galHTML(p)}</div><div><div class="cat">${esc(p.cat)}</div><h1>${esc(p.name)}</h1><div class="price">${fmt(p.price)}</div><p class="ppdesc">${esc(p.desc||"")}</p><div class="pbuy">${addBtn(p)}${heart(p.id)}</div><ul class="facts"><li>${p.stock?"In stock":"Currently out of stock"}</li><li>Pick up at itel Home Gulu, opposite Gulu Main Market</li><li>Need full specifications? <a class="link" target="_blank" rel="noopener" href="${wa("Hello Weng Gadgets, I’d like more details on "+p.name+".")}">Ask us on WhatsApp</a></li></ul></div></div>
${rel.length?`<h2>You may also like</h2><div class="grid">${rel.map(card).join("")}</div>`:""}`;bindGalErr()}

const hi=wa("Hello Weng Gadgets, I have a question.");
$("wa2").href=hi;$("wa3").href=hi;$("wa4").href=hi;$("wa5").href=hi;
bindCards($("grid"));bindCards($("sgrid"));
const galStep=(g)=>{const p=byId(curId);if(!p)return;const n=p.images.filter(okImg).length;if(g.dataset.g!==undefined)gi=+g.dataset.g;else gi=(gi+ +g.dataset.gd+n)%n;renderGal(p)};
$("productv").onclick=e=>{const c=e.target.closest("a[data-c]");if(c){cat=c.dataset.c;brand="All";maxp=0;chips();grid();return}const g=e.target.closest("[data-g],[data-gd]");if(g){galStep(g);const f=g.dataset.g!==undefined?$("gal").querySelector(`[data-g="${gi}"]`):$("gal").querySelector(`[data-gd="${g.dataset.gd}"]`);if(f)f.focus();return}cardClick(e)};
$("productv").addEventListener("keydown",e=>{if(!e.target.closest("#gal")||(e.key!=="ArrowLeft"&&e.key!=="ArrowRight"))return;const p=byId(curId);if(!p||p.images.filter(okImg).length<2)return;e.preventDefault();galStep({dataset:{gd:e.key==="ArrowLeft"?"-1":"1"}});const f=$("gal").querySelector(".gnav.next");if(f)f.focus()});
$("prchips").onclick=e=>{const v=e.target.dataset.p;if(v!==undefined){maxp=+v;chips();grid()}};
$("bchips").onclick=e=>{const b=e.target.dataset.b;if(b){brand=b;chips();grid()}};
$("chips").onclick=e=>{const c=e.target.dataset.c;if(c){cat=c;chips();grid()}};
$("items").onclick=e=>{const i=e.target.dataset.id;if(i===undefined)return;cart[i]+=+e.target.dataset.d;if(cart[i]<1)delete cart[i];bag()};
$("close").onclick=()=>$("dlg").close();
$("dlg").onclick=e=>{if(e.target===$("dlg"))$("dlg").close()};
$("abtcats").onclick=e=>{const t=e.target.closest(".tile");if(t){cat=t.dataset.c;brand="All";maxp=0;chips();grid()}};
$("tiles").onclick=e=>{const t=e.target.closest(".tile");if(t){cat=t.dataset.c;brand="All";maxp=0;chips();grid()}};
$("budget").onclick=e=>{const t=e.target.closest(".bcard");if(t){maxp=+t.dataset.max;cat="All";brand="All";chips();grid()}};
$("brands").onclick=e=>{const t=e.target.closest(".btile");if(t){brand=t.dataset.b;cat="All";maxp=0;chips();grid()}};
imgFallback($("tiles"));imgFallback($("brands"));imgFallback($("hv"));
const OR="https://cdn-img.oraimo.com/";
// Soft background scenes for the slides (built into this file)
const SCENES={"Phones": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 660' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='b' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23f4f0ff'/%3E%3Cstop offset='1' stop-color='%23dbe7ff'/%3E%3C/linearGradient%3E%3CradialGradient id='g' cx='74%25' cy='46%25' r='42%25'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='.95'/%3E%3Cstop offset='1' stop-color='%23ffffff' stop-opacity='0'/%3E%3C/radialGradient%3E%3ClinearGradient id='f' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23c6d3f4' stop-opacity='.6'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='660' fill='url%28%23b%29'/%3E%3Crect width='1600' height='660' fill='url%28%23g%29'/%3E%3Ccircle cx='1180' cy='310' r='170' fill='none' stroke='%238a63d2' stroke-opacity='0.2' stroke-width='3'/%3E%3Ccircle cx='1180' cy='310' r='250' fill='none' stroke='%238a63d2' stroke-opacity='0.14' stroke-width='3'/%3E%3Ccircle cx='1180' cy='310' r='330' fill='none' stroke='%238a63d2' stroke-opacity='0.1' stroke-width='3'/%3E%3Ccircle cx='1180' cy='310' r='410' fill='none' stroke='%238a63d2' stroke-opacity='0.06' stroke-width='3'/%3E%3Ccircle cx='1010' cy='140' r='7' fill='%238a63d2' fill-opacity='.35'/%3E%3Ccircle cx='1420' cy='520' r='10' fill='%238a63d2' fill-opacity='.25'/%3E%3Ccircle cx='1330' cy='110' r='5' fill='%238a63d2' fill-opacity='.35'/%3E%3Crect y='470' width='1600' height='190' fill='url%28%23f%29'/%3E%3C/svg%3E", "Audio": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 660' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='b' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23fff1f6'/%3E%3Cstop offset='1' stop-color='%23ffe1e6'/%3E%3C/linearGradient%3E%3CradialGradient id='g' cx='74%25' cy='46%25' r='42%25'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='.95'/%3E%3Cstop offset='1' stop-color='%23ffffff' stop-opacity='0'/%3E%3C/radialGradient%3E%3ClinearGradient id='f' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23f4c6d3' stop-opacity='.6'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='660' fill='url%28%23b%29'/%3E%3Crect width='1600' height='660' fill='url%28%23g%29'/%3E%3Ccircle cx='1180' cy='310' r='140' fill='none' stroke='%23e0558f' stroke-opacity='0.28' stroke-width='4' stroke-dasharray='10 14'/%3E%3Ccircle cx='1180' cy='310' r='200' fill='none' stroke='%23e0558f' stroke-opacity='0.22' stroke-width='4' stroke-dasharray='10 14'/%3E%3Ccircle cx='1180' cy='310' r='260' fill='none' stroke='%23e0558f' stroke-opacity='0.17' stroke-width='4' stroke-dasharray='10 14'/%3E%3Ccircle cx='1180' cy='310' r='320' fill='none' stroke='%23e0558f' stroke-opacity='0.12' stroke-width='4' stroke-dasharray='10 14'/%3E%3Ccircle cx='1180' cy='310' r='380' fill='none' stroke='%23e0558f' stroke-opacity='0.07' stroke-width='4' stroke-dasharray='10 14'/%3E%3Ccircle cx='1420' cy='150' r='90' fill='%23ffd2c2' fill-opacity='.5'/%3E%3Ccircle cx='960' cy='540' r='60' fill='%23ffc2d6' fill-opacity='.4'/%3E%3Crect y='470' width='1600' height='190' fill='url%28%23f%29'/%3E%3C/svg%3E", "Power": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 660' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='b' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23eefcf5'/%3E%3Cstop offset='1' stop-color='%23dcf3ff'/%3E%3C/linearGradient%3E%3CradialGradient id='g' cx='74%25' cy='46%25' r='42%25'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='.95'/%3E%3Cstop offset='1' stop-color='%23ffffff' stop-opacity='0'/%3E%3C/radialGradient%3E%3ClinearGradient id='f' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23bfe2e4' stop-opacity='.6'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='660' fill='url%28%23b%29'/%3E%3Crect width='1600' height='660' fill='url%28%23g%29'/%3E%3Ccircle cx='1180' cy='310' r='160' fill='none' stroke='%232f9bd6' stroke-opacity='0.2' stroke-width='3'/%3E%3Ccircle cx='1180' cy='310' r='240' fill='none' stroke='%232f9bd6' stroke-opacity='0.13' stroke-width='3'/%3E%3Ccircle cx='1180' cy='310' r='320' fill='none' stroke='%232f9bd6' stroke-opacity='0.08' stroke-width='3'/%3E%3Cpolygon points='1000,0 1090,0 880,660 790,660' fill='%232f9bd6' fill-opacity='.06'/%3E%3Cpolygon points='1300,0 1360,0 1150,660 1090,660' fill='%231fa37a' fill-opacity='.07'/%3E%3Cpolygon points='1500,0 1540,0 1380,660 1340,660' fill='%232f9bd6' fill-opacity='.05'/%3E%3Crect y='470' width='1600' height='190' fill='url%28%23f%29'/%3E%3C/svg%3E", "Wearables": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 660' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='b' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23edf2ff'/%3E%3Cstop offset='1' stop-color='%23efe2ff'/%3E%3C/linearGradient%3E%3CradialGradient id='g' cx='74%25' cy='46%25' r='42%25'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='.95'/%3E%3Cstop offset='1' stop-color='%23ffffff' stop-opacity='0'/%3E%3C/radialGradient%3E%3ClinearGradient id='f' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23cdd1f4' stop-opacity='.6'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='660' fill='url%28%23b%29'/%3E%3Crect width='1600' height='660' fill='url%28%23g%29'/%3E%3Ccircle cx='1180' cy='310' r='150' fill='none' stroke='%235b6cff' stroke-opacity='0.26' stroke-width='6' stroke-dasharray='3 16'/%3E%3Ccircle cx='1180' cy='310' r='210' fill='none' stroke='%235b6cff' stroke-opacity='0.18' stroke-width='6' stroke-dasharray='3 16'/%3E%3Ccircle cx='1180' cy='310' r='270' fill='none' stroke='%235b6cff' stroke-opacity='0.13' stroke-width='6' stroke-dasharray='3 16'/%3E%3Ccircle cx='1180' cy='310' r='330' fill='none' stroke='%235b6cff' stroke-opacity='0.09' stroke-width='6' stroke-dasharray='3 16'/%3E%3Ccircle cx='1180' cy='310' r='390' fill='none' stroke='%235b6cff' stroke-opacity='0.05' stroke-width='6' stroke-dasharray='3 16'/%3E%3Ccircle cx='1180' cy='310' r='180' fill='none' stroke='%235b6cff' stroke-opacity='0.16' stroke-width='3'/%3E%3Ccircle cx='1450' cy='130' r='8' fill='%235b6cff' fill-opacity='.3'/%3E%3Crect y='470' width='1600' height='190' fill='url%28%23f%29'/%3E%3C/svg%3E", "Home appliances": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 660' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='b' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23fff6ea'/%3E%3Cstop offset='1' stop-color='%23ffe6d0'/%3E%3C/linearGradient%3E%3CradialGradient id='g' cx='74%25' cy='46%25' r='42%25'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='.95'/%3E%3Cstop offset='1' stop-color='%23ffffff' stop-opacity='0'/%3E%3C/radialGradient%3E%3ClinearGradient id='f' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23f1d1b0' stop-opacity='.6'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='660' fill='url%28%23b%29'/%3E%3Crect width='1600' height='660' fill='url%28%23g%29'/%3E%3Crect x='930' y='60' width='300' height='300' rx='70' fill='%23e8943a' fill-opacity='.08' transform='rotate%2812 1080 210%29'/%3E%3Crect x='1180' y='200' width='360' height='360' rx='90' fill='%23e8943a' fill-opacity='.07' transform='rotate%28-10 1360 380%29'/%3E%3Crect x='1020' y='300' width='220' height='220' rx='60' fill='none' stroke='%23e8943a' stroke-opacity='.2' stroke-width='3' transform='rotate%288 1130 410%29'/%3E%3Crect y='470' width='1600' height='190' fill='url%28%23f%29'/%3E%3C/svg%3E", "Personal care": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 660' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='b' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23fdf0f6'/%3E%3Cstop offset='1' stop-color='%23ebe5ff'/%3E%3C/linearGradient%3E%3CradialGradient id='g' cx='74%25' cy='46%25' r='42%25'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='.95'/%3E%3Cstop offset='1' stop-color='%23ffffff' stop-opacity='0'/%3E%3C/radialGradient%3E%3ClinearGradient id='f' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23ffffff' stop-opacity='0'/%3E%3Cstop offset='1' stop-color='%23e2cde8' stop-opacity='.6'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='660' fill='url%28%23b%29'/%3E%3Crect width='1600' height='660' fill='url%28%23g%29'/%3E%3Cpath d='M700 520 C 900 380, 1050 640, 1250 470 S 1500 400, 1650 470' fill='none' stroke='%23b0509a' stroke-opacity='.18' stroke-width='4'/%3E%3Cpath d='M700 570 C 900 430, 1050 690, 1250 520 S 1500 450, 1650 520' fill='none' stroke='%23b0509a' stroke-opacity='.12' stroke-width='4'/%3E%3Cpath d='M700 470 C 900 330, 1050 590, 1250 420 S 1500 350, 1650 420' fill='none' stroke='%23b0509a' stroke-opacity='.1' stroke-width='4'/%3E%3Ccircle cx='1180' cy='310' r='170' fill='none' stroke='%23b0509a' stroke-opacity='0.14' stroke-width='3'/%3E%3Ccircle cx='1180' cy='310' r='250' fill='none' stroke='%23b0509a' stroke-opacity='0.08' stroke-width='3'/%3E%3Crect y='470' width='1600' height='190' fill='url%28%23f%29'/%3E%3C/svg%3E"};
const SL=[
{c:"Phones",t:"Smartphones",d:"Stay connected with everyday itel smartphones.",img:"https://www.itel-life.com/fileadmin/assets/img/plp/A300_/Spec_A300__Midnight_black.png"},
{c:"Tablets",t:"Tablets",d:"Big screens for streaming, study and video calls.",img:"@banner",banner:true},
{c:"Audio",t:"Audio",d:"Earbuds, headphones and speakers for every day.",img:OR+"PK/product/2025/05/20/oraimo-BoomPop-Pro-OHP-917-wireless-headphones-GREY.png"},
{c:"Power",t:"Power",d:"Power banks and chargers to keep you going.",img:OR+"NG/product/2024/08/14/OPB-727SQ.png"},
{c:"Wearables",t:"Wearables",d:"Track your fitness and health with smart watches.",img:OR+"KE/product/2025/05/23/oraimo-watch-muse-OSW-831N-4.png"},
{c:"Home appliances",t:"Home appliances",d:"Air fryers, fans, kettles and more for your home.",img:OR+"NG/product/2024/05/23/oraimo-air-fryer.png"},
{c:"Personal care",t:"Personal care",d:"Clippers, trimmers and hair dryers for home grooming.",img:OR+"GH/product/2025/07/14/oraimo-Hair-Clipper-EasyCut-OCL-230-0.png"}
];
let si=0,timer=null;
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
function slide(){let s=SL[si];const s0=s,el=$("slides");
if(s.img==="@banner"){if(window.BANNER)s={...s0,img:window.BANNER};else{loadScript("banner.js").then(()=>{if(SL[si]===s0)slide()}).catch(()=>{});s={...s0,banner:false,img:""}}}
const scene=!s.banner&&SCENES[s.c];
el.className="slides "+(s.banner?"has-img":scene?"has-scene":"has-pic");
if(s.banner)el.style.setProperty("--img",`url("${s.img}")`);else el.style.removeProperty("--img");
if(scene)el.style.setProperty("--scene",`url("${scene}")`);else el.style.removeProperty("--scene");
el.innerHTML=`<div class="stext"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><a class="btn" href="#shop" data-c="${esc(s.c)}">Shop ${esc(s.t.toLowerCase())}</a></div>${s.banner?"":`<div class="spic">${s.img?`<img ${imgAttrs(s.img,900)} alt="${esc(s.t)}" loading="lazy">`:`<div class="art" aria-hidden="true">${iconFor(s.c)}</div>`}</div>`}<div class="pn"><button data-s="-1" aria-label="Previous slide">Previous</button><span class="dots">${SL.map((x,i)=>`<button class="dot" data-i="${i}" aria-label="Slide ${i+1}: ${esc(x.t)}" aria-current="${i===si}"></button>`).join("")}</span><button data-s="1" aria-label="Next slide">Next</button></div>`;
const im=el.querySelector(".spic img");if(im)im.addEventListener("error",()=>{if(im.dataset.o&&im.src!==im.dataset.o)return;el.querySelector(".spic").innerHTML=`<div class="art" aria-hidden="true">${iconFor(s.c)}</div>`})}
function stop(){clearInterval(timer);timer=null;$("slides").setAttribute("aria-live","polite")}
function play(){stop();if(reduceMotion||document.hidden)return;$("slides").setAttribute("aria-live","off");timer=setInterval(()=>{si=(si+1)%SL.length;slide()},5500)}
$("slides").onclick=e=>{const b=e.target.closest("[data-s],[data-i],[data-c]");if(!b)return;
if(b.dataset.c){cat=b.dataset.c;brand="All";maxp=0;chips();grid();return}
si=b.dataset.i!==undefined?+b.dataset.i:(si+ +b.dataset.s+SL.length)%SL.length;slide();
const f=$("slides").querySelector(b.dataset.i!==undefined?`[data-i="${si}"]`:`[data-s="${b.dataset.s}"]`);if(f)f.focus()};
$("slides").addEventListener("mouseenter",stop);$("slides").addEventListener("mouseleave",play);
$("slides").addEventListener("focusin",stop);$("slides").addEventListener("focusout",play);
document.addEventListener("visibilitychange",()=>document.hidden?stop():play());
const PG={support:["Support","Questions about an order, pick-up or a product? Message us on WhatsApp on 0742 433 680 or email wenggadgets@gmail.com. We are open 8:00 am to 6:00 pm."],privacy:["Privacy policy","We only use the details you send us, such as your name and order, to process your order. We do not sell your information. This text is a placeholder; replace it with your final policy."],terms:["Terms &amp; conditions","Prices are indicative and confirmed on WhatsApp before payment. Orders are collected at itel Home Gulu, opposite Gulu Main Market. This text is a placeholder; replace it with your final terms."]};

/* ---------- best selling and most popular ---------- */
const CART_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg>';
const CHECK_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function rankOf(kind){const m=rank[kind],f=x=>+!!x.featured;return P.filter(p=>p.stock).sort((a,b)=>(m.get(b.id)||0)-(m.get(a.id)||0)||f(b)-f(a)||a.id-b.id).slice(0,10)}
const pcard=(p,kind)=>{const n=rank[kind].get(p.id)||0,tag=n>0?(kind==="best"?"Best seller":"Popular"):p.featured?"Featured":"";
return `<article class="pcard" data-open="${p.id}">${tag?`<span class="tag">${tag}</span>`:""}${heart(p.id)}${art(p)}<h3><button class="pname" data-open="${p.id}">${esc(p.name)}</button></h3><div class="foot"><div class="price">${fmt(p.price)}</div><button class="cartbtn" data-add="${p.id}" data-icon="1" aria-label="Add ${esc(p.name)} to bag">${CART_SVG}</button></div></article>`};
function railBtns(){const el=$("rail");$("rprev").disabled=el.scrollLeft<4;$("rnext").disabled=el.scrollLeft+el.clientWidth>=el.scrollWidth-4}
function railView(){const el=$("rail"),x=el.scrollLeft;el.innerHTML=rankOf(rkind).map(p=>pcard(p,rkind)).join("")||"<p>No products yet.</p>";el.scrollLeft=x;railBtns();heroVisual()}
async function refreshRank(){try{rank=await API.rankings();railView()}catch(e){}}
bindCards($("rail"));
$("rail").addEventListener("scroll",railBtns,{passive:true});
$("rprev").onclick=()=>$("rail").scrollBy({left:-$("rail").clientWidth*.8,behavior:"smooth"});
$("rnext").onclick=()=>$("rail").scrollBy({left:$("rail").clientWidth*.8,behavior:"smooth"});
$("pchips").onclick=e=>{const k=e.target.dataset.k;if(!k)return;rkind=k;[...$("pchips").children].forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.k===k)));$("rail").scrollLeft=0;railView()};
addEventListener("resize",railBtns);

/* ---------- account ---------- */
const demoNote=()=>LIVE?"":'<p class="note">Demo mode: accounts, orders and product edits are saved only in this browser until Supabase is connected.</p>';
function navUser(){$("acct").textContent=user?user.name.split(" ")[0]:"Sign in";$("n-admin").hidden=!(user&&user.role==="admin")}
function authVisual(){const pick=[],seen=new Set();
for(const p of rankOf("best")){if(hasPic(p)&&!seen.has(p.cat)){pick.push(p);seen.add(p.cat)}if(pick.length===3)break}
const cards=pick.map((p,i)=>`<div class="avc a${i}" data-c="${esc(p.cat)}"><div class="avi"><img ${imgAttrs(p.img,300)} alt="" loading="lazy"></div><b>${esc(p.name)}</b><span>${fmt(p.price)}</span></div>`);
const extra=[...new Set(P.map(p=>p.cat))].filter(c=>!seen.has(c));
while(cards.length<3&&extra.length){const c=extra.shift(),i=cards.length;cards.push(`<div class="avc a${i}" data-c="${esc(c)}"><div class="avi"><div class="art" aria-hidden="true">${iconFor(c)}</div></div><b>${esc(c)}</b><span>Shop now</span></div>`)}
return cards.join("")}
function acctView(){const el=$("account");el.className="wrap page"+(user?"":" split");
if(user){el.innerHTML=acctNav("account")+`<h2>Hi, ${esc(user.name)}</h2><p>${esc(user.email)}${user.role==="admin"?" · Admin":""}</p><div class="tiles"><a class="tile" href="#orders"><h3>Orders</h3><p>Track current orders and see previous ones</p></a><a class="tile" href="#saved"><h3>Saved items</h3><p>${saved.size} saved for later</p></a>${user.role==="admin"?'<a class="tile" href="#admin"><h3>Admin</h3><p>Orders and products</p></a>':""}</div><p><button class="btn ghost" id="so">Sign out</button></p>${demoNote()}`;$("so").onclick=async()=>{await API.signOut();mode="in";notice="";await afterAuth();navUser();renderShop();route()};return}
const up=mode==="up";
const I=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const pts=[[I('<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>'),"Track every order","See current and past orders in one place."],[I('<path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/>'),"Save your favourites","Tap the heart and come back to it later."],[I('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),"Collect in Gulu","Opposite Gulu Main Market. Check it in person."]];
el.innerHTML=`<div class="auth"><aside class="auth-vis"><div><span class="eyebrow">Weng Gadgets</span><h2>Your gadgets, your account.</h2><p>Sign in to track orders, save favourites and check out faster.</p></div><ul class="av-points">${pts.map(p=>`<li><span class="ic">${p[0]}</span><div><b>${p[1]}</b><span>${p[2]}</span></div></li>`).join("")}</ul><div class="av-cards">${authVisual()}</div></aside>
<div class="auth-form"><h2 class="auth-h">${up?"Create your account":"Welcome back"}</h2><p class="auth-sub">${up?"It takes less than a minute.":"Sign in to see your orders and saved items."}</p>
<div class="seg" role="tablist" aria-label="Sign in or create account"><button type="button" role="tab" aria-selected="${!up}" data-m="in">Sign in</button><button type="button" role="tab" aria-selected="${up}" data-m="up">Create account</button></div>
${notice?`<div class="auth-note" role="status">${I('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.01"/>')}<span>${esc(notice)}</span></div>`:""}
<form id="af" class="af2">${up?'<label>Full name<input name="name" placeholder="Your full name" autocomplete="name" required></label>':""}<label>Email<input name="email" type="email" placeholder="you@example.com" autocomplete="email" required></label><label>Password<span class="pw"><input name="pw" type="password" placeholder="At least 6 characters" minlength="6" autocomplete="${up?"new-password":"current-password"}" required><button type="button" class="pwt" aria-label="Show password">Show</button></span></label><button class="btn wide" type="submit">${up?"Create account":"Sign in"}</button></form>
<p id="aerr" role="alert" style="color:var(--brand);margin:6px 0 0"></p>
<p class="auth-alt"><button class="link" id="sw">${up?"Have an account? Sign in":"New here? Create an account"}</button></p>
${up?'<p class="auth-fine">By creating an account you agree to our <a class="link" href="#terms">Terms</a> and <a class="link" href="#privacy">Privacy policy</a>.</p>':""}${demoNote()}</div></div>`;
el.querySelectorAll("[data-m]").forEach(t=>t.onclick=()=>{const m=t.dataset.m;if(m!==(up?"up":"in")){mode=m;notice="";acctView()}});
const pwt=el.querySelector(".pwt");pwt.onclick=()=>{const i=el.querySelector('input[name="pw"]'),show=i.type==="password";i.type=show?"text":"password";pwt.textContent=show?"Hide":"Show";pwt.setAttribute("aria-label",show?"Hide password":"Show password")};
$("sw").onclick=()=>{mode=up?"in":"up";notice="";acctView()};
$("af").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);try{if(up)await API.signUp(f.get("name").trim(),f.get("email").trim(),f.get("pw"));else await API.signIn(f.get("email").trim(),f.get("pw"));notice="";await afterAuth();if(pendingSave!==null){try{await API.savedToggle(pendingSave,true);saved.add(pendingSave)}catch(e){}pendingSave=null;refreshRank()}navUser();renderShop();const to=back||(Object.keys(cart).length?"shop":"orders");back="";mode="in";location.hash=to;route()}catch(x){$("aerr").textContent=x.message}}}

/* ---------- orders ---------- */
const ordCard=(o,admin)=>{const i=STATUS.indexOf(o.status),items=(o.items||[]).map(x=>`${x.qty} × ${esc(x.name)}`).join(", ");
const track=o.status==="Cancelled"?'<p style="margin:0">This order was cancelled.</p>':`<ul class="steps">${STATUS.map((x,k)=>`<li class="${k<=i?"on":""}">${x}</li>`).join("")}</ul>`;
const sel=admin?`<select data-no="${o.order_no}" aria-label="Order status">${[...STATUS,"Cancelled"].map(x=>`<option${x===o.status?" selected":""}>${x}</option>`).join("")}</select>`:"";
return `<article class="ord"><div class="oh"><b>Order #${o.order_no}${admin?" · "+esc(o.customer_name):""}</b><span>${new Date(o.created_at).toLocaleDateString("en-UG",{day:"numeric",month:"short",year:"numeric"})}</span></div>${admin?sel:track}<div style="font-size:14px;color:var(--mute)">${items}</div><div class="oh"><span>Total</span><b>${fmt(o.total_ugx)}</b></div></article>`};
const finished=o=>o.status==="Collected"||o.status==="Cancelled";
async function ordersView(){const el=$("ordersv");
if(!user){el.innerHTML='<h2>My orders</h2><p>Sign in to see and track your orders.</p><a class="btn" href="#account">Sign in</a>';return}
el.innerHTML=acctNav("orders")+"<h2>My orders</h2><p>Loading…</p>";
try{const os=await API.orders(false),cur=os.filter(o=>!finished(o)),prev=os.filter(finished);
el.innerHTML=acctNav("orders")+"<h2>My orders</h2>"+(os.length?`<h3 class="osec">Current orders <span>${cur.length}</span></h3>`+(cur.length?cur.map(o=>ordCard(o,false)).join(""):'<p class="empty">No current orders.</p>')+`<h3 class="osec">Previous orders <span>${prev.length}</span></h3>`+(prev.length?prev.map(o=>ordCard(o,false)).join(""):'<p class="empty">No previous orders yet.</p>'):'<p>No orders yet.</p><a class="btn" href="#shop">Start shopping</a>')}catch(e){el.innerHTML=acctNav("orders")+"<h2>My orders</h2><p>Could not load orders: "+esc(e.message)+"</p>"}}

/* ---------- admin ---------- */
async function adminView(){const el=$("adminv");
if(!user||user.role!=="admin"){el.innerHTML='<h2>Admin</h2><p>This page is for the shop admin. Sign in with the admin account.</p><a class="btn" href="#account">Sign in</a>';return}
const tabs=`<div class="chips" role="group" aria-label="Admin sections">${[["orders","Orders"],["products","Products"]].map(t=>`<button class="chip" aria-pressed="${atab===t[0]}" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>`;
el.innerHTML="<h2>Admin</h2>"+tabs+"<p>Loading…</p>";
let body="";
try{
if(atab==="orders"){const os=await API.orders(true);const c=x=>os.filter(o=>o.status===x).length;
body=`<div class="stats"><div><b>${os.length}</b>All</div>${STATUS.map(x=>`<div><b>${c(x)}</b>${x}</div>`).join("")}</div>`+(os.length?os.map(o=>ordCard(o,true)).join(""):"<p>No orders yet.</p>")}
else body=`<p><button class="btn" id="padd">Add product</button></p>`+(P.length?P.map(p=>`<div class="row"><div><b>${esc(p.name)}</b><div class="note" style="margin:0">${esc(p.cat)} · ${fmt(p.price)}${p.stock?"":" · Out of stock"}${p.featured?" · Best seller pick":""}${p.images.length>1?" · "+p.images.length+" pictures":""}</div></div><div class="rowbtns"><button class="btn ghost" data-edit="${p.id}">Edit</button><button class="btn ghost danger" data-del="${p.id}" aria-label="Delete ${esc(p.name)}">Delete</button></div></div>`).join(""):"<p>No products yet.</p>")}
catch(e){body="<p>Could not load: "+esc(e.message)+"</p>"}
el.innerHTML="<h2>Admin</h2>"+tabs+body+demoNote();
el.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{atab=b.dataset.tab;adminView()});
el.querySelectorAll("select").forEach(sl=>sl.onchange=async()=>{try{await API.setStatus(+sl.dataset.no,sl.value);adminView()}catch(e){alert("Could not update: "+e.message)}});
el.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editor(+b.dataset.edit));
el.querySelectorAll("[data-del]").forEach(b=>b.onclick=async()=>{const p=byId(+b.dataset.del);if(!p||!confirm('Delete "'+p.name+'"? This cannot be undone.'))return;b.disabled=true;try{await API.deleteProduct(p.id);P=await API.products();renderShop();adminView()}catch(x){alert("Could not delete: "+x.message);b.disabled=false}});
const pa=$("padd");if(pa)pa.onclick=()=>editor(null)}
let editImgs=[],upBusy=false;
const msg=t=>{$("pupmsg").textContent=t};
function imgsUI(){$("imgs").innerHTML=editImgs.length?editImgs.map((u,i)=>`<div class="thumb">${okImg(u)?`<img src="${esc(u)}" alt="Picture ${i+1}">`:""}${i===0?'<span class="badge">Main</span>':""}<button type="button" class="rm" data-rm="${i}" aria-label="Remove picture ${i+1}">×</button><div class="tb"><button type="button" class="mini" data-mv="${i}:-1" aria-label="Move picture ${i+1} earlier"${i===0?" disabled":""}>←</button><button type="button" class="mini" data-mv="${i}:1" aria-label="Move picture ${i+1} later"${i===editImgs.length-1?" disabled":""}>→</button></div></div>`).join(""):'<p class="note" style="margin:0">No pictures yet. The first picture is the main one.</p>'}
$("imgs").onclick=e=>{const r=e.target.closest("[data-rm]");if(r){editImgs.splice(+r.dataset.rm,1);imgsUI();return}const m=e.target.closest("[data-mv]");if(m){const[i,d]=m.dataset.mv.split(":").map(Number),j=i+d;if(j>=0&&j<editImgs.length){[editImgs[i],editImgs[j]]=[editImgs[j],editImgs[i]];imgsUI()}}};
$("pupbtn").onclick=()=>$("pfile").click();
$("pfile").onchange=async e=>{const files=[...e.target.files];e.target.value="";if(!files.length)return;
const room=MAXIMG-editImgs.length;if(room<=0){msg("You can add up to "+MAXIMG+" pictures.");return}
const list=files.slice(0,room);upBusy=true;let n=0;
try{for(const f of list){msg("Preparing picture "+(++n)+" of "+list.length+"…");editImgs.push(await API.uploadImage(f));imgsUI()}msg(files.length>room?"Added "+room+". The limit is "+MAXIMG+" pictures.":"Added "+list.length+(list.length===1?" picture.":" pictures."))}
catch(x){msg(x.message)}
upBusy=false};
$("paddlink").onclick=()=>{const u=$("plink").value.trim();if(!safeUrl(u)){msg("Paste a link that starts with https://");return}if(editImgs.length>=MAXIMG){msg("You can add up to "+MAXIMG+" pictures.");return}editImgs.push(u);$("plink").value="";imgsUI();msg("")};
function editor(id){const p=id?byId(id):{cat:"",name:"",price:"",desc:"",img:"",images:[],stock:true,featured:false};if(!p)return;editId=id;
const E=$("pef").elements;E.pname.value=p.name;E.pcat.value=p.cat;E.pprice.value=p.price;E.pdesc.value=p.desc;editImgs=[...(p.images||[])];imgsUI();msg("");E.pstock.checked=p.stock;E.pfeat.checked=!!p.featured;
$("cats").innerHTML=[...new Set([...Object.keys(ICON).filter(k=>k!=="Other"),...P.map(x=>x.cat)])].map(c=>`<option value="${esc(c)}">`).join("");
$("pet").textContent=id?"Edit product":"Add product";$("pedel").hidden=!id;$("peerr").textContent="";$("pe").showModal()}
$("pef").onsubmit=async e=>{e.preventDefault();if(upBusy){$("peerr").textContent="Wait for the pictures to finish uploading.";return}const E=e.target.elements;
const p={id:editId,cat:E.pcat.value.trim(),name:E.pname.value.trim(),price:Math.round(+E.pprice.value),desc:E.pdesc.value.trim(),images:editImgs.slice(),img:editImgs[0]||"",stock:E.pstock.checked,featured:E.pfeat.checked};
try{await API.saveProduct(p);$("pe").close();P=await API.products();renderShop();adminView()}catch(x){$("peerr").textContent=x.message}};
$("pedel").onclick=async()=>{if(!confirm("Delete this product? This cannot be undone."))return;try{await API.deleteProduct(editId);$("pe").close();P=await API.products();renderShop();adminView()}catch(x){$("peerr").textContent=x.message}};
$("pecancel").onclick=()=>$("pe").close();

/* ---------- checkout ---------- */
$("place").onclick=async()=>{const ids=Object.keys(cart);if(!ids.length)return;
if(!user){$("dlg").close();notice="Sign in or create an account to place your order.";location.hash="account";route();return}
$("place").disabled=true;
try{const o=await API.place(ids.map(i=>({id:+i,qty:cart[i]})));cart={};bag();refreshRank();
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
/* ---------- gentle motion (CSS does the work; this only reveals things as they scroll into view) ---------- */
const canAnimate=document.documentElement.classList.contains("js");
const io=canAnimate?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);settle(e.target)}}),{rootMargin:"0px 0px -6% 0px",threshold:.04}):null;
function settle(el){el.classList.add("in");setTimeout(()=>{el.classList.remove("reveal","in");el.style.removeProperty("--d")},900)}
const REVEAL=".card:not(.sk),.btile,.tile,.ord,.abt-sec,.abt-hero,.rail-sec,.bcard,.help,.help2,.pick,.slides";
function autoReveal(animateVisible){if(!canAnimate)return;const seen=new Map();
document.querySelectorAll(REVEAL).forEach(el=>{if(el.dataset.rv||!el.getClientRects().length)return;
if(el.closest(".abt-sec")&&!el.matches(".abt-sec"))return;
el.dataset.rv="1";const r=el.getBoundingClientRect(),vis=r.top<innerHeight*.94&&r.bottom>0;
if(vis&&!animateVisible)return;
const k=el.parentElement,i=seen.get(k)||0;seen.set(k,i+1);el.style.setProperty("--d",Math.min(i*60,360)+"ms");
el.classList.add("reveal");io.observe(el)})}
let firstRoute=true;
try{history.scrollRestoration="manual"}catch(e){}
const SCROLL_KEY="wg_scroll";
function saveScroll(){try{sessionStorage.setItem(SCROLL_KEY,JSON.stringify({h:location.hash,y:Math.round(scrollY)}))}catch(e){}}
function savedScroll(){try{const s=JSON.parse(sessionStorage.getItem(SCROLL_KEY)||"null");return s&&s.h===location.hash?s.y:null}catch(e){return null}}
let scrollTimer=null;
addEventListener("scroll",()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(saveScroll,150)},{passive:true});
addEventListener("pagehide",saveScroll);
document.addEventListener("visibilitychange",()=>{if(document.hidden)saveScroll()});
async function route(keep){const h=location.hash.slice(1)||"home";
const V={shop:"shop",saved:"saved",about:"about",account:"account",orders:"orders",admin:"admin"};const pm=/^product-(\d+)$/.exec(h);const v=pm?"product":V[h]||(PG[h]?"page":"home");
document.title="Weng Gadgets — itel Home Gulu";document.documentElement.dataset.v=v;
["home","shop","product","saved","about","account","orders","admin","page"].forEach(x=>$("v-"+x).hidden=x!==v);
if(!keep&&!firstRoute&&!(v==="home"&&h!=="home"))scrollTo({top:0,behavior:"instant"});
const vEl=$("v-"+v);if(!keep&&!firstRoute){vEl.classList.remove("enter");void vEl.offsetWidth;vEl.classList.add("enter");setTimeout(()=>vEl.classList.remove("enter"),500)}
if(v==="page")$("page").innerHTML=`<h2>${PG[h][0]}</h2><p>${PG[h][1]}</p><a class="btn" href="${hi}">Message us on WhatsApp</a>`;
if(v==="shop"){chips();grid()}if(v==="about")aboutCats();if(v==="product")productView(+pm[1]);if(v==="saved")savedView();if(v==="account")acctView();if(v==="orders")await ordersView();if(v==="admin")await adminView();
autoReveal(!keep&&!firstRoute);if(keep)return;if(firstRoute){firstRoute=false;const y=savedScroll();if(y!==null){scrollTo({top:y,behavior:"instant"});return}}
const el=v==="home"&&h!=="home"&&document.getElementById(h);el?el.scrollIntoView():scrollTo({top:0,behavior:"instant"})}
addEventListener("hashchange",()=>route());
slide();play();bag();
(async()=>{
const needsAuth=/^(account|orders|admin|saved)$/.test(location.hash.slice(1));
let drawn=false,prodDone=false,authDone=false;
const cached=API.cachedProducts();if(cached)P=cached;
const tryDraw=()=>{if(drawn){navUser();renderShop();route(true);return}if(!(P.length||prodDone)||(needsAuth&&!authDone))return;drawn=true;navUser();renderShop();route()};
const prodP=API.products().then(l=>{prodDone=true;prodErr="";const changed=JSON.stringify(l)!==JSON.stringify(P);P=l;if(changed||!drawn)tryDraw()}).catch(e=>{prodDone=true;if(!P.length)prodErr=e.message;if(!drawn)tryDraw()});
const authP=API.initAll().catch(()=>{}).then(()=>{authDone=true;tryDraw()});
const rankP=API.rankings().then(r=>{rank=r;railView()}).catch(()=>{});
if(cached)tryDraw();
await Promise.all([prodP,authP,rankP]);
})();

// warm up quietly a few seconds after the page is ready, so it never competes with the first load
setTimeout(()=>idle(()=>{loadScript("banner.js").catch(()=>{});if(LIVE)S().catch(()=>{})},6000),3500);
