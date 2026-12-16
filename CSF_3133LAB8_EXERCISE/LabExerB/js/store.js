
/* ========================================
   1. SHOPPING CART
======================================== */

// Store selected products
let cart = [];

// Get HTML elements
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


/* ========================================
   2. ADD PRODUCTS TO CART
======================================== */

const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get product information
        const productName = button.getAttribute("data-name");
        const productPrice = parseFloat(button.getAttribute("data-price"));

        // Add product into cart
        cart.push({
            name: productName,
            price: productPrice
        });

        // Update cart information
        updateCart();

        // Display toast notification
        showToast(productName);

    });

});


/* ========================================
   3. UPDATE CART
======================================== */

function updateCart() {

    // Update product count
    cartCount.textContent = cart.length;

    // Clear previous cart items
    cartItems.innerHTML = "";

    let total = 0;

    // Check whether cart is empty
    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="text-muted">Your cart is empty.</p>';

    } else {

        // Display each product
        cart.forEach(function(product) {

            total += product.price;

            const item = document.createElement("div");

            item.className =
                "d-flex justify-content-between align-items-center mb-3";

            const name = document.createElement("span");
            name.textContent = product.name;

            const price = document.createElement("span");
            price.textContent = "RM " + product.price.toFixed(2);

            item.appendChild(name);
            item.appendChild(price);

            cartItems.appendChild(item);

        });

    }

    // Display total price
    cartTotal.textContent = total.toFixed(2);

}


/* ========================================
   4. TOAST NOTIFICATION
======================================== */

function showToast(productName) {

    const toastElement = document.getElementById("cartToast");
    const toastMessage = document.getElementById("toastMessage");

    // Update notification message
    toastMessage.textContent =
        productName + " has been added to your cart!";

    // Display Bootstrap toast
    const toast = new bootstrap.Toast(toastElement);

    toast.show();

}


/* ========================================
   5. CHECKOUT BUTTON
======================================== */

const checkoutButton = document.getElementById("checkoutButton");

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

    } else {

        alert("Thank you for shopping with TechZone!");

        // Empty the cart
        cart = [];

        // Update cart display
        updateCart();

        // Close shopping cart modal
        const modalElement = document.getElementById("cartModal");

        const modal = bootstrap.Modal.getInstance(modalElement);

        if (modal) {
            modal.hide();
        }

    }

});


/* ========================================
   6. CONTACT FORM VALIDATION
======================================== */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!contactForm.checkValidity()) {

        event.stopPropagation();

    } else {

        alert("Thank you! Your message has been submitted.");

        contactForm.reset();

        contactForm.classList.remove("was-validated");

        return;

    }

    contactForm.classList.add("was-validated");

});


/* ========================================
   7. FOOTER YEAR
======================================== */

document.getElementById("footerYear").textContent =
    new Date().getFullYear();
