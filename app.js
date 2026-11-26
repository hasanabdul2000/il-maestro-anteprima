/* IL MAESTRO — logica del sito (nessuna dipendenza) */
(() => {
"use strict";

/* =========================================================
   DATI — modifica qui prezzi, foto, prodotti, sedi e orari
   ========================================================= */
const IMG = "https://ilmestrodapaura.com/assets/";
// Foto professionali da Unsplash (licenza gratuita, anche per uso commerciale)
const U = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const FOTO = {
  hero: U("1585747860715-2ba37e788b70", 2200),
  poltrona: U("1621645582931-d1d3e6564943"),
  saloneNeroOro: U("1792523227995-9ac04cf1d94d"),
  saloneClassico: U("1781455793310-8427c96454c7"),
  saloneSpecchi: U("1792523297859-6b92444b583c"),
  saloneLuci: U("1773904215697-e6c21fc27ac2"),
  skinFade: U("1635273051839-003bf06a8751", 900),
  barbaProfilo: U("1630827020718-3433092696e7", 900),
  taper: U("1593702275687-f8b402bf1fb5", 900),
  ricci: U("1567894340315-735d7c361db0", 900),
  barbaForbice: U("1517832606299-7ae9b720a186", 900),
  forbicePettine: U("1647140655214-e4a2d914971f", 900),
  fadeCorto: U("1648221122323-572c13a31663", 900),
  barbaTaglio: U("1599011176306-4a96f1516d4d", 900),
};

const SEDI = [
  { id: "s1", short: "Pigneto", label: "La prima", nome: "Via Antonio Raimondi, 84", citta: "00176 Roma", metro: "Metro C Pigneto · 5 min a piedi", tel: "3274158983", wa: "393274158983", maps: "Via Antonio Raimondi 84, 00176 Roma", foto: FOTO.saloneNeroOro },
  { id: "s2", short: "Mirti", label: "La seconda", nome: "Via Tor de' Schiavi, 156", citta: "00172 Roma", metro: "Metro C Mirti / Gardenie · 5 min", tel: "3279620842", wa: "393279620842", maps: "Via Tor de' Schiavi 156, Roma", foto: FOTO.saloneClassico },
  { id: "s3", short: "Malatesta", label: "La terza", nome: "Via Roberto Malatesta, 80", citta: "00176 Roma", metro: "Metro C Malatesta · 5 min a piedi", tel: "3282583858", wa: "393282583858", maps: "Via Roberto Malatesta 80, 00176 Roma", foto: FOTO.saloneSpecchi },
  { id: "s4", short: "Monterotondo", label: "La quarta", nome: "Via Adige, Monterotondo", citta: "Monterotondo (RM)", metro: "Stazione FS Monterotondo-Mentana", tel: "3445138481", wa: "393445138481", maps: "Via Adige, Monterotondo RM", foto: FOTO.saloneLuci, nuova: true },
];

const SERVIZI = [
  { id: "taglio",  nome: "Taglio da Paura",       info: "macchinetta + forbice",  prezzo: 15, foto: IMG + "taglio-capelli-CVXP4V1Z.jpeg" },
  { id: "barba",   nome: "Barba e Rifinitura",    info: "bordi puliti al rasoio", prezzo: 10, foto: IMG + "barba-rifinitura-CURJsUHJ.jpeg" },
  { id: "bimbo",   nome: "Taglio Bambino",        info: "fino a 12 anni",         prezzo: 12, foto: FOTO.fadeCorto },
  { id: "sopr",    nome: "Sopracciglia col Filo", info: "pulizia precisa",        prezzo: 5,  foto: IMG + "sopracciglia-filo-YZA66bxb.jpg" },
  { id: "skin",    nome: "Skin Care Viso",        info: "maschera + crema",       prezzo: 7,  foto: IMG + "skincare-viso-RzZ7fH8V.jpg" },
  { id: "colore",  nome: "Colore Capelli",        info: "copertura o cambio look", prezzo: 20, max: 30, foto: IMG + "colorazione-capelli-k2C-kxv2.jpeg" },
  { id: "cbarba",  nome: "Colore Barba",          info: "copre i bianchi",        prezzo: 10, foto: FOTO.barbaTaglio },
  { id: "shampoo", nome: "Shampoo",               info: "a fine servizio",        prezzo: 3,  foto: IMG + "shampoo-taglio-3Wtl3w3h.jpg" },
];

// Galleria "I nostri lavori": tocca la foto → prenotazione già impostata
const GALLERIA = [
  { foto: FOTO.skinFade,       testo: "Skin fade", servizio: "taglio" },
  { foto: FOTO.barbaProfilo,   testo: "Barba scolpita", servizio: "barba" },
  { foto: FOTO.taper,          testo: "Taper fade", servizio: "taglio" },
  { foto: FOTO.forbicePettine, testo: "Forbice e pettine", servizio: "taglio" },
  { foto: FOTO.ricci,          testo: "Ricci + sfumatura", servizio: "taglio" },
  { foto: FOTO.barbaForbice,   testo: "Barba alla forbice", servizio: "barba" },
];

// Orari: 0 = domenica … 6 = sabato. null = chiuso
const ORARI = { 0: ["09:00", "14:00"], 1: null, 2: ["09:00", "20:00"], 3: ["09:00", "20:00"], 4: ["09:00", "20:00"], 5: ["09:00", "20:00"], 6: ["09:00", "20:00"] };
const GIORNI = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];
const PAUSA = ["13:00", "13:30"];

const CATS = [
  { id: "styling", nome: "Styling" },
  { id: "cura",    nome: "Cura capelli" },
  { id: "cologne", nome: "Dopobarba" },
  { id: "viso",    nome: "Viso" },
];

const USO_EST = "⚠️ Solo uso esterno. Evitare il contatto con gli occhi";
const PRODOTTI = [
  { id: "redone-aqua", nome: "RedOne Aqua Hair Wax", cat: "styling", prezzo: 10, img: "redone-aqua-cover-Dsv9QeWb.jpeg", tag: "5 colori", top: true,
    desc: "Cera ad acqua Full Force: controllo massimo, si toglie con un risciacquo.",
    dettagli: ["🎯 Fissaggio potente per acconciature definite e durature", "💆 Lavorare tra le mani e applicare nella forma desiderata", USO_EST, "📏 Formato: 150 ml"],
    varianti: [
      { nome: "Orange", col: "#f08a24", img: "redone-orange-BZd0XI3j.jpeg", desc: "gel-cera a tenuta massima, effetto bagnato." },
      { nome: "Blue", col: "#2d6fd6", img: "redone-blue-DhaZSwMw.jpeg", desc: "tenuta forte, finish brillante." },
      { nome: "Black", col: "#141414", img: "redone-black-Cnk3rIes.jpeg", desc: "tenuta estrema, finish scuro, ideale su capelli scuri." },
      { nome: "Bright White", col: "#f4f4f4", img: "redone-bright-white-BN4DqGz2.jpeg", desc: "finish neutro, va su ogni colore." },
      { nome: "Red", col: "#d42a2a", img: "redone-red-kIPXJlh6.jpeg", desc: "tenuta potente e profumo intenso." },
    ] },
  { id: "star7-shea", nome: "Star Seven Wax – Shea Butter", cat: "styling", prezzo: 10, img: "star-seven-shea-butter-DbIq9J8w.jpeg", top: true,
    desc: "Tenuta mega forte al burro di karité, lucida e morbida al tatto.",
    dettagli: ["🎯 Modella e fissa con lucentezza", "💆 Scaldare tra le mani e stendere su capelli asciutti o appena umidi", USO_EST, "📏 Formato: 120 ml"] },
  { id: "star7-wave", nome: "Star Seven Wax – Wave & Groom", cat: "styling", prezzo: 10, img: "star-seven-wave-groom-CiVCrCMv.jpeg",
    desc: "Pro X a tenuta mega forte, per onde e look strutturati.",
    dettagli: ["🎯 Onde e texture con tenuta massima", "💆 Lavorare una noce di prodotto tra i palmi e modellare", USO_EST, "📏 Formato: 120 ml"] },
  { id: "blob-commandos", nome: "Blob X-Wax Commandos", cat: "styling", prezzo: 10, img: "blob-xwax-commandos-BtMZYY7I.jpeg",
    desc: "Lunga tenuta per stili strutturati, regge anche il caldo d'estate.",
    dettagli: ["🎯 Acconciature strutturate", "💆 Su capelli umidi o asciutti; più prodotto = più durata", "⚠️ Solo uso esterno. Conservare in luogo fresco e asciutto", "📏 Formato: 140 g"] },
  { id: "blob-marines", nome: "Blob X-Wax Marines", cat: "styling", prezzo: 10, img: "blob-xwax-marines-DSVOaieA.jpeg",
    desc: "Tenuta estrema per ricci e capelli ribelli.",
    dettagli: ["🎯 Doma ricci e capelli difficili", "💆 Scaldare tra le mani e distribuire", "⚠️ Solo uso esterno. Conservare in luogo fresco e asciutto", "📏 Formato: 140 g"] },
  { id: "mister-black", nome: "Mister Wax – Black Edition", cat: "styling", prezzo: 12, img: "mister-wax-black-CqGi7o4R.jpeg", top: true,
    desc: "Tenuta superiore per scolpire e creare onde, finish brillante.",
    dettagli: ["🎯 Scolpisce e crea onde su ogni lunghezza", "💆 Uno strato sottile, poi massaggiare fino alla forma voluta", "⚠️ Solo uso esterno. Conservare in luogo fresco", "📏 Formato: 140 g"] },
  { id: "mister-blue", nome: "Mister Wax – Blue Edition", cat: "styling", prezzo: 12, img: "mister-wax-blue-Duj-wOi2.jpeg",
    desc: "Tenuta superiore per onde definite, finish luminoso.",
    dettagli: ["🎯 Look strutturati e onde", "💆 Poca quantità, modellare con delicatezza", "⚠️ Solo uso esterno. Conservare in luogo fresco", "📏 Formato: 140 g"] },
  { id: "powder-cloud", nome: "RedOne Powder Cloud", cat: "styling", prezzo: 11, img: "redone-powder-cloud-DK7XMBpG.jpeg",
    desc: "Polvere volumizzante: corpo e texture con effetto opaco.",
    dettagli: ["🎯 Volume immediato, look texturizzato", "💆 Spolverare sulle radici e lavorare con le dita", USO_EST, "📏 Formato: 20 g"] },
  { id: "toppik", nome: "Toppik Hair Fibers – Black", cat: "cura", prezzo: 10, img: "toppik-hair-fibers-CMF9a3qg.jpeg", top: true,
    desc: "Fibre di cheratina che coprono subito diradamenti e stempiature.",
    dettagli: ["🎯 Effetto pieno e naturale", "💆 Spolverare sulle zone diradate a capelli asciutti", "⚠️ Solo uso esterno. Resiste a vento, pioggia e sudore", "📏 Formato: 27,5 g"] },
  { id: "town-serum", nome: "Town of Beauty – Hair Serum", cat: "cura", prezzo: 15, img: "town-of-beauty-hair-serum-4MJ7yJm9.jpeg",
    desc: "Siero all'olio di Argan bio: nutre, ripara e lucida.",
    dettagli: ["🎯 Per capelli secchi o rovinati", "💆 Qualche goccia su punte e lunghezze", "⚠️ Solo uso esterno", "📏 Flacone con dosatore"] },
  { id: "blob-serum", nome: "Blob Anti-Frizz Serum", cat: "cura", prezzo: 15, img: "blob-anti-frizz-serum-Bz-buh0U.jpeg", tag: "2 formati",
    desc: "Anti-crespo non grasso per capelli lisci e setosi.",
    dettagli: ["🎯 Via il crespo, più lucentezza", "💆 Qualche goccia dalle punte alle lunghezze", USO_EST],
    varianti: [ { nome: "50 ml", prezzo: 15, desc: "formato da viaggio." }, { nome: "100 ml", prezzo: 27, desc: "formato grande, dura di più." } ] },
  { id: "cologne-tabacco", nome: "RedOne Cologne – Tabacco", cat: "cologne", prezzo: 10, img: "redone-cologne-tabacco-DczFvS8E.jpeg",
    desc: "Dopobarba dalla nota calda di tabacco. Rinfresca e tonifica.",
    dettagli: ["🎯 Rinfresca dopo la rasatura", "💆 Spruzzare su viso e collo", USO_EST, "📏 Formato: 400 ml"] },
  { id: "cologne-thunder", nome: "RedOne Cologne – Thunderbolt", cat: "cologne", prezzo: 10, img: "redone-cologne-thunderbolt-BuuzVzyb.jpeg",
    desc: "Fresca ed energica, note floreali e fruttate.",
    dettagli: ["🎯 Rivitalizza la pelle", "💆 Spruzzare su viso e collo", USO_EST, "📏 Formato: 400 ml"] },
  { id: "gabri", nome: "Gabri After Shave Cream No.1", cat: "cologne", prezzo: 10, img: "gabri-aftershave-cologne-FINcBKOZ.jpeg",
    desc: "Crema-colonia dopobarba: calma il rossore e profuma.",
    dettagli: ["🎯 Lenisce dopo la rasatura", "💆 Massaggiare su viso e collo", USO_EST] },
  { id: "bros-avocado", nome: "Bros Peeling Avocado", cat: "viso", prezzo: 25, img: "bros-peeling-avocado-BaKTnTNQ.jpeg",
    desc: "Peeling all'avocado: pulisce a fondo e nutre.", dettagli: ["🎯 Pulizia profonda", USO_EST] },
  { id: "bros-strawberry", nome: "Bros Peeling Strawberry", cat: "viso", prezzo: 25, img: "bros-peeling-strawberry-xp0k7D6Q.jpeg",
    desc: "Peeling alla fragola: via le cellule morte, pelle più luminosa.", dettagli: ["🎯 Esfoliazione dolce", USO_EST] },
  { id: "fiora-scrub", nome: "Fiora Scrub Coconut & Coffee", cat: "viso", prezzo: 25, img: "fiora-scrub-coconut-coffee-Ck68jzhx.jpeg",
    desc: "Scrub cocco e caffè: esfolia e tonifica.", dettagli: ["🎯 Pelle rivitalizzata", USO_EST] },
  { id: "gogo-mask", nome: "GoGo Mask Coconut & Coffee", cat: "viso", prezzo: 20, img: "gogo-mask-Cuwe6X3n.jpeg",
    desc: "Maschera rigenerante che purifica in profondità.", dettagli: ["🎯 Purifica e rigenera", USO_EST] },
  { id: "collagen", nome: "Venos Collagen Elastin Cream", cat: "viso", prezzo: 30, img: "natures-bounty-collagen-CDLM-zeC.jpeg",
    desc: "Collagene ed elastina alla pesca, per viso, corpo e mani.", dettagli: ["🎯 Idrata e rassoda", USO_EST] },
  { id: "disaar", nome: "Disaar Vitamin C Serum", cat: "viso", prezzo: 5, img: "disaar-vitamin-c-serum-CrqXYTQc.jpeg", top: true,
    desc: "Vitamina C + acido ialuronico: illumina e uniforma.", dettagli: ["🎯 Pelle più luminosa", USO_EST] },
  { id: "csk", nome: "CSK Vitamin E Capsules", cat: "viso", prezzo: 15, img: "csk-vitamin-e-capsules-UV3Y92xz.jpeg",
    desc: "Capsule alla Vitamina E che nutrono e rigenerano.", dettagli: ["🎯 Nutre e contrasta i segni del tempo", USO_EST] },
];

const RECENSIONI = [
  { nome: "Samuele Arleo", quando: "6 mesi fa", testo: "Dopo più di 10 anni che li conosco posso solo dire, DA PAURA." },
  { nome: "Andrea De Vero", quando: "1 anno fa", testo: "Il migliore barbiere alla moda! Ragazzi bravissimi, simpatici. Da quando sono andato la prima volta, sono sempre tornato." },
  { nome: "Francesco Farag", quando: "7 mesi fa", testo: "Personale molto disponibile e professionale. Ambiente pulito e sempre curato. Da paura!" },
  { nome: "Gianluca", quando: "6 mesi fa", testo: "Molto professionali, attenti e precisi. Prezzi ottimi." },
  { nome: "Gigi Giannone", quando: "2 anni fa", testo: "Locale molto figo, pulito, bello! Ragazzi veloci e professionali, educati. Bravi!" },
  { nome: "Marco Cerroni", quando: "6 anni fa", testo: "Fantastico, veloci e veramente bravi, molto abili con gli attrezzi del mestiere ed ottimo rapporto qualità prezzo." },
];

/* =========================================================
   UTILITY
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const eur = (n) => n.toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "€";
const prezzo = (s) => s.max ? `${s.prezzo}–${s.max}€` : `${s.prezzo}€`;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const toastEl = $("#toast"); let toastT;
const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add("is-show"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-show"), 2400); };
const openWA = (number, text) => {
  const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  const w = window.open(url, "_blank", "noopener");
  if (!w) location.href = url;
};
const romeNow = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return new Date(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute);
};
const toMin = (t) => { const [a, b] = t.split(":").map(Number); return a * 60 + b; };
const ARROW = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

/* =========================================================
   NAV, MENU, REVEAL
   ========================================================= */
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const burger = $("#burger"), menu = $("#mobileMenu");
const setMenu = (open) => { burger.setAttribute("aria-expanded", open); menu.classList.toggle("is-open", open); document.body.style.overflow = open ? "hidden" : ""; };
burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
$$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));

