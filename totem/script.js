// Menu Data
const menuData = {
    pratos: [
        {
            id: 1,
            name: "Feijoada Completa",
            description: "Feijoada tradicional com linguiça, bacon, carne seca e acompanhamentos",
            price: 28.90,
            customizable: true,
            customizations: {
                ingredients: [
                    { id: "sem_feijao", label: "Sem feijão", type: "checkbox" },
                    { id: "sem_linguica", label: "Sem linguiça", type: "checkbox" },
                    { id: "sem_bacon", label: "Sem bacon", type: "checkbox" }
                ],
                cooking: [

                    { id: "pouco_sal", label: "Pouco sal", type: "radio", name: "tempero" },
                    { id: "sem_pimenta", label: "Sem pimenta", type: "radio", name: "tempero" }
                ]
            }
        },
        {
            id: 2,
            name: "Picanha Grelhada",
            description: "Picanha grelhada com arroz, feijão e vinagrete",
            price: 35.90,
            customizable: true,
            customizations: {
                cooking: [
                    { id: "mal_passada", label: "Mal passada", type: "radio", name: "ponto" },
                    { id: "ao_ponto", label: "Ao ponto", type: "radio", name: "ponto" },
                    { id: "bem_passada", label: "Bem passada", type: "radio", name: "ponto" }
                ],
                ingredients: [
                    { id: "sem_gordura", label: "Sem gordura", type: "checkbox" }
                ]
            }
        },
        {
            id: 3,
            name: "Frango à Parmegiana",
            description: "Filé de frango empanado com molho de tomate e queijo derretido",
            price: 24.90,
            customizable: true,
            customizations: {
                ingredients: [
                    { id: "queijo_extra", label: "Queijo extra", type: "checkbox" },
                    { id: "sem_molho", label: "Sem molho de tomate", type: "checkbox" }
                ]
            }
        },
        {
            id: 4,
            name: "Salmão Grelhado",
            description: "Salmão grelhado com legumes e arroz integral",
            price: 42.90,
            customizable: true,
            customizations: {
                cooking: [
                    { id: "mal_passado", label: "Mal passado", type: "radio", name: "ponto" },
                    { id: "ao_ponto", label: "Ao ponto", type: "radio", name: "ponto" },
                    { id: "bem_passado", label: "Bem passado", type: "radio", name: "ponto" }
                ]
            }
        },
        {
            id: 5,
            name: "Lasanha Bolonhesa",
            description: "Lasanha tradicional com molho bolonhesa e queijo gratinado",
            price: 26.90,
            customizable: false
        }
    ],
    acompanhamentos: [
        {
            id: 6,
            name: "Batata Frita",
            description: "Porção de batata frita crocante",
            price: 12.90,
            customizable: false
        },
        {
            id: 7,
            name: "Salada Caesar",
            description: "Alface, croutons, parmesão e molho caesar",
            price: 15.90,
            customizable: false
        },
        {
            id: 8,
            name: "Arroz à Grega",
            description: "Arroz com legumes e temperos especiais",
            price: 10.90,
            customizable: false
        }
    ],
    bebidas: [
        {
            id: 9,
            name: "Refrigerante Lata",
            description: "Coca-Cola, Guaraná ou Fanta",
            price: 5.90,
            customizable: false
        },
        {
            id: 10,
            name: "Suco Natural",
            description: "Laranja, limão ou maracujá",
            price: 8.90,
            customizable: false
        },
        {
            id: 11,
            name: "Água Mineral",
            description: "Água mineral sem gás 500ml",
            price: 3.90,
            customizable: false
        }
    ],
    sobremesas: [
        {
            id: 12,
            name: "Pudim de Leite",
            description: "Pudim caseiro com calda de caramelo",
            price: 9.90,
            customizable: false
        },
        {
            id: 13,
            name: "Brigadeiro Gourmet",
            description: "Brigadeiro artesanal com granulado belga",
            price: 7.90,
            customizable: false
        },
        {
            id: 14,
            name: "Sorvete",
            description: "Sorvete de chocolate, baunilha ou morango",
            price: 8.90,
            customizable: false
        }
    ],
    combos: [
        {
            id: 15,
            name: "Combo Executivo",
            description: "Prato principal + acompanhamento + bebida",
            price: 32.90,
            customizable: false
        },
        {
            id: 16,
            name: "Combo Família",
            description: "2 pratos principais + 2 acompanhamentos + 2 bebidas",
            price: 65.90,
            customizable: false
        },
        {
            id: 17,
            name: "Combo Completo",
            description: "Prato principal + acompanhamento + bebida + sobremesa",
            price: 39.90,
            customizable: false
        }
    ]
};

