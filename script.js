// Sample products with stock sandal photos in images/. Replace with your real products and photos.
const products = [
  {id:1,name:"Coastline Avarca",category:"Unisex",price:1450,size:"38–44",description:"Classic beige straps on a grippy sole, made for long sand walks.",image:"sandals-beige.jpg",tag:"Beach favourite"},
  {id:2,name:"Drift Slide",category:"Men",price:1150,size:"40–45",description:"Easy slip-on comfort for beach days and quick runs into town.",image:"sandals-slides.jpg",tag:"Easy comfort"},
  {id:3,name:"Harbour Leather",category:"Men",price:1750,size:"40–45",description:"Rich leather straps with a sturdy sole for everyday exploring.",image:"sandals-leather.jpg",tag:"Popular"},
  {id:4,name:"Tide Open-Toe",category:"Women",price:1600,size:"36–40",description:"An open-toe black style that works from shorts to sundresses.",image:"sandals-black.jpg",tag:"New style"},
  {id:5,name:"Garden Strap",category:"Unisex",price:1350,size:"38–44",description:"Mixed-tone straps with a relaxed fit for strolling past the shore.",image:"sandals-grass.jpg",tag:"Everyday"},
  {id:6,name:"Sunset Slide",category:"Women",price:1250,size:"36–41",description:"Light white-and-brown slide for effortless vacation styling.",image:"sandals-white.jpg",tag:"Featured"},
  {id:7,name:"Pebble Beach",category:"Unisex",price:1500,size:"38–44",description:"Warm brown straps inspired by slow afternoons by the water.",image:"sandals-pebble.jpg",tag:"Summer pick"}
];

const phoneNumber = "+8801713111222";
const grid = document.getElementById("product-grid");
const dialog = document.getElementById("product-dialog");

function formatPrice(price) {
  return "৳" + price.toLocaleString("en-BD");
}

function productImage(product, extraClass = "") {
  if (product.image) {
    return `<img class="${extraClass}" src="images/${product.image}" alt="${product.name}" loading="lazy">`;
  }
  return `<div class="image-placeholder">Your product photo<br>goes here</div>`;
}

function renderProducts(filter = "All") {
  const visible = products.filter(p => filter === "All" || p.category === filter);
  grid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-image">
        ${productImage(p)}
        <span class="product-tag">${p.tag}</span>
      </div>
      <div class="product-body">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="product-price">${formatPrice(p.price)}</p>
        <div class="product-actions">
          <button class="small-button details-button" data-details="${p.id}">View details</button>
          <a class="small-button order-button" href="tel:${phoneNumber}">Call to order</a>
        </div>
      </div>
    </article>`).join("");
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-details]");
  if (!button) return;
  const product = products.find(p => p.id === Number(button.dataset.details));
  document.getElementById("dialog-image").innerHTML = productImage(product);
  document.getElementById("dialog-category").textContent = product.category;
  document.getElementById("dialog-name").textContent = product.name;
  document.getElementById("dialog-price").textContent = formatPrice(product.price);
  document.getElementById("dialog-description").textContent = product.description;
  document.getElementById("dialog-size").textContent = "Available sizes: " + product.size;
  dialog.showModal();
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
