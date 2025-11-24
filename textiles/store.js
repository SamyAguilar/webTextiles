// store.js - Data Management and State
class Store {
    constructor() {
        this.products = [
            {
                id: 1,
                name: "Jardín de Rosas",
                description: "Conjunto artesanal de huipil bordado a mano, confeccionado sobre un lujoso satín color vino, destacando por su bordado a mano en punto fino.",
                price: 3000,
                image: "/image/jardinderosas.png",
                material: "Satín de alta calidad y algodón",
                details: "Bordado a mano, aplicaciones de perlas y encaje floral",
                occasion: "Ideal para eventos tradicionales, bodas y fiestas de gala",
                rating: 5,
                reviews: 12,
                likes: 0,
                comments: [
                    { author: "María González", text: "Excelente calidad, muy bonito" },
                    { author: "Ana López", text: "Hermoso trabajo artesanal" }
                ]
            },
            {
                id: 2,
                name: "Lavanda Antigua",
                description: "Huipil de fondo blanco puro, decorado con delicadas mini rosas multicolores y un contorno bordado en tono guinda que enmarca la figura.",
                price: 1900,
                image: "/image/lavandantigua.png",
                material: "Algodón puro",
                details: "Estampado de mini rosas y bordado guinda",
                occasion: "Perfecto para celebraciones de día o uso diario elegante",
                rating: 5,
                reviews: 8,
                likes: 0,
                comments: [
                    { author: "Sofía Ramírez", text: "Me encanta el diseño" }
                ]
            },
            {
                id: 3,
                name: "Azul Cielo",
                description: "Conjunto con estampado floral azul y bordado a mano en tonos marinos. La enagua está confeccionada en tul bordado, con una caída suave y una frescura inigualable.",
                price: 1950,
                image: "/image/azulcielo.png",
                material: "Tul bordado y tela con estampado floral",
                details: "Bordado a máquina en tonos marinos, muy fresco",
                occasion: "Eventos de día, fiestas en jardín o clima cálido",
                rating: 5,
                reviews: 15,
                likes: 0,
                comments: []
            },
            {
                id: 4,
                name: "Hirtencia Viva",
                description: "Huipil con diseño clásico, hecho en tela de algodón gris con un sutil patrón de flores en miniatura.",
                price: 1980,
                image: "/image/hirtenciaviva.png",
                material: "Algodón confortable",
                details: "Cadenilla fina y bordado azul profundo",
                occasion: "Uso diario tradicional",
                rating: 4,
                reviews: 6,
                likes: 0,
                comments: []
            },
            {
                id: 5,
                name: "Flor Imperial",
                description: "Traje de Gran Gala con Relieve. Este conjunto de gala presenta un huipil rojo vibrante con impresionantes flores bordadas en relieve, creando un efecto 3D.",
                price: 3000,
                image: "/image/florimperial.png",
                material: "Satín premium con bordados de lujo",
                details: "Flores en relieve y bordados dorados",
                occasion: "Bodas, mayordomías y eventos formales de alto nivel",
                rating: 5,
                reviews: 20,
                likes: 0,
                comments: [
                    { author: "Carmen Pérez", text: "Simplemente espectacular" }
                ]
            },
            {
                id: 6,
                name: "Ritmo Zapotecas",
                description: "Traje Tradicional inspirado en las danzas del Istmo. El huipil de color rojo encendido luce un intrincado bordado geométrico tradicional, símbolo de identidad cultural.",
                price: 8900,
                image: "/image/ritmozapoteca.png",
                material: "Textil artesanal de alta calidad",
                details: "Bordado geométrico tradicional",
                occasion: "Danzas tradicionales y eventos culturales",
                rating: 5,
                reviews: 9,
                likes: 0,
                comments: []
            },
            {
                id: 7,
                name: "Encanto de Rosas",
                description: "Conjunto Hortensia Viva en Azul y Blanco. La combinación de azules y blancos se realza con un bordado celeste en hilo de algodón.",
                price: 2350,
                image: "/image/encanto.png",
                material: "Algodón fino",
                details: "Bordado celeste en hilo de algodón",
                occasion: "Eventos especiales y celebraciones",
                rating: 5,
                reviews: 11,
                likes: 0,
                comments: []
            },
            {
                id: 8,
                name: "Flor del Día",
                description: "Traje Regional de Lujo con Simbolismo Zapoteca. Combina la técnica de cadenilla con olán de algodón. El huipil en tono burdeos presenta un bordado multicolor de flores y grecas.",
                price: 14800,
                image: "/image/flordeldia.png",
                material: "Textil de lujo artesanal",
                details: "Cadenilla, bordado de grecas y flores",
                occasion: "Colección de lujo y eventos especiales",
                rating: 5,
                reviews: 5,
                likes: 0,
                comments: [
                    { author: "Isabel Martínez", text: "Una obra de arte" }
                ]
            }
        ];

        this.cart = this.loadCart();
        this.sales = this.loadSales();
        this.likes = this.loadLikes();
    }

