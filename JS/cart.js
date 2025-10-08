let products = document.getElementById("products")
let totalPrice = document.getElementById("totalPrice")
let priceOfPieces = document.getElementById("priceOfPieces")
let cardFav = document.getElementById("cardFav")
let countOfPieces = document.getElementById("countOfPieces")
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

function drawProductInCart() {
    products.innerHTML = " "
    let arr = JSON.parse(localStorage.getItem("Mycarts"))
    var totalPriceProducts = 0;
    arr.forEach((item) => {
        var x = 0;
        x = +(item.price * item.qty)
        totalPriceProducts += x
        products.innerHTML += `  
    <div class="col-12 col-md-6 col-lg-6">
        <div id="productItem" class="card card-hover row border-1 mb-5 card-color border-0 "
            style="width: 480px!important;height: 200px;">
            <div class="card-img h-100 w-25">
                <img src="${item.ImageUrl}" class="w-100 h-75 mt-4 rounded-4 lol">
            </div><!-- card-img -->
            <div class="card-text card-color text-light p-3 h-100 w-75 rounded-end-2">
                <h5 id="title" class="card-title fst-italic text-capitalize">${item.name}</h5>
                <p id="category" class="">category : ${item.category}</p>
                <p id="priceOfPieces" class="">price : $${item.price * item.qty}</p>
                <div class="card-action p-3">
                    <button onclick="minQty(${item.id})" class="btn btn-secondary btn-sm ">-</button>
                    <span id="countOfPieces" class="mx-1 ms-2">${item.qty}</span>
                    <button onclick="addQty(${item.id})" class="btn btn-secondary btn-sm ">+</button>
                    <button id="btnAddToCart" onclick="removeFromCart(${item.id})"
                        class="btn btn-outline-light mx-4 text-capitalize ccc">Remove to cart</button>
                </div><!-- card-action -->
            </div><!-- card-text -->
        </div><!-- /productItem -->
    </div><!-- /response -->`
    });
    totalPrice.innerHTML = `totalPrice : ${totalPriceProducts} $`
}
drawProductInCart()

///////////////////////////////////////////////////////////////////////////////////////////
function drawFavInCart() {
    cardFav.innerHTML = " "
    let arr = JSON.parse(localStorage.getItem("favGame")) ? JSON.parse(localStorage.getItem("favGame")) : []

    arr.forEach((item) => {
        let favitem = productDetails.find((item1) => item1.id == item)

        cardFav.innerHTML += `
                <div class="" style="width: 350px !important;">
                    <div id="productItem"
                        class="card card-hover card-color text-light border-0 text-center overflow-hidden"
                        style="height: 400px!important;">
                        <div class="card-img">
                            <!-- <img src="${favitem.ImageUrl}" class="card-img-top h-100"> -->
                            <img src="${favitem.ImageUrl}" class="card-img-top h-100">
                        </div><!-- card-img -->
                        <div class="card-text m-auto mt-4 mb-4 w-75 h-25 p-3 text-capitalize">
                            <h5 id="name" class="card-name">${favitem.name}</h5>
                            <p id="category" class="">category : ${favitem.category}</p>
                            <div class="card-action ">
                                <i id="hard" onclick="removeFromFav(${favitem.id})"
                                    class="fas fa-heart fs-3 hardshadow me-2 text-danger pointer "></i>
                            </div><!-- / card-action -->
                        </div><!-- card-text -->
                    </div><!-- productItem -->
                </div><!-- /response -->`

    });
}
drawFavInCart()

///////////////////////////////////////////////////////////////////////////////////////////

function removeFromCart(id) {
    let myCart = JSON.parse(localStorage.getItem("Mycarts"))
    let bts = JSON.parse(localStorage.getItem("bts"))
    let chooseItem = myCart.find((item) => item.id == id)
    productDetails[id - 1].qty = 1

    myCart = [...myCart, chooseItem]
    myCart2 = myCart.filter((item) => item.id != chooseItem.id)
    myCart = [...myCart2]
    localStorage.setItem("Mycarts", JSON.stringify(myCart))


    bts = [...bts, chooseItem.id]
    bts2 = bts.filter((item) => item != id)
    bts = [...bts2]
    localStorage.setItem("bts", JSON.stringify(bts))

    showProduct()

    drawProductInCart();
}

function removeFromFav(id) {
    let favGame = JSON.parse(localStorage.getItem("favGame"))

    favGame2 = favGame.filter((item) => item != id)
    favGame = [...favGame2]

    localStorage.setItem("favGame", JSON.stringify(favGame))
    drawFavInCart()

    countItems.innerHTML = JSON.parse(localStorage.getItem("bts")).length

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

    drawProductInCart()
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
    // console.log(this.countOfPieces)

    if (chooseItem.qty == 0) {
        removeFromCart(id)
        productDetails[id - 1].qty = 1
        // console.log("ww")
    }

    drawProductInCart();
}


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


iconCar.addEventListener("click", menuShow)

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
    countItems.innerHTML = JSON.parse(localStorage.getItem("bts")).length

}
showProduct()



function loadBtns() {
    oldBtns = JSON.parse(localStorage.getItem("bts")) ? JSON.parse(localStorage.getItem("bts")) : []
    oldFav = JSON.parse(localStorage.getItem("favGame")) ? JSON.parse(localStorage.getItem("favGame")) : []


    if (JSON.parse(localStorage.getItem("bts"))) {
        countItems.innerHTML = JSON.parse(localStorage.getItem("bts")).length
    }


}
loadBtns()


























