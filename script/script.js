const loadCategory = () => {
  fetch(" https://taxi-kitchen-api.vercel.app/api/v1/categories")
    .then((res) => res.json())
    .then((data) => displayCategory(data.categories));
};

let cart = [];
let total = 0;

const loadFoods = (id) => {
  document.getElementById("loading-spinner").classList.remove("hidden");
  document.getElementById("food-container").classList.add("hidden");

  fetch(`https://taxi-kitchen-api.vercel.app/api/v1/categories/${id}`)
    .then((res) => res.json())
    .then((data) => {
      const catBtns = document.querySelectorAll(".btn-category");
      catBtns.forEach((btn) => btn.classList.remove("active"));

      const currentBtn = document.getElementById(`cat-btn-${id}`);
      currentBtn.classList.add("active");

      displayFoods(data.foods);
    });
};

const loadRandomData = () => {
  fetch(" https://taxi-kitchen-api.vercel.app/api/v1/foods/random")
    .then((res) => res.json())
    .then((data) => displayFoods(data.foods));
};

const loadFoodDetails = (id) => {
  fetch(`https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
    .then((res) => res.json())
    .then((data) => displayFoodDetail(data.details));
};

const displayFoodDetail = (food) => {
  const detailsContainer = document.getElementById("details-container");

  const ecode = food.video.split("=")[1];

  detailsContainer.innerHTML = `
    <iframe width="460" height="315" src="https://www.youtube.com/embed/${ecode}?si=5fs21i9jfuC9i12-" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  `;

  document.getElementById("food_modal").showModal();
};

const displayFoods = (foods) => {
  const foodContainer = document.getElementById("food-container");
  foodContainer.innerHTML = "";

  foods.forEach((food) => {
    const foodCard = document.createElement("div");
    foodCard.innerHTML = `
      <div class="p-5 bg-white flex gap-3 shadow rounded-xl my-4">
            <div class="img flex-1">
              <img onclick="loadFoodDetails(${food.id})" 
                src=${food.foodImg}
                alt=""
                class="w-[160px] rounded-xl h-[160px] object-cover food-img"
              />
            </div>
            <div class="flex-2">
              <h1 class="text-xl font-bold food-title">${food.title}</h1>

              <div class="badge badge-warning">${food.category}</div>

              <div class="divider divider-end">
                <h2 class="text-yellow-600 font-semibold">
                  $ <span class="food-price">${food.price}</span> BDT
                </h2>
              </div>

              <button onclick="addToCart(this)" class="btn btn-warning">
                <i class="fa-solid fa-square-plus"></i>
                Add This Item
              </button>
            </div>
          </div>
    `;
    foodContainer.appendChild(foodCard);
  });

  document.getElementById("loading-spinner").classList.add("hidden");
  document.getElementById("food-container").classList.remove("hidden");
};

const displayCategory = (categories) => {
  const categoryContainer = document.getElementById("category-container");
  categoryContainer.innerHTML = "";

  categories.forEach((cat) => {
    const categoryCard = document.createElement("div");
    categoryCard.innerHTML = `
      <button id="cat-btn-${cat.id}" onclick="loadFoods(${cat.id})" class="btn btn-block shadow btn-category">
            <img
              src="${cat.categoryImg}"
              alt=""
              class="w-10"
            />${cat.categoryName}
      </button>
    `;
    categoryContainer.appendChild(categoryCard);
  });
};

loadCategory();
loadRandomData();

const addToCart = (btn) => {
  const card = btn.parentNode.parentNode;
  const foodTitle = card.querySelector(".food-title").innerText;
  const foodImg = card.querySelector(".food-img").src;
  const foodPrice = Number(card.querySelector(".food-price").innerText);

  const selectedItem = {
    id: cart.length + 1,
    foodTitle: foodTitle,
    foodImg: foodImg,
    foodPrice: foodPrice,
  };
  cart.push(selectedItem);
  total = total + foodPrice;

  displayCart(cart);
  displayTotal(total);
};

const removeCart = (btn) => {
  const item = btn.parentNode;
  const id = Number(item.querySelector(".cart-id").innerText);

  cart = cart.filter((item) => item.id !== id);

  total = 0;
  cart.forEach((item) => (total += item.foodPrice));

  displayCart(cart);
  displayTotal(total);
};

const displayTotal = (val) => {
  document.getElementById("cart-total").innerHTML = val;
};

const displayCart = (carts) => {
  const cartContainer = document.getElementById("cart-container");
  cartContainer.innerHTML = "";
  carts.forEach((item) => {
    const newItem = document.createElement("div");
    newItem.innerHTML = `
       <div class="p-1 bg-white flex gap-3 shadow rounded-xl relative my-3">
            <div class="img">
            <span class="hidden cart-id">${item.id}</span>
              <img
                src=${item.foodImg}
                alt=""
                class="w-[50px] rounded-xl h-[50px] object-cover"
              />
            </div>
            <div class="flex-1">
              <h1 class="text-xs font-bold food-title">${item.foodTitle}</h1>

              <div class="">
                <h2 class="text-yellow-600 font-semibold">
                  $ <span class="item-price">${item.foodPrice}</span> BDT
                </h2>
              </div>
            </div>
            <div onclick="removeCart(this)"
              class="w-6 h-6 flex justify-center items-center bg-red-600 rounded-full absolute -top-1 -right-1 text-white cursor-pointer"
            >
              <i class="fa-solid fa-xmark"></i>
            </div>
          </div>
    `;
    cartContainer.appendChild(newItem);
  });
};
