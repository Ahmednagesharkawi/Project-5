// localStorage.clear() 
// localStorage.setItem("User", "ahmed")
// localStorage.setItem("bts", [])
// localStorage.setItem("Mycarts", [])

let hard = document.getElementById("hard")
let menu = document.getElementById("menu")
let iconCar = document.getElementById("iconCar")
let cartItem = document.getElementById("cartItem")
let products = document.getElementById("products")
let countItems = document.getElementById("countItems")
let countOfPieces = document.getElementById("countOfPieces")
let priceOfPieces = document.getElementById("priceOfPieces")
let selectedProduct = document.getElementById("selectedProduct")

let btnAddToCart = document.querySelector("#btnAddToCart")
let removeToCart = document.querySelector("#removeToCart")
let cartCount = document.querySelector("#selectedProduct div")

let myCart = localStorage.getItem("Mycarts") ? JSON.parse(localStorage.getItem("Mycarts")) : []
let bts = localStorage.getItem("bts") ? JSON.parse(localStorage.getItem("bts")) : []
let favGame = localStorage.getItem("favGame") ? JSON.parse(localStorage.getItem("favGame")) : []

let productDetails = [
    {
        id: 1,
        qty: 1,
        name: "Grand Theft auto VI",
        price: 350,
        category: "Open World",
        ImageUrl: "IMAGES/grand-theft-auto-vi.jpg",
        of: false,
    },
    {
        id: 2,
        qty: 1,
        name: "hell is us key art",
        price: 120,
        category: "Third Person",
        ImageUrl: "IMAGES/hell-is-us-key-art.jpg",
        of: false,
    },
    {
        id: 3,
        qty: 1,
        name: "cyberpunk",
        price: 250,
        category: "Open World",
        ImageUrl: "IMAGES/cyberpunk-3.jpg",
        of: false,
    },
    {
        id: 4,
        qty: 1,
        name: "rocket racing",
        price: 60,
        category: "Racing",
        ImageUrl: "IMAGES/rocket-racing-key-3840x2160-21079.jpg",
        of: false,
    },
    {
        id: 5,
        qty: 1,
        name: "spider man 2",
        price: 100,
        category: "Superhero",
        ImageUrl: "IMAGES/marvels-spider-man.jpeg",
        of: false,
    },
    {
        id: 6,
        qty: 1,
        name: "god of war",
        price: 250,
        category: "Action Adventure",
        ImageUrl: "IMAGES/god-of-war-video-game-3840x2160-13010.jpg",
        of: false,
    },
    {
        id: 7,
        qty: 1,
        name: "call of duty black",
        price: 70,
        category: "First Person Shooter",
        ImageUrl: "IMAGES/call-of-duty-black-5120x2880-19463.jpg",
        of: false,
    },
    {
        id: 8,
        qty: 1,
        name: "assassins creed",
        price: 250,
        category: "Open World",
        ImageUrl: "IMAGES/assassins-creed.jpg",
        of: false,
    },
    {
        id: 9,
        qty: 1,
        name: "days gone",
        price: 1400,
        category: "Survival Horror",
        ImageUrl: "IMAGES/days-gone-black-3840x2160-14438.png",
        of: false,
    }
]

////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function drawProducts() {
    let listProduct = productDetails.map((item) => {
        return `
        <div class="col-12 col-md-6 col-md-4 col-lg-4">
            <div id="productItem_${item.id}" class="card card-hover mb-5 card-color text-light border-2 overflow-hidden"
                style="height: 550px!important;">
                <div class="card-img">
                    <img src="${item.ImageUrl}" class="card-img-top h-100">
                </div><!-- card-img -->
                <div class="card-text m-auto my-4 w-75 text-capitalize ">
                    <h5 id="name" class="card-name fst-italic ">${item.name}</h5>
                    <p id="price" class="">Price :<span class="font-fantasy"> $ ${item.price} </span></p>
                    <p id="category" class="">category : ${item.category}</p>
                    <div class="card-action overflow-hidden" style="height: 49px!important;">
                        <i id="hard" onclick="AddToFav(${item.id})" style="color: white !important;"
                            class="fas fa-heart fs-4 p-2 align-self-center me-2 pointer"></i><button id="btnAddToCart" onclick="btnAction(${item.id})"
                            class="btn btn-light px-4 text-capitalize fw-semibold">add to cart</button>
                    </div><!-- / card-action -->
                </div><!-- card-text -->
            </div><!-- card -->
        </div><!-- /response -->
        </div><!-- /row  {products}-->`
    })
    products.innerHTML = listProduct.join(" ");
}

