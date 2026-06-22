
//  Card2 Start 
      
// let card2=[
// { pic:"../images/card2 1.jpg"},
// { pic:"../images/card2 2.jpg"},


// ]
// document.write(`<div class="container">
//     <div class="row">`)

// for(i=0;i<card2.length;i++){
//         document.write(`
      
//        <div class="col-md-6" >
//         <div class="card">
//   <img src="${card2[i].pic}" class="card-img-top" alt="...">
 
 
// </div>
//       </div>
     
// `)
//    }
//    document.write(`
//   </div>
//     </div>
//   `)
// Card2 End 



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
    name:"R0yal",
    price:900,
    desc:"A fan delivers powerful cooling and smooth airflow for everyday comfort.",
pic:"../images/blog5.png"   },
]


for(i=0;i<card.length;i++){

    document.getElementById("cards").innerHTML += `  <div class="col-12 col-sm-6 col-xl-4">
                    <div class="card h-100 text-center shadow-sm">

                        <img src="${card[i].pic}"
                             class="card-img-top p-3 ">

                        <div class="card-body">

                            <h6 class="fs-5">
                                ${card[i].name}
                            </h6>

                         

                            <p>
                                <del class="text-warning">$1,250</del>
                                <strong>$ ${card[i].price}</strong>
                            </p>
<p>${card[i].desc}</p>
                            <a href='detail.html?id=${card[i].id}' class='btn btn-outline-warning'><i class="fa-solid fa-cart-shopping"></i>
                                More Info</a>

                        </div>

                    </div>
                </div>`

}