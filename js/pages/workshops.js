/* ================================================================
   WORKSHOPS PAGE
   ================================================================ */
window.BT = window.BT || {};

window.BT.renderWorkshops = function() {
  const workshops = window.BT.data.workshops;

  const html = `
    <div>
      <div class="page-header">
        <div class="container">
          <div class="breadcrumb">
            <span onclick="BT.navigate('home')" style="cursor:pointer">Home</span>
            <span class="breadcrumb-sep">/</span>
            <span class="breadcrumb-item active">Workshops & Events</span>
          </div>
          <span class="script-text" style="font-size: 1.25rem; margin-bottom: var(--space-2);">Learn. Create. Bloom.</span>
          <h1 class="page-header-title">Craft Workshops & Experiences</h1>
          <p class="page-header-sub">Step into our studio and leave with a skill, a creation, and a memory. Our intimate workshops are designed to be therapeutic, joyful, and unforgettable.</p>
        </div>
      </div>

      <!-- What to Expect -->
      <section style="background: var(--cream-dark); padding: var(--space-16) 0;">
        <div class="container">
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-6);">
            ${[
              { icon: BT.icons.flower, title: 'All Materials Included', desc: 'Every workshop fee covers all flowers, tools, packaging, and take-home creations.' },
              { icon: BT.icons.bookOpen, title: 'Expert Guidance', desc: 'Led by our in-house artisans with years of professional floral and craft experience.' },
              { icon: BT.icons.coffee, title: 'Refreshments Served', desc: 'Enjoy light snacks and tea/coffee throughout your session in our cosy studio.' },
              { icon: BT.icons.users, title: 'Intimate Groups', desc: 'Maximum 10-15 people per session to ensure personal attention for every participant.' },
            ].map((item, i) => `
              <div class="text-center fade-up delay-${i+1}">
                <div style="font-size: 2rem; margin-bottom: var(--space-3); color: var(--sage); display: flex; justify-content: center;">${item.icon}</div>
                <h4 style="font-family: var(--font-serif); margin-bottom: var(--space-2);">${item.title}</h4>
                <p style="font-size: var(--text-sm);">${item.desc}</p>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- Workshop Cards -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="script-text fade-up">July — August 2026</span>
            <h2 class="section-title fade-up delay-1">Upcoming Workshops</h2>
            <div class="divider fade-up delay-2"></div>
            <p class="section-subtitle fade-up delay-3">Spots fill up fast — reserve yours before the session is full. Gift a workshop experience to someone you love.</p>
          </div>

          <div class="workshop-cards">
            ${workshops.map((w, i) => `
              <div class="workshop-card fade-up delay-${Math.min(i % 3 + 1, 6)}">
                <div class="workshop-card-image">
                  <img src="${w.image}" alt="${w.title}" loading="lazy">
                </div>
                <div class="workshop-card-body">
                  <span class="workshop-tag">${w.category}</span>
                  <h3 class="workshop-title">${w.title}</h3>
                  <p style="font-size: var(--text-sm); color: var(--charcoal-soft); margin-bottom: var(--space-4); line-height: 1.7;">${w.description}</p>

                  <div class="workshop-detail" style="display:flex; align-items:center; gap:6px;"><span style="color:var(--sage); display:inline-flex;">${BT.icons.calendar}</span><span>${w.date}</span></div>
                  <div class="workshop-detail" style="display:flex; align-items:center; gap:6px;"><span style="color:var(--sage); display:inline-flex;">${BT.icons.clockSm}</span><span>${w.time}</span></div>
                  <div class="workshop-detail" style="display:flex; align-items:center; gap:6px;"><span style="color:var(--sage); display:inline-flex;">${BT.icons.mapPinSm}</span><span>${w.venue}</span></div>
                  <div class="workshop-detail" style="display:flex; align-items:center; gap:6px;"><span style="color:var(--sage); display:inline-flex;">${BT.icons.usersSm}</span><span>${w.spots} spots total</span></div>

                  <div style="margin-top: var(--space-4);">
                    <p style="font-size: var(--text-xs); font-weight: 600; color: var(--charcoal); margin-bottom: var(--space-2);">Includes:</p>
                    <div style="display: flex; flex-direction: column; gap: var(--space-1);">
                      ${w.includes.map(inc => `
                        <div style="display: flex; gap: var(--space-2); font-size: var(--text-xs); color: var(--charcoal-soft);">
                          <span style="color: var(--sage);">✓</span><span>${inc}</span>
                        </div>`).join('')}
                    </div>
                  </div>

                  <div class="workshop-footer">
                    <div>
                      <div class="workshop-price">PKR ${w.price.toLocaleString()} <span>/person</span></div>
                      <div class="workshop-spots">${w.spotsLeft <= 3 ? 'Only ' + w.spotsLeft + ' spots left!' : w.spotsLeft + ' spots available'}</div>
                    </div>
                    <button class="btn btn-sage btn-sm" onclick="BT.reserveWorkshop('${w.id}', '${w.title}')">
                      Reserve Spot →
                    </button>
                  </div>
                </div>
              </div>`).join('')}
          </div>

          <!-- Group Bookings CTA -->
          <div style="margin-top: var(--space-16); padding: var(--space-12) var(--space-10); background: var(--charcoal); border-radius: var(--radius-xl); text-align: center;">
            <span class="script-text" style="color: var(--gold-light);">Private events</span>
            <h3 style="font-family: var(--font-serif); font-size: var(--text-2xl); color: var(--cream); margin-bottom: var(--space-4);">Book a Private Workshop for Your Group</h3>
            <p style="color: rgba(245,241,232,0.7); max-width: 540px; margin: 0 auto var(--space-8); font-family: var(--font-refined); font-style: italic; font-size: var(--text-base);">
              Planning a bridal shower, birthday experience, corporate team-building, or girls' day out? We'll design a custom workshop exclusively for your group of 8-25 people.
            </p>
            <div style="display: flex; gap: var(--space-4); justify-content: center; flex-wrap: wrap;">
              <button class="btn btn-gold btn-lg" onclick="BT.navigate('contact')">Inquire for Group Booking</button>
              <a href="https://wa.me/923001234567" class="btn btn-outline-cream btn-lg" target="_blank" style="display: inline-flex; align-items: center; gap: 8px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Workshop Booking Modal -->
      <div id="workshop-modal" style="display: none; position: fixed; inset: 0; z-index: var(--z-modal); background: rgba(44,52,40,0.5); align-items: center; justify-content: center; padding: var(--space-6);">
        <div style="background: var(--cream); border-radius: var(--radius-xl); padding: var(--space-10); max-width: 480px; width: 100%; box-shadow: var(--shadow-xl); position: relative;">
          <button onclick="BT.closeWorkshopModal()" style="position: absolute; top: var(--space-5); right: var(--space-5); font-size: 1.3rem; color: var(--charcoal-soft); cursor: pointer;">✕</button>
          <span class="script-text" style="font-size: 1rem;">Reserve your spot</span>
          <h3 style="font-family: var(--font-serif); font-size: var(--text-xl); margin-bottom: var(--space-6);" id="modal-workshop-title">Workshop Name</h3>
          <form id="workshop-form" onsubmit="BT.submitWorkshopBooking(event)">
            <div class="form-group">
              <label class="form-label">Your Full Name *</label>
              <input type="text" class="form-input" id="ws-name" placeholder="Your name" required>
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input type="tel" class="form-input" id="ws-phone" placeholder="+92 300 0000000" required>
            </div>
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" class="form-input" id="ws-email" placeholder="your@email.com">
            </div>
            <div class="form-group">
              <label class="form-label">Number of Spots</label>
              <select class="form-select" id="ws-spots">
                <option>1 person</option>
                <option>2 people</option>
                <option>3 people</option>
                <option>4 people</option>
                <option>5 people</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Special Requirements</label>
              <textarea class="form-input form-textarea" id="ws-notes" placeholder="Any dietary requirements, accessibility needs, or questions..."></textarea>
            </div>
            <button type="submit" class="btn btn-sage btn-lg" style="width: 100%;" id="ws-submit-btn">Confirm Reservation</button>
          </form>
        </div>
      </div>
    </div>`;

  document.getElementById('page-content').innerHTML = html;
  BT.initScrollAnimations();
};

window.BT.reserveWorkshop = function(id, title) {
  const modal = document.getElementById('workshop-modal');
  const titleEl = document.getElementById('modal-workshop-title');
  if (!modal || !titleEl) return;
  titleEl.textContent = title;
  modal.style.display = 'flex';
  window._activeWorkshopId = id;
};

window.BT.closeWorkshopModal = function() {
  const modal = document.getElementById('workshop-modal');
  if (modal) modal.style.display = 'none';
};

window.BT.submitWorkshopBooking = function(event) {
  event.preventDefault();
  const name = document.getElementById('ws-name')?.value?.trim();
  const phone = document.getElementById('ws-phone')?.value?.trim();
  if (!name || !phone) {
    BT.showToast('Please fill in your name and phone number.', 'error');
    return;
  }
  const btn = document.getElementById('ws-submit-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Reserving...'; }

  setTimeout(() => {
    BT.closeWorkshopModal();
    BT.showToast('Your spot is reserved! We\'ll confirm via WhatsApp within 2 hours.', 'success');
  }, 1500);
};
