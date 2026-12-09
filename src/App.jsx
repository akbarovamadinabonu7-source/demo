import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { CheckCircle2, Info, ArrowUp } from "lucide-react";

import { ToyProvider, useToys } from "./context/ToyContext";
import Navbar from "./components/Navbar";
import LoginModal from "./components/LoginModal";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import About from "./pages/About";
import Delivery from "./pages/Delivery";
import Contact from "./pages/Contact";
import AdminPanel from "./pages/AdminPanel";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
};

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 18, scale: 0.985 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -14, scale: 0.99 }}
    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

const AppLayout = () => {
  const { toast } = useToys();
  const location = useLocation();
  const [showTopBtn, setShowTopBtn] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 340);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTopSmooth = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        :root {
          --ts-bg: #fffcf8;
          --ts-text: #1e1b4b;
          --ts-card: #ffffff;
          --ts-border: rgba(30, 27, 75, 0.08);
        }

        [data-theme="dark"] {
          --ts-bg: #0b1120;
          --ts-text: #f8fafc;
          --ts-card: #1e293b;
          --ts-border: rgba(148, 163, 184, 0.16);
        }

        *, *::before, *::after {
          box-sizing: border-box;
        }

        html, body {
          margin: 0;
          padding: 0;
          min-height: 100%;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI',
            Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: var(--ts-bg);
          color: var(--ts-text);
          transition: background 0.3s ease, color 0.3s ease;
          -webkit-font-smoothing: antialiased;
        }

        body.ts-dark {
          background: #0b1120;
          color: #f8fafc;
          color-scheme: dark;
        }

        .ts-scroll-progress {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #ff6f61 0%, #ff9a44 50%, #6366f1 100%);
          transform-origin: 0%;
          z-index: 1500;
          pointer-events: none;
        }

        .ts-app-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .ts-app-main {
          flex: 1;
        }

        .ts-scroll-top-btn {
          position: fixed;
          bottom: 26px;
          left: 26px;
          z-index: 1100;
          width: 46px;
          height: 46px;
          border-radius: 16px;
          border: none;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 14px 28px rgba(255, 111, 97, 0.38);
        }

        .ts-toast-wrap {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 1400;
          pointer-events: none;
        }

        .ts-toast-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          border-radius: 16px;
          background: #1e1b4b;
          color: #ffffff;
          font-size: 0.92rem;
          font-weight: 600;
          box-shadow: 0 18px 40px rgba(15, 23, 42, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.14);
        }

        body.ts-dark .ts-toast-card {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.24);
          box-shadow: 0 20px 45px rgba(2, 6, 23, 0.6);
        }

        .ts-toast-card.is-success {
          background: linear-gradient(135deg, #065f46 0%, #047857 100%);
        }

        @media (max-width: 540px) {
          .ts-scroll-top-btn {
            left: 16px;
            bottom: 78px;
            width: 42px;
            height: 42px;
          }
          .ts-toast-wrap {
            left: 16px;
            right: 16px;
            bottom: 16px;
          }
          .ts-toast-card {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      {/* Юқоридаги Scroll Progress чизиғи */}
      <motion.div className="ts-scroll-progress" style={{ scaleX }} />

      <div className="ts-app-shell">
        <Navbar />
        <LoginModal />
        <CartDrawer />

        <main className="ts-app-main">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <Home />
                  </PageTransition>
                }
              />
              <Route
                path="/catalog"
                element={
                  <PageTransition>
                    <Catalog />
                  </PageTransition>
                }
              />
              <Route
                path="/about"
                element={
                  <PageTransition>
                    <About />
                  </PageTransition>
                }
              />
              <Route
                path="/delivery"
                element={
                  <PageTransition>
                    <Delivery />
                  </PageTransition>
                }
              />
              <Route
                path="/contact"
                element={
                  <PageTransition>
                    <Contact />
                  </PageTransition>
                }
              />
              <Route
                path="/admin"
                element={
                  <PageTransition>
                    <AdminPanel />
                  </PageTransition>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />

        {/* Юқорига қайтиш тугмаси */}
        <AnimatePresence>
          {showTopBtn && (
            <motion.button
              type="button"
              className="ts-scroll-top-btn"
              onClick={scrollToTopSmooth}
              initial={{ opacity: 0, scale: 0.5, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 24 }}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Билдиришномалар (Toast) */}
        <div className="ts-toast-wrap" aria-live="polite">
          <AnimatePresence>
            {toast && (
              <motion.div
                key={toast.id}
                className={`ts-toast-card ${
                  toast.type === "success" ? "is-success" : ""
                }`}
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.94 }}
                transition={{ duration: 0.25 }}
              >
                {toast.type === "success" ? (
                  <CheckCircle2 size={19} color="#6ee7b7" />
                ) : (
                  <Info size={19} color="#93c5fd" />
                )}
                <span>{toast.message}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <ToyProvider>
        <ScrollToTop />
        <AppLayout />
      </ToyProvider>
    </BrowserRouter>
  );
};

export default App;