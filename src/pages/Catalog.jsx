import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Eye,
  X,
  CheckCircle2,
  Sparkles,
  RotateCcw,
  PackageOpen,
  ShoppingBag,
  Check,
} from "lucide-react";
import { useToys } from "../context/ToyContext";

const PRICE_FILTERS = [
  { id: "all", label: "Barchasi" },
  { id: "under-250", label: "250 000 so‘mgacha" },
  { id: "250-400", label: "250 000 – 400 000" },
  { id: "over-400", label: "400 000 dan yuqori" },
];

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80";

const formatPrice = (price) =>
  new Intl.NumberFormat("uz-UZ").format(price) + " so‘m";

const Catalog = () => {
  const { toys, cart, addToCart, openCart } = useToys();
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedToy, setSelectedToy] = useState(null);

  const getItemQtyInCart = (id) => {
    const found = cart.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  const filteredToys = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = toys.filter((toy) => {
      const matchesSearch =
        !query ||
        toy.name.toLowerCase().includes(query) ||
        toy.description.toLowerCase().includes(query);

      let matchesPrice = true;
      if (priceRange === "under-250") {
        matchesPrice = toy.price <= 250000;
      } else if (priceRange === "250-400") {
        matchesPrice = toy.price > 250000 && toy.price <= 400000;
      } else if (priceRange === "over-400") {
        matchesPrice = toy.price > 400000;
      }

      return matchesSearch && matchesPrice;
    });

    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
  }, [toys, searchQuery, priceRange, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== "" || priceRange !== "all" || sortBy !== "newest";

  const resetFilters = () => {
    setSearchQuery("");
    setPriceRange("all");
    setSortBy("newest");
  };

  return (
    <>
      <style>{`
        .ts-catalog-page {
          max-width: 1240px;
          margin: 0 auto;
          padding: 44px 24px 64px;
        }

        .ts-cat-hero {
          background: linear-gradient(135deg, #fff5f2 0%, #eef2ff 100%);
          border-radius: 30px;
          padding: 42px 36px;
          margin-bottom: 32px;
          border: 1px solid rgba(255, 111, 97, 0.14);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .ts-cat-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 7px 14px;
          border-radius: 999px;
          background: #ffffff;
          color: #ff6f61;
          font-size: 0.84rem;
          font-weight: 700;
          margin-bottom: 12px;
          box-shadow: 0 6px 16px rgba(30, 27, 75, 0.05);
        }

        .ts-cat-title {
          margin: 0 0 10px;
          font-size: clamp(1.9rem, 3.4vw, 2.7rem);
          font-weight: 900;
          color: #1e1b4b;
          letter-spacing: -0.03em;
        }

        .ts-cat-subtitle {
          margin: 0;
          color: #4b5563;
          font-size: 1rem;
          max-width: 560px;
          line-height: 1.6;
        }

        .ts-cat-counter-box {
          background: #ffffff;
          padding: 18px 26px;
          border-radius: 22px;
          text-align: center;
          box-shadow: 0 12px 28px rgba(30, 27, 75, 0.06);
          border: 1px solid rgba(99, 102, 241, 0.12);
        }

        .ts-cat-counter-box strong {
          display: block;
          font-size: 1.9rem;
          font-weight: 900;
          color: #ff6f61;
          line-height: 1.1;
        }

        .ts-cat-counter-box span {
          font-size: 0.84rem;
          font-weight: 600;
          color: #6b7280;
        }

        /* FILTER & SEARCH TOOLBAR */
        .ts-cat-toolbar {
          background: #ffffff;
          border-radius: 24px;
          padding: 20px;
          margin-bottom: 32px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 10px 28px rgba(30, 27, 75, 0.04);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .ts-cat-top-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
        }

        .ts-cat-search-wrap {
          position: relative;
          flex: 1;
          min-width: 260px;
        }

        .ts-cat-search-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
          pointer-events: none;
        }

        .ts-cat-search-input {
          width: 100%;
          padding: 13px 40px 13px 44px;
          border-radius: 14px;
          border: 1.5px solid #e5e7eb;
          background: #f9fafb;
          font-size: 0.95rem;
          color: #111827;
          outline: none;
          transition: all 0.2s ease;
        }

        .ts-cat-search-input:focus {
          background: #ffffff;
          border-color: #ff6f61;
          box-shadow: 0 0 0 4px rgba(255, 111, 97, 0.12);
        }

        .ts-cat-clear-search {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: #e5e7eb;
          color: #4b5563;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .ts-cat-sort-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ts-cat-sort-select {
          padding: 13px 16px;
          border-radius: 14px;
          border: 1.5px solid #e5e7eb;
          background: #f9fafb;
          font-size: 0.92rem;
          font-weight: 600;
          color: #1e1b4b;
          outline: none;
          cursor: pointer;
        }

        .ts-cat-sort-select:focus {
          border-color: #6366f1;
        }

        .ts-cat-pills {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .ts-cat-pill-list {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .ts-cat-pill {
          padding: 8px 16px;
          border-radius: 999px;
          border: 1.5px solid #e5e7eb;
          background: #ffffff;
          color: #4b5563;
          font-size: 0.86rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-cat-pill:hover {
          border-color: #ff6f61;
          color: #ff6f61;
        }

        .ts-cat-pill.active {
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          border-color: transparent;
          color: #ffffff;
          box-shadow: 0 6px 14px rgba(255, 111, 97, 0.28);
        }

        .ts-cat-reset-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 11px;
          border: 1px solid #fee2e2;
          background: #fff5f5;
          color: #ef4444;
          font-size: 0.84rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-cat-reset-btn:hover {
          background: #ef4444;
          color: #ffffff;
        }

        /* PRODUCTS GRID */
        .ts-cat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 26px;
        }

        .ts-cat-card {
          background: #ffffff;
          border-radius: 26px;
          overflow: hidden;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 12px 30px rgba(30, 27, 75, 0.05);
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .ts-cat-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 22px 44px rgba(30, 27, 75, 0.11);
        }

        .ts-cat-img-box {
          position: relative;
          height: 245px;
          overflow: hidden;
          background: #f3f4f6;
        }

        .ts-cat-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.45s ease;
        }

        .ts-cat-card:hover .ts-cat-img-box img {
          transform: scale(1.06);
        }

        .ts-cat-in-cart-pill {
          position: absolute;
          top: 14px;
          left: 14px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 11px;
          border-radius: 999px;
          background: rgba(16, 185, 129, 0.94);
          color: #ffffff;
          font-size: 0.76rem;
          font-weight: 700;
          box-shadow: 0 6px 14px rgba(16, 185, 129, 0.3);
        }

        .ts-cat-eye-btn {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 40px;
          height: 40px;
          border-radius: 13px;
          border: none;
          background: rgba(255, 255, 255, 0.94);
          color: #1e1b4b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
          transition: all 0.2s ease;
        }

        .ts-cat-eye-btn:hover {
          background: #1e1b4b;
          color: #ffffff;
        }

        .ts-cat-card-body {
          padding: 22px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ts-cat-card-title {
          margin: 0 0 10px;
          font-size: 1.15rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-cat-card-desc {
          margin: 0 0 20px;
          font-size: 0.91rem;
          line-height: 1.6;
          color: #6b7280;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }

        .ts-cat-card-footer {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-top: 16px;
          border-top: 1px solid #f1f5f9;
        }

        .ts-cat-card-price {
          font-size: 1.16rem;
          font-weight: 800;
          color: #ff6f61;
        }

        .ts-cat-card-actions {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 10px;
        }

        .ts-cat-add-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 11px 16px;
          border-radius: 13px;
          border: none;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
          font-size: 0.88rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(255, 111, 97, 0.26);
          transition: box-shadow 0.2s ease;
        }

        .ts-cat-add-btn:hover {
          box-shadow: 0 12px 24px rgba(255, 111, 97, 0.36);
        }

        .ts-cat-card-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 11px 15px;
          border-radius: 13px;
          border: none;
          background: #eef2ff;
          color: #4f46e5;
          font-size: 0.86rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-cat-card-btn:hover {
          background: #4f46e5;
          color: #ffffff;
        }

        /* EMPTY STATE */
        .ts-cat-empty {
          text-align: center;
          padding: 64px 24px;
          background: #ffffff;
          border-radius: 28px;
          border: 1px dashed #cbd5e1;
        }

        .ts-cat-empty-icon {
          width: 68px;
          height: 68px;
          border-radius: 20px;
          background: #fff1f0;
          color: #ff6f61;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }

        .ts-cat-empty h3 {
          margin: 0 0 8px;
          font-size: 1.3rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-cat-empty p {
          margin: 0 0 22px;
          color: #6b7280;
          font-size: 0.95rem;
        }

        /* DETAIL MODAL */
        .ts-cat-modal-backdrop {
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

        .ts-cat-modal {
          position: relative;
          width: 100%;
          max-width: 720px;
          background: #ffffff;
          border-radius: 28px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
          box-shadow: 0 28px 65px rgba(15, 23, 42, 0.28);
        }

        .ts-cat-modal-img {
          width: 100%;
          height: 100%;
          min-height: 340px;
          object-fit: cover;
        }

        .ts-cat-modal-content {
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
        }

        .ts-cat-modal-close {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 38px;
          height: 38px;
          border-radius: 12px;
          border: none;
          background: rgba(255, 255, 255, 0.94);
          color: #1e1b4b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.12);
        }

        .ts-cat-modal-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ts-cat-order-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 14px 22px;
          border-radius: 15px;
          border: none;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.96rem;
          cursor: pointer;
          box-shadow: 0 12px 24px rgba(255, 111, 97, 0.32);
        }

        .ts-cat-open-cart-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 12px 18px;
          border-radius: 14px;
          border: 1.5px solid rgba(30, 27, 75, 0.14);
          background: #ffffff;
          color: #1e1b4b;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
        }

        @media (max-width: 980px) {
          .ts-cat-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .ts-cat-grid {
            grid-template-columns: 1fr;
          }
          .ts-cat-modal {
            grid-template-columns: 1fr;
          }
          .ts-cat-hero {
            padding: 28px 22px;
          }
        }
      `}</style>

      <div className="ts-catalog-page">
        {/* TOP BANNER */}
        <motion.section
          className="ts-cat-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="ts-cat-badge">
              <Sparkles size={15} />
              <span>ToyShop Katalogi</span>
            </div>
            <h1 className="ts-cat-title">Barcha o‘yinchoqlar to‘plami</h1>
            <p className="ts-cat-subtitle">
              Farzandingiz yoshi va qiziqishiga mos rivojlantiruvchi, yumshoq
              hamda ekologik toza o‘yinchoqlarni savatchaga qo‘shing.
            </p>
          </div>

          <div className="ts-cat-counter-box">
            <strong>{filteredToys.length}</strong>
            <span>ta mahsulot topildi</span>
          </div>
        </motion.section>

        {/* SEARCH & FILTER TOOLBAR */}
        <section className="ts-cat-toolbar" aria-label="Qidiruv va filtrlar">
          <div className="ts-cat-top-controls">
            <div className="ts-cat-search-wrap">
              <Search size={18} className="ts-cat-search-icon" />
              <input
                type="text"
                className="ts-cat-search-input"
                placeholder="O‘yinchoq nomi yoki izoh bo‘yicha qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="ts-cat-clear-search"
                  onClick={() => setSearchQuery("")}
                  aria-label="Qidiruvni tozalash"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="ts-cat-sort-wrap">
              <SlidersHorizontal size={18} color="#6366f1" />
              <select
                className="ts-cat-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Saralash"
              >
                <option value="newest">Saralash: Yangi qo‘shilganlar</option>
                <option value="price-asc">Narx: Arzonidan qimmatiga</option>
                <option value="price-desc">Narx: Qimmatidan arzoniga</option>
              </select>
            </div>
          </div>

          <div className="ts-cat-pills">
            <div className="ts-cat-pill-list">
              {PRICE_FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`ts-cat-pill ${
                    priceRange === item.id ? "active" : ""
                  }`}
                  onClick={() => setPriceRange(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                className="ts-cat-reset-btn"
                onClick={resetFilters}
              >
                <RotateCcw size={14} />
                <span>Filtrlarni tozalash</span>
              </button>
            )}
          </div>
        </section>

        {/* PRODUCTS GRID OR EMPTY STATE */}
        {filteredToys.length > 0 ? (
          <motion.div layout className="ts-cat-grid">
            <AnimatePresence mode="popLayout">
              {filteredToys.map((toy) => {
                const qtyInCart = getItemQtyInCart(toy.id);
                return (
                  <motion.article
                    layout
                    key={toy.id}
                    className="ts-cat-card"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="ts-cat-img-box">
                      <img
                        src={toy.image}
                        alt={toy.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                      {qtyInCart > 0 && (
                        <span className="ts-cat-in-cart-pill">
                          <Check size={13} /> Savatchada: {qtyInCart}
                        </span>
                      )}
                      <button
                        type="button"
                        className="ts-cat-eye-btn"
                        onClick={() => setSelectedToy(toy)}
                        title="Batafsil ko‘rish"
                      >
                        <Eye size={18} />
                      </button>
                    </div>

                    <div className="ts-cat-card-body">
                      <h2 className="ts-cat-card-title">{toy.name}</h2>
                      <p className="ts-cat-card-desc">{toy.description}</p>
                      <div className="ts-cat-card-footer">
                        <span className="ts-cat-card-price">
                          {formatPrice(toy.price)}
                        </span>
                        <div className="ts-cat-card-actions">
                          <motion.button
                            type="button"
                            className="ts-cat-add-btn"
                            onClick={() => addToCart(toy)}
                            whileTap={{ scale: 0.96 }}
                          >
                            <ShoppingBag size={16} />
                            <span>Savatchaga</span>
                          </motion.button>
                          <button
                            type="button"
                            className="ts-cat-card-btn"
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
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            className="ts-cat-empty"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="ts-cat-empty-icon">
              <PackageOpen size={32} />
            </div>
            <h3>Mos o‘yinchoq topilmadi</h3>
            <p>
              Qidiruv so‘zini o‘zgartirib ko‘ring yoki barcha filtrlarni
              bekor qiling.
            </p>
            <button
              type="button"
              className="ts-cat-add-btn"
              onClick={resetFilters}
              style={{ margin: "0 auto" }}
            >
              <RotateCcw size={15} />
              <span>Barcha o‘yinchoqlarni ko‘rsatish</span>
            </button>
          </motion.div>
        )}

        {/* DETAIL MODAL */}
        <AnimatePresence>
          {selectedToy && (
            <motion.div
              className="ts-cat-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedToy(null)}
            >
              <motion.div
                className="ts-cat-modal"
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="ts-cat-modal-close"
                  onClick={() => setSelectedToy(null)}
                  aria-label="Yopish"
                >
                  <X size={18} />
                </button>

                <img
                  src={selectedToy.image}
                  alt={selectedToy.name}
                  className="ts-cat-modal-img"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />

                <div className="ts-cat-modal-content">
                  <div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        color: "#10b981",
                        marginBottom: "10px",
                      }}
                    >
                      <CheckCircle2 size={16} /> Do‘konda mavjud
                    </span>

                    <h3
                      style={{
                        margin: "0 0 10px",
                        fontSize: "1.42rem",
                        fontWeight: 800,
                        color: "#1e1b4b",
                      }}
                    >
                      {selectedToy.name}
                    </h3>

                    <p
                      style={{
                        margin: "0 0 18px",
                        fontSize: "1.32rem",
                        fontWeight: 800,
                        color: "#ff6f61",
                      }}
                    >
                      {formatPrice(selectedToy.price)}
                    </p>

                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.95rem",
                        lineHeight: 1.65,
                        color: "#4b5563",
                      }}
                    >
                      {selectedToy.description}
                    </p>
                  </div>

                  <div className="ts-cat-modal-actions">
                    <motion.button
                      type="button"
                      className="ts-cat-order-btn"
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
                        className="ts-cat-open-cart-btn"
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

export default Catalog;