   
      fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((resp) => {
          resp = resp.products;
          let rows = "";
          for (let i = 0; i < resp.length; i++) {
            rows += `<div class="col-md-3">
          <div class="card">
            <img
              src="${resp[i].thumbnail}"
              class="card-img-top"
              alt="Product Image"
            />
            <div class="card-body">
              <h5 class="card-title">${resp[i].title}</h5>
              <p class="card-text">Short product description goes here.</p>
              <div class="d-flex justify-content-between align-items-center">
                <span class="h5 mb-0">$${resp[i].price}</span>
                <div>
                  <i class="bi bi-star-fill text-warning"></i>
                  <i class="bi bi-star-fill text-warning"></i>
                  <i class="bi bi-star-fill text-warning"></i>
                  <i class="bi bi-star-fill text-warning"></i>
                  <i class="bi bi-star-half text-warning"></i>
                  <small class="text-muted">(4.5)</small>
                </div>
              </div>
            </div>
            <div class="card-footer d-flex justify-content-between bg-light">
              <button class="btn btn-primary btn-sm">Add to Cart</button>
              <button class="btn btn-outline-secondary btn-sm">
                <i class="bi bi-heart"></i>
              </button>
            </div>
          </div>
        </div>`;
          }

          document.getElementById("allProducts").innerHTML = rows;
        });