/* ==========================================================
   SpecBud - Enhanced demo script.js
   - 15 demo products (laptops, phones, tablets, earphones)
   - simple recommendation logic
   - affiliate API stubs (amazon/flipkart/croma)
   - dynamic price refresh
   - AI-style summary & investment label helpers
   ========================================================== */

/* ---------------------------
   Utility: simulate API delay
   --------------------------- */
function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/* ---------------------------
   Affiliate API stubs (mock data)
   Replace with real API calls in production
   --------------------------- */
const AFF_MOCK = {
  amazon: {
    "macbook-air-m2": {
      price: 99999,
      link: "https://amazon.in/demo/macbook-air-m2"
    },
    "dell-inspiron-14": {
      price: 59999,
      link: "https://amazon.in/demo/dell-inspiron-14"
    },
    "asus-vivobook-15": {
      price: 44999,
      link: "https://amazon.in/demo/asus-vivobook-15"
    },
    "rog-strix-15": {
      price: 129999,
      link: "https://amazon.in/demo/rog-strix-15"
    },
    "iphone-14": { price: 79999, link: "https://amazon.in/demo/iphone-14" },
    "samsung-s23": { price: 69999, link: "https://amazon.in/demo/samsung-s23" },
    "pixel-7a": { price: 32999, link: "https://amazon.in/demo/pixel-7a" },
    "oneplus-nord-2t": {
      price: 24999,
      link: "https://amazon.in/demo/oneplus-nord-2t"
    },
    "ipad-air-5": { price: 59999, link: "https://amazon.in/demo/ipad-air-5" },
    "galaxy-tab-s8": {
      price: 54999,
      link: "https://amazon.in/demo/galaxy-tab-s8"
    },
    "lenovo-tab-m8": {
      price: 10999,
      link: "https://amazon.in/demo/lenovo-tab-m8"
    },
    "airpods-pro-2": {
      price: 19999,
      link: "https://amazon.in/demo/airpods-pro-2"
    },
    "sony-wf-1000xm4": {
      price: 17999,
      link: "https://amazon.in/demo/sony-wf-1000xm4"
    },
    "boat-airdopes-441": {
      price: 2999,
      link: "https://amazon.in/demo/boat-airdopes-441"
    },
    "jabra-elite-4": {
      price: 7999,
      link: "https://amazon.in/demo/jabra-elite-4"
    }
  },
  flipkart: {
    "macbook-air-m2": {
      price: 100499,
      link: "https://flipkart.com/demo/macbook-air-m2"
    },
    "dell-inspiron-14": {
      price: 58999,
      link: "https://flipkart.com/demo/dell-inspiron-14"
    },
    "asus-vivobook-15": {
      price: 45999,
      link: "https://flipkart.com/demo/asus-vivobook-15"
    },
    "rog-strix-15": {
      price: 127999,
      link: "https://flipkart.com/demo/rog-strix-15"
    },
    "iphone-14": { price: 81999, link: "https://flipkart.com/demo/iphone-14" },
    "samsung-s23": {
      price: 68999,
      link: "https://flipkart.com/demo/samsung-s23"
    },
    "pixel-7a": { price: 33999, link: "https://flipkart.com/demo/pixel-7a" },
    "oneplus-nord-2t": {
      price: 23999,
      link: "https://flipkart.com/demo/oneplus-nord-2t"
    },
    "ipad-air-5": {
      price: 60500,
      link: "https://flipkart.com/demo/ipad-air-5"
    },
    "galaxy-tab-s8": {
      price: 55999,
      link: "https://flipkart.com/demo/galaxy-tab-s8"
    },
    "lenovo-tab-m8": {
      price: 11599,
      link: "https://flipkart.com/demo/lenovo-tab-m8"
    },
    "airpods-pro-2": {
      price: 20499,
      link: "https://flipkart.com/demo/airpods-pro-2"
    },
    "sony-wf-1000xm4": {
      price: 18499,
      link: "https://flipkart.com/demo/sony-wf-1000xm4"
    },
    "boat-airdopes-441": {
      price: 3199,
      link: "https://flipkart.com/demo/boat-airdopes-441"
    },
    "jabra-elite-4": {
      price: 8199,
      link: "https://flipkart.com/demo/jabra-elite-4"
    }
  },
  croma: {
    "macbook-air-m2": {
      price: 99500,
      link: "https://croma.com/demo/macbook-air-m2"
    },
    "dell-inspiron-14": {
      price: 59990,
      link: "https://croma.com/demo/dell-inspiron-14"
    },
    "asus-vivobook-15": {
      price: 44990,
      link: "https://croma.com/demo/asus-vivobook-15"
    },
    "rog-strix-15": {
      price: 128500,
      link: "https://croma.com/demo/rog-strix-15"
    },
    "iphone-14": { price: 80990, link: "https://croma.com/demo/iphone-14" },
    "samsung-s23": { price: 69500, link: "https://croma.com/demo/samsung-s23" },
    "pixel-7a": { price: 33499, link: "https://croma.com/demo/pixel-7a" },
    "oneplus-nord-2t": {
      price: 24999,
      link: "https://croma.com/demo/oneplus-nord-2t"
    },
    "ipad-air-5": { price: 59990, link: "https://croma.com/demo/ipad-air-5" },
    "galaxy-tab-s8": {
      price: 54990,
      link: "https://croma.com/demo/galaxy-tab-s8"
    },
    "lenovo-tab-m8": {
      price: 10990,
      link: "https://croma.com/demo/lenovo-tab-m8"
    },
    "airpods-pro-2": {
      price: 19990,
      link: "https://croma.com/demo/airpods-pro-2"
    },
    "sony-wf-1000xm4": {
      price: 17990,
      link: "https://croma.com/demo/sony-wf-1000xm4"
    },
    "boat-airdopes-441": {
      price: 2899,
      link: "https://croma.com/demo/boat-airdopes-441"
    },
    "jabra-elite-4": {
      price: 7899,
      link: "https://croma.com/demo/jabra-elite-4"
    }
  }
};

