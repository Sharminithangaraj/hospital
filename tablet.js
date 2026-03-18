// Product Data
let products = [
  {
    id: 1,
    title: "Activated Charcoal Soap",
    price: 124,
    img: "./box/add1.webp",
    like: false
  },
  {
    id: 2,
    title: "Aqua Blue Hand Wash",
    price: 99,
    img: "./box/add2.webp",
    like: false
  },
  {
    id: 3,
    title: "Refreshing Body Wash",
    price: 100,
    img: "./box/add3.webp",
    like: false
  },
  {
    id: 4,
    title: "Citrus Wet Wipes",
    price: 99,
    img: "./box/add4.webp",
    like: false
  },
  {
    id: 5,
    title: "Aloe Vera Gel",
    price: 99,
    img: "./box/add5.webp",
    like: false
  },
  {
    id: 6,
    title: "Sandal Soap",
    price: 99,
    img: "./box/add6.webp",
    like: false
  }
];

// Save products to localStorage
localStorage.setItem("CartPage", JSON.stringify(products));

let slider = document.getElementById("productSlider");

// Render Products
slider.innerHTML = products.map(item => `
  <div class="product-card">
      <img src="${item.img}">
      <p>${item.title}</p>
      <div class="price">₹${item.price}</div>
      <button class="add-btn" onclick="viewProduct(${item.id})">
        VIEW
      </button>
  </div>
`).join("");

// Go To Product Page
function viewProduct(id){
   window.location.href = `product.html?id=${id}`;
}


// Slider scroll functions
function scrollLeft() {
  slider.scrollBy({ left: -300, behavior: "smooth" });
}

function scrollRight() {
  slider.scrollBy({ left: 300, behavior: "smooth" });
}
