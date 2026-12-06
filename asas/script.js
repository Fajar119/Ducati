
const menus = document.getElementById("menus");
const status = document.getElementById("responseStatus");
const search = document.getElementById("searchInput");
const filter = document.getElementById("categoryFilter");

let products = [];

async function fetchData() {
    try {
        const response = await fetch("data.json");

        if (!response.ok) throw new Error("Gagal mengambil data");

        const result = await response.json();

        if (result.status !== "success") {
            throw new Error("Data tidak tersedia");
        }

        products = result.data;

        [...new Set(products.map(p => p.category))].forEach(category => {
            filter.innerHTML += `<option value="${category}">${category}</option>`;
        });

        displayProducts(products);
        status.textContent = `${products.length} produk berhasil ditampilkan`;

    } catch (error) {
        status.textContent = "Gagal mengambil data produk";
        console.error(error);
    }
}

function displayProducts(data) {
    menus.innerHTML = "";

    if (data.length === 0) {
        menus.innerHTML = '<p class="empty-message">Produk tidak ditemukan.</p>';
        return;
    }

    data.forEach(p => {
        menus.innerHTML += `
            <div class="menu-item">
                <img src="${p.image}" alt="${p.name}" loading="lazy">

                <div class="menu-info">
                    <p class="menu-name">${p.name}</p>
                    <p class="menu-price">€ ${p.price}</p>
                    <p class="menu-category">${p.category}</p>
                    <p class="menu-description">${p.description}</p>
                </div>
            </div>
        `;
    });
}

function filterProducts() {
    const keyword = search.value.toLowerCase();
    const category = filter.value;

    const result = products.filter(p =>
        (p.name.toLowerCase().includes(keyword) ||
         p.description.toLowerCase().includes(keyword) ||
         p.category.toLowerCase().includes(keyword)) &&
        (category === "all" || p.category === category)
    );

    displayProducts(result);
    status.textContent = `${result.length} produk ditemukan`;
}

search.addEventListener("input", filterProducts);
filter.addEventListener("change", filterProducts);

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    menuToggle.textContent =
        navMenu.classList.contains("active") ? "✕" : "☰";
});

navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

fetchData();