/* simulate affiliate fetch */
async function fetchAffiliate(source, productId) {
  await delay(250 + Math.random() * 300);
  const data = (AFF_MOCK[source] && AFF_MOCK[source][productId]) || null;
  return data ? { ...data } : null;
}

async function fetchAllAffiliates(productId) {
  const [a, f, c] = await Promise.all([
    fetchAffiliate("amazon", productId),
    fetchAffiliate("flipkart", productId),
    fetchAffiliate("croma", productId)
  ]);
  return { amazon: a, flipkart: f, croma: c };
}

/* ---------------------------
   Product catalog (15 items)
   --------------------------- */
const PRODUCTS = [
  // Laptops
  {
    id: "macbook-air-m2",
    type: "laptop",
    name: 'MacBook Air (M2) 13"',
    short: "Lightweight, great battery life — ideal for productivity & travel.",
    specs: {
      CPU: "Apple M2",
      RAM: "8/16GB",
      Storage: "256/512GB SSD",
      Display: '13.6" Retina',
      GPU: "Integrated"
    },
    perf: 88,
    eco: 86,
    ageMonths: 6
  },
  {
    id: "dell-inspiron-14",
    type: "laptop",
    name: "Dell Inspiron 14",
    short: "Balanced performer for students and office use.",
    specs: {
      CPU: "Intel i5 12th",
      RAM: "8GB",
      Storage: "512GB SSD",
      Display: '14" FHD',
      GPU: "Iris Xe"
    },
    perf: 74,
    eco: 72,
    ageMonths: 10
  },
  {
    id: "asus-vivobook-15",
    type: "laptop",
    name: "Asus VivoBook 15",
    short: "Budget-friendly daily driver with decent multitasking ability.",
    specs: {
      CPU: "Ryzen 5",
      RAM: "8GB",
      Storage: "512GB SSD",
      Display: '15.6" FHD'
    },
    perf: 68,
    eco: 70,
    ageMonths: 14
  },
  {
    id: "rog-strix-15",
    type: "laptop",
    name: "ASUS ROG Strix 15",
    short:
      "High-performance gaming laptop with dedicated GPU and 144Hz display.",
    specs: {
      CPU: "Intel i7",
      RAM: "16GB",
      Storage: "1TB SSD",
      Display: '15.6" 144Hz',
      GPU: "RTX 3060"
    },
    perf: 95,
    eco: 60,
    ageMonths: 9
  },

  // Phones
  {
    id: "iphone-14",
    type: "phone",
    name: "Apple iPhone 14",
    short: "Reliable camera and smooth iOS experience.",
    specs: {
      Chip: "A15 Bionic",
      RAM: "6GB",
      Storage: "128/256GB",
      Display: '6.1" OLED'
    },
    perf: 90,
    eco: 78,
    ageMonths: 8
  },
  {
    id: "samsung-s23",
    type: "phone",
    name: "Samsung Galaxy S23",
    short: "Top Android performance with bright AMOLED display.",
    specs: {
      Chip: "Snapdragon 8 Gen",
      RAM: "8GB",
      Storage: "128/256GB",
      Display: '6.1" AMOLED'
    },
    perf: 92,
    eco: 75,
    ageMonths: 7
  },
  {
    id: "pixel-7a",
    type: "phone",
    name: "Google Pixel 7a",
    short: "Excellent camera and clean Android updates at mid-range price.",
    specs: {
      Chip: "Tensor G2",
      RAM: "6GB",
      Storage: "128GB",
      Display: '6.1" OLED'
    },
    perf: 78,
    eco: 80,
    ageMonths: 5
  },
  {
    id: "oneplus-nord-2t",
    type: "phone",
    name: "OnePlus Nord 2T",
    short: "Great value — smooth UI and fast charging.",
    specs: {
      Chip: "Dimensity 1300",
      RAM: "8GB",
      Storage: "128GB",
      Display: '6.43" AMOLED'
    },
    perf: 80,
    eco: 68,
    ageMonths: 12
  },

  // Tablets
  {
    id: "ipad-air-5",
    type: "tablet",
    name: "iPad Air (5th Gen)",
    short: "Powerful tablet for content creation and study.",
    specs: {
      CPU: "M1",
      RAM: "8GB",
      Storage: "64/256GB",
      Display: '10.9" Liquid Retina'
    },
    perf: 88,
    eco: 82,
    ageMonths: 11
  },
  {
    id: "galaxy-tab-s8",
    type: "tablet",
    name: "Samsung Galaxy Tab S8",
    short: "Great Android tablet with S-Pen support and good display.",
    specs: {
      CPU: "Snapdragon 8 Gen",
      RAM: "8GB",
      Storage: "128GB",
      Display: '11" LCD'
    },
    perf: 85,
    eco: 76,
    ageMonths: 10
  },
  {
    id: "lenovo-tab-m8",
    type: "tablet",
    name: "Lenovo Tab M8",
    short: "Ultra-budget tablet for media and light browsing.",
    specs: {
      CPU: "Unisoc",
      RAM: "3/4GB",
      Storage: "32/64GB",
      Display: '8" HD'
    },
    perf: 48,
    eco: 70,
    ageMonths: 18
  },

  // Earphones
  {
    id: "airpods-pro-2",
    type: "earphone",
    name: "Apple AirPods Pro (2nd Gen)",
    short: "Top-tier ANC and seamless iOS integration.",
    specs: { ANC: "Yes", Battery: "6+24h", IP: "IPX4" },
    perf: 89,
    eco: 74,
    ageMonths: 9
  },
  {
    id: "sony-wf-1000xm4",
    type: "earphone",
    name: "Sony WF-1000XM4",
    short: "Industry-leading noise canceling and sound quality.",
    specs: { ANC: "Yes", Battery: "8+24h", IP: "IPX4" },
    perf: 92,
    eco: 70,
    ageMonths: 12
  },
  {
    id: "boat-airdopes-441",
    type: "earphone",
    name: "boAt Airdopes 441",
    short: "Budget true wireless with punchy sound for daily use.",
    specs: { ANC: "No", Battery: "5+35h", IP: "IPX5" },
    perf: 64,
    eco: 60,
    ageMonths: 20
  },
  {
    id: "jabra-elite-4",
    type: "earphone",
    name: "Jabra Elite 4",
    short: "Comfortable fit and balanced sound for calls and music.",
    specs: { ANC: "Yes", Battery: "7+21h", IP: "IP55" },
    perf: 78,
    eco: 68,
    ageMonths: 16
  }
];

