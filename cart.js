let cart = JSON.parse(localStorage.getItem("OrderItem")) || [];
let container = document.getElementById("cartItems");

if(cart.length === 0){
   container.innerHTML = "<h4>Your cart is empty</h4>";
}
else{
   container.innerHTML = cart.map(item => `
      <div class="card p-3 mb-3">
        <div class="row align-items-center">
          <div class="col-md-3">
            <img src="${item.img}" class="img-fluid">
          </div>
          <div class="col-md-6">
            <h5>${item.title}</h5>
            <p>₹${item.price}</p>
          </div>
        </div>
      </div>
   `).join("");
}
