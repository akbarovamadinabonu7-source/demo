import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck,
  Gift,
  Star,
  Eye,
  X,
  CheckCircle2,
  PhoneCall,
  ShoppingBag,
  Check,
} from "lucide-react";
import { useToys } from "../context/ToyContext";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Ekologik va xavfsiz",
    desc: "Tabiiy yog‘och, gipoallergen paxta va bolalar salomatligi uchun bezarar bo‘yoqlardan tayyorlangan.",
    color: "#10b981",
    bg: "#ecfdf5",
  },
  {
    icon: Sparkles,
    title: "Rivojlantiruvchi dizayn",
    desc: "Montessori va STEM metodikasi asosida bolaning mantiqiy fikrlashi hamda motorikasini oshiradi.",
    color: "#6366f1",
    bg: "#eef2ff",
  },
  {
    icon: Truck,
    title: "Tezkor yetkazib berish",
    desc: "Toshkent bo‘ylab kun davomida, viloyatlarga esa 1–2 ish kuni ichida ehtiyotkorlik bilan yetkaziladi.",
    color: "#ff6f61",
    bg: "#fff1f0",
  },
  {
    icon: Gift,
    title: "Bepul sovg‘a qadoqlash",
    desc: "Har bir buyurtma bayramona lentalar va tabrik otkritkasi bilan bepul bezatib beriladi.",
    color: "#f59e0b",
    bg: "#fffbeb",
  },
];

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80";

const formatPrice = (price) =>
  new Intl.NumberFormat("uz-UZ").format(price) + " so‘m";

