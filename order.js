let product = JSON.parse(localStorage.getItem("BuyNowItem"));

let container = document.getElementById("orderItem");

container.innerHTML = `
  <div class="card p-3">
    <div class="row align-items-center">
      <div class="col-md-4">
        <img src="${product.img}" class="img-fluid">
      </div>
      <div class="col-md-8">
        <h4>${product.title}</h4>
        <h5>₹${product.price}</h5>
      </div>
    </div>
  </div>
`;
