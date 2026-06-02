// БАЗА ДАННЫХ ТОВАРОВ (ЦЕНЫ В РУБЛЯХ)
const shopProducts = [
    {
        id: 1, name: "Белая футболка ЗМП", priceRub: 3999, category: "t-shirt", brand: "PARANOIA", country: "Россия",
        sizes: ["S", "M", "L", "XL"], colors: ["Черный", "Белый"],
        description: "Футболка в честь выхода альбома Заставь Меня Плакать от Cupsize",
        images: ["images/Белая футболка ЗМП.jpg", "images/Белая футболка ЗМП back.jpg"],
        image: "images/Белая футболка ЗМП.jpg",
        rating: 0, reviews: [], collection: "main"
    },
    {
        id: 2, name: "Кроваво-белые перчатки", priceRub: 1499, category: "gloves", brand: "PARANOIA", country: "Россия",
        sizes: ["S", "M", "L", "XL"], colors: ["Белый", "Красный"],
        description: "Перчатки без пальцев в кровавом стиле",
        images: ["images/hand1.jpg", "images/hand2.jpg", "images/hand3.jpg"],
        image: "images/hand1.jpg",
        rating: 0, reviews: [], collection: "main"
    },
    {
        id: 3, name: "Черная зип-худи с красным крестом", priceRub: 6699, category: "hoodie", brand: "PARANOIA", country: "Россия",
        sizes: ["M", "L", "XL"], colors: ["Черный", "Красный"],
        description: "Зип-худи с красным крестом на груди и красными элементами",
        images: ["images/Черная зип-худи с красным крестом.png", "images/Черная зип-худи с красным крестом back.png"],
        image: "images/Черная зип-худи с красным крестом.png",
        rating: 0, reviews: [], collection: "main"
    },
    {
        id: 4, name: "Белая футболка ERD PARANOIA", priceRub: 4099, category: "t-shirt", brand: "PARANOIA", country: "Россия",
        sizes: ["S", "M", "L", "XL"], colors: ["Белый", "Красный", "Черный"],
        description: "Белая футболка Enfants Riches Déprimés с кровавыми подтеками и звездой на спине",
        images: ["images/Белая футболка ERD PARANOIA.png", "images/Белая футболка ERD PARANOIA back.png"],
        image: "images/Белая футболка ERD PARANOIA.png",
        rating: 0, reviews: [], collection: "main"
    },
    {
        id: 5, name: "Синие джинсовые шорты", priceRub: 7199, category: "pants", brand: "PARANOIA", country: "Россия",
        sizes: ["S", "M", "L", "XL"], colors: ["Синий"],
        description: "Расширеные удлиненые шорты",
        images: ["images/Синие джинсовые шорты.png", "images/Синие джинсовые шорты back.png"],
        image: "images/Синие джинсовые шорты.png",
        rating: 0, reviews: [], collection: "main"
    },
    {
        id: 6, name: "Лонгслив FNS PARANOIA", priceRub: 6299, category: "hoodie", brand: "PARANOIA", country: "Россия",
        sizes: ["S", "M", "L", "XL"], colors: ["Серый", "Красный", "Черный"],
        description: "Серый лонгслив с кровавыми элементами и надписью",
        images: ["images/Лонгслив FNS PARANOIA.jpg"],
        image: "images/Лонгслив FNS PARANOIA.jpg",
        rating: 0, reviews: [], collection: "main"
    },
    {
        id: 7, name: "Белая футболка MEGA PARANOIA", priceRub: 4199, category: "t-shirt", brand: "PARANOIA", country: "Россия",
        sizes: ["M", "L", "XL"], colors: ["Черный", "Белый"],
        description: "Белая футболка с принтом Make EMO Grate Again",
        images: ["images/Белая футболка MEGA PARANOIA.jpg"],
        image: "images/Белая футболка MEGA PARANOIA.jpg",
        rating: 0, reviews: [], collection: "main"
    },
    {
        id: 8, name: "Бордовые джинсы SWAG Part.1 с вставками на молнии", priceRub: 19999, category: "pants", brand: "PARANOIA", country: "Россия",
        sizes: ["S", "M", "L", "XL"], colors: ["Черный", "Бордовый", "Синий"],
        description: "Бордовые джинсы с вышитыми вставками на молнии",
        images: ["images/Бордовые джинсы SWAG Part.1 с вставками на молнии 2.png", "images/Бордовые джинсы SWAG Part.1 с вставками на молнии 1.png", "images/Бордовые джинсы SWAG Part.1 с вставками на молнии back.png"],
        image: "images/Бордовые джинсы SWAG Part.1 с вставками на молнии 2.png",
        rating: 0, reviews: [], collection: "swag1"
    },
    {
        id: 9, name: "Белая футболка SWAG Part.1 с красным крестом", priceRub: 5999, category: "t-shirt", brand: "PARANOIA", country: "Россия",
        sizes: ["S", "M", "L", "XL"], colors: ["Белый", "Красный"],
        description: "Белая архивная футболка с большим красным крестом на груди",
        images: ["images/Белая футболка SWAG Part.1 с красным крестом.png", "images/Белая футболка SWAG Part.1 с красным крестом back.png"],
        image: "images/Белая футболка SWAG Part.1 с красным крестом.png",
        rating: 0, reviews: [], collection: "swag1"
    },
    {
        id: 10, name: "Серые джинсы SWAG Part.1 с вставками", priceRub: 9999, category: "pants", brand: "PARANOIA", country: "Россия",
        sizes: ["M", "L", "XL"], colors: ["Серый", "Светло-серый"],
        description: "Темно серые джинсы с светлыми вставками по боками",
        images: ["images/Серые джинсы SWAG Part.1 с вставками.png", "images/Серые джинсы SWAG Part.1 с вставками back.png"],
        image: "images/Серые джинсы SWAG Part.1 с вставками.png",
        rating: 0, reviews: [], collection: "swag1"
    },
    {
        id: 11, name: "Серая футболка SWAG Part.1 с нашивом", priceRub: 4999, category: "t-shirt", brand: "PARANOIA", country: "Россия",
        sizes: ["S", "M", "L", "XL"], colors: ["Темно-серый", "Светло-серый"],
        description: "Темно серая футболка с нашитыми линиями и бинтами",
        images: ["images/Серая футболка SWAG Part.1 с нашивом.png", "images/Серая футболка SWAG Part.1 с нашивом back.png"],
        image: "images/Серая футболка SWAG Part.1 с нашивом.png",
        rating: 0, reviews: [], collection: "swag1"
    }
];

