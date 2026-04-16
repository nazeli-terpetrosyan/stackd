/* ============ MENU DATA ============ */
const UNS = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const MENU = [
  // Burgers
  { id:"double-stackd", cat:"burgers", name:"Double Stack'd", desc:"Two smashed patties, melted American, pickles, house sauce.", price:12.50, img:UNS("1568901346375-23c9450c58cd"), tag:"HOT", sig:true, customizable:"burger" },
  { id:"og-smash", cat:"burgers", name:"OG Smash", desc:"The one that started it all. Single, honest, loud.", price:9.00, img:UNS("1550547660-d9450f859349"), sig:true, customizable:"burger" },
  { id:"triple-bacon", cat:"burgers", name:"Triple Bacon Meltdown", desc:"Three patties. Six bacon strips. One regret.", price:15.50, img:UNS("1586190848861-99aa4a171e90"), tag:"NEW", sig:true, customizable:"burger" },
  { id:"shroom-stack", cat:"burgers", name:"Shroom Stack", desc:"Swiss, grilled shrooms, truffle mayo. Adult behavior.", price:13.00, img:UNS("1565299507177-b0ac66763828"), customizable:"burger" },
  { id:"quad-stack", cat:"burgers", name:"The Quad Stack", desc:"4 patties. 4 cheeses. One long night.", price:16.50, img:UNS("1520072959219-c595dc870360"), tag:"NEW", customizable:"burger" },

  // Chicken
  { id:"chickn-crunch", cat:"chicken", name:"Chick'n Crunch", desc:"Buttermilk brined, double-dipped, violently crispy.", price:11.50, img:UNS("1606755962773-d324e0a13086"), tag:"HOT", sig:true, customizable:"chicken" },
  { id:"nashville-hot", cat:"chicken", name:"Nashville Nuclear", desc:"Acid green hot oil. You've been warned.", price:12.00, img:UNS("1569058242253-92a9c755a0ec"), customizable:"chicken" },
  { id:"chickn-pop", cat:"chicken", name:"Pop'n Chick'n (8pc)", desc:"Poppable, saucy, shareable. (You won't share.)", price:8.50, img:UNS("1562967916-eb82221dfb92"), customizable:"chicken" },
  { id:"chickn-wrap", cat:"chicken", name:"Crunch Wrap", desc:"Crispy tender, slaw, ranch. Rolled tight.", price:10.00, img:UNS("1565299585323-38d6b0865b47"), customizable:"chicken" },

  // Sides
  { id:"dirty-fries", cat:"sides", name:"Loaded Dirty Fries", desc:"Cheese, bacon bits, scallions, sriracha drizzle.", price:7.50, img:UNS("1630384060421-cb20d0e0649d"), tag:"HOT", sig:true, customizable:"side" },
  { id:"og-fries", cat:"sides", name:"OG Fries", desc:"Golden, salted, perfect. Don't overthink it.", price:4.00, img:UNS("1541592106381-b31e9677c0e5"), customizable:"side" },
  { id:"tots", cat:"sides", name:"Crispy Tots", desc:"Tiny cylinders of joy. With chipotle mayo.", price:5.50, img:UNS("1518013431117-eb1465fa5752"), customizable:"side" },
  { id:"onion-rings", cat:"sides", name:"Beer-Battered Rings", desc:"Halos for your burger. Extra crunchy.", price:5.00, img:UNS("1528735602780-2552fd46c7af"), customizable:"side" },

  // Drinks
  { id:"oreo-shake", cat:"drinks", name:"Oreo Shake", desc:"Cookies, cream, a suspicious amount of sugar.", price:6.50, img:UNS("1572490122747-3968b75cc699"), sig:true, customizable:"drink" },
  { id:"strawberry-shake", cat:"drinks", name:"Strawberry Riot", desc:"Fresh strawberry, vanilla, whipped peak.", price:6.50, img:UNS("1572490122747-3968b75cc699"), customizable:"drink" },
  { id:"cola", cat:"drinks", name:"Ice Cold Cola", desc:"Classic. Bubbly. Non-negotiable.", price:3.00, img:UNS("1581636625402-29b2a704ef13"), customizable:"drink" },
  { id:"lemonade", cat:"drinks", name:"Pink Lemonade", desc:"Sweet, tart, pretends to be healthy.", price:3.50, img:UNS("1525373698358-041e3a460346"), customizable:"drink" },

  // Combos
  { id:"classic-combo", cat:"combos", name:"The Classic Combo", desc:"OG Smash + OG Fries + Cola. The safe choice.", price:14.00, img:UNS("1561758033-d89a9ad46330"), customizable:"combo" },
  { id:"late-combo", cat:"combos", name:"Late-Night Combo", desc:"Double Stack'd + Dirty Fries + Shake. 10pm–3am only.", price:12.00, img:UNS("1568901346375-23c9450c58cd"), tag:"HOT", customizable:"combo" },
  { id:"family-combo", cat:"combos", name:"Squad Stack (Feeds 4)", desc:"4 burgers, 4 fries, 4 drinks, 0 small talk.", price:42.00, img:UNS("1571091718767-18b5b1457add"), customizable:"combo" },
  { id:"veg-combo", cat:"combos", name:"Green Light Combo", desc:"Shroom Stack + Fries + Lemonade. Still stacked.", price:15.50, img:UNS("1565299507177-b0ac66763828"), customizable:"combo" },
];

