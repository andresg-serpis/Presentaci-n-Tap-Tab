const TABLE=Math.max(1,Math.min(12,parseInt(new URLSearchParams(location.search).get('mesa'))||6));
/* ===== DATOS DEMO (visual, sin backend) ===== */
const DISHES = [
  {id:1, cat:'starters', emoji:'🥘', name_es:'Fideuà de marisco', name_en:'Seafood fideuà', name_fr:'Fideuà aux fruits de mer', name_de:'Meeresfrüchte-Fideuà', name_ca:'Fideuà de marisc', desc_es:'Con gambas, mejillones y allioli suave.', desc_en:'With prawns, mussels and soft allioli.', desc_fr:'Aux crevettes, moules et aïoli doux.', desc_de:'Mit Garnelen, Muscheln und mildem Alioli.', desc_ca:'Amb gambes, musclos i allioli suau.', price:16.50, tag:'top'},
  {id:2, cat:'starters', emoji:'🍤', name_es:'Gambas al ajillo', name_en:'Garlic prawns', name_fr:'Crevettes à l\'ail', name_de:'Knoblauchgarnelen', name_ca:'Gambes a l\'allada', desc_es:'Cazuela de barro, guindilla y perejil.', desc_en:'Clay pot, chilli and parsley.', desc_fr:'Cocotte en terre, piment et persil.', desc_de:'Tontopf, Chili und Petersilie.', desc_ca:'Casserola de fang, bitxo i julivert.', price:12.00, tag:''},
  {id:3, cat:'starters', emoji:'🧀', name_es:'Tabla de quesos valencianos', name_en:'Valencian cheese board', name_fr:'Planche de fromages valenciens', name_de:'Valencianische Käseplatte', name_ca:'Taula de formatges valencians', desc_es:'Tres quesos D.O. con membrillo y nueces.', desc_en:'Three protected-origin cheeses with quince and walnuts.', desc_fr:'Trois fromages AOP avec coing et noix.', desc_de:'Drei Herkunftskäse mit Quitte und Walnüssen.', desc_ca:'Tres formatges D.O. amb codony i nous.', price:14.50, tag:''},
  {id:4, cat:'mains', emoji:'🥩', name_es:'Entrecot a la brasa', name_en:'Charcoal entrecote', name_fr:'Entrecôte grillée', name_de:'Gegrilltes Entrecote', name_ca:'Entrecot a la brasa', desc_es:'300 g, madurado 30 días, sal en escamas.', desc_en:'300 g, 30-day aged, flaky sea salt.', desc_fr:'300 g, maturé 30 jours, sel en flakes.', desc_de:'300 g, 30 Tage gereift, Meersalzflocken.', desc_ca:'300 g, madurat 30 dies, sal en escates.', price:24.00, tag:'chef'},
  {id:5, cat:'mains', emoji:'🍚', name_es:'Paella valenciana (2 pers.)', name_en:'Valencian paella (2 ppl)', name_fr:'Paella valencienne (2 pers.)', name_de:'Valencianische Paella (2 Pers.)', name_ca:'Paella valenciana (2 pers.)', desc_es:'Pollo, conejo, garrofó y romero. 25 min.', desc_en:'Chicken, rabbit, garrofó beans and rosemary. 25 min.', desc_fr:'Poulet, lapin, haricots garrofó et romarin. 25 min.', desc_de:'Huhn, Kaninchen, Garrofó-Bohnen und Rosmarin. 25 Min.', desc_ca:'Pollastre, conill, garrofó i romaní. 25 min.', price:38.00, tag:'top'},
  {id:6, cat:'mains', emoji:'🐟', name_es:'Rodaballo al horno', name_en:'Baked turbot', name_fr:'Turbot au four', name_de:'Im Ofen gebackener Steinbutt', name_ca:'Rodaball al forn', desc_es:'Con patatas panadera y limón confitado.', desc_en:'With baker potatoes and preserved lemon.', desc_fr:'Avec pommes grenaille et citron confit.', desc_de:'Mit Kartoffeln und eingelegter Zitrone.', desc_ca:'Amb creïlles panaderes i llimona confitada.', price:26.50, tag:''},
  {id:7, cat:'mains', emoji:'🍝', name_es:'Arroz negro', name_en:'Black rice', name_fr:'Riz noir', name_de:'Schwarzer Reis', name_ca:'Arròs negre', desc_es:'Calamar, sepia y allioli de la casa.', desc_en:'Squid, cuttlefish and house allioli.', desc_fr:'Calmar, seiche et aïoli de la maison.', desc_de:'Tintenfisch, Sepia und Haus-Alioli.', desc_ca:'Calamar, sípia i allioli de la casa.', price:21.00, tag:'season'},
  {id:8, cat:'desserts', emoji:'🍮', name_es:'Crema catalana', name_en:'Catalan cream', name_fr:'Crème catalane', name_de:'Katalanische Creme', name_ca:'Crema catalana', desc_es:'Quemada al momento, toque de canela.', desc_en:'Torched à la minute, hint of cinnamon.', desc_fr:'Flambée minute, touche de cannelle.', desc_de:'Frisch flambiert, mit Zimt.', desc_ca:'Cremada al moment, toc de canyella.', price:6.50, tag:''},
  {id:9, cat:'desserts', emoji:'🍫', name_es:'Tarta de chocolate', name_en:'Chocolate cake', name_fr:'Gâteau au chocolat', name_de:'Schokoladenkuchen', name_ca:'Pastís de xocolata', desc_es:'70% cacao, con helado de vainilla.', desc_en:'70% cocoa, with vanilla ice cream.', desc_fr:'70 % cacao, glace vanille.', desc_de:'70 % Kakao, mit Vanilleeis.', desc_ca:'70 % cacau, amb gelat de vainilla.', price:7.00, tag:''},
  {id:10, cat:'drinks', emoji:'🍷', name_es:'Vino de la casa (copa)', name_en:'House wine (glass)', name_fr:'Vin de la maison (verre)', name_de:'Hauswein (Glas)', name_ca:'Hauswein (Glas)', desc_es:'Tinto Ribera del Júcar, servido frío.', desc_en:'Ribera del Júcar red, served chilled.', desc_fr:'Rouge Ribera del Júcar, servi frais.', desc_de:'Ribera del Júcar rot, gekühlt serviert.', desc_ca:'Negre Ribera del Júcar, servit fred.', price:4.50, tag:''},
  {id:11, cat:'drinks', emoji:'🍺', name_es:'Caña bien tirada', name_en:'Perfectly pulled beer', name_fr:'Pression bien tirée', name_de:'Frisch gezapftes Bier', name_ca:'Canya ben tirada', desc_es:'333 ml, a 2 °C, espuma cremosa.', desc_en:'333 ml at 2 °C, creamy foam.', desc_fr:'333 ml à 2 °C, mousse crémeuse.', desc_de:'333 ml bei 2 °C, cremiger Schaum.', desc_ca:'333 ml a 2 °C, escuma cremosa.', price:3.50, tag:'top'},
  {id:12, cat:'drinks', emoji:'🧊', name_es:'Agua mineral 50 cl', name_en:'Mineral water 50 cl', name_fr:'Eau minérale 50 cl', name_de:'Mineralwasser 50 cl', name_ca:'Aigua mineral 50 cl', desc_es:'Con o sin gas, muy fría.', desc_en:'Still or sparkling, ice cold.', desc_fr:'Plate ou gazeuse, très fraîche.', desc_de:'Still oder sprudelnd, eiskalt.', desc_ca:'Amb gas o sense, molt freda.', price:2.00, tag:''},
];

