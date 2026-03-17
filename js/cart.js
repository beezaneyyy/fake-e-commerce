document.addEventListener("DOMContentLoaded", () => {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalElement = document.getElementById("cart-total");
    const checkoutBtn = document.getElementById("checkout-btn");

    // Inicializa o carrinho do localStorage ou cria vazio
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Renderiza o carrinho
    function renderCart() {
        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
            cartTotalElement.textContent = "";
            checkoutBtn.style.display = "none"; // esconde botão se não houver itens
            return;
        }

        checkoutBtn.style.display = "inline-flex"; // mostra botão se houver itens

        let total = 0;

        cart.forEach(item => {
            const div = document.createElement("div");
            div.classList.add("cart-item");
            div.innerHTML = `
                <img src="${item.image}" alt="${item.title}" style="width:100px;"/>
                <div>
                    <h3>${item.title}</h3>
                    <p>Preço: $${item.price.toFixed(2)}</p>
                    <p>Quantidade: ${item.quantity}</p>
                    <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>
                    <button class="remove-btn" data-id="${item.id}">
                        <img src="../img/trash.png" alt="Remover" width="20" height="20">
                    </button>
                </div>
            `;
            cartItemsContainer.appendChild(div);

            // Evento do botão de remover
            div.querySelector(".remove-btn").addEventListener("click", () => {
                removeFromCart(item.id);
            });

            total += item.price * item.quantity;
        });

        cartTotalElement.textContent = `Total: $${total.toFixed(2)}`;
    }

    // Função para remover item
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
    }

    // Evento para finalizar compra
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

        alert(`Compra finalizada!\nTotal: $${total.toFixed(2)}`);

        cart = [];
        localStorage.removeItem("cart");
        renderCart();
    });

    renderCart();
});