/* small icon placeholders (data URLs or via.placeholder) */
function placeholderImg(text) {
  return `https://via.placeholder.com/120x120.png?text=${encodeURIComponent(
    text
  )}`;
}

/* ---------------------------
   Recommendation logic (heuristic)
   - match product type
   - score by budget proximity, performance, and purpose fit
   --------------------------- */
function recommend({ productType, budget = 50000, purpose = "work" }) {
  const pool = PRODUCTS.filter((p) => p.type === productType);

  // compute score for each candidate
  const scored = pool.map((p) => {
    // budget closeness (1 best, 0 worst)
    const avgPrice = estimateAvgPrice(p.id);
    const budgetDiff = Math.abs(avgPrice - budget);
    let budgetScore =
      1 - Math.min(budgetDiff / Math.max(budget, avgPrice, 1), 1);
    if (avgPrice > budget) budgetScore *= 0.75; // penalize over budget

    // performance weight (normalized)
    const perfScore = p.perf / 100; // 0..1

    // purpose match heuristic (boost if product type/purpose aligns)
    let purposeBoost = 1;
    if (productType === "laptop") {
      if (purpose === "gaming") purposeBoost = p.perf >= 90 ? 1.3 : 1.0;
      if (purpose === "work" || purpose === "study")
        purposeBoost = p.perf >= 70 ? 1.15 : 1.0;
    }
    if (productType === "phone") {
      if (purpose === "entertainment") purposeBoost = p.perf >= 80 ? 1.15 : 1.0;
      if (purpose === "travel") purposeBoost = p.ageMonths <= 12 ? 1.05 : 1.0;
    }
    if (productType === "tablet") {
      if (purpose === "study" || purpose === "work")
        purposeBoost = p.perf >= 75 ? 1.12 : 1.0;
    }
    if (productType === "earphone") {
      if (purpose === "travel" || purpose === "entertainment")
        purposeBoost = 1.08;
    }

    // investment heuristic: newer & higher perf => better
    const invest = ((100 - Math.min(p.ageMonths, 60)) / 100) * (p.perf / 100);

    // combine weighted score
    const score =
      budgetScore * 0.4 + perfScore * 0.4 * purposeBoost + invest * 0.2;
    return { product: p, score };
  });

  // sort descending by score
  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => ({
    ...s.product,
    matchScore: Math.round(s.score * 100)
  }));
}

