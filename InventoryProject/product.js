import Navbar from "../Componenets/Navbar.js";
document.getElementById("NavbarContainer").innerHTML = Navbar();
const BASE_URL = "http://localhost:3000";

let categoryForm = document.getElementById("categoryForm");
let categoryInput = document.getElementById("categoryInput");
let CategoryList = document.getElementById("CategoryList");

let ProductCategory = document.getElementById("ProductCategory");
let FilterCategory = document.getElementById("FilterCategory");

let ProductForm = document.getElementById("ProductForm");

let EditId = document.getElementById("EditId");

let ProdName = document.getElementById("ProdName");
let ProdBrand = document.getElementById("ProdBrand");
let ProdPrice = document.getElementById("ProdPrice");
let ProdQty = document.getElementById("ProdQty");
let ProdStatus = document.getElementById("ProdStatus");
let ProdImage = document.getElementById("ProdImage");
let ProdDesc = document.getElementById("ProdDesc");

let ProductCards = document.getElementById("ProductCards");
let ProductTbody = document.getElementById("ProductTbody");

let ProductCount = document.getElementById("ProductCount");

let SearchInput = document.getElementById("SearchInput");

let FilterPrice = document.getElementById("FilterPrice");
let FilterStatus = document.getElementById("FilterStatus");
let FilterBrand = document.getElementById("FilterBrand");

let SortBy = document.getElementById("SortBy");

let ClearFilters = document.getElementById("ClearFilters");

let PaginationInfo = document.getElementById("PaginationInfo");
let PaginationBtns = document.getElementById("PaginationBtns");

let StatTotal = document.getElementById("StatTotal");
let StatInStock = document.getElementById("StatInStock");
let StatLow = document.getElementById("StatLow");
let StatOut = document.getElementById("StatOut");

let FormTitle = document.getElementById("FormTitle");
let SubmitBtn = document.getElementById("SubmitBtn");
let CancelEditBtn = document.getElementById("CancelEditBtn");

let ModalOverlay = document.getElementById("ModalOverlay");
let ModalCancel = document.getElementById("ModalCancel");
let ModalConfirm = document.getElementById("ModalConfirm");


let allProducts = [];
let currentPage = 1;
let deleteId = null;

categoryForm.addEventListener("submit", addCategory);

async function addCategory(event) {
  event.preventDefault();

  let obj = {name: categoryInput.value,};

  await fetch(`${BASE_URL}/categories`, {
    method: "POST",
    body: JSON.stringify(obj),
    headers: {
      "Content-Type": "application/json",
    },
  });

  categoryInput.value = "";
  getCategories();
  showToast("Category Added");
}

async function getCategories() {
  let res = await fetch(`${BASE_URL}/categories`);
  let data = await res.json();
  displayCategories(data);
}
getCategories();

function displayCategories(arr) {
  CategoryList.innerHTML = "";
  ProductCategory.innerHTML = "";
  FilterCategory.innerHTML =
    `<option value="">All Categories</option>`;

  arr.forEach((el) => {

    // category box

    let div = document.createElement("div");
    div.className = "cat";
    let span = document.createElement("span");
    span.innerText = el.name;
    let btn = document.createElement("button");
    btn.innerText = "Delete";
    btn.addEventListener("click", async () => {
      await fetch(`${BASE_URL}/categories/${el.id}`, {
        method: "DELETE",
      });

      getCategories();
      showToast("Category Deleted");
    });

    div.append(span, btn);

    CategoryList.append(div);

    // select option

    let option1 = document.createElement("option");
    option1.value = el.name;
    option1.innerText = el.name;
    ProductCategory.append(option1);
    let option2 = document.createElement("option");
    option2.value = el.name;
    option2.innerText = el.name;
    FilterCategory.append(option2);
  });
}

// ================= PRODUCTS =================

ProductForm.addEventListener("submit", saveProduct);

