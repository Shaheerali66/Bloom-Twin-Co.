/* ================================================================
   SHOP PAGE
   ================================================================ */
window.BT = window.BT || {};

window.BT.shopState = {
  activeCategory: 'all',
  sortBy: 'default',
  searchQuery: '',
};

window.BT.filterByCategory = function(cat) {
  window.BT.shopState.activeCategory = cat;
  window.BT.refreshShopGrid();
  // Update sidebar active state
  document.querySelectorAll('[data-cat-filter]').forEach(el => {
    el.classList.toggle('active', el.dataset.catFilter === cat);
  });
};

window.BT.refreshShopGrid = function() {
  const { activeCategory, sortBy } = window.BT.shopState;
  let products = [...window.BT.data.products];

  if (activeCategory !== 'all') {
    products = products.filter(p => p.category === activeCategory);
  }

  if (sortBy === 'price-asc') products.sort((a,b) => a.price - b.price);
  else if (sortBy === 'price-desc') products.sort((a,b) => b.price - a.price);
  else if (sortBy === 'new') products = products.filter(p => p.badge === 'new').concat(products.filter(p => p.badge !== 'new'));

  const grid = document.getElementById('shop-product-grid');
  const count = document.getElementById('shop-count');
  if (!grid) return;

  count && (count.textContent = `${products.length} product${products.length !== 1 ? 's' : ''}`);

  grid.innerHTML = products.length
    ? products.map((p, i) => window.BT.renderProductCard(p, i)).join('')
    : `<div style="grid-column: 1/-1; text-align: center; padding: var(--space-16) 0; color: var(--charcoal-soft);">
        <div style="color: var(--sage); margin-bottom: var(--space-4); display: flex; justify-content: center;">${BT.icons.flower}</div>
        <p>No products found in this category yet.</p>
       </div>`;

  BT.initScrollAnimations();
};

window.BT.renderShop = function() {
  const categories = [
    { key: 'all', label: 'All Products', icon: '✦' },
    { key: 'bouquets', label: 'Flower Bouquets', icon: '✦' },
    { key: 'hampers', label: 'Gift Hampers & Boxes', icon: '✦' },
    { key: 'wedding', label: 'Wedding & Engagement Trays', icon: '✦' },
    { key: 'occasion', label: 'Occasion Gifts', icon: '✦' },
    { key: 'sweets', label: 'Sweet Trays & Bakery', icon: '✦' },
  ];

  const html = `
    <div class="page-header">
      <div class="container">
        <div class="breadcrumb">
          <span class="breadcrumb-item" onclick="BT.navigate('home')" style="cursor:pointer">Home</span>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-item active">Shop</span>
        </div>
        <h1 class="page-header-title">Our Collection</h1>
        <p class="page-header-sub">Every creation, handmade with intention — find something for every occasion, every feeling.</p>
      </div>
    </div>

    <section class="section-sm">
      <div class="container">
        <div class="shop-layout">

          <!-- Sidebar Filters -->
          <aside class="shop-sidebar">
            <div class="filter-group">
              <div class="filter-group-title">Categories</div>
              ${categories.map(cat => `
                <div class="filter-item ${window.BT.shopState.activeCategory === cat.key ? 'active' : ''}"
                     data-cat-filter="${cat.key}"
                     onclick="BT.filterByCategory('${cat.key}')">
                  <span>${cat.icon}</span>
                  <span>${cat.label}</span>
                </div>
              `).join('')}
            </div>

            <div class="filter-group">
              <div class="filter-group-title">Price Range</div>
              ${[
                { label: 'Under PKR 2,000', key: 'under2k' },
                { label: 'PKR 2,000 – 5,000', key: '2k-5k' },
                { label: 'PKR 5,000 – 10,000', key: '5k-10k' },
                { label: 'Above PKR 10,000', key: 'above10k' },
              ].map(pr => `
                <label class="filter-item">
                  <input type="radio" name="price" value="${pr.key}" style="accent-color: var(--sage)">
                  ${pr.label}
                </label>
              `).join('')}
            </div>

            <div class="filter-group">
              <div class="filter-group-title">Tags</div>
              <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
                ${['Bestseller', 'New Arrival', 'Limited Edition', 'Same-Day', 'Custom'].map(tag => `
                  <span class="filter-pill">${tag}</span>
                `).join('')}
              </div>
            </div>

            <div class="filter-group">
              <div class="filter-group-title">Occasions</div>
              ${['Birthday', 'Anniversary', 'Wedding', 'Baby Shower', 'Corporate', 'Eid / Festive'].map(occ => `
                <label class="filter-item">
                  <input type="checkbox" style="accent-color: var(--sage)"> ${occ}
                </label>
              `).join('')}
            </div>
          </aside>

          <!-- Product Grid -->
          <main>
            <div class="shop-toolbar">
              <span id="shop-count" class="shop-count">${window.BT.data.products.length} products</span>
              <div style="display: flex; align-items: center; gap: var(--space-3);">
                <label for="shop-sort" style="font-size: var(--text-xs); color: var(--charcoal-soft);">Sort by:</label>
                <select class="sort-select" id="shop-sort" onchange="BT.shopState.sortBy = this.value; BT.refreshShopGrid()">
                  <option value="default">Featured</option>
                  <option value="new">New Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div class="product-grid" id="shop-product-grid">
              ${window.BT.data.products.map((p, i) => window.BT.renderProductCard(p, i)).join('')}
            </div>

            <!-- Workshops teaser -->
            <div style="margin-top: var(--space-16); padding: var(--space-10); background: var(--sage-faint); border-radius: var(--radius-xl); text-align: center;">
              <p class="eyebrow">Also available</p>
              <h3 style="font-family: var(--font-serif); font-size: var(--text-2xl); margin-bottom: var(--space-3);">Craft Workshops & Experiences</h3>
              <p style="color: var(--charcoal-soft); max-width: 500px; margin: 0 auto var(--space-6);">Join us in our studio for an afternoon of creativity — flower arranging, hamper styling, candle making, and more.</p>
              <button class="btn btn-sage" onclick="BT.navigate('workshops')">View Upcoming Workshops</button>
            </div>
          </main>

        </div>
      </div>
    </section>`;

  document.getElementById('page-content').innerHTML = html;
  BT.initScrollAnimations();

  // Apply saved category filter
  if (window.BT.shopState.activeCategory !== 'all') {
    BT.refreshShopGrid();
  }
};