const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px" });
const observe = (root = document) => $$(".reveal:not(.is-in)", root).forEach((el, i) => { el.style.transitionDelay = `${Math.min(i % 6, 5) * 70}ms`; io.observe(el); });

const spy = new IntersectionObserver((ents) => ents.forEach((e) => {
  if (e.isIntersecting) $$(".nav__links a").forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50%" });
["lavori", "sedi", "shop", "recensioni"].forEach((id) => spy.observe(document.getElementById(id)));

const countIO = new IntersectionObserver((ents) => ents.forEach((e) => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, t0 = performance.now();
  const step = (t) => { const k = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + (k === 1 && end === 10 ? "+" : ""); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); countIO.unobserve(el);
}), { threshold: 0.6 });
$$("[data-count]").forEach((el) => countIO.observe(el));

$("#year").textContent = new Date().getFullYear();

/* =========================================================
   APERTO ORA + ORARI + LISTINO
   ========================================================= */
function openState() {
  const now = romeNow(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
  const o = ORARI[d];
  if (o && m >= toMin(o[0]) && m < toMin(o[1])) return { open: true, text: `Aperti ora · fino alle ${o[1]}` };
  for (let i = 0; i < 8; i++) {
    const dd = (d + i) % 7, oo = ORARI[dd];
    if (!oo) continue;
    if (i === 0 && m >= toMin(oo[0])) continue;
    const when = i === 0 ? "oggi" : i === 1 ? "domani" : GIORNI[dd].toLowerCase();
    return { open: false, text: `Ora chiusi · riapriamo ${when} alle ${oo[0]}` };
  }
  return { open: false, text: "Chiusi" };
}
function renderOpen() {
  const s = openState();
  const html = `<span class="dot ${s.open ? "" : "dot--closed"}"></span>${s.text}`;
  $("#heroStatus").innerHTML = html;
  $("#openNow").innerHTML = html;
}
function renderHours() {
  const today = romeNow().getDay();
  $("#hoursList").innerHTML = [2, 3, 4, 5, 6, 0, 1].map((d) => {
    const o = ORARI[d];
    return `<li class="${d === today ? "is-today" : ""}"><span>${GIORNI[d]}</span>${o ? `<span>${o[0]} – ${o[1]}</span>` : `<span class="closed">Chiuso</span>`}</li>`;
  }).join("");
  $("#priceList").innerHTML = SERVIZI.map((s) => `<li><span>${esc(s.nome)}</span><span>${prezzo(s)}</span></li>`).join("");
}
renderOpen(); renderHours(); setInterval(renderOpen, 60000);

/* =========================================================
   PRENOTAZIONE — compare nello stesso spazio del titolo
   Passi: 1 sede · 2 servizio · 3 extra · 4 giorno/ora · 5 conferma
   ========================================================= */
const stage = $("#stage"), intro = $("#intro"), wizard = $("#wizard");
const mBar = $("#mobileBar");
const STEPS = 5;
const bk = { step: 1, sede: null, main: null, extra: new Set(), day: null, slot: null, name: "", note: "" };

const days = (() => {
  const base = romeNow(); base.setHours(0, 0, 0, 0);
  return Array.from({ length: 21 }, (_, i) => { const d = new Date(base); d.setDate(d.getDate() + i); return d; });
})();
const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString();
const fmtDay = (d) => d.toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });
function slotsFor(d) {
  const o = ORARI[d.getDay()]; if (!o) return [];
  const out = [];
  for (let m = toMin(o[0]); m <= toMin(o[1]) - 30; m += 30) {
    const t = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    if (!PAUSA.includes(t)) out.push(t);
  }
  return out;
}
const slotPast = (d, t) => { const now = romeNow(); return sameDay(d, now) && toMin(t) < now.getHours() * 60 + now.getMinutes() + 30; };
const dayFull = (d) => !ORARI[d.getDay()] || slotsFor(d).every((t) => slotPast(d, t));

const svc = (id) => SERVIZI.find((s) => s.id === id);
const sedeOf = () => SEDI.find((s) => s.id === bk.sede);
const chosen = () => [bk.main, ...bk.extra].filter(Boolean).map(svc);
const totals = () => {
  let min = 0, max = 0;
  chosen().forEach((s) => { min += s.prezzo; max += s.max || s.prezzo; });
  return { min, label: min === max ? `${min}€` : `${min}–${max}€` };
};

function openBooking(preset = {}) {
  if (preset.sede) bk.sede = preset.sede;
  if (preset.servizio) { bk.main = preset.servizio; bk.extra.delete(preset.servizio); }
  bk.step = !bk.sede ? 1 : !bk.main ? 2 : 3;
  stage.dataset.mode = "wizard";
  intro.hidden = true; wizard.hidden = false;
  mBar.classList.add("is-hidden");
  setMenu(false);
  renderWizard();
  scrollTo({ top: 0, behavior: "smooth" });
}
function closeBooking() {
  if (bk.step > STEPS) { Object.assign(bk, { sede: null, main: null, day: null, slot: null, note: "", done: null, step: 1 }); bk.extra.clear(); }
  stage.dataset.mode = "intro";
  wizard.hidden = true; intro.hidden = false;
  mBar.classList.remove("is-hidden");
}
function go(step) {
  bk.step = Math.max(1, Math.min(STEPS + 1, step));
  if (bk.step === 4 && !bk.day) bk.day = days.find((d) => !dayFull(d));
  renderWizard();
  const top = wizard.getBoundingClientRect().top;
  if (top < 0) scrollTo({ top: scrollY + top - 80, behavior: "smooth" });
}

const tile = ({ attr, foto, titolo, sotto = "", prezzo: p = "", badge = "", pressed = null, check = false }) => `
  <button type="button" class="tile" ${attr} ${pressed !== null ? `aria-pressed="${pressed}"` : ""}>
    <img src="${foto}" alt="" loading="lazy">
    ${badge ? `<span class="tile__badge">${esc(badge)}</span>` : ""}
    ${check ? `<span class="tile__check">✓</span>` : ""}
    ${p ? `<span class="tile__price">${p}</span>` : ""}
    <span class="tile__body"><b>${esc(titolo)}</b>${sotto ? `<small>${esc(sotto)}</small>` : ""}</span>
    ${!check ? `<span class="tile__go">${ARROW}</span>` : ""}
  </button>`;

function renderWizard() {
  const s = bk.step, sede = sedeOf(), main = bk.main && svc(bk.main), t = totals();
  $("#wzBar").style.width = `${Math.min(s / STEPS, 1) * 100}%`;
  $("#wzCount").textContent = s > STEPS ? "✓" : `${s}/${STEPS}`;
  $("#wzBack").disabled = s === 1 || s > STEPS;

  // foto a sinistra (in alto su mobile): cambia a ogni schermata
  const photo = { 1: FOTO.poltrona, 2: sede?.foto, 3: main?.foto, 4: sede?.foto, 5: main?.foto, 6: sede?.foto }[s] || FOTO.hero;
  const img = $("#wzPhoto");
  if (img.getAttribute("src") !== photo) { img.src = photo; img.style.animation = "none"; void img.offsetWidth; img.style.animation = ""; }
  const recap = [];
  if (sede) recap.push(`<span><i>Sede</i>${esc(sede.short)} · ${esc(sede.nome)}</span>`);
  if (main) recap.push(`<span><i>Servizi</i>${chosen().map((x) => esc(x.nome)).join(" + ")}</span>`);
  if (bk.slot && s >= 5) recap.push(`<span><i>Quando</i>${fmtDay(bk.day)} · ${bk.slot}</span>`);
  $("#wzRecap").innerHTML = recap.length ? recap.join("") : `<span class="wz__brand">Il tuo posto<br>ti aspetta</span>`;

  const body = $("#wzBody"), foot = $("#wzFoot");
  body.style.animation = "none"; void body.offsetWidth; body.style.animation = "";
  const totalHtml = `<div class="wz__total"><small>${chosen().length || 0} ${chosen().length === 1 ? "servizio" : "servizi"}</small><b>${t.min ? t.label : "0€"}</b></div>`;

  if (s === 1) {
    $("#wzTitle").textContent = "Dove ci vediamo?";
    $("#wzSub").textContent = "Tocca la foto della sede.";
    body.innerHTML = `<div class="tiles">${SEDI.map((x) => tile({ attr: `data-pick-sede="${x.id}"`, foto: x.foto, titolo: x.short, sotto: x.nome, badge: x.nuova ? "Nuova" : "", pressed: bk.sede === x.id })).join("")}</div>`;
    foot.innerHTML = "";
  }
  if (s === 2) {
    $("#wzTitle").textContent = "Cosa ti facciamo?";
    $("#wzSub").textContent = "Scegli il servizio principale, gli extra li aggiungi dopo.";
    body.innerHTML = `<div class="tiles tiles--3">${SERVIZI.map((x) => tile({ attr: `data-pick-main="${x.id}"`, foto: x.foto, titolo: x.nome, sotto: x.info, prezzo: prezzo(x), pressed: bk.main === x.id })).join("")}</div>`;
    foot.innerHTML = "";
  }
  if (s === 3) {
    $("#wzTitle").textContent = "Ci aggiungi qualcosa?";
    $("#wzSub").textContent = "Tocca le foto per aggiungere o togliere. Facoltativo.";
    body.innerHTML = `<div class="tiles tiles--3">${SERVIZI.filter((x) => x.id !== bk.main).map((x) => tile({ attr: `data-toggle="${x.id}"`, foto: x.foto, titolo: x.nome, prezzo: "+" + prezzo(x), pressed: bk.extra.has(x.id), check: true })).join("")}</div>`;
    foot.innerHTML = `${totalHtml}<button class="btn btn--gold" data-next>${bk.extra.size ? "Continua" : "Nessun extra, avanti"} ${ARROW}</button>`;
  }
  if (s === 4) {
    $("#wzTitle").textContent = "Quando passi?";
    $("#wzSub").textContent = "Tocca un orario e vai avanti.";
    const slots = bk.day ? slotsFor(bk.day) : [];
    const group = (lab, list) => list.length ? `<div class="slot-group"><span>${lab}</span><div class="slots">${list.map((x) => `<button type="button" class="slot" data-slot="${x}" aria-pressed="${bk.slot === x && sameDay(bk.day, bk.slotDay)}" ${slotPast(bk.day, x) ? "disabled" : ""}>${x}</button>`).join("")}</div></div>` : "";
    body.innerHTML = `
      <div class="days" role="listbox" aria-label="Giorno">${days.map((d, i) => {
        const lab = i === 0 ? "Oggi" : i === 1 ? "Domani" : d.toLocaleDateString("it-IT", { weekday: "short" }).replace(".", "");
        return `<button type="button" class="day" role="option" data-day="${i}" aria-selected="${sameDay(bk.day, d)}" ${dayFull(d) ? "disabled" : ""} aria-label="${fmtDay(d)}"><small>${lab}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString("it-IT", { month: "short" }).replace(".", "")}</small></button>`;
      }).join("")}</div>
      ${group("Mattina", slots.filter((x) => toMin(x) < 780))}
      ${group("Pomeriggio", slots.filter((x) => toMin(x) >= 780))}`;
    foot.innerHTML = "";
  }
  if (s === 5) {
    $("#wzTitle").textContent = "Ultimo passo";
    $("#wzSub").textContent = `${sede.short} · ${fmtDay(bk.day)} alle ${bk.slot}`;
    body.innerHTML = `
      <div class="field"><label for="bkName">Come ti chiami?</label><input id="bkName" autocomplete="name" placeholder="Nome e cognome" value="${esc(bk.name)}"></div>
      <div class="field"><label for="bkNote">Note per il barbiere <span class="muted">(facoltativo)</span></label><textarea id="bkNote" rows="2" placeholder="Es. sfumatura alta, lascia lunghezza sopra">${esc(bk.note)}</textarea></div>
      <div class="field"><label for="bkPhone">Telefono <span class="muted">(per eventuali cambi)</span></label><input id="bkPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="333 123 4567" value="${esc(bk.phone || "")}"></div>`;
    foot.innerHTML = `${totalHtml}<button class="btn btn--gold btn--lg" data-confirm ${canConfirm() ? "" : "disabled"}>Conferma prenotazione ${ARROW}</button>`;
    setTimeout(() => { const n = $("#bkName"); if (n && !n.value) n.focus({ preventScroll: true }); }, 350);
  }
  if (s === 6) {
    const d = bk.done;
    $("#wzTitle").textContent = "Sei prenotato!";
    $("#wzSub").textContent = `Ti aspettiamo, ${bk.name.trim().split(" ")[0]}.`;
    body.innerHTML = `
      <div class="bk-done">
        <div class="done-check"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div>
        <div class="receipt">
          <div><span>Codice</span><span>${d.code}</span></div>
          <div><span>Quando</span><span>${d.day} · ore ${d.slot}</span></div>
          <div><span>Dove</span><span>${esc(sede.short)} – ${esc(sede.nome)}</span></div>
          <div><span>Servizi</span><span>${chosen().map((x) => esc(x.nome)).join(" + ")}</span></div>
          <div><span>Da pagare in sede</span><span>${t.label}</span></div>
        </div>
        <p class="wz__note">Per spostare o annullare chiama la sede al ${sede.tel.replace(/(\d{3})(\d{3})(\d+)/, "$1 $2 $3")}.</p>
      </div>`;
    foot.innerHTML = `<button class="btn btn--ghost" data-again>Nuova prenotazione</button><button class="btn btn--gold" data-finish>Fatto ${ARROW}</button>`;
  }
}
const canConfirm = () => bk.name.trim().length > 1 && digitsOnly(bk.phone || "").length >= 9;
const digitsOnly = (v) => v.replace(/\D/g, "");

