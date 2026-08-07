const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const productGrid = document.querySelector("[data-product-grid]");
const productCards = [...document.querySelectorAll(".product-card")];
const tabs = [...document.querySelectorAll(".tab")];
const productSearch = document.querySelector("#productSearch");
const productsToggle = document.querySelector("[data-products-toggle]");
const quoteForm = document.querySelector("[data-quote-form]");
const materialFinder = document.querySelector("[data-material-finder]");
const finderResult = document.querySelector("[data-finder-result]");
const compareA = document.querySelector("[data-compare-a]");
const compareB = document.querySelector("[data-compare-b]");
const compareOutput = document.querySelector("[data-compare-output]");
const labDetailBox = document.querySelector("[data-lab-detail-box]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxTitle = document.querySelector("[data-lightbox-title]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
let productsExpanded = false;

const materialSuggestions = {
  strength: {
    title: "PA Glass Fiber Grades / PP Glass-Filled / PC Glass Filled",
    detail: "For high strength, start with glass-filled materials. PA GF grades are strongest for load-bearing engineering parts, PP GF is useful when lightweight and cost matter, and PC Glass Filled is useful when strength and toughness are both needed.",
    testing: "Check tensile strength, impact strength, density, ash content, and final part trial dimensions.",
    grades: ["PA GF10% to GF50%", "PP Glass-Filled", "PC Glass Filled"]
  },
  stiffness: {
    title: "PBT Glass Filled / PA Glass Fiber Grades / PP Talc-Filled",
    detail: "For stiffness and dimensional control, glass-filled PBT or PA is a strong starting point. PP Talc-Filled is a good economical option for automotive, appliance, and furniture parts where extreme strength is not required.",
    testing: "Check flexural behavior, shrinkage, density, ash content, and molding warpage.",
    grades: ["PBT Glass Filled", "PA Glass Fiber Grades", "PP Talc-Filled"]
  },
  fr: {
    title: "PBT FR / PC FR / PC Flame Retardant / PP FR / ABS Flame Resistant",
    detail: "For flame-retardant applications, the polymer choice depends on heat, toughness, appearance, and electrical requirements. PBT FR is excellent for connectors and electrical parts, PC FR gives stronger impact and heat performance, PP FR is lighter and cost-effective, and ABS Flame Resistant is useful when surface finish matters.",
    testing: "Confirm flame requirement with the customer, then check MFI, impact, tensile, color, and molded part behavior.",
    grades: ["PBT Flame Retardant", "PC FR", "PC Flame Retardant", "PP FR", "ABS Flame Resistant"]
  },
  uv: {
    title: "UV-Stabilized PP / Customized UV Package",
    detail: "For outdoor exposure and sunlight, UV-Stabilized PP is the first recommendation. If the part needs higher strength, Mirai can combine UV stabilization with filler or color requirements depending on the application.",
    testing: "Check color consistency, MFI, impact, and customer outdoor exposure requirement.",
    grades: ["UV-Stabilized PP", "PP Talc-Filled with UV package", "Custom UV-stabilized compound"]
  },
  impact: {
    title: "ABS High Impact / PC + ABS / PBT Impact Modified",
    detail: "For impact performance, ABS High Impact is a strong choice for housings and visible parts, PC+ABS is better when toughness and heat performance are both needed, and PBT Impact Modified helps when the application prefers PBT chemistry.",
    testing: "Check Izod/Charpy impact, tensile strength, MFI, and part drop or assembly trial.",
    grades: ["ABS High Impact", "PC + ABS", "PBT Impact Modified"]
  },
  color: {
    title: "Customized Colour Solutions",
    detail: "For visible parts, Mirai should start with the customer color standard or sample part. The base polymer can be PA, PBT, ABS, PC, PP, or a blend, and color matching should be checked with a spectrophotometer before final approval.",
    testing: "Check spectrophotometer values, shade under approved light source, MFI, and molded sample appearance.",
    grades: ["Customized Colour Solutions", "Tailor-Made Engineering Compounds"]
  },
  heat: {
    title: "Nylon PA 6,6 / PBT + PC / PC FR / PBT Glass Filled",
    detail: "For heat resistance, PA66 and PC-based blends are strong starting points. PBT+PC can balance toughness and heat behavior, while PBT Glass Filled is useful for electrical and dimensionally stable molded components.",
    testing: "Check heat exposure requirement, tensile retention, impact, MFI, moisture, and part trial performance.",
    grades: ["Nylon PA 6,6", "PBT + PC", "PC FR", "PBT Glass Filled"]
  },
  dimensional: {
    title: "PBT Glass Filled / PA Glass Fiber Grades / PP Talc-Filled",
    detail: "For dimensional stability, reinforced or mineral-filled grades are preferred. PBT Glass Filled is often suitable for precision electrical parts, PA GF is strong for mechanical parts, and PP Talc-Filled helps reduce shrinkage economically.",
    testing: "Check shrinkage, warpage, ash content, density, and final component fitment.",
    grades: ["PBT Glass Filled", "PA Glass Fiber Grades", "PP Talc-Filled"]
  },
  electrical: {
    title: "PBT General Purpose / PBT FR / PC FR / SAN",
    detail: "For electrical and electronics applications, PBT is a natural starting point because of dimensional behavior and electrical suitability. Use FR grades when flame performance is needed. SAN can be used for rigid, clean-molded parts where the application permits.",
    testing: "Check customer electrical requirement, MFI, flame requirement, color, and molded part approval.",
    grades: ["PBT General Purpose", "PBT Flame Retardant", "PC FR", "SAN"]
  },
  surface: {
    title: "ABS General Purpose / ABS High Impact / PC + ABS / SAN",
    detail: "For visible housings and premium finish, ABS and PC+ABS are good starting choices. ABS gives good surface finish and processing, while PC+ABS improves toughness and heat behavior. SAN can be considered for rigid clean-finish parts.",
    testing: "Check molded finish, color, flow marks, impact, MFI, and customer visual approval.",
    grades: ["ABS General Purpose", "ABS High Impact", "PC + ABS", "SAN"]
  },
  lightweight: {
    title: "PP Talc-Filled / PP Glass-Filled / PP FR / UV-Stabilized PP",
    detail: "For lightweight parts, polypropylene grades are usually preferred. Talc-filled PP supports stiffness, glass-filled PP improves strength, PP FR supports safety requirements, and UV-Stabilized PP supports outdoor parts.",
    testing: "Check density, impact, stiffness, color, and application trial.",
    grades: ["PP Talc-Filled", "PP Glass-Filled", "PP FR", "UV-Stabilized PP"]
  },
  cost: {
    title: "PP Talc-Filled / ABS General Purpose / PBT General Purpose",
    detail: "For cost-sensitive parts, start with the simplest grade that meets performance. PP Talc-Filled can reduce cost while improving stiffness, ABS General Purpose works for finish and toughness, and PBT General Purpose suits electrical molded parts.",
    testing: "Validate performance through MFI, impact, tensile, and customer-end trial before replacing an existing grade.",
    grades: ["PP Talc-Filled", "ABS General Purpose", "PBT General Purpose"]
  },
  moisture: {
    title: "Moisture-Controlled PA / PBT / PC Blends",
    detail: "If processing defects are linked to moisture, the grade selection should be combined with proper drying and moisture testing. PA materials are more moisture sensitive, while PBT and PC blends still require controlled drying for stable processing.",
    testing: "Check moisture analyzer results before molding, then validate MFI, surface quality, and final part properties.",
    grades: ["Nylon PA 6", "Nylon PA 6,6", "PBT General Purpose", "PC + ABS"]
  }
};

const compareData = {
  pa6: { name: "Nylon PA 6", family: "Polyamide", strength: "High toughness", stiffness: "Medium-high", impact: "Good", heat: "Good", fr: "Custom possible", uv: "Custom possible", surface: "Functional", cost: "Medium", best: "Engineering parts needing toughness and processability", note: "Good all-round polyamide, but drying/moisture control matters." },
  pa66: { name: "Nylon PA 6,6", family: "Polyamide", strength: "Very high", stiffness: "High", impact: "Good", heat: "Very good", fr: "Custom possible", uv: "Custom possible", surface: "Functional", cost: "Medium-high", best: "Heat and strength demanding engineering parts", note: "Higher thermal and strength profile than PA6." },
  "pa-gf": { name: "PA Glass Fiber Grades", family: "Polyamide", strength: "Very high", stiffness: "Very high", impact: "Medium-good", heat: "Very good", fr: "Custom possible", uv: "Custom possible", surface: "Functional / textured", cost: "Medium-high", best: "Load-bearing automotive, electrical, and mechanical components", note: "GF10% to GF50% improves stiffness and dimensional stability." },
  "pbt-general": { name: "PBT General Purpose", family: "PBT", strength: "Good", stiffness: "Good", impact: "Medium", heat: "Good", fr: "Separate FR grade", uv: "Custom possible", surface: "Good", cost: "Medium", best: "Electrical, appliance, and precision molded parts", note: "Good dimensional behavior and electrical application suitability." },
  "pbt-glass-filled": { name: "PBT Glass Filled", family: "PBT", strength: "High", stiffness: "Very high", impact: "Medium", heat: "Good-very good", fr: "Custom possible", uv: "Custom possible", surface: "Functional", cost: "Medium-high", best: "Connectors, bobbins, and dimensionally stable electrical parts", note: "Use when stiffness and low deformation are important." },
  "pbt-fr": { name: "PBT Flame Retardant", family: "PBT", strength: "Good", stiffness: "Good-high", impact: "Medium", heat: "Good", fr: "Strong", uv: "Custom possible", surface: "Good", cost: "Medium-high", best: "Electrical and electronic safety-focused components", note: "Preferred where PBT processing plus FR behavior is needed." },
  "pbt-impact": { name: "PBT Impact Modified", family: "PBT", strength: "Good", stiffness: "Medium", impact: "High", heat: "Good", fr: "Custom possible", uv: "Custom possible", surface: "Good", cost: "Medium-high", best: "Tougher PBT molded parts", note: "Useful when standard PBT is too brittle for the application." },
  "pbt-pc": { name: "PBT + PC", family: "PBT blend", strength: "High", stiffness: "Good", impact: "Good-high", heat: "Good-very good", fr: "Custom possible", uv: "Custom possible", surface: "Good", cost: "Medium-high", best: "Balanced heat, toughness, and dimensional applications", note: "A practical blend when one polymer family alone does not fit." },
  "abs-high-impact": { name: "ABS High Impact", family: "ABS", strength: "Medium", stiffness: "Medium", impact: "Very high", heat: "Medium", fr: "Separate FR grade", uv: "Custom possible", surface: "Very good", cost: "Medium", best: "Durable housings, trims, and appliance panels", note: "Strong option where impact and surface finish matter." },
  "abs-general": { name: "ABS General Purpose", family: "ABS", strength: "Medium", stiffness: "Medium", impact: "Good", heat: "Medium", fr: "Separate FR grade", uv: "Custom possible", surface: "Very good", cost: "Medium", best: "Clean molded everyday components", note: "Good balance of finish, toughness, and processability." },
  "abs-heat": { name: "ABS Heat Retardant", family: "ABS", strength: "Medium", stiffness: "Medium", impact: "Good", heat: "Good", fr: "Limited / custom", uv: "Custom possible", surface: "Good", cost: "Medium", best: "ABS parts exposed to higher service temperature", note: "Use when standard ABS heat behavior is not enough." },
  "abs-fr": { name: "ABS Flame Resistant", family: "ABS", strength: "Medium", stiffness: "Medium", impact: "Good", heat: "Medium", fr: "Good", uv: "Custom possible", surface: "Good", cost: "Medium-high", best: "Electrical housings and appliance components", note: "Useful when ABS finish and flame resistance are both needed." },
  "abs-gf": { name: "ABS Glass-Filled", family: "ABS", strength: "High", stiffness: "High", impact: "Medium", heat: "Medium-good", fr: "Custom possible", uv: "Custom possible", surface: "Functional", cost: "Medium-high", best: "Reinforced ABS structural parts", note: "Improves rigidity while keeping ABS processing advantages." },
  "pc-abs": { name: "PC + ABS", family: "Polycarbonate blend", strength: "High", stiffness: "Good", impact: "Very high", heat: "Good", fr: "Custom possible", uv: "Custom possible", surface: "Very good", cost: "Medium-high", best: "Automotive interiors, electronics housings, and premium covers", note: "Excellent blend of toughness, finish, and heat behavior." },
  "pc-pbt": { name: "PC + PBT", family: "Polycarbonate blend", strength: "High", stiffness: "Good-high", impact: "High", heat: "Good-very good", fr: "Custom possible", uv: "Custom possible", surface: "Good", cost: "High", best: "Tough engineering parts needing dimensional control", note: "Useful when chemical/dimensional behavior and toughness matter." },
  "pc-fr": { name: "PC FR", family: "Polycarbonate", strength: "High", stiffness: "Good", impact: "Very high", heat: "Very good", fr: "Strong", uv: "Custom possible", surface: "Good", cost: "High", best: "Electrical and safety-focused high-performance parts", note: "Strong choice for FR plus toughness and heat." },
  san: { name: "SAN", family: "Styrenic", strength: "Medium", stiffness: "Good", impact: "Medium-low", heat: "Medium", fr: "Not primary", uv: "Custom possible", surface: "Clean / rigid", cost: "Medium", best: "Rigid clean-molded household and appliance components", note: "Use where rigidity and finish are more important than impact." },
  "pc-gf": { name: "PC Glass Filled", family: "Polycarbonate", strength: "Very high", stiffness: "Very high", impact: "Good", heat: "Very good", fr: "Custom possible", uv: "Custom possible", surface: "Functional", cost: "High", best: "Strong, dimensionally stable PC parts", note: "Reinforcement increases stiffness and dimensional control." },
  "pc-flame": { name: "PC Flame Retardant", family: "Polycarbonate", strength: "High", stiffness: "Good", impact: "Very high", heat: "Very good", fr: "Strong", uv: "Custom possible", surface: "Good", cost: "High", best: "Electrical enclosures and high-performance covers", note: "Similar direction to PC FR, tuned by customer requirement." },
  "pp-talc": { name: "PP Talc-Filled", family: "Polypropylene", strength: "Medium", stiffness: "Good", impact: "Medium", heat: "Moderate", fr: "Separate FR grade", uv: "Custom possible", surface: "Good", cost: "Low-medium", best: "Cost-effective automotive, appliance, and furniture parts", note: "Good stiffness, low density, and controlled shrinkage." },
  "pp-gf": { name: "PP Glass-Filled", family: "Polypropylene", strength: "High", stiffness: "High", impact: "Medium", heat: "Moderate-good", fr: "Custom possible", uv: "Custom possible", surface: "Functional", cost: "Medium", best: "Lightweight reinforced structural parts", note: "Good alternative when PA/PC performance is not required." },
  "pp-fr": { name: "PP FR", family: "Polypropylene", strength: "Medium", stiffness: "Medium", impact: "Medium", heat: "Moderate", fr: "Good", uv: "Custom possible", surface: "Good", cost: "Medium", best: "Lightweight flame-retardant molded parts", note: "Useful for cost and weight-sensitive FR applications." },
  "pp-uv": { name: "UV-Stabilized PP", family: "Polypropylene", strength: "Medium", stiffness: "Medium", impact: "Medium", heat: "Moderate", fr: "No / custom", uv: "Strong", surface: "Good", cost: "Low-medium", best: "Outdoor and sunlight-exposed parts", note: "Best starting point for PP parts used outside." },
  "custom-colour": { name: "Customized Colour Solutions", family: "Custom", strength: "Depends on base", stiffness: "Depends on base", impact: "Depends on base", heat: "Depends on base", fr: "Can combine", uv: "Can combine", surface: "Customer matched", cost: "Depends on formulation", best: "Visible parts requiring exact shade and repeatability", note: "Use spectrophotometer and sample approval before production." },
  "tailor-made": { name: "Tailor-Made Engineering Compounds", family: "Custom", strength: "Custom", stiffness: "Custom", impact: "Custom", heat: "Custom", fr: "Custom", uv: "Custom", surface: "Custom", cost: "Project specific", best: "Special applications not solved by standard grades", note: "Best option when filler, FR, UV, color, and processing requirements must be combined." }
};

navToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

function applyProductFilters() {
  const activeFilter = document.querySelector(".tab.active")?.dataset.filter || "all";
  const query = (productSearch?.value || "").trim().toLowerCase();
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
    const text = `${card.textContent} ${card.dataset.keywords}`.toLowerCase();
    const matchesSearch = !query || text.includes(query);
    const isVisible = matchesFilter && matchesSearch;
    card.classList.toggle("hidden", !isVisible);
    if (isVisible) visibleCount += 1;
  });

  productGrid?.setAttribute("aria-label", `${visibleCount} matching products`);
  applyProductLimit();
}

