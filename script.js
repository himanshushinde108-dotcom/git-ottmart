let products = [
  {
    name: "YouTube Premium (1 Month)",
    price: 20,
    category: "subscriptions",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/42/YouTube_icon_%282013-2017%29.png"
  },
  {
    name: "YouTube Family Premium (1 Month)",
    price: 60,
    category: "subscriptions",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/42/YouTube_icon_%282013-2017%29.png"
  },
  {
    name: "Netflix (1 Month)",
    price: 120,
    category: "subscriptions",
    img: "https://vignette2.wikia.nocookie.net/logopedia/images/b/b2/NetflixIcon2016.jpg/revision/latest/scale-to-width-down/2000?cb=20160620223003"
  },
  {
    name: "Sony LIV (1 Month)",
    price: 30,
    category: "subscriptions",
    img: "https://cdn.freelogovectors.net/wp-content/uploads/2021/12/sonyliv-logo-freelogovectors.net_-400x400.png"
  },
  {
    name: "CRUNCHYROLL (1 Month)",
    price: 50,
    category: "subscriptions",
    img: "https://is2-ssl.mzstatic.com/image/thumb/Purple114/v4/ba/81/86/ba818651-04c4-6556-4eca-976498102112/App_Icon_-_Small-marketing.lsr/1280x768bb.png"
  },
  {
    name: "SPOTIFY (1 Month)",
    price: 50,
    category: "subscriptions",
    img: "https://static.vecteezy.com/system/resources/previews/042/148/631/non_2x/spotify-logo-spotify-social-media-icon-free-png.png"
  },
  {
    name: "AIRTEL XTREAM(1 Month)",
    price: 40,
    category: "subscriptions",
    img: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/8d/ce/f1/8dcef19c-d597-a36f-1641-5cfa928ef456/AppIcon-1x_U007emarketing-0-10-0-85-220.png/1200x630wa.png"
  },
  {
    name: "APPLE MUSIC (6 Month)",
    price: 100,
    category: "subscriptions",
    img: "https://fabrikbrands.com/wp-content/uploads/Apple-Music-Logo-5.png"
  },
  {
    name: "JIOHOTSTAR(1 Month)",
    price: 60,
    category: "subscriptions",
    img: "https://tse4.mm.bing.net/th/id/OIP.aFJB4plUeHqm9VJyfFGo4QHaFj?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    name: "APPLE TV (1 Month)",
    price: 80,
    category: "subscriptions",
    img: "https://is2-ssl.mzstatic.com/image/thumb/Purple116/v4/1f/4c/8a/1f4c8ad7-61d2-9e79-47be-4a4c5e359e8f/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/1200x630wa.png"
  }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    saveCart();
    renderCart();
    
    // Refresh the product list to show "Selected" status
    displayProducts();

    // Trigger the Right-Side Notification
    showToast(name);
}

// Function to show Toast Notification
function showToast(productName) {
    const container = document.getElementById('toast-container');
    if (!container) return; 

    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-content">
            <div style="font-weight:600; color:#47e7bb; margin-bottom:4px;"><i class="fas fa-check-circle"></i> Added to Cart</div>
            <div style="font-size:0.9em; color:#e4e9f7;">${productName}</div>
        </div>
        <a href="checkout.html" class="toast-btn">Checkout <i class="fas fa-arrow-right"></i></a>
    `;

    container.appendChild(toast);

    // Auto-remove after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 300);
    }, 4000);
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.qty;
        total += subtotal;

        cartItemsContainer.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.price}</td>
                <td>
                    <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                    ${item.qty}
                    <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                </td>
                <td>${subtotal}</td>
                <td><button class="remove-btn" onclick="removeItem(${index})"><i class="fas fa-trash"></i></button></td>
            </tr>
        `;
    });

    if (cartTotal) cartTotal.innerText = total;
}

function updateQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart();
    renderCart();
    
    // Also refresh products so "Selected" state can be removed if item removed
    displayProducts();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    
    // Also refresh products so "Selected" state can be removed if item removed
    displayProducts();
}

function displayProducts() {
    const searchText = document.getElementById("searchBox")?.value.toLowerCase() || '';
    const sortType = document.getElementById("sortFilter")?.value || "default";

    let filtered = products.filter(p => p.name.toLowerCase().includes(searchText));

    // Sorting
    if (sortType === "low-high") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortType === "az") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    const productList = document.getElementById("productList");
    if (!productList) return;
    productList.innerHTML = "";
    
    filtered.forEach(p => {
        // Check if item is already in cart
        const isInCart = cart.find(item => item.name === p.name);
        
        // Define button appearance based on state
        const btnText = isInCart ? "Selected <i class='fas fa-check'></i>" : "Add to Cart";
        const btnClass = isInCart ? "selected-btn" : "";

        productList.innerHTML += `
            <div class="product">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button class="${btnClass}" onclick="addToCart('${p.name}', ${p.price})">${btnText}</button>
            </div>
        `;
    });
}

// Initialize event listeners if the DOM elements exist
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("searchBox")) {
        document.getElementById("searchBox").addEventListener("input", displayProducts);
    }
    if (document.getElementById("sortFilter")) {
        document.getElementById("sortFilter").addEventListener("change", displayProducts);
    }

    displayProducts();
    renderCart();
});