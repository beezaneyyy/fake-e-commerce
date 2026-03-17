const productsContainer = document.getElementById("products");

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {
        products.forEach(product => {
            const div = document.createElement("div");
            div.classList.add("product");

            div.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p>$ ${product.price.toFixed(2)}</p><br>
            `;

            productsContainer.appendChild(div);
        })})
