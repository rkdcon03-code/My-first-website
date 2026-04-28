// Load cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart 🛒");
}

// Buy now
function buyNow(name, price) {
    addToCart(name, price);
    window.location.href = "cart.html";
}

// Show cart items
function displayCart() {
    let cartContainer = document.getElementById("cart-items");
    let total = 0;

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    cart.forEach((item, index) => {
        total += item.price;

        cartContainer.innerHTML += `
            <div>
                <p>${item.name} - Rs.${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    document.getElementById("total").innerText = "Total: Rs." + total;
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Clear cart
function clearCart() {
    localStorage.removeItem("cart");
    cart = [];
    displayCart();
}

// Run on page load
displayCart(); 