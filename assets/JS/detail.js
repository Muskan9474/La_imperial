let card=[
   {
     id:1,
    name:"Dawlance",
    price:400,
    desc:"A washing machine makes laundry easy with powerful and efficient cleaning performance.",
    pic:"../images/product4.webp"
   },
     {
     id:2,
    name:"Haier",
    price:800,
    desc:"An AC delivers fast cooling and comfortable airflow for a refreshing environment.",
pic:"../images/product2.png"   },
     {
     id:3,
    name:"Dawlance",
    price:670,
    desc:"Keeps your food fresh and drinks perfectly cold.",
pic:"../images/product3.png"   },
     {
     id:4,
    name:"Super Asia",
    price:320,
    desc:"A room cooler provides fresh and powerful cooling to keep your room comfortable in hot weather.",
pic:"../images/product6.jfif"   },
     {
     id:5,
    name:"Dawlance",
    price:480,
    desc:"A microwave oven makes cooking and reheating food quick, easy, and convenient.",
pic:"../images/blog3.jfif"   },
     {
     id:6,
    name:"Rpyal",
    price:900,
    desc:"A fan delivers powerful cooling and smooth airflow for everyday comfort.",
pic:"../images/blog5.png"   },
]



let urldata=new URLSearchParams(window.location.search)

let urlid=urldata.get("id")

let product=card.find(item => item.id==urlid)
let quantity=1;
let price=product.price
let cart=[];


    
document.getElementById("row").innerHTML=`
  <!-- Product Image -->
        <div class="col-md-7 text-center">
            <img src="${product.pic}" class="img-fluid rounded-4 product-img">
        </div>

        <!-- Product Details -->
        <div class="col-md-5">
            <h1 class="fw-bold text-dark">${product.name}</h1>

            <p class="text-muted fs-5 mt-3">
                ${product.desc}
            </p>

            <h2 id="price" class="text-success fw-bold my-4"></h2>

            <!-- Quantity Section -->
            <div class="d-flex align-items-center mb-4">

                <button class="qty-btn minus-btn" onclick="minus()">
                    <i class="fa-solid fa-minus"></i>
                </button>

                <span id="quentity" class="mx-4 fs-3 fw-bold">1</span>

                <button class="qty-btn plus-btn" onclick="plus()">
                    <i class="fa-solid fa-plus"></i>
                </button>

            </div>

            <hr>

            <!-- Add To Cart Button -->
            <button class="cart-btn w-100" onclick="addtocart()">
                <i class="fa-solid fa-cart-shopping me-2"></i>
                Add To Cart
            </button>

        </div>
`;

  document.getElementById('quentity').innerText=quantity
  document.getElementById('price').innerText=price

    function plus(){
        quantity++;
        uiUpdate()
    }

     function minus(){

        if(quantity==0){
quantity=0
        }

     else{
           quantity--;
        uiUpdate()
     }

    }

   

    function uiUpdate(){
        document.getElementById('quentity').innerText=quantity
        document.getElementById("price").innerText=price*quantity
    }

  function addtocart(){

    if(quantity > 0){

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push({
            id: product.id,
            name: product.name,
            desc: product.desc,
            pic: product.pic,
            quantity: quantity,
            price: price
        });

        localStorage.setItem("cart", JSON.stringify(cart));

        document.getElementById("cart").innerText = cart.length;

        alert("Product Added To Cart");
        
    }
    else{
        alert("Please increase quantity");
    }
}



   