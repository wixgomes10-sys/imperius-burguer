// 1. DADOS DOS PRODUTOS
const lanches = [
    { id: "01", nome: "Hamburg", desc: "Carne, Salada e Batatinha", preco: 12.00 },
    { id: "02", nome: "Eggs Burg", desc: "Carne, Ovo, Salada e Batatinha", preco: 15.00 },
    { id: "03", nome: "X-Burg", desc: "Carne, Queijo, Salada e Batatinha", preco: 15.00 },
    { id: "04", nome: "X-Eggs Burg", desc: "Carne, Ovo, Queijo, Salada e Batatinha", preco: 17.00 },
    { id: "05", nome: "Imperius", desc: "2 Carnes, 2 Ovo, Queijo, presunto, Salada e Batatinha", preco: 23.00 },
    { id: "06", nome: "X-Calabacon", desc: "Carne, Queijo, Calabresa, Bacon, Salada e Batatinha", preco: 19.00 },
    { id: "07", nome: "X-Eggs Calabacon", desc: "Carne, Ovo, Queijo, Calabresa, Salada e Batatinha", preco: 21.00 },
    { id: "08", nome: "Eggs Cala Bacon", desc: "Carne, Calabresa, Becon, Ovo, Salada e Batatinha", preco: 19.00 },
    { id: "09", nome: "X-Calabresa", desc: "Calabresa, Carne, Queijo, Salada e Batatinha", preco: 17.00 },
    { id: "10", nome: "Eggs Calabresa", desc: "Carne, Ovo, Calabresa, Salada e Batatinha", preco: 17.00 },
    { id: "11", nome: "X-Eggs Calabresa", desc: "Carne, Ovo, Calabresa, Queijo, Salada e Batatinha", preco: 19.00 },
    { id: "12", nome: "X-Bacon", desc: "Carne, Queijo, Bacon, Salada e Batatinha", preco: 17.00 },
    { id: "13", nome: "Eggs Bacon", desc: "Carne, Ovo, Bacon, Salada e Batatinha", preco: 17.00 },
    { id: "14", nome: "X-Eggs Bacon", desc: "Carne, Ovo, Queijo, Bacon, Salada e Batatinha", preco: 19.00 },
    { id: "15", nome: "X-Salada", desc: "Carne, Queijo, Presunto, Salada e Batatinha", preco: 16.00 },
    { id: "16", nome: "X-Eggs Salada", desc: "Carne, Queijo, Presunto, Ovo, Salada e Batatinha", preco: 17.00 },
    { id: "17", nome: "Hot Dog", desc: "Salsicha, Salada e Batatinha", preco: 10.00 },
    { id: "18", nome: "X-Hot", desc: "Salsicha, Queijo, Salada e Batatinha", preco: 11.00 },
    { id: "19", nome: "Eggs Hot", desc: "Salsicha, Ovo, Salada e Batatinha", preco: 11.00 },
    { id: "20", nome: "X-Eggs Hot", desc: "Salsicha, Ovo, Queijo, Salada e Batatinha", preco: 15.00 },
    { id: "21", nome: "Misto Quente", desc: "Pão de Forma, Queijo e Presunto", preco: 12.00 },
    { id: "22", nome: "Queijo Quente", desc: "Pão de Forma, Queijo", preco: 11.00 },
    { id: "23", nome: "Bauru", desc: "Carne, Ovo, Queijo, Presunto, Salsicha, Salada e Batatinha", preco: 20.00 },
    { id: "24", nome: "Americano", desc: "Salsicha, Ovo, Queijo, Presunto, Salada e Batatinha", preco: 17.00 },
    { id: "25", nome: "Americano Especial", desc: "3 Pães de Forma, 2 Queijo, 2 Presunto, Ovo, Salada e Batatinha", preco: 22.00 },
    { id: "26", nome: "X-Salame", desc: "Carne, Queijo, Salame, Salada e Batatinha", preco: 18.00 },
    { id: "27", nome: "Eggs Salame", desc: "Carne, Ovo, Salame, Salada e Batatinha", preco: 18.00 },
    { id: "28", nome: "X-Eggs Salame", desc: "Carne, Queijo, Ovo, Salame, Salada e Batatinha", preco: 20.00 },
    { id: "29", nome: "Hamburg Dog", desc: "Carne, Salsicha, Salada e Batatinha", preco: 13.00 },
    { id: "30", nome: "X-Hamburg Dog", desc: "Carne, Queijo, Salsicha, Salada e Batatinha", preco: 15.00 },
    { id: "31", nome: "Eggs Hamburg Dog", desc: "Carne, Ovo, Salsicha, Salada e Batatinha", preco: 15.00 },
    { id: "32", nome: "X-Eggs Hamburg Dog", desc: "Carne, Queijo, Ovo, Salsicha, Salada e Batatinha", preco: 18.00 },
    { id: "33", nome: "X-Frango", desc: "Frango, Queijo, Salada e Batatinha", preco: 17.00 },
    { id: "34", nome: "Egss Frango", desc: "Frango, Ovo, Salada e Batatinha", preco: 17.00 },
    { id: "35", nome: "X-Eggs Frango", desc: "Frango, Ovo, Queijo, Salada e Batatinha", preco: 19.00 },
    { id: "36", nome: "X-Tudo 1", desc: "1 Pão de Hamburg, Carne, Ovo, Salsicha, Queijo, Presunto, Calabresa, Bacon, Frango, Salada e Batatinha", preco: 25.00 },
    { id: "37", nome: "X-Tudo 2", desc: "2 Pão de Hambúrguer, Carne, Ovo, Salsicha, Queijo, Presunto, Calabresa, Bacon, Frango, Salada e Batatinha", preco: 35.00 },
    { id: "38", nome: "X-Tudo 3", desc: "3 Pão de Hamburg, Carne, Ovo, Salsicha, Queijo, Presunto, Calabresa, Bacon, Frango, Salada e Batatinha", preco: 45.00 },
    { id: "39", nome: "X-Tudo 4", desc: "4 Pão de Hambúrguer, 2 Carne, 2 Salsicha, 2 Ovos, 2 Presunto, 2 Queijo, Calabresa, Bacon, Frango, Salada e Batata Palha", preco: 70.00 }
];

