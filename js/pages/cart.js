/* ================================================================
   CART PAGE
   ================================================================ */
window.BT = window.BT || {};

window.BT.renderCart = function() {
  const cartItems = window.BT.getCart();

  if (cartItems.length === 0) {
    document.getElementById('page-content').innerHTML = `
      <div style="padding-top: 72px;">
        <div class="page-header">
          <div class="container">
            <div class="breadcrumb"><span onclick="BT.navigate('home')" style="cursor:pointer">Home</span><span class="breadcrumb-sep">/</span><span class="breadcrumb-item active">Cart</span></div>
            <h1 class="page-header-title">Your Cart</h1>
          </div>
        </div>
        <div class="container section-sm">
          <div class="cart-empty">
            <div class="cart-empty-icon" style="display:flex; justify-content:center; color:var(--sage); margin-bottom:var(--space-4);">${BT.icons.shoppingBag}</div>
            <h2 class="cart-empty-title">Your cart is empty</h2>
            <p style="color: var(--charcoal-soft); margin-bottom: var(--space-8);">It looks like you haven't added anything yet. Let your loved ones feel seen — browse our handcrafted collection.</p>
            <button class="btn btn-primary btn-lg" onclick="BT.navigate('shop')">Explore Our Collection</button>
          </div>
        </div>
      </div>`;
    return;
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const delivery = subtotal >= 5000 ? 0 : 299;
  const total = subtotal + delivery;

  const html = `
    <div style="padding-top: 72px;">
      <div class="page-header">
        <div class="container">
          <div class="breadcrumb"><span onclick="BT.navigate('home')" style="cursor:pointer">Home</span><span class="breadcrumb-sep">/</span><span class="breadcrumb-item active">Your Cart</span></div>
          <h1 class="page-header-title">Your Cart</h1>
          <p class="page-header-sub">${cartItems.length} item${cartItems.length !== 1 ? 's' : ''} in your basket</p>
        </div>
      </div>

      <section class="section-sm">
        <div class="container">
          <div class="cart-layout">

            <!-- Cart Items -->
            <div class="cart-items-section">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-5); padding-bottom: var(--space-4); border-bottom: 1px solid var(--cream-darker);">
                <h2 style="font-family: var(--font-serif); font-size: var(--text-xl);">Cart Items</h2>
                <button style="font-size: var(--text-xs); color: var(--charcoal-soft); text-decoration: underline; cursor: pointer;" onclick="BT.clearCart(); BT.renderCart();">Remove all</button>
              </div>

              <div id="cart-items-list">
                ${cartItems.map(item => BT.renderCartItem(item)).join('')}
              </div>

              <div style="margin-top: var(--space-8);">
                <button class="btn btn-outline" onclick="BT.navigate('shop')">← Continue Shopping</button>
              </div>
            </div>

            <!-- Order Summary -->
            <div>
              <div class="cart-summary">
                <h3 class="cart-summary-title">Order Summary</h3>

                <div class="summary-row">
                  <span>Subtotal</span>
                  <span>PKR ${subtotal.toLocaleString()}</span>
                </div>
                <div class="summary-row">
                  <span>Delivery</span>
                  <span>${delivery === 0 ? '<span style="color: var(--sage);">Free</span>' : 'PKR ' + delivery}</span>
                </div>
                ${delivery > 0 ? `<p style="font-size: var(--text-xs); color: var(--sage); margin-bottom: var(--space-3);">Add PKR ${(5000 - subtotal).toLocaleString()} more for free delivery!</p>` : ''}

                <div class="promo-input-row">
                  <input type="text" class="promo-input" placeholder="Promo code" id="promo-code" aria-label="Promo code">
                  <button class="btn btn-outline btn-sm" onclick="BT.applyPromo()">Apply</button>
                </div>

                <div class="summary-row total">
                  <span>Total (PKR)</span>
                  <span id="cart-total-display">PKR ${total.toLocaleString()}</span>
                </div>

                <button class="btn btn-primary btn-lg" style="width: 100%; margin-top: var(--space-6);"
                        onclick="BT.navigate('checkout')">
                  Proceed to Checkout →
                </button>

                <div style="margin-top: var(--space-5); text-align: center;">
                  <p style="font-size: var(--text-xs); color: var(--charcoal-soft);">Secure checkout &nbsp;·&nbsp; Multiple payment options</p>
                </div>

                <div style="margin-top: var(--space-5); padding-top: var(--space-5); border-top: 1px solid var(--cream-darker);">
                  <p style="font-size: var(--text-xs); font-weight: 600; color: var(--charcoal); margin-bottom: var(--space-2);">We accept:</p>
                  <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;">
                    ${['Cash on Delivery', 'Debit/Credit Card', 'JazzCash', 'Bank Transfer'].map(pm => `
                      <span style="font-size: 0.65rem; padding: 3px 8px; border-radius: 4px; background: var(--cream-dark); color: var(--charcoal-soft);">${pm}</span>`).join('')}
                  </div>
                </div>
              </div>

              <!-- Trust Badges -->
              <div style="margin-top: var(--space-5); padding: var(--space-5); background: var(--sage-faint); border-radius: var(--radius-lg); text-align: center;">
                ${[
                  { icon: BT.icons.flowerSm, text: 'Fresh flowers, guaranteed' },
                  { icon: BT.icons.handRaise, text: 'Handcrafted with love' },
                  { icon: BT.icons.letter, text: 'Free personalised card' },
                ].map(item => `
                  <div style="font-size: var(--text-xs); color: var(--sage-dark); margin-bottom: var(--space-2); display: flex; align-items: center; justify-content: center; gap: 6px;">
                    <span style="display:inline-flex; color: var(--sage);">${item.icon}</span> <span>${item.text}</span>
                  </div>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>`;

  document.getElementById('page-content').innerHTML = html;
  BT.initScrollAnimations();
};

window.BT.renderCartItem = function(item) {
  const placeholderSVG = {
    bouquet: BT.icons.flowerLg,
    hampers: BT.icons.hamperLg,
    wedding: BT.icons.ringLg,
    occasion: BT.icons.giftLg,
    sweets:   BT.icons.sweetLg,
    workshop: BT.icons.workshopLg,
  };
  const imgHTML = item.image
    ? `<img src="${item.image}" alt="${item.name}">`
    : `<div class="product-img-placeholder placeholder-${item.placeholder}" style="font-size: 2rem; display: flex; align-items: center; justify-content: center;">${placeholderSVG[item.placeholder] || BT.icons.flowerLg}</div>`;

  return `
    <div class="cart-item" id="cart-item-${item.id}">
      <div class="cart-item-image">${imgHTML}</div>
      <div class="cart-item-info">
        <h4 class="cart-item-name">${item.name}</h4>
        <p class="cart-item-meta">${item.categoryLabel}</p>
        <p class="cart-item-price">PKR ${(item.price * item.qty).toLocaleString()}</p>
        <p style="font-size: var(--text-xs); color: var(--charcoal-soft);">PKR ${item.price.toLocaleString()} each</p>
      </div>
      <div class="cart-item-controls">
        <div class="quantity-control">
          <button class="qty-btn" onclick="BT.updateCartQty(${item.id}, ${item.qty - 1})" aria-label="Decrease">−</button>
          <input type="number" class="qty-input" value="${item.qty}" min="1" max="99"
                 onchange="BT.updateCartQty(${item.id}, parseInt(this.value))">
          <button class="qty-btn" onclick="BT.updateCartQty(${item.id}, ${item.qty + 1})" aria-label="Increase">+</button>
        </div>
        <button class="cart-item-remove" onclick="BT.removeFromCart(${item.id})">Remove</button>
      </div>
    </div>`;
};

window.BT.updateCartItemDisplay = function() {
  // Re-render cart if on cart page
  if (window.BT.currentPage === 'cart') {
    window.BT.renderCart();
  }
};

window.BT.applyPromo = function() {
  const code = document.getElementById('promo-code')?.value?.trim().toUpperCase();
  if (!code) return;
  if (code === 'BLOOM10') {
    BT.showToast('Promo applied! 10% discount added.', 'success');
  } else if (code === 'TWINE15') {
    BT.showToast('Promo applied! 15% discount added.', 'success');
  } else {
    BT.showToast('This promo code is not valid or has expired.', 'error');
  }
};
