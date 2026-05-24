// Array containing the 20 products with realistic photography from Unsplash
const productsData = [
    { id: 1, name: "Nordic Velvet Couch", category: "couches", price: "$1,240", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Minimalist Lounge Armchair", category: "armchairs", price: "$450", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400&q=80" },
    { id: 3, name: "Scandi Oak Desk Chair", category: "chairs", price: "$180", img: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=400&q=80" },
    { id: 4, name: "Chesterfield Classic Sofa", category: "couches", price: "$2,100", img: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=400&q=80" },
    { id: 5, name: "Bouclé Rounded Armchair", category: "armchairs", price: "$620", img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=400&q=80" },
    { id: 6, name: "Midnight Matte Swivel Chair", category: "chairs", price: "$290", img: "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=400&q=80" },
    { id: 7, name: "Contemporary Sectional Set", category: "couches", price: "$3,400", img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=400&q=80" },
    { id: 8, name: "Sienna Leather Armchair", category: "armchairs", price: "$890", img: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=400&q=80" },
    { id: 9, name: "Retro Walnut Dining Chair", category: "chairs", price: "$150", img: "https://images.unsplash.com/photo-1561677978-583a8c7a4b43?auto=format&fit=crop&w=400&q=80" },
    { id: 10, name: "Cream Cushion Settee", category: "couches", price: "$1,150", img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80" },
    { id: 11, name: "Eames Classic Inspired Chair", category: "armchairs", price: "$950", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80" },
    { id: 12, name: "Industrial Steel High-Stool", category: "chairs", price: "$120", img: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=400&q=80" },
    { id: 13, name: "Emerald Velvet Studio Couch", category: "couches", price: "$1,680", img: "https://lovesofas.co.uk/cdn/shop/files/VelvetEmeraldGreen3SeaterAshtonSofa_4.jpg?v=1737025484" },
    { id: 14, name: "Canary Modern Accent Chair", category: "armchairs", price: "$410", img: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=400&q=80" },
    { id: 15, name: "Monochrome Executive Chair", category: "chairs", price: "$340", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdkHsCuwIrioxuVtbM2w9HZJl5pd2yv3kHFg&s" },
    { id: 16, name: "Luxe Tufted Daybed", category: "couches", price: "$1,950", img: "https://images.unsplash.com/photo-1512212621149-107ffe572d2f?auto=format&fit=crop&w=400&q=80" },
    { id: 17, name: "Rattan Woven Lounge Chair", category: "armchairs", price: "$320", img: "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=400&q=80" },
    { id: 18, name: "Minimalist Bar Lounge Seating", category: "chairs", price: "$165", img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=400&q=80" },
    { id: 19, name: "Warm Earth Toned Loveseat", category: "couches", price: "$1,390", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpBntKILkPGJaNxOhhrrfqvHC5e3CsM-jaRA&s" },
    { id: 20, name: "Brushed Gold Wire Chair", category: "chairs", price: "$210", img: "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=400&q=80" }
];

// Handles generating the markup structures and appending items to the document grid frame wrapper
function displayProducts(items) {
    const grid = document.getElementById("product-grid");
    grid.innerHTML = "";
    
    if(items.length === 0) {
        grid.innerHTML = `<p class="text-center" style="grid-column: 1/-1; padding: 48px 0; color: #a3a3a3;">No items available under this selection.</p>`;
        return;
    }

    items.forEach(prod => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div>
                <div class="product-image-frame">
                    <img src="${prod.img}" alt="${prod.name}">
                    <span class="product-badge">${prod.category}</span>
                </div>
                <h4 class="product-name">${prod.name}</h4>
            </div>
            <div class="product-footer">
                <span class="product-price">${prod.price}</span>
                <button class="product-view-btn">View</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Initial script render call when page mounts
document.addEventListener("DOMContentLoaded", () => {
    displayProducts(productsData);
});

// Category filtering system
function filterCategory(categoryName) {
    // Synchronize selected filter button views styling state
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    const activeBtn = document.getElementById(`btn-${categoryName}`);
    if (activeBtn) {
        activeBtn.classList.add("active");
    }

    // Filter array object references
    if(categoryName === 'all') {
        displayProducts(productsData);
    } else {
        const filtered = productsData.filter(p => p.category === categoryName);
        displayProducts(filtered);
    }

    // Scroll automatically directly to target category grid layout window viewports
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// Global Custom navigation handler
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Toggle mobile menu drawer visibility
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');
    menu.classList.toggle('hidden');
    
    if (menu.classList.contains('hidden')) {
        icon.className = "fa-solid fa-bars";
    } else {
        icon.className = "fa-solid fa-xmark";
    }
}

// Overlay Modals management control methods
function openModal(modalId) {
    document.getElementById(modalId).classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // freezes main page background scrolling actions
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
    document.body.style.overflow = 'auto'; // restores traditional screen viewport mechanics
}

// Generic Form validation execution interceptor handler
function handleSubmit(event, modalId) {
    event.preventDefault();
    alert("Form action completed successfully!");
    closeModal(modalId);
}