const RECO = [
  {emoji:'🦪', name_es:'Ostras de temporada', name_en:'Seasonal oysters', name_fr:'Huîtres de saison', name_de:'Saison-Austern', name_ca:'Ostres de temporada', why_es:'🔥 Recién llegadas · Temporada', why_en:'🔥 Just arrived · In season', why_fr:'🔥 Nouvel arrivage · De saison', why_de:'🔥 Frisch eingetroffen · Saison', why_ca:'🔥 Acaben d\'arribar · Temporada', desc_es:'Del Delta del Ebro, con limón y chalota.', desc_en:'From the Ebro Delta, with lemon and shallot.', desc_fr:'Du delta de l\'Èbre, citron et échalote.', desc_de:'Aus dem Ebro-Delta, mit Zitrone und Schalotte.', desc_ca:'Del Delta de l\'Ebre, amb llimona i escalunya.', price:18.00, dishId:1},
  {emoji:'🍄', name_es:'Setas de temporada a la brasa', name_en:'Grilled seasonal mushrooms', name_fr:'Champignons de saison grillés', name_de:'Gegrillte Saisonpilze', name_ca:'Bolets de temporada a la brasa', why_es:'⭐ Calidad premium · Del chef', why_en:'⭐ Premium quality · Chef\'s touch', why_fr:'⭐ Qualité premium · Du chef', why_de:'⭐ Premiumqualität · Vom Chef', why_ca:'⭐ Qualitat premium · Del xef', desc_es:'Boletus y níscalos con ajo y perejil.', desc_en:'Porcini and saffron milk caps with garlic.', desc_fr:'Cèpes et lactaires à l\'ail.', desc_de:'Steinpilze und Reizker mit Knoblauch.', desc_ca:'Bolets i rovellons amb all i julivert.', price:15.00, dishId:3},
];

