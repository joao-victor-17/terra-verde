// Gerenciamento da sacola de compras em JavaScript puro com persistência em localStorage
(function () {
  const STORAGE_KEY = 'terraverde_cart_v1';
  const FREE_SHIPPING_THRESHOLD = 350;
  const SHIPPING_COST = 24.9;

  let items = [];
  let orderCompleted = false;

  function loadCart() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      items = saved ? JSON.parse(saved) : [];
    } catch {
      items = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignora erro de armazenamento
    }
  }

  function getSummary() {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    return {
      totalItems,
      subtotal,
      shipping,
      total: subtotal + shipping,
      remainingForFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
    };
  }

  function ensureDrawerMarkup() {
    if (document.getElementById('cart-backdrop')) return;

    const wrapper = document.createElement('div');
    wrapper.id = 'cart-backdrop';
    wrapper.className = 'cart-backdrop';
    wrapper.setAttribute('role', 'dialog');
    wrapper.setAttribute('aria-modal', 'true');
    wrapper.setAttribute('aria-label', 'Sacola de compras');
    wrapper.innerHTML = `
      <div class="cart-drawer">
        <div class="cart-header">
          <h3 id="cart-title">Sua Sacola (0)</h3>
          <button type="button" id="cart-close-btn" class="cart-close" aria-label="Fechar sacola">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          </button>
        </div>
        <div id="cart-shipping-bar" class="cart-shipping-bar"></div>
        <div id="cart-items-container" class="cart-items"></div>
        <div id="cart-footer" class="cart-footer"></div>
      </div>
    `;
    document.body.appendChild(wrapper);

    wrapper.addEventListener('click', (event) => {
      if (event.target === wrapper) closeCart();
    });

    document.getElementById('cart-close-btn').addEventListener('click', closeCart);
  }

  function renderCart() {
    ensureDrawerMarkup();
    const summary = getSummary();

    document.querySelectorAll('[data-cart-count]').forEach((badge) => {
      badge.textContent = String(summary.totalItems);
    });

    const titleEl = document.getElementById('cart-title');
    const shippingBarEl = document.getElementById('cart-shipping-bar');
    const itemsEl = document.getElementById('cart-items-container');
    const footerEl = document.getElementById('cart-footer');

    if (!titleEl || !shippingBarEl || !itemsEl || !footerEl) return;

    titleEl.textContent = `Sua Sacola (${summary.totalItems})`;

    if (summary.subtotal === 0) {
      shippingBarEl.textContent = 'Frete grátis em pedidos acima de R$ 350,00.';
    } else if (summary.remainingForFreeShipping > 0) {
      shippingBarEl.textContent = `Faltam ${window.formatBRL(summary.remainingForFreeShipping)} para você ganhar frete grátis.`;
    } else {
      shippingBarEl.textContent = 'Você desbloqueou frete grátis com entrega rastreada!';
    }

    if (orderCompleted) {
      itemsEl.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem;">
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="var(--green-700)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-inline: auto;">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <path d="m9 11 3 3L22 4"></path>
          </svg>
          <h4 style="margin-top: 1rem; font-size: 1.3rem;">Pedido Registrado!</h4>
          <p style="color: var(--text-muted); font-size: 0.92rem;">
            Obrigado por escolher a TerraVerde. Você receberá os laudos COA e o código de rastreamento no seu e-mail.
          </p>
        </div>
      `;
      footerEl.style.display = 'none';
      return;
    }

    if (items.length === 0) {
      itemsEl.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="margin-inline: auto; opacity: 0.45;">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
            <path d="M3 6h18"></path>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <p style="margin-top: 0.9rem;">Sua sacola está vazia no momento.</p>
        </div>
      `;
      footerEl.style.display = 'none';
      return;
    }

    itemsEl.innerHTML = items
      .map(
        (item) => `
          <div class="cart-item">
            <img src="${window.escapeHtml(item.image)}" alt="${window.escapeHtml(item.name)}" />
            <div class="cart-item-info">
              <div style="display: flex; justify-content: space-between; gap: 0.5rem;">
                <h4>${window.escapeHtml(item.name)}</h4>
                <button
                  type="button"
                  class="cart-remove-btn"
                  data-cart-remove="${window.escapeHtml(item.key)}"
                  aria-label="Remover ${window.escapeHtml(item.name)}"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 6h18"></path>
                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <span class="cart-item-variant">${window.escapeHtml(item.variantLabel)}</span>
              <div class="cart-item-row">
                <div class="cart-qty">
                  <button type="button" data-cart-dec="${window.escapeHtml(item.key)}" aria-label="Diminuir quantidade">-</button>
                  <span>${item.quantity}</span>
                  <button type="button" data-cart-inc="${window.escapeHtml(item.key)}" aria-label="Aumentar quantidade">+</button>
                </div>
                <strong style="color: var(--green-900);">${window.formatBRL(item.price * item.quantity)}</strong>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    footerEl.style.display = 'grid';
    footerEl.innerHTML = `
      <div class="cart-line">
        <span>Subtotal</span>
        <span>${window.formatBRL(summary.subtotal)}</span>
      </div>
      <div class="cart-line">
        <span>Frete</span>
        <span>${summary.shipping === 0 ? 'Grátis' : window.formatBRL(summary.shipping)}</span>
      </div>
      <div class="cart-total">
        <span>Total</span>
        <span>${window.formatBRL(summary.total)}</span>
      </div>
      <button type="button" id="cart-checkout-btn" class="btn btn-primary">Finalizar Pedido</button>
    `;

    itemsEl.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => updateQuantity(btn.getAttribute('data-cart-dec'), -1));
    });
    itemsEl.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => updateQuantity(btn.getAttribute('data-cart-inc'), 1));
    });
    itemsEl.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => removeItem(btn.getAttribute('data-cart-remove')));
    });

    const checkoutBtn = document.getElementById('cart-checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        orderCompleted = true;
        items = [];
        saveCart();
        renderCart();
        setTimeout(() => {
          orderCompleted = false;
          closeCart();
          renderCart();
        }, 3000);
      });
    }
  }

  function openCart() {
    ensureDrawerMarkup();
    document.getElementById('cart-backdrop').classList.add('open');
  }

  function closeCart() {
    const backdrop = document.getElementById('cart-backdrop');
    if (backdrop) backdrop.classList.remove('open');
  }

  function addItem(product, variant, quantity = 1) {
    orderCompleted = false;
    const key = `${product.id}__${variant.label}`;
    const existing = items.find((item) => item.key === key);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({
        key,
        productId: product.id,
        slug: product.slug,
        name: product.shortName || product.name,
        category: product.category,
        image: product.image,
        variantLabel: variant.label,
        price: variant.price,
        quantity,
      });
    }
    saveCart();
    renderCart();
    openCart();
  }

  function updateQuantity(key, delta) {
    items = items
      .map((item) => (item.key === key ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item))
      .filter((item) => item.quantity > 0);
    saveCart();
    renderCart();
  }

  function removeItem(key) {
    items = items.filter((item) => item.key !== key);
    saveCart();
    renderCart();
  }

  loadCart();

  window.TerraVerdeCart = {
    init: renderCart,
    open: openCart,
    close: closeCart,
    addItem,
  };
})();
