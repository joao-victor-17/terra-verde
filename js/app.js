// Lógica das páginas HTML (Home, Listagem de Produtos e Detalhes do Produto)
(function () {
  function initNavigationAndQuickAdd() {
    window.TerraVerdeCart.init();

    const cartTrigger = document.getElementById('cart-trigger');
    if (cartTrigger) {
      cartTrigger.addEventListener('click', () => window.TerraVerdeCart.open());
    }

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
      });
    }

    // Delegação global para botões "Adicionar" nos cards de produtos
    document.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-quick-add]');
      if (!btn) return;
      const productId = btn.getAttribute('data-quick-add');
      const product = window.TERRAVERDE_PRODUCTS.find((p) => p.id === productId);
      if (product) {
        window.TerraVerdeCart.addItem(product, product.variants[0], 1);
      }
    });
  }

  function initHomePage() {
    const grid = document.getElementById('featured-products-grid');
    if (!grid) return;

    const featured = window.TERRAVERDE_PRODUCTS.filter((p) => p.featured);
    grid.innerHTML = featured.map(window.createProductCardHTML).join('');
  }

  function initProductsPage() {
    const grid = document.getElementById('catalog-products-grid');
    if (!grid) return;

    const pillsContainer = document.getElementById('category-filter-pills');
    const searchInput = document.getElementById('catalog-search');
    const sortSelect = document.getElementById('catalog-sort');
    const countEl = document.getElementById('catalog-results-count');

    const params = new URLSearchParams(window.location.search);
    const urlCat = params.get('categoria') || 'Todos';
    let selectedCategory = window.TERRAVERDE_CATEGORIES.includes(urlCat) ? urlCat : 'Todos';
    let searchQuery = '';
    let sortBy = 'featured';

    function renderFilterPills() {
      pillsContainer.innerHTML = window.TERRAVERDE_CATEGORIES.map(
        (cat) => `
          <button
            type="button"
            role="tab"
            aria-selected="${selectedCategory === cat}"
            class="filter-pill ${selectedCategory === cat ? 'active' : ''}"
            data-category="${window.escapeHtml(cat)}"
          >
            ${window.escapeHtml(cat)}
          </button>
        `
      ).join('');

      pillsContainer.querySelectorAll('[data-category]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedCategory = btn.getAttribute('data-category');
          const nextParams = new URLSearchParams(window.location.search);
          if (selectedCategory === 'Todos') {
            nextParams.delete('categoria');
          } else {
            nextParams.set('categoria', selectedCategory);
          }
          const qs = nextParams.toString();
          const newUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
          window.history.replaceState({}, '', newUrl);
          renderFilterPills();
          renderProducts();
        });
      });
    }

    function renderProducts() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = window.TERRAVERDE_PRODUCTS.filter((product) => {
        const catMatch = selectedCategory === 'Todos' || product.category === selectedCategory;
        const textMatch =
          !q ||
          product.name.toLowerCase().includes(q) ||
          product.shortDescription.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.terpenes.some((t) => t.toLowerCase().includes(q));
        return catMatch && textMatch;
      });

      const sorted = [...filtered];
      if (sortBy === 'price-asc') {
        sorted.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        sorted.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'name-asc') {
        sorted.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
      } else {
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      }

      const suffix = selectedCategory !== 'Todos' ? ` em ${selectedCategory}` : '';
      const label = sorted.length === 1 ? 'produto' : 'produtos';
      countEl.innerHTML = `Exibindo <strong>${sorted.length}</strong> ${label}${window.escapeHtml(suffix)}.`;

      if (sorted.length === 0) {
        grid.className = '';
        grid.innerHTML = `
          <div class="empty-state">
            <h3>Nenhum produto encontrado</h3>
            <p style="color: var(--text-muted);">
              Tente limpar os filtros ou buscar por outro termo como &ldquo;Flor&rdquo; ou &ldquo;CBD&rdquo;.
            </p>
            <button type="button" id="clear-filters-btn" class="btn btn-primary">Limpar Filtros</button>
          </div>
        `;
        const clearBtn = document.getElementById('clear-filters-btn');
        if (clearBtn) {
          clearBtn.addEventListener('click', () => {
            searchQuery = '';
            searchInput.value = '';
            selectedCategory = 'Todos';
            window.history.replaceState({}, '', window.location.pathname);
            renderFilterPills();
            renderProducts();
          });
        }
        return;
      }

      grid.className = 'products-grid';
      grid.innerHTML = sorted.map(window.createProductCardHTML).join('');
    }

    searchInput.addEventListener('input', (event) => {
      searchQuery = event.target.value;
      renderProducts();
    });

    sortSelect.addEventListener('change', (event) => {
      sortBy = event.target.value;
      renderProducts();
    });

    renderFilterPills();
    renderProducts();
  }

  function initProductDetailPage() {
    const detailContainer = document.getElementById('product-detail-container');
    if (!detailContainer) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug') || window.TERRAVERDE_PRODUCTS[0].slug;
    const product = window.TERRAVERDE_PRODUCTS.find((item) => item.slug === slug);

    if (!product) {
      detailContainer.innerHTML = `
        <div style="text-align: center; padding: 4rem 1rem;">
          <h1>Produto não encontrado</h1>
          <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
            O item solicitado não está disponível ou foi movido.
          </p>
          <a href="produtos.html" class="btn btn-primary">Voltar para a listagem</a>
        </div>
      `;
      return;
    }

    document.title = `${product.shortName} — TerraVerde Botânica`;

    let selectedVariantIdx = 0;
    let quantity = 1;
    let activeImage = product.image;

    const breadcrumbCat = document.getElementById('breadcrumb-category');
    const breadcrumbName = document.getElementById('breadcrumb-name');
    if (breadcrumbCat) {
      breadcrumbCat.textContent = product.category;
      breadcrumbCat.href = `produtos.html?categoria=${encodeURIComponent(product.category)}`;
    }
    if (breadcrumbName) {
      breadcrumbName.textContent = product.shortName;
    }

    function renderDetail() {
      const activeVariant = product.variants[selectedVariantIdx] || product.variants[0];
      const oldPriceHTML =
        product.originalPrice && selectedVariantIdx === 0
          ? `<span class="detail-price-old">${window.formatBRL(product.originalPrice)}</span>`
          : '';

      const thumbsHTML =
        product.gallery && product.gallery.length > 1
          ? `
            <div class="detail-thumbs">
              ${product.gallery
                .map(
                  (imgUrl, idx) => `
                    <button
                      type="button"
                      class="thumb-btn ${activeImage === imgUrl ? 'active' : ''}"
                      data-thumb-img="${window.escapeHtml(imgUrl)}"
                      aria-label="Visualizar imagem ${idx + 1}"
                    >
                      <img src="${window.escapeHtml(imgUrl)}" alt="${window.escapeHtml(product.shortName)} miniatura ${idx + 1}" />
                    </button>
                  `
                )
                .join('')}
            </div>
          `
          : '';

      const variantsHTML = product.variants
        .map(
          (variant, index) => `
            <button
              type="button"
              class="variant-btn ${selectedVariantIdx === index ? 'active' : ''}"
              data-variant-idx="${index}"
            >
              ${window.escapeHtml(variant.label)} — ${window.formatBRL(variant.price)}
            </button>
          `
        )
        .join('');

      const terpenesHTML = product.terpenes
        .map(
          (terpene) => `
            <span class="terpene-chip">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
              </svg>
              ${window.escapeHtml(terpene)}
            </span>
          `
        )
        .join('');

      detailContainer.innerHTML = `
        <div class="detail-gallery">
          <div class="detail-main-img">
            <img src="${window.escapeHtml(activeImage)}" alt="${window.escapeHtml(product.name)}" />
          </div>
          ${thumbsHTML}
        </div>

        <div class="detail-info">
          <div class="detail-meta-row">
            <span class="detail-cat-pill">${window.escapeHtml(product.category)}</span>
            <span class="detail-coa-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M10 2v7.31"></path>
                <path d="M14 9.3V1.99"></path>
                <path d="M8.5 2h7"></path>
                <path d="M14 9.3a6.5 6.5 0 1 1-4 0"></path>
              </svg>
              ${window.escapeHtml(product.batch)}
            </span>
          </div>

          <h1 class="detail-title">${window.escapeHtml(product.name)}</h1>

          <p style="margin: 0 0 0.5rem; color: var(--text-muted); font-size: 0.96rem;">
            ${window.escapeHtml(product.shortDescription)}
          </p>

          <div class="detail-price-box">
            <div>
              ${oldPriceHTML}
              <span class="detail-price-current">${window.formatBRL(activeVariant.price)}</span>
            </div>
            <span class="detail-installment">
              ou 3x de ${window.formatBRL(activeVariant.price / 3)} sem juros
            </span>
          </div>

          <div class="cannabinoid-grid">
            <div class="cannabinoid-card">
              <span>CBD</span>
              <strong>${window.escapeHtml(product.cannabinoids.cbd)}</strong>
            </div>
            <div class="cannabinoid-card">
              <span>THC Legal</span>
              <strong>${window.escapeHtml(product.cannabinoids.thc)}</strong>
            </div>
            <div class="cannabinoid-card">
              <span>CBG / Perfil</span>
              <strong>${window.escapeHtml(product.cannabinoids.cbg)}</strong>
            </div>
          </div>

          <div class="variant-group">
            <span class="variant-label">Selecione a apresentação:</span>
            <div class="variant-options">
              ${variantsHTML}
            </div>
          </div>

          <div class="purchase-row">
            <div class="qty-control" aria-label="Quantidade">
              <button type="button" id="detail-qty-dec" aria-label="Diminuir quantidade">-</button>
              <span id="detail-qty-value">${quantity}</span>
              <button type="button" id="detail-qty-inc" aria-label="Aumentar quantidade">+</button>
            </div>

            <button
              type="button"
              id="detail-add-to-cart"
              class="btn btn-primary"
              style="flex: 1; min-width: 220px;"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                <path d="M3 6h18"></path>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              Adicionar à Sacola · ${window.formatBRL(activeVariant.price * quantity)}
            </button>
          </div>

          <div class="detail-trust-row">
            <span class="detail-trust-item">✓ Produto Legalizado (+18)</span>
            <span class="detail-trust-item">✓ ${window.escapeHtml(product.origin)}</span>
          </div>

          <div class="detail-tabs">
            <div class="detail-spec-block">
              <h4>Sobre este produto</h4>
              <p>${window.escapeHtml(product.description)}</p>
            </div>

            <div class="detail-spec-block">
              <h4>Aroma &amp; Terpenos Dominantes</h4>
              <p>${window.escapeHtml(product.aroma)}</p>
              <div class="terpene-list">
                ${terpenesHTML}
              </div>
            </div>

            <div class="detail-spec-block">
              <h4>Orientações de Uso &amp; Armazenamento</h4>
              <p>${window.escapeHtml(product.usage)}</p>
            </div>
          </div>
        </div>
      `;

      detailContainer.querySelectorAll('[data-thumb-img]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeImage = btn.getAttribute('data-thumb-img');
          renderDetail();
        });
      });

      detailContainer.querySelectorAll('[data-variant-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedVariantIdx = Number(btn.getAttribute('data-variant-idx'));
          renderDetail();
        });
      });

      document.getElementById('detail-qty-dec').addEventListener('click', () => {
        quantity = Math.max(1, quantity - 1);
        renderDetail();
      });

      document.getElementById('detail-qty-inc').addEventListener('click', () => {
        quantity += 1;
        renderDetail();
      });

      document.getElementById('detail-add-to-cart').addEventListener('click', () => {
        window.TerraVerdeCart.addItem(product, activeVariant, quantity);
      });
    }

    renderDetail();

    const relatedGrid = document.getElementById('related-products-grid');
    if (relatedGrid) {
      const related = window.TERRAVERDE_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = related.map(window.createProductCardHTML).join('');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavigationAndQuickAdd();
    initHomePage();
    initProductsPage();
    initProductDetailPage();
  });
})();
