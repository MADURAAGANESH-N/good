let cart = [];
let total = 0;

function addToCart(productName, price) {
    // remove "No items yet" message
    const cartItems = document.getElementById("cart-items");
    if (cartItems.children.length === 1 && cartItems.children[0].innerText === "No items yet") {
        cartItems.innerHTML = "";
    }

    // add product to cart array
    cart.push({ name: productName, price: price });
    total += price;

    // create list item
    const li = document.createElement("li");
    li.innerText = `${productName} - Rs.${price}`;
    cartItems.appendChild(li);

    updateTotal(cartItems);
}

function updateTotal(cartItems) {
    // remove old total if exists
    const oldTotal = document.getElementById("cart-total");
    if (oldTotal) {
        oldTotal.remove();
    }

    // show new total
    const totalLi = document.createElement("li");
    totalLi.id = "cart-total";
    totalLi.style.fontWeight = "bold";
    totalLi.style.marginTop = "10px";
    totalLi.innerText = `Total: Rs.${total}`;

    cartItems.appendChild(totalLi);
}
