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
                <button data-id="{product.id}">Comprar</button>
            `;

            productsContainer.appendChild(div);

            const button = div.querySelector("button");
            button.addEventListener("click", () => addToCart(product));
        });
    })
    .catch(error => console.error("Erro ao carregar produtos:", error));

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else{
        cart.push({...product, quantity: 1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.title} adicionado ao carrinho!`);
}
