const burgerBtn = document.getElementById("burgerBtn");
const mobileNav = document.getElementById("mobileNav");

burgerBtn.addEventListener("click", () => {
  mobileNav.classList.toggle("open");
});

fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
  .then((resp) => resp.json())
  .then((data) => showProducts(data));

fetch("https://restaurant.stepprojects.ge/api/Categories/GetAll")
  .then((resp) => resp.json())
  .then((data) => {
    showCategories(data);
    fillCategorySelect(data);
  });

function showProducts(list) {
  const productsDiv = document.querySelector(".products");
  productsDiv.innerHTML = "";

  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = item.image;

    const name = document.createElement("h3");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.textContent = "$" + item.price;

    const btn = document.createElement("button");
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => addToCart(item));

    card.appendChild(img);
    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(btn);

    productsDiv.appendChild(card);
  });
}

function addToCart(item) {
  const data = {
    quantity: 1,
    price: item.price,
    productId: item.id,
  };

  fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
    .then((resp) => resp.json())
    .then((result) => console.log(result));
}

function showCategories(list) {
  const categoriesDiv = document.querySelector(".categories");

  const allBtn = document.createElement("button");
  allBtn.textContent = "All";
  allBtn.addEventListener("click", () => {
    fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
      .then((resp) => resp.json())
      .then((data) => showProducts(data));
  });
  categoriesDiv.appendChild(allBtn);

  list.forEach((item) => {
    const btn = document.createElement("button");
    btn.textContent = item.name;
    btn.addEventListener("click", () => {
      fetch(
        `https://restaurant.stepprojects.ge/api/Categories/GetCategory/${item.id}`,
      )
        .then((resp) => resp.json())
        .then((data) => showProducts(data.products));
    });
    categoriesDiv.appendChild(btn);
  });
}

function fillCategorySelect(list) {
  const select = document.getElementById("categoryId");

  const defaultOption = document.createElement("option");
  defaultOption.textContent = "All Categories";
  defaultOption.value = "";
  select.appendChild(defaultOption);

  list.forEach((item) => {
    const option = document.createElement("option");
    option.textContent = item.name;
    option.value = item.id;
    select.appendChild(option);
  });
}

document.getElementById("filterSubmit").addEventListener("click", (e) => {
  e.preventDefault();
  const vegeterian = document.getElementById("vegeterianId").value;
  const nuts = document.getElementById("nutsId").value;
  const spiciness = document.getElementById("spicinessId").value;
  const category = document.getElementById("categoryId").value;

  fetch(
    `https://restaurant.stepprojects.ge/api/Products/GetFiltered?vegeterian=${vegeterian}&nuts=${nuts}&spiciness=${spiciness}&categoryId=${category}`,
  )
    .then((resp) => resp.json())
    .then((data) => showProducts(data));
});

document.getElementById("filterReset").addEventListener("click", () => {
  fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
    .then((resp) => resp.json())
    .then((data) => showProducts(data));
});

const cartBtn = document.getElementById("cartBtn");
cartBtn.addEventListener("click", () => {
  document.querySelector(".productsSection").classList.toggle("hidden");
  document.querySelector(".cartSection").classList.toggle("hidden");
  showCart();
});

function showCart() {
  const cartMain = document.querySelector(".cartItemsMain");
  cartMain.innerHTML = "";

  fetch("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
    .then((resp) => resp.json())
    .then((data) => {
      let total = 0;

      data.forEach((item) => {
        const row = document.createElement("div");
        row.className = "cartItem";

        const nameDiv = document.createElement("div");
        const img = document.createElement("img");
        img.src = item.product.image;
        const nameText = document.createElement("span");
        nameText.textContent = item.product.name;
        nameDiv.appendChild(img);
        nameDiv.appendChild(nameText);

        const qty = document.createElement("span");
        qty.textContent = item.quantity;

        const price = document.createElement("span");
        price.textContent = "$" + item.product.price;

        const itemTotal = document.createElement("span");
        itemTotal.textContent = "$" + item.quantity * item.product.price;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Remove";
        deleteBtn.className = "deleteBtn";
        deleteBtn.addEventListener("click", () =>
          removeFromCart(item.product.id),
        );

        row.appendChild(nameDiv);
        row.appendChild(qty);
        row.appendChild(price);
        row.appendChild(itemTotal);
        row.appendChild(deleteBtn);

        cartMain.appendChild(row);
        total += item.quantity * item.product.price;
      });

      document.querySelector(".allTotalPrice").textContent = "$" + total;
    });
}

function removeFromCart(id) {
  fetch(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${id}`, {
    method: "DELETE",
  }).then(() => showCart());
}

document.querySelector(".checkout-btn").addEventListener("click", () => {
  const msg = document.createElement("div");
  msg.className = "success-msg";
  msg.textContent = "✅ შეკვეთა წარმატებით განხორციელდა!";
  document.body.appendChild(msg);

  setTimeout(() => {
    document.body.removeChild(msg);
    document.querySelector(".cartSection").classList.add("hidden");
    document.querySelector(".productsSection").classList.remove("hidden");
  }, 2500);
});