const USD_TO_RUB = 96.5;
const EUR_TO_RUB = 104.2;

function rubToUsd(rub) {
    return (rub / USD_TO_RUB).toFixed(2);
}

function rubToEur(rub) {
    return (rub / EUR_TO_RUB).toFixed(2);
}

// ПЕРЕМЕННЫЕ
let currentUser = null;
let productsData = null;
let cart = [];
let currentSearchQuery = '';
let currentCategory = 'all';
let currentSort = 'default';
let appliedPromo = null;
let promoAppliedItemId = null;

// ИНИЦИАЛИЗАЦИЯ ДАННЫХ
function initData() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    } else {
        currentUser = null;
    }

    productsData = JSON.parse(JSON.stringify(shopProducts));
    const savedProducts = localStorage.getItem('productsData');
    if (savedProducts) {
        const saved = JSON.parse(savedProducts);
        productsData.forEach(p => {
            const savedProduct = saved.find(s => s.id === p.id);
            const template = shopProducts.find(s => s.id === p.id);
            if (savedProduct) {
                p.reviews = savedProduct.reviews || [];
                p.rating = savedProduct.rating || 0;
            }
            if (template) {
                p.images = template.images;
                p.image = template.image;
            }
        });
    }
    localStorage.setItem('productsData', JSON.stringify(productsData));

    const savedCart = localStorage.getItem('cart');
    cart = savedCart ? JSON.parse(savedCart) : [];
    cart = cart.filter(item => productsData.some(p => p.id === item.id));
    localStorage.setItem('cart', JSON.stringify(cart));

    loadPromoState();
}

function loadPromoState() {
    const savedPromo = localStorage.getItem('appliedPromo');
    const savedPromoItem = localStorage.getItem('promoAppliedItemId');
    if (savedPromo) appliedPromo = savedPromo;
    if (savedPromoItem) promoAppliedItemId = parseInt(savedPromoItem);
}

function savePromoState() {
    if (appliedPromo) localStorage.setItem('appliedPromo', appliedPromo);
    else localStorage.removeItem('appliedPromo');
    if (promoAppliedItemId) localStorage.setItem('promoAppliedItemId', promoAppliedItemId);
    else localStorage.removeItem('promoAppliedItemId');
}

function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cartCount');
    const floatingCartCount = document.getElementById('floatingCartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => { if (el) el.textContent = totalItems; });
    if (floatingCartCount) floatingCartCount.textContent = totalItems;
}

function animateCart() {
    const floatingCart = document.getElementById('floatingCart');
    if (floatingCart) {
        floatingCart.classList.add('cart-added');
        setTimeout(() => {
            floatingCart.classList.remove('cart-added');
        }, 300);
    }
}

function addToCart(productId) {
    const sessionUser = localStorage.getItem('currentUser');
    if (!sessionUser) {
        alert('Войдите в профиль, чтобы добавить товар в корзину');
        return;
    }
    currentUser = JSON.parse(sessionUser);
    const product = productsData.find(p => p.id === productId);
    if (!product) {
        alert('Товар не найден в базе данных');
        return;
    }

    const savedCart = localStorage.getItem('cart');
    cart = savedCart ? JSON.parse(savedCart) : [];
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            priceRub: product.priceRub,
            quantity: 1,
            image: getProductImages(product)[0] || product.image
        });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    animateCart();
    alert(`✅ ${product.name} добавлен в корзину!`);
}

function filterAndSortProducts(productsArray) {
    let filtered = [...productsArray];
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    if (currentSearchQuery) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(currentSearchQuery.toLowerCase()));
    }
    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.priceRub - b.priceRub);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.priceRub - a.priceRub);
    }
    return filtered;
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function getProductImages(product) {
    if (product.images && product.images.length) return product.images;
    if (product.image && String(product.image).startsWith('images/')) return [product.image];
    return [];
}

function renderImageCarousel(product, variant = 'card') {
    const images = getProductImages(product);
    if (!images.length) {
        return '<div class="product-image-placeholder">👕</div>';
    }

    // На ГЛАВНОЙ (card) показываем только первую картинку, без карусели
    if (variant === 'card') {
        // Для перчаток добавляем специальный класс
        const glovesClass = product.id === 2 ? 'gloves-image' : '';
        return `<img src="${images[0]}" alt="${escapeHtml(product.name)}" class="single-product-img ${glovesClass}" loading="lazy">`;
    }

    // В МОДАЛЬНОМ ОКНЕ (modal) показываем полноценную карусель
    if (images.length === 1) {
        return `<img src="${images[0]}" alt="${escapeHtml(product.name)}" class="single-product-img" loading="lazy">`;
    }

    const imagesJson = JSON.stringify(images).replace(/'/g, '&#39;');
    
    const nav = `
        <div class="carousel-nav">
            <button type="button" class="carousel-btn carousel-prev" aria-label="Предыдущее фото">‹</button>
            <span class="image-counter">1 / ${images.length}</span>
            <button type="button" class="carousel-btn carousel-next" aria-label="Следующее фото">›</button>
        </div>
    `;

    return `
        <div class="image-carousel image-carousel--${variant}" data-images='${imagesJson}'>
            <div class="carousel-container">
                <img src="${images[0]}" alt="${escapeHtml(product.name)}" class="carousel-main-img" loading="lazy">
            </div>
            ${nav}
        </div>
    `;
}

function initImageCarousels(root = document) {
    root.querySelectorAll('.image-carousel').forEach(carousel => {
        if (carousel.dataset.initialized === '1') return;

        let images;
        try {
            images = JSON.parse(carousel.dataset.images || '[]');
        } catch (e) {
            images = [];
        }
        if (images.length <= 1) return;

        let index = 0;
        const img = carousel.querySelector('.carousel-main-img');
        const counter = carousel.querySelector('.image-counter');
        const prevBtn = carousel.querySelector('.carousel-prev');
        const nextBtn = carousel.querySelector('.carousel-next');

        const updateCounter = () => {
            if (counter) counter.textContent = `${index + 1} / ${images.length}`;
        };

        const show = (newIndex) => {
            index = (newIndex + images.length) % images.length;
            if (img) img.src = images[index];
            updateCounter();
        };

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                show(index - 1);
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                show(index + 1);
            });
        }

        updateCounter();
        carousel.dataset.initialized = '1';
    });
}