// Global State
let currentScreen = 'welcome';
let currentCategory = 'pratos';
let cart = [];
let currentCustomization = null;
let inactivityTimer = null;
let appliedCoupon = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateTime();
    setInterval(updateTime, 1000);
    showCategory('pratos');
    resetInactivityTimer();
    
    // Add event listeners for user activity
    document.addEventListener('click', resetInactivityTimer);
    document.addEventListener('touchstart', resetInactivityTimer);
});

// Time functions
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    const dateString = now.toLocaleDateString('pt-BR');
    
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        timeElement.textContent = `${timeString} - ${dateString}`;
    }
}

// Inactivity timer
function resetInactivityTimer() {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
        if (currentScreen !== 'welcome') {
            goHome();
        }
    }, 300000); // 5 minutes
}

// Screen navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    currentScreen = screenId;
    
    // Update progress indicator
    updateProgressIndicator();
}

function updateProgressIndicator() {
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach(step => step.classList.remove('active'));
    
    if (currentScreen === 'ordering-screen') {
        document.querySelector('[data-step="1"]').classList.add('active');
    } else if (currentScreen === 'payment-screen') {
        document.querySelector('[data-step="2"]').classList.add('active');
    } else if (currentScreen === 'processing-screen' || currentScreen === 'receipt-screen') {
        document.querySelector('[data-step="3"]').classList.add('active');
    }
}

function startOrder() {
    showScreen('ordering-screen');
    updateCartDisplay();
}

function goHome() {
    cart = [];
    appliedCoupon = null;
    currentCustomization = null;
    showScreen('welcome-screen');
    updateCartDisplay();
}

function startNewOrder() {
    goHome();
}

// Category navigation
function showCategory(category) {
    currentCategory = category;
    
    // Update category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    // Display menu items
    displayMenuItems(category);
}

function displayMenuItems(category) {
    const container = document.getElementById('menu-items');
    const items = menuData[category] || [];
    
    container.innerHTML = items.map(item => `
        <div class="menu-item" onclick="selectItem(${item.id})">
            <div class="item-header">
                <div>
                    <div class="item-name">
                        ${item.name}
                        ${item.customizable ? '<span class="customizable-badge">Personalizável</span>' : ''}
                    </div>
                    <div class="item-description">${item.description}</div>
                </div>
                <div class="item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
            </div>
            <div class="item-actions">
                <button class="add-btn" onclick="event.stopPropagation(); addToCart(${item.id})">
                    Adicionar
                </button>
                ${item.customizable ? `
                    <button class="customize-btn" onclick="event.stopPropagation(); customizeItem(${item.id})">
                        ⚙️
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function selectItem(itemId) {
    const item = findItemById(itemId);
    if (item.customizable) {
        customizeItem(itemId);
    } else {
        addToCart(itemId);
    }
}

// Cart functions
function addToCart(itemId, customizations = {}) {
    const item = findItemById(itemId);
    if (!item) return;
    
    const cartItem = {
        id: Date.now(), // Unique cart item ID
        itemId: itemId,
        name: item.name,
        price: item.price,
        quantity: 1,
        customizations: customizations
    };
    
    cart.push(cartItem);
    updateCartDisplay();
    
    // Show success feedback
    showNotification('Item adicionado ao carrinho!');
}

function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.id !== cartItemId);
    updateCartDisplay();
}