wizard.addEventListener("click", (e) => {
  const q = (sel) => e.target.closest(sel);
  let el;
  if ((el = q("[data-pick-sede]"))) { bk.sede = el.dataset.pickSede; renderWizard(); return setTimeout(() => go(bk.main ? 3 : 2), 180); }
  if ((el = q("[data-pick-main]"))) { bk.main = el.dataset.pickMain; bk.extra.delete(bk.main); renderWizard(); return setTimeout(() => go(3), 180); }
  if ((el = q("[data-toggle]"))) { const id = el.dataset.toggle; bk.extra.has(id) ? bk.extra.delete(id) : bk.extra.add(id); return renderWizard(); }
  if (q("[data-next]")) return go(bk.step + 1);
  if ((el = q("[data-day]"))) { bk.day = days[+el.dataset.day]; return renderWizard(); }
  if ((el = q("[data-slot]"))) { bk.slot = el.dataset.slot; bk.slotDay = bk.day; renderWizard(); return setTimeout(() => go(5), 220); }
  if (q("[data-confirm]")) return confirmBooking();
  if (q("[data-again]")) { Object.assign(bk, { sede: null, main: null, day: null, slot: null, note: "", done: null }); bk.extra.clear(); return go(1); }
  if (q("[data-finish]")) { Object.assign(bk, { sede: null, main: null, day: null, slot: null, note: "", done: null, step: 1 }); bk.extra.clear(); return closeBooking(); }
});
wizard.addEventListener("input", (e) => {
  if (e.target.id === "bkName") bk.name = e.target.value;
  if (e.target.id === "bkPhone") bk.phone = e.target.value;
  if (e.target.id === "bkNote") bk.note = e.target.value;
  const b = $("[data-confirm]"); if (b) b.disabled = !canConfirm();
});
$("#wzBack").addEventListener("click", () => go(bk.step - 1));
$("#wzClose").addEventListener("click", closeBooking);

