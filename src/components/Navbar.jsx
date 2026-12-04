import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import { useToys } from "../context/ToyContext";

const NAV_LINKS = [
  { path: "/", label: "Bosh sahifa" },
  { path: "/catalog", label: "Katalog" },
  { path: "/about", label: "Biz haqimizda" },
  { path: "/delivery", label: "Yetkazib berish" },
  { path: "/contact", label: "Aloqa" },
];

const Navbar = () => {
  const {
    isAdmin,
    openLoginModal,
    logoutAdmin,
    openCart,
    cartSummary,
  } = useToys();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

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
          transition: all 0.3s ease;
          background: rgba(255, 252, 248, 0.82);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 111, 97, 0.12);
        }

        .ts-nav-header.is-scrolled {
          background: rgba(255, 255, 255, 0.95);
          box-shadow: 0 10px 30px rgba(30, 27, 75, 0.06);
        }

        .ts-nav-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 14px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
        }

        .ts-nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-weight: 800;
          font-size: 1.45rem;
          color: #1e1b4b;
          letter-spacing: -0.03em;
          flex-shrink: 0;
        }

        .ts-nav-logo-badge {
          width: 40px;
          height: 40px;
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
          gap: 4px;
          background: rgba(244, 241, 255, 0.78);
          padding: 6px;
          border-radius: 999px;
          border: 1px solid rgba(99, 102, 241, 0.1);
        }

        .ts-nav-link {
          position: relative;
          padding: 8px 15px;
          border-radius: 999px;
          text-decoration: none;
          font-size: 0.91rem;
          font-weight: 600;
          color: #4b5563;
          transition: color 0.25s ease;
          z-index: 1;
          white-space: nowrap;
        }

        .ts-nav-link:hover {
          color: #1e1b4b;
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
          gap: 10px;
        }

        /* CART BUTTON */
        .ts-btn-cart {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 15px;
          border-radius: 14px;
          border: 1.5px solid rgba(255, 111, 97, 0.24);
          background: #fff5f2;
          color: #1e1b4b;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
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
          min-width: 22px;
          height: 22px;
          padding: 0 6px;
          border-radius: 999px;
          background: #ff6f61;
          color: #ffffff;
          font-size: 0.76rem;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .ts-btn-admin-login {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 17px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          font-weight: 700;
          font-size: 0.89rem;
          color: #ffffff;
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
          box-shadow: 0 8px 20px rgba(30, 27, 75, 0.22);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          white-space: nowrap;
        }

        .ts-btn-admin-login:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(30, 27, 75, 0.28);
        }

        .ts-btn-admin-panel {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 15px;
          border-radius: 13px;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.88rem;
          color: #ffffff;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          box-shadow: 0 8px 18px rgba(16, 185, 129, 0.28);
          white-space: nowrap;
        }

        .ts-btn-logout {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 12px;
          border: 1px solid #fee2e2;
          background: #fff5f5;
          color: #ef4444;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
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
          border-radius: 12px;
          border: 1px solid rgba(30, 27, 75, 0.12);
          background: #ffffff;
          color: #1e1b4b;
          cursor: pointer;
          flex-shrink: 0;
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

        .ts-mobile-link {
          padding: 12px 16px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
          color: #374151;
          background: #f9fafb;
        }

        .ts-mobile-link.active {
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
        }

        @media (max-width: 1040px) {
          .ts-nav-links {
            display: none;
          }
          .ts-mobile-toggle {
            display: flex;
          }
        }

        @media (max-width: 560px) {
          .ts-nav-container {
            padding: 12px 16px;
            gap: 8px;
          }
          .ts-cart-label,
          .ts-admin-label {
            display: none;
          }
          .ts-btn-cart,
          .ts-btn-admin-login,
          .ts-btn-admin-panel {
            padding: 10px 12px;
          }
        }
      `}</style>

      <header className={`ts-nav-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="ts-nav-container">
          <Link to="/" className="ts-nav-logo">
            <motion.div
              className="ts-nav-logo-badge"
              whileHover={{ rotate: [0, -10, 10, 0], scale: 1.06 }}
              transition={{ duration: 0.4 }}
            >
              <Sparkles size={21} />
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
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="ts-nav-actions">
            {/* SAVATCHA TUGMASI */}
            <motion.button
              type="button"
              className="ts-btn-cart"
              onClick={openCart}
              whileTap={{ scale: 0.95 }}
              aria-label="Savatchani ochish"
            >
              <ShoppingBag size={18} />
              <span className="ts-cart-label">Savatcha</span>
              <motion.span
                key={cartSummary.totalItems}
                className="ts-cart-badge"
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
              >
                {cartSummary.totalItems}
              </motion.span>
            </motion.button>

            {!isAdmin ? (
              <motion.button
                type="button"
                className="ts-btn-admin-login"
                onClick={openLoginModal}
                whileTap={{ scale: 0.96 }}
                aria-label="Admin Kirish"
              >
                <ShieldCheck size={17} />
                <span className="ts-admin-label">Admin Kirish</span>
              </motion.button>
            ) : (
              <>
                <Link
                  to="/admin"
                  className="ts-btn-admin-panel"
                  aria-label="Admin Panel"
                >
                  <LayoutDashboard size={16} />
                  <span className="ts-admin-label">Admin Panel</span>
                </Link>
                <button
                  type="button"
                  className="ts-btn-logout"
                  onClick={handleLogout}
                  title="Admin tizimidan chiqish"
                  aria-label="Chiqish"
                >
                  <LogOut size={17} />
                </button>
              </>
            )}

            <button
              type="button"
              className="ts-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menyuni ochish"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="ts-mobile-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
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
                  {item.label}
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;