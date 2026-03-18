let id = new URLSearchParams(window.location.search).get("id");
let products = JSON.parse(localStorage.getItem("CartPage")) || [];

let product = products.find(item => item.id == id);

let container = document.getElementById("productDetails");

container.innerHTML = `
  <div class="col-md-6 text-center">
    <img src="${product.img}" class="img-fluid product-img">
  </div>

  <div class="col-md-6">
    <h3>${product.title}</h3>
    <h4 class="text-success">₹${product.price}</h4>
    <p>Best quality product. Fast delivery available.</p>

    <button class="btn btn-warning w-100 mb-3"
        onclick="addToCart${product.id}">
        ADD TO CART
    </button>

    <button class="btn btn-success w-100"
        onclick="buyNow(${product.id})">
        BUY NOW
    </button>
  </div>
`;

function addToCart(id){
   let cart = JSON.parse(localStorage.getItem("OrderItem")) || [];

   if(cart.some(item => item.id == id)){
      alert("Already added to cart");
      return;
   }

   cart.push(product);
   localStorage.setItem("OrderItem", JSON.stringify(cart));

   window.location.href = "cart.html";
}

function buyNow(id){
   localStorage.setItem("BuyNowItem", JSON.stringify(product));
   window.location.href = "./order.html";
}
