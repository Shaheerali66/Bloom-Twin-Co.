/* ================================================================
   BLOOM & TWINE CO. — Application Core
   Router | Cart State | Animations | UI Utilities | Icon Library
   ================================================================ */

window.BT = window.BT || {};

/* ── SVG ICON LIBRARY ────────────────────────────────────────── */
window.BT.icons = {
  /* — Nav & UI — */
  cart: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  heartFilled: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,

  /* — Feedback / Toast — */
  check: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  warning: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  info: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,

  /* — Social Media — */
  instagram: `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  facebook: `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  whatsappSm: `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  whatsappLg: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  tiktok: `<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>`,

  /* — Contact Info — */
  mapPin: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  phone: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 11.9a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.57a16 16 0 0 0 6.29 6.29l1.63-1.34a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mail: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,

  /* — Why Choose Us (large) — */
  flower: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3C10 5.5 10 9 12 10c2-1 2-4.5 0-7z"/><path d="M12 21C14 18.5 14 15 12 14c-2 1-2 4.5 0 7z"/><path d="M3 12c2.5 2 6 2 7 0-1-2-4.5-2-7 0z"/><path d="M21 12c-2.5-2-6-2-7 0 1 2 4.5 2 7 0z"/><path d="M5.6 5.6C6.9 8 9.8 9.5 11.3 8.7 10.5 7.2 8 4.3 5.6 5.6z"/><path d="M18.4 18.4C17.1 16 14.2 14.5 12.7 15.3c.8 1.5 3.3 4.4 5.7 3.1z"/><path d="M5.6 18.4C8 17.1 9.5 14.2 8.7 12.7 7.2 13.5 4.3 16 5.6 18.4z"/><path d="M18.4 5.6C16 6.9 14.5 9.8 15.3 11.3c1.5-.8 4.4-3.3 3.1-5.7z"/><circle cx="12" cy="12" r="2.5" fill="currentColor" opacity="0.25"/></svg>`,
  craft: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,
  truck: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
  giftBox: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,

  /* — Info Strip (small) — */
  flowerSm: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4c-1 1.8-1 4.5 0 5.2.9-.7.9-3.4 0-5.2z"/><path d="M12 20c1-1.8 1-4.5 0-5.2-.9.7-.9 3.4 0 5.2z"/><path d="M4 12c1.8 1 4.5 1 5.2 0-.7-.9-3.4-.9-5.2 0z"/><path d="M20 12c-1.8-1-4.5-1-5.2 0 .7.9 3.4.9 5.2 0z"/><circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.4"/></svg>`,
  scissors: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,
  lightning: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  letter: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,

  /* — Product Placeholders (inside gradient cards, white stroke) — */
  flowerLg: `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3C10 5.5 10 9 12 10c2-1 2-4.5 0-7z"/><path d="M12 21C14 18.5 14 15 12 14c-2 1-2 4.5 0 7z"/><path d="M3 12c2.5 2 6 2 7 0-1-2-4.5-2-7 0z"/><path d="M21 12c-2.5-2-6-2-7 0 1 2 4.5 2 7 0z"/><path d="M5.6 5.6C6.9 8 9.8 9.5 11.3 8.7 10.5 7.2 8 4.3 5.6 5.6z"/><path d="M18.4 18.4C17.1 16 14.2 14.5 12.7 15.3c.8 1.5 3.3 4.4 5.7 3.1z"/><path d="M5.6 18.4C8 17.1 9.5 14.2 8.7 12.7 7.2 13.5 4.3 16 5.6 18.4z"/><path d="M18.4 5.6C16 6.9 14.5 9.8 15.3 11.3c1.5-.8 4.4-3.3 3.1-5.7z"/><circle cx="12" cy="12" r="2.5" fill="rgba(255,255,255,0.3)"/></svg>`,
  hamperLg: `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
  ringLg: `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M8 12a4 4 0 0 1 8 0"/><path d="M12 8V5"/><path d="M9 9L7 7"/><path d="M15 9l2-2"/></svg>`,
  giftLg: `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
  sweetLg: `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
  workshopLg: `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,

  /* — Workshop Detail Icons — */
  calendar: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  clockSm: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  mapPinSm: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  usersSm: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,

  /* — Payment — */
  cash: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
  creditCard: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/><line x1="6" y1="15" x2="9" y2="15"/></svg>`,
  smartphone: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
  bank: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,

  /* — Workshop Features — */
  bookOpen: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  coffee: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
  users: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,

  /* — About & Values — */
  leaf: `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8C8 10 5.9 16.17 3.82 19.62A12 12 0 0 0 12 22a9 9 0 0 0 9-9c0-4-1-6-4-5z"/><path d="M3.82 19.62C3 17 4 13 12 12"/></svg>`,
  sparkles: `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L9.5 9.5 3 12l6.5 2.5L12 21l2.5-6.5L21 12l-6.5-2.5L12 3z"/></svg>`,
  shield: `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  pen: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>`,
  box: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
  recycle: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><polyline points="23 20 23 14 17 14"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>`,
  handRaise: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>`,
  lock: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  freshLeaf: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8C8 10 5.9 16.17 3.82 19.62A12 12 0 0 0 12 22a9 9 0 0 0 9-9c0-4-1-6-4-5z"/><path d="M3.82 19.62C3 17 4 13 12 12"/></svg>`,
  shoppingBag: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
};

