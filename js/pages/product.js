/* ================================================================
   PRODUCT DETAIL PAGE
   ================================================================ */
window.BT = window.BT || {};

window.BT.renderProduct = function(productId) {
  const product = window.BT.data.products.find(p => p.id === parseInt(productId));
  if (!product) {
    document.getElementById('page-content').innerHTML = `
      <div style="text-align:center; padding: 120px var(--space-6);">
        <div style="color: var(--sage); margin-bottom: var(--space-4); display: flex; justify-content: center;">${BT.icons.flower}</div>
        <h2 style="font-family: var(--font-serif); margin-bottom: var(--space-4);">Product Not Found</h2>
        <button class="btn btn-primary" onclick="BT.navigate('shop')">← Back to Shop</button>
      </div>`;
    return;
  }

  const related = window.BT.data.products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const placeholderSVG = {
    bouquet: BT.icons.flowerLg,
    hampers: BT.icons.hamperLg,
    wedding: BT.icons.ringLg,
    occasion: BT.icons.giftLg,
    sweets:   BT.icons.sweetLg,
    workshop: BT.icons.workshopLg,
  };

  const mainImgStyle = product.image
    ? `<img src="${product.image}" alt="${product.name}" id="main-product-img">`
    : `<div class="product-img-placeholder placeholder-${product.placeholder}">${placeholderSVG[product.placeholder] || BT.icons.flowerLg}</div>`;

  const thumbsHTML = product.images && product.images.length > 1
    ? product.images.map((img, i) => `
        <div class="product-thumb ${i === 0 ? 'active' : ''}" onclick="BT.switchProductImage('${img}', this)">
          <img src="${img}" alt="View ${i+1}">
        </div>`).join('')
    : '';

  const html = `
    <div style="padding-top: 72px;">
      <div class="container" style="padding-top: var(--space-8);">
        <div class="breadcrumb" style="justify-content: flex-start; margin-bottom: var(--space-8);">
          <span onclick="BT.navigate('home')" style="cursor:pointer">Home</span>
          <span class="breadcrumb-sep">/</span>
          <span onclick="BT.navigate('shop')" style="cursor:pointer">Shop</span>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-item active">${product.name}</span>
        </div>

        <div class="product-detail-layout">
          <!-- Gallery -->
          <div class="product-gallery fade-left">
            <div class="product-main-image">
              ${mainImgStyle}
            </div>
            ${thumbsHTML ? `<div class="product-thumbnails">${thumbsHTML}</div>` : ''}
          </div>

          <!-- Info -->
          <div class="product-detail-info fade-right">
            <p class="product-detail-category">${product.categoryLabel}</p>
            <h1 class="product-detail-title">${product.name}</h1>

            <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-5);">
              <span class="testimonial-stars" style="font-size: 0.9rem;">★★★★★</span>
              <span style="font-size: var(--text-xs); color: var(--charcoal-soft);">(127 reviews)</span>
            </div>

            <div class="product-detail-price">
              <span class="pkr-label">PKR </span>${product.price.toLocaleString()}
              ${product.originalPrice ? `<span style="text-decoration:line-through; color: var(--charcoal-soft); font-size: var(--text-base); margin-left: var(--space-3);">PKR ${product.originalPrice.toLocaleString()}</span>` : ''}
            </div>

            <p class="product-detail-desc">${product.description}</p>

            ${product.sizes && product.sizes.length > 0 ? `
              <div class="product-option-group">
                <div class="product-option-label">
                  Size / Style
                </div>
                <div class="option-pills">
                  ${product.sizes.map((s, i) => `
                    <div class="option-pill size-pill ${i === 0 ? 'active' : ''}"
                         onclick="document.querySelectorAll('.size-pill').forEach(el => el.classList.remove('active')); this.classList.add('active')"
                         style="cursor:pointer;">
                      ${s}
                    </div>`).join('')}
                </div>
              </div>` : ''}

            ${product.addons && product.addons.length > 0 ? `
              <div class="product-option-group">
                <div class="product-option-label">Add-ons</div>
                <div style="display: flex; flex-direction: column; gap: var(--space-2);">
                  ${product.addons.map(addon => `
                    <label style="display: flex; align-items: center; gap: var(--space-3); font-size: var(--text-sm); color: var(--charcoal-soft); cursor:pointer; padding: var(--space-2) 0;">
                      <input type="checkbox" style="accent-color: var(--sage); width: 16px; height: 16px;">
                      ${addon}
                    </label>`).join('')}
                </div>
              </div>` : ''}

            <div class="product-option-group">
              <div class="product-option-label">Delivery Date</div>
              <input type="date" class="form-input" id="delivery-date" min="${new Date().toISOString().split('T')[0]}" style="max-width: 240px;">
            </div>

            <div class="product-option-group">
              <div class="product-option-label">Personalised Card Message</div>
              <textarea class="form-input form-textarea" placeholder="Write your heartfelt message here... (optional)" style="min-height: 80px; resize: vertical;"></textarea>
            </div>

            <div class="product-option-group">
              <div class="product-option-label">Quantity</div>
              <div class="quantity-control">
                <button class="qty-btn" id="qty-minus" onclick="BT.adjustProductQty(-1)" aria-label="Decrease quantity">−</button>
                <input type="number" class="qty-input" id="product-qty" value="1" min="1" max="99" readonly>
                <button class="qty-btn" id="qty-plus" onclick="BT.adjustProductQty(1)" aria-label="Increase quantity">+</button>
              </div>
            </div>

            <div class="add-to-cart-row">
              <button class="btn btn-primary btn-lg btn-add-cart" id="add-to-cart-btn"
                      onclick="BT.addToCartFromDetail(${product.id})">
                Add to Cart
              </button>
              <button class="btn btn-outline btn-icon btn-lg" style="width: 52px; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center;" title="Add to wishlist"
                      onclick="BT.toggleWishlist(this)" data-loved="0">
                ${BT.icons.heart}
              </button>
            </div>

            <div style="margin-top: var(--space-8); padding-top: var(--space-6); border-top: 1px solid var(--cream-darker);">
              <div style="display: flex; flex-direction: column; gap: var(--space-3);">
                ${[
                  { icon: BT.icons.lightning, text: 'Same-day delivery available in Karachi (order before 2 PM)' },
                  { icon: BT.icons.handRaise, text: 'Handcrafted with fresh ingredients on the day of your order' },
                  { icon: BT.icons.letter, text: 'Free handwritten personalised card with every order' },
                  { icon: BT.icons.recycle, text: 'Eco-friendly packaging — our boxes are recyclable and reusable' },
                ].map(item => `
                  <div style="display: flex; gap: var(--space-3); align-items: flex-start; font-size: var(--text-xs); color: var(--charcoal-soft);">
                    <span style="color: var(--sage); display: inline-flex; margin-top: 2px;">${item.icon}</span><span>${item.text}</span>
                  </div>`).join('')}
              </div>
            </div>
          </div>
        </div>

        ${related.length > 0 ? `
          <div class="section-sm" style="margin-top: var(--space-16); border-top: 1px solid var(--cream-darker); padding-top: var(--space-16);">
            <h2 class="section-title" style="margin-bottom: var(--space-10);">You Might Also Love</h2>
            <div class="product-grid">
              ${related.map((p, i) => window.BT.renderProductCard(p, i)).join('')}
            </div>
          </div>` : ''}
      </div>
    </div>`;

  document.getElementById('page-content').innerHTML = html;
  window._currentProductId = product.id;
  BT.initScrollAnimations();
};

window.BT.adjustProductQty = function(delta) {
  const input = document.getElementById('product-qty');
  if (!input) return;
  const val = parseInt(input.value) + delta;
  if (val >= 1 && val <= 99) input.value = val;
};

window.BT.switchProductImage = function(src, el) {
  const mainImg = document.getElementById('main-product-img');
  if (mainImg) mainImg.src = src;
  document.querySelectorAll('.product-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
};

window.BT.addToCartFromDetail = function(productId) {
  const product = window.BT.data.products.find(p => p.id === productId);
  if (!product) return;
  const qty = parseInt(document.getElementById('product-qty')?.value) || 1;
  BT.addToCart(productId, qty);

  // Button feedback
  const btn = document.getElementById('add-to-cart-btn');
  if (btn) {
    const original = btn.innerHTML;
    btn.innerHTML = '✓ Added to Cart!';
    btn.style.background = 'var(--sage)';
    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
    }, 2000);
  }
};
