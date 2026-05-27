import { useState, useEffect, useRef } from "react";

// ─── Google Fonts ───────────────────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600&family=DM+Sans:wght@300;400;500;600&family=Noto+Serif+Devanagari:wght@400;600&display=swap');
  `}</style>
);

// ─── CSS ─────────────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    :root {
      --crimson:   #8B1A1A;
      --gold:      #C9962A;
      --gold-lt:   #E8C060;
      --ivory:     #FAF6EF;
      --ivory-dk:  #F0E8D8;
      --teal:      #1A5F6B;
      --teal-lt:   #2A8A9B;
      --charcoal:  #2C2416;
      --warm-grey: #7A6E60;
      --cream:     #FFF8EE;
      --border:    rgba(201,150,42,0.25);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body, html {
      font-family: 'DM Sans', sans-serif;
      background: var(--ivory);
      color: var(--charcoal);
      overflow-x: hidden;
      scroll-behavior: smooth;
    }

    h1, h2, h3, h4 { font-family: 'Playfair Display', serif; }

    /* ── NAV ───────────────────────────────────────────── */
    .nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      background: rgba(250,246,239,0.96);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 40px; height: 68px;
      transition: all 0.3s;
    }
    .nav.scrolled {
      box-shadow: 0 4px 24px rgba(139,26,26,0.08);
    }
    .nav-brand {
      display: flex; flex-direction: column; line-height: 1;
    }
    .nav-brand .brand-main {
      font-family: 'Playfair Display', serif;
      font-size: 1.6rem; font-weight: 700;
      color: var(--crimson); letter-spacing: 0.02em;
    }
    .nav-brand .brand-sub {
      font-size: 0.65rem; letter-spacing: 0.25em;
      color: var(--gold); text-transform: uppercase; margin-top: 1px;
    }
    .nav-links {
      display: flex; gap: 32px; list-style: none;
    }
    .nav-links a {
      text-decoration: none; font-size: 0.85rem; font-weight: 500;
      letter-spacing: 0.06em; text-transform: uppercase;
      color: var(--charcoal); position: relative; cursor: pointer;
      transition: color 0.2s;
    }
    .nav-links a::after {
      content: ''; position: absolute; bottom: -3px; left: 0;
      width: 0; height: 1.5px; background: var(--gold);
      transition: width 0.3s;
    }
    .nav-links a:hover, .nav-links a.active { color: var(--crimson); }
    .nav-links a:hover::after, .nav-links a.active::after { width: 100%; }
    .nav-cta {
      background: var(--crimson); color: white;
      padding: 10px 24px; border: none; border-radius: 2px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.8rem; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase;
      cursor: pointer; transition: all 0.2s;
    }
    .nav-cta:hover { background: #6B1010; transform: translateY(-1px); }

    /* ── HERO ──────────────────────────────────────────── */
    .hero {
      min-height: 100vh;
      background: linear-gradient(135deg, #2C1810 0%, #4A1C10 40%, #2C2416 100%);
      position: relative; overflow: hidden;
      display: flex; align-items: center;
      padding-top: 68px;
    }
    .hero-pattern {
      position: absolute; inset: 0; opacity: 0.07;
      background-image: repeating-linear-gradient(
        45deg,
        transparent, transparent 30px,
        rgba(201,150,42,0.5) 30px, rgba(201,150,42,0.5) 31px
      ),
      repeating-linear-gradient(
        -45deg,
        transparent, transparent 30px,
        rgba(201,150,42,0.5) 30px, rgba(201,150,42,0.5) 31px
      );
    }
    .hero-orb {
      position: absolute; border-radius: 50%;
      filter: blur(80px); pointer-events: none;
    }
    .hero-orb-1 {
      width: 600px; height: 600px;
      background: radial-gradient(circle, rgba(139,26,26,0.4) 0%, transparent 70%);
      top: -100px; right: -100px;
    }
    .hero-orb-2 {
      width: 400px; height: 400px;
      background: radial-gradient(circle, rgba(26,95,107,0.3) 0%, transparent 70%);
      bottom: -50px; left: 10%;
    }
    .hero-content {
      position: relative; z-index: 2;
      padding: 80px 60px; max-width: 680px;
    }
    .hero-eyebrow {
      display: inline-flex; align-items: center; gap: 12px;
      font-size: 0.72rem; letter-spacing: 0.3em; text-transform: uppercase;
      color: var(--gold); font-weight: 500; margin-bottom: 24px;
    }
    .hero-eyebrow-line {
      width: 40px; height: 1px; background: var(--gold);
    }
    .hero-title {
      font-size: clamp(3rem, 6vw, 5.5rem);
      font-weight: 900; line-height: 1.05;
      color: var(--ivory); margin-bottom: 20px;
    }
    .hero-title .accent { color: var(--gold-lt); font-style: italic; }
    .hero-subtitle {
      font-size: 1.05rem; line-height: 1.75;
      color: rgba(250,246,239,0.7); margin-bottom: 40px; max-width: 500px;
    }
    .hero-buttons { display: flex; gap: 16px; flex-wrap: wrap; }
    .btn-primary {
      background: var(--gold);
      color: var(--charcoal); border: none;
      padding: 16px 36px; font-size: 0.85rem;
      font-weight: 700; letter-spacing: 0.1em;
      text-transform: uppercase; cursor: pointer;
      border-radius: 2px; transition: all 0.25s;
      font-family: 'DM Sans', sans-serif;
    }
    .btn-primary:hover {
      background: var(--gold-lt); transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(201,150,42,0.35);
    }
    .btn-outline {
      background: transparent;
      color: var(--ivory); border: 1px solid rgba(250,246,239,0.35);
      padding: 16px 36px; font-size: 0.85rem;
      font-weight: 500; letter-spacing: 0.1em;
      text-transform: uppercase; cursor: pointer;
      border-radius: 2px; transition: all 0.25s;
      font-family: 'DM Sans', sans-serif;
    }
    .btn-outline:hover {
      border-color: var(--gold); color: var(--gold);
    }
    .hero-stats {
      position: relative; z-index: 2;
      margin-left: auto; margin-right: 60px;
      display: flex; flex-direction: column; gap: 32px;
    }
    .stat-card {
      background: rgba(250,246,239,0.06);
      border: 1px solid rgba(201,150,42,0.2);
      backdrop-filter: blur(8px);
      padding: 28px 32px; border-radius: 4px;
      text-align: center;
    }
    .stat-num {
      font-family: 'Playfair Display', serif;
      font-size: 2.5rem; font-weight: 700;
      color: var(--gold-lt); line-height: 1;
    }
    .stat-label {
      font-size: 0.72rem; letter-spacing: 0.15em;
      text-transform: uppercase; color: rgba(250,246,239,0.6);
      margin-top: 4px;
    }

    /* ── SECTION HEADER ─────────────────────────────────── */
    .section-header { text-align: center; margin-bottom: 56px; }
    .section-tag {
      display: inline-block;
      font-size: 0.72rem; letter-spacing: 0.28em;
      text-transform: uppercase; color: var(--gold);
      font-weight: 600; margin-bottom: 12px;
    }
    .section-title {
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 700; line-height: 1.2;
      color: var(--charcoal); margin-bottom: 14px;
    }
    .section-divider {
      display: flex; align-items: center; gap: 12px;
      justify-content: center; margin: 0 auto 16px;
    }
    .divider-line { flex: 1; max-width: 80px; height: 1px; background: var(--border); }
    .divider-diamond {
      width: 8px; height: 8px; background: var(--gold);
      transform: rotate(45deg);
    }
    .section-desc {
      font-size: 0.95rem; line-height: 1.8;
      color: var(--warm-grey); max-width: 580px; margin: 0 auto;
    }

    /* ── COLLECTIONS ────────────────────────────────────── */
    .collections { padding: 100px 60px; background: var(--ivory); }
    .collection-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px; max-width: 1200px; margin: 0 auto;
    }
    .collection-card {
      position: relative; border-radius: 4px; overflow: hidden;
      cursor: pointer; aspect-ratio: 3/4;
      transition: transform 0.35s;
    }
    .collection-card:hover { transform: translateY(-6px); }
    .collection-card:hover .cc-overlay { opacity: 1; }
    .collection-card:hover .cc-img { transform: scale(1.06); }
    .cc-bg {
      position: absolute; inset: 0;
      display: flex; align-items: center; justify-content: center;
    }
    .cc-img {
      width: 100%; height: 100%; object-fit: cover;
      transition: transform 0.5s;
    }
    .cc-emoji-bg {
      width: 100%; height: 100%;
      display: flex; align-items: center; justify-content: center;
      font-size: 8rem; transition: transform 0.5s;
    }
    .cc-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(0deg, rgba(44,20,16,0.85) 0%, rgba(44,20,16,0.2) 60%, transparent 100%);
      opacity: 0.7; transition: opacity 0.3s;
    }
    .cc-content {
      position: absolute; bottom: 0; left: 0; right: 0;
      padding: 28px 24px; z-index: 2;
    }
    .cc-tag {
      font-size: 0.65rem; letter-spacing: 0.2em;
      text-transform: uppercase; color: var(--gold-lt);
      font-weight: 600; margin-bottom: 6px;
    }
    .cc-name {
      font-family: 'Playfair Display', serif;
      font-size: 1.4rem; font-weight: 700;
      color: white; margin-bottom: 8px;
    }
    .cc-desc { font-size: 0.78rem; color: rgba(255,255,255,0.75); line-height: 1.5; }
    .cc-arrow {
      display: inline-flex; align-items: center; gap: 6px;
      margin-top: 12px; font-size: 0.75rem;
      font-weight: 600; color: var(--gold-lt);
      letter-spacing: 0.08em; text-transform: uppercase;
    }

    /* ── HERITAGE BELT ──────────────────────────────────── */
    .heritage { padding: 100px 60px; background: var(--charcoal); position: relative; overflow: hidden; }
    .heritage::before {
      content: '';
      position: absolute; inset: 0;
      background: repeating-linear-gradient(
        90deg, transparent, transparent 60px,
        rgba(201,150,42,0.03) 60px, rgba(201,150,42,0.03) 61px
      );
    }
    .heritage-grid {
      display: grid; grid-template-columns: repeat(4, 1fr);
      gap: 2px; max-width: 1200px; margin: 0 auto;
    }
    .heritage-card {
      background: rgba(250,246,239,0.04);
      border: 1px solid rgba(201,150,42,0.12);
      padding: 36px 28px; position: relative;
      transition: all 0.3s; cursor: default;
    }
    .heritage-card:hover {
      background: rgba(201,150,42,0.06);
      border-color: rgba(201,150,42,0.3);
      transform: translateY(-4px);
    }
    .h-region {
      font-size: 0.65rem; letter-spacing: 0.22em;
      text-transform: uppercase; color: var(--gold);
      font-weight: 600; margin-bottom: 12px;
    }
    .h-name {
      font-family: 'Playfair Display', serif;
      font-size: 1.5rem; font-weight: 700;
      color: var(--ivory); margin-bottom: 12px; line-height: 1.2;
    }
    .h-desc { font-size: 0.82rem; line-height: 1.7; color: rgba(250,246,239,0.6); }
    .h-icon { font-size: 2.5rem; margin-bottom: 16px; }
    .h-badge {
      display: inline-block; margin-top: 16px;
      padding: 4px 12px; border: 1px solid rgba(201,150,42,0.3);
      font-size: 0.65rem; letter-spacing: 0.12em;
      text-transform: uppercase; color: var(--gold-lt); border-radius: 2px;
    }

    /* ── PRODUCTS ────────────────────────────────────────── */
    .products { padding: 100px 60px; background: var(--cream); }
    .products-filter {
      display: flex; gap: 8px; justify-content: center;
      flex-wrap: wrap; margin-bottom: 48px;
    }
    .filter-btn {
      padding: 9px 22px; border: 1px solid var(--border);
      background: transparent; font-size: 0.78rem;
      font-weight: 500; letter-spacing: 0.08em;
      text-transform: uppercase; cursor: pointer;
      border-radius: 2px; transition: all 0.2s;
      font-family: 'DM Sans', sans-serif;
      color: var(--warm-grey);
    }
    .filter-btn:hover, .filter-btn.active {
      background: var(--crimson); color: white;
      border-color: var(--crimson);
    }
    .products-grid {
      display: grid; grid-template-columns: repeat(4, 1fr);
      gap: 24px; max-width: 1200px; margin: 0 auto 48px;
    }
    .product-card {
      background: white; border-radius: 4px;
      overflow: hidden; transition: all 0.3s;
      box-shadow: 0 2px 12px rgba(44,36,22,0.06);
      cursor: pointer;
    }
    .product-card:hover {
      box-shadow: 0 12px 36px rgba(44,36,22,0.14);
      transform: translateY(-4px);
    }
    .product-img {
      aspect-ratio: 3/4; overflow: hidden;
      position: relative; background: var(--ivory-dk);
      display: flex; align-items: center; justify-content: center;
    }
    .product-emoji { font-size: 6rem; }
    .product-badge {
      position: absolute; top: 12px; left: 12px;
      padding: 4px 10px;
      font-size: 0.62rem; font-weight: 700;
      letter-spacing: 0.1em; text-transform: uppercase;
      border-radius: 2px;
    }
    .badge-new { background: var(--teal); color: white; }
    .badge-hot { background: var(--crimson); color: white; }
    .badge-sale { background: var(--gold); color: var(--charcoal); }
    .product-info { padding: 18px 16px; }
    .product-craft {
      font-size: 0.65rem; letter-spacing: 0.18em;
      text-transform: uppercase; color: var(--gold);
      font-weight: 600; margin-bottom: 4px;
    }
    .product-name {
      font-family: 'Playfair Display', serif;
      font-size: 1rem; font-weight: 600;
      color: var(--charcoal); margin-bottom: 6px;
    }
    .product-price-row {
      display: flex; align-items: center; gap: 8px; margin-bottom: 12px;
    }
    .product-price {
      font-size: 1.05rem; font-weight: 700; color: var(--crimson);
    }
    .product-price-old {
      font-size: 0.85rem; color: var(--warm-grey);
      text-decoration: line-through;
    }
    .product-colors { display: flex; gap: 6px; margin-bottom: 12px; }
    .color-dot {
      width: 14px; height: 14px; border-radius: 50%;
      border: 1.5px solid rgba(44,36,22,0.15); cursor: pointer;
      transition: transform 0.2s;
    }
    .color-dot:hover { transform: scale(1.3); }
    .btn-cart {
      width: 100%; padding: 11px;
      background: var(--charcoal); color: white;
      border: none; font-size: 0.75rem;
      font-weight: 600; letter-spacing: 0.1em;
      text-transform: uppercase; cursor: pointer;
      border-radius: 2px; transition: all 0.2s;
      font-family: 'DM Sans', sans-serif;
    }
    .btn-cart:hover { background: var(--crimson); }
    .products-more {
      display: flex; justify-content: center;
    }

    /* ── ABOUT ───────────────────────────────────────────── */
    .about { padding: 100px 60px; background: var(--ivory); }
    .about-inner {
      max-width: 1200px; margin: 0 auto;
      display: grid; grid-template-columns: 1fr 1fr; gap: 80px;
      align-items: center;
    }
    .about-visual {
      position: relative;
    }
    .about-card-main {
      background: var(--charcoal);
      border-radius: 4px; padding: 48px;
      position: relative; overflow: hidden;
    }
    .about-card-main::after {
      content: ''; position: absolute;
      bottom: -30px; right: -30px;
      width: 140px; height: 140px;
      border: 2px solid rgba(201,150,42,0.2);
      border-radius: 50%;
    }
    .about-quote {
      font-family: 'Playfair Display', serif;
      font-size: 1.6rem; font-style: italic;
      color: var(--ivory); line-height: 1.5;
      margin-bottom: 20px;
    }
    .about-quote-attr {
      font-size: 0.78rem; letter-spacing: 0.12em;
      color: var(--gold); text-transform: uppercase;
    }
    .about-card-accent {
      position: absolute; top: -16px; right: 32px;
      background: var(--gold); color: var(--charcoal);
      padding: 10px 20px; font-size: 0.72rem;
      font-weight: 700; letter-spacing: 0.1em;
      text-transform: uppercase; border-radius: 2px;
    }
    .about-float-badge {
      position: absolute; bottom: -24px; left: 32px;
      background: var(--crimson); color: white;
      padding: 16px 24px; border-radius: 4px;
      box-shadow: 0 8px 24px rgba(139,26,26,0.3);
    }
    .float-badge-num {
      font-family: 'Playfair Display', serif;
      font-size: 2rem; font-weight: 700; line-height: 1;
    }
    .float-badge-label {
      font-size: 0.7rem; letter-spacing: 0.12em;
      text-transform: uppercase; opacity: 0.85; margin-top: 2px;
    }
    .about-text { padding-top: 16px; }
    .about-text h2 {
      font-size: 2.6rem; font-weight: 700;
      color: var(--charcoal); line-height: 1.2; margin-bottom: 20px;
    }
    .about-text p {
      font-size: 0.95rem; line-height: 1.85;
      color: var(--warm-grey); margin-bottom: 16px;
    }
    .about-values {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 16px; margin-top: 28px;
    }
    .value-item {
      display: flex; gap: 12px; align-items: flex-start;
    }
    .value-icon {
      width: 36px; height: 36px; flex-shrink: 0;
      background: var(--ivory-dk); border-radius: 2px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.1rem;
    }
    .value-name {
      font-size: 0.82rem; font-weight: 600;
      color: var(--charcoal); margin-bottom: 2px;
    }
    .value-desc { font-size: 0.75rem; color: var(--warm-grey); line-height: 1.5; }

    /* ── TESTIMONIALS ──────────────────────────────────────── */
    .testimonials { padding: 80px 60px; background: var(--ivory-dk); }
    .testimonials-grid {
      display: grid; grid-template-columns: repeat(3,1fr);
      gap: 24px; max-width: 1100px; margin: 0 auto;
    }
    .testimonial-card {
      background: white; padding: 32px;
      border-radius: 4px; position: relative;
      box-shadow: 0 2px 12px rgba(44,36,22,0.06);
    }
    .testimonial-card::before {
      content: '"';
      position: absolute; top: 12px; left: 20px;
      font-size: 5rem; line-height: 1;
      color: var(--gold); opacity: 0.15;
      font-family: 'Playfair Display', serif;
    }
    .stars { color: var(--gold); font-size: 1rem; margin-bottom: 14px; }
    .testimonial-text {
      font-size: 0.88rem; line-height: 1.75;
      color: var(--warm-grey); margin-bottom: 20px; font-style: italic;
    }
    .testimonial-author { display: flex; align-items: center; gap: 12px; }
    .author-avatar {
      width: 40px; height: 40px; border-radius: 50%;
      background: var(--ivory-dk);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.2rem; flex-shrink: 0;
    }
    .author-name { font-size: 0.85rem; font-weight: 600; color: var(--charcoal); }
    .author-city { font-size: 0.73rem; color: var(--warm-grey); }

    /* ── ORDER FORM ──────────────────────────────────────── */
    .order-section { padding: 100px 60px; background: var(--cream); }
    .order-inner {
      max-width: 1100px; margin: 0 auto;
      display: grid; grid-template-columns: 1fr 1.4fr; gap: 64px;
      align-items: start;
    }
    .order-info h2 {
      font-size: 2.4rem; font-weight: 700;
      color: var(--charcoal); margin-bottom: 16px; line-height: 1.2;
    }
    .order-info p {
      font-size: 0.9rem; line-height: 1.8;
      color: var(--warm-grey); margin-bottom: 28px;
    }
    .order-highlights { display: flex; flex-direction: column; gap: 14px; }
    .order-highlight {
      display: flex; gap: 14px; align-items: center;
      padding: 14px 18px;
      background: white; border-radius: 4px;
      border-left: 3px solid var(--gold);
    }
    .oh-icon { font-size: 1.3rem; }
    .oh-text { font-size: 0.85rem; color: var(--charcoal); font-weight: 500; }
    .oh-sub { font-size: 0.74rem; color: var(--warm-grey); margin-top: 2px; }

    .order-form {
      background: white; border-radius: 4px;
      padding: 44px; box-shadow: 0 4px 24px rgba(44,36,22,0.08);
    }
    .form-title {
      font-family: 'Playfair Display', serif;
      font-size: 1.5rem; font-weight: 700;
      color: var(--charcoal); margin-bottom: 28px;
      padding-bottom: 18px; border-bottom: 1px solid var(--border);
    }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { margin-bottom: 18px; }
    .form-label {
      display: block; font-size: 0.75rem;
      font-weight: 600; letter-spacing: 0.08em;
      text-transform: uppercase; color: var(--charcoal);
      margin-bottom: 6px;
    }
    .form-input, .form-select, .form-textarea {
      width: 100%; padding: 12px 14px;
      border: 1.5px solid var(--border);
      border-radius: 2px; font-size: 0.88rem;
      font-family: 'DM Sans', sans-serif;
      color: var(--charcoal); background: var(--ivory);
      transition: border-color 0.2s, box-shadow 0.2s;
      outline: none;
    }
    .form-input:focus, .form-select:focus, .form-textarea:focus {
      border-color: var(--gold);
      box-shadow: 0 0 0 3px rgba(201,150,42,0.12);
    }
    .form-input.error, .form-select.error { border-color: #C0392B; }
    .form-error { font-size: 0.73rem; color: #C0392B; margin-top: 4px; }
    .form-textarea { resize: vertical; min-height: 90px; }
    .form-select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%237A6E60' d='M1 1l5 5 5-5'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; }
    .form-check {
      display: flex; align-items: flex-start; gap: 10px;
      font-size: 0.82rem; color: var(--warm-grey);
      margin-bottom: 20px; cursor: pointer;
    }
    .form-check input { margin-top: 3px; accent-color: var(--crimson); }
    .btn-submit {
      width: 100%; padding: 16px;
      background: var(--crimson); color: white;
      border: none; font-size: 0.85rem;
      font-weight: 700; letter-spacing: 0.12em;
      text-transform: uppercase; cursor: pointer;
      border-radius: 2px; transition: all 0.25s;
      font-family: 'DM Sans', sans-serif;
    }
    .btn-submit:hover { background: #6B1010; }
    .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }
    .form-success {
      text-align: center; padding: 40px 20px;
    }
    .form-success .success-icon { font-size: 4rem; margin-bottom: 16px; }
    .form-success h3 {
      font-size: 1.5rem; font-weight: 700;
      color: var(--charcoal); margin-bottom: 10px;
    }
    .form-success p { font-size: 0.88rem; color: var(--warm-grey); line-height: 1.7; }

    /* ── CONTACT INFO ───────────────────────────────────── */
    .contact-section { padding: 80px 60px; background: var(--charcoal); }
    .contact-grid {
      display: grid; grid-template-columns: repeat(4,1fr);
      gap: 1px; max-width: 1100px; margin: 0 auto;
    }
    .contact-item {
      padding: 32px; border: 1px solid rgba(201,150,42,0.12);
      text-align: center;
    }
    .contact-icon { font-size: 2rem; margin-bottom: 12px; }
    .contact-label {
      font-size: 0.68rem; letter-spacing: 0.2em;
      text-transform: uppercase; color: var(--gold);
      font-weight: 600; margin-bottom: 8px;
    }
    .contact-value {
      font-size: 0.9rem; color: var(--ivory); line-height: 1.6;
    }

    /* ── FOOTER ─────────────────────────────────────────── */
    .footer { background: #1A1008; padding: 60px 60px 32px; }
    .footer-top {
      display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr;
      gap: 48px; padding-bottom: 48px;
      border-bottom: 1px solid rgba(201,150,42,0.12);
    }
    .footer-brand .brand-main {
      font-family: 'Playfair Display', serif;
      font-size: 1.8rem; font-weight: 700; color: var(--ivory);
    }
    .footer-brand .brand-sub {
      font-size: 0.65rem; letter-spacing: 0.25em;
      color: var(--gold); text-transform: uppercase; margin-top: 2px;
    }
    .footer-brand p {
      font-size: 0.82rem; line-height: 1.75;
      color: rgba(250,246,239,0.5); margin-top: 14px;
    }
    .footer-heading {
      font-size: 0.72rem; letter-spacing: 0.2em;
      text-transform: uppercase; color: var(--gold);
      font-weight: 600; margin-bottom: 18px;
    }
    .footer-links { list-style: none; }
    .footer-links li { margin-bottom: 10px; }
    .footer-links a {
      font-size: 0.83rem; color: rgba(250,246,239,0.55);
      text-decoration: none; cursor: pointer;
      transition: color 0.2s;
    }
    .footer-links a:hover { color: var(--gold-lt); }
    .footer-bottom {
      display: flex; align-items: center; justify-content: space-between;
      padding-top: 28px;
    }
    .footer-copy {
      font-size: 0.77rem; color: rgba(250,246,239,0.35);
    }
    .footer-social { display: flex; gap: 12px; }
    .social-btn {
      width: 34px; height: 34px;
      border: 1px solid rgba(201,150,42,0.2);
      border-radius: 2px; display: flex;
      align-items: center; justify-content: center;
      font-size: 0.85rem; cursor: pointer;
      transition: all 0.2s;
    }
    .social-btn:hover { border-color: var(--gold); background: rgba(201,150,42,0.1); }

    /* ── PAGE TRANSITIONS ────────────────────────────────── */
    .page-section { animation: fadeUp 0.6s ease both; }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .floating { animation: floating 4s ease-in-out infinite; }
    @keyframes floating {
      0%, 100% { transform: translateY(0); }
      50%       { transform: translateY(-10px); }
    }

    /* ── SCROLLTOP ────────────────────────────────────────── */
    .scroll-top {
      position: fixed; bottom: 28px; right: 28px;
      width: 44px; height: 44px;
      background: var(--crimson); color: white;
      border: none; border-radius: 2px;
      font-size: 1.1rem; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 16px rgba(139,26,26,0.35);
      transition: all 0.3s; z-index: 500;
    }
    .scroll-top:hover { background: #6B1010; transform: translateY(-2px); }

    /* ── RESPONSIVE ────────────────────────────────────────── */
    @media (max-width: 1024px) {
      .products-grid { grid-template-columns: repeat(3,1fr); }
      .heritage-grid { grid-template-columns: repeat(2,1fr); }
      .contact-grid { grid-template-columns: repeat(2,1fr); }
      .footer-top { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 768px) {
      .nav { padding: 0 20px; }
      .nav-links { display: none; }
      .hero { flex-direction: column; }
      .hero-content { padding: 60px 24px; }
      .hero-stats { margin: 0 24px 40px; flex-direction: row; }
      .collections { padding: 60px 24px; }
      .collection-grid { grid-template-columns: 1fr; }
      .heritage { padding: 60px 24px; }
      .heritage-grid { grid-template-columns: 1fr; }
      .products { padding: 60px 24px; }
      .products-grid { grid-template-columns: repeat(2,1fr); }
      .about { padding: 60px 24px; }
      .about-inner { grid-template-columns: 1fr; gap: 40px; }
      .order-section { padding: 60px 24px; }
      .order-inner { grid-template-columns: 1fr; gap: 40px; }
      .order-form { padding: 28px; }
      .testimonials { padding: 60px 24px; }
      .testimonials-grid { grid-template-columns: 1fr; }
      .contact-section { padding: 60px 24px; }
      .contact-grid { grid-template-columns: 1fr 1fr; }
      .footer { padding: 40px 24px 24px; }
      .footer-top { grid-template-columns: 1fr; gap: 28px; }
      .form-row { grid-template-columns: 1fr; }
    }
  `}</style>
);

