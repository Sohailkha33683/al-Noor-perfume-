const products = [
    {
        name: "DARK SIDE",
        price: "599",
        image: "images/darkside.png",
        category: "Musk",
        desc: "Deep, bold and long-lasting fragrance."
    },
    {
        name: "CK GOLD",
        price: "499",
        image: "images/ckgold.png",
        category: "Luxury",
        desc: "Smooth, elegant and luxurious fragrance."
    },
    {
        name: "Invictus",
        price: "499",
        image: "images/invictus.png",
        category: "Luxury",
        desc: "Fresh, energetic and powerful fragrance."
    },
    {
        name: "White Musk",
        price: "649",
        image: "images/whitemusk.png",
        category: "Musk",
        desc: "Soft, clean and elegant musk fragrance."
    },
    {
        name: "Signature Gold",
        price: "649",
        image: "images/signaturegold.png",
        category: "Luxury",
        desc: "Rich, elegant and luxurious fragrance."
    },
    {
        name: "Azamal Royal",
        price: "649",
        image: "images/azamalroyal.png",
        category: "Luxury",
        desc: "Royal, elegant and sophisticated fragrance."
    },
    {
        name: "Secret",
        price: "549",
        image: "images/secret.png",
        category: "Luxury",
        desc: "Mysterious, charming and elegant fragrance."
    },
    {
        name: "One Man Show",
        price: "649",
        image: "images/onemanshow.png",
        category: "Luxury",
        desc: "Bold, confident and unforgettable fragrance."
    },
    {
        name: "Black Gulab",
        price: "499",
        image: "images/blackgulab.png",
        category: "Floral",
        desc: "Rich floral fragrance with a mysterious touch."
    },
    {
        name: "Agucchi Flora",
        price: "499",
        image: "images/agucchi.png",
        category: "Floral",
        desc: "Fresh, charming and elegant floral fragrance."
    },
    {
        name: "Aseel",
        price: "499",
        image: "images/aseel.png",
        category: "Luxury",
        desc: "Bold, powerful and luxurious fragrance."
    },
    {
        name: "Gulab",
        price: "499",
        image: "images/gulab.png",
        category: "Floral",
        desc: "Fresh, romantic and elegant rose fragrance."
    },
    {
        name: "Gulab 12ml",
        price: "499",
        image: "images/gulab12ml.png",
        category: "Floral",
        desc: "Fresh and elegant rose fragrance."
    },
    {
        name: "Musk Rizali 12ml",
        price: "799",
        image: "images/muskrizali12ml.png",
        category: "Luxury",
        desc: "Rich, smooth and luxurious musk fragrance."
    },
    {
        name: "Black Gulab 12ml",
        price: "499",
        image: "images/blackgulab12ml.png",
        category: "Floral",
        desc: "Floral elegance with a mysterious touch."
    },
    {
        name: "White Oud 12ml",
        price: "649",
        image: "images/whiteoud12ml.png",
        category: "Oud",
        desc: "Smooth oud with musk, amber and woody notes."
    }
];

/* ================= CART ================= */
let cart = [];

/* ================= RENDER PRODUCTS ================= */
function renderProducts(filteredProducts) {
    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    if (filteredProducts.length === 0) {
        grid.innerHTML = `
            <p class="no-products">No perfumes found.</p>
        `;
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        const productImage = product.image 
            ? `<img src="\( {product.image}" alt=" \){product.name}" onerror="this.style.display='none'">` 
            : "";

        card.innerHTML = `
            ${productImage}
            <div class="info">
                <h3>${product.name}</h3>
                <p>${product.desc}</p>
                <div class="price">₹${product.price}/-</div>
                <button class="add-cart-btn" onclick="addToCart('${product.name}')">
                    <i class="fa-solid fa-cart-plus"></i> Add to Cart
                </button>
                <button class="order-btn" onclick="orderOnWhatsApp('\( {product.name}', ' \){product.price}')">
                    <i class="fa-brands fa-whatsapp"></i> Order Now
                </button>
            </div>
        `;

        grid.appendChild(card);
    });
}

/* ================= SEARCH + FILTER ================= */
function filterProducts() {
    const searchTerm = document.getElementById("search").value.toLowerCase();
    const category = document.getElementById("category").value;

    const filtered = products.filter(product => {
        const searchText = (product.name + " " + product.category + " " + product.desc).toLowerCase();
        const matchesSearch = searchText.includes(searchTerm);
        const matchesCategory = !category || product.category === category;

        return matchesSearch && matchesCategory;
    });

    renderProducts(filtered);
}

/* ================= ADD TO CART ================= */
function addToCart(productName) {
    const product = products.find(p => p.name === productName);
    const existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

/* ================= UPDATE CART ================= */
function updateCart() {
    const cartCount = document.getElementById("cartCount");
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    renderCart();
}

/* ================= RENDER CART ================= */
function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">Your cart is empty 🛒</p>`;
        cartTotal.textContent = "0";
        return;
    }

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = Number(item.price) * item.quantity;
        total += itemTotal;

        const cartImage = item.image 
            ? `<img src="\( {item.image}" alt=" \){item.name}" onerror="this.style.display='none'">` 
            : "";

        cartItems.innerHTML += `
            <div class="cart-item">
                ${cartImage}
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>₹${item.price}/-</p>
                    <div class="quantity">
                        <button onclick="changeQuantity(${index}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
    });

    cartTotal.textContent = total;
}

/* ================= CHANGE QUANTITY ================= */
function changeQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCart();
}

/* ================= REMOVE FROM CART ================= */
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

/* ================= SHOW CART ================= */
function showCart() {
    document.getElementById("cartModal").classList.add("active");
    renderCart();
}

/* ================= CLOSE CART ================= */
function closeCart() {
    document.getElementById("cartModal").classList.remove("active");
}

/* ================= SINGLE WHATSAPP ORDER ================= */
function orderOnWhatsApp(name, price) {
    const message = `Assalamualaikum, Mujhe \( {name} perfume chahiye. Price: ₹ \){price}`;
    const whatsappURL = `https://wa.me/919351656301?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
}

/* ================= CART WHATSAPP ORDER ================= */
function orderCartOnWhatsApp() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Assalamualaikum, Mujhe ye perfumes order karne hain:\n\n";
    let total = 0;

    cart.forEach(item => {
        const itemTotal = Number(item.price) * item.quantity;
        total += itemTotal;
        message += `${item.name} x \( {item.quantity} - ₹ \){itemTotal}\n`;
    });

    message += `\nTotal: ₹${total}`;

    const whatsappURL = `https://wa.me/919351656301?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
}

/* ================= MOBILE MENU ================= */
function toggleMenu() {
    const nav = document.getElementById("navMenu");
    nav.classList.toggle("active");
}

/* ================= INITIAL LOAD ================= */
renderProducts(products);