function getCategoryName(cat) {
    const names = { 't-shirt': 'Футболка', 'hoodie': 'Худи', 'jacket': 'Куртка', 'pants': 'Штаны', 'gloves': 'Перчатки' };
    return names[cat] || cat;
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    const mainProducts = productsData.filter(p => p.collection === 'main');
    const filtered = filterAndSortProducts(mainProducts);
    if (filtered.length === 0) {
        grid.innerHTML = '<div style="text-align: center; padding: 50px; color: rgba(255,255,255,0.5);">Товары не найдены</div>';
        return;
    }
    grid.innerHTML = filtered.map(product => {
        const productRating = product.rating || 0;
        const stars = '★'.repeat(Math.round(productRating)) + '☆'.repeat(5 - Math.round(productRating));
        return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image" onclick="showProductModal(${product.id})">
                ${renderImageCarousel(product, 'card')}
            </div>
            <div class="product-info">
                <div class="product-title">${escapeHtml(product.name)}</div>
                <div class="product-price">${product.priceRub.toLocaleString()} ₽</div>
                <div class="product-price-rub">$${rubToUsd(product.priceRub)} / €${rubToEur(product.priceRub)}</div>
                <div class="product-category">${getCategoryName(product.category)}</div>
                <div class="product-rating">${stars}</div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">🛒 В корзину</button>
            </div>
        </div>`;
    }).join('');
    initImageCarousels(grid);
}

function renderSwagProducts() {
    const grid = document.getElementById('swagProductsGrid');
    if (!grid) return;
    const swagProducts = productsData.filter(p => p.collection === 'swag1');
    const filtered = filterAndSortProducts(swagProducts);
    if (filtered.length === 0) {
        grid.innerHTML = '<div style="text-align: center; padding: 50px; color: rgba(255,255,255,0.5);">Товары SWAG Part.1 не найдены</div>';
        return;
    }
    grid.innerHTML = filtered.map(product => {
        const productRating = product.rating || 0;
        const stars = '★'.repeat(Math.round(productRating)) + '☆'.repeat(5 - Math.round(productRating));
        return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image" onclick="showProductModal(${product.id})">
                ${renderImageCarousel(product, 'card')}
            </div>
            <div class="product-info">
                <div class="product-title">${escapeHtml(product.name)}</div>
                <div class="product-price">${product.priceRub.toLocaleString()} ₽</div>
                <div class="product-price-rub">$${rubToUsd(product.priceRub)} / €${rubToEur(product.priceRub)}</div>
                <div class="product-category">${getCategoryName(product.category)}</div>
                <div class="product-rating">${stars}</div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">🛒 В корзину</button>
            </div>
        </div>`;
    }).join('');
    initImageCarousels(grid);
}

// Функция для зума изображения в модальном окне (с колесиком мыши)
function initImageZoom() {
    const modalImageContainer = document.querySelector('#productModal .modal-image');
    if (!modalImageContainer) return;
    
    const carouselContainer = modalImageContainer.querySelector('.carousel-container');
    if (!carouselContainer) return;
    
    const img = carouselContainer.querySelector('img');
    if (!img) return;
    
    let scale = 1;
    let isZoomed = false;
    
    const resetZoom = () => {
        scale = 1;
        isZoomed = false;
        carouselContainer.classList.remove('zoomed');
        img.style.transform = `scale(1)`;
        img.style.transformOrigin = 'center center';
        carouselContainer.scrollLeft = 0;
        carouselContainer.scrollTop = 0;
    };
    
    const applyZoom = (zoomScale, clientX, clientY) => {
        if (zoomScale < 1) {
            resetZoom();
            return;
        }
        
        scale = zoomScale;
        isZoomed = true;
        carouselContainer.classList.add('zoomed');
        
        const rect = img.getBoundingClientRect();
        let x = clientX - rect.left;
        let y = clientY - rect.top;
        let xPercent = x / rect.width;
        let yPercent = y / rect.height;
        xPercent = Math.min(Math.max(xPercent, 0.2), 0.8);
        yPercent = Math.min(Math.max(yPercent, 0.2), 0.8);
        
        img.style.transformOrigin = `${xPercent * 100}% ${yPercent * 100}%`;
        img.style.transform = `scale(${scale})`;
        
        setTimeout(() => {
            const imgRect = img.getBoundingClientRect();
            const scrollX = (imgRect.width * (xPercent - 0.5)) / 2;
            const scrollY = (imgRect.height * (yPercent - 0.5)) / 2;
            carouselContainer.scrollLeft = scrollX;
            carouselContainer.scrollTop = scrollY;
        }, 10);
    };
    
    const handleClick = (e) => {
        e.stopPropagation();
        if (!isZoomed) {
            applyZoom(2.5, e.clientX, e.clientY);
        } else {
            resetZoom();
        }
    };
    
    const handleWheel = (e) => {
        if (!isZoomed) {
            e.preventDefault();
            applyZoom(2, e.clientX, e.clientY);
            return;
        }
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.2 : 0.2;
        let newScale = Math.min(Math.max(scale + delta, 1), 4);
        if (newScale === 1) {
            resetZoom();
        } else {
            scale = newScale;
            img.style.transform = `scale(${scale})`;
        }
    };
    
    carouselContainer.addEventListener('click', handleClick);
    carouselContainer.addEventListener('wheel', handleWheel, { passive: false });
    
    let isDragging = false;
    let startX, startY, scrollLeft, scrollTop;
    
    carouselContainer.addEventListener('mousedown', (e) => {
        if (!isZoomed) return;
        isDragging = true;
        startX = e.pageX - carouselContainer.offsetLeft;
        startY = e.pageY - carouselContainer.offsetTop;
        scrollLeft = carouselContainer.scrollLeft;
        scrollTop = carouselContainer.scrollTop;
        carouselContainer.style.cursor = 'grabbing';
        e.preventDefault();
    });
    
    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const x = e.pageX - carouselContainer.offsetLeft;
        const y = e.pageY - carouselContainer.offsetTop;
        const walkX = (x - startX);
        const walkY = (y - startY);
        carouselContainer.scrollLeft = scrollLeft - walkX;
        carouselContainer.scrollTop = scrollTop - walkY;
    });
    
    window.addEventListener('mouseup', () => {
        isDragging = false;
        if (carouselContainer) carouselContainer.style.cursor = isZoomed ? 'grab' : 'zoom-in';
    });
}

function showProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    const productRating = product.rating || 0;
    const stars = '★'.repeat(Math.round(productRating)) + '☆'.repeat(5 - Math.round(productRating));
    
    // Получаем все изображения для карусели
    const images = getProductImages(product);
    
    // Создаем HTML для фото (всегда делаем карусель, даже если 1 фото)
    let imageHtml = '';
    if (images.length === 1) {
        imageHtml = `<img src="${images[0]}" alt="${escapeHtml(product.name)}" class="single-product-img" style="width:100%; height:100%; object-fit:contain;">`;
    } else {
        const imagesJson = JSON.stringify(images).replace(/'/g, '&#39;');
        imageHtml = `
            <div class="image-carousel image-carousel--modal" data-images='${imagesJson}'>
                <div class="carousel-container" style="height: 450px;">
                    <img src="${images[0]}" alt="${escapeHtml(product.name)}" class="carousel-main-img" style="width:100%; height:100%; object-fit:contain;">
                </div>
                <div class="carousel-nav">
                    <button type="button" class="carousel-btn carousel-prev" aria-label="Предыдущее фото">‹</button>
                    <span class="image-counter">1 / ${images.length}</span>
                    <button type="button" class="carousel-btn carousel-next" aria-label="Следующее фото">›</button>
                </div>
            </div>
        `;
    }
    
    modalBody.innerHTML = `
        <div class="modal-body">
            <div class="modal-image">
                ${imageHtml}
            </div>
            <div class="modal-details">
                <h2>${escapeHtml(product.name)}</h2>
                <div class="modal-price">${product.priceRub.toLocaleString()} ₽</div>
                <div class="modal-price-rub">$${rubToUsd(product.priceRub)} / €${rubToEur(product.priceRub)}</div>
                <div class="detail-row">
                    <div class="detail-label">Производитель</div>
                    <div class="detail-value brand-text">${escapeHtml(product.brand)}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Страна производства</div>
                    <div class="detail-value">${escapeHtml(product.country)}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Размеры</div>
                    <div class="detail-value">${product.sizes.join(', ')}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Цвета</div>
                    <div class="detail-value">${product.colors.join(', ')}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Описание</div>
                    <div class="detail-value">${escapeHtml(product.description)}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Оценка</div>
                    <div class="detail-value" style="color: #FFD700; font-size: 1.2em;">${stars}</div>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id}); document.getElementById('productModal').style.display='none'">🛒 Добавить в корзину</button>
            </div>
        </div>
    `;
    
    // Инициализируем карусель если нужно
    if (images.length > 1) {
        initImageCarousels(modalBody);
    }
    
    modal.style.display = 'flex';
    
    setTimeout(() => {
        initImageZoom();
    }, 100);
}