// ─── DATA ─────────────────────────────────────────────────────────────────────

const COLLECTIONS = [
  { tag: "Everyday Elegance", name: "Casual Daily Wear", desc: "Breathable cotton & rayon kurtis in nature prints, straight-cut silhouettes, and soft pastels for effortless everyday styling.", emoji: "🌸", bg: "#8B2500" },
  { tag: "Corporate Chic", name: "Office & Formal", desc: "A-line and straight-cut kurtis with minimal embroidery — polished, professional, designed for the modern working woman.", emoji: "💼", bg: "#1A3A4A" },
  { tag: "Celebration Ready", name: "Festive & Party Wear", desc: "Anarkali, Angrakha, and Sharara sets with Zardozi, mirror work, and rich silk blends for every grand occasion.", emoji: "✨", bg: "#4A1A5C" },
  { tag: "Handcrafted Heritage", name: "Bridal & Wedding", desc: "Opulent velvet and silk kurtis adorned with Aari, Pearl Work, and Resham embroidery — for the most cherished moments.", emoji: "👑", bg: "#5A1A1A" },
  { tag: "Fusion Forward", name: "Indo-Western", desc: "Jacket kurtis, asymmetric hemlines, shirt-style cuts, and kaftan-kurti hybrids — bridging cultures seamlessly.", emoji: "🎨", bg: "#1A4A2A" },
  { tag: "Artisan Originals", name: "Handloom Collection", desc: "Pure Khadi, Chanderi, and handwoven fabrics celebrating India's GI-tagged textile heritage directly from artisan clusters.", emoji: "🧵", bg: "#3A2A0A" },
];

