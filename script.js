// =========================================
// 1. MOBILE MENU
// =========================================
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// link par click karne par menu band
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// =========================================
// 2. HELPERS (chhote kaam jo har page par chahiye)
// =========================================

// 18500 ko "Rs. 18,500" bana deta hai
function formatPrice(number) {
  return "Rs. " + number.toLocaleString("en-US");
}

// browser ki memory (localStorage) se list parhna
function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    return [];
  }
}

// browser ki memory mein list save karna
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // agar browser save na karne de to kuch nahi karte
  }
}

function getCart() {
  return readStorage("noorCart");
}

function saveCart(cart) {
  writeStorage("noorCart", cart);
  updateCartCount();
}

function getWishlist() {
  return readStorage("noorWishlist");
}

// navbar mein Cart ke saath number
function updateCartCount() {
  const badge = document.getElementById("cartCount");
  if (!badge) return;

  const total = getCart().reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = total;
  badge.classList.toggle("hidden", total === 0);
}

// neeche se chhota sa message ("Added to cart")
function showToast(message) {
  let toast = document.getElementById("toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

updateCartCount();

// =========================================
// 3. PRODUCT CARD (home, collection aur product page teeno mein use hota hai)
// =========================================
function createCard(product) {
  const liked = getWishlist().includes(product.id);
  const dots = product.colors
    .map((color) => `<span class="dot dot-${color}"></span>`)
    .join("");

  return `
    <article class="product">
      <button class="heart ${liked ? "liked" : ""}" data-id="${product.id}" aria-label="Save to wishlist">&hearts;</button>
      <a href="product.html?id=${product.id}" class="product-link">
        <img src="${product.image}" alt="${product.name}" loading="lazy" decoding="async">
        <h3>${product.name}</h3>
        <p class="price">${formatPrice(product.price)}</p>
        <div class="dots">${dots}</div>
      </a>
    </article>
  `;
}

// dil (heart) par click: wishlist mein add ya remove
document.addEventListener("click", (event) => {
  const heart = event.target.closest(".heart");
  if (!heart) return;

  const id = Number(heart.dataset.id);
  let wishlist = getWishlist();

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((item) => item !== id);
    showToast("Removed from wishlist");
  } else {
    wishlist.push(id);
    showToast("Saved to wishlist");
  }

  writeStorage("noorWishlist", wishlist);
  heart.classList.toggle("liked", wishlist.includes(id));
});

// =========================================
// 4. HOME PAGE: Best Sellers
// =========================================
const bestSellersGrid = document.getElementById("bestSellers");

if (bestSellersGrid) {
  const bestSellers = products.filter((product) => product.bestSeller);
  bestSellersGrid.innerHTML = bestSellers.map(createCard).join("");
}

// =========================================
// 5. COLLECTION PAGE: category + search + sort
// =========================================
const productGrid = document.getElementById("productGrid");

if (productGrid) {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const emptyMessage = document.getElementById("emptyMessage");
  const resultCount = document.getElementById("resultCount");

  let currentCategory = "all";

  function renderCollection() {
    const searchText = searchInput.value.trim().toLowerCase();

    // 1. category aur search ke hisaab se products chuno
    const list = products.filter((product) => {
      const matchCategory = currentCategory === "all" || product.category === currentCategory;
      const matchSearch = product.name.toLowerCase().includes(searchText);
      return matchCategory && matchSearch;
    });

    // 2. sort karo
    if (sortSelect.value === "low") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === "high") {
      list.sort((a, b) => b.price - a.price);
    }

    // 3. screen par dikhao
    productGrid.innerHTML = list.map(createCard).join("");
    emptyMessage.classList.toggle("hidden", list.length > 0);
    resultCount.textContent = list.length + (list.length === 1 ? " piece" : " pieces");
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentCategory = button.dataset.filter; // all, coats, jackets...

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      renderCollection();
    });
  });

  searchInput.addEventListener("input", renderCollection);
  sortSelect.addEventListener("change", renderCollection);

  renderCollection();
}

// =========================================
// 6. PRODUCT PAGE: ek product ki detail (product.html?id=3)
// =========================================
const productDetail = document.getElementById("productDetail");