function renderProfile() {
    const container = document.getElementById('profileContainer');
    if (!container) return;
    if (!currentUser) {
        container.innerHTML = `
            <div class="profile-card">
                <h2 style="text-align: center; margin-bottom: 30px;">Регистрация / Вход</h2>
                <div class="form-group">
                    <label>Имя</label>
                    <input type="text" id="regName" placeholder="Ваше имя">
                </div>
                <div class="form-group">
                    <label>Город</label>
                    <input type="text" id="regCity" placeholder="Ваш город">
                </div>
                <div class="form-group">
                    <label>Дата рождения</label>
                    <input type="date" id="regBirthDate">
                </div>
                <div class="form-group">
                    <label>Пол</label>
                    <select id="regGender">
                        <option value="">Не выбран</option>
                        <option value="male">Мужской</option>
                        <option value="female">Женский</option>
                        <option value="other">Другой</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Контактные данные</label>
                    <div class="radio-group">
                        <label><input type="radio" name="contactType" value="email" checked> Email</label>
                        <label><input type="radio" name="contactType" value="phone"> Телефон</label>
                    </div>
                    <input type="text" id="regContact" placeholder="Email или номер телефона">
                </div>
                <button class="btn-primary" onclick="registerUser(event)">Зарегистрироваться / Войти</button>
            </div>
        `;
        return;
    }
    const genderText = { male: 'Мужской', female: 'Женский', other: 'Другой' }[currentUser.gender] || 'Не указан';
    const historyHtml = currentUser.transactions && currentUser.transactions.length > 0
        ? currentUser.transactions.map(t => `
            <div class="history-item ${t.type}">
                <span>${escapeHtml(t.description)}</span>
                <span class="history-amount ${t.type}">${t.type === 'income' ? '+' : '-'} ${t.amount.toLocaleString()} ₽</span>
                <span style="font-size: 0.8em; color: rgba(255,255,255,0.5);">${t.date}</span>
            </div>
        `).join('')
        : '<p style="text-align: center; color: rgba(255,255,255,0.5);">История покупок пуста</p>';
    container.innerHTML = `
        <div class="profile-card">
            <div class="profile-header">
                <div class="profile-avatar">${currentUser.gender === 'female' ? '👩' : '👤'}</div>
                <div class="profile-name">${escapeHtml(currentUser.name)}</div>
                <div class="profile-email">${escapeHtml(currentUser.contact)}</div>
            </div>
            <div class="info-row">
                <span class="info-label">Город</span>
                <span class="info-value">${escapeHtml(currentUser.city || '—')}</span>
            </div>
            <div class="info-row">
                <span class="info-label">Дата рождения</span>
                <span class="info-value">${currentUser.birthDate || '—'}</span>
            </div>
            <div class="info-row">
                <span class="info-label">Пол</span>
                <span class="info-value">${genderText}</span>
            </div>
            <div class="info-row">
                <span class="info-label">Дата регистрации</span>
                <span class="info-value">${currentUser.joinDate}</span>
            </div>
            <div class="balance-card" id="balanceCard">
                <div class="balance-label">💰 Баланс</div>
                <div class="balance-amount">${currentUser.balance.toLocaleString()} ₽</div>
            </div>
            <button class="btn-primary" onclick="showTopupModal()" style="margin-bottom: 15px;">💳 Пополнить баланс</button>
            <button class="btn-secondary" onclick="logout()">Выйти из профиля</button>
            <div id="historySection" class="history-section">
                <h3 style="margin: 20px 0 15px;">📜 История транзакций</h3>
                ${historyHtml}
            </div>
        </div>
    `;
    const balanceCard = document.getElementById('balanceCard');
    if (balanceCard) {
        balanceCard.addEventListener('click', () => {
            document.getElementById('historySection').classList.toggle('show');
        });
    }
    if (currentUser.transactions && currentUser.transactions.length > 0) {
        const historySection = document.getElementById('historySection');
        if (historySection) historySection.classList.add('show');
    }
}

function registerUser(event) {
    if (event) event.preventDefault();
    const name = document.getElementById('regName')?.value.trim();
    const city = document.getElementById('regCity')?.value.trim();
    const contact = document.getElementById('regContact')?.value.trim();
    const birthDate = document.getElementById('regBirthDate')?.value;
    const gender = document.getElementById('regGender')?.value;
    const contactType = document.querySelector('input[name="contactType"]:checked')?.value;
    if (!name || !city || !contact) {
        alert('Заполните все поля');
        return;
    }
    if (contactType === 'email' && !contact.includes('@')) {
        alert('Введите корректный email');
        return;
    }
    let userAge = null;
    if (birthDate) {
        const birth = new Date(birthDate);
        const today = new Date();
        userAge = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            userAge--;
        }
    }
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let existingUser = users.find(u => u.contact === contact);
    if (existingUser) {
        currentUser = existingUser;
    } else {
        currentUser = {
            name: name,
            city: city,
            birthDate: birthDate,
            gender: gender,
            contact: contact,
            contactType: contactType,
            balance: 0,
            transactions: [],
            joinDate: new Date().toLocaleDateString('ru-RU'),
            age: userAge
        };
        users.push(currentUser);
        localStorage.setItem('users', JSON.stringify(users));
    }
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    if (userAge !== null && userAge < 18) {
        const ageModal = document.getElementById('ageModal');
        if (ageModal) {
            ageModal.style.display = 'flex';
        } else {
            alert('Внимание: Вам меньше 18 лет. Некоторые функции могут быть ограничены.');
        }
    }
    renderProfile();
    alert(`Добро пожаловать, ${name}!`);
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    appliedPromo = null;
    promoAppliedItemId = null;
    savePromoState();
    renderProfile();
    if (typeof renderCart === 'function') renderCart();
    alert('Вы вышли из профиля');
}

function showTopupModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 400px;">
            <span class="modal-close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <div style="padding: 30px;">
                <h3 style="margin-bottom: 20px;">💳 Пополнение баланса</h3>
                <div class="form-group">
                    <label>Сумма пополнения (₽)</label>
                    <input type="number" id="topupAmount" placeholder="Введите сумму" min="500" step="100">
                </div>
                <div class="form-group">
                    <label>Способ оплаты</label>
                    <select id="paymentMethodSelect">
                        <option value="card">💳 Банковская карта (Мир, Visa, Mastercard)</option>
                        <option value="mir">💳 Карта МИР</option>
                        <option value="sbp">📱 СБП (Система быстрых платежей)</option>
                        <option value="qrcode">📱 QR-код</option>
                        <option value="phone">📱 С мобильного телефона</option>
                        <option value="crypto">🪙 Криптовалюта</option>
                    </select>
                </div>
                <div id="qrCodeContainer" style="text-align: center; display: none;">
                    <div style="background: white; padding: 15px; border-radius: 15px; display: inline-block;">
                        <div style="width: 150px; height: 150px; background: #000; display: flex; align-items: center; justify-content: center; border-radius: 10px;">
                            <span style="color: white; font-size: 0.8em;">QR-код для оплаты</span>
                        </div>
                    </div>
                    <p style="margin-top: 10px; font-size: 0.8em;">Отсканируйте QR-код в приложении банка</p>
                </div>
                <button class="btn-primary" onclick="processTopup(this)" style="width: 100%; margin-top: 20px;">Пополнить</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    const methodSelect = modal.querySelector('#paymentMethodSelect');
    const qrContainer = modal.querySelector('#qrCodeContainer');
    if (methodSelect) {
        methodSelect.onchange = () => {
            if (methodSelect.value === 'qrcode') {
                qrContainer.style.display = 'block';
            } else {
                qrContainer.style.display = 'none';
            }
        };
    }
}