const HERITAGE = [
  { region: "Lucknow, Uttar Pradesh", name: "Chikankari", icon: "🌿", desc: "India's most refined hand-embroidery with 32 distinct stitches including Taipchi, Bakhia, and Jali — over 400 years of living craft.", badge: "GI Tagged" },
  { region: "Punjab", name: "Phulkari", icon: "🌼", desc: "Vibrant silk thread embroidery celebrating color and geometry — a joyful celebration in motion, perfect for festive occasions.", badge: "Folk Heritage" },
  { region: "Andhra Pradesh", name: "Kalamkari", icon: "🖌️", desc: "Ancient pen-art on fabric using natural dyes — mythological motifs and botanical patterns with a soulful, earthy character.", badge: "Craft GI" },
  { region: "Rajasthan & Gujarat", name: "Bandhani", icon: "🔵", desc: "Intricate tie-dye in brilliant jewel tones — festive bursts of color that represent the lively spirit of Rajasthani culture.", badge: "Traditional" },
  { region: "Bengal", name: "Kantha Work", icon: "🪡", desc: "Running-stitch embroidery that tells folk stories — raw, artistic, and soulful in its everyday earthy charm.", badge: "UNESCO Listed" },
  { region: "Banaras, UP", name: "Banarasi Silk", icon: "🥻", desc: "Luxurious zari-woven silk with intricate brocade patterns — the gold standard of Indian ethnic opulence and festive grandeur.", badge: "Royal Heritage" },
  { region: "Hyderabad", name: "Zardozi", icon: "💎", desc: "Gold and silver metallic thread embroidery with beads and gemstones — the language of regal opulence and wedding grandeur.", badge: "Royal Craft" },
  { region: "Rajasthan", name: "Gota Patti", icon: "🌟", desc: "Ribbons of gold and silver woven directly into fabric — the sparkling signature of Rajasthani bridal and festive fashion.", badge: "Artisan Craft" },
];

