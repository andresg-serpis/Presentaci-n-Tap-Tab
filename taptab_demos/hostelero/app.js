/* ===== DATOS DEMO (visual, sin backend) ===== */
const TABLES = [
  {n:1,state:'busy',t:'45 min'},{n:2,state:'busy',t:'12 min'},{n:3,state:'free',t:'—'},{n:4,state:'paid',t:'Pagando'},
  {n:5,state:'busy',t:'78 min'},{n:6,state:'free',t:'—'},{n:7,state:'busy',t:'23 min'},{n:8,state:'busy',t:'56 min'},
  {n:9,state:'free',t:'—'},{n:10,state:'busy',t:'31 min'},{n:11,state:'free',t:'—'},{n:12,state:'busy',t:'64 min'},
];
const RANKING = [
  {emoji:'🥘',name:'Fideuà de marisco',units:47,revenue:775.5},
  {emoji:'🍚',name:'Paella valenciana (2 pers.)',units:39,revenue:1482},
  {emoji:'🍺',name:'Caña bien tirada',units:112,revenue:392},
  {emoji:'🥩',name:'Entrecot a la brasa',units:31,revenue:744},
  {emoji:'🍤',name:'Gambas al ajillo',units:28,revenue:336},
];
let ORDERS = [
  {id:101,table:7,time:'hace 2 min',status:'nueva',items:[['Fideuà de marisco',1],['Caña bien tirada',2],['Agua mineral 50 cl',1]],amount:25.50,lang:'ES'},
  {id:102,table:12,time:'hace 6 min',status:'preparando',items:[['Paella valenciana (2 pers.)',1],['Vino de la casa (copa)',2]],amount:47.00,lang:'FR'},
  {id:103,table:4,time:'hace 9 min',status:'lista',items:[['Entrecot a la brasa',1],['Tabla de quesos valencianos',1]],amount:38.50,lang:'EN'},
  {id:104,table:2,time:'hace 14 min',status:'nueva',items:[['Gambas al ajillo',2],['Caña bien tirada',3]],amount:34.50,lang:'ES'},
  {id:105,table:5,time:'hace 21 min',status:'preparando',items:[['Arroz negro',2],['Vino de la casa (copa)',1],['Tarta de chocolate',1]],amount:53.50,lang:'CA'},
];
let REVIEWS = [
  {name:'María G.',stars:5,when:'Hoy 13:42 · Mesa 4',text:'¡La fideuà estaba espectacular y pagamos en 10 segundos sin esperar al camarero! Volveremos seguro.',isNew:true,replied:null},
  {name:'Jean-Pierre · Lyon 🇫🇷',stars:5,when:'Hoy 12:15 · Mesa 12',text:'La carta en francés me vino genial. El entrecot, de 10. Merci !',isNew:true,replied:null},
  {name:'Laura V.',stars:4,when:'Ayer 21:03 · Mesa 2',text:'Muy cómodo pedir desde el móvil con la placa NFC. Solo echo en falta más postres sin gluten.',isNew:false,replied:'¡Gracias, Laura! Añadimos 2 postres sin gluten esta semana 🙌'},
];
let MENU = [
  {emoji:'🦪',name:'Ostras de temporada',detail:'18,00 € · Recién llegadas del Delta',why:'🔥 Temporada',rec:true},
  {emoji:'🍄',name:'Setas de temporada a la brasa',detail:'15,00 € · Boletus y níscalos',why:'⭐ Calidad premium',rec:true},
  {emoji:'🥘',name:'Fideuà de marisco',detail:'16,50 € · Más vendido nº1',why:'',rec:false},
  {emoji:'🍚',name:'Paella valenciana (2 pers.)',detail:'38,00 € · 25 min de preparación',why:'',rec:false},
  {emoji:'🥩',name:'Entrecot a la brasa',detail:'24,00 € · Madurado 30 días',why:'⭐ Del chef',rec:false},
  {emoji:'🍷',name:'Vino de la casa (copa)',detail:'4,50 € · Ribera del Júcar',why:'',rec:false},
];