/* helper: estimate average price for product from affiliate mock (simple average) */
function estimateAvgPrice(productId) {
  const a = AFF_MOCK.amazon[productId]?.price || Infinity;
  const f = AFF_MOCK.flipkart[productId]?.price || Infinity;
  const c = AFF_MOCK.croma[productId]?.price || Infinity;
  const arr = [a, f, c].filter((x) => isFinite(x));
  if (!arr.length) return 50000;
  const sum = arr.reduce((s, v) => s + v, 0);
  return Math.round(sum / arr.length);
}

/* ---------------------------
   Investment label helper
   --------------------------- */
function investmentLabel(p) {
  const score = p.perf * 0.6 + (100 - Math.min(p.ageMonths, 60)) * 0.4;
  if (score >= 130) return { label: "Excellent", color: "#007A3D" };
  if (score >= 100) return { label: "Good", color: "#0A84FF" };
  if (score >= 75) return { label: "Average", color: "#FFB020" };
  return { label: "Low", color: "#E03E3E" };
}

/* ---------------------------
   AI-style short summary generator
   --------------------------- */
function aiSummary(p) {
  const invest = investmentLabel(p).label;
  const short = p.short || "";
  return `${short} Investment outlook: ${invest}. Popularity & eco metrics make it a ${
    p.eco >= 75 ? "sustainable" : "mainstream"
  } option.`;
}

/* ---------------------------
   DOM helpers & rendering
   --------------------------- */
const resultsRoot = document.getElementById("recommendationResults");
const form = document.getElementById("preferenceForm");

function empty(el) {
  el.innerHTML = "";
}