async function saveProduct(e) {
  e.preventDefault();
  let obj = {
    name: ProdName.value,
    brand: ProdBrand.value,
    category: ProductCategory.value,
    price: Number(ProdPrice.value),
    quantity: Number(ProdQty.value),
    status: ProdStatus.value,
    image: ProdImage.value,
    description: ProdDesc.value,
  };

  // UPDATE

  if (EditId.value) {
    await fetch(`${BASE_URL}/products/${EditId.value}`, {
      method: "PUT",
      body: JSON.stringify(obj),
      headers: {
        "Content-Type": "application/json",
      },
    });
    showToast("Product Updated");
  }

  // ADD
  else {

    await fetch(`${BASE_URL}/products`, {
      method: "POST",
      body: JSON.stringify(obj),
      headers: {
        "Content-Type": "application/json",
      },
    });
    showToast("Product Added");
  }
  ProductForm.reset();
  EditId.value = "";
  FormTitle.innerHTML =
    `<i class="fa-solid fa-plus"></i> Add New Product`;
  SubmitBtn.innerHTML =
    `<i class="fa-solid fa-plus"></i> Add Product`;
  CancelEditBtn.style.display = "none";

  getProducts();
}

async function getProducts() {
  let res = await fetch(`${BASE_URL}/products`);
  let data = await res.json();
  allProducts = data;
  filterProducts();
  updateStats();
  mapBrands();
}
getProducts();

// ================= FILTER =================

