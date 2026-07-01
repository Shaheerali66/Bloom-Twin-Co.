/* ================================================================
   ABOUT PAGE
   ================================================================ */
window.BT = window.BT || {};

window.BT.renderAbout = function() {
  const html = `
    <div>
      <!-- Hero -->
      <section class="about-hero" style="padding-top: calc(72px + var(--space-16));">
        <div class="container">
          <div class="about-hero-grid">
            <div class="fade-left">
              <span class="eyebrow">Our story</span>
              <h1 style="font-family: var(--font-serif); font-size: var(--text-4xl); margin-bottom: var(--space-6); line-height: 1.2;">
                Born from a Love of Beauty & the Art of Giving
              </h1>
              <div class="divider-left"></div>
              <p style="margin-bottom: var(--space-5);">Bloom & Twine Co. began in 2021, in a small apartment kitchen in DHA Karachi — with a single order of hand-tied roses for a friend's wedding anniversary. That bouquet changed everything.</p>
              <blockquote class="about-story-quote">
                "We believe gifting is one of the most human things we do. It's how we say: you matter. I thought of you. I wanted your moment to be beautiful."
              </blockquote>
              <p>What started as a passion project between two childhood friends — Zara, a trained floral artist, and Mehak, a visual designer with a love for beautiful packaging — grew into something they never expected: a studio that now serves hundreds of families across Karachi, helping them express love in its most tangible, lasting form.</p>
            </div>
            <div class="fade-right">
              <div class="about-hero-image">
                <img src="assets/images/about-studio.jpg" alt="Bloom & Twine Co. Studio Interior" loading="lazy">
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Numbers -->
      <section style="background: var(--sage); padding: var(--space-16) 0;">
        <div class="container">
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-8); text-align: center;">
            ${[
              { num: '3,200+', label: 'Orders Delivered' },
              { num: '500+', label: 'Happy Families' },
              { num: '100%', label: 'Handcrafted Always' },
              { num: '4.9 ★', label: 'Average Rating' },
            ].map((stat, i) => `
              <div class="fade-up delay-${i+1}">
                <div style="font-family: var(--font-serif); font-size: var(--text-4xl); font-weight: 700; color: var(--cream); margin-bottom: var(--space-2);">${stat.num}</div>
                <div style="font-size: var(--text-sm); color: rgba(245,241,232,0.8); letter-spacing: 0.1em; text-transform: uppercase;">${stat.label}</div>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- The Studio -->
      <section class="section">
        <div class="container">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-16); align-items: center;">
            <div class="fade-left">
              <div style="border-radius: var(--radius-xl); overflow: hidden; aspect-ratio: 4/3;">
                <img src="assets/images/workshop-scene.jpg" alt="Workshop in our studio" loading="lazy" style="width:100%; height:100%; object-fit:cover;">
              </div>
            </div>
            <div class="fade-right">
              <span class="eyebrow">The studio</span>
              <h2 class="section-title" style="text-align: left; margin-bottom: var(--space-5);">Where Every Order is Born</h2>
              <div class="divider-left"></div>
              <p style="margin-bottom: var(--space-4);">Our studio in DHA Phase 6 is part workspace, part haven. Morning light floods through sheer curtains onto wooden worktables where our team begins each day by selecting the freshest flowers from local farms and imported florists.</p>
              <p style="margin-bottom: var(--space-4);">Every arrangement is assembled by hand. Every hamper is layered with intention. Every gift tray is designed as if it were being made for someone we personally love — because in a way, it always is.</p>
              <p>We don't do mass production. We don't do templates. Each piece that leaves our studio is one of a kind — because the person it's going to deserves nothing less.</p>
              <div style="margin-top: var(--space-8);">
                <button class="btn btn-sage" onclick="BT.navigate('workshops')">Visit Us — Book a Workshop</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Meet the Founders -->
      <section style="background: var(--cream-dark); padding: var(--space-24) 0;">
        <div class="container">
          <div class="section-header fade-up">
            <span class="script-text">The faces behind the flowers</span>
            <h2 class="section-title">Meet the Founders</h2>
            <div class="divider"></div>
          </div>
          <div class="grid-2" style="max-width: 800px; margin: 0 auto; gap: var(--space-8);">
            ${[
              { name: 'Zara Khan', role: 'Co-Founder & Lead Floral Artist', bio: 'A certified floral designer with a background in fine arts, Zara is the creative soul of Bloom & Twine. She sources our flowers personally, trains our team, and still hand-arranges every wedding tray herself. "Flowers are the most honest gift — they bloom fully, and then they let go. Just like love should."' },
              { name: 'Mehak Siddiqui', role: 'Co-Founder & Creative Director', bio: 'A visual designer turned gifting entrepreneur, Mehak obsesses over every aesthetic detail — the curve of a ribbon, the weight of a box, the font on a gift tag. She believes packaging IS the first gift, and that unboxing should feel like being loved. "If it doesn\'t make someone gasp a little, we start over."' },
            ].map((f, i) => `
              <div class="value-card fade-up delay-${i+1}">
                <div style="width: 80px; height: 80px; border-radius: var(--radius-full); margin: 0 auto var(--space-4); display: flex; align-items: center; justify-content: center;">
                  ${BT.avatar(f.name, 80)}
                </div>
                <h3 class="value-title" style="font-size: var(--text-xl);">${f.name}</h3>
                <p style="font-size: var(--text-xs); color: var(--sage); font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: var(--space-4);">${f.role}</p>
                <p style="font-size: var(--text-sm); color: var(--charcoal-soft); font-style: italic; line-height: 1.8;">${f.bio}</p>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- Values -->
      <section class="section">
        <div class="container">
          <div class="section-header fade-up">
            <span class="script-text">What we stand for</span>
            <h2 class="section-title">Our Values</h2>
            <div class="divider"></div>
          </div>
          <div class="values-grid">
            ${[
              { icon: BT.icons.leaf, title: 'Sustainable Sourcing', desc: 'We work exclusively with local flower farms and eco-conscious suppliers, minimising our environmental footprint with every order.' },
              { icon: BT.icons.sparkles, title: 'Emotional Craftsmanship', desc: 'Every piece we create is made with the recipient in mind — not just as a product, but as a feeling carefully translated into form.' },
              { icon: BT.icons.shield, title: 'Uncompromising Quality', desc: 'From the freshness of our flowers to the weight of our packaging paper — we refuse to cut corners on anything that reaches our customer.' },
            ].map((v, i) => `
              <div class="value-card fade-up delay-${i+1}">
                <div class="value-icon" style="color: var(--sage); display: flex; align-items: center; justify-content: center; margin: 0 auto var(--space-4);">${v.icon}</div>
                <h3 class="value-title">${v.title}</h3>
                <p style="font-size: var(--text-sm); color: var(--charcoal-soft);">${v.desc}</p>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section style="background: var(--charcoal); padding: var(--space-20) 0; text-align: center;">
        <div class="container">
          <span class="script-text" style="color: var(--gold-light);">Let's create something beautiful</span>
          <h2 style="font-family: var(--font-serif); font-size: var(--text-3xl); color: var(--cream); margin-bottom: var(--space-4);">Ready to Send Some Love?</h2>
          <p style="color: rgba(245,241,232,0.7); max-width: 500px; margin: 0 auto var(--space-8); font-family: var(--font-refined); font-style: italic;">Browse our collection, book a workshop, or reach out for something completely bespoke. We'd love to be part of your next meaningful moment.</p>
          <div style="display: flex; gap: var(--space-4); justify-content: center; flex-wrap: wrap;">
            <button class="btn btn-gold btn-lg" onclick="BT.navigate('shop')">Shop Now</button>
            <button class="btn btn-outline-cream btn-lg" onclick="BT.navigate('contact')">Get in Touch</button>
          </div>
        </div>
      </section>
    </div>`;

  document.getElementById('page-content').innerHTML = html;
  BT.initScrollAnimations();
};