let REVIEWS = [
  {name:'María G.', stars:5, text_es:'¡La fideuà estaba espectacular y pagamos en 10 segundos sin esperar al camarero!', text_en:'The fideuà was spectacular and we paid in 10 seconds without waiting!', when:'Hoy · Mesa 4'},
  {name:'Jean-Pierre · Lyon', stars:5, text_es:'La carta en francés me vino genial. El entrecot, de 10.', text_en:'Loved that the menu was in French. The entrecote: 10/10.', when:'Ayer · Mesa 12'},
  {name:'Laura V.', stars:4, text_es:'Muy cómodo pedir desde el móvil. Repetiremos.', text_en:'Ordering from the phone is so comfortable. We\'ll be back.', when:'Ayer · Mesa 2'},
];

const I18N = {
  es:{tagline:'Toca, pide y paga', table:'Mesa', restName:'Casa Brasa & Bodega · Valencia', welcome:'Buen provecho 👋', heroSub:'Pide sin esperar, paga en mesa y comparte tu experiencia. Sin descargar nada.', nfcConnected:'Conectado vía NFC · Mesa '+TABLE+'', forYou:'Recomendación del chef', season:'Temporada', all:'Todo', catStarters:'Entrantes', catMains:'Platos', catDesserts:'Postres', catDrinks:'Bebidas', reviews:'Reseñas', leaveReview:'Deja tu reseña', sendReview:'Enviar reseña →', reviewNote:'Tu reseña llegará al momento al panel del hostelero.', tagTop:'★ Más vendido', tagChef:'👨‍🍳 Del chef', tagSeason:'🌿 De temporada', viewOrder:'Ver mi pedido', yourOrder:'Tu pedido', table7Kitchen:'Mesa '+TABLE+' · directo a cocina', tip:'Propina', payNow:'Pagar ahora en mesa', payNote:'Apple Pay · Google Pay · Bizum · Tarjeta', tapTitle:'Pago en mesa', tapMsg:'Acerca de nuevo tu móvil a la placa NFC de la mesa para completar el pago de forma segura.', simulateTap:'📱 Simular acercamiento NFC', secure:'Pago seguro sin registros · Tap & Go', noPaper:'🌱 Carta sin papel', items:'platos', subtotal:'Subtotal', service:'Servicio en mesa', tipLine:'Propina', total:'Total', added:'añadido al pedido ✓', reviewOk:'¡Gracias! Tu reseña se ha enviado al local ✓', googleTitle:'¡Gracias por tu reseña!', googleMsg:'Tu reseña se ha guardado en el local. ¿Quieres publicarla también en Google Maps para que más gente descubra Casa Brasa & Bodega?', googlePublish:'⭐ Publicar en Google Maps', googleLater:'Ahora no, gracias', googleNote:'Demo: se abrirá Google Maps en una pestaña nueva', googlePublished:'¡Gracias! Ábrela en Google Maps ⭐', paidOk:(n)=>`Pago completado · ${n} · ¡Gracias por tu visita! 🎉`, tapPhone:'Acerca tu móvil al lector', menuTitles:{all:'La carta',starters:'Entrantes',mains:'Platos',desserts:'Postres',drinks:'Bebidas'}, emptyCart:'Tu pedido está vacío. Añade algo rico 🍽️'},
  en:{tagline:'Tap, order and pay', table:'Table', restName:'Casa Brasa & Bodega · Valencia', welcome:'Enjoy your meal 👋', heroSub:'Order without waiting, pay at the table and share your experience. Nothing to download.', nfcConnected:'Connected via NFC · Table '+TABLE+'', forYou:'Chef\'s recommendation', season:'In season', all:'Everything', catStarters:'Starters', catMains:'Mains', catDesserts:'Desserts', catDrinks:'Drinks', reviews:'Reviews', leaveReview:'Leave a review', sendReview:'Send review →', reviewNote:'Your review reaches the host\'s dashboard instantly.', tagTop:'★ Best seller', tagChef:'👨‍🍳 Chef\'s pick', tagSeason:'🌿 Seasonal', viewOrder:'View my order', yourOrder:'Your order', table7Kitchen:'Table '+TABLE+' · straight to kitchen', tip:'Tip', payNow:'Pay now at table', payNote:'Apple Pay · Google Pay · Bizum · Card', tapTitle:'Table payment', tapMsg:'Tap your phone again on the table\'s NFC plate to complete payment securely.', simulateTap:'📱 Simulate NFC tap', secure:'Secure payment, no sign-up · Tap & Go', noPaper:'🌱 Paperless menu', items:'items', subtotal:'Subtotal', service:'Table service', tipLine:'Tip', total:'Total', added:'added to your order ✓', reviewOk:'Thanks! Your review was sent to the venue ✓', googleTitle:'Thanks for your review!', googleMsg:'Your review has been saved at the venue. Would you also like to post it on Google Maps so more people can discover Casa Brasa & Bodega?', googlePublish:'⭐ Post on Google Maps', googleLater:'Not now, thanks', googleNote:'Demo: Google Maps will open in a new tab', googlePublished:'Thanks! Open it on Google Maps ⭐', paidOk:(n)=>`Payment completed · ${n} · Thanks for visiting! 🎉`, tapPhone:'Bring your phone to the reader', menuTitles:{all:'The menu',starters:'Starters',mains:'Mains',desserts:'Desserts',drinks:'Drinks'}, emptyCart:'Your order is empty. Add something tasty 🍽️'},
  fr:{tagline:'Touchez, commandez, payez', table:'Table', restName:'Casa Brasa & Bodega · Valence', welcome:'Bon appétit 👋', heroSub:'Commandez sans attendre, payez à table et partagez votre expérience. Rien à télécharger.', nfcConnected:'Connecté via NFC · Table '+TABLE+'', forYou:'Recommandation du chef', season:'De saison', all:'Tout', catStarters:'Entrées', catMains:'Plats', catDesserts:'Desserts', catDrinks:'Boissons', reviews:'Avis', leaveReview:'Laissez votre avis', sendReview:'Envoyer l\'avis →', reviewNote:'Votre avis arrive instantanément au panneau du restaurateur.', tagTop:'★ Meilleure vente', tagChef:'👨‍🍳 Du chef', tagSeason:'🌿 De saison', viewOrder:'Voir ma commande', yourOrder:'Votre commande', table7Kitchen:'Table '+TABLE+' · directement en cuisine', tip:'Pourboire', payNow:'Payer maintenant à table', payNote:'Apple Pay · Google Pay · Bizum · Carte', tapTitle:'Paiement à table', tapMsg:'Approchez à nouveau votre mobile de la plaque NFC de la table pour payer en toute sécurité.', simulateTap:'📱 Simuler l\'approche NFC', secure:'Paiement sécurisé sans inscription · Tap & Go', noPaper:'🌱 Menu sans papier', items:'articles', subtotal:'Sous-total', service:'Service à table', tipLine:'Pourboire', total:'Total', added:'ajouté à la commande ✓', reviewOk:'Merci ! Votre avis a été envoyé au restaurant ✓', googleTitle:'Merci pour votre avis !', googleMsg:'Votre avis est enregistré au restaurant. Voulez-vous aussi le publier sur Google Maps pour que plus de gens découvrent Casa Brasa & Bodega ?', googlePublish:'⭐ Publier sur Google Maps', googleLater:'Pas maintenant, merci', googleNote:'Démo : Google Maps s’ouvrira dans un nouvel onglet', googlePublished:'Merci ! Ouvrez-le sur Google Maps ⭐', paidOk:(n)=>`Paiement effectué · ${n} · Merci de votre visite ! 🎉`, tapPhone:'Approchez votre mobile du lecteur', menuTitles:{all:'La carte',starters:'Entrées',mains:'Plats',desserts:'Desserts',drinks:'Boissons'}, emptyCart:'Votre commande est vide. Ajoutez un plat 🍽️'},
  de:{tagline:'Tippen, bestellen, zahlen', table:'Tisch', restName:'Casa Brasa & Bodega · Valencia', welcome:'Guten Appetit 👋', heroSub:'Bestellen Sie ohne Wartezeit, zahlen Sie am Tisch und teilen Sie Ihre Erfahrung. Nichts herunterladen.', nfcConnected:'Per NFC verbunden · Tisch '+TABLE+'', forYou:'Empfehlung des Küchenchefs', season:'Saisonal', all:'Alles', catStarters:'Vorspeisen', catMains:'Hauptgerichte', catDesserts:'Desserts', catDrinks:'Getränke', reviews:'Bewertungen', leaveReview:'Bewertung hinterlassen', sendReview:'Bewertung senden →', reviewNote:'Ihre Bewertung erreicht sofort das Dashboard des Gastgebers.', tagTop:'★ Bestseller', tagChef:'👨‍🍳 Empfehlung des Chefs', tagSeason:'🌿 Saisonal', viewOrder:'Meine Bestellung', yourOrder:'Ihre Bestellung', table7Kitchen:'Tisch '+TABLE+' · direkt in die Küche', tip:'Trinkgeld', payNow:'Jetzt am Tisch zahlen', payNote:'Apple Pay · Google Pay · Bizum · Karte', tapTitle:'Tischzahlung', tapMsg:'Halten Sie Ihr Handy erneut an die NFC-Platte am Tisch, um sicher zu zahlen.', simulateTap:'📱 NFC-Annäherung simulieren', secure:'Sichere Zahlung ohne Registrierung · Tap & Go', noPaper:'🌱 Papierlose Speisekarte', items:'Artikel', subtotal:'Zwischensumme', service:'Tischservice', tipLine:'Trinkgeld', total:'Gesamt', added:'zur Bestellung hinzugefügt ✓', reviewOk:'Danke! Ihre Bewertung wurde an das Lokal gesendet ✓', googleTitle:'Danke für Ihre Bewertung!', googleMsg:'Ihre Bewertung wurde im Lokal gespeichert. Möchten Sie sie auch auf Google Maps veröffentlichen, damit mehr Menschen Casa Brasa & Bodega entdecken?', googlePublish:'⭐ Auf Google Maps veröffentlichen', googleLater:'Jetzt nicht, danke', googleNote:'Demo: Google Maps öffnet sich in einem neuen Tab', googlePublished:'Danke! Öffnen Sie sie auf Google Maps ⭐', paidOk:(n)=>`Zahlung abgeschlossen · ${n} · Danke für Ihren Besuch! 🎉`, tapPhone:'Halten Sie Ihr Handy an das Lesegerät', menuTitles:{all:'Die Karte',starters:'Vorspeisen',mains:'Hauptgerichte',desserts:'Desserts',drinks:'Getränke'}, emptyCart:'Ihre Bestellung ist leer. Fügen Sie etwas Leckeres hinzu 🍽️'},
  ca:{tagline:'Toca, demana i paga', table:'Taula', restName:'Casa Brasa & Bodega · València', welcome:'Bon profit 👋', heroSub:'Demana sense esperar, paga a taula i comparteix la teua experiència. Sense descarregar res.', nfcConnected:'Connectat via NFC · Taula '+TABLE+'', forYou:'Recomanació del xef', season:'Temporada', all:'Tot', catStarters:'Entrants', catMains:'Plats', catDesserts:'Postres', catDrinks:'Begudes', reviews:'Ressenyes', leaveReview:'Deixa la teua ressenya', sendReview:'Envia la ressenya →', reviewNote:'La teua ressenya arriba a l\'instant al plafó de l\'hostaler.', tagTop:'★ Més venut', tagChef:'👨‍🍳 Del xef', tagSeason:'🌿 De temporada', viewOrder:'Veure la meua comanda', yourOrder:'La teua comanda', table7Kitchen:'Taula '+TABLE+' · directe a cuina', tip:'Propina', payNow:'Pagar ara a taula', payNote:'Apple Pay · Google Pay · Bizum · Targeta', tapTitle:'Pagament a taula', tapMsg:'Acosta de nou el teu mòbil a la placa NFC de la taula per a completar el pagament de manera segura.', simulateTap:'📱 Simular acostament NFC', secure:'Pagament segur sense registres · Tap & Go', noPaper:'🌱 Carta sense paper', items:'elements', subtotal:'Subtotal', service:'Servei a taula', tipLine:'Propina', total:'Total', added:'afegit a la comanda ✓', reviewOk:'Gràcies! La teua ressenya s\'ha enviat al local ✓', googleTitle:'Gràcies per la teua ressenya!', googleMsg:'La teua ressenya s\'ha desat al local. Vols publicar-la també a Google Maps perquè més gent descobrisca Casa Brasa & Bodega?', googlePublish:'⭐ Publica-la a Google Maps', googleLater:'Ara no, gràcies', googleNote:'Demo: Google Maps s\'obrirà en una pestanya nova', googlePublished:'Gràcies! Obri-la a Google Maps ⭐', paidOk:(n)=>`Pagament completat · ${n} · Gràcies per la visita! 🎉`, tapPhone:'Acosta el teu mòbil al lector', menuTitles:{all:'La carta',starters:'Entrants',mains:'Plats',desserts:'Postres',drinks:'Begudes'}, emptyCart:'La teua comanda està buida. Afegeix alguna cosa bona 🍽️'},
};

