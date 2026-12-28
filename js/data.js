/* ===================================================================
   My Shake : toutes les données du site sont ici.
   On modifie les prix, les photos, les offres ICI, sans toucher au reste.
   =================================================================== */

const BUSINESS = {
  phone: "212619868969",              // format international, sans + ni espaces (pour WhatsApp)
  phoneDisplay: "06 19 86 89 69",
  address: "N° 28, Lotissement, 1 Route de Mehdia, Salé",
  mapsUrl: "https://maps.google.com/maps?cid=12756852181160213951",
  instagram: "https://www.instagram.com/my.shake101",
  deliveryFee: 15,                    // dh, livraison à Salé
  // Horaires : écris-les ici et ils s'afficheront dans le pied de page. Laisse vide pour ne rien afficher.
  hours: { fr: "", en: "" },          // ex. { fr: "Tous les jours · 12h – 23h", en: "Every day · 12pm – 11pm" }
};

/* ---------- RÉGLAGES DES SECTIONS ----------
   true = affichée, false = cachée.
   carouselItems : liste des produits du carrousel « Nos cookies », dans l'ordre voulu.
   Liste vide [] = tous les produits. Exemple : ["oreo", "classic", "lotus"].
   Les titres de sections se changent plus bas, dans I18N (cookies_title, cookies_sub, menu_title...). */
const SETTINGS = {
  sections: { carousel: true, menu: true, how: true },   // la section Offres s'affiche toute seule si OFFERS n'est pas vide
  carouselItems: [],
};

/* ---------- FORMULE SPÉCIALE (vidéo en haut de page) ---------- */
const SPECIAL = {
  id: "special", price: 25,
  video: "assets/video/special.mp4",
  floating: ["assets/img/logo.jpg", "assets/img/classic.jpg"],   // petites photos rondes autour de la vidéo (ordinateur)
  fr: { name: "Formule Spéciale", desc: "2 boules de glace + un cookie classic fondant." },
  en: { name: "Special combo",    desc: "2 scoops of ice cream + a melting classic cookie." },
};

/* ---------- PRODUITS AVEC PHOTO (affichés sur le site) ---------- */
const PRODUCTS = [
  // Option « badge » (étiquette sur la photo) : ajoute dans un produit  badge: { fr: "Nouveau", en: "New" },
  { id: "classic", price: 18, image: "assets/img/classic.jpg",
    fr: { name: "Classic",  desc: "Pépites de chocolat, cœur fondant." },
    en: { name: "Classic",  desc: "Chocolate chips, melting centre." } },

  { id: "pistache", price: 22, image: "assets/img/pistache.jpg",
    fr: { name: "Pistache", desc: "Pistache et chocolat blanc." },
    en: { name: "Pistachio", desc: "Pistachio and white chocolate." } },

  { id: "lotus", price: 22, image: "assets/img/lotus.jpg",
    fr: { name: "Lotus",    desc: "Biscuit Lotus et caramel." },
    en: { name: "Lotus",    desc: "Lotus biscuit and caramel." } },

  { id: "oreo", price: 22, image: "assets/img/oreo.jpg",
    fr: { name: "Oreo",     desc: "Éclats d'Oreo et chocolat blanc." },
    en: { name: "Oreo",     desc: "Oreo pieces and white chocolate." } },

  // { id: "mms", price: 20, image: "assets/img/mms.jpg",
  //   fr: { name: "Mms",      desc: "Chocolat et bonbons colorés." },
  //   en: { name: "M&M's",    desc: "Chocolate and colourful candies." } },

  /* ----------------------------------------------------------------
     PRODUITS SANS PHOTO POUR L'INSTANT (masqués sur le site).
     Pour en ajouter un :
       1. mets sa photo dans assets/img/ (carrée, ~800 px, moins de 150 Ko)
       2. enlève les « // » devant son bloc ci-dessous
       3. vérifie que le nom du fichier dans « image » est le bon
       4. git add . && git commit -m "Ajout cookie X" && git push
     ---------------------------------------------------------------- */

  { id: "scoopable", price: 25, image: "assets/img/scoopable.jpg",
    fr: { name: "Scoopable cookie", desc: "Cookie fondant à déguster à la cuillère." },
    en: { name: "Scoopable cookie", desc: "A warm, gooey cookie to eat with a spoon.!" } },

  { id: "marshmallow", price: 21, image: "assets/img/mms.jpg",
    fr: { name: "Marshmallow", desc: "Guimauve fondante et pépites de chocolat." },
    en: { name: "Marshmallow", desc: "Melting marshmallow and chocolate chips." } },

  { id: "triple-chocolat", price: 22, image: "assets/img/TripleChokola.jpg",
    fr: { name: "Triple chocolat", desc: "Chocolat noir, au lait et blanc." },
    en: { name: "Triple chocolate", desc: "Dark, milk and white chocolate." } },

  // { id: "kinder", price: 22, image: "assets/img/kinder.jpg",
  //   fr: { name: "Kinder", desc: "" },
  //   en: { name: "Kinder", desc: "" } },

  { id: "brookie", price: 15, image: "assets/img/brookies.jpg",
    fr: { name: "Brookie", desc: "Mi-brownie, mi-cookie : une base brownie sous une couche de cookie." },
    en: { name: "Brookie", desc: "Half brownie, half cookie: a brownie base under a cookie layer." } },
];