// DEMO: la prenotazione si conferma qui, senza inviare dati a nessun server.
// Per renderla reale va collegata a un gestionale/calendario.
function confirmBooking() {
  if (!canConfirm()) return;
  const btn = $("[data-confirm]");
  btn.disabled = true; btn.classList.add("is-loading"); btn.innerHTML = "Confermo…";
  setTimeout(() => {
    const dayTxt = fmtDay(bk.day);
    bk.done = { code: "IM-" + Math.random().toString(36).slice(2, 7).toUpperCase(), day: dayTxt.charAt(0).toUpperCase() + dayTxt.slice(1), slot: bk.slot };
    store.set("im_name", bk.name.trim()); store.set("im_phone", bk.phone || "");
    go(6);
  }, 900);
}
bk.name = store.get("im_name", "");
bk.phone = store.get("im_phone", "");

// tutti i pulsanti "Prenota"
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-book], [data-book-service], [data-book-sede]");
  if (!b) return;
  e.preventDefault();
  openBooking({ servizio: b.dataset.bookService, sede: b.dataset.bookSede });
});
addEventListener("keydown", (e) => { if (e.key === "Escape" && !wizard.hidden && !$("#productModal").open) closeBooking(); });

/* =========================================================
   GALLERIA + SEDI
   ========================================================= */