/* ===== ESTADO ===== */
const state = { lang:'es', cat:'all', cart:{}, tip:0, stars:5 };
const $ = s => document.querySelector(s);
const fmt = n => n.toFixed(2).replace('.',',') + ' €';
const t = k => I18N[state.lang][k];
const dishName = d => d['name_'+state.lang] || d.name_es;
const dishDesc = d => d['desc_'+state.lang] || d.desc_es;
const tagTxt = tag => tag==='top'?t('tagTop'):tag==='chef'?t('tagChef'):tag==='season'?t('tagSeason'):'';

/* ===== RENDER MENÚ ===== */
function renderMenu(){
  const grid = $('#menuGrid');
  const list = DISHES.filter(d => state.cat==='all' || d.cat===state.cat);
  $('#menuTitle').textContent = t('menuTitles')[state.cat];
  $('#menuCount').textContent = list.length + ' ' + t('items');
  grid.innerHTML = list.map(d => {
    const q = state.cart[d.id]||0;
    return `<article class="dish">
      ${d.tag?`<span class="tag">${tagTxt(d.tag)}</span>`:''}
      <div class="emoji">${d.emoji}</div>
      <h3>${dishName(d)}</h3><p>${dishDesc(d)}</p>
      <div class="row"><span class="price">${fmt(d.price)}</span>
      ${q===0
        ? `<button class="add-btn" onclick="addToCart(${d.id})">+ ${{es:'Añadir',en:'Add',fr:'Ajouter',de:'Hinzufügen',ca:'Afegir'}[state.lang]}</button>`
        : `<span class="qty"><button class="minus" onclick="addToCart(${d.id},-1)">−</button><span>${q}</span><button onclick="addToCart(${d.id},1)">+</button></span>`}
      </div></article>`;
  }).join('');
}

