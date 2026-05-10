// Retrieve the cart from localStorage or initialize an empty array
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function to add a product to the cart
function addToCart(productName, productPrice) {
    // Add product details to the cart array
    cart.push({ name: productName, price: productPrice });

    // Save the updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    // Redirect to the cart page
    window.location.href = 'cart.html';
}

// Function to display the cart items on the cart page
function displayCartItems() {
    const cartContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');

    // If the cart is empty, display a message
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is empty.</p>';
        totalPriceElement.innerText = '0.00';
        return;
    }

    let totalPrice = 0;

    // Loop through cart items and display them
    cart.forEach(item => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('product-item');
        productDiv.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: ${item.price} DA</p>
        `;
        cartContainer.appendChild(productDiv);
        totalPrice += item.price; // Calculate the total price
    });

    // Update the total price in the cart
    totalPriceElement.innerText = totalPrice.toFixed(2);
}

// Function to clear the cart
function clearCart() {
    // Clear cart data from localStorage
    localStorage.removeItem('cart');
    // Reload the cart page
    window.location.reload();
}

// Call displayCartItems() if on the cart page
if (window.location.pathname.includes('cart.html')) {
    displayCartItems();
}