/* ============ CUSTOMIZATION OPTIONS ============ */
const OPTIONS = {
  burger:{
    sizes:[{id:"s",name:"Single",price:0},{id:"d",name:"Double",price:3},{id:"t",name:"Triple",price:6}],
    sauces:[
      {id:"house",name:"House",price:.5},{id:"ketchup",name:"Ketchup",price:0},
      {id:"chipotle",name:"Chipotle Mayo",price:.5},{id:"acid",name:"Acid Green Hot 🔥",price:.75},
      {id:"bbq",name:"Smoke BBQ",price:.5},{id:"garlic",name:"Garlic Aioli",price:.5}
    ],
    extras:[
      {id:"cheese",name:"Extra Cheese",price:1.5},{id:"bacon",name:"Bacon",price:2},
      {id:"jalapeno",name:"Jalapeños",price:.75},{id:"onions",name:"Crispy Onions",price:1},
      {id:"avocado",name:"Avocado",price:2},{id:"egg",name:"Fried Egg",price:1.5}
    ],
  },
  chicken:{
    sizes:[{id:"reg",name:"Regular",price:0},{id:"big",name:"Big Boy",price:3}],
    sauces:[
      {id:"ranch",name:"Ranch",price:0},{id:"honey",name:"Honey Mustard",price:.5},
      {id:"buffalo",name:"Buffalo",price:.5},{id:"acid",name:"Acid Green Hot 🔥",price:.75},
      {id:"bbq",name:"Smoke BBQ",price:.5}
    ],
    extras:[
      {id:"slaw",name:"Slaw",price:1},{id:"pickles",name:"Pickle Pile",price:.75},
      {id:"cheese",name:"Melted Cheese",price:1.5},{id:"jalapeno",name:"Jalapeños",price:.75}
    ],
  },
  side:{
    sizes:[{id:"reg",name:"Regular",price:0},{id:"big",name:"Big",price:2},{id:"share",name:"Shareable",price:4}],
    sauces:[
      {id:"ketchup",name:"Ketchup",price:0},{id:"chipotle",name:"Chipotle Mayo",price:.5},
      {id:"cheese",name:"Cheese Sauce",price:1},{id:"acid",name:"Acid Green Hot 🔥",price:.75},
      {id:"ranch",name:"Ranch",price:.5}
    ],
    extras:[
      {id:"bacon",name:"Bacon Bits",price:1.5},{id:"cheese",name:"Extra Cheese",price:1},
      {id:"jalapeno",name:"Jalapeños",price:.75},{id:"scallion",name:"Scallions",price:.5}
    ],
  },
  drink:{
    sizes:[{id:"reg",name:"Regular",price:0},{id:"big",name:"Big",price:1.5},{id:"huge",name:"Huge",price:2.5}],
    sauces:[],
    extras:[
      {id:"whip",name:"Whipped Cream",price:.75},{id:"sprinkles",name:"Sprinkles",price:.5},
      {id:"shot",name:"Extra Shot",price:1.5},{id:"cherry",name:"Cherry on top",price:.5}
    ],
  },
  combo:{
    sizes:[{id:"reg",name:"Regular",price:0},{id:"big",name:"Go Big",price:4}],
    sauces:[
      {id:"house",name:"House",price:0},{id:"acid",name:"Acid Green Hot 🔥",price:.75},
      {id:"bbq",name:"Smoke BBQ",price:.5}
    ],
    extras:[
      {id:"cheese",name:"Add Cheese",price:1.5},{id:"bacon",name:"Add Bacon",price:2},
      {id:"upsize",name:"Upsize Shake",price:1.5}
    ],
  },
};

