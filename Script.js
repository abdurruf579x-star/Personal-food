const foods = [
  {id:1,name:"Chicken Burger",price:180,emoji:"🍔"},
  {id:2,name:"Cheese Pizza",price:450,emoji:"🍕"},
  {id:3,name:"Fried Chicken",price:220,emoji:"🍗"},
  {id:4,name:"French Fries",price:100,emoji:"🍟"},
  {id:5,name:"Sandwich",price:130,emoji:"🥪"},
  {id:6,name:"Cold Drinks",price:50,emoji:"🥤"}
];

let cart = {};

const money = n => "৳" + n;

const foodGrid = document.getElementById("foodGrid");
const cartItems = document.getElementById("cartItems");

foodGrid.innerHTML = foods.map(f => `
<div class="food-card">
  <div class="food-visual">${f.emoji}</div>
  <div class="food-info">
    <h3>${f.name}</h3>
    <div class="food-bottom">
      <span class="price">${money(f.price)}</span>
      <button class="add-button" data-add="${f.id}">
        Add to Cart
      </button>
    </div>
  </div>
</div>
`).join("");

function renderCart() {
  let total = 0;
  let count = 0;

  cartItems.innerHTML = "";

  foods.forEach(f => {
    if (cart[f.id]) {
      total += f.price * cart[f.id];
      count += cart[f.id];

      cartItems.innerHTML += `
      <div class="cart-line">
        ${f.name} × ${cart[f.id]}
        <button data-minus="${f.id}">−</button>
        <button data-plus="${f.id}">+</button>
      </div>`;
    }
  });

  if (!count) {
    cartItems.innerHTML =
      '<p class="empty">Your cart is empty.</p>';
  }

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
}

foodGrid.addEventListener("click", e => {
  const b = e.target.closest("[data-add]");
  if (!b) return;

  const id = Number(b.dataset.add);
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
});

cartItems.addEventListener("click", e => {
  const plus = e.target.closest("[data-plus]");
  const minus = e.target.closest("[data-minus]");

  if (plus) {
    const id = Number(plus.dataset.plus);
    cart[id]++;
  }

  if (minus) {
    const id = Number(minus.dataset.minus);
    cart[id]--;
    if (cart[id] <= 0) delete cart[id];
  }

  renderCart();
});

document.getElementById("cartButton")
.addEventListener("click", () => {
  document.getElementById("checkout")
  .scrollIntoView({behavior:"smooth"});
});

document.getElementById("orderForm")
.addEventListener("submit", e => {
  e.preventDefault();

  if (Object.keys(cart).length === 0) {
    alert("Please add food to cart!");
    return;
  }

  const form = new FormData(e.target);
  let total = 0;
  let details = "";

  foods.forEach(f => {
    if (cart[f.id]) {
      total += f.price * cart[f.id];
      details += `${f.name} x ${cart[f.id]}, `;
    }
  });

  const order = `
NEW FOOD ORDER

Name: ${form.get("customer")}
Phone: ${form.get("phone")}
Address: ${form.get("address")}
Food: ${details}
Total: ${money(total)}
Payment: ${form.get("payment")}
`;

  document.getElementById("orderMessage")
  .textContent = "Your demo order has been created!";

  console.log(order);

  cart = {};
  renderCart();
  e.target.reset();
});

document.getElementById("year").textContent =
new Date().getFullYear();

renderCart();