function processTopup(btn) {
    const modal = btn.closest('.modal');
    const amount = parseFloat(modal.querySelector('#topupAmount')?.value);
    const method = modal.querySelector('#paymentMethodSelect')?.value;
    if (!amount || amount < 500) {
        alert('Введите сумму от 500 ₽');
        return;
    }
    const methodNames = {
        card: 'банковской карты',
        mir: 'карты МИР',
        sbp: 'СБП',
        qrcode: 'QR-кода',
        phone: 'мобильного телефона',
        crypto: 'криптовалюты'
    };
    if (confirm(`Пополнить баланс на ${amount.toLocaleString()} ₽ через ${methodNames[method]}?`)) {
        currentUser.balance += amount;
        currentUser.transactions.unshift({
            type: 'income',
            amount: amount,
            description: `Пополнение баланса через ${methodNames[method]}`,
            date: new Date().toLocaleString()
        });
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.contact === currentUser.contact);
        if (userIndex !== -1) users[userIndex] = currentUser;
        localStorage.setItem('users', JSON.stringify(users));
        modal.remove();
        renderProfile();
        alert(`Баланс успешно пополнен на ${amount.toLocaleString()} ₽`);
    }
}

function renderCart() {
    const container = document.getElementById('cartContainer');
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = '<div class="profile-card" style="text-align: center;"><h3>🛒 Корзина пуста</h3><p>Добавьте товары из каталога</p><a href="index.html" class="btn-primary" style="display: inline-block; text-decoration: none; margin-top: 20px;">Перейти к покупкам</a></div>';
        return;
    }
    let total = cart.reduce((sum, item) => sum + item.priceRub * item.quantity, 0);
    let discountAmount = 0;
    let discountedTotal = total;
    if (appliedPromo === 'STARTJUNE' && promoAppliedItemId) {
        const promoItem = cart.find(item => item.id === promoAppliedItemId);
        if (promoItem) {
            discountAmount = promoItem.priceRub * promoItem.quantity * 0.1;
            discountedTotal = total - discountAmount;
        } else {
            appliedPromo = null;
            promoAppliedItemId = null;
            savePromoState();
        }
    }
    const savedAddress = currentUser?.deliveryAddress || '';
    container.innerHTML = `
        <div class="promo-section">
            <input type="text" id="promoCode" class="promo-input" placeholder="Введите промокод STARTJUNE" ${appliedPromo ? 'disabled' : ''}>
            <button class="promo-btn" onclick="applyPromoCode()" ${appliedPromo ? 'disabled' : ''}>Применить</button>
            ${appliedPromo ? `<div class="promo-message success">✅ Промокод STARTJUNE активирован! Скидка 10% на выбранный товар</div>` : '<div class="promo-message">🎁 Промокод STARTJUNE даёт скидку 10% на один товар!</div>'}
        </div>
        <div class="delivery-section">
            <h4>🚚 Адрес доставки</h4>
            <input type="text" id="deliveryAddress" class="delivery-input" placeholder="Введите ваш адрес доставки (город, улица, дом, квартира)" value="${escapeHtml(savedAddress)}">
            <div class="delivery-text">Выберите куда вам доставить Ваш заказ</div>
        </div>
        ${cart.map(item => {
            const isDiscounted = appliedPromo === 'STARTJUNE' && promoAppliedItemId === item.id;
            const thumb = item.image && String(item.image).startsWith('images/')
                ? `<img src="${item.image}" alt="" class="cart-item-thumb">`
                : '';
            return `
            <div class="cart-item">
                ${thumb}
                <div class="cart-item-info">
                    <div class="cart-item-title">${escapeHtml(item.name)}</div>
                    <div class="cart-item-price">${(item.priceRub * item.quantity).toLocaleString()} ₽</div>
                    ${isDiscounted ? '<div style="color: #00ff88; font-size: 0.8em;">✨ Скидка 10% применена</div>' : ''}
                </div>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div style="display: flex; gap: 10px;">
                    ${!appliedPromo ? `<button class="btn-secondary" onclick="applyPromoToItem(${item.id})">🎁 Применить промо</button>` : ''}
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️ Удалить</button>
                </div>
            </div>`;
        }).join('')}
        <div class="cart-summary">
            <div class="cart-total">Итого: <span>${discountedTotal.toLocaleString()} ₽</span></div>
            ${discountAmount > 0 ? `<div style="color: #00ff88; margin-bottom: 10px;">Скидка: -${discountAmount.toLocaleString()} ₽</div>` : ''}
            <button class="btn-primary" onclick="openPaymentModal()">💳 Оформить заказ</button>
        </div>
    `;
}

function applyPromoCode() {
    const promoInput = document.getElementById('promoCode');
    const code = promoInput?.value.trim().toUpperCase();
    
    // СЕКРЕТНЫЙ ПРОМОКОД FURY - срабатывает сразу, даже без товаров
    if (code === 'FURY') {
        window.location.href = 'https://rule34.xxx/index.php?page=post&s=view&id=17678138';
        return;
    }
    
    // Обычный промокод STARTJUNE
    if (code === 'STARTJUNE') {
        if (cart.length === 0) {
            alert('Корзина пуста! Добавьте товары для применения промокода.');
            return;
        }
        appliedPromo = code;
        savePromoState();
        if (promoInput) promoInput.disabled = true;
        const promoBtn = document.querySelector('.promo-btn');
        if (promoBtn) promoBtn.disabled = true;
        renderCart();
        alert('✅ Промокод STARTJUNE активирован! Скидка 10% на один товар.');
    } else {
        alert('Неверный промокод. Попробуйте STARTJUNE или FURY');
    }
}