/* ============ RENDER SIGNATURE DROPS ============ */
const sigGrid = document.getElementById("sigGrid");
MENU.filter(m => m.sig).slice(0,6).forEach(item => {
  const el = document.createElement("article");
  el.className = "sig-card reveal";
  el.innerHTML = `
    <div class="sig-card__img">
      ${item.tag ? `<span class="sig-card__tag ${item.tag==='HOT'?'sig-card__tag--hot':'sig-card__tag--new'}">${item.tag}</span>` : ''}
      <img src="${item.img}" alt="${item.name}" loading="lazy"/>
    </div>
    <h3 class="sig-card__name">${item.name}</h3>
    <p class="sig-card__desc">${item.desc}</p>
    <div class="sig-card__foot">
      <span class="sig-card__price">$${item.price.toFixed(2)}</span>
      <button class="sig-card__cust" data-open="${item.id}">+ Customize →</button>
    </div>`;
  sigGrid.appendChild(el);
});

/* ============ RENDER FULL MENU ============ */
const menuGrid = document.getElementById("menuGrid");
function renderMenu(cat){
  menuGrid.innerHTML = "";
  MENU.filter(m => m.cat === cat).forEach(item => {
    const el = document.createElement("button");
    el.className = "menu-item reveal in";
    el.dataset.open = item.id;
    el.innerHTML = `
      <div class="menu-item__img"><img src="${item.img}" alt="${item.name}" loading="lazy"/></div>
      <div class="menu-item__body">
        <div>
          <div class="menu-item__name">${item.name}</div>
          <div class="menu-item__desc">${item.desc}</div>
        </div>
        <div class="menu-item__foot">
          <span class="menu-item__price">$${item.price.toFixed(2)}</span>
          <span class="menu-item__add" aria-hidden="true">+</span>
        </div>
      </div>`;
    menuGrid.appendChild(el);
  });
}
renderMenu("burgers");

/* ============ TAB SWITCHING ============ */
document.getElementById("tabs").addEventListener("click", e => {
  const tab = e.target.closest(".tab");
  if (!tab) return;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  renderMenu(tab.dataset.cat);
});

/* ============ CUSTOMIZER MODAL ============ */
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalCat = document.getElementById("modalCat");
const modalTotal = document.getElementById("modalTotal");
const sizeOpts = document.getElementById("sizeOpts");
const sauceOpts = document.getElementById("sauceOpts");
const extraOpts = document.getElementById("extraOpts");
const sauceGroup = sauceOpts.closest(".opt-group");

let current = null;
let state = { size:null, sauces:new Set(), extras:new Set() };
const SAUCE_MAX = 3;