function updateQuantity(cartItemId, change) {
    const item = cart.find(item => item.id === cartItemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(cartItemId);
        } else {
            updateCartDisplay();
        }
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const cartItems = document.getElementById('cart-items');
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let discount = 0;
    if (appliedCoupon && appliedCoupon.code === '10off') {
        discount = subtotal * 0.1;
    }
    
    const total = subtotal - discount;
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = total.toFixed(2).replace('.', ',');
    
    if (subtotalElement) subtotalElement.textContent = subtotal.toFixed(2).replace('.', ',');
    if (totalElement) totalElement.textContent = total.toFixed(2).replace('.', ',');
    
    // Update discount display
    const discountLine = document.getElementById('discount-line');
    const discountAmount = document.getElementById('discount-amount');
    if (discount > 0) {
        discountLine.style.display = 'flex';
        discountAmount.textContent = discount.toFixed(2).replace('.', ',');
    } else {
        discountLine.style.display = 'none';
    }
    
    // Update cart items display
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <p>Seu carrinho está vazio</p>
                <p>Adicione itens do menu para começar</p>
            </div>
        `;
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-header">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</div>
                </div>
                ${Object.keys(item.customizations).length > 0 ? `
                    <div class="cart-item-customizations">
                        ${formatCustomizations(item.customizations)}
                    </div>
                ` : ''}
                <div class="cart-item-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remover</button>
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    cartSidebar.classList.toggle('open');
}

// Customization functions
function customizeItem(itemId) {
    const item = findItemById(itemId);
    if (!item || !item.customizable) return;
    
    currentCustomization = {
        itemId: itemId,
        customizations: {}
    };
    
    const modal = document.getElementById('customization-modal');
    const title = document.getElementById('customization-title');
    const body = document.getElementById('customization-body');
    
    title.textContent = `Personalizar ${item.name}`;
    
    let html = '';
    
    if (item.customizations.ingredients) {
        html += `
            <div class="customization-group">
                <h4>Ingredientes</h4>
                <div class="customization-options">
                    ${item.customizations.ingredients.map(option => `
                        <div class="customization-option">
                            <input type="checkbox" id="${option.id}" name="${option.id}">
                            <label for="${option.id}">${option.label}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    if (item.customizations.cooking) {
        html += `
            <div class="customization-group">
                <h4>Preparo</h4>
                <div class="customization-options">
                    ${item.customizations.cooking.map(option => `
                        <div class="customization-option">
                            <input type="radio" id="${option.id}" name="${option.name}" value="${option.id}">
                            <label for="${option.id}">${option.label}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    body.innerHTML = html;
    modal.classList.add('active');
}

function closeCustomization() {
    const modal = document.getElementById('customization-modal');
    modal.classList.remove('active');
    currentCustomization = null;
}

function confirmCustomization() {
    if (!currentCustomization) return;
    
    const customizations = {};
    
    // Collect checkbox values
    document.querySelectorAll('#customization-modal input[type="checkbox"]:checked').forEach(input => {
        customizations[input.id] = input.nextElementSibling.textContent;
    });
    
    // Collect radio values
    document.querySelectorAll('#customization-modal input[type="radio"]:checked').forEach(input => {
        customizations[input.value] = input.nextElementSibling.textContent;
    });
    
    addToCart(currentCustomization.itemId, customizations);
    closeCustomization();
}

// Coupon functions
function applyCoupon() {
    const couponInput = document.getElementById('coupon-input');
    const code = couponInput.value.trim().toLowerCase();
    
    if (code === '10off') {
        appliedCoupon = { code: '10off', discount: 0.1 };
        showNotification('Cupom aplicado! 10% de desconto');
        couponInput.value = '';
        updateCartDisplay();
    } else {
        showNotification('Cupom inválido');
    }
}

// Payment functions
function proceedToPayment() {
    if (cart.length === 0) return;
    showScreen('payment-screen');
}

function backToCart() {
    showScreen('ordering-screen');
}

function selectPayment(method) {
    const processingContainer = document.getElementById('processing-container');
    
    showScreen('processing-screen');
    
    if (method === 'card') {
        processingContainer.innerHTML = `
            <div class="processing-message">Aproxime o cartão da máquina</div>
            <div class="countdown" id="countdown">5</div>
            <div class="processing-instructions">
                Mantenha o cartão próximo à máquina por 5 segundos
            </div>
        `;
        
        let countdown = 5;
        const countdownElement = document.getElementById('countdown');
        
        const timer = setInterval(() => {
            countdown--;
            countdownElement.textContent = countdown;
            
            if (countdown <= 0) {
                clearInterval(timer);
                showReceipt('card');
            }
        }, 1000);
        
    } else if (method === 'pix') {
        processingContainer.innerHTML = `
            <div class="processing-message">Escaneie o código QR</div>
            <div class="qr-code">
                <div style="text-align: center;">
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">📱</div>
                    <div>Código QR PIX</div>
                </div>
            </div>
            <div class="processing-instructions">
                Use o aplicativo do seu banco para escanear o código QR e efetuar o pagamento
            </div>
        `;
        
        setTimeout(() => {
            showReceipt('pix');
        }, 5000);
        
    } else if (method === 'cash') {
        showReceipt('cash');
    }
}

function showReceipt(paymentMethod) {
    const receiptElement = document.getElementById('receipt');
    const orderNumber = Math.floor(Math.random() * 1000) + 1;
    const now = new Date();
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let discount = 0;
    if (appliedCoupon && appliedCoupon.code === '10off') {
        discount = subtotal * 0.1;
    }
    const total = subtotal - discount;
    
    let paymentInfo = '';
    let footerMessage = '';
    
    if (paymentMethod === 'card') {
        paymentInfo = 'Pagamento aprovado no cartão';
        footerMessage = 'Seu pedido será preparado em breve. Aguarde ser chamado.';
    } else if (paymentMethod === 'pix') {
        paymentInfo = 'Pagamento aprovado via PIX';
        footerMessage = 'Seu pedido será preparado em breve. Aguarde ser chamado.';
    } else if (paymentMethod === 'cash') {
        paymentInfo = 'Pagamento em dinheiro';
        footerMessage = 'Dirija-se ao caixa para efetuar o pagamento. Seu pedido será preparado após a confirmação do pagamento.';
    }
    
    receiptElement.innerHTML = `
        <div class="receipt-header">
            <div class="receipt-title">Restaurante Sabor & Cia</div>
            <div>Pedido #${orderNumber.toString().padStart(3, '0')}</div>
        </div>
        
        <div class="receipt-info">
            <p><strong>Data:</strong> ${now.toLocaleDateString('pt-BR')}</p>
            <p><strong>Hora:</strong> ${now.toLocaleTimeString('pt-BR')}</p>
            <p><strong>Pagamento:</strong> ${paymentInfo}</p>
        </div>
        
        <div class="receipt-items">
            <h4 style="margin-bottom: 1rem; color: #92400e;">Itens do Pedido:</h4>
            ${cart.map(item => `
                <div class="receipt-item">
                    <div class="receipt-item-details">
                        <div class="receipt-item-name">${item.quantity}x ${item.name}</div>
                        ${Object.keys(item.customizations).length > 0 ? `
                            <div class="receipt-item-customizations">
                                ${formatCustomizations(item.customizations)}
                            </div>
                        ` : ''}
                    </div>
                    <div class="receipt-item-price">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</div>
                </div>
            `).join('')}
        </div>
        
        <div class="receipt-totals">
            <div class="receipt-total-line">
                <span>Subtotal:</span>
                <span>R$ ${subtotal.toFixed(2).replace('.', ',')}</span>
            </div>
            ${discount > 0 ? `
                <div class="receipt-total-line">
                    <span>Desconto (10off):</span>
                    <span>-R$ ${discount.toFixed(2).replace('.', ',')}</span>
                </div>
            ` : ''}
            <div class="receipt-total-line final">
                <span>Total:</span>
                <span>R$ ${total.toFixed(2).replace('.', ',')}</span>
            </div>
        </div>
        
        <div class="receipt-footer">
            <p>${footerMessage}</p>
            <p style="margin-top: 1rem;"><strong>Obrigado pela preferência!</strong></p>
        </div>
    `;
    
    showScreen('receipt-screen');
}

// Utility functions
function findItemById(id) {
    for (const category in menuData) {
        const item = menuData[category].find(item => item.id === id);
        if (item) return item;
    }
    return null;
}

function formatCustomizations(customizations) {
    return Object.values(customizations).join(', ');
}

function showNotification(message) {
    // Simple notification - could be enhanced with a proper notification system
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #059669;
        color: white;
        padding: 1rem 2rem;
        border-radius: 0.5rem;
        z-index: 2000;
        font-weight: bold;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('customization-modal');
    if (event.target === modal) {
        closeCustomization();
    }
});