$("#gallery").innerHTML = GALLERIA.map((g) => `
  <button class="shot reveal" ${g.servizio ? `data-book-service="${g.servizio}"` : ""} ${g.sede ? `data-book-sede="${g.sede}"` : ""} aria-label="${esc(g.testo)}: prenota">
    <img src="${g.foto}" alt="${esc(g.testo)}" loading="lazy">
    <span>${esc(g.testo)}<i>Prenota qui</i></span>
  </button>`).join("");

$("#sediGrid").innerHTML = SEDI.map((s, i) => `
  <article class="sede reveal ${i === 0 ? "is-active" : ""}" data-loc="${s.id}">
    <div class="sede__photo">
      <img src="${s.foto}" alt="Sede ${esc(s.short)}" loading="lazy">
      ${s.nuova ? `<span class="tile__badge">Apre a breve</span>` : ""}
      <button class="sede__map" data-map="${s.id}">Vedi sulla mappa</button>
    </div>
    <div class="sede__body">
      <span class="sede__label">${esc(s.label)} · ${esc(s.short)}</span>
      <h3>${esc(s.nome)}</h3>
      <p>${esc(s.citta)}</p>
      <p>🚇 ${esc(s.metro)}</p>
      <div class="sede__actions">
        <a href="tel:+39${s.tel}">Chiama</a>
        <a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.maps)}" target="_blank" rel="noopener">Indicazioni</a>
        <button class="sede__book" data-book-sede="${s.id}">Prenota a ${esc(s.short)}</button>
      </div>
    </div>
  </article>`).join("");