/* ── AVATAR GENERATOR (initials circles) ─────────────────────── */
window.BT.avatar = function(name, size) {
  size = size || 44;
  const initial = (name || 'G').trim().charAt(0).toUpperCase();
  const palette = ['#7C8B72','#D4A574','#A8B89D','#5A6852','#B88A5A','#8A9E7C'];
  const hash = (name || '').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const bg = palette[hash % palette.length];
  return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:${Math.round(size*0.38)}px;font-weight:600;color:#F5F1E8;flex-shrink:0;">${initial}</div>`;
};

/* ── WISHLIST TOGGLE ─────────────────────────────────────────── */
window.BT.toggleWishlist = function(btn) {
  const loved = btn.dataset.loved === '1';
  btn.dataset.loved = loved ? '0' : '1';
  btn.innerHTML = loved ? BT.icons.heart : BT.icons.heartFilled;
  btn.style.color = loved ? '' : 'var(--blush-dark)';
};

/* ── CART STATE ──────────────────────────────────────────────── */
window.BT.getCart = function() {
  try { return JSON.parse(localStorage.getItem('bt_cart') || '[]'); }
  catch(e) { return []; }
};

window.BT.saveCart = function(cart) {
  localStorage.setItem('bt_cart', JSON.stringify(cart));
};

window.BT.addToCart = function(productId, qty = 1) {
  const product = window.BT.data.products.find(p => p.id === productId);
  if (!product) return;
  const cart = BT.getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 99);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      placeholder: product.placeholder,
      categoryLabel: product.categoryLabel,
      qty: qty,
    });
  }
  BT.saveCart(cart);
  BT.updateCartBadge();
  BT.showToast(`"${product.name}" added to your cart!`);
};

window.BT.removeFromCart = function(productId) {
  const cart = BT.getCart().filter(i => i.id !== productId);
  BT.saveCart(cart);
  BT.updateCartBadge();
  BT.showToast('Item removed from cart.', 'info');
  if (BT.currentPage === 'cart') BT.renderCart();
};

window.BT.updateCartQty = function(productId, qty) {
  if (qty < 1) { BT.removeFromCart(productId); return; }
  const cart = BT.getCart();
  const item = cart.find(i => i.id === productId);
  if (item) { item.qty = Math.min(qty, 99); BT.saveCart(cart); BT.updateCartBadge(); }
  if (BT.currentPage === 'cart') BT.renderCart();
};

window.BT.clearCart = function() {
  BT.saveCart([]);
  BT.updateCartBadge();
};

window.BT.getCartCount = function() {
  return BT.getCart().reduce((sum, i) => sum + i.qty, 0);
};

window.BT.updateCartBadge = function() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const count = BT.getCartCount();
  badge.textContent = count;
  badge.classList.toggle('hidden', count === 0);
  badge.style.transform = 'scale(1.4)';
  setTimeout(() => { badge.style.transform = ''; }, 200);
};

/* ── ROUTER ──────────────────────────────────────────────────── */
window.BT.currentPage = 'home';