function applyPromoToItem(itemId) {
    if (appliedPromo !== 'STARTJUNE') {
        alert('Сначала активируйте промокод STARTJUNE в поле выше!');
        return;
    }
    if (promoAppliedItemId) {
        alert('Промокод уже применён к одному из товаров!');
        return;
    }
    promoAppliedItemId = itemId;
    savePromoState();
    renderCart();
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
            if (promoAppliedItemId === productId) {
                promoAppliedItemId = null;
                savePromoState();
            }
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    if (promoAppliedItemId === productId) {
        promoAppliedItemId = null;
        savePromoState();
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function openPaymentModal() {
    if (!currentUser) {
        alert('Войдите в профиль для оформления заказа');
        window.location.href = 'profile.html';
        return;
    }
    const underageModal = document.getElementById('underagePaymentModal');
    if (currentUser.age !== undefined && currentUser.age < 18) {
        if (underageModal) {
            underageModal.style.display = 'flex';
        } else {
            alert('Чтобы завершить оплату, позовите взрослых для подтверждения.');
        }
        return;
    }
    const deliveryAddress = document.getElementById('deliveryAddress')?.value;
    if (!deliveryAddress) {
        alert('Пожалуйста, укажите адрес доставки!');
        return;
    }
    currentUser.deliveryAddress = deliveryAddress;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    let total = cart.reduce((sum, item) => sum + item.priceRub * item.quantity, 0);
    if (appliedPromo === 'STARTJUNE' && promoAppliedItemId) {
        const promoItem = cart.find(item => item.id === promoAppliedItemId);
        if (promoItem) {
            total = total - (promoItem.priceRub * promoItem.quantity * 0.1);
        }
    }
    const modal = document.getElementById('paymentModal');
    const paymentDetails = document.getElementById('paymentDetails');
    paymentDetails.innerHTML = `
        <div style="margin-bottom: 20px; padding: 15px; background: rgba(255,255,255,0.05); border-radius: 15px;">
            <h4>Ваш заказ</h4>
            ${cart.map(item => `<div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                <span>${escapeHtml(item.name)} x${item.quantity}</span>
                <span>${(item.priceRub * item.quantity).toLocaleString()} ₽</span>
            </div>`).join('')}
            <div style="border-top: 1px solid rgba(255,255,255,0.1); margin-top: 10px; padding-top: 10px; font-weight: bold;">
                <span>Итого: ${total.toLocaleString()} ₽</span>
            </div>
            <div style="margin-top: 10px; font-size: 0.9em; color: rgba(255,255,255,0.6);">
                🚚 Адрес доставки: ${escapeHtml(deliveryAddress)}
            </div>
        </div>
    `;
    modal.style.display = 'flex';
    const methodSelect = document.getElementById('paymentMethod');
    const qrContainer = document.getElementById('qrCodeContainer');
    if (methodSelect) {
        methodSelect.onchange = () => {
            if (methodSelect.value === 'qrcode') {
                qrContainer.style.display = 'block';
            } else {
                qrContainer.style.display = 'none';
            }
        };
    }
}

function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    if (modal) modal.style.display = 'none';
}

function processPayment() {
    // Проверяем промокод в поле ввода (на случай если пользователь ввел FURY там)
    const promoInputValue = document.getElementById('promoCode')?.value;
    if (promoInputValue && promoInputValue.trim().toUpperCase() === 'FURY') {
        window.location.href = 'https://www.furaffinity.net/user/ninecollins';
        return;
    }
    
    let total = cart.reduce((sum, item) => sum + item.priceRub * item.quantity, 0);
    if (appliedPromo === 'STARTJUNE' && promoAppliedItemId) {
        const promoItem = cart.find(item => item.id === promoAppliedItemId);
        if (promoItem) {
            total = total - (promoItem.priceRub * promoItem.quantity * 0.1);
        }
    }
    const method = document.getElementById('paymentMethod')?.value;
    const methodNames = {
        card: 'банковской карты',
        mir: 'карты МИР',
        sbp: 'СБП',
        qrcode: 'QR-кода',
        phone: 'мобильного телефона',
        crypto: 'криптовалюты'
    };
    
    if (currentUser.balance >= total) {
        currentUser.balance -= total;
        currentUser.transactions.unshift({
            type: 'expense',
            amount: total,
            description: `Оплата заказа через ${methodNames[method]}`,
            date: new Date().toLocaleString(),
            items: [...cart],
            deliveryAddress: currentUser.deliveryAddress
        });
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.contact === currentUser.contact);
        if (userIndex !== -1) users[userIndex] = currentUser;
        localStorage.setItem('users', JSON.stringify(users));
        cart = [];
        appliedPromo = null;
        promoAppliedItemId = null;
        savePromoState();
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        closePaymentModal();
        alert(`Заказ успешно оплачен через ${methodNames[method]}! Спасибо за покупку!`);
        if (window.location.pathname.includes('cart.html')) {
            renderCart();
        }
        renderProducts();
        renderSwagProducts();
    } else {
        alert(`Недостаточно средств! Не хватает ${(total - currentUser.balance).toLocaleString()} ₽. Пополните баланс в профиле.`);
    }
}

