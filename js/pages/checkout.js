/* ================================================================
   CHECKOUT PAGE
   ================================================================ */
window.BT = window.BT || {};

window.BT.renderCheckout = function() {
  const cartItems = window.BT.getCart();

  if (cartItems.length === 0) {
    BT.navigate('cart');
    return;
  }

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = subtotal >= 5000 ? 0 : 299;
  const total = subtotal + delivery;

  const html = `
    <div style="padding-top: 72px;">
      <div class="page-header">
        <div class="container">
          <h1 class="page-header-title">Checkout</h1>
          <p class="page-header-sub">Almost there — let us make your gift journey beautiful from start to finish.</p>
        </div>
      </div>

      <section class="section-sm">
        <div class="container">

          <!-- Checkout Steps Indicator -->
          <div class="checkout-steps" style="max-width: 500px; margin: 0 auto var(--space-12);">
            <div class="checkout-step active">
              <div class="step-num">1</div>
              <span>Details</span>
            </div>
            <div class="step-divider"></div>
            <div class="checkout-step">
              <div class="step-num">2</div>
              <span>Payment</span>
            </div>
            <div class="step-divider"></div>
            <div class="checkout-step">
              <div class="step-num">3</div>
              <span>Confirm</span>
            </div>
          </div>

          <div class="checkout-layout">

            <!-- Form -->
            <div>
              <form id="checkout-form" onsubmit="BT.placeOrder(event)" novalidate>

                <!-- Recipient Info -->
                <div class="form-section">
                  <h3 class="form-section-title">Recipient Information</h3>
                  <div class="form-row">
                    <div class="form-group">
                      <label class="form-label" for="fname">First Name *</label>
                      <input type="text" class="form-input" id="fname" placeholder="Aisha" required>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="lname">Last Name *</label>
                      <input type="text" class="form-input" id="lname" placeholder="Farhan" required>
                    </div>
                  </div>
                  <div class="form-row">
                    <div class="form-group">
                      <label class="form-label" for="phone">Phone Number *</label>
                      <input type="tel" class="form-input" id="phone" placeholder="+92 300 0000000" required>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="email">Email Address</label>
                      <input type="email" class="form-input" id="email" placeholder="aisha@email.com">
                    </div>
                  </div>
                </div>

                <!-- Delivery Details -->
                <div class="form-section">
                  <h3 class="form-section-title">Delivery Details</h3>
                  <div class="form-group">
                    <label class="form-label" for="address">Delivery Address *</label>
                    <input type="text" class="form-input" id="address" placeholder="House / Flat Number & Street" required>
                  </div>
                  <div class="form-row">
                    <div class="form-group">
                      <label class="form-label" for="area">Area / Neighbourhood *</label>
                      <input type="text" class="form-input" id="area" placeholder="DHA Phase 6, Karachi" required>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="city">City *</label>
                      <select class="form-select" id="city" required>
                        <option value="">Select city</option>
                        <option selected>Karachi</option>
                        <option>Lahore</option>
                        <option>Islamabad</option>
                        <option>Rawalpindi</option>
                      </select>
                    </div>
                  </div>
                  <div class="form-row">
                    <div class="form-group">
                      <label class="form-label" for="delivery-date">Delivery Date *</label>
                      <input type="date" class="form-input" id="checkout-delivery-date"
                             min="${new Date().toISOString().split('T')[0]}" required>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="delivery-time">Preferred Time Slot *</label>
                      <select class="form-select" id="delivery-time" required>
                        <option value="">Select time slot</option>
                        <option>Morning — 9:00 AM to 12:00 PM</option>
                        <option>Afternoon — 12:00 PM to 3:00 PM</option>
                        <option>Evening — 3:00 PM to 6:00 PM</option>
                        <option>Night — 6:00 PM to 9:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="delivery-notes">Special Delivery Instructions</label>
                    <textarea class="form-input form-textarea" id="delivery-notes" placeholder="Ring the bell twice, leave at the gate, surprise delivery — any special notes for our rider..."></textarea>
                  </div>
                </div>

                <!-- Gift Message -->
                <div class="form-section">
                  <h3 class="form-section-title">Gift Message</h3>
                  <p style="font-size: var(--text-sm); color: var(--charcoal-soft); margin-bottom: var(--space-4);">We'll write your personal message in our signature calligraphy hand — on beautiful cream card stock, at no extra charge.</p>
                  <div class="form-group">
                    <label class="form-label" for="gift-msg">Your Message</label>
                    <textarea class="form-input form-textarea" id="gift-msg" placeholder="E.g., 'To my dearest Hira — may every petal remind you how deeply you are loved. Always yours.'" style="min-height: 100px;"></textarea>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="sender-name">From (Sender's Name)</label>
                    <input type="text" class="form-input" id="sender-name" placeholder="With love, Sara">
                  </div>
                </div>

                <!-- Payment Method -->
                <div class="form-section">
                  <h3 class="form-section-title">Payment Method</h3>

                  ${[
                    { id: 'cod', icon: BT.icons.cash, name: 'Cash on Delivery', desc: 'Pay with cash when your order arrives at your door.' },
                    { id: 'card', icon: BT.icons.creditCard, name: 'Debit / Credit Card', desc: 'Visa, Mastercard — secure online payment via our portal.' },
                    { id: 'jazz', icon: BT.icons.smartphone, name: 'JazzCash / EasyPaisa', desc: 'Instant mobile wallet payment — details shared via WhatsApp.' },
                    { id: 'bank', icon: BT.icons.bank, name: 'Bank Transfer', desc: 'Direct transfer to our bank account — confirmation sent by our team.' },
                  ].map((pm, i) => `
                    <div class="payment-option ${i === 0 ? 'selected' : ''}" id="pay-option-${pm.id}"
                         onclick="BT.selectPayment('${pm.id}')">
                      <div class="payment-option-icon" style="color: var(--sage); display: flex; align-items: center;">${pm.icon}</div>
                      <div>
                        <div class="payment-option-name">${pm.name}</div>
                        <div class="payment-option-desc">${pm.desc}</div>
                      </div>
                      <input type="radio" name="payment" class="payment-radio" value="${pm.id}" ${i === 0 ? 'checked' : ''}>
                    </div>`).join('')}
                </div>

                <button type="submit" class="btn btn-primary btn-lg" style="width: 100%; font-size: var(--text-base);" id="place-order-btn">
                  Place Order — PKR ${total.toLocaleString()}
                </button>
                <p style="font-size: var(--text-xs); color: var(--charcoal-soft); text-align: center; margin-top: var(--space-3);">
                  By placing your order, you agree to our <a href="#terms" onclick="BT.navigate('terms')" style="text-decoration: underline;">Terms & Conditions</a>
                </p>
              </form>
            </div>

            <!-- Order Summary Sidebar -->
            <div>
              <div class="cart-summary" style="position: sticky; top: calc(72px + var(--space-6));">
                <h3 class="cart-summary-title">Order Summary</h3>
                <div style="max-height: 300px; overflow-y: auto; margin-bottom: var(--space-5);">
                  ${cartItems.map(item => {
                    const placeholderSVG = {
                      bouquet: BT.icons.flowerLg,
                      hampers: BT.icons.hamperLg,
                      wedding: BT.icons.ringLg,
                      occasion: BT.icons.giftLg,
                      sweets:   BT.icons.sweetLg,
                      workshop: BT.icons.workshopLg,
                    };
                    return `
                    <div style="display: flex; gap: var(--space-3); margin-bottom: var(--space-4); align-items: center;">
                      <div style="width: 56px; height: 64px; border-radius: var(--radius-md); overflow: hidden; flex-shrink: 0; background: var(--cream-dark);">
                        ${item.image ? `<img src="${item.image}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;">` : `<div class="product-img-placeholder placeholder-${item.placeholder}" style="font-size: 1.5rem; display: flex; align-items: center; justify-content: center;">${placeholderSVG[item.placeholder] || BT.icons.flowerLg}</div>`}
                      </div>`;
                  }).join('')}
                      <div style="flex: 1;">
                        <p style="font-size: var(--text-xs); font-weight: 600; color: var(--charcoal); line-height: 1.4;">${item.name}</p>
                        <p style="font-size: var(--text-xs); color: var(--charcoal-soft);">Qty: ${item.qty}</p>
                      </div>
                      <span style="font-size: var(--text-sm); font-weight: 600; color: var(--charcoal);">PKR ${(item.price * item.qty).toLocaleString()}</span>
                    </div>`).join('')}
                </div>

                <div class="summary-row"><span>Subtotal</span><span>PKR ${subtotal.toLocaleString()}</span></div>
                <div class="summary-row"><span>Delivery</span><span>${delivery === 0 ? '<span style="color:var(--sage)">Free</span>' : 'PKR ' + delivery}</span></div>
                <div class="summary-row total"><span>Total</span><span>PKR ${total.toLocaleString()}</span></div>

                <div style="margin-top: var(--space-6); padding-top: var(--space-5); border-top: 1px solid var(--cream-darker);">
                  ${[
                    { icon: BT.icons.lock, text: 'Secure checkout' },
                    { icon: BT.icons.flowerSm, text: 'Freshness guaranteed' },
                    { icon: BT.icons.letter, text: 'Free handwritten card' },
                    { icon: BT.icons.lightning, text: 'Same-day in Karachi' },
                  ].map(item => `
                    <div style="display: flex; gap: var(--space-2); font-size: var(--text-xs); color: var(--charcoal-soft); margin-bottom: var(--space-2); align-items: center;">
                      <span style="color: var(--sage); display: inline-flex;">${item.icon}</span><span>${item.text}</span>
                    </div>`).join('')}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>`;

  document.getElementById('page-content').innerHTML = html;
};

window.BT.selectPayment = function(id) {
  document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('selected'));
  document.getElementById('pay-option-' + id)?.classList.add('selected');
  document.querySelector(`input[name="payment"][value="${id}"]`).checked = true;
};

window.BT.placeOrder = function(event) {
  event.preventDefault();
  const form = event.target;
  const required = ['fname', 'lname', 'phone', 'address', 'area', 'checkout-delivery-date', 'delivery-time'];
  let valid = true;

  required.forEach(id => {
    const el = document.getElementById(id);
    if (!el || !el.value.trim()) {
      valid = false;
      el && (el.classList.add('error'));
      el && el.addEventListener('input', () => el.classList.remove('error'), { once: true });
    }
  });

  if (!valid) {
    BT.showToast('Please fill in all required fields before placing your order.', 'error');
    form.querySelector('.error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  const btn = document.getElementById('place-order-btn');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = 'Processing your order...';
    btn.style.opacity = '0.7';
  }

  // Simulate order processing
  setTimeout(() => {
    const orderNum = 'BT-' + Date.now().toString().slice(-6);
    window.BT.lastOrderNumber = orderNum;
    BT.clearCart();
    BT.navigate('order-success');
  }, 1800);
};