$("#sediGrid").addEventListener("click", (e) => {
  const b = e.target.closest("[data-map]"); if (!b) return;
  const s = SEDI.find((x) => x.id === b.dataset.map);
  $("#mapFrame").src = `https://maps.google.com/maps?q=${encodeURIComponent(s.maps)}&z=15&output=embed`;
  $$(".sede").forEach((el) => el.classList.toggle("is-active", el.dataset.loc === s.id));
  $("#mapFrame").scrollIntoView({ behavior: "smooth", block: "center" });
});

/* =========================================================
   SHOP
   ========================================================= */
let shopCat = "all", shopQ = "", shopSort = "pop";
const catName = (id) => CATS.find((c) => c.id === id)?.nome || "";
const minPrice = (p) => p.varianti?.some((v) => v.prezzo) ? Math.min(...p.varianti.map((v) => v.prezzo || p.prezzo)) : p.prezzo;
const hasRange = (p) => p.varianti?.some((v) => v.prezzo && v.prezzo !== p.prezzo);

function renderTabs() {
  $("#shopTabs").innerHTML = [{ id: "all", nome: "Tutto" }, ...CATS].map((c) => {
    const n = c.id === "all" ? PRODOTTI.length : PRODOTTI.filter((p) => p.cat === c.id).length;
    return `<button class="tab" role="tab" data-cat="${c.id}" aria-selected="${shopCat === c.id}">${esc(c.nome)}<small>${n}</small></button>`;
  }).join("");
}
function renderProducts() {
  const q = shopQ.toLowerCase();
  let list = PRODOTTI.filter((p) => (shopCat === "all" || p.cat === shopCat) && (!q || (p.nome + " " + p.desc).toLowerCase().includes(q)));
  if (shopSort === "asc") list.sort((a, b) => minPrice(a) - minPrice(b));
  else if (shopSort === "desc") list.sort((a, b) => minPrice(b) - minPrice(a));
  else list.sort((a, b) => (b.top ? 1 : 0) - (a.top ? 1 : 0));
  $("#shopEmpty").hidden = list.length > 0;
  $("#productGrid").innerHTML = list.map((p) => `
    <article class="product" data-pid="${p.id}" tabindex="0" aria-label="${esc(p.nome)}, ${eur(minPrice(p))}">
      <div class="product__media">
        <img src="${IMG + p.img}" alt="${esc(p.nome)}" loading="lazy">
        ${p.tag ? `<span class="product__tag">${esc(p.tag)}</span>` : p.top ? `<span class="product__tag">Il più scelto</span>` : ""}
      </div>
      <div class="product__body">
        <span class="product__cat">${esc(catName(p.cat))}</span>
        <h3>${esc(p.nome)}</h3>
        <p>${esc(p.desc)}</p>
        ${p.varianti?.[0]?.col ? `<div class="swatches">${p.varianti.map((v) => `<i style="background:${v.col}" title="${esc(v.nome)}"></i>`).join("")}</div>` : ""}
        <div class="product__foot">
          <span class="product__price">${hasRange(p) ? "<small>da</small>" : ""}${eur(minPrice(p))}</span>
          <button class="product__add" data-quick="${p.id}" aria-label="Aggiungi ${esc(p.nome)} al carrello">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      </div>
    </article>`).join("");
}
$("#shopTabs").addEventListener("click", (e) => { const t = e.target.closest("[data-cat]"); if (!t) return; shopCat = t.dataset.cat; renderTabs(); renderProducts(); });
$("#shopSearch").addEventListener("input", (e) => { shopQ = e.target.value.trim(); renderProducts(); });
$("#shopSort").addEventListener("change", (e) => { shopSort = e.target.value; renderProducts(); });
$("#productGrid").addEventListener("click", (e) => {
  const quick = e.target.closest("[data-quick]"), card = e.target.closest("[data-pid]");
  if (quick) {
    e.stopPropagation();
    const p = PRODOTTI.find((x) => x.id === quick.dataset.quick);
    return p.varianti ? openProduct(p.id) : addToCart(p, null, 1);
  }
  if (card) openProduct(card.dataset.pid);
});
$("#productGrid").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches("[data-pid]")) openProduct(e.target.dataset.pid); });

const modal = $("#productModal");
let pm = { p: null, v: null, qty: 1 };
function openProduct(id) { const p = PRODOTTI.find((x) => x.id === id); pm = { p, v: p.varianti ? 0 : null, qty: 1 }; renderPM(); modal.showModal(); }
function renderPM() {
  const { p, v, qty } = pm; const vv = v !== null ? p.varianti[v] : null;
  $("#pmImg").src = IMG + (vv?.img || p.img); $("#pmImg").alt = p.nome;
  $("#pmCat").textContent = catName(p.cat);
  $("#pmTitle").textContent = p.nome;
  $("#pmPrice").textContent = eur((vv?.prezzo || p.prezzo) * qty);
  $("#pmDesc").textContent = vv?.desc ? `${p.desc} ${vv.nome}: ${vv.desc}` : p.desc;
  $("#pmVariants").innerHTML = p.varianti ? p.varianti.map((x, i) => `<button type="button" class="variant" data-v="${i}" aria-pressed="${i === v}">${x.col ? `<i style="background:${x.col}"></i>` : ""}${esc(x.nome)}${x.prezzo ? ` · ${eur(x.prezzo)}` : ""}</button>`).join("") : "";
  $("#pmDetails").innerHTML = p.dettagli.map((d) => `<li>${esc(d)}</li>`).join("");
  $("#pmQty").textContent = qty;
}
$("#pmVariants").addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (b) { pm.v = +b.dataset.v; renderPM(); } });
$("#pmMinus").addEventListener("click", () => { pm.qty = Math.max(1, pm.qty - 1); renderPM(); });
$("#pmPlus").addEventListener("click", () => { pm.qty = Math.min(20, pm.qty + 1); renderPM(); });
$("#pmAdd").addEventListener("click", () => { addToCart(pm.p, pm.v, pm.qty); modal.close(); });
modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest("[data-close]")) modal.close(); });

