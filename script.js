// --- 1. PREMIUM NOTIFICATION SYSTEM (Replaces alert) ---
function showNotification(message) {
    let oldNotify = document.querySelector('.cart-notification');
    if (oldNotify) oldNotify.remove();

    let notification = document.createElement('div');
    notification.className = 'cart-notification show';
    notification.innerHTML = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// --- 2. CART LOGIC ---
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name: name, price: price });
    localStorage.setItem("cart", JSON.stringify(cart));
    
    showNotification(`<i class="fa-solid fa-circle-check"></i> ${name} added to cart!`);
}

// --- 3. SMART PROFILE STATUS (Login vs Sign-out) ---
function updateProfileStatus() {
    const isLoggedIn = sessionStorage.getItem("isLoggedIn");
    const icon = document.querySelector('.fa-user');

    if (icon) {
        icon.onclick = null;
        if (isLoggedIn) {
            // If logged in, clicking the icon opens the Sign Out menu
            icon.onclick = function(e) {
                e.stopPropagation();
                let menu = document.getElementById("profileMenu");
                if (menu) menu.classList.toggle("show-menu");
            };

            let name = localStorage.getItem("storedName") || "User";
            let display = document.getElementById("userDisplay");
            if (display) display.innerText = "Hi, " + name;
        } else {
            // If guest, clicking goes to login page
            icon.onclick = function() {
                window.location.href = "login.html";
            };
        }
    }
}

// --- 4. SIGN OUT LOGIC ---
function logout() {
    sessionStorage.removeItem("isLoggedIn");
    showNotification("<i class='fa-solid fa-right-from-bracket'></i> Signing out of Essentra...");
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1500);
}

// --- 5. CASH ON DELIVERY & ORDER PLACEMENT ---
function placeOrder() {
    // 1. Hide the payment modal
    let modal = document.getElementById("paymentModal");
    if (modal) modal.style.display = "none";

    // 2. Show the professional success notification
    showNotification("<i class='fa-solid fa-truck-fast'></i> Success! Your order is placed via Cash on Delivery.");

    // 3. Clear the cart from the browser
    localStorage.removeItem("cart");

    // 4. Redirect to Home Page after 3 seconds
    setTimeout(() => {
        window.location.href = "index.html";
    }, 3000);
}

// --- 6. GLOBAL UTILITIES ---

// Close profile menu or modals if clicking outside
window.onclick = function(event) {
    // Close Profile Menu
    let menu = document.getElementById("profileMenu");
    if (menu && !event.target.matches('.fa-user')) {
        menu.classList.remove('show-menu');
    }
    // Close Payment Modal
    let pModal = document.getElementById("paymentModal");
    if (event.target == pModal) {
        pModal.style.display = "none";
    }
}

// Initialize logic on every page load
window.onload = function() {
    updateProfileStatus();
};

// --- 7. REMOVE ITEM FROM CART ---
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    // Remove the item at the specific index
    let removedItem = cart.splice(index, 1);
    
    // Save the updated cart back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // Show premium notification
    showNotification(`<i class="fa-solid fa-trash"></i> Removed ${removedItem[0].name} from cart.`);
    
    // Refresh the cart display (if we are on the cart page)
    if (typeof renderCart === "function") {
        renderCart();
    }
}

// --- 8. SEARCH PERFUME LOGIC ---
function searchPerfume() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let cards = document.getElementsByClassName('product-card');

    for (let i = 0; i < cards.length; i++) {
        // We add [0] here to pick the FIRST <h3> in the card
        let nameElement = cards[i].getElementsByTagName('h3')[0];
        
        if (nameElement) {
            // We MUST use .innerText to get the actual words (like "Royal Oud")
            let name = nameElement.innerText.toLowerCase();
            
            if (name.includes(input)) {
                cards[i].style.display = ""; // Show matching perfume
            } else {
                cards[i].style.display = "none"; // Hide others
            }
        }
    }
}