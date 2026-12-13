/**
 * Core Storefront Logic, Shared Header/Footer Components, Cart Drawer & Modals
 * France Cake By Dehiattakandiya — Pure Vanilla JS (Zero Node.js)
 */

(function () {
  const CART_KEY = 'france_cake_dehiattakandiya_cart_v1';
  const PHONE_WHATSAPP = '94771234567'; // Placeholder Dehiattakandiya boutique WhatsApp

  // Format currency in Sri Lankan Rupees
  window.formatLKR = function (amount) {
    return 'Rs. ' + Math.round(amount).toLocaleString('en-US');
  };

  // Cart Persistence
  window.CartStore = {
    getItems() {
      try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
      } catch {
        return [];
      }
    },
    saveItems(items) {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
      this.notify();
    },
    addItem(product, sizeIndex = 1, customNote = '', qty = 1) {
      const items = this.getItems();
      const sizeObj = product.sizes[sizeIndex] || product.sizes[0];
      const unitPrice = Math.round(product.priceLKR * sizeObj.multiplier);
      const key = `${product.id}__${sizeObj.label}__${customNote.trim()}`;

      const existing = items.find((i) => i.key === key);
      if (existing) {
        existing.qty += qty;
      } else {
        items.push({
          key,
          id: product.id,
          name: product.name,
          image: product.image,
          sizeLabel: sizeObj.label,
          customNote: customNote.trim(),
          unitPrice,
          qty
        });
      }
      this.saveItems(items);
      showToast(`Added "${product.name}" to your pastry bag`);
    },
    updateQty(key, delta) {
      let items = this.getItems();
      items = items
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0);
      this.saveItems(items);
    },
    removeItem(key) {
      const items = this.getItems().filter((i) => i.key !== key);
      this.saveItems(items);
    },
    clear() {
      this.saveItems([]);
    },
    getCount() {
      return this.getItems().reduce((sum, i) => sum + i.qty, 0);
    },
    getSubtotal() {
      return this.getItems().reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    },
    notify() {
      renderCartDrawer();
      updateCartBadges();
    }
  };

  // Determine current page for active nav highlight
  function getCurrentPage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path === '' ? 'index.html' : path;
  }

  // Inject Shared Header
  function injectNavbar() {
    const headerHost = document.getElementById('site-header');
    if (!headerHost) return;

    const current = getCurrentPage();
    const links = [
      { href: 'index.html', label: 'Home' },
      { href: 'menu.html', label: 'Menu' },
      { href: 'custom-order.html', label: 'Custom Cakes' },
      { href: 'gallery.html', label: 'Gallery' },
      { href: 'about.html', label: 'Our Story' },
      { href: 'contact.html', label: 'Contact' }
    ];

    const navLinksHTML = links
      .map((link) => {
        const isActive = current === link.href;
        return `<a href="${link.href}" class="relative text-sm tracking-wide transition-colors py-1 ${
          isActive
            ? 'text-gold-600 font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-gold-500'
            : 'text-cocoa-800 hover:text-gold-600 font-medium'
        }">${link.label}</a>`;
      })
      .join('');

    const mobileLinksHTML = links
      .map((link) => {
        const isActive = current === link.href;
        return `<a href="${link.href}" class="block py-3 px-4 rounded-xl text-base font-medium transition ${
          isActive
            ? 'bg-gold-500/15 text-gold-600 font-semibold'
            : 'text-cocoa-900 hover:bg-ivory-200'
        }">${link.label}</a>`;
      })
      .join('');

    headerHost.innerHTML = `
      <!-- Top Announcement Strip -->
      <div class="bg-cocoa-900 text-ivory-100 text-xs py-2 px-4 text-center tracking-wider">
        <span class="text-gold-300 font-medium">PARISIAN ARTISTRY IN DEHIATTAKANDIYA</span>
        <span class="mx-2 opacity-40">|</span>
        <span>Freshly baked daily • Same-day delivery around Dehiattakandiya &amp; Ampara</span>
      </div>

      <!-- Main Navigation -->
      <nav id="main-navbar" class="sticky top-0 z-40 transition-all duration-300 bg-ivory-50/85 backdrop-blur-md border-b border-cocoa-900/5">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-20">
            <!-- Brand Logo -->
            <a href="index.html" class="flex items-center gap-3 group">
              <div class="w-11 h-11 rounded-full bg-cocoa-900 text-gold-300 flex items-center justify-center border border-gold-500/40 shadow-soft group-hover:scale-105 transition-transform">
                <span class="font-display text-xl italic font-semibold">F</span>
              </div>
              <div class="leading-tight">
                <span class="block font-display text-xl sm:text-2xl font-semibold tracking-tight text-cocoa-900">France Cake</span>
                <span class="block text-[10px] uppercase tracking-[0.26em] text-gold-600 font-semibold">By Dehiattakandiya</span>
              </div>
            </a>

            <!-- Desktop Links -->
            <div class="hidden lg:flex items-center gap-8">
              ${navLinksHTML}
            </div>

            <!-- Right Actions -->
            <div class="flex items-center gap-3">
              <a href="custom-order.html" class="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-cocoa-900/15 text-xs font-semibold uppercase tracking-wider text-cocoa-900 hover:border-gold-500 hover:text-gold-600 transition">
                <span>Bespoke Order</span>
              </a>

              <button id="open-cart-btn" type="button" aria-label="Open shopping cart"
                class="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-cocoa-900 text-ivory-100 hover:bg-cocoa-800 transition shadow-soft">
                <svg class="w-4 h-4 text-gold-300" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                </svg>
                <span class="text-xs font-semibold uppercase tracking-wider hidden sm:inline">Bag</span>
                <span class="cart-count-badge min-w-[20px] h-5 px-1.5 rounded-full bg-gold-500 text-cocoa-950 text-[11px] font-bold inline-flex items-center justify-center">0</span>
              </button>

              <!-- Mobile Menu Button -->
              <button id="mobile-menu-btn" type="button" aria-label="Toggle Menu"
                class="lg:hidden p-2.5 rounded-xl border border-cocoa-900/10 text-cocoa-900 hover:bg-ivory-200 transition">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Drawer -->
        <div id="mobile-nav-panel" class="hidden lg:hidden border-t border-cocoa-900/10 bg-ivory-50 px-4 py-4 space-y-1 shadow-lg">
          ${mobileLinksHTML}
          <div class="pt-3 border-t border-cocoa-900/10">
            <a href="custom-order.html" class="block w-full text-center py-3 rounded-xl bg-cocoa-900 text-ivory-100 text-sm font-semibold">
              Design a Custom Cake
            </a>
          </div>
        </div>
      </nav>
    `;

    // Scroll listener for navbar elevation
    const nav = document.getElementById('main-navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 24) {
        nav.classList.add('nav-scrolled');
      } else {
        nav.classList.remove('nav-scrolled');
      }
    });

    // Mobile toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobilePanel = document.getElementById('mobile-nav-panel');
    if (mobileBtn && mobilePanel) {
      mobileBtn.addEventListener('click', () => {
        mobilePanel.classList.toggle('hidden');
      });
    }

    // Cart open button
    const cartBtn = document.getElementById('open-cart-btn');
    if (cartBtn) {
      cartBtn.addEventListener('click', openCartDrawer);
    }
  }

  // Inject Shared Footer
  function injectFooter() {
    const footerHost = document.getElementById('site-footer');
    if (!footerHost) return;

    footerHost.innerHTML = `
      <footer class="bg-cocoa-950 text-ivory-200 pt-20 pb-10 border-t border-gold-500/20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-ivory-100/10">
            <!-- Brand -->
            <div class="space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-gold-500/15 border border-gold-400/40 flex items-center justify-center text-gold-300 font-display italic text-xl">F</div>
                <div>
                  <h3 class="font-display text-2xl text-ivory-50">France Cake</h3>
                  <p class="text-[10px] uppercase tracking-[0.25em] text-gold-400">By Dehiattakandiya</p>
                </div>
              </div>
              <p class="text-sm text-ivory-200/75 leading-relaxed">
                Where classic French patisserie techniques meet warm Sri Lankan hospitality. Hand-crafted celebration cakes, macarons, and wedding tiers baked fresh in Dehiattakandiya.
              </p>
              <div class="flex items-center gap-3 pt-2">
                <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" class="w-9 h-9 rounded-full border border-ivory-100/15 flex items-center justify-center hover:border-gold-400 hover:text-gold-300 transition">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm5.25-2.5a1 1 0 110 2 1 1 0 010-2z"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook" class="w-9 h-9 rounded-full border border-ivory-100/15 flex items-center justify-center hover:border-gold-400 hover:text-gold-300 transition">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13v-1.5c0-.28.22-.5.5-.5z"/></svg>
                </a>
                <a href="https://wa.me/${PHONE_WHATSAPP}" target="_blank" rel="noopener" aria-label="WhatsApp" class="w-9 h-9 rounded-full border border-ivory-100/15 flex items-center justify-center hover:border-gold-400 hover:text-gold-300 transition">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.04 2a9.93 9.93 0 00-8.48 15.17L2 22l4.97-1.52A9.94 9.94 0 1012.04 2zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.36-5.14-4.56-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.16 1.41z"/></svg>
                </a>
              </div>
            </div>

            <!-- Navigation -->
            <div>
              <h4 class="font-display text-lg text-ivory-50 mb-5">Patisserie</h4>
              <ul class="space-y-3 text-sm text-ivory-200/75">
                <li><a href="index.html" class="hover:text-gold-300 transition">Home</a></li>
                <li><a href="menu.html" class="hover:text-gold-300 transition">Signature Cake Menu</a></li>
                <li><a href="custom-order.html" class="hover:text-gold-300 transition">Bespoke Cake Studio</a></li>
                <li><a href="gallery.html" class="hover:text-gold-300 transition">Editorial Gallery</a></li>
                <li><a href="about.html" class="hover:text-gold-300 transition">Our Story &amp; Craft</a></li>
              </ul>
            </div>

            <!-- Visit & Hours -->
            <div>
              <h4 class="font-display text-lg text-ivory-50 mb-5">Visit Our Salon</h4>
              <ul class="space-y-3 text-sm text-ivory-200/75">
                <li>Main Street, Dehiattakandiya<br/>Ampara District, Sri Lanka</li>
                <li><span class="text-gold-300">Open Daily:</span> 8:30 AM – 8:30 PM</li>
                <li><a href="tel:+94771234567" class="hover:text-gold-300 transition">+94 77 123 4567</a></li>
                <li><a href="mailto:bonjour@francecakedehiattakandiya.lk" class="hover:text-gold-300 transition break-all">bonjour@francecakedehiattakandiya.lk</a></li>
              </ul>
            </div>

            <!-- Newsletter -->
            <div>
              <h4 class="font-display text-lg text-ivory-50 mb-5">Sweet Dispatch</h4>
              <p class="text-sm text-ivory-200/75 mb-4">Get seasonal French tart drops &amp; festive Avurudu / Christmas pre-order alerts.</p>
              <form id="footer-newsletter-form" class="space-y-2.5">
                <input type="email" required placeholder="Your email address"
                  class="w-full px-4 py-3 rounded-xl bg-cocoa-900 border border-ivory-100/15 text-sm text-ivory-100 placeholder-ivory-200/40 focus:outline-none focus:border-gold-400" />
                <button type="submit" class="w-full py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-cocoa-950 font-semibold text-xs uppercase tracking-wider transition">
                  Join Tasting List
                </button>
              </form>
            </div>
          </div>

          <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-200/50">
            <p>© <span id="footer-year"></span> France Cake By Dehiattakandiya. All rights reserved.</p>
            <p>Crafted with Parisian precision &amp; Sri Lankan warmth.</p>
          </div>
        </div>
      </footer>
    `;

    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const newsForm = document.getElementById('footer-newsletter-form');
    if (newsForm) {
      newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Merci! You are subscribed to our seasonal patisserie alerts.');
        newsForm.reset();
      });
    }
  }

  // Inject Slide-Over Cart Drawer & Quick-View Modal
  function injectOverlays() {
    if (document.getElementById('cart-drawer-root')) return;

    const container = document.createElement('div');
    container.id = 'cart-drawer-root';
    container.innerHTML = `
      <!-- Cart Backdrop -->
      <div id="cart-backdrop" class="fixed inset-0 z-50 bg-cocoa-950/50 backdrop-blur-sm hidden opacity-0 drawer-backdrop"></div>

      <!-- Cart Slide-Over Panel -->
      <aside id="cart-panel" aria-label="Shopping Bag"
        class="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-ivory-50 shadow-2xl transform translate-x-full drawer-panel flex flex-col">
        <div class="px-6 py-5 border-b border-cocoa-900/10 flex items-center justify-between bg-ivory-100">
          <div>
            <h2 class="font-display text-2xl text-cocoa-900">Your Pastry Bag</h2>
            <p class="text-xs text-cocoa-700/70">France Cake By Dehiattakandiya</p>
          </div>
          <button id="close-cart-btn" type="button" class="p-2 rounded-full hover:bg-ivory-200 text-cocoa-800 transition" aria-label="Close bag">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div id="cart-items-container" class="flex-1 overflow-y-auto px-6 py-5 space-y-4"></div>

        <div id="cart-footer" class="p-6 border-t border-cocoa-900/10 bg-ivory-100 space-y-4">
          <div class="flex items-center justify-between text-sm">
            <span class="text-cocoa-700">Estimated Subtotal</span>
            <span id="cart-subtotal" class="font-display text-2xl font-semibold text-cocoa-900">Rs. 0</span>
          </div>
          <p class="text-xs text-cocoa-700/75">Free gift box &amp; complimentary Dehiattakandiya town pickup included.</p>
          <div class="grid grid-cols-1 gap-2.5">
            <button id="checkout-whatsapp-btn" type="button"
              class="btn-gold w-full py-3.5 rounded-xl bg-cocoa-900 hover:bg-cocoa-800 text-ivory-50 font-semibold text-sm flex items-center justify-center gap-2 shadow-soft">
              <span>Place Order via WhatsApp</span>
              <svg class="w-4 h-4 text-gold-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
              </svg>
            </button>
            <button id="checkout-modal-btn" type="button"
              class="w-full py-3 rounded-xl border border-cocoa-900/20 hover:border-gold-500 text-cocoa-900 font-semibold text-xs uppercase tracking-wider transition">
              Submit Direct Reservation Form
            </button>
          </div>
        </div>
      </aside>

      <!-- Quick View Product Modal -->
      <div id="quickview-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-cocoa-950/60 backdrop-blur-sm">
        <div class="bg-ivory-50 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gold-500/20 grid grid-cols-1 md:grid-cols-2 relative animate-[toastIn_0.25s_ease]">
          <button id="close-quickview-btn" type="button" class="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-ivory-50/90 text-cocoa-900 flex items-center justify-center shadow hover:bg-gold-500 hover:text-white transition" aria-label="Close modal">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
          <div class="bg-ivory-200 aspect-square md:aspect-auto">
            <img id="qv-image" src="" alt="" class="w-full h-full object-cover" />
          </div>
          <div class="p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div class="space-y-3">
              <span id="qv-french-tag" class="text-[11px] uppercase tracking-[0.22em] text-gold-600 font-semibold"></span>
              <h3 id="qv-title" class="font-display text-2xl sm:text-3xl text-cocoa-900 leading-tight"></h3>
              <p id="qv-price" class="font-display text-2xl text-gold-600 font-semibold"></p>
              <p id="qv-desc" class="text-sm text-cocoa-700/85 leading-relaxed"></p>
              <div id="qv-flavors" class="flex flex-wrap gap-1.5 pt-1"></div>
            </div>

            <div class="space-y-4 pt-2 border-t border-cocoa-900/10">
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-cocoa-700 mb-2">Select Weight / Size</label>
                <div id="qv-sizes" class="grid grid-cols-1 gap-2"></div>
              </div>
              <div>
                <label for="qv-note" class="block text-xs font-semibold uppercase tracking-wider text-cocoa-700 mb-1.5">Message on Cake (Optional)</label>
                <input id="qv-note" type="text" maxlength="50" placeholder="e.g., Joyeux Anniversaire Amaya!"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-ivory-100 border border-cocoa-900/15 text-sm focus:outline-none focus:border-gold-500" />
              </div>
              <button id="qv-add-btn" type="button" class="btn-gold w-full py-3.5 rounded-xl bg-cocoa-900 hover:bg-cocoa-800 text-ivory-50 font-semibold text-sm transition shadow-soft">
                Add to Pastry Bag
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Direct Order Confirmation Modal -->
      <div id="order-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-cocoa-950/60 backdrop-blur-sm">
        <div class="bg-ivory-50 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gold-500/20 relative">
          <button id="close-order-modal" type="button" class="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-ivory-200 flex items-center justify-center text-cocoa-800">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
          <span class="text-[11px] uppercase tracking-[0.22em] text-gold-600 font-semibold">Express Reservation</span>
          <h3 class="font-display text-3xl text-cocoa-900 mt-1 mb-2">Confirm Your Cake Order</h3>
          <p class="text-sm text-cocoa-700/80 mb-5">Reserve your freshly baked order for pickup at our Dehiattakandiya salon or local delivery.</p>
          <form id="direct-order-form" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-cocoa-700 mb-1">Your Name</label>
              <input type="text" name="customerName" required placeholder="Kasun Perera" class="w-full px-4 py-2.5 rounded-xl bg-ivory-100 border border-cocoa-900/15 text-sm focus:outline-none focus:border-gold-500" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-cocoa-700 mb-1">Phone / WhatsApp</label>
                <input type="tel" name="customerPhone" required placeholder="077 123 4567" class="w-full px-4 py-2.5 rounded-xl bg-ivory-100 border border-cocoa-900/15 text-sm focus:outline-none focus:border-gold-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-cocoa-700 mb-1">Pickup / Delivery Date</label>
                <input type="date" name="deliveryDate" required class="w-full px-4 py-2.5 rounded-xl bg-ivory-100 border border-cocoa-900/15 text-sm focus:outline-none focus:border-gold-500" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-cocoa-700 mb-1">Delivery Address or Pickup</label>
              <input type="text" name="deliveryType" required placeholder="Salon Pickup or Dehiattakandiya address" class="w-full px-4 py-2.5 rounded-xl bg-ivory-100 border border-cocoa-900/15 text-sm focus:outline-none focus:border-gold-500" />
            </div>
            <button type="submit" class="btn-gold w-full py-3.5 rounded-xl bg-cocoa-900 text-ivory-50 font-semibold text-sm shadow-soft">
              Confirm &amp; Reserve Order
            </button>
          </form>
        </div>
      </div>

      <!-- Toast Container -->
      <div id="toast-container" class="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 max-w-sm pointer-events-none"></div>
    `;
    document.body.appendChild(container);

    // Wire drawer close & backdrop
    document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
    document.getElementById('cart-backdrop').addEventListener('click', closeCartDrawer);

    // Wire QuickView close
    const qvModal = document.getElementById('quickview-modal');
    document.getElementById('close-quickview-btn').addEventListener('click', () => {
      qvModal.classList.add('hidden');
      qvModal.classList.remove('flex');
    });
    qvModal.addEventListener('click', (e) => {
      if (e.target === qvModal) {
        qvModal.classList.add('hidden');
        qvModal.classList.remove('flex');
      }
    });

    // Wire WhatsApp Checkout
    document.getElementById('checkout-whatsapp-btn').addEventListener('click', () => {
      const items = window.CartStore.getItems();
      if (!items.length) {
        showToast('Your pastry bag is empty! Add a cake first.');
        return;
      }
      const lines = items.map(
        (i, idx) =>
          `${idx + 1}. ${i.name} (${i.sizeLabel}) x${i.qty} = ${window.formatLKR(i.unitPrice * i.qty)}${
            i.customNote ? ` [Inscription: "${i.customNote}"]` : ''
          }`
      );
      const total = window.formatLKR(window.CartStore.getSubtotal());
      const message = encodeURIComponent(
        `Bonjour France Cake By Dehiattakandiya! I'd like to place an order:\n\n${lines.join('\n')}\n\nTotal: ${total}\nPlease confirm availability!`
      );
      window.open(`https://wa.me/${PHONE_WHATSAPP}?text=${message}`, '_blank', 'noopener');
    });

    // Wire Direct Reservation Modal
    const orderModal = document.getElementById('order-modal');
    document.getElementById('checkout-modal-btn').addEventListener('click', () => {
      if (!window.CartStore.getItems().length) {
        showToast('Your pastry bag is empty!');
        return;
      }
      closeCartDrawer();
      orderModal.classList.remove('hidden');
      orderModal.classList.add('flex');
    });
    document.getElementById('close-order-modal').addEventListener('click', () => {
      orderModal.classList.add('hidden');
      orderModal.classList.remove('flex');
    });
    document.getElementById('direct-order-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const items = window.CartStore.getItems();
  const total = window.CartStore.getSubtotal();

  let order = {
    customer_name: form.customerName.value,
    phone: form.customerPhone.value,
    cake_name: items.map(i => `${i.name} (${i.sizeLabel}) x${i.qty}`).join(', '),
    order_date: form.deliveryDate.value,
    message: form.deliveryType.value + " | Total: " + total,
    price: total,
    payment_status: "pending"
  };

  await saveOrderToDB(order);
  
  window.CartStore.clear();
  orderModal.classList.add('hidden');
  orderModal.classList.remove('flex');
  form.reset();
  showToast(`Merci ${order.customer_name}! Order එක Database එකට ගියා.`);
  // Payment Page එකට යවනවා
  window.location.href = "payment.html";
});
  }

  window.openCartDrawer = function () {
    const backdrop = document.getElementById('cart-backdrop');
    const panel = document.getElementById('cart-panel');
    renderCartDrawer();
    backdrop.classList.remove('hidden');
    requestAnimationFrame(() => {
      backdrop.classList.remove('opacity-0');
      panel.classList.remove('translate-x-full');
    });
  };

  window.closeCartDrawer = function () {
    const backdrop = document.getElementById('cart-backdrop');
    const panel = document.getElementById('cart-panel');
    backdrop.classList.add('opacity-0');
    panel.classList.add('translate-x-full');
    setTimeout(() => backdrop.classList.add('hidden'), 320);
  };

  function updateCartBadges() {
    const count = window.CartStore.getCount();
    document.querySelectorAll('.cart-count-badge').forEach((el) => {
      el.textContent = count;
    });
  }

  function renderCartDrawer() {
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    if (!container || !subtotalEl) return;

    const items = window.CartStore.getItems();
    subtotalEl.textContent = window.formatLKR(window.CartStore.getSubtotal());

    if (!items.length) {
      container.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
          <div class="w-16 h-16 rounded-full bg-ivory-200 flex items-center justify-center text-gold-600 mb-4">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
          </div>
          <h3 class="font-display text-2xl text-cocoa-900 mb-1">Your Bag is Empty</h3>
          <p class="text-sm text-cocoa-700/75 mb-6">Explore our Parisian gateaux, macarons, and celebration cakes.</p>
          <a href="menu.html" class="px-6 py-3 rounded-full bg-cocoa-900 text-ivory-50 text-xs font-semibold uppercase tracking-wider hover:bg-cocoa-800 transition">
            Browse Cake Menu
          </a>
        </div>
      `;
      return;
    }

    container.innerHTML = items
      .map(
        (item) => `
      <div class="flex gap-4 p-3.5 rounded-2xl bg-ivory-100 border border-cocoa-900/10">
        <img src="${item.image}" alt="${item.name}" class="w-20 h-20 rounded-xl object-cover shrink-0" />
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <h4 class="font-display text-lg text-cocoa-900 leading-snug truncate">${item.name}</h4>
            <button type="button" data-remove-key="${encodeURIComponent(item.key)}" class="text-cocoa-700/50 hover:text-red-600 transition text-xs" aria-label="Remove item">✕</button>
          </div>
          <p class="text-xs text-cocoa-700/75 mt-0.5">${item.sizeLabel}</p>
          ${item.customNote ? `<p class="text-xs text-gold-600 italic mt-0.5 truncate">“${item.customNote}”</p>` : ''}
          <div class="flex items-center justify-between mt-3">
            <div class="inline-flex items-center border border-cocoa-900/15 rounded-full bg-ivory-50">
              <button type="button" data-qty-key="${encodeURIComponent(item.key)}" data-delta="-1" class="w-7 h-7 text-sm font-semibold text-cocoa-800 hover:text-gold-600">−</button>
              <span class="px-2 text-xs font-bold text-cocoa-900">${item.qty}</span>
              <button type="button" data-qty-key="${encodeURIComponent(item.key)}" data-delta="1" class="w-7 h-7 text-sm font-semibold text-cocoa-800 hover:text-gold-600">+</button>
            </div>
            <span class="text-sm font-semibold text-cocoa-900">${window.formatLKR(item.unitPrice * item.qty)}</span>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    container.querySelectorAll('[data-qty-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = decodeURIComponent(btn.dataset.qtyKey);
        const delta = parseInt(btn.dataset.delta, 10);
        window.CartStore.updateQty(key, delta);
      });
    });

    container.querySelectorAll('[data-remove-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = decodeURIComponent(btn.dataset.removeKey);
        window.CartStore.removeItem(key);
      });
    });
  }

  // Open Quick View Modal
  window.openQuickView = function (productId) {
    const product = (window.CAKE_PRODUCTS || []).find((p) => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('quickview-modal');
    document.getElementById('qv-image').src = product.image;
    document.getElementById('qv-image').alt = product.name;
    document.getElementById('qv-french-tag').textContent = product.frenchTag;
    document.getElementById('qv-title').textContent = product.name;
    document.getElementById('qv-desc').textContent = product.description;

    document.getElementById('qv-flavors').innerHTML = product.flavors
      .map((f) => `<span class="px-2.5 py-1 rounded-full bg-ivory-200 text-[11px] font-medium text-cocoa-800">${f}</span>`)
      .join('');

    let selectedSizeIndex = product.sizes.length > 1 ? 1 : 0;
    const priceEl = document.getElementById('qv-price');
    const sizesEl = document.getElementById('qv-sizes');
    const noteEl = document.getElementById('qv-note');
    noteEl.value = '';

    function renderSizes() {
      priceEl.textContent = window.formatLKR(product.priceLKR * product.sizes[selectedSizeIndex].multiplier);
      sizesEl.innerHTML = product.sizes
        .map(
          (s, idx) => `
        <button type="button" data-size-idx="${idx}"
          class="flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-medium transition ${
            idx === selectedSizeIndex
              ? 'bg-cocoa-900 text-ivory-50 border-cocoa-900'
              : 'bg-ivory-100 text-cocoa-800 border-cocoa-900/15 hover:border-gold-500'
          }">
          <span>${s.label}</span>
          <span class="font-semibold">${window.formatLKR(product.priceLKR * s.multiplier)}</span>
        </button>
      `
        )
        .join('');

      sizesEl.querySelectorAll('[data-size-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedSizeIndex = parseInt(btn.dataset.sizeIdx, 10);
          renderSizes();
        });
      });
    }

    renderSizes();

    const addBtn = document.getElementById('qv-add-btn');
    const newAddBtn = addBtn.cloneNode(true);
    addBtn.parentNode.replaceChild(newAddBtn, addBtn);
    newAddBtn.addEventListener('click', () => {
      window.CartStore.addItem(product, selectedSizeIndex, noteEl.value, 1);
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      openCartDrawer();
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  // Reusable Product Card HTML Generator
  window.createProductCardHTML = function (product) {
    const defaultSizeIdx = product.sizes.length > 1 ? 1 : 0;
    const displayPrice = window.formatLKR(product.priceLKR * product.sizes[defaultSizeIdx].multiplier);
    return `
      <article class="cake-card group bg-ivory-50 rounded-3xl overflow-hidden border border-cocoa-900/10 shadow-soft hover:shadow-luxe transition-all duration-300 flex flex-col">
        <div class="relative aspect-[4/3] overflow-hidden bg-ivory-200 cursor-pointer" onclick="openQuickView('${product.id}')">
          <img src="${product.image}" alt="${product.name}" loading="lazy" class="cake-card-img w-full h-full object-cover" />
          ${
            product.badge
              ? `<span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-cocoa-900/85 backdrop-blur text-gold-300 text-[11px] font-semibold uppercase tracking-wider">${product.badge}</span>`
              : ''
          }
          <button type="button" onclick="event.stopPropagation(); openQuickView('${product.id}')"
            class="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 absolute bottom-4 right-4 px-4 py-2 rounded-full bg-ivory-50/95 text-cocoa-900 text-xs font-semibold shadow-md hover:bg-gold-500 hover:text-white">
            Quick View
          </button>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <div class="flex items-center justify-between gap-2 mb-1.5">
              <span class="text-[11px] uppercase tracking-[0.2em] text-gold-600 font-semibold">${product.frenchTag}</span>
              <span class="text-xs text-cocoa-700/75 flex items-center gap-1">
                <span class="text-gold-500">★</span> ${product.rating} (${product.reviews})
              </span>
            </div>
            <h3 class="font-display text-2xl text-cocoa-900 leading-snug mb-2 group-hover:text-gold-600 transition-colors cursor-pointer" onclick="openQuickView('${product.id}')">
              ${product.name}
            </h3>
            <p class="text-sm text-cocoa-700/80 line-clamp-2 leading-relaxed">${product.shortDesc}</p>
          </div>

          <div class="pt-4 border-t border-cocoa-900/10 flex items-center justify-between gap-3">
            <div>
              <span class="block text-[10px] uppercase tracking-wider text-cocoa-700/60">From (${product.sizes[defaultSizeIdx].label.split(' ')[0]})</span>
              <span class="font-display text-xl font-semibold text-cocoa-900">${displayPrice}</span>
            </div>
            <button type="button" onclick="quickAddProduct('${product.id}')"
              class="px-4 py-2.5 rounded-full bg-cocoa-900 hover:bg-gold-500 hover:text-cocoa-950 text-ivory-50 text-xs font-semibold uppercase tracking-wider transition shadow-sm">
              + Add to Bag
            </button>
          </div>
        </div>
      </article>
    `;
  };

  window.quickAddProduct = function (productId) {
    const product = (window.CAKE_PRODUCTS || []).find((p) => p.id === productId);
    if (!product) return;
    const defaultSizeIdx = product.sizes.length > 1 ? 1 : 0;
    window.CartStore.addItem(product, defaultSizeIdx, '', 1);
  };

  // Toast Notifications
  window.showToast = function (message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className =
      'toast-enter pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-cocoa-900 text-ivory-50 text-sm shadow-luxe border border-gold-500/30';
    toast.innerHTML = `
      <span class="w-6 h-6 rounded-full bg-gold-500 text-cocoa-950 flex items-center justify-center text-xs font-bold shrink-0">✓</span>
      <span class="leading-snug">${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  };

  // Scroll Reveal Observer
  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal-up');
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
  }
  // Supabase Connect
// ===== SUPABASE - හරි Code එක =====
const SUPABASE_URL = "https://yvckdsoixosuhvcysibr.supabase.co";
const SUPABASE_KEY = "sb_publishable_x25Fy0s8fFlyFCkj8adGlQ_uLLKKQk0";

async function saveOrderToDB(orderData){
  const res = await fetch(SUPABASE_URL + "/rest/v1/orders", {
    method: "POST",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": "Bearer " + SUPABASE_KEY,
      "Content-Type": "application/json",
      "Prefer": "return=representation"
    },
    body: JSON.stringify(orderData)
  });
  const data = await res.json();
  console.log("Saved Order:", data);
  return data;
}

// Custom Order Page එකේ Form එක
document.getElementById('orderForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  let order = {
    customer_name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    cake_name: document.getElementById('cake').value,
    order_date: document.getElementById('date').value,
    message: document.getElementById('msg').value,
    price: 5000,
    payment_status: "pending"
  };
  await saveOrder(order);
  alert("Order එක ලැබුණා! දැන් Payment එක කරන්න");
  // Payment Page එකට යවනවා
  window.location.href = "payment.html";
});

  // Initialize shared chrome on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => {
    injectNavbar();
    injectFooter();
    injectOverlays();
    updateCartBadges();
    initScrollReveal();
  });
})();