drawProducts()

// <i id="hard2" onclick="AddToFav(${item.id})" style="" class="fas fa-heart fs-4 p-2 align-bottom me-2 pointer"></i>

////////////////////////////////////////////////////////////////////////////////////////////////////////////////
localStorage.getItem("Mycarts") ? showProduct() : console.log("I Don't Found Mycart");


function btnAction(id) {
    this.btnAddToCart[id - 1].innerHTML == "add to cart" ? AddToCart(id) : RemoveToCart(id);
}
function loadBtns() {
    oldBtns = JSON.parse(localStorage.getItem("bts")) ? JSON.parse(localStorage.getItem("bts")) : []
    oldFav = JSON.parse(localStorage.getItem("favGame")) ? JSON.parse(localStorage.getItem("favGame")) : []

    if (oldBtns.length != 0) {
        oldBtns.forEach((item) => {
            this.btnAddToCart[item - 1].style.color = "white"
            this.btnAddToCart[item - 1].style.backgroundColor = "rgba(0,0,0,0)"
            this.btnAddToCart[item - 1].innerHTML = "remove to cart"
        });
    }

    if (oldFav.length != 0) {
        oldFav.forEach((item) => {
            this.hard[item - 1].style.color = "red"
        });
    }

    if (JSON.parse(localStorage.getItem("bts"))) {
        countItems.innerHTML = JSON.parse(localStorage.getItem("bts")).length
    }


}
loadBtns()


function AddToCart(id) {
    if (getUserName) {
        let chooseItem = productDetails.find((item) => item.id == id)
        myCart = [...myCart, chooseItem]
        localStorage.setItem("Mycarts", JSON.stringify(myCart))

        bts = [...bts, chooseItem.id]
        localStorage.setItem("bts", JSON.stringify(bts))

        /////////////////////////////////////////////////////////////////////////////
        this.btnAddToCart[id - 1].style.backgroundColor = "rgba(0,0,0,0)"
        this.btnAddToCart[id - 1].style.color = "white"
        this.btnAddToCart[id - 1].innerHTML = "remove to cart"
        /////////////////////////////////////////////////////////////////////////////

        showProduct();
        countItems.innerHTML = JSON.parse(localStorage.getItem("bts")).length

    } else {
        window.location = "login.html"
    }
}

function RemoveToCart(id) {
    let chooseItem = productDetails.find((item) => item.id == id)
    productDetails[id - 1].qty = 1

    myCart = [...myCart, chooseItem]
    myCart2 = myCart.filter((item) => item.id != chooseItem.id)
    myCart = [...myCart2]
    localStorage.setItem("Mycarts", JSON.stringify(myCart))


    bts = [...bts, chooseItem.id]
    bts2 = bts.filter((item) => item != id)
    bts = [...bts2]
    localStorage.setItem("bts", JSON.stringify(bts))
    //////////////////////////////////////////////////////////////
    this.btnAddToCart[id - 1].style.backgroundColor = ""
    this.btnAddToCart[id - 1].style.color = "black"
    this.btnAddToCart[id - 1].innerHTML = "add to cart"
    //////////////////////////////////////////////////////////////

    countItems.innerHTML = JSON.parse(localStorage.getItem("bts")).length

    if (JSON.parse(localStorage.getItem("bts")).length == 0) {
        menu.style.display = "none"
    }

    showProduct();
}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// menu

iconCar.addEventListener("click", menuShow)

function menuShow() {
    if (selectedProduct.innerHTML != "") {
        if (menu.style.display == "block") {
            menu.style.display = "none"

        } else {
            menu.style.display = "block"
        }
    }
}

function addQty(id) {
    let totalPrice = productDetails[id - 1].price * productDetails[id - 1].qty

    let arr = JSON.parse(localStorage.getItem("Mycarts"))
    let chooseItem = arr.find((item) => item.id == id)

    chooseItem.qty++
    productDetails[id - 1].qty++


    localStorage.setItem("Mycarts", JSON.stringify(arr))


    this.priceOfPieces.innerHTML = "Price: $" + totalPrice
    this.countOfPieces.innerHTML = productDetails[id - 1].qty

    showProduct()
}

