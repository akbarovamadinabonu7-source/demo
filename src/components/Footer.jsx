import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  MapPin,
  Phone,
  Clock,
  Heart,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { useToys } from "../context/ToyContext";

const Footer = () => {
  const { isAdmin, openLoginModal } = useToys();

  return (
    <>
      <style>{`
        .ts-footer {
          background: linear-gradient(180deg, #1e1b4b 0%, #141235 100%);
          color: #e2e8f0;
          margin-top: 80px;
          position: relative;
          overflow: hidden;
        }

        .ts-footer-glow {
          position: absolute;
          width: 340px;
          height: 340px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255, 111, 97, 0.16) 0%,
            rgba(255, 111, 97, 0) 70%
          );
          top: -120px;
          right: -80px;
          pointer-events: none;
        }

        .ts-footer-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 64px 24px 28px;
          position: relative;
          z-index: 1;
        }

        .ts-footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.25fr;
          gap: 40px;
          padding-bottom: 44px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .ts-footer-brand {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .ts-footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-size: 1.5rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.03em;
        }

        .ts-footer-logo-badge {
          width: 40px;
          height: 40px;
          border-radius: 13px;
          background: linear-gradient(135deg, #ff6f61 0%, #ff9a44 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(255, 111, 97, 0.35);
        }

        .ts-footer-logo span.accent {
          color: #ff6f61;
        }

        .ts-footer-desc {
          margin: 0;
          color: #94a3b8;
          font-size: 0.94rem;
          line-height: 1.65;
          max-width: 330px;
        }

        .ts-footer-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 4px;
        }

        .ts-footer-badge {
          font-size: 0.78rem;
          font-weight: 600;
          color: #cbd5e1;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 6px 12px;
          border-radius: 999px;
        }

        .ts-footer-col-title {
          margin: 0 0 18px;
          font-size: 1rem;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 0.01em;
        }

        .ts-footer-links {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ts-footer-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          color: #94a3b8;
          font-size: 0.93rem;
          font-weight: 500;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .ts-footer-link:hover {
          color: #ff8a5b;
          transform: translateX(4px);
        }

        .ts-footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .ts-footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #cbd5e1;
          font-size: 0.91rem;
          line-height: 1.5;
        }

        .ts-footer-contact-icon {
          color: #ff6f61;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .ts-footer-admin-btn {
          margin-top: 10px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 12px;
          border: 1px solid rgba(255, 111, 97, 0.35);
          background: rgba(255, 111, 97, 0.12);
          color: #ffb4ab;
          font-size: 0.86rem;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.2s ease;
          width: fit-content;
        }

        .ts-footer-admin-btn:hover {
          background: #ff6f61;
          color: #ffffff;
          border-color: #ff6f61;
        }

        .ts-footer-bottom {
          padding-top: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          font-size: 0.86rem;
          color: #94a3b8;
        }

        .ts-footer-made {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        @media (max-width: 960px) {
          .ts-footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 32px;
          }
        }

        @media (max-width: 580px) {
          .ts-footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .ts-footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      <footer className="ts-footer">
        <div className="ts-footer-glow" />
        <div className="ts-footer-container">
          <div className="ts-footer-grid">
            {/* Brend ustuni */}
            <div className="ts-footer-brand">
              <Link to="/" className="ts-footer-logo">
                <motion.div
                  className="ts-footer-logo-badge"
                  whileHover={{ rotate: 12, scale: 1.05 }}
                >
                  <Sparkles size={20} />
                </motion.div>
                <span>
                  Toy<span className="accent">Shop</span>
                </span>
              </Link>
              <p className="ts-footer-desc">
                Bolalarning tasavvurini, mantiqiy fikrlashini va quvonchini
                oshiruvchi ekologik toza hamda zamonaviy o‘yinchoqlar olami.
              </p>
              <div className="ts-footer-badges">
                <span className="ts-footer-badge">100% Xavfsiz material</span>
                <span className="ts-footer-badge">Montessori</span>
                <span className="ts-footer-badge">Sertifikatlangan</span>
              </div>
            </div>

            {/* Sahifalar ustuni */}
            <div>
              <h4 className="ts-footer-col-title">Sahifalar</h4>
              <ul className="ts-footer-links">
                <li>
                  <Link to="/" className="ts-footer-link">
                    Bosh sahifa
                  </Link>
                </li>
                <li>
                  <Link to="/catalog" className="ts-footer-link">
                    O‘yinchoqlar katalogi
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="ts-footer-link">
                    Biz haqimizda
                  </Link>
                </li>
                <li>
                  <Link to="/delivery" className="ts-footer-link">
                    Yetkazib berish
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="ts-footer-link">
                    Bog‘lanish
                  </Link>
                </li>
              </ul>
            </div>

            {/* Xizmatlar ustuni */}
            <div>
              <h4 className="ts-footer-col-title">Mijozlar uchun</h4>
              <ul className="ts-footer-links">
                <li>
                  <Link to="/catalog" className="ts-footer-link">
                    Yangi kolleksiya <ArrowUpRight size={14} />
                  </Link>
                </li>
                <li>
                  <Link to="/delivery" className="ts-footer-link">
                    Bepul sovg‘a qadoqlash
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="ts-footer-link">
                    Sifat kafolati
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="ts-footer-link">
                    Maslahat olish
                  </Link>
                </li>
              </ul>
            </div>

            {/* Aloqa va Admin ustuni */}
            <div>
              <h4 className="ts-footer-col-title">Aloqa ma’lumotlari</h4>
              <div className="ts-footer-contact-list">
                <div className="ts-footer-contact-item">
                  <MapPin size={18} className="ts-footer-contact-icon" />
                  <span>Toshkent sh., Shayxontohur tumani, Navoiy ko‘chasi 24</span>
                </div>
                <div className="ts-footer-contact-item">
                  <Phone size={18} className="ts-footer-contact-icon" />
                  <span>+998 (90) 123-45-67</span>
                </div>
                <div className="ts-footer-contact-item">
                  <Clock size={18} className="ts-footer-contact-icon" />
                  <span>Har kuni: 09:00 — 21:00</span>
                </div>

                {isAdmin ? (
                  <Link to="/admin" className="ts-footer-admin-btn">
                    <ShieldCheck size={16} />
                    <span>Admin Panelga o‘tish</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="ts-footer-admin-btn"
                    onClick={openLoginModal}
                  >
                    <ShieldCheck size={16} />
                    <span>Boshqaruv paneli</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="ts-footer-bottom">
            <span>© {new Date().getFullYear()} ToyShop. Barcha huquqlar himoyalangan.</span>
            <span className="ts-footer-made">
              Bolalar quvonchi uchun <Heart size={15} color="#ff6f61" fill="#ff6f61" /> bilan yaratilgan
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;