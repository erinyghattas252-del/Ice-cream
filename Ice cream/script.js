
// =====================================
// SWEET SCOOP - JAVASCRIPT
// =====================================


const products = [
  {
    id: 1,
    name: "Strawberry Dream",
    category: "Fruit",
    price: 85,
    tag: "Bestseller",
    description: "Fresh strawberry ice cream with a creamy texture.",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=700"
  },
  {
    id: 2,
    name: "Chocolate Heaven",
    category: "Chocolate",
    price: 100,
    tag: "Popular",
    description: "Rich chocolate ice cream for true chocolate lovers.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700"
  },
  {
    id: 3,
    name: "Vanilla Classic",
    category: "Classic",
    price: 65,
    tag: "Classic",
    description: "Smooth and delicious classic vanilla flavor.",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=700"
  },
  {
    id: 4,
    name: "Pistachio Magic",
    category: "Special",
    price: 120,
    tag: "Special",
    description: "Delicate pistachio flavor with crunchy nuts.",
    image: "https://assets.afcdn.com/recipe/20160317/12800_w1024h1024c1cx1872cy2808.jpg"
  },
  {
    id: 5,
    name: "Caramel Crunch",
    category: "Special",
    price: 110,
    tag: "New",
    description: "Sweet caramel ribbons with crunchy pieces.",
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=700"
  },
  {
    id: 6,
    name: "Mango Sunshine",
    category: "Fruit",
    price: 90,
    tag: "Fresh",
    description: "Tropical mango ice cream with fruity goodness.",
    image: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?w=700"
  },
  {
    id: 7,
    name: "Cookies & Cream",
    category: "Classic",
    price: 95,
    tag: "Favorite",
    description: "Creamy vanilla mixed with crunchy cookies.",
    image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=700"
  },
  {
    id: 8,
    name: "Blueberry Bliss",
    category: "Fruit",
    price: 105,
    tag: "Fresh",
    description: "Sweet blueberry ice cream with fruity notes.",
    image: "https://images.unsplash.com/photo-1516559828984-fb3b99548b21?w=700"
  },
  {
    id: 9,
    name: "Double Chocolate",
    category: "Chocolate",
    price: 135,
    tag: "Chocolate",
    description: "A double chocolate experience in every bite.",
    image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=700"
  },
  {
    id: 10,
    name: "Oreo Milkshake",
    category: "Milkshakes",
    price: 150,
    tag: "Popular",
    description: "A thick milkshake blended with cookie pieces.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700"
  },
  {
    id: 11,
    name: "Strawberry Milkshake",
    category: "Milkshakes",
    price: 140,
    tag: "Fresh",
    description: "A refreshing strawberry milkshake.",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=700"
  },
  {
    id: 12,
    name: "Brownie Sundae",
    category: "Special",
    price: 190,
    tag: "Premium",
    description: "A delicious sundae with brownie and creamy ice cream.",
    image: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=700"
  }
];


// APP STATE
let cart = JSON.parse(localStorage.getItem("sweetCart")) || [];
let favorites = JSON.parse(localStorage.getItem("sweetFavorites")) || [];
let selectedCategory = "All";
let searchText = "";
let selectedProduct = null;

// ELEMENTS
const productGrid = document.getElementById("productGrid");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");
const productModal = document.getElementById("productModal");

// SAVE DATA
function saveCart() {
  localStorage.setItem("sweetCart", JSON.stringify(cart));
}

function saveFavorites() {
  localStorage.setItem("sweetFavorites", JSON.stringify(favorites));
}

// TOAST MESSAGE
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// RENDER PRODUCTS
function renderProducts() {
  const filteredProducts = products.filter(product => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchText.toLowerCase()) ||
      product.category.toLowerCase().includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = "";

  emptyMessage.hidden = filteredProducts.length !== 0;

  filteredProducts.forEach(product => {
    const isFavorite = favorites.includes(product.id);

    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">

        <span class="product-tag">${product.tag}</span>

        <button
          class="favorite-btn ${isFavorite ? "active" : ""}"
          data-favorite="${product.id}"
          aria-label="Add to favorites">
          ${isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span class="product-price">${product.price} EGP</span>

          <div class="product-actions">
            <button class="details-btn" data-details="${product.id}">
              Details
            </button>

            <button class="add-btn" data-add="${product.id}">
              + Add
            </button>
          </div>
        </div>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

// CATEGORY FILTER
document.querySelectorAll(".category-chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-chip").forEach(chip => {
      chip.classList.remove("active");
    });

    button.classList.add("active");
    selectedCategory = button.dataset.category;

    renderProducts();
  });
});

