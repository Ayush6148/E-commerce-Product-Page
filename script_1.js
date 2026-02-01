
const products = [
  { name: "Smartphone", price: 49999, rating: 4.3, category: "Electronics" },
  { name: "Laptop", price: 69999, rating: 4.7, category: "Electronics" },
  { name: "Bluetooth Speaker", price: 2999, rating: 4.0, category: "Electronics" },
  { name: "T-shirt", price: 499, rating: 3.9, category: "Clothing" },
  { name: "Jeans", price: 1299, rating: 4.2, category: "Clothing" },
  { name: "Jacket", price: 3999, rating: 4.5, category: "Clothing" },
  { name: "Novel Book", price: 399, rating: 4.8, category: "Books" },
  { name: "Cookbook", price: 599, rating: 4.4, category: "Books" },
  { name: "Science Textbook", price: 799, rating: 4.1, category: "Books" },
  { name: "Watch", price: 5999, rating: 4.6, category: "Accessories" },
  { name: "Sunglasses", price: 1999, rating: 4.3, category: "Accessories" },
  { name: "Wallet", price: 899, rating: 4.0, category: "Accessories" },
  { name: "Headphones", price: 2999, rating: 4.4, category: "Electronics" },
  { name: "Sneakers", price: 3499, rating: 4.7, category: "Clothing" },
  { name: "Backpack", price: 1999, rating: 4.2, category: "Accessories" },
  { name: "Graphic Novel", price: 799, rating: 4.5, category: "Books" },
  { name: "Smartwatch", price: 8999, rating: 4.6, category: "Electronics" },
  { name: "Hat", price: 499, rating: 3.8, category: "Clothing" },
  { name: "Scarf", price: 299, rating: 4.1, category: "Accessories" },
  { name: "Tablet", price: 24999, rating: 4.3, category: "Electronics" },
];


const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const productList = document.getElementById("productList");


function populateCategories() {
  const categories = [...new Set(products.map(p => p.category))];
  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}


function renderProducts(productArray) {
  productList.innerHTML = ""; 

  productArray.forEach(prod => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <h3>${prod.name}</h3>
      <p>Price: ₹${prod.price.toLocaleString()}</p>
      <p>Rating: <span class="rating">${prod.rating} ★</span></p>
      <p>Category: ${prod.category}</p>
    `;

    productList.appendChild(card);
  });
}


function filterAndSort() {
  let filtered = products;


  const category = categoryFilter.value;
  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }


  const sortVal = sortSelect.value;
  filtered.sort((a, b) => {
    let prop, order;

    [prop, order] = sortVal.split("-");

    if (prop === "name") {
      if (order === "asc") return a.name.localeCompare(b.name);
      else return b.name.localeCompare(a.name);
    } else {

      if (order === "asc") return a[prop] - b[prop];
      else return b[prop] - a[prop];
    }
  });

  renderProducts(filtered);
}


categoryFilter.addEventListener("change", filterAndSort);
sortSelect.addEventListener("change", filterAndSort);


populateCategories();
filterAndSort();