function openCustomizer(itemId){
  const item = MENU.find(m => m.id === itemId);
  if (!item) return;
  current = item;
  const opts = OPTIONS[item.customizable] || OPTIONS.burger;
  state = { size: opts.sizes[0]?.id || null, sauces:new Set(), extras:new Set() };

  modalImg.src = item.img.replace("w=800","w=1000");
  modalImg.alt = item.name;
  modalTitle.textContent = item.name;
  modalDesc.textContent = item.desc;
  modalCat.textContent = item.cat;

  // sizes
  sizeOpts.innerHTML = opts.sizes.map(s => `
    <button class="opt ${s.id===state.size?'selected':''}" data-kind="size" data-id="${s.id}">
      ${s.name} ${s.price>0?`<small>+$${s.price.toFixed(2)}</small>`:''}
    </button>`).join("");

  // sauces
  if (opts.sauces.length){
    sauceGroup.style.display = "";
    sauceOpts.innerHTML = opts.sauces.map(s => `
      <button class="opt" data-kind="sauce" data-id="${s.id}">
        ${s.name} ${s.price>0?`<small>+$${s.price.toFixed(2)}</small>`:''}
      </button>`).join("");
  } else {
    sauceGroup.style.display = "none";
  }

  // extras
  extraOpts.innerHTML = opts.extras.map(x => `
    <button class="opt" data-kind="extra" data-id="${x.id}">
      ${x.name} <small>+$${x.price.toFixed(2)}</small>
    </button>`).join("");

  updateTotal();
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => modal.querySelector(".modal__close").focus(), 50);
}

function closeModal(){
  modal.hidden = true;
  document.body.style.overflow = "";
  current = null;
}

function updateTotal(){
  if (!current) return;
  const opts = OPTIONS[current.customizable] || OPTIONS.burger;
  let total = current.price;
  total += opts.sizes.find(s => s.id === state.size)?.price || 0;
  state.sauces.forEach(id => total += opts.sauces.find(s => s.id === id)?.price || 0);
  state.extras.forEach(id => total += opts.extras.find(x => x.id === id)?.price || 0);
  modalTotal.textContent = `$${total.toFixed(2)}`;
}

modal.addEventListener("click", e => {
  if (e.target.dataset.close !== undefined) closeModal();

  const opt = e.target.closest(".opt");
  if (!opt) return;
  const { kind, id } = opt.dataset;

  if (kind === "size"){
    state.size = id;
    sizeOpts.querySelectorAll(".opt").forEach(o => o.classList.toggle("selected", o.dataset.id === id));
  }
  if (kind === "sauce"){
    if (state.sauces.has(id)){
      state.sauces.delete(id);
      opt.classList.remove("selected");
    } else if (state.sauces.size < SAUCE_MAX){
      state.sauces.add(id);
      opt.classList.add("selected");
    } else {
      // flash disabled
      opt.animate([{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"translateX(0)"}],{duration:260});
      return;
    }
  }
  if (kind === "extra"){
    if (state.extras.has(id)){ state.extras.delete(id); opt.classList.remove("selected"); }
    else { state.extras.add(id); opt.classList.add("selected"); }
  }
  updateTotal();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// open triggers (event delegation on document)
document.addEventListener("click", e => {
  const trigger = e.target.closest("[data-open]");
  if (trigger) {
    e.preventDefault();
    openCustomizer(trigger.dataset.open);
  }
});

// add to stack
document.getElementById("addToStack").addEventListener("click", () => {
  if (!current) return;
  showToast(`🔥 ${current.name} added to your stack`);
  closeModal();
});

/* ============ TOAST ============ */
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

/* ============ NAV SCROLL STATE ============ */
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive:true });

/* ============ SCROLL REVEAL ============ */
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting){
      en.target.classList.add("in");
      io.unobserve(en.target);
    }
  });
}, { threshold:.14 });

document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// observe dynamically added cards too
new MutationObserver(muts => {
  muts.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType === 1 && n.classList?.contains("reveal")) io.observe(n);
  }));
}).observe(sigGrid, { childList:true });

/* ============ DEAL TIMERS (countdown to next midnight) ============ */
function pad(n){ return String(n).padStart(2,"0"); }
function tick(){
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24,0,0,0);
  let diff = Math.floor((midnight - now) / 1000);
  const h = Math.floor(diff/3600); diff -= h*3600;
  const m = Math.floor(diff/60);
  const s = diff - m*60;
  const text = `${pad(h)}:${pad(m)}:${pad(s)}`;
  document.querySelectorAll("[data-timer]").forEach(el => el.textContent = text);
}
tick();
setInterval(tick, 1000);