if (productDetail) {
  // address mein se id nikalo: product.html?id=3 -> 3
  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const product = products.find((item) => item.id === id);

  if (!product) {
    productDetail.innerHTML = `
      <div class="empty-box">
        <h2>Product not found</h2>
        <p>This product does not exist.</p>
        <a href="collection.html" class="btn">Back to Collection</a>
      </div>`;
    document.getElementById("relatedSection").classList.add("hidden");
  } else {
    document.title = product.name + " | Noor Studio";

    let selectedColor = product.colors[0];
    let selectedSize = product.sizes[0];
    let quantity = 1;

    const colorButtons = product.colors
      .map((color, index) => `
        <button class="color-btn dot-${color} ${index === 0 ? "selected" : ""}" data-color="${color}" aria-label="${colorNames[color]}"></button>`)
      .join("");

    const sizeButtons = product.sizes
      .map((size, index) => `
        <button class="size-btn ${index === 0 ? "selected" : ""}" data-size="${size}">${size}</button>`)
      .join("");

    productDetail.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="detail-img">

      <div class="detail-info">
        <span class="label">${categoryNames[product.category]}</span>
        <h1>${product.name}</h1>
        <p class="detail-price">${formatPrice(product.price)}</p>
        <p class="detail-text">${product.description}</p>

        <h4>Colour: <span id="colorLabel">${colorNames[selectedColor]}</span></h4>
        <div class="options" id="colorOptions">${colorButtons}</div>

        <h4>Size</h4>
        <div class="options" id="sizeOptions">${sizeButtons}</div>

        <div class="buy-row">
          <div class="qty">
            <button id="qtyMinus" aria-label="Less">&minus;</button>
            <span id="qtyValue">1</span>
            <button id="qtyPlus" aria-label="More">+</button>
          </div>
          <button class="btn" id="addToCart">Add to Cart</button>
        </div>
      </div>
    `;

    // colour chunna
    document.getElementById("colorOptions").addEventListener("click", (event) => {
      const button = event.target.closest(".color-btn");
      if (!button) return;

      selectedColor = button.dataset.color;
      document.querySelectorAll(".color-btn").forEach((btn) => btn.classList.remove("selected"));
      button.classList.add("selected");
      document.getElementById("colorLabel").textContent = colorNames[selectedColor];
    });

    // size chunna
    document.getElementById("sizeOptions").addEventListener("click", (event) => {
      const button = event.target.closest(".size-btn");
      if (!button) return;

      selectedSize = button.dataset.size;
      document.querySelectorAll(".size-btn").forEach((btn) => btn.classList.remove("selected"));
      button.classList.add("selected");
    });

    // quantity kam ya zyada
    document.getElementById("qtyMinus").addEventListener("click", () => {
      if (quantity > 1) quantity--;
      document.getElementById("qtyValue").textContent = quantity;
    });

    document.getElementById("qtyPlus").addEventListener("click", () => {
      if (quantity < 10) quantity++;
      document.getElementById("qtyValue").textContent = quantity;
    });

    // Add to Cart
    document.getElementById("addToCart").addEventListener("click", () => {
      const cart = getCart();

      // same product, size aur colour pehle se cart mein hai to sirf quantity badhao
      const existing = cart.find(
        (item) => item.id === product.id && item.size === selectedSize && item.color === selectedColor
      );

      if (existing) {
        existing.qty += quantity;
      } else {
        cart.push({ id: product.id, size: selectedSize, color: selectedColor, qty: quantity });
      }

      saveCart(cart);
      showToast("Added to cart");
    });

    // "You may also like": isi product ke ilawa 4 products
    const related = products.filter((item) => item.id !== product.id).slice(0, 4);
    document.getElementById("relatedGrid").innerHTML = related.map(createCard).join("");
  }
}

// =========================================
// 7. CART PAGE
// =========================================
const cartList = document.getElementById("cartList");

if (cartList) {
  const cartLayout = document.getElementById("cartLayout");
  const cartEmpty = document.getElementById("cartEmpty");

  function renderCart() {
    const cart = getCart();

    cartLayout.classList.toggle("hidden", cart.length === 0);
    cartEmpty.classList.toggle("hidden", cart.length > 0);

    let subtotal = 0;

    cartList.innerHTML = cart
      .map((item, index) => {
        const product = products.find((p) => p.id === item.id);
        const lineTotal = product.price * item.qty;
        subtotal += lineTotal;

        return `
          <div class="cart-item">
            <img src="${product.image}" alt="${product.name}" class="cart-img">
            <div class="cart-info">
              <h3>${product.name}</h3>
              <p class="cart-meta">Size: ${item.size} &middot; Colour: ${colorNames[item.color]}</p>
              <p class="cart-meta">${formatPrice(product.price)} each</p>
            </div>
            <div class="qty">
              <button data-action="minus" data-index="${index}" aria-label="Less">&minus;</button>
              <span>${item.qty}</span>
              <button data-action="plus" data-index="${index}" aria-label="More">+</button>
            </div>
            <p class="cart-line">${formatPrice(lineTotal)}</p>
            <button class="remove" data-action="remove" data-index="${index}" aria-label="Remove item">&times;</button>
          </div>
        `;
      })
      .join("");

    document.getElementById("subtotal").textContent = formatPrice(subtotal);
    document.getElementById("total").textContent = formatPrice(subtotal);
  }

  // minus, plus aur remove buttons
  cartList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const cart = getCart();
    const index = Number(button.dataset.index);
    const action = button.dataset.action;

    if (action === "plus" && cart[index].qty < 10) {
      cart[index].qty++;
    } else if (action === "minus" && cart[index].qty > 1) {
      cart[index].qty--;
    } else if (action === "remove") {
      cart.splice(index, 1);
    }

    saveCart(cart);
    renderCart();
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    showToast("This is a demo website, so checkout is not available.");
  });

  renderCart();
}

// =========================================
// 8. FORMS (Contact aur Newsletter, dono sirf demo hain)
// =========================================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault(); // page reload na ho

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const feedback = document.getElementById("formFeedback");

    feedback.className = "form-feedback error";

    if (name === "") {
      feedback.textContent = "Please enter your name.";
    } else if (!email.includes("@") || !email.includes(".")) {
      feedback.textContent = "Please enter a valid email address.";
    } else if (message.length < 10) {
      feedback.textContent = "Your message should be at least 10 characters.";
    } else {
      feedback.className = "form-feedback success";
      feedback.textContent = "Thank you, " + name + "! This is a demo form, so your message was not sent anywhere.";
      contactForm.reset();
    }
  });
}

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value.trim();
    const feedback = document.getElementById("newsletterFeedback");

    if (!email.includes("@") || !email.includes(".")) {
      feedback.textContent = "Please enter a valid email.";
    } else {
      feedback.textContent = "Thanks for subscribing! (demo only)";
      newsletterForm.reset();
    }
  });
}

// =========================================
// 9. FOOTER YEAR
// =========================================
document.getElementById("year").textContent = new Date().getFullYear();