function getProductLimit() {
  if (window.matchMedia("(max-width: 660px)").matches) return 2;
  if (window.matchMedia("(max-width: 1040px)").matches) return 4;
  return 6;
}

function applyProductLimit() {
  const limit = getProductLimit();
  const visibleCards = productCards.filter((card) => !card.classList.contains("hidden"));

  productCards.forEach((card) => card.classList.remove("product-limited"));

  if (!productsExpanded) {
    visibleCards.forEach((card, index) => {
      card.classList.toggle("product-limited", index >= limit);
    });
  }

  if (productsToggle) {
    productsToggle.hidden = visibleCards.length <= limit;
    productsToggle.textContent = productsExpanded ? "Show Less" : "See All Products";
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    applyProductFilters();
  });
});

productSearch?.addEventListener("input", applyProductFilters);

productsToggle?.addEventListener("click", () => {
  productsExpanded = !productsExpanded;
  applyProductLimit();
  if (!productsExpanded) {
    document.querySelector("#products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

window.addEventListener("resize", applyProductLimit);

materialFinder?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(materialFinder);
  const property = data.get("property");
  const industry = data.get("industry");
  const process = data.get("process");
  const suggestion = materialSuggestions[property] || materialSuggestions.strength;
  if (!finderResult) return;
  finderResult.innerHTML = `
    <p class="eyebrow">Suggested starting point</p>
    <h3>${suggestion.title}</h3>
    <p>${suggestion.detail} This is a suitable starting discussion for ${String(industry).replace("-", " ")} applications using ${String(process).replace("-", " ")}.</p>
    <ul class="finder-list">
      ${suggestion.grades.map((grade) => `<li>${grade}</li>`).join("")}
    </ul>
    <p><strong>Testing focus:</strong> ${suggestion.testing}</p>
    <p><strong>Next step:</strong> Share part drawing, application temperature, color standard, filler requirement, FR/UV need, and expected monthly quantity. Mirai can then develop a sample and freeze the final grade after customer-end trial.</p>
    <a class="button secondary" href="#contact">Request Grade Support</a>
  `;
});

function populateCompareSelects() {
  if (!compareA || !compareB) return;
  const options = Object.entries(compareData)
    .map(([value, item]) => `<option value="${value}">${item.name}</option>`)
    .join("");
  compareA.innerHTML = options;
  compareB.innerHTML = options;
  compareA.value = "pa6";
  compareB.value = "pa66";
}

function renderComparison() {
  if (!compareA || !compareB || !compareOutput) return;
  const first = compareData[compareA.value];
  const second = compareData[compareB.value];
  if (!first || !second) return;
  compareOutput.innerHTML = `
    <table>
      <thead><tr><th>Property</th><th>${first.name}</th><th>${second.name}</th></tr></thead>
      <tbody>
        <tr><td>Family</td><td>${first.family}</td><td>${second.family}</td></tr>
        <tr><td>Strength</td><td>${first.strength}</td><td>${second.strength}</td></tr>
        <tr><td>Stiffness</td><td>${first.stiffness}</td><td>${second.stiffness}</td></tr>
        <tr><td>Impact</td><td>${first.impact}</td><td>${second.impact}</td></tr>
        <tr><td>Heat behavior</td><td>${first.heat}</td><td>${second.heat}</td></tr>
        <tr><td>Flame retardant option</td><td>${first.fr}</td><td>${second.fr}</td></tr>
        <tr><td>UV option</td><td>${first.uv}</td><td>${second.uv}</td></tr>
        <tr><td>Surface finish</td><td>${first.surface}</td><td>${second.surface}</td></tr>
        <tr><td>Cost direction</td><td>${first.cost}</td><td>${second.cost}</td></tr>
        <tr><td>Best use</td><td>${first.best}</td><td>${second.best}</td></tr>
        <tr><td>Note</td><td>${first.note}</td><td>${second.note}</td></tr>
      </tbody>
    </table>
  `;
}

populateCompareSelects();
compareA?.addEventListener("change", renderComparison);
compareB?.addEventListener("change", renderComparison);
renderComparison();

document.querySelectorAll("[data-lab-title]").forEach((card) => {
  card.addEventListener("click", () => {
    if (!labDetailBox) return;
    labDetailBox.querySelector("h3").textContent = card.dataset.labTitle;
    labDetailBox.querySelector("p:last-child").textContent = card.dataset.labDetail;
  });
});

quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(quoteForm);
  const subject = `Polymer compound inquiry from ${data.get("company") || data.get("name")}`;
  const body = [
    `Name: ${data.get("name")}`,
    `Company: ${data.get("company") || "Not specified"}`,
    `Email: ${data.get("email")}`,
    `Product Need: ${data.get("product")}`,
    `Base Polymer: ${data.get("base_polymer") || "Not specified"}`,
    `Filler / Additive: ${data.get("filler") || "Not specified"}`,
    `Application: ${data.get("application") || "Not specified"}`,
    `Monthly Quantity: ${data.get("quantity") || "Not specified"}`,
    "",
    "Requirement:",
    data.get("message") || "Not specified",
  ].join("\n");

  window.location.href = `mailto:sales@miraiglobalpolymers.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelectorAll("[data-fullscreen-image]").forEach((card) => {
  card.addEventListener("click", () => {
    if (!lightbox || !lightboxImage || !lightboxTitle) return;
    lightboxImage.src = card.dataset.fullscreenImage;
    lightboxImage.alt = card.querySelector("img")?.alt || card.dataset.fullscreenTitle || "Fullscreen image";
    lightboxTitle.textContent = card.dataset.fullscreenTitle || "";
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightboxClose?.focus();
  });
});

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
  if (lightboxImage) lightboxImage.removeAttribute("src");
}

lightboxClose?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
});

applyProductFilters();