    // Cart Management
    loadCart() {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        const cartItem = this.cart.find(item => item.id === productId);

        if (cartItem) {
            cartItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.saveCart();
        return product;
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
    }

    updateQuantity(productId, quantity) {
        const cartItem = this.cart.find(item => item.id === productId);
        if (cartItem) {
            cartItem.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    // Sales Management
    loadSales() {
        const saved = localStorage.getItem('sales');
        return saved ? JSON.parse(saved) : [];
    }

    saveSales() {
        localStorage.setItem('sales', JSON.stringify(this.sales));
        this.notifyDashboard();
    }

    completePurchase(paymentMethod = 'No especificado') {
        const sale = {
            id: Date.now(),
            date: new Date().toISOString(),
            items: [...this.cart],
            total: this.getCartTotal(),
            timestamp: Date.now(),
            paymentMethod: paymentMethod
        };

        this.sales.push(sale);
        this.saveSales();
        
        this.cart = [];
        this.saveCart();

        return sale;
    }

    // Analytics
    getTodaySales() {
        const today = new Date().toDateString();
        return this.sales.filter(sale => {
            const saleDate = new Date(sale.date).toDateString();
            return saleDate === today;
        });
    }

    getWeeklySales() {
        const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
        return this.sales.filter(sale => sale.timestamp > weekAgo);
    }

    getMonthlySales() {
        const monthAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
        return this.sales.filter(sale => sale.timestamp > monthAgo);
    }

    getYearlySales() {
        const yearAgo = Date.now() - (365 * 24 * 60 * 60 * 1000);
        return this.sales.filter(sale => sale.timestamp > yearAgo);
    }

    getTotalRevenue(salesArray) {
        return salesArray.reduce((total, sale) => total + sale.total, 0);
    }

    // Likes Management
    loadLikes() {
        const saved = localStorage.getItem('likes');
        return saved ? JSON.parse(saved) : {};
    }

    saveLikes() {
        localStorage.setItem('likes', JSON.stringify(this.likes));
    }

    toggleLike(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!this.likes[productId]) {
            this.likes[productId] = true;
            product.likes += 1;
        } else {
            this.likes[productId] = false;
            product.likes -= 1;
        }
        this.saveLikes();
        return this.likes[productId];
    }

    isLiked(productId) {
        return !!this.likes[productId];
    }

    // Comments Management
    addComment(productId, author, text) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            product.comments.push({ author, text });
            this.saveProducts();
        }
    }

    saveProducts() {
        localStorage.setItem('products', JSON.stringify(this.products));
    }

    // Dashboard Notification
    notifyDashboard() {
        // Trigger storage event for dashboard
        window.dispatchEvent(new Event('storage'));
    }

    // Page Views
    incrementPageViews() {
        let views = parseInt(localStorage.getItem('pageViews') || '0');
        views += 1;
        localStorage.setItem('pageViews', views.toString());
        this.notifyDashboard();
    }

    getPageViews() {
        return parseInt(localStorage.getItem('pageViews') || '0');
    }
}

// Initialize store
const store = new Store();

// Track page view
store.incrementPageViews();