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

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80";

const Catalog = () => {
  const {
    toys,
    cart,
    addToCart,
    openCart,
    t,
    lang,
    getLocalizedToy,
    formatPrice,
  } = useToys();

  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedToyId, setSelectedToyId] = useState(null);

  const priceFilters = useMemo(
    () => [
      { id: "all", label: t("catalog.filterAll") },
      { id: "under-250", label: t("catalog.filterUnder250") },
      { id: "250-400", label: t("catalog.filter250to400") },
      { id: "over-400", label: t("catalog.filterOver400") },
    ],
    [lang]
  );

  const getItemQtyInCart = (id) => {
    const found = cart.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  const localizedToys = useMemo(
    () => toys.map((toy) => getLocalizedToy(toy)),
    [toys, lang]
  );

  const filteredToys = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = localizedToys.filter((toy) => {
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
  }, [localizedToys, searchQuery, priceRange, sortBy]);

  const selectedToy = useMemo(() => {
    if (selectedToyId === null) return null;
    const raw = toys.find((item) => item.id === selectedToyId);
    return raw ? getLocalizedToy(raw) : null;
  }, [toys, selectedToyId, lang]);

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
          position: relative;
          overflow: hidden;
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
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-cat-hero {
          background: linear-gradient(
            135deg,
            rgba(30, 41, 59, 0.96) 0%,
            rgba(30, 27, 75, 0.78) 100%
          );
          border-color: rgba(148, 163, 184, 0.16);
        }

        .ts-cat-hero-orb {
          position: absolute;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255, 111, 97, 0.16) 0%,
            transparent 70%
          );
          right: -40px;
          top: -70px;
          pointer-events: none;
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

        body.ts-dark .ts-cat-badge {
          background: rgba(255, 111, 97, 0.16);
          color: #ff8a7a;
          box-shadow: none;
        }

        .ts-cat-title {
          margin: 0 0 10px;
          font-size: clamp(1.9rem, 3.4vw, 2.7rem);
          font-weight: 900;
          color: #1e1b4b;
          letter-spacing: -0.03em;
        }

        body.ts-dark .ts-cat-title {
          color: #f8fafc;
        }

        .ts-cat-subtitle {
          margin: 0;
          color: #4b5563;
          font-size: 1rem;
          max-width: 560px;
          line-height: 1.6;
        }

        body.ts-dark .ts-cat-subtitle {
          color: #94a3b8;
        }

        .ts-cat-counter-box {
          position: relative;
          z-index: 1;
          background: #ffffff;
          padding: 18px 26px;
          border-radius: 22px;
          text-align: center;
          box-shadow: 0 12px 28px rgba(30, 27, 75, 0.06);
          border: 1px solid rgba(99, 102, 241, 0.12);
          min-width: 150px;
        }

        body.ts-dark .ts-cat-counter-box {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.2);
          box-shadow: 0 12px 28px rgba(2, 6, 23, 0.45);
        }

        .ts-cat-counter-box strong {
          display: block;
          font-size: 1.95rem;
          font-weight: 900;
          color: #ff6f61;
          line-height: 1.1;
        }

        .ts-cat-counter-box span {
          font-size: 0.84rem;
          font-weight: 600;
          color: #6b7280;
        }

        body.ts-dark .ts-cat-counter-box span {
          color: #94a3b8;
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
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-cat-toolbar {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 12px 30px rgba(2, 6, 23, 0.35);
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

        body.ts-dark .ts-cat-search-icon {
          color: #64748b;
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

        body.ts-dark .ts-cat-search-input {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #f8fafc;
        }

        body.ts-dark .ts-cat-search-input::placeholder {
          color: #64748b;
        }

        .ts-cat-search-input:focus {
          background: #ffffff;
          border-color: #ff6f61;
          box-shadow: 0 0 0 4px rgba(255, 111, 97, 0.12);
        }

        body.ts-dark .ts-cat-search-input:focus {
          background: #0f172a;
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

        body.ts-dark .ts-cat-clear-search {
          background: #334155;
          color: #cbd5e1;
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

        body.ts-dark .ts-cat-sort-select {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #f8fafc;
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
          position: relative;
          padding: 8px 16px;
          border-radius: 999px;
          border: 1.5px solid #e5e7eb;
          background: #ffffff;
          color: #4b5563;
          font-size: 0.86rem;
          font-weight: 600;
          cursor: pointer;
          z-index: 1;
          transition: color 0.2s ease, border-color 0.2s ease;
        }

        body.ts-dark .ts-cat-pill {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.2);
          color: #cbd5e1;
        }

        .ts-cat-pill:hover {
          border-color: #ff6f61;
          color: #ff6f61;
        }

        .ts-cat-pill.active {
          border-color: transparent;
          color: #ffffff;
        }

        .ts-cat-pill-bg {
          position: absolute;
          inset: -1.5px;
          border-radius: 999px;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          box-shadow: 0 6px 14px rgba(255, 111, 97, 0.28);
          z-index: -1;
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

        body.ts-dark .ts-cat-reset-btn {
          background: rgba(239, 68, 68, 0.16);
          border-color: rgba(239, 68, 68, 0.35);
          color: #fca5a5;
        }

        .ts-cat-reset-btn:hover {
          background: #ef4444;
          color: #ffffff;
        }

        /* PRODUCTS GRID + SHINE SWEEP */
        .ts-cat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 26px;
        }

        .ts-cat-card {
          position: relative;
          background: #ffffff;
          border-radius: 26px;
          overflow: hidden;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 12px 30px rgba(30, 27, 75, 0.05);
          display: flex;
          flex-direction: column;
          transition: box-shadow 0.25s ease, background 0.25s ease, border-color 0.25s ease;
        }

        body.ts-dark .ts-cat-card {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 14px 34px rgba(2, 6, 23, 0.4);
        }

        .ts-cat-card:hover {
          border-color: rgba(255, 111, 97, 0.34);
          box-shadow: 0 24px 46px rgba(30, 27, 75, 0.13);
        }

        .ts-cat-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: -130%;
          width: 65%;
          height: 100%;
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.34) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: skewX(-22deg);
          pointer-events: none;
          z-index: 3;
          transition: left 0.72s cubic-bezier(0.22, 1, 0.36, 1);
        }

        body.ts-dark .ts-cat-card::after {
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.12) 50%,
            rgba(255, 255, 255, 0) 100%
          );
        }

        .ts-cat-card:hover::after {
          left: 165%;
        }

        .ts-cat-img-box {
          position: relative;
          height: 245px;
          overflow: hidden;
          background: #f3f4f6;
        }

        body.ts-dark .ts-cat-img-box {
          background: #0f172a;
        }

        .ts-cat-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ts-cat-card:hover .ts-cat-img-box img {
          transform: scale(1.07);
        }

        .ts-cat-in-cart-pill {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 2;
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
          z-index: 2;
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
          transition: background 0.2s ease, color 0.2s ease;
        }

        body.ts-dark .ts-cat-eye-btn {
          background: rgba(15, 23, 42, 0.88);
          color: #f8fafc;
        }

        .ts-cat-eye-btn:hover {
          background: #ff6f61;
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

        body.ts-dark .ts-cat-card-title {
          color: #f8fafc;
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

        body.ts-dark .ts-cat-card-desc {
          color: #94a3b8;
        }

        .ts-cat-card-footer {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-top: 16px;
          border-top: 1px solid #f1f5f9;
        }

        body.ts-dark .ts-cat-card-footer {
          border-top-color: rgba(148, 163, 184, 0.14);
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
          box-shadow: 0 12px 24px rgba(255, 111, 97, 0.38);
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
          transition: background 0.2s ease, color 0.2s ease;
        }

        body.ts-dark .ts-cat-card-btn {
          background: rgba(99, 102, 241, 0.18);
          color: #a5b4fc;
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

        body.ts-dark .ts-cat-empty {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.25);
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

        body.ts-dark .ts-cat-empty-icon {
          background: rgba(255, 111, 97, 0.16);
        }

        .ts-cat-empty h3 {
          margin: 0 0 8px;
          font-size: 1.3rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-cat-empty h3 {
          color: #f8fafc;
        }

        .ts-cat-empty p {
          margin: 0 0 22px;
          color: #6b7280;
          font-size: 0.95rem;
        }

        body.ts-dark .ts-cat-empty p {
          color: #94a3b8;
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

        body.ts-dark .ts-cat-modal-backdrop {
          background: rgba(2, 6, 23, 0.76);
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

        body.ts-dark .ts-cat-modal {
          background: #1e293b;
          border: 1px solid rgba(148, 163, 184, 0.2);
          box-shadow: 0 28px 65px rgba(2, 6, 23, 0.65);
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

        .ts-cat-modal-title {
          margin: 0 0 10px;
          font-size: 1.42rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-cat-modal-title {
          color: #f8fafc;
        }

        .ts-cat-modal-desc {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.65;
          color: #4b5563;
        }

        body.ts-dark .ts-cat-modal-desc {
          color: #cbd5e1;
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

        body.ts-dark .ts-cat-modal-close {
          background: rgba(15, 23, 42, 0.88);
          color: #f8fafc;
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

        body.ts-dark .ts-cat-open-cart-btn {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #f8fafc;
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
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="ts-cat-hero-orb"
            animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          />

          <div style={{ position: "relative", zIndex: 1 }}>
            <div className="ts-cat-badge">
              <motion.span
                style={{ display: "inline-flex" }}
                animate={{ rotate: [0, 16, -14, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles size={15} />
              </motion.span>
              <span>{t("catalog.badge")}</span>
            </div>
            <h1 className="ts-cat-title">{t("catalog.title")}</h1>
            <p className="ts-cat-subtitle">{t("catalog.subtitle")}</p>
          </div>

          <motion.div
            className="ts-cat-counter-box"
            whileHover={{ y: -3, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
          >
            <motion.strong
              key={filteredToys.length}
              initial={{ scale: 0.65, y: -6 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 450, damping: 20 }}
            >
              {filteredToys.length}
            </motion.strong>
            <span>{t("catalog.foundLabel")}</span>
          </motion.div>
        </motion.section>

        {/* SEARCH & FILTER TOOLBAR */}
        <motion.section
          className="ts-cat-toolbar"
          aria-label={t("catalog.badge")}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <div className="ts-cat-top-controls">
            <div className="ts-cat-search-wrap">
              <Search size={18} className="ts-cat-search-icon" />
              <input
                type="text"
                className="ts-cat-search-input"
                placeholder={t("catalog.searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <AnimatePresence>
                {searchQuery && (
                  <motion.button
                    type="button"
                    className="ts-cat-clear-search"
                    onClick={() => setSearchQuery("")}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    whileTap={{ scale: 0.85 }}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <div className="ts-cat-sort-wrap">
              <SlidersHorizontal size={18} color="#6366f1" />
              <select
                className="ts-cat-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort"
              >
                <option value="newest">{t("catalog.sortNewest")}</option>
                <option value="price-asc">{t("catalog.sortAsc")}</option>
                <option value="price-desc">{t("catalog.sortDesc")}</option>
              </select>
            </div>
          </div>

          <div className="ts-cat-pills">
            <div className="ts-cat-pill-list">
              {priceFilters.map((item) => {
                const isActive = priceRange === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    className={`ts-cat-pill ${isActive ? "active" : ""}`}
                    onClick={() => setPriceRange(item.id)}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ts-catalog-price-pill"
                        className="ts-cat-pill-bg"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 30,
                        }}
                      />
                    )}
                    {item.label}
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {hasActiveFilters && (
                <motion.button
                  type="button"
                  className="ts-cat-reset-btn"
                  onClick={resetFilters}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <RotateCcw size={14} />
                  <span>{t("catalog.resetFilters")}</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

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
                    initial={{ opacity: 0, scale: 0.92, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ y: -8 }}
                    transition={{
                      duration: 0.32,
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                    }}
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
                        <motion.span
                          className="ts-cat-in-cart-pill"
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                        >
                          <Check size={13} /> {t("home.inCart")}: {qtyInCart}
                        </motion.span>
                      )}
                      <motion.button
                        type="button"
                        className="ts-cat-eye-btn"
                        onClick={() => setSelectedToyId(toy.id)}
                        whileHover={{ scale: 1.12, rotate: 6 }}
                        whileTap={{ scale: 0.9 }}
                        title={t("home.details")}
                      >
                        <Eye size={18} />
                      </motion.button>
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
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.94 }}
                          >
                            <ShoppingBag size={16} />
                            <span>{t("home.addToCart")}</span>
                          </motion.button>
                          <motion.button
                            type="button"
                            className="ts-cat-card-btn"
                            onClick={() => setSelectedToyId(toy.id)}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.94 }}
                          >
                            {t("home.details")}
                          </motion.button>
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
            <motion.div
              className="ts-cat-empty-icon"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <PackageOpen size={32} />
            </motion.div>
            <h3>{t("catalog.emptyTitle")}</h3>
            <p>{t("catalog.emptyDesc")}</p>
            <motion.button
              type="button"
              className="ts-cat-add-btn"
              onClick={resetFilters}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              style={{ margin: "0 auto" }}
            >
              <RotateCcw size={15} />
              <span>{t("catalog.showAllBtn")}</span>
            </motion.button>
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
              onClick={() => setSelectedToyId(null)}
            >
              <motion.div
                className="ts-cat-modal"
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 24 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
              >
                <motion.button
                  type="button"
                  className="ts-cat-modal-close"
                  onClick={() => setSelectedToyId(null)}
                  whileHover={{ rotate: 90, scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Close"
                >
                  <X size={18} />
                </motion.button>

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
                      <CheckCircle2 size={16} /> {t("home.inStock")}
                    </span>

                    <h3 className="ts-cat-modal-title">{selectedToy.name}</h3>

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

                    <p className="ts-cat-modal-desc">
                      {selectedToy.description}
                    </p>
                  </div>

                  <div className="ts-cat-modal-actions">
                    <motion.button
                      type="button"
                      className="ts-cat-order-btn"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        addToCart(selectedToy);
                        setSelectedToyId(null);
                        openCart();
                      }}
                    >
                      <ShoppingBag size={18} />
                      <span>{t("home.addAndOpenCart")}</span>
                    </motion.button>

                    {getItemQtyInCart(selectedToy.id) > 0 && (
                      <motion.button
                        type="button"
                        className="ts-cat-open-cart-btn"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          setSelectedToyId(null);
                          openCart();
                        }}
                      >
                        <span>
                          {t("home.openCartBtn")} (
                          {getItemQtyInCart(selectedToy.id)} {t("home.pcs")})
                        </span>
                      </motion.button>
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