const $ = s => document.querySelector(s);
const fmt = n => n.toFixed(2).replace('.',',') + ' €';
let toastTimer;
function toast(msg){
  const el=$('#toast'); el.textContent=msg; el.hidden=false;
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.hidden=true,2600);
}

/* ===== NAVEGACIÓN ENTRE VISTAS ===== */
const TITLES = {
  dashboard:['Métricas del negocio','Hoy · Sábado 13 dic 2026 · Actualizado hace 2 min'],
  orders:['Comandas en vivo','Directo desde el móvil del cliente · NFC'],
  reviews:['Reseñas de clientes','Llegan al instante desde la app del comensal'],
  menu:['Mi carta y recomendaciones','Lo que marques aparecerá en la app del cliente'],
};
document.querySelectorAll('.side-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.side-btn').forEach(x=>x.classList.remove('active'));
    btn.classList.add('active');
    const v = btn.dataset.view;
    document.querySelectorAll('.view').forEach(x=>x.classList.remove('active'));
    $('#view-'+v).classList.add('active');
    $('#viewTitle').textContent = TITLES[v][0];
    $('#viewSub').textContent = TITLES[v][1];
    document.querySelector('.sidebar').classList.remove('open');
    if(v==='reviews') updateReviewBadge(false);
    if(v==='orders') updateOrderBadge(false);
  });
});
$('#menuBtn')?.addEventListener('click', ()=> $('.sidebar').classList.toggle('open'));

/* ===== DASHBOARD: MESAS ===== */
function renderTables(){
  $('#tablesGrid').innerHTML = TABLES.map(tb=>`
    <div class="table-cell ${tb.state==='free'?'':tb.state}">
      <b>Mesa ${tb.n}</b><small>${tb.state==='free'?'Libre':tb.t}</small><span class="dot"></span>
    </div>`).join('');
}

/* ===== DASHBOARD: RANKING ===== */
function renderRanking(){
  const max = Math.max(...RANKING.map(r=>r.units));
  $('#ranking').innerHTML = RANKING.map((r,i)=>`
    <li><span class="rank-num">${i+1}</span>
      <div class="rank-info"><b>${r.emoji} ${r.name}</b><small>${r.units} uds · ${fmt(r.revenue)}</small></div>
      <div class="rank-bar"><i style="width:${Math.round(r.units/max*100)}%"></i></div>
      <span class="rank-num-val">${r.units} uds</span></li>`).join('');
}

/* ===== COMANDAS ===== */
const NEXT = {nueva:['preparando','▶ A cocina'], preparando:['lista','✓ Marcar lista']};
function renderOrders(filter='all'){
  const list = ORDERS.filter(o=> filter==='all' || o.status===filter);
  $('#ordersGrid').innerHTML = list.length ? list.map(o=>`
    <article class="order-card ${o.status}" data-id="${o.id}">
      <div class="order-top"><b>Mesa ${o.table} <span class="hint">· ${o.lang}</span></b><span class="order-time">${o.time}</span></div>
      <span class="status-pill ${o.status}">${{nueva:'Nueva',preparando:'En cocina',lista:'Lista'}[o.status]}</span>
      <ul class="order-items">${o.items.map(([n,q])=>`<li><span><span class="qty">×${q}</span>${n}</span></li>`).join('')}</ul>
      <div class="order-foot"><span class="amount">${fmt(o.amount)}</span>
        ${o.status!=='lista'?`<button class="order-action">${NEXT[o.status][1]}</button>`:`<button class="order-action">✓ Servida</button>`}
      </div></article>`).join('')
    : `<p class="hint" style="padding:20px">No hay comandas en este estado.</p>`;
  document.querySelectorAll('.order-card').forEach(card=>{
    card.addEventListener('click', ()=>{
      const o = ORDERS.find(x=>x.id==card.dataset.id);
      if(!o || o.status==='lista') { if(o) toast(`Mesa ${o.table}: comanda servida ✓`); return; }
      o.status = NEXT[o.status][0];
      toast(o.status==='preparando' ? `🧑‍🍳 Mesa ${o.table} → en cocina (aviso enviado a cocina)` : `✅ Mesa ${o.table}: lista para servir`);
      renderOrders(document.querySelector('.chip.active')?.dataset.filter||'all');
      updateOrderBadge(true);
    });
  });
}
function updateOrderBadge(active){
  const n = ORDERS.filter(o=>o.status!=='lista').length;
  const b = $('#orderBadge'); b.textContent = n; b.style.display = n? 'inline-block':'none';
}
document.querySelectorAll('.chip').forEach(c=>{
  c.addEventListener('click', ()=>{
    document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));
    c.classList.add('active'); renderOrders(c.dataset.filter);
  });
});