function minQty(id) {
    let totalPrice = productDetails[id - 1].price * productDetails[id - 1].qty

    let arr = JSON.parse(localStorage.getItem("Mycarts"))
    let chooseItem = arr.find((item) => item.id == id)

    chooseItem.qty--
    productDetails[id - 1].qty--

    localStorage.setItem("Mycarts", JSON.stringify(arr))


    this.priceOfPieces.innerHTML = "Price: $" + totalPrice
    this.countOfPieces.innerHTML = productDetails[id - 1].qty

    if (chooseItem.qty == 0) {
        RemoveToCart(id)
        productDetails[id - 1].qty = 1
    }
    showProduct();
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function showProduct() {
    let listProduct = JSON.parse(localStorage.getItem("Mycarts"))

    listProduct = listProduct.map((item) => {
        return `
      <div id="cartItem" class="cart_Item bg-light-subtle border rounded-2 p-2 my-2">
          <div class="row">
              <p id="name" class="col card-name text-capitalize fst-italic">${item.name}</p>
              <p id="priceOfPieces" class="col fw-semibold">Price:<span class="font-monospace text-dark"> $ ${item.price * item.qty} </span></p>
              <div class="act">
                  <button onclick="minQty(${item.id})" class="btn btn-outline-secondary btn-sm border">-</button>
                  <span id="countOfPieces" class="mx-1 ms-2">${item.qty}</span>
                  <button onclick="addQty(${item.id})" class="btn btn-outline-secondary btn-sm border">+</button>
              </div><!-- /act -->
          </div><!-- /row -->
      </div>`
    })
    selectedProduct.innerHTML = listProduct.join(" ")
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function AddToFav(id) {
    if (this.hard[id - 1].style.color == "white") {
        this.hard[id - 1].style.color = "red"

        saveFav(id)
    }
    else {
        this.hard[id - 1].style.color = "white"
        deleteFav(id)
    }



}

function saveFav(id) {
    favGame = [...favGame, id]
    localStorage.setItem("favGame", JSON.stringify(favGame))
}
function deleteFav(id) {
    favGame = [...favGame, id]

    favGame2 = favGame.filter((item) => item != id)
    favGame = [...favGame2]

    localStorage.setItem("favGame", JSON.stringify(favGame))
}


////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// search

const input = document.getElementById("searchInput");
const mode = document.getElementById("modeSelect"); // name or category

input.addEventListener("input", runSearch);
mode.addEventListener("change", runSearch);

function runSearch() {
    const inputText = input.value.trim().toLowerCase();
    const saveMode = mode.value;

    var filtered = productDetails.filter(item =>
        item[saveMode].toLowerCase().includes(inputText)
    );
    if (inputText.length == 0) {
        return drawProducts2(filtered);
    }

    if (filtered.length) {
        drawProducts2(filtered)
    } else {
        products.innerHTML = `
            <div class="col-12 col-md-6 col-md-4 col-lg-4 w-100">
                <h5 class="card-name text-center  border-0 bg-body-tertiary p-3"> Not founed</h5>
            </div><!-- /row  {products}-->`
    }
}

function drawProducts2(filtered) {
    let y = filtered.map((item) => {
        return `
        <div class="col-12 col-md-6 col-md-4 col-lg-4">
            <div id="productItem_${item.id}" class="card card-hover mb-5 card-color text-light border-2 overflow-hidden"
                style="height: 550px!important;">
                <div class="card-img">
                    <img src="${item.ImageUrl}" class="card-img-top h-100">
                </div><!-- card-img -->
                <div class="card-text m-auto my-4 w-75 text-capitalize ">
                    <h5 id="name" class="card-name fst-italic ">${item.name}</h5>
                    <p id="price" class="">Price :<span class="font-fantasy"> $ ${item.price} </span></p>
                    <p id="category" class="">category : ${item.category}</p>
                    <div class="card-action overflow-hidden" style="height: 49px!important;">
                        <i id="hard" onclick="AddToFav(${item.id})" style="color: white !important;"
                            class="fas fa-heart fs-4 p-2 align-self-center me-2 pointer"></i><button id="btnAddToCart" onclick="btnAction(${item.id})"
                            class="btn btn-light px-4 text-capitalize fw-semibold">add to cart</button>
                    </div><!-- / card-action -->
                </div><!-- card-text -->
            </div><!-- card -->
        </div><!-- /response -->
        </div><!-- /row  {products}-->`
    })
    products.innerHTML = y.join(" ");
}























