/**
 * ============================================
 * PARAGUAY VITAL - E-COMMERCE JAVASCRIPT
 * ============================================
 * Organizado en módulos funcionales
 */

// ==================== CONFIGURACIÓN ====================
const CONFIG = {
  WHATSAPP_NUMBER: '595992389584',
  STORAGE_KEY: 'pv_cart_v1',
  CURRENCY: 'Gs.',
  CITIES_CASH: ['Asunción', 'Luque', 'Villa Elisa', 'M. R. Alonso', 'Ñemby', 'Limpio', 'San Antonio', 'Lambaré', 'Fdo. De La Mora', 'San Lorenzo', 'Capiatá']
};

// ==================== DATOS DE PRODUCTOS ====================
const productsData = {
  "v-itadol": {
    id: "v-itadol",
    name: "V-Itadol",
    brand: "Vital Health",
    color: "#d2691e",
    images: {
      main: "assets/images/products/v-itadol-portada.png",
      transparent: "assets/images/products/v-itadol-sin-fondo.png",
      usage: "assets/images/products/v-itadol-modo-de-uso.png"
    },
    options: [
      { id: "v-itadol-60", duration: "60 días", price: 310000, originalPrice: 355000, stock: true },
      { id: "v-itadol-30", duration: "30 días", price: 229000, originalPrice: 355000, stock: true },
      { id: "v-itadol-15", duration: "15 días", price: 119000, originalPrice: 355000, stock: true }
    ],
    description: "Recupera tu movilidad, reduce las molestias y vuelve a moverte con libertad. V-Itadol está diseñado para apoyar tus articulaciones y músculos desde adentro, ayudándote a sentirte más flexible, activo y cómodo en tu día a día.",
    why: "Su fórmula combina glucosamina y MSM, dos compuestos ampliamente utilizados para el bienestar articular. Juntos ayudan a mantener el confort de las articulaciones y músculos, favorecen la flexibilidad y apoyan una circulación saludable que contribuye a la recuperación natural del cuerpo.",
    benefits: [
      "Apoya el confort articular y muscular, ayudando a reducir la rigidez ocasional.",
      "Favorece la movilidad y la flexibilidad, para moverte con mayor libertad.",
      "Contribuye a la circulación y recuperación de los tejidos, apoyando el bienestar general del sistema musculoesquelético."
    ],
    idealFor: [
      "Personas que sienten rigidez o molestias articulares ocasionales.",
      "Quienes desean recuperarse mejor después de la actividad física o del esfuerzo diario.",
      "Personas que quieren mantenerse activas, móviles y con buena calidad de movimiento."
    ],
    ingredients: "Glucosamina, zarzaparrilla, MSM.",
    tagline: "💡 V-Itadol: apoyo diario para tus articulaciones y tu libertad de movimiento.",
    related: ["v-itaren", "v-organex", "v-fortyflora"]
  },
  "v-organex": {
    id: "v-organex",
    name: "V-Organex",
    brand: "Vital Health",
    color: "#558b2f",
    images: {
      main: "assets/images/products/v-organex-portada.jpg",
      transparent: "assets/images/products/v-organex-sin-fondo.png",
      usage: "assets/images/products/v-organex-modo-de-uso.png"
    },
    options: [
      { id: "v-organex-60", duration: "60 días", price: 310000, originalPrice: 355000, stock: true },
      { id: "v-organex-30", duration: "60 días", price: 229000, originalPrice: 355000, stock: true },
      { id: "v-organex-15", duration: "60 días", price: 119000, originalPrice: 355000, stock: true }
    ],
    description: "¿Te sientes pesado, con digestión lenta, hinchazón frecuente o falta de energía diaria? Organex de Vital Health apoya la desintoxicación del hígado y el equilibrio digestivo natural.",
    why: "Su fórmula única combina ingredientes naturales seleccionados por sus propiedades depurativas y digestivas, ayudando a tu cuerpo a eliminar toxinas y mejorar la función hepática.",
    benefits: [
      "Apoya la desintoxicación natural del hígado.",
      "Mejora la digestión y reduce la hinchazón.",
      "Aumenta los niveles de energía natural.",
      "Equilibra el metabolismo."
    ],
    idealFor: [
      "Personas con digestión lenta o pesadez después de comer.",
      "Quienes buscan desintoxicar su cuerpo de forma natural.",
      "Personas con fatiga constante y falta de energía."
    ],
    ingredients: "Cardo mariano, diente de león, alcachofa, boldo.",
    tagline: "🌿 Organex: limpieza natural para tu hígado y bienestar digestivo.",
    related: ["v-itadol", "v-fortyflora", "s-balance"]
  },
  "s-balance": {
    id: "s-balance",
    name: "S-Balance",
    brand: "Vital Health",
    color: "#2d5a3d",
    images: {
      main: "assets/images/products/s-balance-portada.jpg",
      transparent: "assets/images/products/s-balance-sin-fondo.png",
      usage: "assets/images/products/s-balance-modo-de-uso.png"
    },
    options: [
      { id: "s-balance-60", duration: "60 días", price: 319000, originalPrice: 355000, stock: true },
      { id: "s-balance-30", duration: "30 días", price: 229000, originalPrice: 355000, stock: true },
      { id: "s-balance-15", duration: "15 días", price: 119000, originalPrice: 355000, stock: true }
    ],
    description: "¿Cansado de los altibajos de azúcar, los antojos constantes y los bajones de energía? S-Balance de Vital Health equilibra tu metabolismo de forma natural.",
    why: "Fórmula diseñada con ingredientes naturales que ayudan a mantener niveles estables de glucosa en sangre, reduciendo antojos y proporcionando energía sostenida durante todo el día.",
    benefits: [
      "Ayuda a mantener niveles saludables de glucosa.",
      "Reduce los antojos de azúcar y carbohidratos.",
      "Proporciona energía estable sin altibajos.",
      "Apoya el metabolismo saludable."
    ],
    idealFor: [
      "Personas con antojos frecuentes de dulces.",
      "Quienes experimentan bajones de energía después de comer.",
      "Personas que buscan mantener un peso saludable."
    ],
    ingredients: "Canela, gymnema sylvestre, cromo, ácido alfa lipoico.",
    tagline: "⚖️ S-Balance: equilibrio natural para tu metabolismo y energía.",
    related: ["v-fortyflora", "v-daily", "v-organex"]
  },
  "v-fortyflora": {
    id: "v-fortyflora",
    name: "V-Fortyflora",
    brand: "Vital Health",
    color: "#4a4a4a",
    images: {
      main: "assets/images/products/v-fortyflora-portada.png",
      transparent: "assets/images/products/v-fortyflora-sin-fondo.png",
      usage: "assets/images/products/v-fortyflora-modo-de-uso.png"
    },
    options: [
      { id: "v-fortyflora-60", duration: "60 días", price: 319000, originalPrice: 355000, stock: true },
      { id: "v-fortyflora-30", duration: "30 días", price: 229000, originalPrice: 355000, stock: true },
      { id: "v-fortyflora-15", duration: "15 días", price: 119000, originalPrice: 355000, stock: true }
    ],
    description: "¿Hinchazón, digestión lenta o defensas bajas? FortyFlora restaura tu intestino con 40 mil millones de UFC + pre y postbióticos: mejor digestión, menos inflamación y más energía natural.",
    why: "Fórmula avanzada con 40 mil millones de unidades formadoras de colonias (UFC) de probióticos beneficios, complementados con prebióticos que alimentan las bacterias buenas y postbióticos que potencian sus beneficios.",
    benefits: [
      "Restaura la flora intestinal balanceada.",
      "Mejora la digestión y reduce la hinchazón.",
      "Fortalece el sistema inmunológico.",
      "Aumenta la energía natural."
    ],
    idealFor: [
      "Personas con problemas digestivos frecuentes.",
      "Quienes han tomado antibióticos recientemente.",
      "Personas con sistema inmunológico debilitado."
    ],
    ingredients: "40 mil millones UFC de probióticos, inulina, fibra prebiótica.",
    tagline: "🦠 FortyFlora: 40 mil millones de razones para sentirte mejor.",
    related: ["v-organex", "s-balance", "v-daily"]
  },
  "v-itaren": {
    id: "v-itaren",
    name: "V-Itaren",
    brand: "Vital Health",
    color: "#8b0000",
    images: {
      main: "assets/images/products/v-itaren-portada.png",
      transparent: "assets/images/products/v-itaren-sin-fondo.png",
      usage: "assets/images/products/v-itaren-modo-de-uso.png"
    },
    options: [
      { id: "v-itaren-60", duration: "60 días", price: 319000, originalPrice: 355000, stock: true },
      { id: "v-itaren-30", duration: "30 días", price: 230000, originalPrice: 355000, stock: true },
      { id: "v-itaren-15", duration: "15 días", price: 120000, originalPrice: 355000, stock: true }
    ],
    description: "¿Retención de líquidos, hinchazón constante o sensación de pesadez en tu cuerpo? V-Itaren de Vital Health apoya la función renal y el equilibrio natural de líquidos.",
    why: "Fórmula natural con ingredientes diuréticos suaves que ayudan a eliminar el exceso de líquidos del cuerpo sin causar desequilibrios electrolíticos, promoviendo una sensación de ligereza.",
    benefits: [
      "Ayuda a eliminar la retención de líquidos.",
      "Reduce la hinchazón y sensación de pesadez.",
      "Apoya la función renal saludable.",
      "Promueve la sensación de ligereza."
    ],
    idealFor: [
      "Personas con retención de líquidos frecuente.",
      "Quienes sienten hinchazón en piernas o abdomen.",
      "Personas que buscan desintoxicar sus riñones."
    ],
    ingredients: "Cola de caballo, diente de león, ortosifón, beterraga.",
    tagline: "💧 V-Itaren: elimina lo que sobra, recupera tu ligereza.",
    related: ["v-itadol", "v-organex", "te-detox"]
  },
  "v-neurokafe": {
    id: "v-neurokafe",
    name: "V-Neurokafe",
    brand: "Vital Health",
    color: "#1a3a5c",
    images: {
      main: "assets/images/products/v-neurokafe-portada.png",
      transparent: "assets/images/products/v-neurokafe-sin-fondo.png",
      usage: "assets/images/products/v-neurokafe-modo-de-uso.png"
    },
    options: [
      { id: "v-neurokafe-60", duration: "60 días", price: 375000, originalPrice: 450000, stock: true },
      { id: "v-neurokafe-15", duration: "15 días", price: 99000, originalPrice: 450000, stock: true }
    ],
    description: "¿Niebla mental, falta de enfoque y energía que se cae a media mañana? Neurokafe de Vital Health es el café gourmet adaptógeno que cambia el juego.",
    why: "Café de alta calidad enriquecido con adaptógenos naturales como lion's mane, ashwagandha y L-teanina que mejoran el enfoque mental, la claridad cognitiva y proporcionan energía sostenida sin los nervios del café tradicional.",
    benefits: [
      "Mejora el enfoque y la concentración mental.",
      "Proporciona energía limpia sin nerviosismo.",
      "Apoya la función cognitiva y la memoria.",
      "Reduce el estrés y la ansiedad."
    ],
    idealFor: [
      "Personas que necesitan concentración prolongada.",
      "Quienes buscan una alternativa saludable al café.",
      "Estudiantes y profesionales de alto rendimiento."
    ],
    ingredients: "Café arábica, lion's mane, ashwagandha, L-teanina, maca.",
    tagline: "☕ Neurokafe: café inteligente para mentes brillantes.",
    related: ["v-nitro", "v-daily", "v-curcumax"]
  },
  "v-nitro": {
    id: "v-nitro",
    name: "V-Nitro",
    brand: "Vital Health",
    color: "#1a237e",
    images: {
      main: "assets/images/products/v-nitro-portada.png",
      transparent: "assets/images/products/v-nitro-sin-fondo.png",
      usage: "assets/images/products/v-nitro-modo-de-uso.png"
    },
    options: [
      { id: "v-nitro-30", duration: "30 días", price: 375000, originalPrice: 450000, stock: true }
    ],
    description: "¿Poca resistencia física, cansancio rápido o falta de energía durante el día? V-Nitro de Vital Health impulsa tu circulación y la energía celular de forma natural.",
    why: "Fórmula potente con L-arginina, citrulina y otros ingredientes que mejoran la producción de óxido nítrico, aumentando el flujo sanguíneo, la resistencia física y los niveles de energía natural.",
    benefits: [
      "Mejora la circulación sanguínea.",
      "Aumenta la resistencia física y energía.",
      "Apoya la salud cardiovascular.",
      "Potencia el rendimiento deportivo."
    ],
    idealFor: [
      "Atletas y personas activas.",
      "Quienes buscan mejorar su resistencia física.",
      "Personas con fatiga o baja energía frecuente."
    ],
    ingredients: "L-arginina, L-citrulina, remolacha, granada.",
    tagline: "⚡ V-Nitro: energía que fluye, rendimiento que se nota.",
    related: ["v-neurokafe", "v-daily", "v-curcumax"]
  },
  "v-curcumax": {
    id: "v-curcumax",
    name: "V-Curcumax",
    brand: "Vital Health",
    color: "#f57c00",
    images: {
      main: "assets/images/products/v-curcumax-portada.png",
      transparent: "assets/images/products/v-curcumax-sin-fondo.png",
      usage: "assets/images/products/v-curcumax-modo-de-uso.png"
    },
    options: [
      { id: "v-curcumax-60", duration: "60 días", price: 319000, originalPrice: 355000, stock: true },
      { id: "v-curcumax-30", duration: "30 días", price: 229000, originalPrice: 355000, stock: true },
      { id: "v-curcumax-15", duration: "15 días", price: 119000, originalPrice: 355000, stock: true }
    ],
    description: "¿Dolor en las articulaciones, inflamación constante o molestias al moverte cada día? Curcumax de Vital Health apoya la salud articular y la respuesta inflamatoria natural.",
    why: "Fórmula avanzada con cúrcuma de alta absorción (95% curcuminoides) combinada con pimienta negra (piperina) que aumenta la biodisponibilidad hasta 2000%, proporcionando alivio efectivo.",
    benefits: [
      "Reduce la inflamación de forma natural.",
      "Alivia el dolor articular y muscular.",
      "Apoya la movilidad y flexibilidad.",
      "Potente antioxidante."
    ],
    idealFor: [
      "Personas con dolor articular crónico.",
      "Quienes buscan reducir la inflamación.",
      "Personas con actividad física intensa."
    ],
    ingredients: "Cúrcuma (95% curcuminoides), pimienta negra (piperina), jengibre.",
    tagline: "🌟 Curcumax: el poder antiinflamatorio de la naturaleza.",
    related: ["v-itadol", "v-itaren", "v-daily"]
  },
  "v-daily": {
    id: "v-daily",
    name: "V-Daily",
    brand: "Vital Health",
    color: "#7cb342",
    images: {
      main: "assets/images/products/v-daily-portada.png",
      transparent: "assets/images/products/v-daily-sin-fondo.png",
      usage: "assets/images/products/v-daily-modo-de-uso.png"
    },
    options: [
      { id: "v-daily-30", duration: "30 días", price: 450000, originalPrice: 525000, stock: true }
    ],
    description: "¿Falta de energía, defensas bajas o sientes que tu cuerpo necesita más nutrientes? V-Daily de Vital Health nutre tu cuerpo con vitaminas, minerales y prebióticos esenciales.",
    why: "Multivitamínico completo con más de 30 nutrientes esenciales, incluyendo vitaminas, minerales, antioxidantes y prebióticos en dosis óptimas para cubrir las necesidades diarias de nutrición.",
    benefits: [
      "Nutrición completa en una sola dosis.",
      "Fortalece el sistema inmunológico.",
      "Aumenta los niveles de energía natural.",
      "Apoya la salud general y el bienestar."
    ],
    idealFor: [
      "Personas con dietas restrictivas.",
      "Quienes buscan una nutrición completa.",
      "Personas con alto estrés o actividad física."
    ],
    ingredients: "Vitaminas A, C, D, E, B-complex, minerales esenciales, prebióticos.",
    tagline: "💚 V-Daily: nutrición completa para tu día a día.",
    related: ["v-fortyflora", "v-neurokafe", "s-balance"]
  },
  "te-detox": {
    id: "te-detox",
    name: "Té Detox",
    brand: "Vital Health",
    color: "#2e7d32",
    images: {
      main: "assets/images/products/te-detox-portada.png",
      transparent: "assets/images/products/te-detox-sin-fondo.png",
      usage: "assets/images/products/te-detox-modo-de-uso.png"
    },
    options: [
      { id: "te-detox-7", duration: "7 días", price: 120000, originalPrice: 155000, stock: true }
    ],
    description: "¿Cansado de sentirte hinchado/a y sin energía? Nuestro té 100% natural elimina toxinas, reduce retención de líquidos, quita la hinchazón y te devuelve ligereza + vitalidad en días.",
    why: "Mezcla exclusiva de hojas de malva, jengibre y hierbas premium que trabajan en sinergia para limpiar tu sistema digestivo, eliminar toxinas y restaurar tu energía natural.",
    benefits: [
      "Elimina toxinas de forma natural.",
      "Reduce la retención de líquidos.",
      "Alivia la hinchazón abdominal.",
      "Devuelve la vitalidad y energía."
    ],
    idealFor: [
      "Personas que buscan una limpieza digestiva.",
      "Quienes sufren de hinchazón frecuente.",
      "Personas que quieren iniciar un estilo de vida saludable."
    ],
    ingredients: "Hojas de malva, jengibre, hierbabuena, manzanilla, tilo.",
    tagline: "🍃 Té Detox: tu reset natural en solo 7 días.",
    related: ["v-organex", "v-itaren", "s-balance"]
  }
};

