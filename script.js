let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart");
}

function displayCart() {
    let list = document.getElementById("cartItems");
    let totalDisplay = document.getElementById("total");

    if (!list) return;

    list.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - $" + item.price;
        list.appendChild(li);
        total += item.price;
    });

    totalDisplay.textContent = "Total: $" + total;
}

function clearCart() {
    localStorage.removeItem("cart");
    cart = [];
    displayCart();
}

function subscribe() {
    let email = document.getElementById("email").value;
    if (email === "") {
        alert("Enter email");
    } else {
        alert("Subscribed with " + email);
    }
}

window.onload = displayCart;
function addToCart(itemName, price) {
    let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

    cart.push({ name: itemName, price: price });

    sessionStorage.setItem("cart", JSON.stringify(cart));

    alert(itemName + " added to cart");
}sessionStorage.setItem("testItem", "Black Hoodie");