window.BT.navigate = function(page, param) {
  window.location.hash = param ? `${page}/${param}` : page;
};

window.BT.handleRoute = function() {
  const hash = window.location.hash.slice(1) || 'home';
  const [page, param] = hash.split('/');

  window.BT.currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  BT.setNavActive(page);

  const content = document.getElementById('page-content');
  if (!content) return;
  content.style.opacity = '0';
  content.style.transform = 'translateY(8px)';

  setTimeout(() => {
    switch (page) {
      case 'home':          BT.renderHome();      break;
      case 'shop':          BT.renderShop();      break;
      case 'product':       BT.renderProduct(param); break;
      case 'cart':          BT.renderCart();      break;
      case 'checkout':      BT.renderCheckout();  break;
      case 'order-success': BT.renderOrderSuccess(); break;
      case 'workshops':     BT.renderWorkshops(); break;
      case 'about':         BT.renderAbout();     break;
      case 'contact':       BT.renderContact();   break;
      case 'faq':           BT.renderPolicy('faq');       break;
      case 'shipping':      BT.renderPolicy('shipping');  break;
      case 'returns':       BT.renderPolicy('returns');   break;
      case 'privacy':       BT.renderPolicy('privacy');   break;
      case 'terms':         BT.renderPolicy('terms');     break;
      case 'track':         BT.renderPolicy('track');     break;
      default:              BT.renderHome();      break;
    }
    content.style.opacity = '1';
    content.style.transform = 'translateY(0)';
  }, 150);
};

/* ── ORDER SUCCESS ───────────────────────────────────────────── */
window.BT.renderOrderSuccess = function() {
  const orderNum = window.BT.lastOrderNumber || 'BT-' + Math.random().toString().slice(2,8);
  const html = `
    <div class="order-success">
      <div class="order-success-card fade-up">
        <div class="confetti-container" id="confetti-container"></div>
        <div class="success-animation" style="font-size:3.5rem; line-height:1; margin-bottom:var(--space-4);">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3C10 5.5 10 9 12 10c2-1 2-4.5 0-7z"/><path d="M12 21C14 18.5 14 15 12 14c-2 1-2 4.5 0 7z"/><path d="M3 12c2.5 2 6 2 7 0-1-2-4.5-2-7 0z"/><path d="M21 12c-2.5-2-6-2-7 0 1 2 4.5 2 7 0z"/><path d="M5.6 5.6C6.9 8 9.8 9.5 11.3 8.7 10.5 7.2 8 4.3 5.6 5.6z"/><path d="M18.4 18.4C17.1 16 14.2 14.5 12.7 15.3c.8 1.5 3.3 4.4 5.7 3.1z"/><path d="M5.6 18.4C8 17.1 9.5 14.2 8.7 12.7 7.2 13.5 4.3 16 5.6 18.4z"/><path d="M18.4 5.6C16 6.9 14.5 9.8 15.3 11.3c1.5-.8 4.4-3.3 3.1-5.7z"/><circle cx="12" cy="12" r="2.5" fill="var(--sage)" opacity="0.3"/></svg>
        </div>
        <span class="script-text" style="margin-bottom: var(--space-2);">With love, from our studio to you</span>
        <h1 style="font-family: var(--font-serif); font-size: var(--text-3xl); margin-bottom: var(--space-4);">Order Placed!</h1>
        <p style="color: var(--charcoal-soft); margin-bottom: var(--space-3);">Your order <strong>${orderNum}</strong> has been received and our team is already getting to work.</p>
        <p style="color: var(--charcoal-soft); margin-bottom: var(--space-8);">You'll receive an order confirmation on WhatsApp shortly, along with real-time delivery updates. Thank you for choosing Bloom &amp; Twine Co.</p>
        <div style="background: var(--sage-faint); border-radius: var(--radius-lg); padding: var(--space-5); margin-bottom: var(--space-8); text-align: left;">
          ${[
            { icon: BT.icons.box, text: 'Our team begins preparing your order' },
            { icon: BT.icons.pen, text: 'Your personalised card is written by hand' },
            { icon: BT.icons.giftBox, text: 'Everything is packaged with love' },
            { icon: BT.icons.truck, text: 'Your rider picks up and heads your way' },
          ].map(step => `
            <div style="display: flex; gap: var(--space-3); margin-bottom: var(--space-3); font-size: var(--text-sm); color: var(--charcoal); align-items: flex-start;">
              <span style="color: var(--sage); flex-shrink: 0; margin-top: 2px;">${step.icon}</span><span>${step.text}</span>
            </div>`).join('')}
        </div>
        <div style="display: flex; gap: var(--space-4); justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary" onclick="BT.navigate('shop')">Continue Shopping</button>
          <button class="btn btn-outline" onclick="BT.navigate('track')">Track Order</button>
        </div>
        <div style="margin-top: var(--space-6);">
          <a href="https://wa.me/923001234567" target="_blank" style="font-size: var(--text-sm); color: var(--sage); text-decoration: underline;">Chat with us on WhatsApp for updates</a>
        </div>
      </div>
    </div>`;

  document.getElementById('page-content').innerHTML = html;
  BT.initScrollAnimations();
  BT.launchConfetti();
};