/* ===== RENDER RECOMENDACIONES ===== */
function renderReco(){
  $('#recoTrack').innerHTML = RECO.map(r => {
    const q = state.cart[r.dishId]||0;
    return `<article class="reco-card">
      <div class="emoji">${r.emoji}</div>
      <h3>${r['name_'+state.lang]||r.name_es}</h3>
      <p>${r['desc_'+state.lang]||r.desc_es}</p>
      <span class="why">${r['why_'+state.lang]||r.why_es}</span>
      <div class="row"><span class="price">${fmt(r.price)}</span>
      ${q===0?`<button class="add-btn" onclick="addToCart(${r.dishId})">+ ${{es:'Añadir',en:'Add',fr:'Ajouter',de:'Hinzufügen',ca:'Afegir'}[state.lang]}</button>`
              :`<span class="qty"><button class="minus" onclick="addToCart(${r.dishId},-1)">−</button><span>${q}</span><button onclick="addToCart(${r.dishId},1)">+</button></span>`}
      </div></article>`;
  }).join('');
}

/* ===== RENDER RESEÑAS ===== */
function renderReviews(){
  $('#reviewList').innerHTML = REVIEWS.map(r => `
    <article class="review">
      <div class="top"><span class="name">${r.name}</span><span class="when">${r.when}</span></div>
      <div class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
      <p>${r['text_'+state.lang] || r.text_es || r.text}</p>
    </article>`).join('');
}