const PRODUCTS = [
  { craft: "Lucknowi Chikankari", name: "Ivory White Anarkali", price: "₹2,499", old: "₹3,200", colors: ["#F5F0E8","#E8D5C4","#B8C4B8"], badge: "hot", emoji: "👗", cat: "festive" },
  { craft: "Rajasthani Bandhani", name: "Turquoise Wrap Kurti", price: "₹1,899", old: null, colors: ["#1A7A8A","#E85C3A","#F5C842"], badge: "new", emoji: "🥻", cat: "casual" },
  { craft: "Block Print Cotton", name: "Sage Floral A-Line", price: "₹1,299", old: "₹1,700", colors: ["#7A9A6A","#F5E8C0","#C4886A"], badge: "sale", emoji: "🌿", cat: "casual" },
  { craft: "Kalamkari Art", name: "Indigo Story Kurti", price: "₹2,199", old: null, colors: ["#2A3A6A","#C4886A","#E8C060"], badge: "new", emoji: "🎨", cat: "heritage" },
  { craft: "Zardozi Embroidery", name: "Royal Crimson Angrakha", price: "₹4,999", old: "₹6,500", colors: ["#8B1A1A","#2A1A5C","#1A4A2A"], badge: "hot", emoji: "👑", cat: "festive" },
  { craft: "Phulkari Punjab", name: "Mustard Straight Kurti", price: "₹1,699", old: null, colors: ["#C9962A","#E85C3A","#3A6A4A"], badge: "new", emoji: "🌸", cat: "casual" },
  { craft: "Banarasi Silk", name: "Forest Green Anarkali", price: "₹5,499", old: "₹7,000", colors: ["#1A4A2A","#C9962A","#8B1A1A"], badge: "sale", emoji: "✨", cat: "festive" },
  { craft: "Cotton Linen Blend", name: "Lavender Office Kurti", price: "₹999", old: null, colors: ["#9A7AC0","#6A8AC0","#C07A9A"], badge: "new", emoji: "💼", cat: "office" },
];