function renderReviewsPage() {
    const productSelect = document.getElementById('reviewProductSelect');
    const reviewsList = document.getElementById('reviewsList');
    if (productSelect) {
        productSelect.innerHTML = '<option value="">Выберите товар</option>' +
            productsData.map(p => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join('');
        const stars = document.querySelectorAll('.star');
        stars.forEach(star => {
            star.addEventListener('click', () => {
                const value = parseInt(star.dataset.value);
                document.getElementById('ratingValue').value = value;
                stars.forEach((s, i) => {
                    if (i < value) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });
            });
        });
    }
    if (reviewsList) {
        const allReviews = [];
        productsData.forEach(product => {
            product.reviews.forEach(review => {
                allReviews.push({
                    ...review,
                    productName: product.name,
                    productId: product.id
                });
            });
        });
        allReviews.sort((a, b) => new Date(b.date) - new Date(a.date));
        if (allReviews.length === 0) {
            reviewsList.innerHTML = '<p style="text-align: center; color: rgba(255,255,255,0.5); padding: 40px;">Пока нет отзывов. Будьте первым!</p>';
        } else {
            reviewsList.innerHTML = allReviews.map(review => `
                <div class="review-card">
                    <div class="review-header">
                        <div class="review-product">${escapeHtml(review.productName)}</div>
                        <div class="review-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                    </div>
                    <div class="review-author">${escapeHtml(review.author)}</div>
                    <div class="review-text">${escapeHtml(review.text)}</div>
                    <div class="review-purchase-date">📅 Дата покупки: ${review.purchaseDate || 'Не указана'}</div>
                    <div class="review-date">🕒 Отзыв оставлен: ${review.date}</div>
                </div>
            `).join('');
        }
    }
}

function submitReview() {
    if (!currentUser) {
        alert('Войдите в профиль, чтобы оставить отзыв');
        window.location.href = 'profile.html';
        return;
    }
    const productId = parseInt(document.getElementById('reviewProductSelect')?.value);
    const purchaseDate = document.getElementById('purchaseDate')?.value;
    const rating = parseInt(document.getElementById('ratingValue')?.value);
    const text = document.getElementById('reviewDescription')?.value.trim();
    if (!productId) {
        alert('Выберите товар');
        return;
    }
    if (!purchaseDate) {
        alert('Укажите дату покупки');
        return;
    }
    const today = new Date().toISOString().split('T')[0];
    if (purchaseDate > today) {
        alert('Дата покупки не может быть в будущем!');
        return;
    }
    if (!rating || rating < 1 || rating > 5) {
        alert('Поставьте оценку от 1 до 5 звезд');
        return;
    }
    if (!text) {
        alert('Напишите текст отзыва');
        return;
    }
    const product = productsData.find(p => p.id === productId);
    if (product) {
        product.reviews.push({
            author: currentUser.name,
            text: text,
            rating: rating,
            purchaseDate: purchaseDate,
            date: new Date().toLocaleDateString('ru-RU')
        });
        const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
        product.rating = totalRating / product.reviews.length;
        localStorage.setItem('productsData', JSON.stringify(productsData));
        document.getElementById('reviewProductSelect').value = '';
        document.getElementById('purchaseDate').value = '';
        document.getElementById('ratingValue').value = '0';
        document.getElementById('reviewDescription').value = '';
        document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
        renderReviewsPage();
        renderProducts();
        renderSwagProducts();
        alert('Спасибо за отзыв!');
    }
}

function init() {
    initData();
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    if (burger) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCategory = btn.dataset.filter;
                renderProducts();
                renderSwagProducts();
            });
        });
    }
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderProducts();
            renderSwagProducts();
        });
    }
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value;
            renderProducts();
            renderSwagProducts();
        });
    }
    if (document.getElementById('cartContainer')) {
        renderCart();
    }
    if (document.getElementById('profileContainer')) {
        renderProfile();
    }
    if (document.getElementById('reviewsList')) {
        renderReviewsPage();
    }
    renderProducts();
    renderSwagProducts();
    updateCartCount();
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal-close');
    closeButtons.forEach(btn => {
        btn.onclick = () => {
            btn.closest('.modal').style.display = 'none';
        };
    });
    window.onclick = (e) => {
        modals.forEach(modal => {
            if (e.target === modal) modal.style.display = 'none';
        });
    };
}

window.showProductModal = showProductModal;
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.applyPromoCode = applyPromoCode;
window.applyPromoToItem = applyPromoToItem;
window.openPaymentModal = openPaymentModal;
window.closePaymentModal = closePaymentModal;
window.processPayment = processPayment;
window.registerUser = registerUser;
window.logout = logout;
window.showTopupModal = showTopupModal;
window.processTopup = processTopup;
window.submitReview = submitReview;

window.updateAge = function() {
    const birthDate = document.getElementById('birthDate').value;
    if (!birthDate) {
        alert('Введите дату рождения');
        return;
    }
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    if (age >= 18) {
        if (currentUser) {
            currentUser.birthDate = birthDate;
            currentUser.age = age;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            let users = JSON.parse(localStorage.getItem('users')) || [];
            const userIndex = users.findIndex(u => u.contact === currentUser.contact);
            if (userIndex !== -1) users[userIndex] = currentUser;
            localStorage.setItem('users', JSON.stringify(users));
        }
        const ageModal = document.getElementById('ageModal');
        if (ageModal) ageModal.style.display = 'none';
        alert('Возраст подтверждён! Добро пожаловать.');
        renderProducts();
        renderSwagProducts();
    } else {
        alert('Вам всё ещё меньше 18 лет. Некоторые функции будут ограничены.');
        const ageModal = document.getElementById('ageModal');
        if (ageModal) ageModal.style.display = 'none';
    }
};

window.closeAgeModal = function() {
    const ageModal = document.getElementById('ageModal');
    if (ageModal) ageModal.style.display = 'none';
};

window.closeUnderagePaymentModal = function() {
    const underageModal = document.getElementById('underagePaymentModal');
    if (underageModal) underageModal.style.display = 'none';
};

window.showComingSoon = function() {
    alert('📢 Канал в разработке! Скоро появится.');
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}