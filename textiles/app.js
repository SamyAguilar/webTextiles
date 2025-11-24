// app.js - Main Application Logic
class App {
    constructor() {
        this.store = store;
        this.init();
    }

    init() {
        this.renderProducts();
        this.setupEventListeners();
        this.updateCartUI();
    }

    renderProducts() {
        const grid = document.getElementById('productsGrid');
        grid.innerHTML = '';

        this.store.products.forEach(product => {
            const card = this.createProductCard(product);
            grid.appendChild(card);
        });
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        const isLiked = this.store.isLiked(product.id);
        const likeClass = isLiked ? 'liked' : '';
        
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-rating">
                    <span class="stars">${'⭐'.repeat(product.rating)}</span>
                    <span class="rating-count">(${product.reviews} reseñas)</span>
                </div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-details">
                    <strong>Material:</strong> ${product.material}<br>
                    <strong>Detalles:</strong> ${product.details}
                </div>
                <div class="product-footer">
                    <div class="product-price">$${product.price.toLocaleString()} MXN</div>
                    <div class="product-actions">
                        <button class="btn-like ${likeClass}" data-id="${product.id}">
                            ${isLiked ? '❤️' : '🤍'}
                        </button>
                        <button class="btn-add-cart" data-id="${product.id}">
                            Agregar al Carrito
                        </button>
                    </div>
                </div>
                
                <div class="comments-section">
                    <h4 style="font-family: var(--font-display); margin-bottom: 0.75rem;">Comentarios</h4>
                    <div class="comments-list" id="comments-${product.id}">
                        ${product.comments.map(comment => `
                            <div class="comment">
                                <div class="comment-author">${comment.author}</div>
                                <div class="comment-text">${comment.text}</div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="add-comment">
                        <input type="text" placeholder="Agregar comentario..." id="comment-input-${product.id}">
                        <button onclick="app.addComment(${product.id})">Enviar</button>
                    </div>
                </div>
            </div>
        `;

        return card;
    }

    setupEventListeners() {
        // Cart button
        document.getElementById('cartBtn').addEventListener('click', () => {
            this.openCart();
        });

        // Close cart
        document.getElementById('closeCart').addEventListener('click', () => {
            this.closeCart();
        });

        // Overlay
        document.getElementById('overlay').addEventListener('click', () => {
            this.closeCart();
        });

        // Checkout
        document.getElementById('checkoutBtn').addEventListener('click', () => {
            this.checkout();
        });

        // Add to cart buttons (event delegation)
        document.getElementById('productsGrid').addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-add-cart')) {
                const productId = parseInt(e.target.dataset.id);
                this.addToCart(productId);
            }
            
            if (e.target.classList.contains('btn-like')) {
                const productId = parseInt(e.target.dataset.id);
                this.toggleLike(productId, e.target);
            }
        });
    }

    addToCart(productId) {
        const product = this.store.addToCart(productId);
        this.updateCartUI();
        this.showToast(`${product.name} agregado al carrito`);
    }

    toggleLike(productId, button) {
        const isLiked = this.store.toggleLike(productId);
        
        if (isLiked) {
            button.classList.add('liked');
            button.textContent = '❤️';
        } else {
            button.classList.remove('liked');
            button.textContent = '🤍';
        }
    }

    addComment(productId) {
        const input = document.getElementById(`comment-input-${productId}`);
        const text = input.value.trim();
        
        if (text) {
            const author = 'Usuario'; // In production, this would be the logged-in user
            this.store.addComment(productId, author, text);
            
            // Re-render the comments section
            const commentsList = document.getElementById(`comments-${productId}`);
            const product = this.store.products.find(p => p.id === productId);
            commentsList.innerHTML = product.comments.map(comment => `
                <div class="comment">
                    <div class="comment-author">${comment.author}</div>
                    <div class="comment-text">${comment.text}</div>
                </div>
            `).join('');
            
            input.value = '';
            this.showToast('Comentario agregado');
        }
    }

    updateCartUI() {
        // Update cart count
        const count = this.store.getCartCount();
        document.getElementById('cartCount').textContent = count;

        // Render cart items
        const cartItems = document.getElementById('cartItems');
        
        if (this.store.cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; padding: 2rem; opacity: 0.6;">Tu carrito está vacío</p>';
        } else {
            cartItems.innerHTML = this.store.cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toLocaleString()} MXN</div>
                        <div class="cart-item-quantity">
                            <button class="qty-btn" onclick="app.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span style="padding: 0 1rem;">${item.quantity}</span>
                            <button class="qty-btn" onclick="app.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <button class="remove-item" onclick="app.removeFromCart(${item.id})">🗑️</button>
                </div>
            `).join('');
        }

        // Update total
        const total = this.store.getCartTotal();
        document.getElementById('cartTotal').textContent = `$${total.toLocaleString()} MXN`;
    }

    updateQuantity(productId, quantity) {
        if (quantity < 1) {
            this.removeFromCart(productId);
        } else {
            this.store.updateQuantity(productId, quantity);
            this.updateCartUI();
        }
    }

    removeFromCart(productId) {
        this.store.removeFromCart(productId);
        this.updateCartUI();
        this.showToast('Producto eliminado del carrito');
    }

    openCart() {
        document.getElementById('cartSidebar').classList.add('open');
        document.getElementById('overlay').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeCart() {
        document.getElementById('cartSidebar').classList.remove('open');
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    checkout() {
        if (this.store.cart.length === 0) {
            this.showToast('Tu carrito está vacío');
            return;
        }

        // Open payment modal instead of completing purchase
        this.openPaymentModal();
    }

    openPaymentModal() {
        const total = this.store.getCartTotal();
        const shipping = total >= 60000 ? 0 : 0; // Free shipping on all orders for demo
        
        document.getElementById('paymentSubtotal').textContent = `$${total.toLocaleString()} MXN`;
        document.getElementById('paymentShipping').textContent = shipping === 0 ? 'GRATIS' : `$${shipping.toLocaleString()} MXN`;
        document.getElementById('paymentTotal').textContent = `$${(total + shipping).toLocaleString()} MXN`;
        
        document.getElementById('paymentModal').classList.add('active');
        document.getElementById('overlay').classList.add('active');
        document.body.style.overflow = 'hidden';
        
        this.selectedPaymentMethod = null;
        this.setupPaymentListeners();
    }

    closePaymentModal() {
        document.getElementById('paymentModal').classList.remove('active');
        
        // Only remove overlay if cart is also closed
        if (!document.getElementById('cartSidebar').classList.contains('open')) {
            document.getElementById('overlay').classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        
        // Reset payment method selection
        document.querySelectorAll('.payment-method').forEach(method => {
            method.classList.remove('selected');
        });
        document.querySelectorAll('.payment-details').forEach(detail => {
            detail.classList.remove('active');
        });
        
        // Reset form fields
        document.getElementById('cardNumber').value = '';
        document.getElementById('cardName').value = '';
        document.getElementById('cardExpiry').value = '';
        document.getElementById('cardCVV').value = '';
    }

    setupPaymentListeners() {
        // Close payment modal
        document.getElementById('closePayment').onclick = () => {
            this.closePaymentModal();
        };

        // Payment method selection
        document.querySelectorAll('.payment-method').forEach(method => {
            method.onclick = () => {
                // Remove previous selection
                document.querySelectorAll('.payment-method').forEach(m => {
                    m.classList.remove('selected');
                });
                document.querySelectorAll('.payment-details').forEach(detail => {
                    detail.classList.remove('active');
                });

                // Select current method
                method.classList.add('selected');
                this.selectedPaymentMethod = method.dataset.method;

                // Show corresponding details
                const detailsId = `${this.selectedPaymentMethod}Details`;
                const detailsElement = document.getElementById(detailsId);
                detailsElement.classList.add('active');

                // Scroll to the payment details section smoothly
                setTimeout(() => {
                    detailsElement.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'nearest'
                    });
                }, 100);

                // Update button
                const btn = document.getElementById('confirmPaymentBtn');
                btn.disabled = false;
                btn.textContent = this.getPaymentButtonText(this.selectedPaymentMethod);

                // Generate OXXO reference if needed
                if (this.selectedPaymentMethod === 'oxxo') {
                    this.generateOxxoReference();
                }
            };
        });

        // Confirm payment button
        document.getElementById('confirmPaymentBtn').onclick = () => {
            this.processPayment();
        };

        // Card number formatting
        document.getElementById('cardNumber').addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });

        // Expiry date formatting
        document.getElementById('cardExpiry').addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });

        // CVV - only numbers
        document.getElementById('cardCVV').addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }

    getPaymentButtonText(method) {
        const texts = {
            'card': 'Pagar con Tarjeta',
            'paypal': 'Continuar con PayPal',
            'oxxo': 'Generar Referencia OXXO',
            'bank': 'Confirmar Pedido'
        };
        return texts[method] || 'Confirmar Pago';
    }

    generateOxxoReference() {
        // Generate a random OXXO reference number (simulation)
        const reference = Math.floor(10000000000000 + Math.random() * 90000000000000);
        document.getElementById('oxxoReference').textContent = reference.toString();
    }

    processPayment() {
        if (!this.selectedPaymentMethod) {
            this.showToast('Selecciona un método de pago');
            return;
        }

        // Validate card details if card payment
        if (this.selectedPaymentMethod === 'card') {
            const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
            const cardName = document.getElementById('cardName').value;
            const cardExpiry = document.getElementById('cardExpiry').value;
            const cardCVV = document.getElementById('cardCVV').value;

            if (!cardNumber || cardNumber.length < 15) {
                this.showToast('Número de tarjeta inválido');
                return;
            }
            if (!cardName) {
                this.showToast('Ingresa el nombre del titular');
                return;
            }
            if (!cardExpiry || cardExpiry.length < 5) {
                this.showToast('Fecha de expiración inválida');
                return;
            }
            if (!cardCVV || cardCVV.length < 3) {
                this.showToast('CVV inválido');
                return;
            }
        }

        // Simulate payment processing
        const btn = document.getElementById('confirmPaymentBtn');
        btn.disabled = true;
        btn.textContent = 'Procesando...';

        setTimeout(() => {
            // Complete the purchase with payment method
            const sale = this.store.completePurchase(this.selectedPaymentMethod);
            
            // Close modals
            this.closePaymentModal();
            this.closeCart();
            
            // Show success message
            let message = '';
            switch(this.selectedPaymentMethod) {
                case 'card':
                    message = `¡Pago exitoso! Compra por $${sale.total.toLocaleString()} MXN`;
                    break;
                case 'paypal':
                    message = `¡Pago con PayPal exitoso! $${sale.total.toLocaleString()} MXN`;
                    break;
                case 'oxxo':
                    message = `Referencia OXXO generada. Total: $${sale.total.toLocaleString()} MXN`;
                    break;
                case 'bank':
                    message = `Pedido confirmado. Realiza la transferencia de $${sale.total.toLocaleString()} MXN`;
                    break;
            }
            
            this.showToast(message);
            
            // Update UI
            this.updateCartUI();
            
            // Reset button
            btn.disabled = false;
            btn.textContent = 'Selecciona un método de pago';
        }, 2000); // 2 second delay to simulate processing
    }

    showToast(message) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new App();
});