const TESTIMONIALS = [
  { stars: 5, text: "Ordered the Chikankari Anarkali for my daughter's wedding. The fabric was exquisite, delivery was on time, and the embroidery was clearly handcrafted — you could feel the difference!", name: "Priya Sharma", city: "Delhi", avatar: "👩" },
  { stars: 5, text: "The Bandhani Wrap Kurti exceeded all expectations. Colors are vibrant and true to the pictures. Wore it for Navratri and got compliments all evening. Will shop here exclusively now.", name: "Meera Patel", city: "Ahmedabad", avatar: "👩‍🦱" },
  { stars: 4, text: "Love the curated regional collections — finally a store that explains the craft behind each piece. The Kalamkari kurti is my absolute favourite. Packaging was also beautifully done.", name: "Ananya Rao", city: "Bengaluru", avatar: "👩‍🦰" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "Custom Fit"];
const OCCASIONS = ["Casual / Daily Wear", "Office & Workwear", "Festive & Puja", "Wedding & Formal", "Party Wear", "Travel / Resort"];
const COLLECTIONS_OPT = ["Chikankari Collection", "Bandhani Collection", "Kalamkari Collection", "Phulkari Collection", "Banarasi Silk", "Block Print Cotton", "Zardozi Embroidery", "Gota Patti", "Indo-Western Fusion", "Other / Unsure"];

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────────

export default function KurtiLandingPage() {
  const [activePage, setActivePage] = useState("home");
  const [activeFilter, setActiveFilter] = useState("all");
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [form, setForm] = useState({
    name: "", email: "", phone: "", city: "",
    collection: "", size: "", occasion: "",
    quantity: "1", message: "", newsletter: false,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const scrollTo = (id) => {
    setActivePage(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    if (formErrors[name]) setFormErrors((e) => ({ ...e, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Full name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.phone.trim()) errs.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) errs.phone = "Enter a valid 10-digit Indian mobile number";
    if (!form.collection) errs.collection = "Please select a collection";
    if (!form.size) errs.size = "Please select a size";
    if (!form.occasion) errs.occasion = "Please select an occasion";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setFormErrors(errs); return; }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));
    setSubmitting(false);
    setSubmitted(true);
  };

  const filteredProducts = activeFilter === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.cat === activeFilter);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <FontLoader />
      <GlobalStyles />

      {/* ── NAVIGATION ─────────────────────────── */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-brand" onClick={() => scrollTo("home")} style={{ cursor: "pointer" }}>
          <span className="brand-main">RangRasa</span>
          <span className="brand-sub">India's Finest Kurtis</span>
        </div>
        <ul className="nav-links">
          {[["home","Home"],["collections","Collections"],["heritage","Heritage"],["products","Shop"],["about","Our Story"],["order","Order Now"]].map(([id,label]) => (
            <li key={id}>
              <a className={activePage === id ? "active" : ""} onClick={() => scrollTo(id)}>{label}</a>
            </li>
          ))}
        </ul>
        <button className="nav-cta" onClick={() => scrollTo("order")}>Shop Now →</button>
      </nav>

      {/* ── HERO ────────────────────────────────── */}
      <section id="home" className="hero page-section">
        <div className="hero-pattern" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" />
            Handcrafted · Heritage · Haute Couture
          </div>
          <h1 className="hero-title">
            Wear the<br />
            <span className="accent">Soul of India</span>
          </h1>
          <p className="hero-subtitle">
            Discover 500+ kurtis spanning 8 regional craft traditions — from Lucknowi Chikankari to Rajasthani Bandhani. Every thread tells a 400-year story.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollTo("products")}>Explore Collections</button>
            <button className="btn-outline" onClick={() => scrollTo("heritage")}>Our Heritage →</button>
          </div>
        </div>
        <div className="hero-stats">
          {[["500+","Unique Designs"],["8","Regional Crafts"],["12K+","Happy Customers"],["100%","Handcrafted"]].map(([n,l]) => (
            <div key={l} className="stat-card floating">
              <div className="stat-num">{n}</div>
              <div className="stat-label">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MARQUEE STRIP ───────────────────────── */}
      <div style={{ background: "var(--gold)", padding: "12px 0", overflow: "hidden", whiteSpace: "nowrap" }}>
        <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--charcoal)", animation: "marquee 30s linear infinite", display: "inline-block" }}>
          {Array(4).fill("✦ FREE SHIPPING above ₹999  ✦ EASY RETURNS  ✦ HANDCRAFTED AUTHENTICITY  ✦ COD AVAILABLE  ✦ CUSTOM SIZING AVAILABLE  ✦ ARTISAN SOURCED DIRECTLY  ").join("")}
        </span>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* ── COLLECTIONS ─────────────────────────── */}
      <section id="collections" className="collections page-section">
        <div className="section-header">
          <div className="section-tag">✦ What We Offer ✦</div>
          <h2 className="section-title">Curated Collections<br /><em style={{ fontStyle: "italic", color: "var(--crimson)" }}>for Every You</em></h2>
          <div className="section-divider">
            <span className="divider-line" />
            <span className="divider-diamond" />
            <span className="divider-line" />
          </div>
          <p className="section-desc">From breezy everyday cottons to opulent bridal silhouettes — our six collections cover every mood, season, and celebration in your life.</p>
        </div>
        <div className="collection-grid">
          {COLLECTIONS.map((c, i) => (
            <div key={i} className="collection-card">
              <div className="cc-bg" style={{ background: c.bg }}>
                <div className="cc-emoji-bg">{c.emoji}</div>
              </div>
              <div className="cc-overlay" />
              <div className="cc-content">
                <div className="cc-tag">{c.tag}</div>
                <div className="cc-name">{c.name}</div>
                <div className="cc-desc">{c.desc}</div>
                <div className="cc-arrow" onClick={() => scrollTo("products")}>Shop Now →</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HERITAGE ────────────────────────────── */}
      <section id="heritage" className="heritage page-section">
        <div className="section-header">
          <div className="section-tag" style={{ color: "var(--gold-lt)" }}>✦ Cultural Roots ✦</div>
          <h2 className="section-title" style={{ color: "var(--ivory)" }}>Eight Craft Traditions,<br /><em style={{ fontStyle: "italic", color: "var(--gold-lt)" }}>One Collection</em></h2>
          <div className="section-divider">
            <span className="divider-line" style={{ background: "rgba(201,150,42,0.3)" }} />
            <span className="divider-diamond" />
            <span className="divider-line" style={{ background: "rgba(201,150,42,0.3)" }} />
          </div>
          <p className="section-desc" style={{ color: "rgba(250,246,239,0.6)" }}>Every kurti in our heritage range is sourced directly from artisan clusters — preserving 400-year-old crafts while empowering the hands that create them.</p>
        </div>
        <div className="heritage-grid">
          {HERITAGE.map((h, i) => (
            <div key={i} className="heritage-card">
              <div className="h-region">{h.region}</div>
              <div className="h-icon">{h.icon}</div>
              <div className="h-name">{h.name}</div>
              <div className="h-desc">{h.desc}</div>
              <span className="h-badge">{h.badge}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRODUCTS ────────────────────────────── */}
      <section id="products" className="products page-section">
        <div className="section-header">
          <div className="section-tag">✦ Our Shop ✦</div>
          <h2 className="section-title">Trending Right Now</h2>
          <div className="section-divider">
            <span className="divider-line" />
            <span className="divider-diamond" />
            <span className="divider-line" />
          </div>
          <p className="section-desc">Handpicked bestsellers from across our collections — refreshed each season to reflect the latest craft trends from India's weaving capitals.</p>
        </div>
        <div className="products-filter">
          {[["all","All"], ["casual","Casual"], ["festive","Festive"], ["office","Office"], ["heritage","Heritage"]].map(([k,l]) => (
            <button key={k} className={`filter-btn ${activeFilter === k ? "active" : ""}`} onClick={() => setActiveFilter(k)}>{l}</button>
          ))}
        </div>
        <div className="products-grid">
          {filteredProducts.map((p, i) => (
            <div key={i} className="product-card">
              <div className="product-img">
                <div className="product-emoji">{p.emoji}</div>
                <span className={`product-badge badge-${p.badge}`}>{p.badge === "new" ? "New" : p.badge === "hot" ? "Hot" : "Sale"}</span>
              </div>
              <div className="product-info">
                <div className="product-craft">{p.craft}</div>
                <div className="product-name">{p.name}</div>
                <div className="product-price-row">
                  <span className="product-price">{p.price}</span>
                  {p.old && <span className="product-price-old">{p.old}</span>}
                </div>
                <div className="product-colors">
                  {p.colors.map((c, ci) => (
                    <span key={ci} className="color-dot" style={{ background: c }} title={c} />
                  ))}
                </div>
                <button className="btn-cart" onClick={() => scrollTo("order")}>Add to Order</button>
              </div>
            </div>
          ))}
        </div>
        <div className="products-more">
          <button className="btn-primary" onClick={() => scrollTo("order")}>Place a Custom Order →</button>
        </div>
      </section>

      {/* ── ABOUT ───────────────────────────────── */}
      <section id="about" className="about page-section">
        <div className="about-inner">
          <div className="about-visual">
            <div className="about-card-main">
              <span className="about-card-accent">Est. 2019</span>
              <p className="about-quote">"Craft is not just a skill — it is a living conversation between a woman and her culture."</p>
              <p className="about-quote-attr">— RangRasa Founder</p>
            </div>
            <div className="about-float-badge">
              <div className="float-badge-num">400+</div>
              <div className="float-badge-label">Artisan Partners</div>
            </div>
          </div>
          <div className="about-text">
            <div className="section-tag">✦ Our Story ✦</div>
            <h2>Born from a Love of <em style={{ color: "var(--crimson)", fontStyle: "italic" }}>Indian Craft</em></h2>
            <p>RangRasa was founded with one mission: to bring authentic, artisan-crafted kurtis directly from India's most celebrated craft traditions to women who value heritage alongside style.</p>
            <p>We travel to Lucknow for Chikankari, to Patiala for Phulkari, to Andhra for Kalamkari, and to Rajasthan for Bandhani — building direct relationships with the artisans who have preserved these crafts for generations.</p>
            <p>Every purchase you make supports a family of weavers and embroiderers — and keeps a 400-year-old conversation alive.</p>
            <div className="about-values">
              {[
                ["🎯","Artisan Direct","Sourced from craft clusters — no middlemen, more artisan income"],
                ["✅","Authenticated Quality","Each piece inspected for authentic handcraft and fabric quality"],
                ["🌱","Sustainable Fashion","Natural dyes, handloom fabrics, and eco-conscious packaging"],
                ["📦","Pan India Delivery","Free shipping above ₹999 — delivered to your doorstep in 3–7 days"],
              ].map(([icon, name, desc]) => (
                <div key={name} className="value-item">
                  <div className="value-icon">{icon}</div>
                  <div>
                    <div className="value-name">{name}</div>
                    <div className="value-desc">{desc}</div>
                  </div>
                </div>
                
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────── */}
      <section className="testimonials page-section">
        <div className="section-header">
          <div className="section-tag">✦ Customer Love ✦</div>
          <h2 className="section-title">12,000+ Happy Customers</h2>
          <div className="section-divider">
            <span className="divider-line" />
            <span className="divider-diamond" />
            <span className="divider-line" />
          </div>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="stars">{"★".repeat(t.stars)}</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.avatar}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-city">{t.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ORDER FORM ───────────────────────────── */}
      <section id="order" className="order-section page-section">
        <div className="order-inner">
          <div className="order-info">
            <div className="section-tag">✦ Place Your Order ✦</div>
            <h2>Let's Find Your <em style={{ color: "var(--crimson)", fontStyle: "italic" }}>Perfect Kurti</em></h2>
            <p>Fill in the enquiry form and our style consultant will reach out within 24 hours with personalized recommendations, sizing guidance, and a curated lookbook.</p>
            <div className="order-highlights">
              {[
                ["🚚","Free Shipping Pan India","On all orders above ₹999"],
                ["📐","Custom Sizing Available","Tailored to your measurements at no extra cost"],
                ["💳","Multiple Payment Options","UPI, Cards, Net Banking, COD — your choice"],
                ["🔄","Easy 7-Day Returns","Hassle-free returns if you're not fully satisfied"],
                ["🎁","Gift Wrapping","Beautiful packaging available for gifting orders"],
              ].map(([icon, text, sub]) => (
                <div key={text} className="order-highlight">
                  <span className="oh-icon">{icon}</span>
                  <div>
                    <div className="oh-text">{text}</div>
                    <div className="oh-sub">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-form">
            {submitted ? (
              <div className="form-success">
                <div className="success-icon">🎉</div>
                <h3>Order Enquiry Received!</h3>
                <p>Thank you, <strong>{form.name}</strong>! Your enquiry has been submitted successfully. Our style consultant will contact you at <strong>{form.email}</strong> or <strong>{form.phone}</strong> within 24 hours with a personalized lookbook and pricing.</p>
                <br />
                <button className="btn-primary" onClick={() => { setSubmitted(false); setForm({ name:"",email:"",phone:"",city:"",collection:"",size:"",occasion:"",quantity:"1",message:"",newsletter:false }); }}>Submit Another Enquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-title">📋 Your Order Details</div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input name="name" className={`form-input ${formErrors.name ? "error" : ""}`} placeholder="e.g. Priya Sharma" value={form.name} onChange={handleFormChange} />
                    {formErrors.name && <div className="form-error">{formErrors.name}</div>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input name="email" type="email" className={`form-input ${formErrors.email ? "error" : ""}`} placeholder="priya@email.com" value={form.email} onChange={handleFormChange} />
                    {formErrors.email && <div className="form-error">{formErrors.email}</div>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Mobile Number *</label>
                    <input name="phone" className={`form-input ${formErrors.phone ? "error" : ""}`} placeholder="9876543210" value={form.phone} onChange={handleFormChange} />
                    {formErrors.phone && <div className="form-error">{formErrors.phone}</div>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">City / Location</label>
                    <input name="city" className="form-input" placeholder="e.g. Mumbai, Delhi, Pune..." value={form.city} onChange={handleFormChange} />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Collection Interest *</label>
                  <select name="collection" className={`form-select ${formErrors.collection ? "error" : ""}`} value={form.collection} onChange={handleFormChange}>
                    <option value="">— Select a Collection —</option>
                    {COLLECTIONS_OPT.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  {formErrors.collection && <div className="form-error">{formErrors.collection}</div>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Size Required *</label>
                    <select name="size" className={`form-select ${formErrors.size ? "error" : ""}`} value={form.size} onChange={handleFormChange}>
                      <option value="">— Select Size —</option>
                      {SIZES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    {formErrors.size && <div className="form-error">{formErrors.size}</div>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Quantity</label>
                    <select name="quantity" className="form-select" value={form.quantity} onChange={handleFormChange}>
                      {["1","2","3","4","5","6-10 (Bulk)","10+ (Wholesale)"].map((q) => <option key={q}>{q}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Occasion *</label>
                  <select name="occasion" className={`form-select ${formErrors.occasion ? "error" : ""}`} value={form.occasion} onChange={handleFormChange}>
                    <option value="">— Select Occasion —</option>
                    {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
                  </select>
                  {formErrors.occasion && <div className="form-error">{formErrors.occasion}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Special Requests / Notes</label>
                  <textarea name="message" className="form-textarea" placeholder="Tell us about preferred colors, embroidery style, fabric type, or any specific design in mind..." value={form.message} onChange={handleFormChange} />
                </div>

                <label className="form-check">
                  <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleFormChange} />
                  <span>Keep me updated with new arrivals, seasonal sales, and exclusive cultural craft stories</span>
                </label>

                <button type="submit" className="btn-submit" disabled={submitting}>
                  {submitting ? "⟳ Submitting Your Enquiry..." : "Submit Order Enquiry →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── CONTACT ─────────────────────────────── */}
      <section className="contact-section page-section">
        <div className="section-header">
          <div className="section-tag" style={{ color: "var(--gold-lt)" }}>✦ Get in Touch ✦</div>
          <h2 className="section-title" style={{ color: "var(--ivory)" }}>We're Here to Help</h2>
        </div>
        <div className="contact-grid">
          {[
            ["📍","Our Location","Chandni Chowk, Old Delhi\nNew Delhi – 110006"],
            ["📞","Call / WhatsApp","+91 98765 43210\nMon – Sat, 10am–7pm IST"],
            ["📧","Email Us","hello@rangrasa.in\norders@rangrasa.in"],
            ["🕐","Store Hours","Mon – Sat: 10:00 AM – 7:00 PM\nSunday: 11:00 AM – 5:00 PM"],
          ].map(([icon, label, value]) => (
            <div key={label} className="contact-item">
              <div className="contact-icon">{icon}</div>
              <div className="contact-label">{label}</div>
              <div className="contact-value" style={{ whiteSpace: "pre-line" }}>{value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────── */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand-main">RangRasa</div>
            <div className="brand-sub">India's Finest Kurtis</div>
            <p>Connecting you directly with India's master artisans — one handcrafted kurti at a time. Authenticity, heritage, and modern style in every thread.</p>
          </div>
          <div>
            <div className="footer-heading">Collections</div>
            <ul className="footer-links">
              {["Casual Kurtis","Festive Wear","Office Kurtis","Bridal Collection","Indo-Western","Handloom"].map((l) => <li key={l}><a onClick={() => scrollTo("products")}>{l}</a></li>)}
            </ul>
          </div>
          <div>
            <div className="footer-heading">Heritage</div>
            <ul className="footer-links">
              {["Chikankari","Bandhani","Kalamkari","Phulkari","Banarasi Silk","Zardozi"].map((l) => <li key={l}><a onClick={() => scrollTo("heritage")}>{l}</a></li>)}
            </ul>
          </div>
          <div>
            <div className="footer-heading">Information</div>
            <ul className="footer-links">
              {["About Us","Sizing Guide","Shipping Policy","Return Policy","Care Instructions","Blog"].map((l) => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© 2026 RangRasa. All rights reserved. Made with ❤️ in India.</span>
          <div className="footer-social">
            {["📘","📸","🐦","▶"].map((s, i) => <button key={i} className="social-btn">{s}</button>)}
          </div>
        </div>
      </footer>

      {/* ── SCROLL TOP ──────────────────────────── */}
      <button className="scroll-top" onClick={scrollTop} title="Back to top">↑</button>
    </div>
  );
}