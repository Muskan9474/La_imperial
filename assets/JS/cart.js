let cart = JSON.parse(localStorage.getItem("cart")) || [];

let tbody = document.getElementById("cartBody");

let grandTotal = 0;

function renderCart(){

    tbody.innerHTML = "";

    grandTotal = 0;

    cart.forEach((item,index)=>{

        let total = item.price * item.quantity;

        grandTotal += total;

        tbody.innerHTML += `

        <tr>

            <td>
                <img src="${item.pic}" class="product-img">
            </td>

            <td>
                <b>${item.name}</b>
            </td>

            <td>
                ${item.desc}
            </td>

            <td>
                Rs ${item.price}
            </td>

            <td>
                ${item.quantity}
            </td>

            <td class="text-success fw-bold">
                Rs ${total}
            </td>

            <td>
                <button class="btn-remove"
                onclick="removeItem(${index})">
                Delete
                </button>
            </td>

        </tr>

        `;
    });

    document.getElementById("grandTotal").innerText = grandTotal;
}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    renderCart();
}

renderCart();