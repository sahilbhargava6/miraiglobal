const params = new URLSearchParams(window.location.search);
const productId = params.get("product") || "nylon-pa6";
const product = MIRAI_PRODUCTS[productId] || MIRAI_PRODUCTS["nylon-pa6"];

document.title = `${product.name} | Mirai Global Polymers Pvt. Ltd.`;

const setText = (selector, value) => {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
};

setText("[data-product-family]", product.family);
setText("[data-product-name]", product.name);
setText("[data-product-summary]", product.summary);
setText("[data-product-description]", product.description);

const productImage = document.querySelector("[data-product-image]");
if (productImage) {
  productImage.src = product.image;
  productImage.alt = `${product.name} polymer compound`;
}

const inquiry = document.querySelector("[data-product-inquiry]");
if (inquiry) {
  inquiry.href = `mailto:sales@miraiglobalpolymers.com?subject=${encodeURIComponent(product.name + " inquiry")}`;
}

[
  ["[data-product-tds]", "TDS request"],
  ["[data-product-msds]", "MSDS request"],
  ["[data-product-sample]", "Sample request"]
].forEach(([selector, label]) => {
  const link = document.querySelector(selector);
  if (link) {
    link.href = `mailto:sales@miraiglobalpolymers.com?subject=${encodeURIComponent(product.name + " " + label)}`;
  }
});

const renderList = (selector, items) => {
  const list = document.querySelector(selector);
  if (!list) return;
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
};

renderList("[data-product-features]", product.features);
renderList("[data-product-applications]", product.applications);
