/* ================================================================
   CONTACT PAGE
   ================================================================ */
window.BT = window.BT || {};

window.BT.renderContact = function() {
  const html = `
    <div>
      <div class="page-header">
        <div class="container">
          <div class="breadcrumb"><span onclick="BT.navigate('home')" style="cursor:pointer">Home</span><span class="breadcrumb-sep">/</span><span class="breadcrumb-item active">Contact Us</span></div>
          <span class="script-text" style="font-size: 1rem; margin-bottom: var(--space-2);">We'd love to hear from you</span>
          <h1 class="page-header-title">Get in Touch</h1>
          <p class="page-header-sub">For custom orders, wholesale inquiries, workshop bookings, or simply to say hello — we're here and we answer fast.</p>
        </div>
      </div>

      <section class="section-sm">
        <div class="container">
          <div class="contact-layout">

            <!-- Contact Form -->
            <div class="fade-left">
              <div class="form-section" style="box-shadow: none; padding: 0;">
                <h3 style="font-family: var(--font-serif); font-size: var(--text-2xl); margin-bottom: var(--space-8);">Send Us a Message</h3>
                <form id="contact-form" onsubmit="BT.submitContactForm(event)" novalidate>
                  <div class="form-row">
                    <div class="form-group">
                      <label class="form-label" for="contact-fname">First Name *</label>
                      <input type="text" class="form-input" id="contact-fname" placeholder="Sara" required>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="contact-lname">Last Name *</label>
                      <input type="text" class="form-input" id="contact-lname" placeholder="Ahmed" required>
                    </div>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="contact-email">Email Address *</label>
                    <input type="email" class="form-input" id="contact-email" placeholder="sara@email.com" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="contact-phone">Phone / WhatsApp</label>
                    <input type="tel" class="form-input" id="contact-phone" placeholder="+92 300 0000000">
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="contact-subject">Subject *</label>
                    <select class="form-select" id="contact-subject" required>
                      <option value="">What is this regarding?</option>
                      <option>Custom Order / Bespoke Gift</option>
                      <option>Workshop Booking / Inquiry</option>
                      <option>Wedding / Event Package</option>
                      <option>Corporate / Bulk Order</option>
                      <option>Order Tracking / Issue</option>
                      <option>Collaboration / Partnership</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="contact-message">Your Message *</label>
                    <textarea class="form-input form-textarea" id="contact-message" rows="5"
                              placeholder="Tell us what you need — the occasion, your vision, any special requests. The more details, the more beautiful we can make it."
                              required style="min-height: 130px;"></textarea>
                  </div>
                  <div style="display: flex; align-items: flex-start; gap: var(--space-3); margin-bottom: var(--space-6);">
                    <input type="checkbox" id="contact-consent" style="accent-color: var(--sage); margin-top: 3px; width: 16px; height: 16px; flex-shrink: 0;" required>
                    <label for="contact-consent" style="font-size: var(--text-xs); color: var(--charcoal-soft);">
                      I agree to be contacted by Bloom & Twine Co. regarding my inquiry. I've read the <a href="#privacy" onclick="BT.navigate('privacy')" style="text-decoration:underline; color: var(--sage);">Privacy Policy</a>.
                    </label>
                  </div>
                  <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;" id="contact-submit-btn">
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            <!-- Contact Info -->
            <div class="fade-right">
              <h3 style="font-family: var(--font-serif); font-size: var(--text-2xl); margin-bottom: var(--space-8);">Contact Information</h3>

              <div class="contact-info-item" style="display:flex; align-items:flex-start; gap:var(--space-3); margin-bottom:var(--space-4);">
                <div class="contact-info-icon" style="color:var(--sage); display:inline-flex; margin-top:2px;">${BT.icons.mapPin}</div>
                <div>
                  <p class="contact-info-title">Studio Address</p>
                  <p class="contact-info-text">Shop 12, Khayaban-e-Shahbaz<br>DHA Phase 6, Karachi, Pakistan</p>
                </div>
              </div>

              <div class="contact-info-item" style="display:flex; align-items:flex-start; gap:var(--space-3); margin-bottom:var(--space-4);">
                <div class="contact-info-icon" style="color:var(--sage); display:inline-flex; margin-top:2px;">${BT.icons.phone}</div>
                <div>
                  <p class="contact-info-title">Phone / WhatsApp</p>
                  <p class="contact-info-text">
                    <a href="tel:+923001234567" style="color: var(--sage);">+92 300 1234567</a><br>
                    <a href="https://wa.me/923001234567" target="_blank" style="color: var(--sage); display: inline-flex; align-items: center; gap: 4px;">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                      Chat on WhatsApp ↗
                    </a>
                  </p>
                </div>
              </div>

              <div class="contact-info-item" style="display:flex; align-items:flex-start; gap:var(--space-3); margin-bottom:var(--space-4);">
                <div class="contact-info-icon" style="color:var(--sage); display:inline-flex; margin-top:2px;">${BT.icons.mail}</div>
                <div>
                  <p class="contact-info-title">Email Address</p>
                  <p class="contact-info-text">
                    <a href="mailto:hello@bloomtwineco.com" style="color: var(--sage);">hello@bloomtwineco.com</a>
                  </p>
                </div>
              </div>

              <div class="contact-info-item" style="display:flex; align-items:flex-start; gap:var(--space-3); margin-bottom:var(--space-4);">
                <div class="contact-info-icon" style="color:var(--sage); display:inline-flex; margin-top:2px;">${BT.icons.clock}</div>
                <div>
                  <p class="contact-info-title">Business Hours</p>
                  <p class="contact-info-text">
                    Monday – Saturday: 9:00 AM – 8:00 PM<br>
                    Sunday: 10:00 AM – 5:00 PM<br>
                    <span style="color: var(--gold-dark); font-weight: 500;">Same-day delivery: Order before 2 PM</span>
                  </p>
                </div>
              </div>

              <!-- Social Links -->
              <div style="margin-top: var(--space-6);">
                <p style="font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--charcoal); margin-bottom: var(--space-4);">Follow Us</p>
                <div style="display: flex; gap: var(--space-3);">
                  ${[
                    { icon: BT.icons.instagram, label: 'Instagram', href: '#' },
                    { icon: BT.icons.facebook, label: 'Facebook', href: '#' },
                    { icon: BT.icons.whatsappSm, label: 'WhatsApp', href: 'https://wa.me/923001234567' },
                    { icon: BT.icons.tiktok, label: 'TikTok', href: '#' },
                  ].map(s => `
                    <a href="${s.href}" target="_blank" class="footer-social-btn"
                       style="border-color: var(--cream-darker); color: var(--charcoal-soft); display: inline-flex; align-items: center; justify-content: center;" title="${s.label}">
                      ${s.icon}
                    </a>`).join('')}
                </div>
              </div>

              <!-- Map -->
              <div class="map-embed">
                <div class="map-placeholder">
                  <div class="map-placeholder-icon" style="color: var(--sage); display: flex; justify-content: center;">${BT.icons.mapPin}</div>
                  <div class="map-placeholder-text">Bloom & Twine Co.</div>
                  <div class="map-placeholder-addr">Shop 12, Khayaban-e-Shahbaz<br>DHA Phase 6, Karachi</div>
                  <a href="https://maps.google.com" target="_blank" class="btn btn-sage btn-sm" style="margin-top: var(--space-3);">Get Directions ↗</a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- FAQ Quick Strip -->
      <section style="background: var(--cream-dark); padding: var(--space-16) 0;">
        <div class="container">
          <div class="section-header fade-up">
            <h2 class="section-title">Quick Answers</h2>
          </div>
          <div class="grid-2" style="max-width: 900px; margin: 0 auto; gap: var(--space-5);">
            ${[
              { q: 'Do you offer same-day delivery?', a: 'Yes! Order before 2:00 PM and we\'ll deliver the same day anywhere within Karachi.' },
              { q: 'Can I customise my order?', a: 'Absolutely. Almost everything we make can be personalised — colours, size, add-ons, and messaging.' },
              { q: 'How far in advance should I order for a wedding?', a: 'We recommend booking wedding trays and engagement setups at least 5-7 days in advance to ensure availability.' },
              { q: 'Do you ship outside Karachi?', a: 'We currently deliver within Karachi. For other cities, contact us — we can arrange courier delivery for select products.' },
            ].map((faq, i) => `
              <div class="fade-up delay-${i+1}" style="padding: var(--space-5); background: var(--white); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                <h4 style="font-family: var(--font-serif); font-size: var(--text-base); margin-bottom: var(--space-2);">${faq.q}</h4>
                <p style="font-size: var(--text-sm);">${faq.a}</p>
              </div>`).join('')}
          </div>
          <div style="text-align: center; margin-top: var(--space-8);">
            <button class="btn btn-outline" onclick="BT.navigate('faq')">View All FAQs →</button>
          </div>
        </div>
      </section>
    </div>`;

  document.getElementById('page-content').innerHTML = html;
  BT.initScrollAnimations();
};

window.BT.submitContactForm = function(event) {
  event.preventDefault();
  const fname = document.getElementById('contact-fname')?.value?.trim();
  const lname = document.getElementById('contact-lname')?.value?.trim();
  const email = document.getElementById('contact-email')?.value?.trim();
  const subject = document.getElementById('contact-subject')?.value;
  const message = document.getElementById('contact-message')?.value?.trim();
  const consent = document.getElementById('contact-consent')?.checked;

  if (!fname || !lname || !email || !subject || !message || !consent) {
    BT.showToast('Please fill in all required fields.', 'error');
    return;
  }

  const btn = document.getElementById('contact-submit-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; btn.style.opacity = '0.7'; }

  setTimeout(() => {
    BT.showToast('Thank you! We\'ll get back to you within a few hours.', 'success');
    document.getElementById('contact-form')?.reset();
    if (btn) { btn.disabled = false; btn.textContent = 'Send Message'; btn.style.opacity = '1'; }
  }, 1500);
};
