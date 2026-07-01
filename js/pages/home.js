/* ================================================================
   HOME PAGE
   ================================================================ */
window.BT = window.BT || {};

window.BT.renderHome = function() {
  const { heroSlides, products, testimonials, gallery } = window.BT.data;
  const featured = products.filter(p => p.badge === 'bestseller').slice(0, 4);

  const heroHTML = `
    <section class="hero" id="hero-section">
      ${heroSlides.map((slide, i) => `
        <div class="hero-slide ${i === 0 ? 'active' : ''}" data-slide="${i}">
          <div class="hero-slide-bg" style="background-image: url('${slide.image}')"></div>
          <div class="hero-overlay"></div>
          <div class="container hero-content">
            <span class="hero-eyebrow">${slide.eyebrow}</span>
            <h1 class="hero-title">${slide.title}</h1>
            <p class="hero-desc">${slide.desc}</p>
            <div class="hero-actions">
              <a href="${slide.ctaLink}" class="btn btn-gold btn-lg" onclick="BT.navigate('${slide.ctaLink.slice(1)}')">${slide.cta}</a>
              <a href="${slide.ctaSecondaryLink}" class="btn btn-outline-cream btn-lg" onclick="BT.navigate('${slide.ctaSecondaryLink.slice(1)}')">${slide.ctaSecondary}</a>
            </div>
          </div>
        </div>
      `).join('')}
      <button class="hero-nav-btn hero-nav-prev" id="hero-prev" aria-label="Previous slide">&#8592;</button>
      <button class="hero-nav-btn hero-nav-next" id="hero-next" aria-label="Next slide">&#8594;</button>
      <div class="hero-controls">
        ${heroSlides.map((_, i) => `<button class="hero-dot ${i === 0 ? 'active' : ''}" data-dot="${i}" aria-label="Slide ${i+1}"></button>`).join('')}
      </div>
    </section>`;

  const infoStripHTML = `
    <div class="info-strip">
      <div class="container">
        <div class="info-strip-inner">
          <div class="info-strip-item"><span style="display:flex;align-items:center;">${BT.icons.flowerSm}</span><span>Fresh Flowers, Daily</span></div>
          <div class="info-strip-item"><span style="display:flex;align-items:center;">${BT.icons.scissors}</span><span>Handcrafted Every Order</span></div>
          <div class="info-strip-item"><span style="display:flex;align-items:center;">${BT.icons.lightning}</span><span>Same-Day Delivery in Karachi</span></div>
          <div class="info-strip-item"><span style="display:flex;align-items:center;">${BT.icons.letter}</span><span>Free Personalised Cards</span></div>
        </div>
      </div>
    </div>`;

  const featuredHTML = `
    <section class="section" id="featured-section">
      <div class="container">
        <div class="section-header">
          <span class="script-text fade-up">Our favourites</span>
          <h2 class="section-title fade-up delay-1">Bestselling Creations</h2>
          <div class="divider fade-up delay-2"></div>
          <p class="section-subtitle fade-up delay-3">Handpicked by the hearts of our customers — these are the arrangements that have made memories, dried tears, and brightened doorsteps across Karachi.</p>
        </div>
        <div class="product-grid">
          ${featured.map((p, i) => window.BT.renderProductCard(p, i)).join('')}
        </div>
        <div class="text-center" style="margin-top: var(--space-12)">
          <a href="#shop" class="btn btn-outline btn-lg fade-up" onclick="BT.navigate('shop')">View All Products</a>
        </div>
      </div>
    </section>`;

  const categoriesHTML = `
    <section class="section" style="background: var(--cream-dark); padding: var(--space-24) 0;">
      <div class="container">
        <div class="section-header">
          <span class="script-text fade-up">Browse by category</span>
          <h2 class="section-title fade-up delay-1">What Are You Looking For?</h2>
          <div class="divider fade-up delay-2"></div>
        </div>
        <div class="category-grid">
          ${[
            { key: 'bouquets', name: 'Flower Bouquets', count: '18 designs', bg: 'assets/images/hero-1.jpg' },
            { key: 'hampers', name: 'Gift Hampers', count: '12 curated sets', bg: 'assets/images/hero-2.jpg' },
            { key: 'wedding', name: 'Wedding & Engagement', count: '8 bespoke trays', bg: 'assets/images/hero-3.jpg' },
            { key: 'occasion', name: 'Occasion Gifts', count: '10 celebrations', bg: 'assets/images/prod-birthday-bouquet.jpg' },
            { key: 'sweets', name: 'Sweet Trays', count: '6 confections', bg: 'assets/images/prod-sweet-tray.jpg' },
            { key: 'workshop', name: 'Workshops', count: '6 experiences', bg: 'assets/images/workshop-scene.jpg' },
          ].map((cat, i) => `
            <div class="category-card fade-up delay-${Math.min(i+1,6)}" onclick="BT.navigate('shop'); setTimeout(() => BT.filterByCategory('${cat.key}'), 100)">
              <div class="category-card-bg" style="background-image: url('${cat.bg}')"></div>
              <div class="category-card-overlay"></div>
              <div class="category-card-arrow">↗</div>
              <div class="category-card-content">
                <h3 class="category-card-name">${cat.name}</h3>
                <p class="category-card-count">${cat.count}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;

  const whyUsHTML = `
    <section class="section why-us-section">
      <div class="container">
        <div class="section-header">
          <span class="script-text fade-up">The Bloom & Twine promise</span>
          <h2 class="section-title fade-up delay-1">Why Our Customers Never Look Elsewhere</h2>
          <div class="divider fade-up delay-2"></div>
        </div>
        <div class="why-us-grid">
          ${[
            { icon: BT.icons.flower, title: 'Freshness Guaranteed', desc: 'Every flower is sourced fresh, every morning. If it\'s not worthy of your recipient, it\'s not worthy of our studio.' },
            { icon: BT.icons.craft, title: 'Purely Handcrafted', desc: 'No machines, no shortcuts. Every bouquet, hamper, and tray is assembled by hand by our artisan team.' },
            { icon: BT.icons.truck, title: 'Same-Day Delivery', desc: 'Order before 2 PM and your gift will arrive the same day — anywhere within Karachi, handled with care.' },
            { icon: BT.icons.giftBox, title: 'Bespoke Packaging', desc: 'We obsess over presentation. Your gift will arrive beautifully wrapped — because unboxing is part of the experience.' },
          ].map((item, i) => `
            <div class="why-us-item fade-up delay-${i+1}">
              <div class="why-us-icon" style="color: var(--sage); display: flex; align-items: center; justify-content: center;">${item.icon}</div>
              <h3 class="why-us-title">${item.title}</h3>
              <p class="why-us-desc">${item.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;

  const galleryHTML = `
    <section class="gallery-section">
      <div class="container">
        <div class="section-header fade-up" style="margin-bottom: var(--space-12)">
          <span class="script-text" style="color: var(--gold-light)">Follow along</span>
          <h2 class="section-title" style="color: var(--cream)">From Our Studio, With Love</h2>
          <div class="divider"></div>
          <p style="color: rgba(245,241,232,0.65); font-family: var(--font-refined); font-style: italic;">
            Follow us <strong style="color: var(--gold-light)">@bloomtwineco</strong> on Instagram for daily inspiration, behind-the-scenes moments, and stories that bloom.
          </p>
        </div>
        <div class="gallery-grid fade-in">
          ${gallery.map((item, i) => `
            <div class="gallery-item">
              <img src="${item.image}" alt="${item.alt}" loading="lazy">
              <div class="gallery-item-overlay">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>`;

  const testimonialsHTML = `
    <section class="section testimonials-section">
      <div class="container">
        <div class="section-header fade-up">
          <span class="script-text">Real love notes</span>
          <h2 class="section-title">What Our Customers Say</h2>
          <div class="divider"></div>
        </div>
        <div class="testimonials-track" id="testimonials-track">
          <div class="testimonials-slider" id="testimonials-slider">
            ${testimonials.map(t => `
              <div class="testimonial-card">
                <div class="testimonial-stars">${'★'.repeat(t.stars)}</div>
                <div class="testimonial-quote">"</div>
                <p class="testimonial-text">${t.text}</p>
                <div class="testimonial-author">
                  <div class="testimonial-avatar" style="display:flex;align-items:center;">${BT.avatar(t.name, 44)}</div>
                  <div>
                    <div class="testimonial-name">${t.name}</div>
                    <div class="testimonial-location">${t.location}</div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div style="display:flex; gap: var(--space-3); justify-content: center; margin-top: var(--space-8);">
          <button class="btn btn-outline btn-sm" id="test-prev" aria-label="Previous testimonial">← Previous</button>
          <button class="btn btn-primary btn-sm" id="test-next" aria-label="Next testimonial">Next →</button>
        </div>
      </div>
    </section>`;

  const newsletterHTML = `
    <section class="newsletter-section">
      <div class="container">
        <div class="newsletter-inner">
          <span class="script-text" style="color: var(--gold-light); font-size: 1.5rem;">Stay in bloom</span>
          <h2 class="newsletter-title">Exclusive Offers, Seasonal Edits & Workshop Invites</h2>
          <p class="newsletter-sub">Join over 3,000 subscribers who receive our weekly newsletter — first access to new collections, early workshop reservations, and gentle notes that remind you to send love.</p>
          <form class="newsletter-form" id="newsletter-form" onsubmit="BT.handleNewsletter(event)">
            <input type="email" class="newsletter-input" placeholder="your@email.com" required aria-label="Email address" id="newsletter-email">
            <button type="submit" class="btn btn-gold">Subscribe</button>
          </form>
          <p style="font-size: var(--text-xs); color: rgba(245,241,232,0.5); margin-top: var(--space-4);">No spam, ever. Unsubscribe anytime with one click.</p>
        </div>
      </div>
    </section>`;

  document.getElementById('page-content').innerHTML =
    heroHTML + infoStripHTML + featuredHTML + categoriesHTML + whyUsHTML + galleryHTML + testimonialsHTML + newsletterHTML;

  // Initialize hero carousel
  BT.initHeroCarousel();
  // Initialize testimonials slider
  BT.initTestimonialsSlider();
  // Init scroll animations
  BT.initScrollAnimations();
};