function createCardElem(product, affiliateData) {
  const best = bestDealFromAff(affiliateData);
  const inv = investmentLabel(product);
  const img = placeholderImg(product.name);

  const card = document.createElement("div");
  card.className = "product-card";
  card.dataset.id = product.id;
  card.innerHTML = `
    <img src="${img}" alt="${product.name}" />
    <h3>${product.name}</h3>
    <p class="specs-line">${Object.entries(product.specs)
      .slice(0, 3)
      .map(([k, v]) => `${k}: ${v}`)
      .join(" • ")}</p>
    <p class="short">${product.short}</p>
    <p><strong>Match:</strong> <span class="badge">${
      product.matchScore
    }%</span> &nbsp; <strong>Invest:</strong> <span style="color:${
    inv.color
  }">${inv.label}</span></p>
    <p><strong>Best price:</strong> ${
      best ? "₹" + best.price + " on " + best.store.toUpperCase() : "N/A"
    }</p>
    <div class="links">
      ${
        affiliateData.amazon
          ? `<a href="${affiliateData.amazon.link}" target="_blank">Amazon</a>`
          : ""
      }
      ${
        affiliateData.flipkart
          ? `<a href="${affiliateData.flipkart.link}" target="_blank">Flipkart</a>`
          : ""
      }
      ${
        affiliateData.croma
          ? `<a href="${affiliateData.croma.link}" target="_blank">Croma</a>`
          : ""
      }
      <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(
        product.name + " review"
      )}" target="_blank">YouTube</a>
    </div>
    <button class="refresh-btn" data-id="${product.id}">Refresh Prices</button>
  `;
  return card;
}

/* choose best deal (store + price) from affiliate object */
function bestDealFromAff(aff) {
  if (!aff) return null;
  const list = [];
  if (aff.amazon)
    list.push({
      store: "amazon",
      price: aff.amazon.price,
      link: aff.amazon.link
    });
  if (aff.flipkart)
    list.push({
      store: "flipkart",
      price: aff.flipkart.price,
      link: aff.flipkart.link
    });
  if (aff.croma)
    list.push({ store: "croma", price: aff.croma.price, link: aff.croma.link });
  if (!list.length) return null;
  list.sort((a, b) => a.price - b.price);
  return list[0];
}

/* render recommendations (top N) */
async function renderRecommendations(recommendedList) {
  empty(resultsRoot);
  if (!recommendedList.length) {
    resultsRoot.innerHTML = `<div class="no-results card"><p>No matches found. Try increasing budget or changing purpose.</p></div>`;
    return;
  }

  // fetch affiliate data in parallel for all recommended items
  const affiliatePromises = recommendedList.map((p) =>
    fetchAllAffiliates(p.id)
  );
  const affiliateResults = await Promise.all(affiliatePromises);

  recommendedList.forEach((p, i) => {
    const aff = affiliateResults[i] || {};
    const card = createCardElem(p, aff);
    resultsRoot.appendChild(card);

    // attach refresh handler
    const btn = card.querySelector(".refresh-btn");
    if (btn) {
      btn.addEventListener("click", async () => {
        btn.textContent = "Refreshing...";
        const updated = await fetchAllAffiliates(p.id);
        const best = bestDealFromAff(updated);
        const priceP = card.querySelector("p:nth-of-type(4)");
        if (priceP)
          priceP.innerHTML = `<strong>Best price:</strong> ${
            best ? "₹" + best.price + " on " + best.store.toUpperCase() : "N/A"
          }`;
        btn.textContent = "Refresh Prices";
      });
    }
  });
}

/* ---------------------------
   Form submission handling
   --------------------------- */
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const productType = fd.get("productType") || "laptop";
    const budget = Number(fd.get("budget")) || 50000;
    const purpose = fd.get("purpose") || "work";

    // show small loading state
    resultsRoot.innerHTML = `<div class="card"><p>Finding best matches for you…</p></div>`;

    await delay(350);

    const matches = recommend({ productType, budget, purpose }).slice(0, 6);
    // enrich match with ai summary & matchScore already set by recommend
    const enriched = matches.map((m) => ({ ...m, summary: aiSummary(m) }));
    renderRecommendations(enriched);
    // smooth scroll to results
    resultsRoot.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* ---------------------------
   Initial demo render (show laptops by default)
   --------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const defaults = recommend({
    productType: "laptop",
    budget: 70000,
    purpose: "work"
  }).slice(0, 4);
  renderRecommendations(defaults);
});
