const WHATSAPP_NUMBER = "201285571612";
const SIZES = ["S", "M", "L", "XL"];

const products = [
  { id: 1, name: "شغف", color: "كحلي", price: 450, image: "passion.jpeg" },
  { id: 2, name: "حُبّ", color: "كريمي", price: 450, image: "love.jpeg" },
  { id: 3, name: "حُرّ", color: "أسود", price: 450, image: "free.jpeg" },
  { id: 4, name: "هدوء", color: "أوف وايت", price: 450, image: "calm.jpeg" },
  { id: 5, name: "روح", color: "موف داكن", price: 450, image: "spirit.jpeg" }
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
function submitDirectOrder(event) {
  event.preventDefault();

  const confirmationBox = document.getElementById("order-confirmation");

  if (!cart || cart.length === 0) {
    confirmationBox.innerHTML = `
      <strong>السلة فارغة!</strong><br>
      من فضلك أضف منتجًا واحدًا على الأقل إلى السلة قبل تأكيد الطلب.
    `;
    confirmationBox.style.display = "block";
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const address = document.getElementById("customer-address").value.trim();
  const notes = document.getElementById("customer-notes").value.trim();
  const cartTotalText = document.getElementById("cart-total").innerText;

  const itemsDetails = cart
    .map(
      (item, index) =>
        `${index + 1}) ${item.name} - اللون: ${item.color} - المقاس: ${item.size} - ${item.price} جنيه`
    )
    .join(" | ");

  const fullCartSummary = `${itemsDetails} || ${cartTotalText}`;
  const orderNumber = "ORB-" + Math.floor(1000 + Math.random() * 9000);

  confirmationBox.innerHTML = `
    <strong>تم تأكيد طلبك بنجاح!</strong><br>
    شكرًا لتسوقك من متجر orabys، تم تسجيل طلبك وجارٍ تجهيزه.<br>
    رقم الطلب: <strong>${orderNumber}</strong><br>
    الاسم: ${name}<br>
    الهاتف: ${phone}<br>
    العنوان: ${address}<br>
    ${notes ? `ملاحظات: ${notes}<br>` : ""}
    المنتجات: ${itemsDetails}<br>
    ملخص السلة: ${cartTotalText}
  `;
  confirmationBox.style.display = "block";

  fetch("https://formspree.io/f/xnpvwela", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({
      orderNumber,
      name,
      phone,
      address,
      notes,
      cartSummary: fullCartSummary
    })
  }).catch((error) => {
    console.error("Error sending order:", error);
  });

  cart = [];
  renderCart();
  document.getElementById("checkout-form").reset();
}