/* ===== CARRITO ===== */
function cartCount(){ return Object.values(state.cart).reduce((a,b)=>a+b,0); }
function cartSubtotal(){ return Object.entries(state.cart).reduce((s,[id,q])=>{ const d=DISHES.find(x=>x.id==id); return s+(d?d.price*q:0); },0); }

function addToCart(id, delta=1){
  state.cart[id] = Math.max(0,(state.cart[id]||0)+delta);
  if(state.cart[id]===0) delete state.cart[id];
  if(delta>0) toast(`${DISHES.find(d=>d.id===id).emoji} ${dishName(DISHES.find(d=>d.id===id))} · ${t('added')}`);
  renderMenu(); renderReco(); renderCartBar(); renderCartSheet();
}
function renderCartBar(){
  const n = cartCount(), bar = $('#cartBar');
  bar.hidden = n===0;
  if(n>0) $('#cartBarInfo').textContent = `${n} ${t('items')} · ${fmt(cartSubtotal())}`;
}
function renderCartSheet(){
  const box = $('#cartItems');
  const entries = Object.entries(state.cart);
  if(!entries.length){ box.innerHTML = `<p class="empty">${t('emptyCart')}</p>`; }
  else box.innerHTML = entries.map(([id,q])=>{
    const d = DISHES.find(x=>x.id==id);
    return `<div class="cart-line"><div><b>${d.emoji} ${dishName(d)}</b><small>${fmt(d.price)} × ${q}</small></div>
      <span class="qty"><button class="minus" onclick="addToCart(${d.id},-1)">−</button><span>${q}</span><button onclick="addToCart(${d.id},1)">+</button></span>
      <span class="line-total">${fmt(d.price*q)}</span></div>`;
  }).join('');
  const sub = cartSubtotal(), tip = sub*state.tip/100, grand = sub+tip;
  $('#totals').innerHTML = `
    <div><span>${t('subtotal')}</span><span>${fmt(sub)}</span></div>
    <div><span>${t('tipLine')} (${state.tip}%)</span><span>${fmt(tip)}</span></div>
    <div class="grand"><span>${t('total')}</span><span>${fmt(grand)}</span></div>`;
  $('#payAmount').textContent = fmt(grand);
}

/* ===== HOJAS / MODALES ===== */
const openCart = ()=>{ renderCartSheet(); $('#cartSheet').hidden=false; $('#sheetBackdrop').hidden=false; };
const closeCart = ()=>{ $('#cartSheet').hidden=true; $('#sheetBackdrop').hidden=true; };
$('#cartBar').addEventListener('click', openCart);
$('#closeSheet').addEventListener('click', closeCart);
$('#sheetBackdrop').addEventListener('click', closeCart);
$('#tipBtns').addEventListener('click', e=>{
  const b = e.target.closest('button'); if(!b) return;
  document.querySelectorAll('#tipBtns button').forEach(x=>x.classList.remove('on'));
  b.classList.add('on'); state.tip = +b.dataset.tip; renderCartSheet();
});