function filterProducts() {
let filtered = [...allProducts];
  // search
let search = SearchInput.value.toLowerCase();

  if (search) {
    filtered = filtered.filter((el) => {

      return (
        el.name.toLowerCase().includes(search) ||
        el.brand.toLowerCase().includes(search) ||
        el.category.toLowerCase().includes(search)
      );
    });
  }

  // category

  if (FilterCategory.value) {
    filtered = filtered.filter(
      (el) => el.category === FilterCategory.value
    );
  }

  // status

  if (FilterStatus.value) {
    filtered = filtered.filter(
      (el) => el.status === FilterStatus.value
    );
  }

  // brand

  if (FilterBrand.value) {
    filtered = filtered.filter(
      (el) => el.brand === FilterBrand.value
    );
  }

  // price

  if (FilterPrice.value) {
    let [min, max] = FilterPrice.value.split("-");
    filtered = filtered.filter((el) => {
      return el.price >= Number(min)
        && el.price <= Number(max);
    });
  }

  // sorting

  if (SortBy.value === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  }
  if (SortBy.value === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }
  if (SortBy.value === "name-asc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (SortBy.value === "name-desc") {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  }
  if (SortBy.value === "qty-desc") {
    filtered.sort((a, b) => b.quantity - a.quantity);
  }
  ProductCount.innerText =
    `${filtered.length} Products Found`;
  pagination(filtered);
}

// ================= BRAND =================

function mapBrands() {

  let brands = [...new Set(allProducts.map((el) => el.brand))];
  FilterBrand.innerHTML =
    `<option value="">All Brands</option>`;
  brands.forEach((brand) => {
    let option = document.createElement("option");
    option.value = brand;
    option.innerText = brand;
    FilterBrand.append(option);
  });
}

// ================= PAGINATION =================

function pagination(arr) {
  PaginationBtns.innerHTML = "";
  let itemsPerPage = 6;
  let totalPages = Math.ceil(arr.length / itemsPerPage);
  let start = (currentPage - 1) * itemsPerPage;
  let end = start + itemsPerPage;
  let finalData = arr.slice(start, end);
  displayProducts(finalData);
  PaginationInfo.innerText =
    `Showing ${start + 1} - ${Math.min(end, arr.length)} of ${arr.length}`;
  for (let i = 1; i <= totalPages; i++) {
    let btn = document.createElement("button");
    btn.innerText = i;
    btn.className = "pageBtn";
    if (i === currentPage) {
      btn.classList.add("active");
    }
    btn.addEventListener("click", () => {
      currentPage = i;
      pagination(arr);
    });
    PaginationBtns.append(btn);
  }
}

// ================= DISPLAY PRODUCTS =================

function displayProducts(arr) {
  ProductCards.innerHTML = "";
  ProductTbody.innerHTML = "";


  arr.forEach((el) => {
    let card = document.createElement("div");
    card.className = "prod-card";
    card.innerHTML = `
      <img src="${el.image}" class="prod-card-img">
      <div class="prod-card-body">
        <h3 class="prod-card-name">${el.name}</h3>
        <p class="prod-card-brand">${el.brand}</p>
        <span class="prod-card-cat">${el.category}</span>
        <h4 class="prod-card-price">₹${el.price}</h4>
        <p class="prod-card-qty">
          Quantity : ${el.quantity}
        </p>
        <p class="prod-card-status">
          ${el.status}
        </p>
      </div>
      <div class="prod-card-actions">
        <button class="editBtn">Edit</button>
        <button class="deleteBtn">Delete</button>
      </div>
    `;

    card.querySelector(".editBtn")
      .addEventListener("click", () => {
        editProduct(el);
      });
    
    card.querySelector(".deleteBtn")
      .addEventListener("click", () => {
        deleteId = el.id;
        ModalOverlay.style.display = "flex";
      });
    ProductCards.append(card);
    
    let tr = document.createElement("tr");
    tr.innerHTML = `
      <td><img src="${el.image}" width="60"></td>
      <td>${el.name}</td>
      <td>${el.brand}</td>
      <td>${el.category}</td>
      <td>₹${el.price}</td>
      <td>${el.quantity}</td>
      <td>${el.status}</td>
      <td>
        <button class="editBtn">Edit</button>
        <button class="deleteBtn">Delete</button>
      </td>
    `;

    tr.querySelector(".editBtn")
      .addEventListener("click", () => {
        editProduct(el);
      });
    tr.querySelector(".deleteBtn")
      .addEventListener("click", () => {
        deleteId = el.id;
        ModalOverlay.style.display = "flex";
      });

    ProductTbody.append(tr);
  });
}

// ================= EDIT =================

function editProduct(el) {

  EditId.value = el.id;

  ProdName.value = el.name;
  ProdBrand.value = el.brand;
  ProductCategory.value = el.category;
  ProdPrice.value = el.price;
  ProdQty.value = el.quantity;
  ProdStatus.value = el.status;
  ProdImage.value = el.image;
  ProdDesc.value = el.description;

  FormTitle.innerHTML =
    `<i class="fa-solid fa-pen"></i> Edit Product`;
  SubmitBtn.innerHTML =
    `<i class="fa-solid fa-floppy-disk"></i> Update Product`;
  CancelEditBtn.style.display = "inline-block";
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// ================= CANCEL EDIT =================

CancelEditBtn.addEventListener("click", () => {
  ProductForm.reset();
  EditId.value = "";
  FormTitle.innerHTML =
    `<i class="fa-solid fa-plus"></i> Add New Product`;
  SubmitBtn.innerHTML =
    `<i class="fa-solid fa-plus"></i> Add Product`;
  CancelEditBtn.style.display = "none";
});

// ================= DELETE =================

ModalCancel.addEventListener("click", () => {

  ModalOverlay.style.display = "none";
});

ModalConfirm.addEventListener("click", async () => {

  await fetch(`${BASE_URL}/products/${deleteId}`, {
    method: "DELETE",
  });

  ModalOverlay.style.display = "none";

  showToast("Product Deleted");

  getProducts();
});

// ================= STATS =================

function updateStats() {

  StatTotal.innerText = allProducts.length;

  StatInStock.innerText =
    allProducts.filter((el) =>
      el.status === "In Stock").length;

  StatLow.innerText =
    allProducts.filter((el) =>
      el.status === "Low Stock").length;

  StatOut.innerText =
    allProducts.filter((el) =>
      el.status === "Out Of Stock").length;
}

// ================= EVENTS =================

SearchInput.addEventListener("input", filterProducts);
FilterCategory.addEventListener("change", filterProducts);
FilterPrice.addEventListener("change", filterProducts);
FilterStatus.addEventListener("change", filterProducts);
FilterBrand.addEventListener("change", filterProducts);
SortBy.addEventListener("change", filterProducts);
// ================= CLEAR FILTER =================
ClearFilters.addEventListener("click", () => {
  SearchInput.value = "";
  FilterCategory.value = "";
  FilterPrice.value = "";
  FilterStatus.value = "";
  FilterBrand.value = "";
  SortBy.value = "";
  currentPage = 1;
  filterProducts();
});