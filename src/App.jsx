import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info } from "lucide-react";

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
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.28, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const AppLayout = () => {
  const { toast } = useToys();
  const location = useLocation();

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

        .ts-app-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .ts-app-main {
          flex: 1;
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