/* ---------- OFFRES SPÉCIALES ----------
   Tant que la liste est vide, la section « Offres » est cachée automatiquement.
   Pour créer une offre : enlève les « // » devant le bloc d'exemple et change les textes et le prix.
   « image » et « oldPrice » (ancien prix barré, affiche « Tu économises ») sont facultatifs : supprime la ligne si inutile. */
const OFFERS = [
  { id: "box6", price: 110, oldPrice: 127, image: "assets/img/box6.jpg",
    fr: { name: "Box 6 cookies", desc: "6 cookies au choix, parfait pour les occasions." },
    en: { name: "Box of 6 cookies", desc: "Any 6 cookies you like, perfect for special occasions." } },
];

/* ---------- TEXTES DE L'INTERFACE (FR / EN) ---------- */
const I18N = {
  fr: {
    nav_cookies: "Cookies", nav_menu: "Menu", nav_offers: "Offres", nav_contact: "Contact", lang_btn: "English",
    hero_eyebrow: "LA FORMULE SPÉCIALE", hero_title: "Cookie <em>chaud.</em><br>Glace froide.", hero_menu: "Voir le menu",
    offers_tag: "OFFRE SPÉCIALE", offer_cta: "Profiter de l'offre", offer_save: "Tu économises {n} dh", offer_burst: "OFFRE",
    hero_sticker: "FORMULE", hero_points: ["Livraison à Salé", "Commande sur WhatsApp", "Cookie fondant"],
    add: "Ajouter", add_special: "Ajouter la formule",
    strip: "COOKIES ✦ GLACE ✦ LIVRAISON À SALÉ ✦ ",
    cookies_title: "Nos cookies", cookies_sub: "Glisse pour les découvrir.",
    menu_title: "Le menu", menu_sub_home: "Ajoute tes cookies et envoie ta commande sur WhatsApp.", menu_sub_onsite: "Commande directement au comptoir.",
    onsite_delivery: "Commander en livraison",
    offers_title: "Offres du moment", offers_sub: "Pour les occasions et les gourmands.",
    how_title: "Comment ça marche", how1_t: "Choisis", how1_d: "Ajoute tes cookies à ta commande.",
    how2_t: "Envoie", how2_d: "WhatsApp s'ouvre avec ta commande déjà écrite.", how3_t: "Savoure", how3_d: "Retrait sur place ou livraison à Salé.",
    contact_title: "Viens nous voir", contact_map: "Itinéraire", contact_call: "Appeler",
    cart_view: "Voir ma commande", cart_title: "Ma commande", cart_send: "Commander sur WhatsApp", cart_clear: "Vider ma commande",
    cart_item: "article", cart_items: "articles", delivery_note: "Livraison à Salé : {fee} dh en plus, selon l'adresse.",
    wa_intro: "Salam My Shake, je voudrais commander :", wa_total: "Total", wa_nodelivery: "hors livraison",
  },
  en: {
    nav_cookies: "Cookies", nav_menu: "Menu", nav_offers: "Offers", nav_contact: "Contact", lang_btn: "Français",
    hero_eyebrow: "THE SPECIAL COMBO", hero_title: "Warm <em>cookie.</em><br>Cold ice cream.", hero_menu: "See the menu",
    offers_tag: "SPECIAL OFFER", offer_cta: "Get the offer", offer_save: "You save {n} dh", offer_burst: "DEAL",
    hero_sticker: "COMBO", hero_points: ["Delivery in Salé", "Order on WhatsApp", "Melting cookie"],
    add: "Add", add_special: "Add the combo",
    strip: "COOKIES ✦ ICE CREAM ✦ DELIVERY IN SALÉ ✦ ",
    cookies_title: "Our cookies", cookies_sub: "Swipe to discover them.",
    menu_title: "The menu", menu_sub_home: "Add your cookies and send your order on WhatsApp.", menu_sub_onsite: "Order directly at the counter.",
    onsite_delivery: "Order for delivery",
    offers_title: "Deals of the moment", offers_sub: "For special occasions and big appetites.",
    how_title: "How it works", how1_t: "Choose", how1_d: "Add your cookies to your order.",
    how2_t: "Send", how2_d: "WhatsApp opens with your order already written.", how3_t: "Enjoy", how3_d: "Pick up in store or delivery in Salé.",
    contact_title: "Come see us", contact_map: "Directions", contact_call: "Call",
    cart_view: "View my order", cart_title: "My order", cart_send: "Order on WhatsApp", cart_clear: "Clear my order",
    cart_item: "item", cart_items: "items", delivery_note: "Delivery in Salé: {fee} dh extra, depending on the address.",
    wa_intro: "Hello My Shake, I would like to order:", wa_total: "Total", wa_nodelivery: "delivery not included",
  },
};