/* ===== RESEÑAS ===== */
function renderReviews(){
  $('#reviewsFeed').innerHTML = REVIEWS.map((r,i)=>`
    <article class="review-card">
      <div class="top"><span><span class="name">${r.name}</span>${r.isNew?'<span class="new-tag">NUEVA</span>':''}</span>
      <span class="meta">${r.when}</span></div>
      <div class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
      <p>${r.text}</p>
      ${r.replied ? `<div class="reply-done">💬 Tu respuesta: ${r.replied}</div>`
        : `<form class="reply" data-i="${i}"><input placeholder="Responde al cliente… (demo)"><button>Responder</button></form>`}
    </article>`).join('');
  document.querySelectorAll('.reply').forEach(f=>{
    f.addEventListener('submit', e=>{
      e.preventDefault();
      const val = f.querySelector('input').value.trim(); if(!val) return;
      REVIEWS[+f.dataset.i].replied = val; REVIEWS[+f.dataset.i].isNew = false;
      renderReviews(); updateReviewBadge(true);
      toast('💬 Respuesta publicada · El cliente recibirá aviso');
    });
  });
}
function updateReviewBadge(active){
  const n = REVIEWS.filter(r=>r.isNew).length;
  const b = $('#reviewBadge'); b.textContent = n; b.style.display = n? 'inline-block':'none';
}
$('#reviewBooster').addEventListener('click', ()=>{
  toast('✨ Review Booster activado: tras pagar, el cliente verá “¿Nos valoras en Google?”');
});

/* ===== MENÚ / RECOMENDACIONES ===== */
function renderMenuManager(){
  $('#menuManager').innerHTML = MENU.map((m,i)=>`
    <div class="mm-row ${m.rec?'rec':''}">
      <span class="emoji">${m.emoji}</span>
      <div class="mm-info"><b>${m.name}</b><small>${m.detail}</small></div>
      ${m.why?`<span class="mm-why">${m.why}</span>`:''}
      <label class="switch" title="Mostrar como recomendación en la app del cliente">
        <input type="checkbox" data-i="${i}" ${m.rec?'checked':''}><span class="slider"></span>
      </label></div>`).join('');
  document.querySelectorAll('#menuManager input').forEach(sw=>{
    sw.addEventListener('change', ()=>{
      MENU[+sw.dataset.i].rec = sw.checked;
      renderMenuManager();
      toast(sw.checked ? `⭐ "${MENU[+sw.dataset.i].name}" aparecerá como recomendación en la app del cliente` : 'Recomendación retirada de la carta del cliente');
    });
  });
  const recs = MENU.filter(m=>m.rec);
  $('#phonePreviewReco').innerHTML = recs.length
    ? recs.map(m=>`<div class="pp-card"><b>${m.emoji} ${m.name}</b><small>${m.detail}</small>${m.why?`<span class="why">${m.why}</span>`:''}</div>`).join('')
    : `<p class="hint" style="text-align:center;padding:14px">Sin recomendaciones activas.<br>Activa el interruptor dorado ↑</p>`;
}
$('#addDishBtn').addEventListener('click', ()=>{
  const name = $('#newDishName').value.trim(); if(!name){ toast('Escribe el nombre del plato 🙂'); return; }
  const why = $('#newDishWhy').value.trim();
  MENU.unshift({emoji:'🍽️',name,detail:'Nuevo plato · precio por definir',why: why||'',rec:true});
  $('#newDishName').value=''; $('#newDishWhy').value='';
  renderMenuManager();
  toast(`⭐ "${name}" añadido y publicado como recomendación`);
});

