const WHATSAPP_NUMBER = "201285571612";
const SIZES = ["S", "M", "L", "XL"];

const products = [
  { id: 1, name: "شَغَف", color: "كحلي", price: 450, image: "images/شغف.jpeg" },
  { id: 2, name: "حُبّ", color: "كريمي", price: 450, image: "images/حب.jpeg" },
  { id: 3, name: "حُرّ", color: "أسود", price: 450, image: "images/حر.jpeg" },
  { id: 4, name: "هُدوء", color: "أوف وايت", price: 450, image: "images/هدوء.jpeg" },
  { id: 5, name: "رُوح", color: "موف داكن", price: 450, image: "images/روح.jpeg" }
];

let cart = [];

const productsList = document.getElementById("products-list");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const imageModal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const modalCaption = document.getElementById("modal-caption");

function renderProducts() {
  if (!productsList) return;
  productsList.innerHTML = "";

  products.forEach((product) => {
    const optionsHtml = SIZES.map((sz) => `<option value="${sz}">${sz}</option>`).join("");
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" onclick="openImageModal(${product.id})">
      <h3>${product.name}</h3>
      <p>اللون: ${product.color} — السعر: ${product.price} جنيه</p>
      <div class="size-row">
        <label for="size-${product.id}">المقاس:</label>
        <select id="size-${product.id}">${optionsHtml}</select>
      </div>
      <button onclick="addToCart(${product.id})">أضف للسلة</button>
    `;
    productsList.appendChild(card);
  });
}

function addToCart(productId) {
  const chosen = products.find((item) => item.id === productId);
  const sizeSelect = document.getElementById(`size-${productId}`);
  const selectedSize = sizeSelect ? sizeSelect.value : "M";

  if (chosen) {
    cart.push({
      ...chosen,
      size: selectedSize
    });
    renderCart();
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function getTotalPrice() {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

function renderCart() {
  if (!cartItems || !cartTotal) return;
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <span>${index + 1}. ${item.name} — اللون: ${item.color} — المقاس: ${item.size} — ${item.price} جنيه</span>
      <button type="button" class="remove-btn" onclick="removeFromCart(${index})">حذف</button>
    `;
    cartItems.appendChild(row);
  });

  const totalPrice = getTotalPrice();
  cartTotal.textContent = `عدد القطع: ${cart.length} | الحساب: ${totalPrice} جنيه`;
}

function openImageModal(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product || !imageModal || !modalImg || !modalCaption) return;

  modalImg.src = product.image;
  modalImg.alt = product.name;
  modalCaption.textContent = `${product.name} — اللون: ${product.color} (${product.price} جنيه)`;
  imageModal.classList.add("open");
}

function closeImageModal() {
  if (!imageModal) return;
  imageModal.classList.remove("open");
}

function handleBackdropClick(event) {
  if (event.target === imageModal) {
    closeImageModal();
  }
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeImageModal();
  }
});

function sendToWhatsApp() {
  let message = "مرحبًا orabys، أود الاستفسار / تأكيد طلب:\n";

  if (cart.length === 0) {
    message += "أريد الاستفسار عن التيشيرتات والمقاسات المتاحة.";
  } else {
    cart.forEach((item, index) => {
      message += `${index + 1}) ${item.name} | اللون: ${item.color} | المقاس: ${item.size} | ${item.price} جنيه\n`;
    });
    message += `الإجمالي: ${getTotalPrice()} جنيه`;
  }

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

renderProducts();