/* ---------- carrello ---------- */
let cart = store.get("im_cart", []);
const lineKey = (pid, v) => `${pid}::${v ?? ""}`;
const lineInfo = (l) => {
  const p = PRODOTTI.find((x) => x.id === l.pid); if (!p) return null;
  const vv = l.v !== null && l.v !== undefined ? p.varianti?.[l.v] : null;
  return { p, vv, price: vv?.prezzo || p.prezzo, img: IMG + (vv?.img || p.img), name: p.nome + (vv ? ` – ${vv.nome}` : "") };
};
function addToCart(p, v, qty) {
  const ex = cart.find((l) => lineKey(l.pid, l.v) === lineKey(p.id, v));
  ex ? (ex.qty = Math.min(20, ex.qty + qty)) : cart.push({ pid: p.id, v, qty });
  saveCart();
  const vv = v !== null ? p.varianti?.[v] : null;
  toast(`✓ ${p.nome}${vv ? " " + vv.nome : ""} nel carrello`);
  $$(".cart-count").forEach((c) => { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); });
}
function saveCart() { cart = cart.filter((l) => lineInfo(l)); store.set("im_cart", cart); renderCart(); }
function renderCart() {
  const count = cart.reduce((a, l) => a + l.qty, 0);
  const total = cart.reduce((a, l) => a + lineInfo(l).price * l.qty, 0);
  $$(".cart-count").forEach((c) => { c.hidden = !count; c.textContent = count; });
  $("#cartTotal").textContent = eur(total);
  $("#cartFoot").hidden = !count;
  $("#cartItems").innerHTML = count ? cart.map((l, i) => {
    const info = lineInfo(l);
    return `<div class="cart-item">
      <img src="${info.img}" alt="">
      <div><b>${esc(info.name)}</b><small>${eur(info.price)} cad.</small></div>
      <div class="cart-item__right">
        <b>${eur(info.price * l.qty)}</b>
        <div class="qty qty--sm"><button data-dec="${i}" aria-label="Diminuisci">−</button><span>${l.qty}</span><button data-inc="${i}" aria-label="Aumenta">+</button></div>
      </div>
    </div>`;
  }).join("") : `<div class="cart-empty">
      <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>
      Il carrello è vuoto.<br><a href="#shop" class="btn btn--ghost btn--sm" style="margin-top:16px" data-closecart>Vai allo shop</a></div>`;
}
$("#cartItems").addEventListener("click", (e) => {
  const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
  if (inc) { cart[+inc.dataset.inc].qty = Math.min(20, cart[+inc.dataset.inc].qty + 1); saveCart(); }
  if (dec) { const l = cart[+dec.dataset.dec]; l.qty -= 1; if (l.qty < 1) cart.splice(+dec.dataset.dec, 1); saveCart(); }
  if (e.target.closest("[data-closecart]")) setCart(false);
});
const drawer = $("#cartDrawer"), backdrop = $("#drawerBackdrop");
function setCart(open) { drawer.classList.toggle("is-open", open); backdrop.classList.toggle("is-open", open); drawer.setAttribute("aria-hidden", !open); document.body.style.overflow = open ? "hidden" : ""; if (open) setTimeout(() => $("#closeCart").focus(), 50); }
$("#openCart").addEventListener("click", () => setCart(true));
$("#mobileCart").addEventListener("click", () => setCart(true));
$("#closeCart").addEventListener("click", () => setCart(false));
backdrop.addEventListener("click", () => setCart(false));
addEventListener("keydown", (e) => { if (e.key === "Escape") { setCart(false); setMenu(false); } });

/* =========================================================
   CHECKOUT DI PROVA — nessun pagamento reale.
   I dati della carta non vengono inviati né salvati: servono solo
   a simulare il flusso. Per pagamenti veri va collegato Stripe.
   ========================================================= */
const SPEDIZIONE = 5.9;          // costo spedizione (modificabile)
const SPEDIZIONE_GRATIS = 49;    // spedizione gratis sopra questa cifra
const co = $("#checkout");
let coStep = 1;
const subtotal = () => cart.reduce((a, l) => a + lineInfo(l).price * l.qty, 0);
const isShip = () => $('input[name="delivery"]:checked').value === "ship";
const shipCost = () => (isShip() && subtotal() < SPEDIZIONE_GRATIS ? SPEDIZIONE : 0);

$("#pickupSede").innerHTML = SEDI.filter((s) => !s.nuova).map((s) => `<option value="${s.id}">${esc(s.short)} – ${esc(s.nome)}</option>`).join("");
$("#shipPrice").textContent = `${eur(SPEDIZIONE)}, gratis sopra ${SPEDIZIONE_GRATIS}€`;
$$('input[name="delivery"]').forEach((r) => r.addEventListener("change", () => {
  $("#pickupField").hidden = isShip(); $("#shipFields").hidden = !isShip(); renderCoSummary();
}));

function renderCoSummary() {
  $("#coItems").innerHTML = cart.map((l) => { const i = lineInfo(l); return `
    <div class="co-item"><div class="co-item__img"><img src="${i.img}" alt=""><i>${l.qty}</i></div><b>${esc(i.name)}</b><span>${eur(i.price * l.qty)}</span></div>`; }).join("");
  const sub = subtotal(), sh = shipCost();
  $("#coSub").textContent = eur(sub);
  $("#coShip").textContent = !isShip() ? "Ritiro gratis" : sh ? eur(sh) : "Gratis";
  $("#coTotal").textContent = eur(sub + sh);
  $("#payBtn span").textContent = `Paga ${eur(sub + sh)}`;
}
function setCoStep(n) {
  coStep = n;
  [1, 2, 3].forEach((i) => { $("#coStep" + i).hidden = i !== n; });
  $$("#coSteps li").forEach((li, i) => li.classList.toggle("is-on", i < n));
  $("#coBack").disabled = n !== 2;
  $(".co__main").scrollTop = 0; $(".co").scrollTop = 0;
}
function openCheckout() {
  if (!cart.length) return;
  setCart(false);
  const n = store.get("im_name", ""); if (n && !$("#coName").value) $("#coName").value = n;
  renderCoSummary(); setCoStep(1);
  co.showModal();
}
function closeCheckout() { co.close(); clearCard(); }
$("#checkoutBtn").addEventListener("click", openCheckout);
$("#coClose").addEventListener("click", closeCheckout);
$("#coBack").addEventListener("click", () => setCoStep(1));
$("#coFinish").addEventListener("click", closeCheckout);
co.addEventListener("cancel", () => clearCard());
$(".co__summary h3").addEventListener("click", () => $(".co__summary").classList.toggle("is-open"));