/* Cierre del pago: ✕, clic fuera, Escape o cerrar tras pagar.
   Siempre cancela temporizadores pendientes para no reabrir el modal. */
let payTimers = [];
const closePayModal = (paid=false)=>{
  payTimers.forEach(clearTimeout); payTimers = [];
  $('#payModal').hidden = true;
  if(paid){
    state.cart = {}; state.tip = 0;
    document.querySelectorAll('#tipBtns button').forEach((x,i)=>x.classList.toggle('on',i===0));
    renderMenu(); renderReco(); renderCartBar(); renderCartSheet();
  }
};
const openPayModal = ()=>{
  closeCart();
  const m = $('#payModal'); m.hidden = false;
  $('#payTitle').textContent = t('tapTitle');
  $('#payMsg').textContent = t('tapMsg');
  $('#step1').className='on'; $('#step2').className=''; $('#step3').className='';
  m.querySelector('.pay-card').classList.remove('done');
  const btn = $('#confirmTapBtn');
  btn.onclick = null;
  btn.textContent = t('simulateTap'); btn.disabled = false;
  m.querySelector('.pay-skip')?.remove();
  const skip = document.createElement('button');
  skip.type = 'button'; skip.className = 'pay-skip';
  skip.textContent = {es:'Cerrar y explorar la demo →', en:'Close and explore the demo →', fr:'Fermer et explorer la démo →', de:'Schließen und Demo erkunden →', ca:'Tanca i explora la demo →'}[state.lang] || 'Close and explore the demo →';
  skip.addEventListener('click', ()=>closePayModal(false));
  btn.after(skip);
  $('#closePay').focus();
};
$('#payBtn').addEventListener('click', openPayModal);
$('#closePay').addEventListener('click', ()=>closePayModal(false));
$('#payModal').addEventListener('click', e=>{ if(e.target === e.currentTarget) closePayModal(false); });
document.addEventListener('keydown', e=>{
  if(e.key !== 'Escape') return;
  if(!$('#payModal').hidden) closePayModal(false);
  else if(!$('#cartSheet').hidden) closeCart();
});
$('#confirmTapBtn').addEventListener('click', ()=>{
  if($('#confirmTapBtn').disabled) return;
  const card = document.querySelector('#payModal .pay-card');
  const total = fmt(cartSubtotal()*(1+state.tip/100));
  $('#step1').className=''; $('#step2').className='on';
  payTimers.push(setTimeout(()=>{
    card.classList.add('done');
    $('#step2').className=''; $('#step3').className='on';
    $('#payTitle').textContent = '✅ ' + t('total');
    $('#payMsg').textContent = t('paidOk')(total);
    const btn = $('#confirmTapBtn');
    btn.textContent = {es:'✓ Cerrar y seguir explorando', en:'✓ Close and keep exploring', fr:'✓ Fermer et continuer', de:'✓ Schließen und weiter erkunden', ca:'✓ Tanca i continua explorant'}[state.lang] || '✓ Close';
    btn.disabled = false;
    btn.onclick = ()=>closePayModal(true);
    payTimers.push(setTimeout(()=>closePayModal(true), 4000));
  }, 1400));
});

/* ===== CATEGORÍAS ===== */
$('#catTabs').addEventListener('click', e=>{
  const b = e.target.closest('.cat'); if(!b) return;
  document.querySelectorAll('.cat').forEach(x=>x.classList.remove('active'));
  b.classList.add('active'); state.cat = b.dataset.cat; renderMenu();
});

/* ===== IDIOMAS (banderas) ===== */
function applyI18n(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.dataset.i18n; if(I18N[state.lang][k]) el.textContent = I18N[state.lang][k]; });
  document.documentElement.lang = state.lang;
  renderMenu(); renderReco(); renderReviews(); renderCartBar();
}
$('#langs').addEventListener('click', e=>{
  const b = e.target.closest('.lang'); if(!b) return;
  document.querySelectorAll('.lang').forEach(x=>x.classList.remove('active'));
  b.classList.add('active'); state.lang = b.dataset.lang;
  const labels = {es:'🇪🇸 ¡Carta en español!', en:'🇬🇧 Menu in English!', fr:'🇫🇷 Carte en français !', de:'🇩🇪 Speisekarte auf Deutsch!', ca:'🦇 Carta en valencià!'};
  toast(labels[state.lang]); applyI18n();
});

