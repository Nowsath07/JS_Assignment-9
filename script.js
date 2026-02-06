const API_URL = "https://fakestoreapi.com/products";
const productList = document.getElementById("productList");
const form = document.getElementById("productForm");

const idInput = document.getElementById("productId");
const titleInput = document.getElementById("title");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("image");

/* =========================
   READ – Fetch Products
========================= */
async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

/* =========================
   Display Products
========================= */
function displayProducts(products) {
    productList.innerHTML = "";

    products.forEach(product => {
        productList.innerHTML += `
            <div class="col-md-3 mb-4">
                <div class="card h-100">
                    <img src="${product.image}" class="card-img-top p-3" height="200">
                    <div class="card-body">
                        <h6 class="card-title">${product.title}</h6>
                        <p class="fw-bold">$${product.price}</p>
                        <button class="btn btn-sm btn-warning" onclick="editProduct(${product.id}, '${product.title}', ${product.price}, '${product.image}')">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteProduct(${product.id})">Delete</button>
                    </div>
                </div>
            </div>
        `;
    });
}

/* =========================
   CREATE & UPDATE
========================= */
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const productData = {
        title: titleInput.value,
        price: priceInput.value,
        image: imageInput.value,
        description: "Sample description",
        category: "electronics"
    };

    try {
        if (idInput.value) {
            // UPDATE
            await fetch(`${API_URL}/${idInput.value}`, {
                method: "PUT",
                body: JSON.stringify(productData),
                headers: { "Content-Type": "application/json" }
            });
        } else {
            // CREATE
            await fetch(API_URL, {
                method: "POST",
                body: JSON.stringify(productData),
                headers: { "Content-Type": "application/json" }
            });
        }

        resetForm();
        fetchProducts();

    } catch (error) {
        console.error("Error saving product:", error);
    }
});

/* =========================
   EDIT (Fill Form)
========================= */
function editProduct(id, title, price, image) {
    idInput.value = id;
    titleInput.value = title;
    priceInput.value = price;
    imageInput.value = image;
}

/* =========================
   DELETE
========================= */
async function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        fetchProducts();
    } catch (error) {
        console.error("Error deleting product:", error);
    }
}

/* =========================
   Reset Form
========================= */
function resetForm() {
    idInput.value = "";
    form.reset();
}

// Initial Load
fetchProducts();
