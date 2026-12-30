/* My Shake : logique du site. Les données sont dans data.js. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const ITEMS = [SPECIAL, ...PRODUCTS, ...OFFERS];
  const byId = id => ITEMS.find(i => i.id === id);
  const CAR = SETTINGS.carouselItems.length ? SETTINGS.carouselItems.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean) : PRODUCTS;
  const cart = {};
  let mode = "pickup";   // "pickup" = retrait sur place, "delivery" = livraison (frais en plus + adresse)
  let lang = "fr", k = 0, onSite = location.hash === "#surplace";

  /* Textes du choix retrait / livraison (en plus de ceux de data.js) */
  const EXTRA = {
    fr: {
      mode_title: "Comment veux-tu ta commande ?", mode_pickup: "Je viens la récupérer", mode_delivery: "Livraison à Salé",
      addr_label: "Ton adresse de livraison", addr_ph: "Quartier, rue, n° de maison ou d'immeuble...", addr_err: "Écris ton adresse pour qu'on puisse te livrer.",
      note_pickup: "Retrait au magasin : N° 28, Lotissement, 1 Route de Mehdia, Salé.", note_delivery: "Livraison à Salé uniquement : {fee} dh en plus.",
      sum_sub: "Sous-total", sum_fee: "Livraison",
      wa_sub: "Sous-total", wa_fee: "Livraison", wa_mode: "Mode", wa_pickup: "Retrait sur place", wa_delivery: "Livraison à domicile (Salé)", wa_addr: "Adresse",
      rev_title: "Avis des clients", rev_sub: "Tu as goûté ? Dis-nous ce que tu en as pensé !", rev_empty: "Pas encore d'avis publié. Sois le premier à écrire le tien !",
      rev_form_t: "Laisse ton avis", rev_name: "Ton prénom ou pseudo", rev_name_ph: "Ex : Sara (facultatif)", rev_rate: "Ta note", rev_text: "Ton avis", rev_text_ph: "Dis ce que tu veux : les cookies, la glace, la livraison, l'accueil...",
      rev_send: "Envoyer mon avis", rev_ok: "Merci ! Ton avis est publié.", rev_err_net: "Impossible d'envoyer pour le moment, réessaie dans un instant.", rev_err_many: "Tu as déjà envoyé plusieurs avis. Réessaie plus tard.", rev_err_links: "Les liens ne sont pas acceptés dans un avis.",
      rev_err_stars: "Choisis une note de 1 à 5 étoiles.", rev_err_text: "Écris ton avis avant d'envoyer.", rev_anon: "Anonyme", rev_star_l: "étoile(s)", wa_rev: "Nouvel avis sur le site",
      nav_reviews: "Avis", rev_tag: "Ils en parlent", rev_count_1: "{n} avis", rev_count_n: "{n} avis", rev_more: "Voir plus d'avis",
      rev_words: ["Décevant", "Moyen", "Bien", "Très bien", "Excellent !"], rev_ok_wa: "Merci ! Ton avis a été envoyé à My Shake sur WhatsApp.",
    },
    en: {
      mode_title: "How would you like your order?", mode_pickup: "I'll pick it up", mode_delivery: "Delivery in Salé",
      addr_label: "Your delivery address", addr_ph: "Neighborhood, street, house or building number...", addr_err: "Please enter your address so we can deliver.",
      note_pickup: "Pick up in store: N° 28, Lotissement, 1 Route de Mehdia, Salé.", note_delivery: "Delivery in Salé only: {fee} dh extra.",
      sum_sub: "Subtotal", sum_fee: "Delivery",
      wa_sub: "Subtotal", wa_fee: "Delivery", wa_mode: "Mode", wa_pickup: "Pick up in store", wa_delivery: "Home delivery (Salé)", wa_addr: "Address",
      rev_title: "Customer reviews", rev_sub: "Tried us? Tell us what you thought!", rev_empty: "No review published yet. Be the first to write one!",
      rev_form_t: "Leave a review", rev_name: "Your first name or nickname", rev_name_ph: "e.g. Sara (optional)", rev_rate: "Your rating", rev_text: "Your review", rev_text_ph: "Say anything: the cookies, the ice cream, delivery, service...",
      rev_send: "Send my review", rev_ok: "Thank you! Your review is published.", rev_err_net: "Could not send right now, please try again shortly.", rev_err_many: "You already sent several reviews. Please try later.", rev_err_links: "Links are not allowed in a review.",
      rev_err_stars: "Please pick a rating from 1 to 5 stars.", rev_err_text: "Please write your review first.", rev_anon: "Anonymous", rev_star_l: "star(s)", wa_rev: "New review from the website",
      nav_reviews: "Reviews", rev_tag: "What people say", rev_count_1: "{n} review", rev_count_n: "{n} reviews", rev_more: "Show more reviews",
      rev_words: ["Disappointing", "Okay", "Good", "Very good", "Excellent!"], rev_ok_wa: "Thank you! Your review was sent to My Shake on WhatsApp.",
    },
  };
  for (const l in EXTRA) Object.assign(I18N[l], EXTRA[l]);
  try { lang = localStorage.getItem("lang") || "fr"; } catch (e) {}
  if (!I18N[lang]) lang = "fr";
  const T = key => I18N[lang][key] ?? key;
  const dh = n => n + " dh";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const wa = text => `https://wa.me/${BUSINESS.phone}?text=${encodeURIComponent(text)}`;

  /* ----- Textes ----- */
  function renderTexts() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(e => e.textContent = T(e.dataset.i18n));
    document.querySelectorAll("[data-i18n-html]").forEach(e => e.innerHTML = T(e.dataset.i18nHtml));
    document.querySelectorAll("[data-i18n-ph]").forEach(e => e.placeholder = T(e.dataset.i18nPh));
    $("#lang").textContent = T("lang_btn");
    $("#hero-desc").textContent = SPECIAL[lang].desc + "  " + dh(SPECIAL.price);
    $("#hero-add").textContent = T("add_special");
    $("#st-t").textContent = T("hero_sticker"); $("#st-p").textContent = SPECIAL.price;
    $("#points").innerHTML = T("hero_points").map(x => `<li>${esc(x)}</li>`).join("");
    $("#strip").textContent = T("strip").repeat(8);
    $("#menu-sub").textContent = T(onSite ? "menu_sub_onsite" : "menu_sub_home");
    $("#address").textContent = BUSINESS.address + " · " + BUSINESS.phoneDisplay;
    const h = BUSINESS.hours[lang]; $("#hours").textContent = h || ""; $("#hours").hidden = !h;
    $("#l-map").href = BUSINESS.mapsUrl; $("#l-call").href = "tel:+" + BUSINESS.phone;
    $("#l-wa").href = wa(T("wa_intro")); $("#l-ig").href = BUSINESS.instagram;
    $("#cf-add").textContent = T("add");
    $("#year").textContent = new Date().getFullYear();
  }

  /* ----- Carrousel 3D ----- */
  function buildCarousel() {
    const cf = $("#cf"); cf.innerHTML = "";
    CAR.forEach((p, i) => {
      const f = document.createElement("figure");
      f.innerHTML = `<img src="${p.image}" alt="" loading="${i < 3 ? "eager" : "lazy"}" decoding="async">`;
      f.onclick = () => go(i); cf.append(f);
    });
    go(k);
  }
  function go(i) {
    const n = CAR.length; if (!n) return;
    k = (i + n) % n;
    [...$("#cf").children].forEach((f, j) => {
      let d = j - k; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      const a = Math.abs(d);
      f.style.transform = `translateX(${d * 58}%) translateZ(${-a * 140}px) rotateY(${-d * 32}deg)`;
      f.style.opacity = a > 2 ? 0 : 1 - a * .28; f.style.zIndex = 9 - a;
      f.firstChild.alt = CAR[j][lang].name;
    });
    const p = CAR[k];
    $("#cf-name").textContent = p[lang].name; $("#cf-desc").textContent = p[lang].desc;
    $("#cf-price").textContent = dh(p.price);
    const b3 = $("#cf-3d"); b3.hidden = !SETTINGS.show3d; b3.disabled = !p.model; b3.classList.toggle("soon", !p.model);
    b3.dataset["3d"] = p.model ? p.id : ""; b3.innerHTML = `<i>3D</i> ${T(p.model ? "view3d" : "soon3d")}`;
    const bd = $("#cf-badge"); bd.hidden = !p.badge; bd.textContent = p.badge ? p.badge[lang] : ""; $("#cf-add").dataset.add = p.id;
  }

  /* ----- Menu et offres ----- */
  const btn3d = p => !SETTINGS.show3d ? "" : p.model
    ? `<button class="btn3d" type="button" data-3d="${p.id}"><i>3D</i> ${T("view3d")}</button>`
    : `<button class="btn3d soon" type="button" disabled><i>3D</i> ${T("soon3d")}</button>`;
  function card(p) {
    const badge = p.badge ? `<span class="badge on-img">${esc(p.badge[lang])}</span>` : "";
    return `<article class="card"><div class="ph">${badge}<img src="${p.image}" alt="${esc(p[lang].name)}" loading="lazy" decoding="async" width="800" height="800"></div>
      <div class="card-b"><h3>${esc(p[lang].name)}</h3><p>${esc(p[lang].desc)}</p>${btn3d(p)}
      <div class="row"><span class="price">${dh(p.price)}</span><button class="btn sm" type="button" data-add="${p.id}">${T("add")}</button></div></div></article>`;
  }
  function deal(p) {
    const img = p.image ? `<img src="${p.image}" alt="${esc(p[lang].name)}" loading="lazy" decoding="async">` : `<div class="deal-ph" aria-hidden="true">🍪</div>`;
    const save = p.oldPrice && p.oldPrice > p.price ? `<span class="save">${T("offer_save").replace("{n}", p.oldPrice - p.price)}</span>` : "";
    const old = p.oldPrice && p.oldPrice > p.price ? `<s>${dh(p.oldPrice)}</s>` : "";
    return `<article class="deal"><div class="burst" aria-hidden="true"><span>${T("offer_burst")}</span></div><div class="deal-img">${img}</div>
      <div class="deal-b"><h3>${esc(p[lang].name)}</h3><p>${esc(p[lang].desc)}</p>
      <div class="deal-price"><b>${p.price}</b><span>dh</span>${old}</div>${save}
      <button class="btn" type="button" data-add="${p.id}">${T("offer_cta")}</button></div></article>`;
  }
  function renderLists() {
    $("#grid").innerHTML = PRODUCTS.map(card).join("");
    const has = OFFERS.length > 0;
    $("#offers").hidden = !has; $("#nav-offers").hidden = !has;
    $("#offers-grid").innerHTML = OFFERS.map(deal).join("");
  }
  function applySections() {
    const s = SETTINGS.sections;
    $("#cookies").hidden = !s.carousel || !CAR.length; $("#menu").hidden = !s.menu; document.querySelector(".how").hidden = !s.how;
    document.querySelector('.links a[href="#cookies"]').hidden = $("#cookies").hidden;
    document.querySelector('.links a[href="#menu"]').hidden = !s.menu;
  }

  /* ----- Vue 3D (le visualiseur n'est chargé qu'à la première ouverture) ----- */
  let m3dId = null;
  async function open3d(id) {
    const p = byId(id); if (!p || !p.model) return;
    m3dId = id;
    try { await import("./vendor/model-viewer-4.4.0.min.js"); } catch (e) {}
    $("#m3d-title").textContent = p[lang].name; $("#m3d-price").textContent = dh(p.price);
    $("#m3d-add").textContent = T("add"); $("#m3d-add").dataset.add = p.id;
    $("#m3d-hint").textContent = T("m3d_hint") + " · " + T("m3d_size");
    $("#m3d-body").innerHTML = `<model-viewer src="${p.model}" alt="${esc(p[lang].name)}" ar ar-modes="webxr scene-viewer quick-look" ar-scale="fixed" ar-placement="floor"
      camera-controls touch-action="pan-y" auto-rotate auto-rotate-delay="800" rotation-per-second="22deg" camera-orbit="30deg 62deg auto"
      shadow-intensity="1.1" shadow-softness=".8" exposure="1.05" environment-image="neutral"><button slot="ar-button" class="btn ar-btn">${T("ar_btn")}</button></model-viewer>`;
    $("#m3d").hidden = false; $("#m3d-x").focus();
  }
  function close3d() { $("#m3d").hidden = true; $("#m3d-body").innerHTML = ""; m3dId = null; }

  /* ----- Panier ----- */
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(cart).reduce((s, [id, q]) => s + byId(id).price * q, 0);
  const fee = () => mode === "delivery" ? BUSINESS.deliveryFee : 0;
  const addrValue = () => $("#addr-in").value.trim();

  /* Lien WhatsApp : commande, mode (retrait ou livraison), adresse et total avec livraison */
  function updateWa() {
    const lines = Object.entries(cart).map(([id, q]) => `${q} x ${byId(id)[lang].name}`);
    const msg = [T("wa_intro"), ...lines, "", `${T("wa_sub")} : ${dh(total())}`];
    if (mode === "delivery") msg.push(`${T("wa_fee")} : ${dh(fee())}`);
    msg.push(`${T("wa_total")} : ${dh(total() + fee())}`, "", `${T("wa_mode")} : ${T(mode === "delivery" ? "wa_delivery" : "wa_pickup")}`);
    if (mode === "delivery") msg.push(`${T("wa_addr")} : ${addrValue()}`);
    $("#cart-wa").href = wa(msg.join("\n"));
  }
  function renderCart() {
    const c = count();
    $("#cartbar").hidden = !c || onSite;
    $("#cart-sum").textContent = `${c} ${T(c > 1 ? "cart_items" : "cart_item")} · ${dh(total())}`;
    $("#cart-list").innerHTML = Object.entries(cart).map(([id, q]) =>
      `<li><span class="n">${esc(byId(id)[lang].name)}</span><span class="qty"><button type="button" data-dec="${id}" aria-label="−">−</button><b>${q}</b><button type="button" data-inc="${id}" aria-label="+">+</button></span><span>${dh(byId(id).price * q)}</span></li>`).join("");
    const del = mode === "delivery";
    document.querySelectorAll("[data-mode]").forEach(b => { const on = b.dataset.mode === mode; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $("#addr").hidden = !del;
    if (!del) { $("#addr").classList.remove("bad"); $("#addr-err").hidden = true; }
    $("#cart-note").textContent = T(del ? "note_delivery" : "note_pickup").replace("{fee}", BUSINESS.deliveryFee);
    $("#sum-sub").textContent = dh(total());
    $("#sum-fee-row").hidden = !del; $("#sum-fee").textContent = dh(BUSINESS.deliveryFee);
    $("#cart-total").textContent = dh(total() + fee());
    updateWa();
    if (!c) closeSheet();
  }
  const change = (id, d) => { cart[id] = (cart[id] || 0) + d; if (cart[id] <= 0) delete cart[id]; renderCart(); };
  const openSheet = () => { $("#sheet").hidden = false; $("#scrim").hidden = false; $("#sheet-x").focus(); };
  function closeSheet() { $("#sheet").hidden = true; $("#scrim").hidden = true; }

  /* ----- Vidéo et mode sur place ----- */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hv = $("#hv");
  function playVideo() {
    if (onSite || calm) return;
    const p = hv.play();
    if (p && p.catch) p.catch(() => { $("#vplay").hidden = false; });   // lecture auto bloquée (ex. économie d'énergie) : bouton ▶
  }
  function applyMode() {
    document.body.classList.toggle("onsite", onSite);
    if (onSite || calm) hv.pause(); else playVideo();
    $("#menu-sub").textContent = T(onSite ? "menu_sub_onsite" : "menu_sub_home");
    renderCart();
  }
  hv.addEventListener("playing", () => { $("#vplay").hidden = true; });
  $("#vplay").onclick = () => { const p = hv.play(); if (p && p.then) p.then(() => { $("#vplay").hidden = true; }).catch(() => {}); };
  if ("IntersectionObserver" in window)
    new IntersectionObserver(es => es.forEach(e => { if (onSite || calm) return; if (e.isIntersecting) playVideo(); else hv.pause(); }), { threshold: .25 }).observe(hv);
  /* iOS (surtout en mode économie d'énergie) n'accepte la lecture qu'après un vrai geste : touchend / click comptent, touchstart non. */
  ["touchend", "click", "pointerup", "keydown"].forEach(ev => addEventListener(ev, () => { if (hv.paused) playVideo(); }, { passive: true }));
  hv.addEventListener("loadeddata", playVideo);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && hv.paused) playVideo(); });

  /* ----- Événements ----- */
  document.addEventListener("click", e => {
    const t3 = e.target.closest("[data-3d]"); if (t3 && t3.dataset["3d"]) return open3d(t3.dataset["3d"]);
    const a = e.target.closest("[data-add]"); if (a) return change(a.dataset.add, 1);
    const i = e.target.closest("[data-inc]"); if (i) return change(i.dataset.inc, 1);
    const d = e.target.closest("[data-dec]"); if (d) return change(d.dataset.dec, -1);
    const m = e.target.closest("[data-mode]"); if (m) { mode = m.dataset.mode; renderCart(); if (mode === "delivery") $("#addr-in").focus(); }
  });
  /* Livraison : l'adresse est obligatoire avant d'ouvrir WhatsApp */
  $("#addr-in").addEventListener("input", () => { updateWa(); if (addrValue()) { $("#addr").classList.remove("bad"); $("#addr-err").hidden = true; } });
  $("#cart-wa").addEventListener("click", e => {
    if (mode === "delivery" && !addrValue()) {
      e.preventDefault(); $("#addr").classList.add("bad"); $("#addr-err").hidden = false; $("#addr-in").focus();
    }
  });
  $("#cart-open").onclick = openSheet; $("#sheet-x").onclick = closeSheet; $("#scrim").onclick = closeSheet;
  $("#cart-clear").onclick = () => { for (const id in cart) delete cart[id]; mode = "pickup"; $("#addr-in").value = ""; renderCart(); };
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeSheet(); close3d(); }
    if (e.target.closest("#cookies")) { if (e.key === "ArrowRight") go(k + 1); if (e.key === "ArrowLeft") go(k - 1); }
  });
  $("#m3d-x").onclick = close3d; $("#m3d").addEventListener("click", e => { if (e.target.id === "m3d") close3d(); });
  $("#cf-next").onclick = () => go(k + 1); $("#cf-prev").onclick = () => go(k - 1);
  let x0 = null; const cf = $("#cf");
  cf.onpointerdown = e => x0 = e.clientX;
  cf.onpointerup = e => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) go(k + (e.clientX < x0 ? 1 : -1)); x0 = null; };
  $("#lang").onclick = () => {
    lang = lang === "fr" ? "en" : "fr"; try { localStorage.setItem("lang", lang); } catch (e) {}
    const reopen = m3dId; close3d();
    renderTexts(); renderLists(); renderReviews(); go(k); renderCart(); if (reopen) open3d(reopen);
  };
  addEventListener("hashchange", () => {
    if (location.hash === "#surplace") onSite = true; else if (location.hash === "#commander") onSite = false; else return;
    applyMode(); scrollTo(0, 0);
  });

  $("#floats").innerHTML = (SPECIAL.floating || []).map((src, i) => `<img class="float f${i + 1}" src="${src}" alt="" loading="lazy" aria-hidden="true">`).join("");

  /* ---------- Avis clients : liste en ligne (/api/reviews) + avis fixes de js/reviews.js ---------- */
  let revStars = 0, apiReviews = [], revShown = 6, sumSeen = false, freshId = null;
  const seen = new Set();
  const ADMIN = (location.hash.match(/^#admin=(.+)$/) || [])[1];   // ouvre le site avec #admin=TON_MOT_DE_PASSE pour voir les boutons Supprimer
  const PAL = ["#365746", "#c9553d", "#5b7f95", "#8a6f9e", "#3f8f6b", "#b9782e"];
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stars = n => "★".repeat(n) + "☆".repeat(5 - n);
  const colorOf = s => PAL[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % PAL.length];
  const keyOf = (r, i) => r.id || "s" + i + (r.name || "") + r.text.slice(0, 10);

  /* apparition au défilement + compteur de la note */
  function countUp(el) {
    const to = +el.dataset.count, t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 900); el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(1); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function reveal(el) {
    el.classList.add("in");
    if (el.dataset.k) seen.add(el.dataset.k);
    const c = el.querySelector("[data-count]"); if (c && !REDUCED) countUp(c);
  }
  const io = ("IntersectionObserver" in window && !REDUCED)
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); reveal(e.target); } }), { threshold: .12 }) : null;
  const watch = root => root.querySelectorAll(".rv:not(.in)").forEach(el => io ? io.observe(el) : reveal(el));

  function sumHTML(list) {
    if (!list.length) return `<div class="rv"><div class="sum-empty"><span class="big-star">★</span><p>${esc(T("rev_empty"))}</p></div></div>`;
    const n = list.length, avg = Math.round(list.reduce((a, r) => a + r.stars, 0) / n * 10) / 10;
    const dist = [5, 4, 3, 2, 1].map(v => list.filter(r => Math.round(r.stars) === v).length);
    return `<div class="rv${sumSeen ? " in" : ""}"><div class="sum-box">
      <div><div class="sum-n"><b data-count="${avg.toFixed(1)}">${avg.toFixed(1)}</b><span>/5</span></div>
      <div class="sum-st" role="img" aria-label="${avg.toFixed(1)}/5">★★★★★<span class="fg" style="--p:${(avg / 5 * 100).toFixed(1)}%">★★★★★</span></div>
      <p class="sum-c">${esc(T(n === 1 ? "rev_count_1" : "rev_count_n").replace("{n}", n))}</p></div>
      <ul class="sum-bars">${dist.map((c, i) => `<li><span>${5 - i}★</span><i><u style="--w:${Math.round(c / n * 100)}%"></u></i><em>${c}</em></li>`).join("")}</ul></div></div>`;
  }
  function cardHTML(r, i) {
    const k = keyOf(r, i), nm = r.name || T("rev_anon");
    return `<article class="rev-card rv${seen.has(k) ? " in" : ""}${r.id && r.id === freshId ? " fresh" : ""}" data-k="${esc(k)}" style="--d:${(i % 6) * 70}ms">
      <div class="rc-top"><span class="av" style="--bg:${colorOf(nm)}">${esc([...nm][0].toUpperCase())}</span><div><b>${esc(nm)}</b>${r.date ? `<small>${esc(r.date)}</small>` : ""}</div></div>
      <div class="st" role="img" aria-label="${r.stars}/5">${stars(Math.round(r.stars))}</div>
      <p>${esc(r.text)}</p>${ADMIN && r.id ? `<button class="rev-del" type="button" data-del="${esc(r.id)}">Supprimer</button>` : ""}</article>`;
  }
  function renderReviews() {
    const all = [...apiReviews, ...(typeof REVIEWS !== "undefined" ? REVIEWS : [])].filter(r => r && r.text && r.stars >= 1 && r.stars <= 5);
    $("#rev-sum").innerHTML = sumHTML(all);
    if (all.length) sumSeen = true;
    $("#rev-list").innerHTML = all.slice(0, revShown).map(cardHTML).join("")
      + (all.length > revShown ? `<button class="btn ghost dark rev-more" type="button">${esc(T("rev_more"))}</button>` : "");
    watch($("#reviews")); paintStars();
  }
  async function loadReviews() {
    try { const r = await fetch("/api/reviews"); if (r.ok) { apiReviews = await r.json(); renderReviews(); } } catch (e) {}
  }

  /* étoiles du formulaire */
  $("#rev-stars").innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" data-star="${n}">★</button>`).join("");
  function paintStars(hov = 0) {
    const n = hov || revStars;
    $("#rev-stars").querySelectorAll("button").forEach(b => {
      const v = +b.dataset.star;
      b.classList.toggle("on", v <= n); b.setAttribute("aria-checked", String(v === revStars)); b.setAttribute("aria-label", v + " " + T("rev_star_l"));
    });
    $("#rev-word").textContent = n ? T("rev_words")[n - 1] : "";
  }
  $("#rev-stars").addEventListener("click", e => {
    const b = e.target.closest("[data-star]"); if (!b) return;
    revStars = +b.dataset.star; paintStars(); $("#rev-err").hidden = true;
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  });
  $("#rev-stars").addEventListener("mouseover", e => { const b = e.target.closest("[data-star]"); if (b) paintStars(+b.dataset.star); });
  $("#rev-stars").addEventListener("mouseleave", () => paintStars());
  $("#rev-text").addEventListener("input", e => { $("#rev-cnt").textContent = e.target.value.length + "/500"; });

  $("#rev-list").addEventListener("click", async e => {
    if (e.target.closest(".rev-more")) { revShown += 6; renderReviews(); return; }
    const b = e.target.closest("[data-del]"); if (!b || !ADMIN || !confirm("Supprimer cet avis ?")) return;
    try { const r = await fetch("/api/reviews?id=" + encodeURIComponent(b.dataset.del), { method: "DELETE", headers: { "x-admin-key": ADMIN } }); if (r.ok) loadReviews(); else alert("Mot de passe admin incorrect"); } catch (er) {}
  });
  $("#rev-form").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("#rev-name").value.trim(), text = $("#rev-text").value.trim(), err = $("#rev-err"), ok = $("#rev-ok");
    const bad = !revStars ? "rev_err_stars" : !text ? "rev_err_text" : "";
    err.hidden = !bad; ok.hidden = true;
    if (bad) { err.textContent = T(bad); return; }
    const btn = $("#rev-form button[type=submit]"); btn.disabled = true; btn.classList.add("busy");
    let okMsg = "rev_ok";
    try {
      const r = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, stars: revStars, text, website: $("#rev-web").value }) });
      if (r.status === 429 || r.status === 400) { const j = await r.json().catch(() => ({})); err.textContent = T(r.status === 429 ? "rev_err_many" : j.error === "links" ? "rev_err_links" : "rev_err_net"); err.hidden = false; return; }
      if (!r.ok) throw new Error("api");
      const rev = await r.json().catch(() => null);
      if (rev && rev.id) { freshId = rev.id; apiReviews.unshift(rev); }
    } catch (er) {   // base en ligne indisponible : on envoie l'avis sur WhatsApp
      okMsg = "rev_ok_wa";
      window.open(wa(`${T("wa_rev")}\n${stars(revStars)} (${revStars}/5)\n${T("rev_name")} : ${name || T("rev_anon")}\n${text}`), "_blank", "noopener");
    } finally { btn.disabled = false; btn.classList.remove("busy"); }
    ok.textContent = T(okMsg); ok.hidden = false;
    $("#rev-name").value = ""; $("#rev-text").value = ""; $("#rev-cnt").textContent = "0/500"; revStars = 0;
    renderReviews();
    if (freshId) { $("#rev-list").firstElementChild?.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" }); loadReviews(); }
  });
  watch($("#reviews"));
  renderTexts(); renderLists(); renderReviews(); loadReviews(); applySections(); buildCarousel(); applyMode();
})();
