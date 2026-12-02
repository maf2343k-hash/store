const inventory = [
    {
        id: 1,
        title: "mobile",
        price: 455060000,
        image: "https://api.samsungmobilepress.com/api/v1/file/9E8CA27DD1D38E527E4F827FA34A17AF3838F3597E244DC94F382D69E40D740AE4CE2C9ADA8976143239B8C85B8827CF8E807B5816053208E06EB80E579B5BA6CE83D2278F564091FB0DA7A4DC526749FA5EB3BA455EB8586E6BB11808FDFCF4F0768CA223EADC49C05ECF719863A86F3A119CB1C980AC0DEB4C75D0976BD15D99EE360733964C93912775E1E176F891"
    },
    {
        id: 2,
        title: "controller game",
        price: 20500000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1mzZBIMqQtMGjyDtQbyNn3wPiGHAC6o5HoCr-gntFcDOPtnWQo7vhR9vQteLNToI&s=10&ec=122332336"
    },
    {
        id: 3,
        title: "computer1",
        price: 110000000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlpABDJJQXqiFRiISnJy7_CkIx9mX21oOU5e6wQQ0ra8YJxrbnq6mRMBs&s=10"
    },
    {
        id: 4,
        title: "laptop",
        price: 225040000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEX6FafvW9u1J4kbj6BmO-VVXn0JJ5efj1ZsaPzCRT95ONtmubJSY-hl9b2ytVLBc&s=10&ec=122332336"
    },
    {
        id: 5,
        title: "headset",
        price: 38680000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTScZhtaSrtsiJ1uQH2d6Mzu4VvbIQ149LuAhjpsyG8VECRk4lDNpjCDVAK&s=10"
    },
    {
        id: 6,
        title: "VR2",
        price: 98490600,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWCWs7ubBzYI2ahPf5MP35ZYvT30lJUHvQG1Xi-ektLfyiWon-AUITSB7zp2ljj-A&s=10&ec=122332336"
    }


];

// show products in page
const catalogElement = document.getElementById("catalog-grid");

inventory.forEach(entry => {
    const cardElement = document.createElement("div");
    cardElement.className = "item-card";
    cardElement.innerHTML = `
    <img src="${entry.image}" alt="${entry.title}">
    <div class="item-name">${entry.title}</div>
    <div class="item-cost">${entry.price.toLocaleString()}تومان</div>
    <button class="basket-add" data-product="${entry.id}">add to shopping cart</button>
  `;
    catalogElement.appendChild(cardElement);
});


// add to shopping cart
catalogElement.addEventListener("click", function (event) {
    if (event.target.classList.contains("basket-add")) {
        const selectedId = Number(event.target.dataset.product);
        console.log(event.target);
        addItemToBasket(selectedId);
    }
});


// shopping cart array
const basketData = [];


// add products to shopping cart
function addItemToBasket(productId) {
    const selectedProduct = inventory.find(entry => entry.id === productId);
    if (!selectedProduct) return;

    const existingEntry = basketData.find(row => row.id === productId);
    if (existingEntry) {
        existingEntry.qty += 1;
    } else {
        basketData.push({
            id: selectedProduct.id,
            title: selectedProduct.title,
            price: selectedProduct.price,
            qty: 1
        });
    }
    refreshBasket();
}

// delete product from shopping cart
function deleteBasketItem(productId) {
    const rowIndex = basketData.findIndex(row => row.id === productId);
    if (rowIndex !== -1) {
        basketData.splice(rowIndex, 1);
        refreshBasket();
    }
}

// show shopping cart
function refreshBasket() {
    const basketElement = document.getElementById("basket-entries");
    basketElement.innerHTML = "";

    basketData.forEach(row => {
        const listElement = document.createElement("li");
        listElement.className = "basket-row";
        listElement.innerHTML = `
      <span class="basket-product-name">${row.title}</span>
      <span class="basket-count">x${row.qty}</span>
      <button class="basket-remove" data-product="${row.id}">delete</button>
    `;
        basketElement.appendChild(listElement);
    });

    // total sum
    const grandTotal = basketData.reduce((sum, row) => sum + row.price * row.qty, 0);
    document.getElementById("basket-summary").textContent = `جمع: ${grandTotal.toLocaleString()} تومان`;
}

const basketListElement = document.getElementById("basket-entries");

// delete item
basketListElement.addEventListener("click", function (event) {
    if (event.target.classList.contains("basket-remove")) {
        const selectedId = Number(event.target.dataset.product);
        deleteBasketItem(selectedId);
    }
});

// show function
refreshBasket();