const Home = () => {
  const { toys, cart, addToCart, openCart } = useToys();
  const [selectedToy, setSelectedToy] = useState(null);

  const featuredToys = toys.slice(0, 4);

  const getItemQtyInCart = (id) => {
    const found = cart.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  return (
    <>
      <style>{`
        .ts-home {
          overflow-x: hidden;
        }

        /* HERO SECTION */
        .ts-hero {
          position: relative;
          max-width: 1240px;
          margin: 0 auto;
          padding: 56px 24px 76px;
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          align-items: center;
          gap: 48px;
        }

        .ts-hero-blob {
          position: absolute;
          width: 440px;
          height: 440px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255, 111, 97, 0.16) 0%,
            rgba(255, 154, 68, 0.06) 45%,
            transparent 70%
          );
          top: -60px;
          left: -100px;
          pointer-events: none;
          z-index: 0;
        }

        .ts-hero-content {
          position: relative;
          z-index: 1;
        }

        .ts-hero-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 999px;
          background: #fff1f0;
          border: 1px solid rgba(255, 111, 97, 0.24);
          color: #e11d48;
          font-size: 0.86rem;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .ts-hero-title {
          margin: 0 0 20px;
          font-size: clamp(2.25rem, 4.3vw, 3.6rem);
          font-weight: 900;
          line-height: 1.12;
          color: #1e1b4b;
          letter-spacing: -0.03em;
        }

        .ts-hero-title span.highlight {
          background: linear-gradient(135deg, #ff6f61 0%, #ff9a44 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ts-hero-desc {
          margin: 0 0 32px;
          font-size: 1.08rem;
          line-height: 1.7;
          color: #4b5563;
          max-width: 540px;
        }

        .ts-hero-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
          margin-bottom: 40px;
        }

        .ts-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 28px;
          border-radius: 16px;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
          text-decoration: none;
          font-weight: 700;
          font-size: 1rem;
          box-shadow: 0 14px 28px rgba(255, 111, 97, 0.32);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .ts-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 18px 34px rgba(255, 111, 97, 0.4);
        }

        .ts-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 15px 24px;
          border-radius: 16px;
          background: #ffffff;
          color: #1e1b4b;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.98rem;
          border: 1.5px solid rgba(30, 27, 75, 0.14);
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .ts-btn-secondary:hover {
          border-color: #1e1b4b;
          background: #f8fafc;
        }

        .ts-hero-stats {
          display: flex;
          align-items: center;
          gap: 28px;
          padding-top: 24px;
          border-top: 1px solid rgba(30, 27, 75, 0.08);
        }

        .ts-stat-item strong {
          display: block;
          font-size: 1.45rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-stat-item span {
          font-size: 0.85rem;
          color: #6b7280;
          font-weight: 500;
        }

        /* HERO VISUAL */
        .ts-hero-visual {
          position: relative;
          z-index: 1;
        }

        .ts-hero-card-main {
          position: relative;
          border-radius: 32px;
          overflow: hidden;
          background: linear-gradient(145deg, #fff5f2 0%, #eef2ff 100%);
          padding: 14px;
          box-shadow: 0 28px 60px rgba(30, 27, 75, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.8);
        }

        .ts-hero-card-main img {
          width: 100%;
          height: 440px;
          object-fit: cover;
          border-radius: 24px;
          display: block;
        }

        .ts-floating-badge {
          position: absolute;
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(12px);
          padding: 12px 16px;
          border-radius: 18px;
          box-shadow: 0 16px 32px rgba(15, 23, 42, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.9);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ts-floating-top {
          top: 28px;
          left: -22px;
        }

        .ts-floating-bottom {
          bottom: 28px;
          right: -18px;
        }

        .ts-floating-icon {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ts-floating-text strong {
          display: block;
          font-size: 0.88rem;
          color: #1e1b4b;
        }

        .ts-floating-text span {
          font-size: 0.78rem;
          color: #6b7280;
        }

        /* SECTIONS COMMON */
        .ts-section {
          max-width: 1240px;
          margin: 0 auto;
          padding: 64px 24px;
        }

        .ts-section-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 36px;
          flex-wrap: wrap;
        }

        .ts-section-tag {
          display: inline-block;
          font-size: 0.82rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #ff6f61;
          margin-bottom: 8px;
        }

        .ts-section-title {
          margin: 0;
          font-size: clamp(1.7rem, 3vw, 2.3rem);
          font-weight: 800;
          color: #1e1b4b;
          letter-spacing: -0.02em;
        }

        /* FEATURES GRID */
        .ts-features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .ts-feature-card {
          background: #ffffff;
          border-radius: 24px;
          padding: 26px 22px;
          border: 1px solid rgba(30, 27, 75, 0.07);
          box-shadow: 0 10px 28px rgba(30, 27, 75, 0.04);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .ts-feature-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 36px rgba(30, 27, 75, 0.09);
        }

        .ts-feature-icon {
          width: 50px;
          height: 50px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
        }

        .ts-feature-card h3 {
          margin: 0 0 10px;
          font-size: 1.08rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-feature-card p {
          margin: 0;
          font-size: 0.91rem;
          line-height: 1.6;
          color: #6b7280;
        }

        /* FEATURED TOYS GRID */
        .ts-toys-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .ts-toy-card {
          background: #ffffff;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 12px 30px rgba(30, 27, 75, 0.05);
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .ts-toy-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 22px 42px rgba(30, 27, 75, 0.11);
        }

        .ts-toy-img-wrap {
          position: relative;
          height: 220px;
          overflow: hidden;
          background: #f3f4f6;
        }

        .ts-toy-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.45s ease;
        }

        .ts-toy-card:hover .ts-toy-img-wrap img {
          transform: scale(1.07);
        }

        .ts-toy-in-cart-pill {
          position: absolute;
          top: 12px;
          left: 12px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 10px;
          border-radius: 999px;
          background: rgba(16, 185, 129, 0.94);
          color: #ffffff;
          font-size: 0.74rem;
          font-weight: 700;
          box-shadow: 0 6px 14px rgba(16, 185, 129, 0.3);
        }

        .ts-toy-quick-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 38px;
          height: 38px;
          border-radius: 12px;
          border: none;
          background: rgba(255, 255, 255, 0.92);
          color: #1e1b4b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
          transition: all 0.2s ease;
        }

        .ts-toy-quick-btn:hover {
          background: #1e1b4b;
          color: #ffffff;
        }

        .ts-toy-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ts-toy-title {
          margin: 0 0 8px;
          font-size: 1.06rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-toy-desc {
          margin: 0 0 18px;
          font-size: 0.88rem;
          line-height: 1.55;
          color: #6b7280;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }

        .ts-toy-footer {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-top: 14px;
          border-top: 1px solid #f1f5f9;
        }

        .ts-toy-price-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ts-toy-price {
          font-size: 1.08rem;
          font-weight: 800;
          color: #ff6f61;
        }

        .ts-toy-actions-row {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 8px;
        }

        .ts-toy-cart-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 10px 14px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
          font-size: 0.84rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 6px 14px rgba(255, 111, 97, 0.25);
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }

        .ts-toy-cart-btn:hover {
          box-shadow: 0 10px 20px rgba(255, 111, 97, 0.35);
        }

        .ts-toy-detail-btn {
          padding: 10px 12px;
          border-radius: 12px;
          border: none;
          background: #eef2ff;
          color: #4f46e5;
          font-size: 0.83rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-toy-detail-btn:hover {
          background: #4f46e5;
          color: #ffffff;
        }

        /* CTA BANNER */
        .ts-cta-banner {
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%);
          border-radius: 32px;
          padding: 48px 44px;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
          position: relative;
          overflow: hidden;
          box-shadow: 0 24px 50px rgba(30, 27, 75, 0.22);
        }

        .ts-cta-content {
          max-width: 580px;
          position: relative;
          z-index: 1;
        }

        .ts-cta-content h2 {
          margin: 0 0 12px;
          font-size: clamp(1.6rem, 3vw, 2.15rem);
          font-weight: 800;
        }

        .ts-cta-content p {
          margin: 0;
          color: #c7d2fe;
          font-size: 1rem;
          line-height: 1.6;
        }

        /* QUICK VIEW MODAL */
        .ts-qv-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1150;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .ts-qv-modal {
          position: relative;
          width: 100%;
          max-width: 680px;
          background: #ffffff;
          border-radius: 28px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
          box-shadow: 0 25px 60px rgba(15, 23, 42, 0.28);
        }

        .ts-qv-img {
          width: 100%;
          height: 100%;
          min-height: 320px;
          object-fit: cover;
        }

        .ts-qv-info {
          padding: 30px 26px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 16px;
        }

        .ts-qv-close {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 36px;
          height: 36px;
          border-radius: 12px;
          border: none;
          background: rgba(255, 255, 255, 0.92);
          color: #1e1b4b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
        }

        .ts-qv-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        @media (max-width: 1024px) {
          .ts-hero {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .ts-hero-desc {
            margin-left: auto;
            margin-right: auto;
          }
          .ts-hero-actions,
          .ts-hero-stats {
            justify-content: center;
          }
          .ts-features-grid,
          .ts-toys-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .ts-features-grid,
          .ts-toys-grid {
            grid-template-columns: 1fr;
          }
          .ts-floating-top {
            left: 10px;
          }
          .ts-floating-bottom {
            right: 10px;
          }
          .ts-qv-modal {
            grid-template-columns: 1fr;
          }
          .ts-cta-banner {
            padding: 32px 24px;
          }
        }
      `}</style>

      <div className="ts-home">
        {/* 1. HERO SECTION */}
        <section className="ts-hero">
          <div className="ts-hero-blob" />

          <motion.div
            className="ts-hero-content"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="ts-hero-pill">
              <Sparkles size={16} />
              <span>Yangi 2026 Montessori &amp; STEM kolleksiyasi</span>
            </div>

            <h1 className="ts-hero-title">
              Har bir o‘yinchoqda{" "}
              <span className="highlight">sehrli bolalik</span> quvonchi
            </h1>

            <p className="ts-hero-desc">
              ToyShop — farzandingizning tasavvuri, ijodkorligi va mantiqiy
              fikrlashini rivojlantiruvchi ekologik toza hamda sifatli
              o‘yinchoqlar do‘koni.
            </p>

            <div className="ts-hero-actions">
              <Link to="/catalog" className="ts-btn-primary">
                <span>Katalogni ko‘rish</span>
                <ArrowRight size={19} />
              </Link>
              <Link to="/about" className="ts-btn-secondary">
                <span>Biz haqimizda</span>
              </Link>
            </div>

            <div className="ts-hero-stats">
              <div className="ts-stat-item">
                <strong>{toys.length}+</strong>
                <span>Saralangan o‘yinchoqlar</span>
              </div>
              <div className="ts-stat-item">
                <strong>4.9 ★</strong>
                <span>Ota-onalar bahosi</span>
              </div>
              <div className="ts-stat-item">
                <strong>24 soat</strong>
                <span>Tezkor yetkazish</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="ts-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <div className="ts-hero-card-main">
              <img
                src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=85"
                alt="ToyShop Montessori o'yinchoqlari"
              />
            </div>

            <motion.div
              className="ts-floating-badge ts-floating-top"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div
                className="ts-floating-icon"
                style={{ background: "#ecfdf5", color: "#10b981" }}
              >
                <ShieldCheck size={20} />
              </div>
              <div className="ts-floating-text">
                <strong>Sertifikatlangan sifat</strong>
                <span>Tabiiy yog‘och va paxta</span>
              </div>
            </motion.div>

            <motion.div
              className="ts-floating-badge ts-floating-bottom"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div
                className="ts-floating-icon"
                style={{ background: "#fffbeb", color: "#f59e0b" }}
              >
                <Star size={20} fill="#f59e0b" />
              </div>
              <div className="ts-floating-text">
                <strong>5 000+ mamnun oila</strong>
                <span>Butun O‘zbekiston bo‘ylab</span>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* 2. FEATURES SECTION */}
        <section className="ts-section">
          <div className="ts-section-head">
            <div>
              <span className="ts-section-tag">Nega aynan ToyShop?</span>
              <h2 className="ts-section-title">
                Bolalar uchun eng yaxshisini tanlaymiz
              </h2>
            </div>
          </div>

          <div className="ts-features-grid">
            {FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="ts-feature-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div
                    className="ts-feature-icon"
                    style={{ background: item.bg, color: item.color }}
                  >
                    <Icon size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 3. FEATURED TOYS SECTION */}
        <section className="ts-section">
          <div className="ts-section-head">
            <div>
              <span className="ts-section-tag">Top kolleksiya</span>
              <h2 className="ts-section-title">Mashhur o‘yinchoqlar</h2>
            </div>
            <Link to="/catalog" className="ts-btn-secondary">
              <span>Barchasini ko‘rish ({toys.length})</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="ts-toys-grid">
            {featuredToys.map((toy, idx) => {
              const qtyInCart = getItemQtyInCart(toy.id);
              return (
                <motion.article
                  key={toy.id}
                  className="ts-toy-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="ts-toy-img-wrap">
                    <img
                      src={toy.image}
                      alt={toy.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    {qtyInCart > 0 && (
                      <span className="ts-toy-in-cart-pill">
                        <Check size={13} /> Savatchada: {qtyInCart}
                      </span>
                    )}
                    <button
                      type="button"
                      className="ts-toy-quick-btn"
                      onClick={() => setSelectedToy(toy)}
                      title="Tezkor ko‘rish"
                    >
                      <Eye size={17} />
                    </button>
                  </div>

                  <div className="ts-toy-body">
                    <h3 className="ts-toy-title">{toy.name}</h3>
                    <p className="ts-toy-desc">{toy.description}</p>
                    <div className="ts-toy-footer">
                      <div className="ts-toy-price-row">
                        <span className="ts-toy-price">
                          {formatPrice(toy.price)}
                        </span>
                      </div>
                      <div className="ts-toy-actions-row">
                        <motion.button
                          type="button"
                          className="ts-toy-cart-btn"
                          onClick={() => addToCart(toy)}
                          whileTap={{ scale: 0.96 }}
                        >
                          <ShoppingBag size={15} />
                          <span>Savatchaga</span>
                        </motion.button>
                        <button
                          type="button"
                          className="ts-toy-detail-btn"
                          onClick={() => setSelectedToy(toy)}
                        >
                          Batafsil
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* 4. CTA BANNER */}
        <section className="ts-section">
          <motion.div
            className="ts-cta-banner"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="ts-cta-content">
              <h2>Farzandingiz yoshiga mos sovg‘a tanlashga qiynalyapsizmi?</h2>
              <p>
                Mutaxassislarimiz bolaning yoshi va qiziqishlariga qarab eng
                foydali o‘yinchoqni tanlashda bepul yordam berishadi.
              </p>
            </div>
            <Link to="/contact" className="ts-btn-primary">
              <PhoneCall size={18} />
              <span>Bepul maslahat olish</span>
            </Link>
          </motion.div>
        </section>

        {/* QUICK VIEW MODAL */}
        <AnimatePresence>
          {selectedToy && (
            <motion.div
              className="ts-qv-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedToy(null)}
            >
              <motion.div
                className="ts-qv-modal"
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="ts-qv-close"
                  onClick={() => setSelectedToy(null)}
                  aria-label="Yopish"
                >
                  <X size={18} />
                </button>

                <img
                  src={selectedToy.image}
                  alt={selectedToy.name}
                  className="ts-qv-img"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />

                <div className="ts-qv-info">
                  <div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        color: "#10b981",
                        marginBottom: "8px",
                      }}
                    >
                      <CheckCircle2 size={15} /> Sotuvda mavjud
                    </span>
                    <h3
                      style={{
                        margin: "0 0 10px",
                        fontSize: "1.35rem",
                        fontWeight: 800,
                        color: "#1e1b4b",
                      }}
                    >
                      {selectedToy.name}
                    </h3>
                    <p
                      style={{
                        margin: "0 0 16px",
                        fontSize: "1.25rem",
                        fontWeight: 800,
                        color: "#ff6f61",
                      }}
                    >
                      {formatPrice(selectedToy.price)}
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.93rem",
                        lineHeight: 1.65,
                        color: "#4b5563",
                      }}
                    >
                      {selectedToy.description}
                    </p>
                  </div>

                  <div className="ts-qv-actions">
                    <motion.button
                      type="button"
                      className="ts-btn-primary"
                      style={{ justifyContent: "center", width: "100%" }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        addToCart(selectedToy);
                        setSelectedToy(null);
                        openCart();
                      }}
                    >
                      <ShoppingBag size={18} />
                      <span>Savatchaga qo‘shish</span>
                    </motion.button>

                    {getItemQtyInCart(selectedToy.id) > 0 && (
                      <button
                        type="button"
                        className="ts-btn-secondary"
                        style={{
                          justifyContent: "center",
                          width: "100%",
                          padding: "12px 18px",
                          fontSize: "0.9rem",
                        }}
                        onClick={() => {
                          setSelectedToy(null);
                          openCart();
                        }}
                      >
                        <span>
                          Savatchani ochish ({getItemQtyInCart(selectedToy.id)}{" "}
                          dona)
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Home;