/* ===== RANGO DE FECHAS / SIMULACIONES ===== */
$('#rangeBtn').addEventListener('click', ()=>{
  const opts = ['📅 Últimos 7 días ▾','📅 Hoy ▾','📅 Últimos 30 días ▾'];
  const cur = $('#rangeBtn').textContent;
  const next = opts[(opts.indexOf(cur)+1)%opts.length];
  $('#rangeBtn').textContent = next;
  $('#kpiRevenue').textContent = next.includes('Hoy') ? '1.860 €' : next.includes('30') ? '38.420 €' : '1.284 €';
  toast('📊 Métricas actualizadas: ' + next.replace(' ▾',''));
});

/* Demo: simula la llegada de una reseña nueva desde la app del cliente
   (también lee localStorage compartido si abres ambas demos en el mismo origen) */
setTimeout(()=>{
  REVIEWS.unshift({name:'Sofía R.',stars:5,when:'Ahora · Mesa 9',text:'¡Pagar con el móvil tocando la placa es rapidísimo! Y la fideuà, increíble.',isNew:true,replied:null});
  renderReviews(); updateReviewBadge(true);
  toast('⭐ Nueva reseña en Mesa 9 · revisa el apartado Reseñas');
}, 5000);

/* ===== INIT ===== */
renderTables(); renderRanking(); renderOrders(); renderReviews(); renderMenuManager();
updateOrderBadge(true); updateReviewBadge(true);

/* ===== CONEXIÓN CON LA APP DEL CLIENTE (localStorage, mismo sitio web) ===== */
if(location.search.includes('reset')) ['orders','menu','reviews_demo'].forEach(k=>localStorage.removeItem('taptab_'+k));
const read=k=>{ try{ return JSON.parse(localStorage.getItem('taptab_'+k)||'null'); }catch(e){ return null; } };
const write=(k,v)=>localStorage.setItem('taptab_'+k,JSON.stringify(v));
const esc=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const filterNow=()=>document.querySelector('.chip.active')?.dataset.filter||'all';
const drawOrders=renderOrders;
renderOrders=function(f){
  const saved=read('orders');
  if(saved){ saved.forEach(s=>{ const o=ORDERS.find(x=>x.id===s.id); if(o) s.status=o.status; }); write('orders',saved); }
  drawOrders(f);
};
function syncOrders(notify){
  const fresh=(read('orders')||[]).filter(s=>!ORDERS.some(o=>o.id===s.id));
  if(!fresh.length) return;
  ORDERS.unshift(...fresh.slice().reverse());
  fresh.forEach(o=>{ if(TABLES[o.table-1]) Object.assign(TABLES[o.table-1],{state:'paid',t:'Pagado'}); });
  renderTables(); renderOrders(filterNow()); updateOrderBadge(true);
  if(notify) toast('🧾 Nueva comanda de la Mesa '+fresh[0].table+' · a cocina');
}
const seen=new Set();
function syncReviews(notify){
  const fresh=(read('reviews_demo')||[]).filter(s=>!seen.has(s.at));
  if(!fresh.length) return;
  fresh.slice().reverse().forEach(s=>{ seen.add(s.at);
    REVIEWS.unshift({name:esc(s.name),stars:s.stars,when:s.stars>=4?'Ahora · Mesa '+s.table:'Ahora · Mesa '+s.table+' · 🔒 Privada',text:esc(s.text),isNew:true,replied:null}); });
  renderReviews(); updateReviewBadge(true);
  if(notify) toast('⭐ Nueva reseña de la Mesa '+fresh[0].table);
}
const savedMenu=read('menu'); if(savedMenu) MENU=savedMenu;
const drawMenu=renderMenuManager;
renderMenuManager=function(){ drawMenu(); write('menu',MENU); };
renderMenuManager(); syncOrders(false); syncReviews(false);
window.addEventListener('storage', e=>{ if(e.key==='taptab_orders') syncOrders(true); if(e.key==='taptab_reviews_demo') syncReviews(true); });
