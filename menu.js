let cartCount = 0;
let cartTotal = 0;

function addToCart(name, price) {
    cartCount++;
    cartTotal += price;

    const cartBar = document.getElementById('cart-bar');
    
    // This makes the hidden bar appear
    cartBar.style.display = 'flex'; 

    document.getElementById('item-count').innerText = `${cartCount} Items`;
    document.getElementById('total-price').innerText = `₹${cartTotal}`;
    
    console.log("Added to cart:", name); // For debugging in your browser console
}