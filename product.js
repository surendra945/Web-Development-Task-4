const products = [
    { name: "Headphones", category: "electronics", price: 1200, rating: 4 },
    { name: "Shirt", category: "fashion", price: 600, rating: 5 },
    { name: "Smartwatch", category: "electronics", price: 2500, rating: 3 },
    { name: "Jeans", category: "fashion", price: 900, rating: 4 }
];

function display(products) {
    const list = document.getElementById("productList");
    list.innerHTML = "";
    products.forEach(p => {
        list.innerHTML += `
        <div class="card">
            <h3>${p.name}</h3>
            <p>Price: ₹${p.price}</p>
            <p>Rating: ⭐ ${p.rating}</p>
        </div>`;
    });
}

function filterProducts() {
    const value = document.getElementById("filter").value;

    if (value === "all") display(products);
    else display(products.filter(p => p.category === value));
}

function sortProducts() {
    const value = document.getElementById("sort").value;
    let sorted = [...products];

    if (value === "price_low") sorted.sort((a, b) => a.price - b.price);
    if (value === "price_high") sorted.sort((a, b) => b.price - a.price);
    if (value === "rating") sorted.sort((a, b) => b.rating - a.rating);

    display(sorted);
}

display(products);
