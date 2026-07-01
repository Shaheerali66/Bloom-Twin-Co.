# Bloom & Twine Co. 🌸✨

A premium, fully-functional, high-end e-commerce experience for **Bloom & Twine Co.** — an artisan gifting studio specializing in flower bouquets, curated gift hampers, wedding/engagement shagun trays, and handmade craft workshops.

Built with a sleek, minimalist, responsive design using custom **Vanilla CSS** and modular, hash-routed **SPA architecture** in JavaScript.

---

## 🎨 Design & Branding System

The design is custom-built to reflect a premium, organic, yet sophisticated boutique aesthetic. It avoids generic templates or standard styling kits in favor of a bespoke visual identity:
*   **Palette**:
    *   `Sage Green (#7C8B72)`: Primary brand tone, used for headers, active selectors, primary buttons, and accent details.
    *   `Warm Cream (#F5F1E8)`: Neutral body background for a cozy, tactile feel.
    *   `Charcoal Sage (#2A3325)`: Dark contrast backgrounds, headers, and footer.
    *   `Soft Blush & Gold`: Highlight colors for badges, price reductions, and interactive highlights.
*   **Typography**: Styled with premium serif headings (`Playfair Display`) paired with clean, highly readable geometric sans-serif body text (`Inter`).
*   **Icons**: 100% fine-line custom SVGs in the global `window.BT.icons` namespace (no generic emojis).
*   **Customer Avatars**: Programmatic initials generator matching the brand palette for user testimonials.

---

## 🌟 Key Features

1.  **Seamless SPA Hash Routing**: Instantly switch between Home, Shop, Product Detail, Cart, Checkout, Workshops, About, and Contact pages without page reloads.
2.  **Category Filters & Product Search**: Dynamically filter catalog items (Bouquets, Hampers, Trays, Occasion Gifts, Bakery Boxes) with responsive search.
3.  **Real-Time Cart System**: Complete cart functionality with size options, addons, quantity controls, cart subtotals, and persistent storage.
4.  **Interactive Checkout Flow**: Working checkout forms with standard validation, address fields, delivery dates, gift wrap options, and receipt summary.
5.  **Workshop Booking**: A clean grid layout to browse and book floral and craft workshops, with custom session selection.
6.  **Responsive Layout**: Optimized for desktop, tablet, and mobile screens.

---

## 🚀 Getting Started

### Prerequisites
You only need a basic HTTP server to run this static Single Page Application.

### Running Locally
You can serve the directory using any local server. For example, using **Node.js**:
```bash
# Install serve tool globally
npm install -g serve

# Run the server in the project directory
serve .
```
Or with Python:
```bash
python -m http.server 8000
```
Open your browser and navigate to `http://localhost:3000` (or `http://localhost:8000`).

---

## 📂 Project Structure

```
├── assets/
│   ├── images/      # High-resolution product photographs and local media assets
├── css/
│   └── style.css    # Unified premium CSS design system
├── js/
│   ├── pages/       # Page components (home, shop, product details, cart, checkout, workshops, about, contact)
│   ├── app.js       # Main SPA controller, SVG icons, and routing logic
│   └── data.js      # Global product database and workshop catalog
├── index.html       # Application shell (Header, Navigation, and Footer structure)
└── .gitignore       # Git exclusion rules
```
