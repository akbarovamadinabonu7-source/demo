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
  Heart,
  Rocket,
  Puzzle,
} from "lucide-react";
import { useToys } from "../context/ToyContext";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80";

const FLOATING_TOYS = [
  {
    id: "p1",
    Icon: Star,
    color: "#f59e0b",
    bg: "rgba(245, 158, 11, 0.14)",
    top: "12%",
    left: "4%",
    size: 18,
    duration: 5.2,
    delay: 0,
  },
  {
    id: "p2",
    Icon: Heart,
    color: "#ff6f61",
    bg: "rgba(255, 111, 97, 0.14)",
    top: "68%",
    left: "2%",
    size: 17,
    duration: 6.1,
    delay: 0.6,
  },
  {
    id: "p3",
    Icon: Rocket,
    color: "#6366f1",
    bg: "rgba(99, 102, 241, 0.14)",
    top: "14%",
    left: "48%",
    size: 19,
    duration: 5.8,
    delay: 1.1,
  },
  {
    id: "p4",
    Icon: Puzzle,
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.14)",
    top: "76%",
    left: "46%",
    size: 18,
    duration: 6.4,
    delay: 0.4,
  },
];

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

const Home = () => {
  const {
    toys,
    cart,
    addToCart,
    openCart,
    t,
    getLocalizedToy,
    formatPrice,
  } = useToys();

  const [selectedToyId, setSelectedToyId] = useState(null);

  const features = [
    {
      icon: ShieldCheck,
      title: t("home.f1Title"),
      desc: t("home.f1Desc"),
      color: "#10b981",
      bg: "rgba(16, 185, 129, 0.14)",
    },
    {
      icon: Sparkles,
      title: t("home.f2Title"),
      desc: t("home.f2Desc"),
      color: "#6366f1",
      bg: "rgba(99, 102, 241, 0.14)",
    },
    {
      icon: Truck,
      title: t("home.f3Title"),
      desc: t("home.f3Desc"),
      color: "#ff6f61",
      bg: "rgba(255, 111, 97, 0.14)",
    },
    {
      icon: Gift,
      title: t("home.f4Title"),
      desc: t("home.f4Desc"),
      color: "#f59e0b",
      bg: "rgba(245, 158, 11, 0.14)",
    },
  ];

  const featuredToys = toys.slice(0, 4).map((toy) => getLocalizedToy(toy));
  const rawSelectedToy = toys.find((item) => item.id === selectedToyId) || null;
  const selectedToy = rawSelectedToy ? getLocalizedToy(rawSelectedToy) : null;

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
          width: 460px;
          height: 460px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255, 111, 97, 0.18) 0%,
            rgba(255, 154, 68, 0.06) 45%,
            transparent 70%
          );
          top: -60px;
          left: -100px;
          pointer-events: none;
          z-index: 0;
        }

        .ts-hero-blob-right {
          position: absolute;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(99, 102, 241, 0.14) 0%,
            transparent 70%
          );
          bottom: -40px;
          right: -60px;
          pointer-events: none;
          z-index: 0;
        }

        .ts-floating-particle {
          position: absolute;
          width: 40px;
          height: 40px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          z-index: 0;
          backdrop-filter: blur(4px);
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

        body.ts-dark .ts-hero-pill {
          background: rgba(255, 111, 97, 0.16);
          border-color: rgba(255, 111, 97, 0.35);
          color: #fda4af;
        }

        .ts-hero-title {
          margin: 0 0 20px;
          font-size: clamp(2.25rem, 4.3vw, 3.6rem);
          font-weight: 900;
          line-height: 1.14;
          color: #1e1b4b;
          letter-spacing: -0.03em;
        }

        body.ts-dark .ts-hero-title {
          color: #f8fafc;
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

        body.ts-dark .ts-hero-desc {
          color: #94a3b8;
        }

        .ts-hero-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
          margin-bottom: 40px;
        }

        .ts-btn-primary {
          position: relative;
          overflow: hidden;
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
          transition: box-shadow 0.22s ease;
        }

        .ts-btn-primary:hover {
          box-shadow: 0 18px 34px rgba(255, 111, 97, 0.44);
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
          transition: background 0.22s ease, border-color 0.22s ease;
        }

        .ts-btn-secondary:hover {
          border-color: #1e1b4b;
          background: #f8fafc;
        }

        body.ts-dark .ts-btn-secondary {
          background: #1e293b;
          color: #f8fafc;
          border-color: rgba(148, 163, 184, 0.22);
        }

        body.ts-dark .ts-btn-secondary:hover {
          background: #334155;
          border-color: rgba(148, 163, 184, 0.4);
        }

        .ts-hero-stats {
          display: flex;
          align-items: center;
          gap: 28px;
          padding-top: 24px;
          border-top: 1px solid rgba(30, 27, 75, 0.08);
        }

        body.ts-dark .ts-hero-stats {
          border-top-color: rgba(148, 163, 184, 0.16);
        }

        .ts-stat-item strong {
          display: block;
          font-size: 1.45rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-stat-item strong {
          color: #f8fafc;
        }

        .ts-stat-item span {
          font-size: 0.85rem;
          color: #6b7280;
          font-weight: 500;
        }

        body.ts-dark .ts-stat-item span {
          color: #94a3b8;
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

        body.ts-dark .ts-hero-card-main {
          background: linear-gradient(145deg, #1e293b 0%, #0f172a 100%);
          border-color: rgba(148, 163, 184, 0.2);
          box-shadow: 0 28px 60px rgba(2, 6, 23, 0.55);
        }

        .ts-hero-card-main img {
          width: 100%;
          height: 440px;
          object-fit: cover;
          border-radius: 24px;
          display: block;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ts-hero-card-main:hover img {
          transform: scale(1.04);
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

        body.ts-dark .ts-floating-badge {
          background: rgba(30, 41, 59, 0.94);
          border-color: rgba(148, 163, 184, 0.22);
          box-shadow: 0 16px 36px rgba(2, 6, 23, 0.5);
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

        body.ts-dark .ts-floating-text strong {
          color: #f8fafc;
        }

        .ts-floating-text span {
          font-size: 0.78rem;
          color: #6b7280;
        }

        body.ts-dark .ts-floating-text span {
          color: #94a3b8;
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

        body.ts-dark .ts-section-title {
          color: #f8fafc;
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
          transition: box-shadow 0.25s ease, background 0.25s ease, border-color 0.25s ease;
        }

        body.ts-dark .ts-feature-card {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.14);
          box-shadow: 0 12px 30px rgba(2, 6, 23, 0.35);
        }

        .ts-feature-card:hover {
          border-color: rgba(255, 111, 97, 0.3);
          box-shadow: 0 20px 40px rgba(30, 27, 75, 0.1);
        }

        .ts-feature-icon {
          width: 50px;
          height: 50px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .ts-feature-card:hover .ts-feature-icon {
          transform: scale(1.12) rotate(-6deg);
        }

        .ts-feature-card h3 {
          margin: 0 0 10px;
          font-size: 1.08rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-feature-card h3 {
          color: #f8fafc;
        }

        .ts-feature-card p {
          margin: 0;
          font-size: 0.91rem;
          line-height: 1.6;
          color: #6b7280;
        }

        body.ts-dark .ts-feature-card p {
          color: #94a3b8;
        }

        /* FEATURED TOYS GRID + SHINE SWEEP */
        .ts-toys-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .ts-toy-card {
          position: relative;
          background: #ffffff;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 12px 30px rgba(30, 27, 75, 0.05);
          display: flex;
          flex-direction: column;
          transition: box-shadow 0.25s ease, background 0.25s ease, border-color 0.25s ease;
        }

        body.ts-dark .ts-toy-card {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 14px 34px rgba(2, 6, 23, 0.4);
        }

        .ts-toy-card:hover {
          border-color: rgba(255, 111, 97, 0.34);
          box-shadow: 0 24px 46px rgba(30, 27, 75, 0.13);
        }

        /* SHINE SWEEP EFFECT */
        .ts-toy-card::after {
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

        body.ts-dark .ts-toy-card::after {
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.12) 50%,
            rgba(255, 255, 255, 0) 100%
          );
        }

        .ts-toy-card:hover::after {
          left: 165%;
        }

        .ts-toy-img-wrap {
          position: relative;
          height: 220px;
          overflow: hidden;
          background: #f3f4f6;
        }

        body.ts-dark .ts-toy-img-wrap {
          background: #0f172a;
        }

        .ts-toy-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .ts-toy-card:hover .ts-toy-img-wrap img {
          transform: scale(1.08);
        }

        .ts-toy-in-cart-pill {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 2;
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
          z-index: 2;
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
          transition: background 0.2s ease, color 0.2s ease;
        }

        body.ts-dark .ts-toy-quick-btn {
          background: rgba(15, 23, 42, 0.88);
          color: #f8fafc;
        }

        .ts-toy-quick-btn:hover {
          background: #ff6f61;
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

        body.ts-dark .ts-toy-title {
          color: #f8fafc;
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

        body.ts-dark .ts-toy-desc {
          color: #94a3b8;
        }

        .ts-toy-footer {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-top: 14px;
          border-top: 1px solid #f1f5f9;
        }

        body.ts-dark .ts-toy-footer {
          border-top-color: rgba(148, 163, 184, 0.14);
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
          transition: box-shadow 0.18s ease;
        }

        .ts-toy-cart-btn:hover {
          box-shadow: 0 10px 20px rgba(255, 111, 97, 0.38);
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
          transition: background 0.2s ease, color 0.2s ease;
        }

        body.ts-dark .ts-toy-detail-btn {
          background: rgba(99, 102, 241, 0.18);
          color: #a5b4fc;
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

        body.ts-dark .ts-cta-banner {
          background: linear-gradient(135deg, #1e293b 0%, #312e81 100%);
          border: 1px solid rgba(129, 140, 248, 0.24);
        }

        .ts-cta-orb {
          position: absolute;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 111, 97, 0.28) 0%, transparent 70%);
          right: 10%;
          top: -80px;
          pointer-events: none;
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

        body.ts-dark .ts-qv-backdrop {
          background: rgba(2, 6, 23, 0.76);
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

        body.ts-dark .ts-qv-modal {
          background: #1e293b;
          border: 1px solid rgba(148, 163, 184, 0.2);
          box-shadow: 0 28px 65px rgba(2, 6, 23, 0.65);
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

        .ts-qv-title {
          margin: 0 0 10px;
          font-size: 1.35rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-qv-title {
          color: #f8fafc;
        }

        .ts-qv-desc {
          margin: 0;
          font-size: 0.93rem;
          line-height: 1.65;
          color: #4b5563;
        }

        body.ts-dark .ts-qv-desc {
          color: #cbd5e1;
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

        body.ts-dark .ts-qv-close {
          background: rgba(15, 23, 42, 0.88);
          color: #f8fafc;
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
          .ts-floating-particle {
            display: none;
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
          <motion.div
            className="ts-hero-blob"
            animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="ts-hero-blob-right"
            animate={{ scale: [1, 1.12, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Учиб юрувчи ўйинчоқ иконкалари */}
          {FLOATING_TOYS.map((item) => {
            const ParticleIcon = item.Icon;
            return (
              <motion.div
                key={item.id}
                className="ts-floating-particle"
                style={{
                  top: item.top,
                  left: item.left,
                  background: item.bg,
                  color: item.color,
                }}
                animate={{
                  y: [0, -14, 0],
                  rotate: [0, 12, -10, 0],
                }}
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ParticleIcon size={item.size} />
              </motion.div>
            );
          })}

          <motion.div
            className="ts-hero-content"
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="ts-hero-pill" variants={heroItemVariants}>
              <motion.span
                style={{ display: "inline-flex" }}
                animate={{ rotate: [0, 18, -14, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles size={16} />
              </motion.span>
              <span>{t("home.pill")}</span>
            </motion.div>

            <motion.h1 className="ts-hero-title" variants={heroItemVariants}>
              {t("home.titleStart")}{" "}
              <span className="highlight">{t("home.titleHighlight")}</span>{" "}
              {t("home.titleEnd")}
            </motion.h1>

            <motion.p className="ts-hero-desc" variants={heroItemVariants}>
              {t("home.desc")}
            </motion.p>

            <motion.div className="ts-hero-actions" variants={heroItemVariants}>
              <motion.div whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.96 }}>
                <Link to="/catalog" className="ts-btn-primary">
                  <span>{t("home.ctaCatalog")}</span>
                  <ArrowRight size={19} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.96 }}>
                <Link to="/about" className="ts-btn-secondary">
                  <span>{t("home.ctaAbout")}</span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div className="ts-hero-stats" variants={heroItemVariants}>
              <div className="ts-stat-item">
                <strong>{toys.length}+</strong>
                <span>{t("home.statToys")}</span>
              </div>
              <div className="ts-stat-item">
                <strong>4.9 ★</strong>
                <span>{t("home.statRating")}</span>
              </div>
              <div className="ts-stat-item">
                <strong>24h</strong>
                <span>{t("home.statDelivery")}</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="ts-hero-visual"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="ts-hero-card-main"
              whileHover={{ y: -6, rotate: 0.6 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <img
                src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=85"
                alt="ToyShop Montessori"
              />
            </motion.div>

            <motion.div
              className="ts-floating-badge ts-floating-top"
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.05 }}
            >
              <div
                className="ts-floating-icon"
                style={{
                  background: "rgba(16, 185, 129, 0.16)",
                  color: "#10b981",
                }}
              >
                <ShieldCheck size={20} />
              </div>
              <div className="ts-floating-text">
                <strong>{t("home.badgeCertTitle")}</strong>
                <span>{t("home.badgeCertSub")}</span>
              </div>
            </motion.div>

            <motion.div
              className="ts-floating-badge ts-floating-bottom"
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.05 }}
            >
              <div
                className="ts-floating-icon"
                style={{
                  background: "rgba(245, 158, 11, 0.16)",
                  color: "#f59e0b",
                }}
              >
                <Star size={20} fill="#f59e0b" />
              </div>
              <div className="ts-floating-text">
                <strong>{t("home.badgeFamilyTitle")}</strong>
                <span>{t("home.badgeFamilySub")}</span>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* 2. FEATURES SECTION */}
        <section className="ts-section">
          <motion.div
            className="ts-section-head"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
          >
            <div>
              <span className="ts-section-tag">{t("home.whyTag")}</span>
              <h2 className="ts-section-title">{t("home.whyTitle")}</h2>
            </div>
          </motion.div>

          <div className="ts-features-grid">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="ts-feature-card"
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -8 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    type: "spring",
                    stiffness: 300,
                    damping: 24,
                  }}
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
          <motion.div
            className="ts-section-head"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
          >
            <div>
              <span className="ts-section-tag">{t("home.topTag")}</span>
              <h2 className="ts-section-title">{t("home.topTitle")}</h2>
            </div>
            <motion.div whileHover={{ x: 3 }} whileTap={{ scale: 0.96 }}>
              <Link to="/catalog" className="ts-btn-secondary">
                <span>
                  {t("home.viewAll")} ({toys.length})
                </span>
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </motion.div>

          <div className="ts-toys-grid">
            {featuredToys.map((toy, idx) => {
              const qtyInCart = getItemQtyInCart(toy.id);
              return (
                <motion.article
                  key={toy.id}
                  className="ts-toy-card"
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -8 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    type: "spring",
                    stiffness: 300,
                    damping: 24,
                  }}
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
                      <motion.span
                        className="ts-toy-in-cart-pill"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                      >
                        <Check size={13} /> {t("home.inCart")}: {qtyInCart}
                      </motion.span>
                    )}
                    <motion.button
                      type="button"
                      className="ts-toy-quick-btn"
                      onClick={() => setSelectedToyId(toy.id)}
                      whileHover={{ scale: 1.12, rotate: 6 }}
                      whileTap={{ scale: 0.9 }}
                      title={t("home.details")}
                    >
                      <Eye size={17} />
                    </motion.button>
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
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.94 }}
                        >
                          <ShoppingBag size={15} />
                          <span>{t("home.addToCart")}</span>
                        </motion.button>
                        <motion.button
                          type="button"
                          className="ts-toy-detail-btn"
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
          </div>
        </section>

        {/* 4. CTA BANNER */}
        <section className="ts-section">
          <motion.div
            className="ts-cta-banner"
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="ts-cta-orb"
              animate={{ scale: [1, 1.2, 1], x: [0, 18, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="ts-cta-content">
              <h2>{t("home.ctaBannerTitle")}</h2>
              <p>{t("home.ctaBannerDesc")}</p>
            </div>
            <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.96 }}>
              <Link to="/contact" className="ts-btn-primary">
                <PhoneCall size={18} />
                <span>{t("home.ctaBannerBtn")}</span>
              </Link>
            </motion.div>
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
              onClick={() => setSelectedToyId(null)}
            >
              <motion.div
                className="ts-qv-modal"
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 24 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
              >
                <motion.button
                  type="button"
                  className="ts-qv-close"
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
                      <CheckCircle2 size={15} /> {t("home.inStock")}
                    </span>
                    <h3 className="ts-qv-title">{selectedToy.name}</h3>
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
                    <p className="ts-qv-desc">{selectedToy.description}</p>
                  </div>

                  <div className="ts-qv-actions">
                    <motion.button
                      type="button"
                      className="ts-btn-primary"
                      style={{ justifyContent: "center", width: "100%" }}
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
                        className="ts-btn-secondary"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        style={{
                          justifyContent: "center",
                          width: "100%",
                          padding: "12px 18px",
                          fontSize: "0.9rem",
                        }}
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

export default Home;