const bebidas = [
    { id: "40", nome: "Maracujá", desc: "Suco", preco: 5.00 },
    { id: "41", nome: "Goiaba", desc: "Suco", preco: 5.00 },
    { id: "42", nome: "Acerola", desc: "Suco", preco: 5.00 },
    { id: "43", nome: "Refri em Lata", desc: "Refrigerante", preco: 6.00 },
    { id: "44", nome: "Refri 1L.", desc: "Refrigerante", preco: 10.00 },
    { id: "45", nome: "Refri 2L.", desc: "Refrigerante", preco: 15.00 },
    { id: "46", nome: "Água", desc: "Água mineral", preco: 3.00 }
];

const adicionais = [
    { id: "47", nome: "Carne", preco: 4.00 },
    { id: "48", nome: "Bacon", preco: 6.00 },
    { id: "49", nome: "Calabresa", preco: 6.00 },
    { id: "50", nome: "Queijo", preco: 4.00 },
    { id: "51", nome: "Presunto", preco: 3.00 },
    { id: "52", nome: "Salsicha", preco: 3.00 },
    { id: "53", nome: "Frango", preco: 5.00 },
    { id: "54", nome: "Ovo", preco: 2.00 }
];

function openTab(evt, categoryName) {
    // Esconde todos os conteúdos das abas
    const tabContent = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContent.length; i++) {
        tabContent[i].classList.remove("active-content");
    }

    // Remove a classe "active" de todos os botões
    const tabBtns = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.remove("active");
    }

    // Mostra a aba atual e adiciona a classe "active" ao botão que a abriu
    document.getElementById(categoryName).classList.add("active-content");
    evt.currentTarget.classList.add("active");
    
    // Rola para o topo da categoria suavemente
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 2. RENDERIZAÇÃO
function renderMenu(items, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        const precoFormatado = item.preco.toFixed(2).replace('.', ',');

        div.innerHTML = `
            <div class="item-info">
                <h3>${item.id ? item.id + ' - ' : ''}${item.nome}</h3>
                ${item.desc ? `<p>${item.desc}</p>` : ''}
            </div>
            <div class="item-actions">
                <span class="price">R$ ${precoFormatado}</span>
                <button class="add-btn" onclick="addToCart('${item.id}', '${item.nome}', ${item.preco})">
                    Adicionar
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderMenu(lanches, 'menu-lanches');
    renderMenu(bebidas, 'menu-bebidas');
    renderMenu(adicionais, 'menu-adicionais');
});

// 3. LÓGICA DO CARRINHO
let cart = [];

function addToCart(id, nome, preco) {
    cart.push({ id, nome, preco });
    updateCart();
    const btn = event.target;
    btn.innerText = "✔";
    setTimeout(() => btn.innerText = "Adicionar", 1000);
}

function updateCart() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalValue = document.getElementById('cart-total-value');
    
    if(cartCount) cartCount.innerText = cart.length;
    if(cartItems) {
        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach((item, index) => {
            total += item.preco;
            cartItems.innerHTML += `
                <div class="cart-item">
                    <span>${item.nome}</span>
                    <span>R$ ${item.preco.toFixed(2).replace('.', ',')} 
                    <button class="remove-btn" onclick="removeFromCart(${index})">❌</button></span>
                </div>
            `;
        });
        if(totalValue) totalValue.innerText = total.toFixed(2).replace('.', ',');
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = (modal.style.display === 'block') ? 'none' : 'block';
}

function toggleAddress(show) {
    document.getElementById('address-box').style.display = show ? 'block' : 'none';
}

// 4. PAGAMENTO MODERNO (Refinado)
function selectPayment(method) {
    // Estética dos botões
    document.querySelectorAll('.pay-method').forEach(el => el.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    // Atualiza o valor escondido
    document.getElementById('selected-payment').value = method;

    // Mostra detalhes específicos
    document.getElementById('change-box').style.display = (method === 'Dinheiro') ? 'block' : 'none';
    const pixInfo = document.getElementById('pix-info');
    if(pixInfo) pixInfo.style.display = (method === 'PIX') ? 'block' : 'none';
}

function generateOrderCode() {
    return '#IMP-' + Math.random().toString(36).substr(2, 4).toUpperCase();
}

// 5. FINALIZAÇÃO
async function finishOrder() {

    if(cart.length === 0) return alert("Carrinho vazio");

    const name = document.getElementById('client-name').value;
    const address = document.getElementById('client-address').value;
    const deliveryType = document.querySelector('input[name="delivery-type"]:checked').value;
    const paymentMethod = document.getElementById('selected-payment').value;
    const total = document.getElementById('cart-total-value').innerText.replace(',', '.');

    const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            customer_name: name,
            address,
            delivery_type: deliveryType,
            payment_method: paymentMethod,
            total,
            items: cart.map(item => ({
                product_id: item.id,
                quantity: 1
            }))
        })
    });

    const data = await response.json();

    alert("Pedido realizado com sucesso! Nº: " + data.orderId);

    cart = [];
    updateCart();
}