// SEARCH
searchInput.addEventListener("input", event => {
  searchText = event.target.value.trim();
  renderProducts();
});

// PRODUCT GRID ACTIONS
productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));
  }

  if (favoriteButton) {
    toggleFavorite(Number(favoriteButton.dataset.favorite));
  }

  if (detailsButton) {
    openProductDetails(Number(detailsButton.dataset.details));
  }
});

// ADD TO CART
function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} added to your cart! 🍦`);
}

// UPDATE QUANTITY
function updateQuantity(id, change) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(cartItem => cartItem.id !== id);
  }

  saveCart();
  renderCart();
}

// REMOVE FROM CART
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);

  saveCart();
  renderCart();

  showToast("Product removed from cart.");
}

// RENDER CART
function renderCart() {
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);

    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = `${totalPrice} EGP`;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="cart-empty">
        Your cart is waiting for something sweet! 🍦
      </p>
    `;
    return;
  }

  cartItems.innerHTML = "";

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    cartItem.innerHTML = `
      <img src="${product.image}" alt="${product.name}">

      <div>
        <h4>${product.name}</h4>
        <p>${product.price * item.quantity} EGP</p>

        <div class="quantity-controls">
          <button data-minus="${product.id}">−</button>
          <span>${item.quantity}</span>
          <button data-plus="${product.id}">+</button>
        </div>
      </div>

      <button class="remove-btn"
        data-remove="${product.id}"
        aria-label="Remove product">×</button>
    `;

    cartItems.appendChild(cartItem);
  });
}

// CART BUTTON ACTIONS
cartItems.addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  if (plus) {
    updateQuantity(Number(plus.dataset.plus), 1);
  }

  if (minus) {
    updateQuantity(Number(minus.dataset.minus), -1);
  }

  if (remove) {
    removeFromCart(Number(remove.dataset.remove));
  }
});

// OPEN CART
function openCart() {
  cartDrawer.classList.add("active");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

// CLOSE CART
function closeCart() {
  cartDrawer.classList.remove("active");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

document.getElementById("cartOpen").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// FAVORITES
function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
    showToast("Removed from favorites.");
  } else {
    favorites.push(id);
    showToast("Added to your favorites! ♥");
  }

  saveFavorites();
  renderProducts();
}

// PRODUCT DETAILS
function openProductDetails(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  selectedProduct = product;

  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalImage").alt = product.name;
  document.getElementById("modalName").textContent = product.name;
  document.getElementById("modalDescription").textContent =
    product.description;
  document.getElementById("modalPrice").textContent =
    `${product.price} EGP`;

  productModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  productModal.classList.remove("active");
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener(
  "click", closeProductModal
);

productModal.addEventListener("click", event => {
  if (event.target === productModal) {
    closeProductModal();
  }
});

document.getElementById("modalAdd").addEventListener("click", () => {
  if (selectedProduct) {
    addToCart(selectedProduct.id);
    closeProductModal();
  }
});

// DARK MODE
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("sweetTheme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  localStorage.setItem("sweetTheme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀" : "☾";
});

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

navbar.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
  });
});

// NEWSLETTER
document.getElementById("newsletterForm").addEventListener(
  "submit", event => {
    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value;

    if (email) {
      showToast("Thank you for subscribing! 💗");
      event.target.reset();
    }
  }
);

// CONTACT FORM
document.getElementById("contactForm").addEventListener(
  "submit", event => {
    event.preventDefault();

    showToast("Thank you! Your message was received in this demo.");

    event.target.reset();
  }
);

// CHECKOUT DEMO
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }

  showToast("Checkout demo! Online payment is not connected yet.");
});

// KEYBOARD
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeProductModal();
  }
});

// INITIALIZE
renderProducts();
renderCart();

// WELCOME SCREEN
const welcomeScreen = document.getElementById("welcomeScreen");
const enterWebsite = document.getElementById("enterWebsite");

enterWebsite.addEventListener("click", () => {
  welcomeScreen.classList.add("hide");
  document.body.style.overflow = "";
});

document.body.style.overflow = "hidden";
