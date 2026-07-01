/* ================================================================
   POLICY PAGES (FAQ, Shipping, Returns, Privacy, Terms, Track Order)
   ================================================================ */
window.BT = window.BT || {};

window.BT.renderPolicy = function(page) {
  const pages = {

    faq: {
      title: 'Frequently Asked Questions',
      content: `
        <h2>Ordering & Products</h2>
        <p><strong>Q: How do I place an order?</strong><br>Browse our Shop, add items to your cart, and proceed to Checkout. Fill in your delivery details and payment preference — it's that simple.</p>
        <p><strong>Q: Can I customise my order?</strong><br>Yes! Almost all our products can be personalised. You can change flower colours, add message cards, choose ribbon colours, include chocolates or candles, and more. Use the options on each product page or contact us directly via WhatsApp for a fully bespoke experience.</p>
        <p><strong>Q: Do you take bulk / corporate orders?</strong><br>Absolutely. We regularly fulfil corporate gifting orders for 10-500+ units. Contact us at hello@bloomtwineco.com or WhatsApp for a custom quote and bulk pricing.</p>
        <p><strong>Q: What if I don't like something in my order?</strong><br>Your satisfaction is our priority. If you're unhappy with any aspect of your order, contact us within 24 hours and we'll make it right — whether that's a replacement, a credit, or a full refund.</p>

        <h2>Delivery</h2>
        <p><strong>Q: Do you offer same-day delivery?</strong><br>Yes! Orders placed before 2:00 PM on weekdays (Mon-Sat) will be delivered the same day within Karachi. Sunday same-day delivery is available before 12:00 PM.</p>
        <p><strong>Q: What are your delivery charges?</strong><br>PKR 299 for orders under PKR 5,000. Free delivery on orders of PKR 5,000 and above. Same-day rush delivery (after 2 PM) incurs an additional PKR 150 charge.</p>
        <p><strong>Q: Do you deliver outside Karachi?</strong><br>We currently deliver within Karachi only for perishable items. For hampers and non-perishable gifts, we can arrange courier delivery to Lahore, Islamabad, and other major cities — contact us for arrangements.</p>
        <p><strong>Q: Can I choose a specific delivery time?</strong><br>You can select a 3-hour delivery window at checkout (Morning, Afternoon, Evening, or Night). We'll do our best to arrive within your chosen slot.</p>

        <h2>Flowers & Freshness</h2>
        <p><strong>Q: Are your flowers fresh?</strong><br>Yes — always. We source our flowers daily from local farms and verified importers. Your bouquet is arranged the morning of delivery, never in advance, to ensure maximum freshness.</p>
        <p><strong>Q: How long will my flowers last?</strong><br>With proper care (fresh water, cool temperature, away from direct sunlight), our bouquets last 5-10 days. We include a flower care card with every delivery.</p>
        <p><strong>Q: What if some flowers arrive wilted?</strong><br>This rarely happens, but if it does, photograph it and contact us immediately. We guarantee a replacement or full refund — no questions asked.</p>

        <h2>Payments</h2>
        <p><strong>Q: What payment methods do you accept?</strong><br>Cash on Delivery, Debit/Credit Card (Visa & Mastercard), JazzCash, EasyPaisa, and Bank Transfer (HBL, UBL, Meezan).</p>
        <p><strong>Q: Is online payment secure?</strong><br>Yes. All card transactions are processed through a PCI-DSS compliant payment gateway with end-to-end encryption.</p>
        <p><strong>Q: Can I pay in instalments?</strong><br>For orders above PKR 10,000, we offer a 2-part payment plan — 50% at order and 50% at delivery. Contact us to arrange this.</p>`,
    },

    shipping: {
      title: 'Shipping & Delivery Policy',
      content: `
        <h2>Delivery Areas</h2>
        <p>We currently offer same-day and scheduled delivery within all major areas of Karachi, including DHA, Clifton, Defence, Bahria Town, Gulshan-e-Iqbal, North Nazimabad, Korangi, Malir, and surrounding localities. For areas outside our standard zone, additional delivery time (2-3 hours) and charges may apply.</p>

        <h2>Delivery Charges</h2>
        <ul>
          <li>Orders under PKR 5,000: PKR 299 delivery fee</li>
          <li>Orders PKR 5,000 and above: Free delivery</li>
          <li>Same-day rush delivery (after 2 PM cutoff): Additional PKR 150</li>
          <li>Special delivery zones (remote areas): PKR 199 extra, to be confirmed at order</li>
        </ul>

        <h2>Delivery Timelines</h2>
        <ul>
          <li>Same-day delivery: Order by 2:00 PM Mon–Sat / 12:00 PM Sunday</li>
          <li>Next-day delivery: No cutoff time</li>
          <li>Scheduled delivery: Choose your preferred date at checkout (up to 30 days in advance)</li>
        </ul>

        <h2>Time Slots</h2>
        <p>You may select from the following delivery windows at checkout: Morning (9 AM–12 PM), Afternoon (12–3 PM), Evening (3–6 PM), and Night (6–9 PM). We'll notify you via WhatsApp or call when our rider is 30 minutes away.</p>

        <h2>Delivery Guarantee</h2>
        <p>If your order is delayed beyond your selected time window for any reason within our control, you will receive a full delivery fee refund and a complimentary gift card worth PKR 500 for your next order.</p>

        <h2>Perishable Items</h2>
        <p>Flowers and fresh items must be delivered to a person — they cannot be left unattended. If there is no recipient at the address, our rider will contact you. If we cannot complete delivery, the order will be returned and a re-delivery fee will apply.</p>`,
    },

    returns: {
      title: 'Return & Refund Policy',
      content: `
        <h2>Our Commitment</h2>
        <p>At Bloom & Twine Co., we take immense pride in the quality of every product we create and deliver. If you are not completely satisfied with your order, we want to hear about it immediately so we can make it right.</p>

        <h2>Perishable Items (Flowers & Fresh Food)</h2>
        <p>Due to the nature of fresh flowers and perishable food items, we cannot accept returns. However, if:</p>
        <ul>
          <li>Your flowers arrive wilted, damaged, or significantly below quality standards</li>
          <li>Your food items arrive in an unacceptable condition</li>
          <li>The arrangement significantly differs from what was ordered</li>
        </ul>
        <p>Please photograph the items and contact us within 4 hours of delivery via WhatsApp (+92 300 1234567) or email (hello@bloomtwineco.com). We will issue a full replacement or store credit — whichever you prefer.</p>

        <h2>Non-Perishable Items (Hampers, Candles, Home Goods)</h2>
        <p>Non-perishable items may be returned within 3 days of delivery if they are unopened, undamaged, and in original condition. Please contact us first before sending anything back — we'll arrange a pickup.</p>

        <h2>Customised / Personalised Items</h2>
        <p>Items that have been customised with names, messages, or bespoke designs cannot be returned unless they are damaged or defective upon arrival.</p>

        <h2>Refund Process</h2>
        <p>Approved refunds are processed within 3-5 business days. Card payments are refunded to the original card. Cash orders are refunded via bank transfer or JazzCash.</p>

        <h2>Cancellations</h2>
        <p>Orders may be cancelled up to 3 hours before the scheduled delivery time for a full refund. Same-day orders must be cancelled within 30 minutes of placement for a full refund. After these windows, a 20% processing fee applies.</p>`,
    },

    privacy: {
      title: 'Privacy Policy',
      content: `
        <h2>Information We Collect</h2>
        <p>When you place an order or register on our website, we collect: your name, email address, phone number, delivery address, and payment details (processed securely — we never store full card numbers).</p>
        <p>We also collect non-personal data such as browser type, pages visited, and time spent on site to improve our service.</p>

        <h2>How We Use Your Information</h2>
        <ul>
          <li>To process and fulfil your orders</li>
          <li>To communicate about your order status via WhatsApp, SMS, or email</li>
          <li>To send promotional messages (only if you have opted in)</li>
          <li>To improve our website and services</li>
          <li>To comply with legal obligations</li>
        </ul>

        <h2>Information Sharing</h2>
        <p>We do not sell, trade, or share your personal information with third parties for marketing purposes. We may share your delivery address with our delivery partners solely to fulfil your order.</p>

        <h2>Data Security</h2>
        <p>Your data is stored on secure servers with industry-standard encryption. Payment information is processed by PCI-DSS compliant third-party payment processors. We regularly review our security practices.</p>

        <h2>Cookies</h2>
        <p>We use cookies to maintain your session, remember your cart contents, and understand how visitors use our site. You may disable cookies in your browser settings, though this may affect site functionality.</p>

        <h2>Your Rights</h2>
        <p>You may request access to, correction of, or deletion of your personal data at any time by contacting us at hello@bloomtwineco.com. We will respond within 5 business days.</p>

        <h2>Contact</h2>
        <p>For privacy-related queries: hello@bloomtwineco.com or +92 300 1234567.</p>`,
    },

    terms: {
      title: 'Terms & Conditions',
      content: `
        <h2>Acceptance of Terms</h2>
        <p>By accessing and using bloomtwineco.com, you agree to be bound by these Terms & Conditions. If you do not agree, please discontinue use of our website.</p>

        <h2>Products & Pricing</h2>
        <p>All prices are listed in Pakistani Rupees (PKR) and are inclusive of applicable taxes unless otherwise stated. Prices are subject to change without prior notice. We reserve the right to refuse or cancel any order at our discretion.</p>
        <p>Product images are representative. As all our items are handcrafted, slight variations in appearance may occur — this is a feature of artisan work, not a defect.</p>

        <h2>Order Confirmation</h2>
        <p>Your order is confirmed only upon receipt of payment (or placement for COD orders). We will send a confirmation via WhatsApp or email. For same-day orders, verbal confirmation via call may substitute written confirmation.</p>

        <h2>Intellectual Property</h2>
        <p>All content on this website — including logos, photographs, text, and designs — is the property of Bloom & Twine Co. and may not be reproduced without written permission.</p>

        <h2>Limitation of Liability</h2>
        <p>Bloom & Twine Co. shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services. Our maximum liability shall not exceed the value of the order in question.</p>

        <h2>Governing Law</h2>
        <p>These Terms are governed by the laws of Pakistan. Any disputes shall be resolved in the courts of Karachi.</p>

        <h2>Contact</h2>
        <p>For legal inquiries: hello@bloomtwineco.com.</p>
        <p>Last updated: July 2026</p>`,
    },

    track: {
      title: 'Track My Order',
      content: `
        <h2>Order Tracking</h2>
        <p>Once your order is confirmed, you will receive real-time updates via WhatsApp at the phone number provided at checkout. Our rider will contact you directly when they are 30 minutes away.</p>`,
      extraHTML: `
        <div style="background: var(--cream-dark); border-radius: var(--radius-xl); padding: var(--space-10); margin-top: var(--space-8);">
          <h3 style="font-family: var(--font-serif); font-size: var(--text-xl); margin-bottom: var(--space-6);">Track Your Order</h3>
          <div class="form-group">
            <label class="form-label" for="order-id">Order ID or Phone Number</label>
            <div style="display: flex; gap: var(--space-3);">
              <input type="text" class="form-input" id="order-id" placeholder="e.g. BT-123456 or +92 300 ...">
              <button class="btn btn-sage" onclick="BT.trackOrder()">Track</button>
            </div>
          </div>
          <div id="track-result" style="margin-top: var(--space-5); display: none;">
            <div style="padding: var(--space-5); background: var(--sage-faint); border-radius: var(--radius-lg); border-left: 3px solid var(--sage);">
              <p style="font-weight: 600; color: var(--charcoal); margin-bottom: var(--space-2);">Order Status: <span style="color: var(--sage);">Out for Delivery</span></p>
              <p style="font-size: var(--text-sm); color: var(--charcoal-soft);">Estimated arrival: Within 45 minutes. Your rider will call shortly.</p>
            </div>
          </div>
          <div style="margin-top: var(--space-6);">
            <p style="font-size: var(--text-sm); color: var(--charcoal-soft);">Need help? <a href="https://wa.me/923001234567" target="_blank" style="color: var(--sage); text-decoration: underline;">Chat on WhatsApp</a> or call <a href="tel:+923001234567" style="color: var(--sage);">+92 300 1234567</a></p>
          </div>
        </div>`,
    },
  };

  const pageData = pages[page] || pages.faq;

  const html = `
    <div class="policy-content">
      <div class="breadcrumb" style="justify-content: flex-start; margin-bottom: var(--space-6);">
        <span onclick="BT.navigate('home')" style="cursor:pointer">Home</span>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-item active">${pageData.title}</span>
      </div>
      <h1>${pageData.title}</h1>
      <p class="policy-meta">Last updated: July 2026 &nbsp;·&nbsp; Bloom & Twine Co.</p>
      <div>${pageData.content}</div>
      ${pageData.extraHTML || ''}
    </div>`;

  document.getElementById('page-content').innerHTML = html;
  window.scrollTo(0, 0);
};

window.BT.trackOrder = function() {
  const val = document.getElementById('order-id')?.value?.trim();
  const result = document.getElementById('track-result');
  if (!val) { BT.showToast('Please enter your order ID or phone number.', 'error'); return; }
  if (result) {
    result.style.display = 'block';
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
};
