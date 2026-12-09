import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  ShoppingBag,
  Sun,
  Moon,
  ChevronDown,
  Check,
} from "lucide-react";
import { useToys, LANGUAGES } from "../context/ToyContext";

const NAV_LINKS = [
  { path: "/", key: "nav.home" },
  { path: "/catalog", key: "nav.catalog" },
  { path: "/about", key: "nav.about" },
  { path: "/delivery", key: "nav.delivery" },
  { path: "/contact", key: "nav.contact" },
];

const Navbar = () => {
  const {
    isAdmin,
    openLoginModal,
    logoutAdmin,
    openCart,
    cartSummary,
    theme,
    toggleTheme,
    lang,
    setLang,
    t,
  } = useToys();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const langDropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const currentLang =
    LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setLangMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target)
      ) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setLangMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogout = () => {
    logoutAdmin();
    if (location.pathname === "/admin") {
      navigate("/");
    }
  };

  return (
    <>
      <style>{`
        .ts-nav-header {
          position: sticky;
          top: 0;
          z-index: 900;
          width: 100%;
          transition: background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          background: rgba(255, 252, 248, 0.84);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 111, 97, 0.12);
        }

        .ts-nav-header.is-scrolled {
          background: rgba(255, 255, 255, 0.96);
          box-shadow: 0 10px 30px rgba(30, 27, 75, 0.06);
        }

        body.ts-dark .ts-nav-header {
          background: rgba(15, 23, 42, 0.84);
          border-bottom-color: rgba(148, 163, 184, 0.14);
        }

        body.ts-dark .ts-nav-header.is-scrolled {
          background: rgba(15, 23, 42, 0.96);
          box-shadow: 0 12px 32px rgba(2, 6, 23, 0.45);
        }

        .ts-nav-container {
          max-width: 1260px;
          margin: 0 auto;
          padding: 13px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ts-nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-weight: 800;
          font-size: 1.42rem;
          color: #1e1b4b;
          letter-spacing: -0.03em;
          flex-shrink: 0;
          transition: color 0.25s ease;
        }

        body.ts-dark .ts-nav-logo {
          color: #f8fafc;
        }

        .ts-nav-logo-badge {
          width: 39px;
          height: 39px;
          border-radius: 13px;
          background: linear-gradient(135deg, #ff6f61 0%, #ff9a44 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 18px rgba(255, 111, 97, 0.32);
        }

        .ts-nav-logo span.accent {
          color: #ff6f61;
        }

        .ts-nav-links {
          display: flex;
          align-items: center;
          gap: 3px;
          background: rgba(244, 241, 255, 0.82);
          padding: 5px;
          border-radius: 999px;
          border: 1px solid rgba(99, 102, 241, 0.1);
          transition: background 0.25s ease, border-color 0.25s ease;
        }

        body.ts-dark .ts-nav-links {
          background: rgba(30, 41, 59, 0.85);
          border-color: rgba(148, 163, 184, 0.14);
        }

        .ts-nav-link {
          position: relative;
          padding: 8px 14px;
          border-radius: 999px;
          text-decoration: none;
          font-size: 0.89rem;
          font-weight: 600;
          color: #4b5563;
          transition: color 0.25s ease;
          z-index: 1;
          white-space: nowrap;
        }

        .ts-nav-link:hover {
          color: #1e1b4b;
        }

        body.ts-dark .ts-nav-link {
          color: #cbd5e1;
        }

        body.ts-dark .ts-nav-link:hover {
          color: #ffffff;
        }

        .ts-nav-link.active {
          color: #ffffff;
        }

        .ts-nav-active-pill {
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          box-shadow: 0 6px 14px rgba(255, 111, 97, 0.3);
          z-index: -1;
        }

        .ts-nav-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* THEME TOGGLE BUTTON */
        .ts-btn-theme {
          width: 40px;
          height: 40px;
          border-radius: 13px;
          border: 1.5px solid rgba(30, 27, 75, 0.12);
          background: #ffffff;
          color: #1e1b4b;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: border-color 0.22s ease, color 0.22s ease, background 0.22s ease;
          flex-shrink: 0;
        }

        .ts-btn-theme:hover {
          border-color: #ff6f61;
          color: #ff6f61;
        }

        body.ts-dark .ts-btn-theme {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.2);
          color: #fbbf24;
        }

        body.ts-dark .ts-btn-theme:hover {
          border-color: #fbbf24;
          background: #273549;
        }

        /* LANGUAGE DROPDOWN */
        .ts-lang-wrap {
          position: relative;
        }

        .ts-lang-trigger {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          height: 40px;
          padding: 0 12px;
          border-radius: 13px;
          border: 1.5px solid rgba(30, 27, 75, 0.12);
          background: #ffffff;
          color: #1e1b4b;
          font-size: 0.84rem;
          font-weight: 700;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .ts-lang-trigger:hover {
          border-color: #6366f1;
        }

        body.ts-dark .ts-lang-trigger {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.2);
          color: #f1f5f9;
        }

        .ts-lang-chevron {
          transition: transform 0.22s ease;
          opacity: 0.75;
        }

        .ts-lang-chevron.is-open {
          transform: rotate(180deg);
        }

        .ts-lang-menu {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          min-width: 168px;
          background: #ffffff;
          border-radius: 18px;
          padding: 6px;
          border: 1px solid rgba(30, 27, 75, 0.1);
          box-shadow: 0 18px 40px rgba(15, 23, 42, 0.16);
          z-index: 1000;
          display: flex;
          flex-direction: column;
          gap: 3px;
          transform-origin: top right;
        }

        body.ts-dark .ts-lang-menu {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.18);
          box-shadow: 0 20px 44px rgba(2, 6, 23, 0.55);
        }

        .ts-lang-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          width: 100%;
          padding: 9px 12px;
          border-radius: 12px;
          border: none;
          background: transparent;
          color: #374151;
          font-size: 0.87rem;
          font-weight: 600;
          cursor: pointer;
          text-align: left;
          transition: background 0.18s ease, color 0.18s ease;
        }

        .ts-lang-option:hover {
          background: #f3f4f6;
          color: #1e1b4b;
        }

        body.ts-dark .ts-lang-option {
          color: #cbd5e1;
        }

        body.ts-dark .ts-lang-option:hover {
          background: #334155;
          color: #ffffff;
        }

        .ts-lang-option.is-selected {
          background: #fff1f0;
          color: #ff6f61;
          font-weight: 700;
        }

        body.ts-dark .ts-lang-option.is-selected {
          background: rgba(255, 111, 97, 0.18);
          color: #ff8a7a;
        }

        .ts-lang-option-left {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* CART BUTTON */
        .ts-btn-cart {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          height: 40px;
          padding: 0 14px;
          border-radius: 13px;
          border: 1.5px solid rgba(255, 111, 97, 0.24);
          background: #fff5f2;
          color: #1e1b4b;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
          white-space: nowrap;
        }

        body.ts-dark .ts-btn-cart {
          background: rgba(255, 111, 97, 0.14);
          border-color: rgba(255, 111, 97, 0.32);
          color: #f8fafc;
        }

        .ts-btn-cart:hover {
          background: #ff6f61;
          border-color: #ff6f61;
          color: #ffffff;
          box-shadow: 0 8px 18px rgba(255, 111, 97, 0.28);
        }

        .ts-btn-cart:hover .ts-cart-badge {
          background: #ffffff;
          color: #ff6f61;
        }

        .ts-cart-badge {
          min-width: 21px;
          height: 21px;
          padding: 0 6px;
          border-radius: 999px;
          background: #ff6f61;
          color: #ffffff;
          font-size: 0.74rem;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .ts-btn-admin-login {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          height: 40px;
          padding: 0 15px;
          border-radius: 13px;
          border: none;
          cursor: pointer;
          font-weight: 700;
          font-size: 0.87rem;
          color: #ffffff;
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
          box-shadow: 0 8px 20px rgba(30, 27, 75, 0.22);
          white-space: nowrap;
        }

        body.ts-dark .ts-btn-admin-login {
          background: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%);
          box-shadow: 0 8px 20px rgba(99, 102, 241, 0.28);
        }

        .ts-btn-admin-panel {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          height: 40px;
          padding: 0 14px;
          border-radius: 13px;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.87rem;
          color: #ffffff;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          box-shadow: 0 8px 18px rgba(16, 185, 129, 0.28);
          white-space: nowrap;
        }

        .ts-btn-logout {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 13px;
          border: 1px solid #fee2e2;
          background: #fff5f5;
          color: #ef4444;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        body.ts-dark .ts-btn-logout {
          background: rgba(239, 68, 68, 0.15);
          border-color: rgba(239, 68, 68, 0.3);
        }

        .ts-btn-logout:hover {
          background: #ef4444;
          color: #ffffff;
        }

        .ts-mobile-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 13px;
          border: 1.5px solid rgba(30, 27, 75, 0.12);
          background: #ffffff;
          color: #1e1b4b;
          cursor: pointer;
          flex-shrink: 0;
        }

        body.ts-dark .ts-mobile-toggle {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.2);
          color: #f8fafc;
        }

        .ts-mobile-drawer {
          background: #ffffff;
          border-bottom: 1px solid rgba(30, 27, 75, 0.08);
          padding: 16px 24px 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          overflow: hidden;
        }

        body.ts-dark .ts-mobile-drawer {
          background: #0f172a;
          border-bottom-color: rgba(148, 163, 184, 0.14);
        }

        .ts-mobile-link {
          padding: 12px 16px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
          color: #374151;
          background: #f9fafb;
        }

        body.ts-dark .ts-mobile-link {
          background: #1e293b;
          color: #e2e8f0;
        }

        .ts-mobile-link.active {
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
        }

        .ts-mobile-langs {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding-top: 8px;
          border-top: 1px solid rgba(148, 163, 184, 0.18);
        }

        .ts-mobile-lang-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 12px;
          border-radius: 10px;
          border: 1px solid #e5e7eb;
          background: #f8fafc;
          color: #374151;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
        }

        body.ts-dark .ts-mobile-lang-chip {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.2);
          color: #cbd5e1;
        }

        .ts-mobile-lang-chip.active {
          background: #ff6f61;
          border-color: #ff6f61;
          color: #ffffff;
        }

        @media (max-width: 1120px) {
          .ts-nav-links {
            display: none;
          }
          .ts-mobile-toggle {
            display: flex;
          }
        }

        @media (max-width: 620px) {
          .ts-nav-container {
            padding: 12px 14px;
            gap: 6px;
          }
          .ts-cart-label,
          .ts-admin-label {
            display: none;
          }
          .ts-btn-cart,
          .ts-btn-admin-login,
          .ts-btn-admin-panel {
            padding: 0 11px;
          }
        }
      `}</style>

      <motion.header
        className={`ts-nav-header ${scrolled ? "is-scrolled" : ""}`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="ts-nav-container">
          <Link to="/" className="ts-nav-logo">
            <motion.div
              className="ts-nav-logo-badge"
              whileHover={{ rotate: [0, -14, 14, -6, 0], scale: 1.09 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles size={20} />
            </motion.div>
            <span>
              Toy<span className="accent">Shop</span>
            </span>
          </Link>

          <nav className="ts-nav-links" aria-label="Asosiy menyu">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `ts-nav-link ${isActive ? "active" : ""}`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="toyshop-active-nav"
                        className="ts-nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                    {t(item.key)}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="ts-nav-actions">
            {/* DARK / LIGHT MODE TUGMASI */}
            <motion.button
              type="button"
              className="ts-btn-theme"
              onClick={toggleTheme}
              whileHover={{ scale: 1.07, y: -1 }}
              whileTap={{ scale: 0.9 }}
              title={
                theme === "dark" ? t("nav.lightMode") : t("nav.darkMode")
              }
              aria-label={
                theme === "dark" ? t("nav.lightMode") : t("nav.darkMode")
              }
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.22 }}
                    style={{ display: "flex" }}
                  >
                    <Sun size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.22 }}
                    style={{ display: "flex" }}
                  >
                    <Moon size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* 5 TILLI TIL TANLASH MENYUSI */}
            <div className="ts-lang-wrap" ref={langDropdownRef}>
              <motion.button
                type="button"
                className="ts-lang-trigger"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                aria-expanded={langMenuOpen}
                aria-label="Tilni tanlash"
              >
                <span>{currentLang.flag}</span>
                <span>{currentLang.short}</span>
                <ChevronDown
                  size={14}
                  className={`ts-lang-chevron ${
                    langMenuOpen ? "is-open" : ""
                  }`}
                />
              </motion.button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    className="ts-lang-menu"
                    initial={{ opacity: 0, y: 10, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  >
                    {LANGUAGES.map((item) => {
                      const isSelected = item.code === lang;
                      return (
                        <motion.button
                          key={item.code}
                          type="button"
                          className={`ts-lang-option ${
                            isSelected ? "is-selected" : ""
                          }`}
                          whileHover={{ x: 3 }}
                          onClick={() => {
                            setLang(item.code);
                            setLangMenuOpen(false);
                          }}
                        >
                          <span className="ts-lang-option-left">
                            <span>{item.flag}</span>
                            <span>{item.label}</span>
                          </span>
                          {isSelected && <Check size={15} />}
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* SAVATCHA TUGMASI (SPRING SHAKE ANIMATSIYASI BILAN) */}
            <motion.button
              type="button"
              className="ts-btn-cart"
              onClick={openCart}
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.94 }}
              aria-label={t("nav.cart")}
            >
              <motion.span
                key={`bag-${cartSummary.totalItems}`}
                style={{ display: "inline-flex" }}
                animate={
                  cartSummary.totalItems > 0
                    ? { rotate: [0, -16, 16, -10, 10, 0], scale: [1, 1.2, 1] }
                    : { rotate: 0, scale: 1 }
                }
                transition={{ duration: 0.45 }}
              >
                <ShoppingBag size={17} />
              </motion.span>
              <span className="ts-cart-label">{t("nav.cart")}</span>
              <motion.span
                key={`count-${cartSummary.totalItems}`}
                className="ts-cart-badge"
                initial={{ scale: 0.5, y: -4 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 520, damping: 18 }}
              >
                {cartSummary.totalItems}
              </motion.span>
            </motion.button>

            {/* ADMIN KIRISH / PANEL */}
            {!isAdmin ? (
              <motion.button
                type="button"
                className="ts-btn-admin-login"
                onClick={openLoginModal}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={t("nav.adminLogin")}
              >
                <ShieldCheck size={17} />
                <span className="ts-admin-label">{t("nav.adminLogin")}</span>
              </motion.button>
            ) : (
              <>
                <motion.div whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/admin"
                    className="ts-btn-admin-panel"
                    aria-label={t("nav.adminPanel")}
                  >
                    <LayoutDashboard size={16} />
                    <span className="ts-admin-label">{t("nav.adminPanel")}</span>
                  </Link>
                </motion.div>
                <motion.button
                  type="button"
                  className="ts-btn-logout"
                  onClick={handleLogout}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  title={t("nav.logout")}
                  aria-label={t("nav.logout")}
                >
                  <LogOut size={17} />
                </motion.button>
              </>
            )}

            <motion.button
              type="button"
              className="ts-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              whileTap={{ scale: 0.92 }}
              aria-label="Menyu"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </motion.button>
          </div>
        </div>

        {/* MOBIL MENYU */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="ts-mobile-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `ts-mobile-link ${isActive ? "active" : ""}`
                  }
                >
                  {t(item.key)}
                </NavLink>
              ))}

              <div className="ts-mobile-langs">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    className={`ts-mobile-lang-chip ${
                      item.code === lang ? "active" : ""
                    }`}
                    onClick={() => {
                      setLang(item.code);
                      setMobileOpen(false);
                    }}
                  >
                    <span>{item.flag}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Navbar;