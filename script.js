const productForm = document.getElementById("productForm");
const titleInput = document.getElementById("titleInput");
const priceInput = document.getElementById("priceInput");
const imageInput = document.getElementById("imageInput");
const categoryInput = document.getElementById("categoryInput");
const formError = document.getElementById("formError");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const formTitle = document.getElementById("formTitle");
const formEyebrow = document.getElementById("formEyebrow");

const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const productCountEl = document.getElementById("productCount");

const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const filterSelect = document.getElementById("filterSelect");

const toast = document.getElementById("toast");

/* ---------- State ---------- */
const STORAGE_KEY = "stockroom_products";
let products = []; // full list, loaded from local storage
let editingId = null; // id of product

/* LOCAL STORAGE */

// ---------- Load products from local storage on page load ----------
function loadProducts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  products = saved ? JSON.parse(saved) : [];
}

// ---------- Save the current products array to local storage ----------
function saveProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

/* RENDERING */

// ---------- Build one product card and append it to the grid ----------
function addProductToList(product) {
  const card = document.createElement("article");
  card.className = "tag-card";
  card.dataset.id = product.id;

  // image or placeholder icon if no image url was given
  const thumbHTML = product.image
    ? `<img class="tag-thumb" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.title)}" onerror="this.outerHTML='<div class=\\'tag-thumb placeholder\\'><i class=\\'ri-image-line\\'></i></div>'">`
    : `<div class="tag-thumb placeholder"><i class="ri-image-line"></i></div>`;

  card.innerHTML = `
    ${thumbHTML}
    <p class="tag-category">${escapeHTML(product.category) || "Uncategorized"}</p>
    <h3 class="tag-title">${escapeHTML(product.title)}</h3>
    <p class="tag-price">₹${Number(product.price).toFixed(2)}</p>
    <div class="tag-actions">
      <button class="icon-btn edit" data-action="edit"><i class="ri-pencil-line"></i> Edit</button>
      <button class="icon-btn delete" data-action="delete"><i class="ri-delete-bin-line"></i> Delete</button>
    </div>
  `;

  productGrid.appendChild(card);
}

// ---------- Clear the grid and render whichever list is passed in ----------
function renderProducts(list) {
  productGrid.innerHTML = "";

  list.forEach(addProductToList);

  emptyState.hidden = list.length !== 0;
  productCountEl.textContent = products.length;
}

// ---------- Apply current search + filter + sort, then render ----------
function refreshView() {
  let visible = [...products];

  // search by title
  const query = searchInput.value.trim().toLowerCase();
  if (query) {
    visible = visible.filter((p) => p.title.toLowerCase().includes(query));
  }

  // filter by category
  const category = filterSelect.value;
  if (category) {
    visible = visible.filter((p) => p.category === category);
  }

  // sort by price
  if (sortSelect.value === "low-high") {
    visible.sort((a, b) => a.price - b.price);
  } else if (sortSelect.value === "high-low") {
    visible.sort((a, b) => b.price - a.price);
  }

  renderProducts(visible);
}

/* CREATE / UPDATE */

// ---------- Collect form data, validate, and add or update a product ----------
function addProduct(event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const price = priceInput.value.trim();
  const image = imageInput.value.trim();
  const category = categoryInput.value;

  // validate that title and price are provided
  if (!title || !price) {
    formError.textContent = "Title and price are required.";
    return;
  }

  if (Number(price) < 0) {
    formError.textContent = "Price cannot be negative.";
    return;
  }

  formError.textContent = "";

  if (editingId) {
    // ---------- update existing product ----------
    const product = products.find((p) => p.id === editingId);
    product.title = title;
    product.price = Number(price);
    product.image = image;
    product.category = category;

    showToast("Product updated", "ri-check-line");
    exitEditMode();
  } else {
    // ---------- add a brand new product ----------
    const newProduct = {
      id: Date.now().toString(),
      title,
      price: Number(price),
      image,
      category,
    };
    products.push(newProduct);
    showToast("Product added to shelf", "ri-check-line");
  }

  saveProducts();
  refreshView();
  productForm.reset();
}

/* EDIT */

// ---------- Populate the form with an existing product so it can be edited ----------
function editProduct(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  editingId = id;

  titleInput.value = product.title;
  priceInput.value = product.price;
  imageInput.value = product.image;
  categoryInput.value = product.category;

  formEyebrow.textContent = "Editing Entry";
  formTitle.textContent = "Update product";
  submitBtn.innerHTML = '<i class="ri-check-line"></i> Save changes';
  cancelEditBtn.hidden = false;

  // scroll form into view on small screens
  document
    .querySelector(".form-panel")
    .scrollIntoView({ behavior: "smooth", block: "start" });
  titleInput.focus();
}

// ---------- Leave edit mode and reset the form back to "add" mode ----------
function exitEditMode() {
  editingId = null;
  formEyebrow.textContent = "New Entry";
  formTitle.textContent = "Log a product";
  submitBtn.innerHTML = '<i class="ri-add-line"></i> Add to shelf';
  cancelEditBtn.hidden = true;
  productForm.reset();
  formError.textContent = "";
}

/* DELETE*/

// ---------- Remove a product from the list and update storage + view ----------
function deleteProduct(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const confirmed = confirm(`Remove "${product.title}" from the shelf?`);
  if (!confirmed) return;

  products = products.filter((p) => p.id !== id);

  // if the deleted product was mid-edit, reset the form
  if (editingId === id) exitEditMode();

  saveProducts();
  refreshView();
  showToast("Product removed", "ri-delete-bin-line", true);
}

/* HELPERS */

// ---------- Escape user text before injecting into innerHTML ----------
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

// ---------- Show a small toast notification ----------
let toastTimer = null;
function showToast(message, icon = "ri-information-line", danger = false) {
  clearTimeout(toastTimer);
  toast.innerHTML = `<i class="${icon}"></i> ${message}`;
  toast.classList.toggle("danger", danger);
  toast.classList.add("show");

  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* EVENT LISTENERS */

productForm.addEventListener("submit", addProduct);

cancelEditBtn.addEventListener("click", exitEditMode);

// ---------- Delegate edit/delete clicks from the product grid ----------
productGrid.addEventListener("click", (event) => {
  const btn = event.target.closest(".icon-btn");
  if (!btn) return;

  const card = event.target.closest(".tag-card");
  const id = card.dataset.id;

  if (btn.dataset.action === "edit") editProduct(id);
  if (btn.dataset.action === "delete") deleteProduct(id);
});

searchInput.addEventListener("input", refreshView);
sortSelect.addEventListener("change", refreshView);
filterSelect.addEventListener("change", refreshView);

/* INITIAL LOAD */
function init() {
  loadProducts();

  //sample products, first time added so the page isn't empty
  if (products.length === 0) {
    products = [
      {
        id: "seed1",
        title: "Ceramic Pour-Over Mug",
        price: 499,
        image:
          "https://plus.unsplash.com/premium_photo-1677607237201-64668c2266ab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNlcmFtaWMlMjBtdWd8ZW58MHx8MHx8fDA%3D",
        category: "Kitchen",
      },
      {
        id: "seed2",
        title: "Wireless Earbuds",
        price: 1899,
        image:
          "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
        category: "Electronics",
      },
      {
        id: "seed3",
        title: "Canvas Tote Bag",
        price: 999,
        image:
          "https://images.unsplash.com/photo-1599108859541-2c6b4476f614?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA2fHxDYW52YXMlMjBUb3RlJTIwQmFnfGVufDB8fDB8fHww://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400",
        category: "Apparel",
      },
    ];
    saveProducts();
  }

  refreshView();
}

init();