// ==================== ESTADO GLOBAL ====================
const state = {
  cart: [],
  currentProduct: null,
  selectedOption: null,
  quantity: 1,
  isMenuOpen: false,
  isCartOpen: false
};

// ==================== UTILIDADES ====================
const utils = {
  formatPrice(price) {
    return CONFIG.CURRENCY + ' ' + price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  },

  calculateDiscount(original, current) {
    if (!original || original <= current) return 0;
    return Math.round(((original - current) / original) * 100);
  },

  validatePhone(phone) {
    return /^09\d{8}$/.test(phone);
  },

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },

  throttle(fn, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
};

// ==================== GESTIÓN DE CARRITO ====================
const cartManager = {
  init() {
    const savedCart = localStorage.getItem(CONFIG.STORAGE_KEY);
    if (savedCart) {
      state.cart = JSON.parse(savedCart);
    }
    this.updateCounter();
    this.render();

    // Sincronizar entre pestañas
    window.addEventListener('storage', (e) => {
      if (e.key === CONFIG.STORAGE_KEY) {
        state.cart = JSON.parse(e.newValue || '[]');
        this.updateCounter();
        this.render();
      }
    });
  },

  add(product, option, quantity = 1) {
    const existingItem = state.cart.find(item => item.id === option.id);

    if (existingItem) {
      // FIX PROBLEMA 3: Incrementar de 1 en 1
      existingItem.quantity += 1;
    } else {
      const discount = utils.calculateDiscount(option.originalPrice, option.price);
      
      // FIX PROBLEMA 1: USAR IMAGEN SIN FONDO como principal para carrito y checkout
      // Ajustar la ruta según si estamos en la página principal o en páginas de producto
      const isProductPage = document.body.dataset.productId !== undefined;
      const pathPrefix = isProductPage ? '../' : '';
      
      const transparentImage = product.images.transparent 
        ? pathPrefix + product.images.transparent 
        : pathPrefix + product.images.main;
      
      state.cart.push({
        id: option.id,
        productId: product.id,
        name: product.name,
        duration: option.duration,
        price: option.price,
        originalPrice: option.originalPrice,
        quantity: quantity,
        image: transparentImage,           // IMAGEN SIN FONDO para el carrito
        imageTransparent: transparentImage, // IMAGEN SIN FONDO para el checkout
        discount: discount
      });
    }

    this.save();
    this.updateCounter();
    this.render();
    ui.showToast(`${product.name} agregado al carrito`);
  },

  remove(itemId) {
    state.cart = state.cart.filter(item => item.id !== itemId);
    this.save();
    this.updateCounter();
    this.render();
  },

  updateQuantity(itemId, change) {
    const item = state.cart.find(item => item.id === itemId);
    if (item) {
      // FIX PROBLEMA 3: Asegurar que incremente/decremente de 1 en 1
      const newQuantity = item.quantity + change;
      if (newQuantity <= 0) {
        this.remove(itemId);
      } else {
        item.quantity = newQuantity;
        this.save();
        this.updateCounter();
        this.render();
      }
    }
  },

  clear() {
    state.cart = [];
    this.save();
    this.updateCounter();
    this.render();
  },

  getTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    const totalOriginal = state.cart.reduce((sum, item) => {
      return sum + (item.originalPrice * item.quantity);
    }, 0);

    const totalDiscount = totalOriginal - subtotal;
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);

    return { subtotal, totalOriginal, totalDiscount, totalItems };
  },

  save() {
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(state.cart));
  },

  updateCounter() {
    const { totalItems } = this.getTotals();
    const counters = document.querySelectorAll('.cart-count');
    counters.forEach(counter => {
      counter.textContent = totalItems;
      counter.style.display = totalItems > 0 ? 'flex' : 'none';
    });
  },

  render() {
    const cartItems = document.querySelector('.cart-items');
    if (!cartItems) return;

    if (state.cart.length === 0) {
      cartItems.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🛒</div>
          <p>Tu carrito está vacío</p>
        </div>
      `;
    } else {
      cartItems.innerHTML = state.cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item-image">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='assets/images/products/${item.productId}-sin-fondo.png'">
          </div>
          <div class="cart-item-details">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-variant">${item.duration}</div>
            <div class="cart-item-price">${utils.formatPrice(item.price)}</div>
          </div>
          <div class="cart-item-actions">
            <button class="cart-item-remove" onclick="cartManager.remove('${item.id}')">🗑️</button>
            <div class="quantity-selector">
              <button class="quantity-btn" onclick="cartManager.updateQuantity('${item.id}', -1)">-</button>
              <span class="quantity-input">${item.quantity}</span>
              <button class="quantity-btn" onclick="cartManager.updateQuantity('${item.id}', 1)">+</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    const { subtotal } = this.getTotals();
    const cartTotal = document.querySelector('.cart-total-value');
    if (cartTotal) {
      cartTotal.textContent = utils.formatPrice(subtotal);
    }

    const cartSubtotal = document.querySelector('.cart-subtotal-value');
    if (cartSubtotal) {
      cartSubtotal.textContent = utils.formatPrice(subtotal);
    }
  }
};

// ==================== UI COMPONENTS ====================
const ui = {
  openCart() {
    state.isCartOpen = true;
    document.querySelector('.cart-overlay').classList.add('active');
    document.querySelector('.cart-drawer').classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  closeCart() {
    state.isCartOpen = false;
    document.querySelector('.cart-overlay').classList.remove('active');
    document.querySelector('.cart-drawer').classList.remove('active');
    document.body.style.overflow = '';
  },

  toggleMenu() {
    state.isMenuOpen = !state.isMenuOpen;
    const menuBtn = document.querySelector('.menu-btn');
    if (menuBtn) {
      menuBtn.classList.toggle('active', state.isMenuOpen);
    }
    // Aquí se puede agregar menú móvil si es necesario
  },

  showToast(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
      existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <div style="
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--color-primary);
        color: white;
        padding: 12px 24px;
        border-radius: var(--radius-md);
        font-weight: 500;
        z-index: var(--z-toast);
        animation: fadeIn 0.3s ease;
        box-shadow: var(--shadow-md);
      ">${message}</div>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  },

  initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      window.addEventListener('scroll', utils.throttle(() => {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }, 100));
    }
  }
};

// ==================== PÁGINA DE PRODUCTO ====================
const productPage = {
  init() {
    const productId = document.body.dataset.productId;
    if (!productId || !productsData[productId]) return;

    state.currentProduct = productsData[productId];
    state.selectedOption = state.currentProduct.options[0];
    state.quantity = 1;

    this.initGallery();
    this.initOptions();
    this.initQuantity();
    this.initActions();
    this.updatePriceDisplay();
  },

  initGallery() {
    const mainImage = document.querySelector('.product-main-image img');
    const thumbnails = document.querySelectorAll('.product-thumbnail');

    thumbnails.forEach(thumb => {
      thumb.addEventListener('click', () => {
        const img = thumb.querySelector('img');
        if (mainImage && img) {
          mainImage.src = img.src;
          thumbnails.forEach(t => t.classList.remove('active'));
          thumb.classList.add('active');
        }
      });
    });
  },

  initOptions() {
    const options = document.querySelectorAll('.product-option');
    options.forEach((option, index) => {
      option.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('active'));
        option.classList.add('active');
        state.selectedOption = state.currentProduct.options[index];
        this.updatePriceDisplay();
      });
    });
  },

  initQuantity() {
    const minusBtn = document.querySelector('.product-quantity .quantity-btn:first-child');
    const plusBtn = document.querySelector('.product-quantity .quantity-btn:last-child');
    const input = document.querySelector('.product-quantity .quantity-input');

    if (minusBtn) {
      minusBtn.addEventListener('click', () => {
        // FIX PROBLEMA 3: Decrementar de 1 en 1, mínimo 1
        if (state.quantity > 1) {
          state.quantity--;
          if (input) input.value = state.quantity;
          this.updatePriceDisplay();
        }
      });
    }

    if (plusBtn) {
      plusBtn.addEventListener('click', () => {
        // FIX PROBLEMA 3: Incrementar de 1 en 1
        state.quantity++;
        if (input) input.value = state.quantity;
        this.updatePriceDisplay();
      });
    }
  },

  initActions() {
    const addToCartBtn = document.querySelector('.btn-cart');
    const orderBtn = document.querySelector('.btn-order');

    if (addToCartBtn) {
      addToCartBtn.addEventListener('click', () => {
        if (state.selectedOption && state.selectedOption.stock) {
          cartManager.add(state.currentProduct, state.selectedOption, state.quantity);
        }
      });
    }

    if (orderBtn) {
      orderBtn.addEventListener('click', () => {
        if (state.selectedOption && state.selectedOption.stock) {
          cartManager.add(state.currentProduct, state.selectedOption, state.quantity);
          checkout.open();
        }
      });
    }
  },

  updatePriceDisplay() {
    if (!state.selectedOption) return;

    const priceEl = document.querySelector('.product-price');
    const originalPriceEl = document.querySelector('.product-price-original');
    const discountBadge = document.querySelector('.product-discount-badge');
    const durationInfo = document.querySelector('.product-duration-info');
    const totalValueEl = document.querySelector('.product-total-value');

    if (priceEl) {
      priceEl.textContent = utils.formatPrice(state.selectedOption.price);
    }

    if (originalPriceEl) {
      originalPriceEl.textContent = utils.formatPrice(state.selectedOption.originalPrice);
    }

    if (discountBadge) {
      const discount = utils.calculateDiscount(state.selectedOption.originalPrice, state.selectedOption.price);
      if (discount > 0) {
        discountBadge.textContent = `Ahorras ${discount}%`;
        discountBadge.style.display = 'inline-block';
      } else {
        discountBadge.style.display = 'none';
      }
    }

    if (durationInfo) {
      durationInfo.textContent = `Duración del paquete - ${utils.formatPrice(state.selectedOption.price)} Gs. ${state.selectedOption.duration}`;
    }

    // Actualizar el total del producto
    if (totalValueEl) {
      const total = state.selectedOption.price * state.quantity;
      totalValueEl.textContent = utils.formatPrice(total);
    }
  }
};

// ==================== CHECKOUT ====================
const checkout = {
  init() {
    this.initForm();
    this.initPaymentMethods();
  },

  open() {
    const overlay = document.querySelector('.checkout-overlay');
    if (overlay) {
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      this.renderSummary();
    }
  },

  close() {
    const overlay = document.querySelector('.checkout-overlay');
    if (overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  initForm() {
    const form = document.querySelector('.checkout-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (this.validateForm()) {
          this.submitOrder();
        }
      });
    }

    const closeBtn = document.querySelector('.checkout-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }

    const overlay = document.querySelector('.checkout-overlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          this.close();
        }
      });
    }
  },

  initPaymentMethods() {
    const paymentMethods = document.querySelectorAll('input[name="payment"]');
    const cashCities = document.querySelector('.cash-cities');

    paymentMethods.forEach(method => {
      method.addEventListener('change', () => {
        if (cashCities) {
          cashCities.style.display = method.value === 'cash' ? 'block' : 'none';
        }
      });
    });
  },

  validateForm() {
    let isValid = true;
    const name = document.getElementById('name');
    const city = document.getElementById('city');
    const phone = document.getElementById('phone');
    const reference = document.getElementById('reference');

    // Validar nombre
    if (name) {
      const nameValue = name.value.trim();
      const nameWords = nameValue.split(/\s+/).filter(w => w.length > 0);
      if (nameWords.length < 2 || !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nameValue)) {
        name.classList.add('error');
        this.showError(name, 'Ingresa tu nombre y apellido');
        isValid = false;
      } else {
        name.classList.remove('error');
        this.hideError(name);
      }
    }

    // Validar ciudad
    if (city) {
      if (city.value.trim().length < 3) {
        city.classList.add('error');
        this.showError(city, 'Ingresa tu ciudad');
        isValid = false;
      } else {
        city.classList.remove('error');
        this.hideError(city);
      }
    }

    // Validar teléfono
    if (phone) {
      if (!utils.validatePhone(phone.value.trim())) {
        phone.classList.add('error');
        this.showError(phone, 'Ingresa un número válido de Paraguay (09XXXXXXXX)');
        isValid = false;
      } else {
        phone.classList.remove('error');
        this.hideError(phone);
      }
    }

    // Validar referencia
    if (reference) {
      if (reference.value.trim().length < 5) {
        reference.classList.add('error');
        this.showError(reference, 'Ingresa una referencia más detallada');
        isValid = false;
      } else {
        reference.classList.remove('error');
        this.hideError(reference);
      }
    }

    return isValid;
  },

  showError(input, message) {
    let errorEl = input.parentElement.querySelector('.form-error');
    if (!errorEl) {
      errorEl = document.createElement('div');
      errorEl.className = 'form-error';
      input.parentElement.appendChild(errorEl);
    }
    errorEl.textContent = message;
  },

  hideError(input) {
    const errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.remove();
    }
  },

  renderSummary() {
    const container = document.querySelector('.checkout-products');
    if (!container) return;

    if (state.cart.length === 0) {
      container.innerHTML = '<p class="text-muted">No hay productos en el carrito</p>';
      return;
    }

    container.innerHTML = state.cart.map(item => {
      // FIX PROBLEMA 1: USAR DIRECTAMENTE la imagen sin fondo guardada en el carrito
      const imageUrl = item.imageTransparent || item.image;
      
      return `
      <div class="checkout-product">
        <div class="checkout-product-image">
          <img src="${imageUrl}" alt="${item.name}" onerror="this.src='../assets/images/products/${item.productId}-sin-fondo.png'">
        </div>
        <div class="checkout-product-details">
          <div class="checkout-product-name">${item.name}</div>
          <div class="checkout-product-variant">${item.duration}</div>
          <div class="checkout-product-price">${utils.formatPrice(item.price)}</div>
        </div>
        <div class="checkout-quantity">
          <span>x${item.quantity}</span>
        </div>
      </div>
    `}).join('');

    const { subtotal } = cartManager.getTotals();
    const totalEl = document.querySelector('.checkout-total-value');
    if (totalEl) {
      totalEl.textContent = utils.formatPrice(subtotal);
    }
  },

  submitOrder() {
    const name = document.getElementById('name').value.trim();
    const city = document.getElementById('city').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const reference = document.getElementById('reference').value.trim();
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value || 'transferencia';

    const { subtotal } = cartManager.getTotals();

    const productsText = state.cart.map(item => `
• ${item.name} (${item.duration})
  Cantidad: ${item.quantity}
  Precio unitario: ${utils.formatPrice(item.price)}
  Subtotal: ${utils.formatPrice(item.price * item.quantity)}`).join('\n');

    const message = `¡Hola Paraguay Vital! 👋

Quiero realizar el siguiente pedido:

👤 *Nombre:* ${name}
📍 *Ciudad:* ${city}
📱 *Celular:* ${phone}
🏠 *Referencia:* ${reference}

🛒 *Productos:*
${productsText}

💳 *Método de pago:* ${paymentMethod === 'cash' ? 'Efectivo' : 'Transferencia bancaria'}
💰 *TOTAL A PAGAR:* ${utils.formatPrice(subtotal)}

Por favor confirmar disponibilidad. ¡Gracias! 🌿`;

    const waLink = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');

    // Limpiar carrito después de enviar
    cartManager.clear();
    this.close();
  }
};

// ==================== PROTECCIÓN ANTI-INSPECCIÓN (PROBLEMA 4) ====================
const antiInspect = {
  init() {
    // Deshabilitar clic derecho
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      this.showWarning();
      return false;
    });

    // Bloquear teclas de inspección
    document.addEventListener('keydown', (e) => {
      // F12
      if (e.key === 'F12') {
        e.preventDefault();
        this.showWarning();
        return false;
      }

      // Ctrl+Shift+I
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
        e.preventDefault();
        this.showWarning();
        return false;
      }

      // Ctrl+Shift+J
      if (e.ctrlKey && e.shiftKey && (e.key === 'J' || e.key === 'j')) {
        e.preventDefault();
        this.showWarning();
        return false;
      }

      // Ctrl+U (ver código fuente)
      if (e.ctrlKey && (e.key === 'U' || e.key === 'u')) {
        e.preventDefault();
        this.showWarning();
        return false;
      }
    });

    // Detectar apertura de DevTools
    this.detectDevTools();
  },

  showWarning() {
    // Crear modal de advertencia
    const existingModal = document.querySelector('.anti-inspect-modal');
    if (existingModal) return;

    const modal = document.createElement('div');
    modal.className = 'anti-inspect-modal';
    modal.innerHTML = `
      <div class="anti-inspect-overlay"></div>
      <div class="anti-inspect-content">
        <div class="anti-inspect-icon">⚠️</div>
        <h3>Acción no permitida</h3>
        <p>Esta página está protegida. No se permite inspeccionar el código fuente.</p>
        <button onclick="this.closest('.anti-inspect-modal').remove()">Entendido</button>
      </div>
    `;
    document.body.appendChild(modal);

    // Auto-remover después de 3 segundos
    setTimeout(() => {
      if (modal.parentNode) {
        modal.remove();
      }
    }, 3000);
  },

  detectDevTools() {
    // Método de detección de DevTools basado en el tamaño de la ventana
    const threshold = 160;
    const checkDevTools = () => {
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;
      
      if (widthThreshold || heightThreshold) {
        this.showWarning();
      }
    };

    // Verificar periódicamente
    setInterval(checkDevTools, 1000);
  }
};

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar carrito
  cartManager.init();

  // Inicializar UI
  ui.initNavbar();

  // Event listeners para carrito
  const cartBtn = document.querySelector('.cart-btn');
  if (cartBtn) {
    cartBtn.addEventListener('click', ui.openCart);
  }

  const cartClose = document.querySelector('.cart-close');
  if (cartClose) {
    cartClose.addEventListener('click', ui.closeCart);
  }

  const cartOverlay = document.querySelector('.cart-overlay');
  if (cartOverlay) {
    cartOverlay.addEventListener('click', ui.closeCart);
  }

  // Event listener para checkout
  const checkoutBtn = document.querySelector('.cart-btn-checkout');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      ui.closeCart();
      setTimeout(() => checkout.open(), 300);
    });
  }

  // Inicializar página de producto si aplica
  productPage.init();

  // Inicializar checkout si aplica
  checkout.init();

  // FIX PROBLEMA 4: Inicializar protección anti-inspección
  antiInspect.init();

  // Contadores de cantidad en index (FIX PROBLEMA 3: incremento de 1 en 1)
  document.querySelectorAll('.quantity-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.parentElement.querySelector('.quantity-input');
      if (!input) return;

      let value = parseInt(input.value) || 0;
      if (this.textContent === '-') {
        value = Math.max(0, value - 1);
      } else {
        value = value + 1;
      }
      input.value = value;
    });
  });
});

// Exponer funciones globales para eventos inline
window.cartManager = cartManager;
window.ui = ui;
window.checkout = checkout;
