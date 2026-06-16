// 1. Mock Database Array (Data Source)
const productDatabase = [
    { id: 1, name: "Wireless Noise-Canceling Headphones", category: "electronics", price: 199.99 },
    { id: 2, name: "Ergonomic Mechanical Keyboard", category: "electronics", price: 89.50 },
    { id: 3, name: "Smart Fitness Watch", category: "fitness", price: 149.00 },
    { id: 4, name: "Premium Yoga Mat", category: "fitness", price: 35.00 },
    { id: 5, name: "Adjustable Standing Desk", category: "office", price: 299.00 },
    { id: 6, name: "Mesh Ergonomic Office Chair", category: "office", price: 180.00 },
    { id: 7, name: "4K Ultra HD Monitor", category: "electronics", price: 349.99 },
    { id: 8, name: "Stainless Steel Water Bottle", category: "fitness", price: 24.95 }
];

// 2. DOM Elements Selection
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const resultsGrid = document.getElementById('resultsGrid');

// 3. API Handler: Filter and Render Function
function filterProducts() {
    // Grab modern query variables and lowercase them for broad match parsing
    const searchQuery = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    // Execute the filtering logic
    const filteredList = productDatabase.filter(product => {
        // Condition A: Matches category drop-down
        const matchesCategory = (selectedCategory === 'all' || product.category === selectedCategory);
        
        // Condition B: Matches text characters inside the product name string
        const matchesSearch = product.name.toLowerCase().includes(searchQuery);

        return matchesCategory && matchesSearch;
    });

    // Render output to screen
    displayProducts(filteredList);
}

// 4. Component Builder: Output UI HTML Injection
function displayProducts(products) {
    // Clear out old data cards
    resultsGrid.innerHTML = "";

    // Handle empty query results exceptions
    if (products.length === 0) {
        resultsGrid.innerHTML = `<div class="no-results">No products match your search criteria.</div>`;
        return;
    }

    // Map array elements over HTML templates string blocks
    products.forEach(product => {
        const cardHTML = `
            <div class="card">
                <div>
                    <div class="card-category">${product.category}</div>
                    <h3 class="card-title">${product.name}</h3>
                </div>
                <div class="card-price">$${product.price.toFixed(2)}</div>
            </div>
        `;
        resultsGrid.insertAdjacentHTML('beforeend', cardHTML);
    });
}

// 5. Event Listeners (Triggers filtering engine on user typing/selecting)
searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);

// Initial Execution to populate grid when browser opens page
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(productDatabase);
});