// passo 1: dati e consegna
const mark = (el, ok) => { el.classList.toggle("is-bad", !ok); return ok; };
$("#coStep1").addEventListener("submit", (e) => {
  e.preventDefault();
  const checks = [
    mark($("#coName"), $("#coName").value.trim().length > 2),
    mark($("#coPhone"), $("#coPhone").value.replace(/\D/g, "").length >= 9),
    mark($("#coEmail"), /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($("#coEmail").value.trim())),
  ];
  if (isShip()) checks.push(
    mark($("#coAddr"), $("#coAddr").value.trim().length > 4),
    mark($("#coCap"), /^\d{5}$/.test($("#coCap").value.trim())),
    mark($("#coCity"), $("#coCity").value.trim().length > 1),
    mark($("#coProv"), /^[a-zA-Z]{2}$/.test($("#coProv").value.trim())),
  );
  if (checks.includes(false)) { $("#coErr1").textContent = "Controlla i campi in rosso."; return; }
  $("#coErr1").textContent = "";
  store.set("im_name", $("#coName").value.trim());
  $("#ccName").value ||= $("#coName").value.trim();
  updateCard(); setCoStep(2);
  setTimeout(() => $("#ccNumber").focus(), 300);
});

// passo 2: carta (formattazione + anteprima + controlli)
const digits = (v) => v.replace(/\D/g, "");
const brandOf = (n) => /^3[47]/.test(n) ? "AMEX" : /^4/.test(n) ? "VISA" : /^(5[1-5]|2[2-7])/.test(n) ? "Mastercard" : "";
// DEMO: accetta qualsiasi numero (basta che abbia almeno 12 cifre)
const cardOk = (n) => n.length >= 12;
function updateCard() {
  const n = digits($("#ccNumber").value), brand = brandOf(n);
  const groups = brand === "AMEX" ? [4, 6, 5] : [4, 4, 4, 4];
  let out = [], i = 0; groups.forEach((g) => { out.push(n.slice(i, i + g)); i += g; });
  const masked = groups.map((g, k) => (out[k] || "").padEnd(g, "•")).join(" ");
  $("#cpNumber").textContent = masked;
  $("#cpBrand").textContent = brand;
  $("#cpName").textContent = $("#ccName").value.trim().toUpperCase() || "NOME COGNOME";
  $("#cpExp").textContent = $("#ccExp").value || "MM/AA";
  $("#cpCvc").textContent = $("#ccCvc").value.replace(/./g, "•") || "•••";
}
$("#ccNumber").addEventListener("input", (e) => {
  const n = digits(e.target.value).slice(0, brandOf(digits(e.target.value)) === "AMEX" ? 15 : 16);
  const g = brandOf(n) === "AMEX" ? [4, 6, 5] : [4, 4, 4, 4];
  let parts = [], i = 0; g.forEach((x) => { if (n.slice(i, i + x)) parts.push(n.slice(i, i + x)); i += x; });
  e.target.value = parts.join(" ");
  e.target.classList.toggle("is-ok", cardOk(n)); e.target.classList.remove("is-bad");
  updateCard();
});
$("#ccExp").addEventListener("input", (e) => {
  let v = digits(e.target.value).slice(0, 4);
  if (v.length === 1 && +v > 1) v = "0" + v;
  e.target.value = v.length > 2 ? v.slice(0, 2) + "/" + v.slice(2) : v;
  e.target.classList.remove("is-bad"); updateCard();
});
$("#ccCvc").addEventListener("input", (e) => { e.target.value = digits(e.target.value).slice(0, 4); e.target.classList.remove("is-bad"); updateCard(); });
$("#ccName").addEventListener("input", updateCard);
$("#ccCvc").addEventListener("focus", () => $("#cardPreview").classList.add("is-flipped"));
$("#ccCvc").addEventListener("blur", () => $("#cardPreview").classList.remove("is-flipped"));

function expValid(v) {
  const m = /^(\d{2})\/(\d{2})$/.exec(v); if (!m) return false;
  const mm = +m[1], yy = 2000 + +m[2]; if (mm < 1 || mm > 12) return false;
  return true; // DEMO: nessun controllo sulla data
}
function clearCard() { ["#ccNumber", "#ccExp", "#ccCvc"].forEach((s) => { $(s).value = ""; $(s).classList.remove("is-ok", "is-bad"); }); updateCard(); }

$("#coStep2").addEventListener("submit", (e) => {
  e.preventDefault();
  const n = digits($("#ccNumber").value), brand = brandOf(n);
  const ok = [
    mark($("#ccNumber"), cardOk(n)),
    mark($("#ccExp"), expValid($("#ccExp").value)),
    mark($("#ccCvc"), /^\d{3,4}$/.test($("#ccCvc").value)),
    mark($("#ccName"), $("#ccName").value.trim().length > 2),
  ];
  if (ok.includes(false)) { $("#coErr2").textContent = !ok[0] ? "Inserisci almeno 12 cifre." : "Controlla i campi in rosso."; return; }
  $("#coErr2").textContent = "";
  const btn = $("#payBtn"); btn.classList.add("is-loading"); btn.disabled = true;
  setTimeout(() => {
    btn.classList.remove("is-loading"); btn.disabled = false;
    completeOrder(brand, n.slice(-4));
  }, 1800);
});

function completeOrder(brand, last4) {
  const order = "IM-" + Date.now().toString(36).toUpperCase().slice(-6);
  const sub = subtotal(), sh = shipCost(), ship = isShip();
  const sede = SEDI.find((s) => s.id === $("#pickupSede").value);
  const where = ship
    ? `${$("#coAddr").value.trim()}, ${$("#coCap").value.trim()} ${$("#coCity").value.trim()} (${$("#coProv").value.trim().toUpperCase()})`
    : `${sede.short} – ${sede.nome}`;
  $("#coDoneText").textContent = ship
    ? `Riceverai la conferma a ${$("#coEmail").value.trim()}. Spediamo in 2–4 giorni lavorativi.`
    : `Ti scriviamo al ${$("#coPhone").value.trim()} quando è pronto da ritirare.`;
  $("#coReceipt").innerHTML = `
    <div><span>Ordine</span><span>${order}</span></div>
    <div><span>Pagato con</span><span>${brand || "Carta"} •••• ${last4}</span></div>
    <div><span>${ship ? "Spedizione a" : "Ritiro a"}</span><span>${esc(where)}</span></div>
    <div><span>Articoli</span><span>${cart.reduce((a, l) => a + l.qty, 0)}</span></div>
    <div><span>Totale</span><span>${eur(sub + sh)}</span></div>`;
  clearCard();
  cart = []; saveCart();
  setCoStep(3);
  $$("#coSteps li").forEach((li) => li.classList.add("is-on"));
}

/* =========================================================
   RECENSIONI
   ========================================================= */
$("#reviews").innerHTML = RECENSIONI.map((r) => `
  <article class="review">
    <span class="stars">★★★★★</span>
    <blockquote>${esc(r.testo)}</blockquote>
    <footer><span class="avatar">${esc(r.nome[0])}</span><div><b>${esc(r.nome)}</b><small>Google · ${esc(r.quando)}</small></div></footer>
  </article>`).join("");
const revScroll = (dir) => { const el = $("#reviews"); el.scrollBy({ left: dir * ($(".review", el).offsetWidth + 18), behavior: "smooth" }); };
$("#revPrev").addEventListener("click", () => revScroll(-1));
$("#revNext").addEventListener("click", () => revScroll(1));

/* =========================================================
   INIT
   ========================================================= */
renderTabs();
renderProducts();
renderCart();
observe();
})();