window.BT.launchConfetti = function() {
  const container = document.getElementById('confetti-container');
  if (!container) return;
  const colors = ['#7C8B72', '#D4A574', '#E8B4B8', '#F5F1E8', '#2C3428', '#A8B89D'];
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      top: -10px;
      width: ${Math.random() * 10 + 6}px;
      height: ${Math.random() * 10 + 6}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      animation-duration: ${Math.random() * 2 + 2}s;
      animation-delay: ${Math.random() * 1.5}s;
    `;
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 4000);
  }
};

/* ── PRODUCT CARD RENDERER ───────────────────────────────────── */
window.BT.renderProductCard = function(product, index) {
  const placeholderSVG = {
    bouquet: BT.icons.flowerLg,
    hampers: BT.icons.hamperLg,
    wedding: BT.icons.ringLg,
    occasion: BT.icons.giftLg,
    sweets:   BT.icons.sweetLg,
    workshop: BT.icons.workshopLg,
  };

  const imgHTML = product.image
    ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
    : `<div class="product-img-placeholder placeholder-${product.placeholder}">${placeholderSVG[product.placeholder] || BT.icons.flowerLg}</div>`;

  const badgeHTML = product.badge
    ? `<span class="product-card-badge badge-${product.badge}">${product.badge === 'bestseller' ? 'Best Seller' : product.badge === 'new' ? 'New Arrival' : 'Limited'}</span>`
    : '';

  return `
    <div class="product-card fade-up delay-${Math.min((index % 4) + 1, 6)}"
         onclick="BT.navigate('product', '${product.id}')">
      <div class="product-card-image">
        ${imgHTML}
        ${badgeHTML}
        <button class="product-card-wishlist" data-loved="0"
                onclick="event.stopPropagation(); BT.toggleWishlist(this)"
                aria-label="Add to wishlist">
          ${BT.icons.heart}
        </button>
        <div class="product-card-overlay">
          <button class="btn btn-gold btn-sm" style="width: 100%;"
                  onclick="event.stopPropagation(); BT.addToCart(${product.id}, 1)">
            Add to Cart
          </button>
        </div>
      </div>
      <div class="product-card-body">
        <p class="product-category-tag">${product.categoryLabel}</p>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">
          ${product.originalPrice ? `<span class="original">PKR ${product.originalPrice.toLocaleString()}</span>` : ''}
          PKR ${product.price.toLocaleString()}
        </div>
      </div>
    </div>`;
};

/* ── HERO CAROUSEL ───────────────────────────────────────────── */
window.BT._heroInterval = null;
window.BT._heroIndex = 0;

window.BT.initHeroCarousel = function() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const totalSlides = slides.length;
  if (!totalSlides) return;

  clearInterval(BT._heroInterval);

  const goToSlide = (n) => {
    const current = BT._heroIndex;
    slides[current]?.classList.remove('active');
    dots[current]?.classList.remove('active');
    BT._heroIndex = (n + totalSlides) % totalSlides;
    slides[BT._heroIndex]?.classList.add('active');
    dots[BT._heroIndex]?.classList.add('active');
  };

  BT._heroInterval = setInterval(() => goToSlide(BT._heroIndex + 1), 5000);

  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    clearInterval(BT._heroInterval);
    goToSlide(i);
    BT._heroInterval = setInterval(() => goToSlide(BT._heroIndex + 1), 5000);
  }));

  document.getElementById('hero-prev')?.addEventListener('click', () => {
    clearInterval(BT._heroInterval);
    goToSlide(BT._heroIndex - 1);
    BT._heroInterval = setInterval(() => goToSlide(BT._heroIndex + 1), 5000);
  });
  document.getElementById('hero-next')?.addEventListener('click', () => {
    clearInterval(BT._heroInterval);
    goToSlide(BT._heroIndex + 1);
    BT._heroInterval = setInterval(() => goToSlide(BT._heroIndex + 1), 5000);
  });

  let touchStartX = 0;
  const hero = document.getElementById('hero-section');
  hero?.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  hero?.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goToSlide(diff > 0 ? BT._heroIndex + 1 : BT._heroIndex - 1);
  }, { passive: true });
};

/* ── TESTIMONIALS SLIDER ─────────────────────────────────────── */
window.BT._testIndex = 0;

window.BT.initTestimonialsSlider = function() {
  const slider = document.getElementById('testimonials-slider');
  const track = document.getElementById('testimonials-track');
  if (!slider || !track) return;

  const cardWidth = 380 + 24;
  const maxIndex = BT.data.testimonials.length - Math.floor(track.offsetWidth / cardWidth);

  const go = (dir) => {
    BT._testIndex = Math.max(0, Math.min(BT._testIndex + dir, Math.max(0, maxIndex)));
    slider.style.transform = `translateX(-${BT._testIndex * cardWidth}px)`;
  };

  document.getElementById('test-prev')?.addEventListener('click', () => go(-1));
  document.getElementById('test-next')?.addEventListener('click', () => go(1));
};

/* ── SCROLL ANIMATIONS ───────────────────────────────────────── */
window.BT.initScrollAnimations = function() {
  const elements = document.querySelectorAll('.fade-up, .fade-in, .fade-left, .fade-right');

  if (!window.BT._observer) {
    window.BT._observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          window.BT._observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  }

  elements.forEach(el => {
    el.classList.remove('visible');
    window.BT._observer.observe(el);
  });
};

/* ── TOAST NOTIFICATIONS ─────────────────────────────────────── */
window.BT.showToast = function(message, type = 'success') {
  const container = document.getElementById('cart-toast');
  if (!container) return;

  const iconMap = { success: BT.icons.check, error: BT.icons.warning, info: BT.icons.info };
  const toast = document.createElement('div');
  toast.className = 'toast';
  if (type === 'error') toast.style.borderLeftColor = '#c0392b';
  if (type === 'info') toast.style.borderLeftColor = 'var(--sage)';

  toast.innerHTML = `<span class="toast-icon" style="display:flex;align-items:center;">${iconMap[type] || iconMap.success}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastSlideIn 0.3s ease reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

/* ── NAVIGATION ──────────────────────────────────────────────── */
window.BT.setNavActive = function(page) {
  document.querySelectorAll('.nav-link').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
};

window.BT.initNavbar = function() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-overlay');

  const toggleMenu = (open) => {
    mobileMenu?.classList.toggle('open', open);
    overlay?.classList.toggle('open', open);
    hamburger?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  hamburger?.addEventListener('click', () => toggleMenu(!mobileMenu.classList.contains('open')));
  overlay?.addEventListener('click', () => toggleMenu(false));

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });
};

window.BT.handleNewsletter = function(event) {
  event.preventDefault();
  const email = document.getElementById('newsletter-email')?.value;
  const btn = event.target.querySelector('button[type="submit"]');
  if (!email) return;
  if (btn) { btn.textContent = 'Subscribed!'; btn.style.background = 'var(--sage)'; }
  BT.showToast('Welcome to the Bloom & Twine family!');
  setTimeout(() => {
    if (btn) { btn.textContent = 'Subscribe'; btn.style.background = ''; }
    document.getElementById('newsletter-email').value = '';
  }, 3000);
};

/* ── INIT ────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  const content = document.getElementById('page-content');
  if (content) {
    content.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
  }

  BT.initNavbar();
  BT.updateCartBadge();

  window.addEventListener('hashchange', BT.handleRoute);
  BT.handleRoute();
});
