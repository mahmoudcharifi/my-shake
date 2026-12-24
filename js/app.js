/* My Shake : logique du site. Les données sont dans data.js. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const ITEMS = [SPECIAL, ...PRODUCTS, ...OFFERS];
  const byId = id => ITEMS.find(i => i.id === id);
  const CAR = SETTINGS.carouselItems.length ? SETTINGS.carouselItems.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean) : PRODUCTS;
  const cart = {};
  let lang = "fr", k = 0, onSite = location.hash === "#surplace";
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
    $("#lang").textContent = T("lang_btn");
    $("#hero-desc").textContent = SPECIAL[lang].desc + "  " + dh(SPECIAL.price);
    $("#hero-add").textContent = T("add_special");
    $("#st-t").textContent = T("hero_sticker"); $("#st-p").textContent = SPECIAL.price;
    $("#points").innerHTML = T("hero_points").map(x => `<li>${esc(x)}</li>`).join("");
    $("#strip").textContent = T("strip").repeat(60);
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
    const bd = $("#cf-badge"); bd.hidden = !p.badge; bd.textContent = p.badge ? p.badge[lang] : ""; $("#cf-add").dataset.add = p.id;
  }

  /* ----- Menu et offres ----- */
  function card(p) {
    const badge = p.badge ? `<span class="badge on-img">${esc(p.badge[lang])}</span>` : "";
    return `<article class="card"><div class="ph">${badge}<img src="${p.image}" alt="${esc(p[lang].name)}" loading="lazy" decoding="async" width="800" height="800"></div>
      <div class="card-b"><h3>${esc(p[lang].name)}</h3><p>${esc(p[lang].desc)}</p>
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

  /* ----- Panier ----- */
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(cart).reduce((s, [id, q]) => s + byId(id).price * q, 0);
  function renderCart() {
    const c = count();
    $("#cartbar").hidden = !c || onSite;
    $("#cart-sum").textContent = `${c} ${T(c > 1 ? "cart_items" : "cart_item")} · ${dh(total())}`;
    $("#cart-list").innerHTML = Object.entries(cart).map(([id, q]) =>
      `<li><span class="n">${esc(byId(id)[lang].name)}</span><span class="qty"><button type="button" data-dec="${id}" aria-label="−">−</button><b>${q}</b><button type="button" data-inc="${id}" aria-label="+">+</button></span><span>${dh(byId(id).price * q)}</span></li>`).join("");
    $("#cart-total").textContent = dh(total());
    $("#cart-note").textContent = T("delivery_note").replace("{fee}", BUSINESS.deliveryFee);
    const lines = Object.entries(cart).map(([id, q]) => `${q} x ${byId(id)[lang].name}`);
    $("#cart-wa").href = wa(`${T("wa_intro")}\n${lines.join("\n")}\n${T("wa_total")} : ${dh(total())} (${T("wa_nodelivery")})`);
    if (!c) closeSheet();
  }
  const change = (id, d) => { cart[id] = (cart[id] || 0) + d; if (cart[id] <= 0) delete cart[id]; renderCart(); };
  const openSheet = () => { $("#sheet").hidden = false; $("#scrim").hidden = false; $("#sheet-x").focus(); };
  function closeSheet() { $("#sheet").hidden = true; $("#scrim").hidden = true; }

  /* ----- Vidéo et mode sur place ----- */
  function applyMode() {
    document.body.classList.toggle("onsite", onSite);
    const v = $("#hv"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (onSite || calm) { v.pause(); v.removeAttribute("src"); v.load(); }
    else if (!v.getAttribute("src")) { v.src = SPECIAL.video; v.play().catch(() => {}); }
    $("#menu-sub").textContent = T(onSite ? "menu_sub_onsite" : "menu_sub_home");
    renderCart();
  }

  /* ----- Événements ----- */
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-add]"); if (a) return change(a.dataset.add, 1);
    const i = e.target.closest("[data-inc]"); if (i) return change(i.dataset.inc, 1);
    const d = e.target.closest("[data-dec]"); if (d) return change(d.dataset.dec, -1);
  });
  $("#cart-open").onclick = openSheet; $("#sheet-x").onclick = closeSheet; $("#scrim").onclick = closeSheet;
  $("#cart-clear").onclick = () => { for (const id in cart) delete cart[id]; renderCart(); };
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeSheet();
    if (e.target.closest("#cookies")) { if (e.key === "ArrowRight") go(k + 1); if (e.key === "ArrowLeft") go(k - 1); }
  });
  $("#cf-next").onclick = () => go(k + 1); $("#cf-prev").onclick = () => go(k - 1);
  let x0 = null; const cf = $("#cf");
  cf.onpointerdown = e => x0 = e.clientX;
  cf.onpointerup = e => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) go(k + (e.clientX < x0 ? 1 : -1)); x0 = null; };
  $("#lang").onclick = () => {
    lang = lang === "fr" ? "en" : "fr"; try { localStorage.setItem("lang", lang); } catch (e) {}
    renderTexts(); renderLists(); go(k); renderCart();
  };
  addEventListener("hashchange", () => {
    if (location.hash === "#surplace") onSite = true; else if (location.hash === "#commander") onSite = false; else return;
    applyMode(); scrollTo(0, 0);
  });

  $("#floats").innerHTML = (SPECIAL.floating || []).map((src, i) => `<img class="float f${i + 1}" src="${src}" alt="" loading="lazy" aria-hidden="true">`).join("");
  renderTexts(); renderLists(); applySections(); buildCarousel(); applyMode();
})();
