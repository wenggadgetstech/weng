const NUM="256742433680";
const ICON={
Phones:'<svg viewBox="0 0 48 48"><rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 8h6"/></svg>',
Tablets:'<svg viewBox="0 0 48 48"><rect x="6" y="9" width="36" height="30" rx="4"/><circle cx="40" cy="24" r=".6"/></svg>',
Audio:'<svg viewBox="0 0 48 48"><path d="M8 28v-4a16 16 0 0 1 32 0v4"/><rect x="6" y="28" width="8" height="12" rx="3"/><rect x="34" y="28" width="8" height="12" rx="3"/></svg>',
Power:'<svg viewBox="0 0 48 48"><rect x="12" y="6" width="24" height="36" rx="5"/><path d="M26 16l-5 9h6l-5 9"/></svg>',
Watches:'<svg viewBox="0 0 48 48"><rect x="14" y="12" width="20" height="24" rx="6"/><path d="M18 12l2-8h8l2 8M18 36l2 8h8l2-8"/></svg>',
Home:'<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="26" rx="3"/><path d="M18 40h12M24 34v6"/></svg>',
Care:'<svg viewBox="0 0 48 48"><path d="M8 18h22a6 6 0 0 1 0 12H8z"/><path d="M30 24h10M14 30v10"/></svg>'};
const P=[
["Phones","itel A300+",520000],["Phones","itel Power 80",780000],["Phones","itel CITY 200s",650000],["Phones","itel S25 Ultra",1150000],["Phones","itel A100C",420000],["Phones","itel A50",330000],
["Tablets","VistaTab 32",780000],["Tablets","VistaTab 11",520000],["Tablets","VistaTab 30 Pro",680000],
["Audio","BudsFit 5",95000],["Audio","BudsNeo 3",75000],["Audio","BudsAir 5",85000],["Audio","N65 Neckband",45000],["Audio","T1 Neo",55000],
["Power","Tank 70 Power Bank",150000],["Power","PowerPulse Turbo 27",120000],["Power","PowerEasy I 10000 Nano",65000],["Power","65W GaN Charger",95000],["Power","CableFlow 3A Pro",25000],
["Watches","Smart Watch Fit O20 Ultra",160000],["Watches","Smart Watch Storm Ultra",190000],["Watches","Smart Watch 1",120000],
["Home","Air Fryer 5L",380000],["Home","Blender M1",160000],["Home","Electric Kettle 1A",90000],["Home","Standing Fan 16 Inch",220000],["Home","QLED 4K TV G Series",1900000],["Home","EcoChill Air Conditioner 12000 BTU/h",1650000],
["Care","Hair Clipper Classic 5",85000],["Care","Hair Dryer Premium",110000]
].map((p,i)=>({id:i,cat:p[0],name:p[1],price:p[2]}));
const fmt=n=>"UGX "+n.toLocaleString("en-UG");
let cat="All",cart={};
const $=id=>document.getElementById(id);
function chips(){const cs=["All",...new Set(P.map(p=>p.cat))];$("chips").innerHTML=cs.map(c=>`<button class="chip" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`).join("")}
function grid(){$("grid").innerHTML=P.filter(p=>cat==="All"||p.cat===cat).map(p=>`<article class="card"><div class="art" aria-hidden="true">${ICON[p.cat]}</div><div class="cat">${p.cat}</div><h3>${p.name}</h3><div class="price">${fmt(p.price)}</div><button class="add" data-id="${p.id}">Add to bag</button></article>`).join("")}
function bag(){
const ids=Object.keys(cart),n=ids.reduce((s,i)=>s+cart[i],0),t=ids.reduce((s,i)=>s+cart[i]*P[i].price,0);
$("count").textContent=n;$("total").textContent=fmt(t);
$("items").innerHTML=ids.length?ids.map(i=>`<div class="row"><div><div>${P[i].name}</div><div class="qty"><button data-d="-1" data-id="${i}" aria-label="Remove one">−</button>${cart[i]}<button data-d="1" data-id="${i}" aria-label="Add one">+</button></div></div><div>${fmt(cart[i]*P[i].price)}</div></div>`).join(""):'<p class="empty">Your bag is empty. Add something from the shop.</p>';
}
const hi=`https://wa.me/${NUM}?text=${encodeURIComponent("Hello Weng Gadgets, I have a question.")}`;
$("wa2").href=hi;$("wa3").href=hi;
$("chips").onclick=e=>{const c=e.target.dataset.c;if(c){cat=c;chips();grid()}};
$("grid").onclick=e=>{const id=e.target.dataset.id;if(id!==undefined){cart[id]=(cart[id]||0)+1;bag();e.target.textContent="Added";setTimeout(()=>e.target.textContent="Add to bag",900)}};
$("items").onclick=e=>{const i=e.target.dataset.id;if(i===undefined)return;cart[i]+=+e.target.dataset.d;if(cart[i]<1)delete cart[i];bag()};
$("open").onclick=()=>$("dlg").showModal();$("close").onclick=()=>$("dlg").close();
$("dlg").onclick=e=>{if(e.target===$("dlg"))$("dlg").close()};
const CN={Phones:"Phones",Tablets:"Tablets",Audio:"Audio",Power:"Power",Watches:"Wearables",Home:"Home appliances",Care:"Personal care"};
$("tiles").innerHTML=Object.keys(CN).map(c=>{const n=P.filter(p=>p.cat===c).length;return `<a class="tile" href="#shop" data-c="${c}"><div class="art" aria-hidden="true">${ICON[c]}</div><h3>${CN[c]}</h3><p>${n} products</p></a>`}).join("");
$("tiles").onclick=e=>{const t=e.target.closest(".tile");if(t){cat=t.dataset.c;chips();grid()}};
const SL=[["Phones","Smartphones","Stay connected with cutting-edge smartphones."],["Watches","Wearable tech","Track your fitness and health with smart wearables."]];let si=0;
function slide(){const[c,t,d]=SL[si];$("slides").innerHTML=`<div class="art" aria-hidden="true">${ICON[c]}</div><h3>${t}</h3><p>${d}</p><a class="btn" href="#shop" data-c="${c}">Shop ${t.toLowerCase()}</a><div class="pn"><button data-s="-1">Previous</button><button data-s="1">Next</button></div>`}
$("slides").onclick=e=>{const d=e.target.dataset.s,c=e.target.dataset.c;if(d){si=(si+ +d+SL.length)%SL.length;slide()}if(c){cat=c;chips();grid()}};
document.querySelectorAll(".hero .btn,.pick+.btn").forEach(()=>{});
const PG={support:["Support","Questions about an order, pick-up or a product? Message us on WhatsApp on 0742 433 680 or email wenggadgets@gmail.com. We are open 8:00 am to 6:00 pm."],privacy:["Privacy policy","We only use the details you send us, such as your name and order, to process your order. We do not sell your information. This text is a placeholder; replace it with your final policy."],terms:["Terms &amp; conditions","Prices are indicative and confirmed on WhatsApp before payment. Orders are collected at itel Home Gulu, opposite Gulu Main Market. This text is a placeholder; replace it with your final terms."]};
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LIVE=!!(SUPABASE_URL&&SUPABASE_KEY&&window.supabase);
const sb=LIVE?supabase.createClient(SUPABASE_URL,SUPABASE_KEY):null;
const LS={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let user=null,notice="",mode="in";
const STATUS=["Received","Confirmed","Ready for pick-up","Collected"];
const API={
async init(){if(LIVE){const{data}=await sb.auth.getSession();if(data.session)await API.load(data.session.user)}else user=LS.get("wg_session",null)},
async load(u){const{data}=await sb.from("profiles").select("name,role").eq("id",u.id).single();user={id:u.id,email:u.email,name:(data&&data.name)||u.email,role:(data&&data.role)||"customer"}},
demo(email,pw){const all=[{id:"admin",name:"Admin (demo)",email:"admin@demo.test",pw:"admin123",role:"admin"},...LS.get("wg_users",[])];const u=all.find(x=>x.email===email&&x.pw===pw);if(!u)throw new Error("Wrong email or password.");user={id:u.id,email:u.email,name:u.name,role:u.role};LS.set("wg_session",user)},
async signUp(name,email,pw){if(LIVE){const{data,error}=await sb.auth.signUp({email,password:pw,options:{data:{name}}});if(error)throw error;if(!data.session)throw new Error("Check your email to confirm your account, then sign in.");await API.load(data.user)}else{const us=LS.get("wg_users",[]);if(us.some(x=>x.email===email))throw new Error("An account with this email already exists.");us.push({id:"u"+Date.now(),name,email,pw,role:"customer"});LS.set("wg_users",us);API.demo(email,pw)}},
async signIn(email,pw){if(LIVE){const{data,error}=await sb.auth.signInWithPassword({email,password:pw});if(error)throw error;await API.load(data.user)}else API.demo(email,pw)},
async signOut(){if(LIVE)await sb.auth.signOut();LS.set("wg_session",null);user=null},
async place(items,total){const o={customer_name:user.name,items,total_ugx:total};if(LIVE){const{data,error}=await sb.from("orders").insert({...o,user_id:user.id}).select().single();if(error)throw error;return data}const os=LS.get("wg_orders",[]);const r={...o,user_id:user.id,order_no:1001+os.length,status:"Received",created_at:new Date().toISOString()};os.push(r);LS.set("wg_orders",os);return r},
async orders(all){if(LIVE){let q=sb.from("orders").select("*").order("created_at",{ascending:false});if(!all)q=q.eq("user_id",user.id);const{data,error}=await q;if(error)throw error;return data}return LS.get("wg_orders",[]).filter(o=>all||o.user_id===user.id).reverse()},
async setStatus(no,st){if(LIVE){const{error}=await sb.from("orders").update({status:st}).eq("order_no",no);if(error)throw error}else{const os=LS.get("wg_orders",[]);os.forEach(x=>{if(x.order_no===no)x.status=st});LS.set("wg_orders",os)}}
};
const demoNote=()=>LIVE?"":'<p class="note">Demo mode: accounts and orders are saved only in this browser until Supabase is connected.</p>';
function navUser(){$("acct").textContent=user?user.name.split(" ")[0]:"Sign in";$("n-orders").hidden=!user;$("n-admin").hidden=!(user&&user.role==="admin")}
function acctView(){const el=$("account");
if(user){el.innerHTML=`<h2>Hi, ${esc(user.name)}</h2><p>${esc(user.email)}${user.role==="admin"?" · Admin":""}</p><p><a class="btn" href="#orders">My orders</a> ${user.role==="admin"?'<a class="btn ghost" href="#admin">Admin</a> ':""}<button class="btn ghost" id="so">Sign out</button></p>${demoNote()}`;$("so").onclick=async()=>{await API.signOut();navUser();route()};return}
const up=mode==="up";
el.innerHTML=`<h2>${up?"Create account":"Sign in"}</h2>${notice?`<p>${esc(notice)}</p>`:""}<form id="af" class="af">${up?'<input name="name" placeholder="Full name" autocomplete="name" required>':""}<input name="email" type="email" placeholder="Email" autocomplete="email" required><input name="pw" type="password" placeholder="Password (6+ characters)" minlength="6" autocomplete="${up?"new-password":"current-password"}" required><button class="btn" type="submit">${up?"Create account":"Sign in"}</button></form><p id="aerr" role="alert" style="color:var(--brand)"></p><p><button class="link" id="sw">${up?"Have an account? Sign in":"New here? Create an account"}</button></p>${demoNote()}`;
$("sw").onclick=()=>{mode=up?"in":"up";notice="";acctView()};
$("af").onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);try{if(up)await API.signUp(f.get("name").trim(),f.get("email").trim(),f.get("pw"));else await API.signIn(f.get("email").trim(),f.get("pw"));notice="";navUser();location.hash=Object.keys(cart).length?"shop":"orders";route()}catch(x){$("aerr").textContent=x.message}}}
const ordCard=(o,admin)=>{const i=STATUS.indexOf(o.status),items=(o.items||[]).map(x=>`${x.qty} × ${esc(x.name)}`).join(", ");
const track=o.status==="Cancelled"?'<p style="margin:0">This order was cancelled.</p>':`<ul class="steps">${STATUS.map((x,k)=>`<li class="${k<=i?"on":""}">${x}</li>`).join("")}</ul>`;
const sel=admin?`<select data-no="${o.order_no}" aria-label="Order status">${[...STATUS,"Cancelled"].map(x=>`<option${x===o.status?" selected":""}>${x}</option>`).join("")}</select>`:"";
return `<article class="ord"><div class="oh"><b>Order #${o.order_no}${admin?" · "+esc(o.customer_name):""}</b><span>${new Date(o.created_at).toLocaleDateString("en-UG",{day:"numeric",month:"short",year:"numeric"})}</span></div>${admin?sel:track}<div style="font-size:14px;color:var(--mute)">${items}</div><div class="oh"><span>Total</span><b>${fmt(o.total_ugx)}</b></div></article>`};
async function ordersView(){const el=$("ordersv");
if(!user){el.innerHTML='<h2>My orders</h2><p>Sign in to see and track your orders.</p><a class="btn" href="#account">Sign in</a>';return}
el.innerHTML="<h2>My orders</h2><p>Loading…</p>";
try{const os=await API.orders(false);el.innerHTML="<h2>My orders</h2>"+(os.length?os.map(o=>ordCard(o,false)).join(""):'<p>No orders yet.</p><a class="btn" href="#shop">Start shopping</a>')}catch(e){el.innerHTML="<h2>My orders</h2><p>Could not load orders: "+esc(e.message)+"</p>"}}
async function adminView(){const el=$("adminv");
if(!user||user.role!=="admin"){el.innerHTML='<h2>Admin</h2><p>This page is for the shop admin. Sign in with the admin account.</p><a class="btn" href="#account">Sign in</a>';return}
el.innerHTML="<h2>Orders</h2><p>Loading…</p>";
try{const os=await API.orders(true);const c=x=>os.filter(o=>o.status===x).length;
el.innerHTML="<h2>Orders</h2>"+`<div class="stats"><div><b>${os.length}</b>All</div>${STATUS.map(x=>`<div><b>${c(x)}</b>${x}</div>`).join("")}</div>`+(os.length?os.map(o=>ordCard(o,true)).join(""):"<p>No orders yet.</p>")+demoNote();
el.querySelectorAll("select").forEach(sl=>sl.onchange=async()=>{try{await API.setStatus(+sl.dataset.no,sl.value);adminView()}catch(e){alert("Could not update: "+e.message)}})}catch(e){el.innerHTML="<h2>Orders</h2><p>Could not load orders: "+esc(e.message)+"</p>"}}
$("place").onclick=async()=>{const ids=Object.keys(cart);if(!ids.length)return;
if(!user){$("dlg").close();notice="Sign in or create an account to place your order.";location.hash="account";route();return}
const items=ids.map(i=>({name:P[i].name,qty:cart[i],price:P[i].price})),total=items.reduce((a,x)=>a+x.qty*x.price,0);
$("place").disabled=true;
try{const o=await API.place(items,total);cart={};bag();
const lines=items.map(x=>`• ${x.qty} × ${x.name} — ${fmt(x.qty*x.price)}`).join("\n");
const msg=`Hello Weng Gadgets, I placed order #${o.order_no}:\n${lines}\n\nTotal: ${fmt(total)}\nName: ${user.name}\nPick up: itel Home Gulu, opposite Gulu Main Market.`;
$("placed").innerHTML=`<p><b>Order #${o.order_no} placed.</b> Send it on WhatsApp so we can confirm quickly.</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${NUM}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a> <a class="btn ghost" href="#orders">Track order</a>`}
catch(e){$("placed").textContent="Could not place the order: "+e.message}
$("place").disabled=false};
$("placed").onclick=e=>{if(e.target.closest("a.ghost"))$("dlg").close()};
$("open").onclick=()=>{$("placed").innerHTML="";$("dlg").showModal()};
async function route(){const h=location.hash.slice(1)||"home";
const V={shop:"shop",about:"about",account:"account",orders:"orders",admin:"admin"};const v=V[h]||(PG[h]?"page":"home");
["home","shop","about","account","orders","admin","page"].forEach(x=>$("v-"+x).hidden=x!==v);
if(v==="page")$("page").innerHTML=`<h2>${PG[h][0]}</h2><p>${PG[h][1]}</p><a class="btn" href="${hi}">Message us on WhatsApp</a>`;
const el=v==="home"&&h!=="home"&&document.getElementById(h);el?el.scrollIntoView():scrollTo(0,0);
if(v==="account")acctView();if(v==="orders")await ordersView();if(v==="admin")await adminView()}
addEventListener("hashchange",route);
chips();grid();bag();slide();API.init().then(()=>{navUser();route()});