/* ===== RESEÑAS: FORM + ESTRELLAS ===== */
function paintStars(){
  document.querySelectorAll('#starsInput button').forEach(b=>{
    b.textContent = +b.dataset.v <= state.stars ? '★' : '☆';
    b.classList.toggle('lit', +b.dataset.v <= state.stars);
  });
}
$('#starsInput').addEventListener('click', e=>{
  const b = e.target.closest('button'); if(!b) return;
  state.stars = +b.dataset.v; paintStars();
});
$('#reviewForm').addEventListener('submit', e=>{
  e.preventDefault();
  const name = $('#revName').value.trim() || {es:'Invitado · Mesa '+TABLE+'',en:'Guest · Table '+TABLE+'',fr:'Invité · Table '+TABLE+'',de:'Gast · Tisch '+TABLE+'',ca:'Convidat · Taula '+TABLE+''}[state.lang];
  const text = $('#revText').value.trim(); if(!text) return;
  if(state.stars>=4) REVIEWS.unshift({name, stars:state.stars, text_es:text, text, when: state.lang==='es'?'Ahora · Mesa '+TABLE+'':'Now · Mesa '+TABLE+''});
  renderReviews();
  /* Demo: se "envía" al panel del hostelero vía localStorage compartido */
  try{
    const key='taptab_reviews_demo';
    const stored = JSON.parse(localStorage.getItem(key)||'[]');
    stored.unshift({name, table:TABLE, stars:state.stars, text, lang:state.lang, at:new Date().toISOString()});
    localStorage.setItem(key, JSON.stringify(stored));
  }catch(err){}
  $('#revText').value=''; $('#revName').value='';
  if(state.stars >= 4){
    $('#googleModal').hidden = false;
  } else {
    toast(t('reviewOk'));
  }
});

/* ===== PROMPT GOOGLE MAPS (solo reseñas de 5★) ===== */
function closeGooglePrompt(msg){
  $('#googleModal').hidden = true;
  if(msg) toast(t(msg));
}
$('#closeGoogle').addEventListener('click', ()=> closeGooglePrompt());
$('#googleLaterBtn').addEventListener('click', ()=> closeGooglePrompt());
$('#googlePublishBtn').addEventListener('click', ()=> closeGooglePrompt('googlePublished'));
$('#googleModal').addEventListener('click', e=>{ if(e.target === e.currentTarget) closeGooglePrompt(); });

/* ===== TOAST ===== */
let toastTimer;
function toast(msg){
  const el = $('#toast'); el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.hidden=true, 2200);
}

/* ===== INIT ===== */
paintStars(); applyI18n();

/* ===== CONEXIÓN CON EL PANEL (localStorage, mismo sitio web) ===== */
if(location.search.includes('reset')) ['orders','menu','reviews_demo'].forEach(k=>localStorage.removeItem('taptab_'+k));
let orderSent=false;
new MutationObserver(()=>{
  if(!$('#step3').classList.contains('on')){ orderSent=false; return; }
  if(orderSent || !cartCount()) return; orderSent=true;
  const order={id:Date.now(),table:TABLE,time:'Ahora · Mesa '+TABLE,status:'nueva',lang:state.lang.toUpperCase(),
    items:Object.entries(state.cart).map(([id,q])=>[DISHES.find(d=>d.id==id).name_es,q]),
    amount:cartSubtotal()*(1+state.tip/100)};
  const l=JSON.parse(localStorage.getItem('taptab_orders')||'[]'); l.push(order);
  localStorage.setItem('taptab_orders',JSON.stringify(l));
}).observe($('#step3'),{attributes:true,attributeFilter:['class']});
document.title='TapTab · Carta Digital — Mesa '+TABLE; document.querySelector('.table-pill b').textContent=TABLE;
const baseReco=RECO.slice();
const drawReco=renderReco;
renderReco=function(){ drawReco(); document.querySelectorAll('#recoTrack .reco-card').forEach((el,i)=>{ if(RECO[i].custom) el.querySelector('.row').remove(); }); };
function syncMenu(){
  const menu=JSON.parse(localStorage.getItem('taptab_menu')||'null'); if(!menu) return;
  const esc=s=>String(s||'').replace(/[<>&"]/g,'');
  RECO.splice(0,RECO.length,...menu.filter(m=>m.rec).map(m=>{
    const known=baseReco.find(x=>x.name_es===m.name); if(known) return known;
    const d=DISHES.find(x=>x.name_es===m.name);
    if(d) return {...d,dishId:d.id,why_es:esc(m.why)||'⭐'};
    return {emoji:m.emoji,name_es:esc(m.name),desc_es:'',why_es:esc(m.why)||'⭐',price:0,custom:true};
  }));
  renderReco();
}
window.addEventListener('storage', e=>{ if(e.key==='taptab_menu') syncMenu(); });
syncMenu();
