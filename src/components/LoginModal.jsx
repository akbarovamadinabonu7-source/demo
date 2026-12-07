import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  User,
  X,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { useToys } from "../context/ToyContext";

const LoginModal = () => {
  const { isLoginModalOpen, closeLoginModal, loginAdmin, t } = useToys();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoginModalOpen) {
      setUsername("");
      setPassword("");
      setShowPassword(false);
      setError("");
    }
  }, [isLoginModalOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isLoginModalOpen) {
        closeLoginModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLoginModalOpen, closeLoginModal]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError(t("login.errEmpty"));
      setShakeKey((prev) => prev + 1);
      return;
    }

    const result = loginAdmin(username, password);
    if (result.success) {
      navigate("/admin");
    } else {
      setError(result.message || t("login.errWrong"));
      setShakeKey((prev) => prev + 1);
    }
  };

  return (
    <>
      <style>{`
        .ts-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1200;
          background: rgba(15, 23, 42, 0.58);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        body.ts-dark .ts-modal-backdrop {
          background: rgba(2, 6, 23, 0.76);
        }

        .ts-modal-card {
          position: relative;
          width: 100%;
          max-width: 420px;
          background: #ffffff;
          border-radius: 28px;
          padding: 34px 30px 30px;
          box-shadow: 0 25px 60px rgba(15, 23, 42, 0.25);
          border: 1px solid rgba(255, 111, 97, 0.16);
          overflow: hidden;
          transition: background 0.25s ease, border-color 0.25s ease;
        }

        body.ts-dark .ts-modal-card {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.2);
          box-shadow: 0 28px 65px rgba(2, 6, 23, 0.65);
        }

        .ts-modal-top-bar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: linear-gradient(90deg, #ff6f61 0%, #ff9a44 50%, #6366f1 100%);
        }

        .ts-modal-close {
          position: absolute;
          top: 18px;
          right: 18px;
          width: 36px;
          height: 36px;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          background: #f9fafb;
          color: #6b7280;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        body.ts-dark .ts-modal-close {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.2);
          color: #94a3b8;
        }

        .ts-modal-close:hover {
          background: #fee2e2;
          border-color: #fecaca;
          color: #ef4444;
        }

        body.ts-dark .ts-modal-close:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.4);
          color: #f87171;
        }

        .ts-modal-icon-wrap {
          width: 58px;
          height: 58px;
          border-radius: 18px;
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          box-shadow: 0 12px 24px rgba(30, 27, 75, 0.24);
        }

        body.ts-dark .ts-modal-icon-wrap {
          background: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%);
          box-shadow: 0 12px 26px rgba(99, 102, 241, 0.35);
        }

        .ts-modal-title {
          margin: 0 0 6px;
          text-align: center;
          font-size: 1.5rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-modal-title {
          color: #f8fafc;
        }

        .ts-modal-subtitle {
          margin: 0 0 24px;
          text-align: center;
          font-size: 0.92rem;
          color: #6b7280;
          line-height: 1.45;
        }

        body.ts-dark .ts-modal-subtitle {
          color: #94a3b8;
        }

        .ts-modal-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .ts-field-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ts-field-label {
          font-size: 0.85rem;
          font-weight: 700;
          color: #374151;
        }

        body.ts-dark .ts-field-label {
          color: #e2e8f0;
        }

        .ts-input-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .ts-input-icon {
          position: absolute;
          left: 14px;
          color: #9ca3af;
          pointer-events: none;
        }

        body.ts-dark .ts-input-icon {
          color: #64748b;
        }

        .ts-modal-input {
          width: 100%;
          padding: 13px 42px 13px 42px;
          border-radius: 14px;
          border: 1.5px solid #e5e7eb;
          background: #f9fafb;
          font-size: 0.96rem;
          color: #111827;
          outline: none;
          transition: all 0.2s ease;
        }

        body.ts-dark .ts-modal-input {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #f8fafc;
        }

        body.ts-dark .ts-modal-input::placeholder {
          color: #64748b;
        }

        .ts-modal-input:focus {
          background: #ffffff;
          border-color: #ff6f61;
          box-shadow: 0 0 0 4px rgba(255, 111, 97, 0.14);
        }

        body.ts-dark .ts-modal-input:focus {
          background: #0f172a;
          border-color: #ff6f61;
          box-shadow: 0 0 0 4px rgba(255, 111, 97, 0.2);
        }

        .ts-eye-btn {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          color: #6b7280;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 4px;
        }

        body.ts-dark .ts-eye-btn {
          color: #94a3b8;
        }

        .ts-eye-btn:hover {
          color: #1e1b4b;
        }

        body.ts-dark .ts-eye-btn:hover {
          color: #ffffff;
        }

        .ts-modal-error {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 14px;
          border-radius: 12px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          font-size: 0.85rem;
          font-weight: 600;
        }

        body.ts-dark .ts-modal-error {
          background: rgba(239, 68, 68, 0.14);
          border-color: rgba(239, 68, 68, 0.35);
          color: #fca5a5;
        }

        .ts-modal-submit {
          margin-top: 4px;
          padding: 14px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          font-size: 0.98rem;
          font-weight: 700;
          color: #ffffff;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          box-shadow: 0 10px 22px rgba(255, 111, 97, 0.32);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .ts-modal-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(255, 111, 97, 0.4);
        }

        .ts-modal-hint {
          margin-top: 16px;
          padding: 10px 12px;
          border-radius: 12px;
          background: #f5f3ff;
          border: 1px dashed #c4b5fd;
          text-align: center;
          font-size: 0.82rem;
          color: #5b21b6;
          font-weight: 600;
        }

        body.ts-dark .ts-modal-hint {
          background: rgba(99, 102, 241, 0.14);
          border-color: rgba(129, 140, 248, 0.35);
          color: #c7d2fe;
        }
      `}</style>

      <AnimatePresence>
        {isLoginModalOpen && (
          <motion.div
            className="ts-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLoginModal}
          >
            <motion.div
              key={shakeKey}
              className="ts-modal-card"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                x: error ? [0, -10, 10, -7, 7, 0] : 0,
              }}
              exit={{ opacity: 0, scale: 0.92, y: 18 }}
              transition={{
                type: "spring",
                stiffness: 360,
                damping: 26,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="ts-modal-top-bar" />

              <button
                type="button"
                className="ts-modal-close"
                onClick={closeLoginModal}
                aria-label="Yopish"
              >
                <X size={18} />
              </button>

              <div className="ts-modal-icon-wrap">
                <ShieldCheck size={28} />
              </div>

              <h2 className="ts-modal-title">{t("login.title")}</h2>
              <p className="ts-modal-subtitle">{t("login.subtitle")}</p>

              <form className="ts-modal-form" onSubmit={handleSubmit}>
                <div className="ts-field-group">
                  <label className="ts-field-label" htmlFor="ts-admin-login">
                    {t("login.loginLabel")}
                  </label>
                  <div className="ts-input-box">
                    <User size={18} className="ts-input-icon" />
                    <input
                      id="ts-admin-login"
                      type="text"
                      className="ts-modal-input"
                      placeholder={t("login.loginPh")}
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        if (error) setError("");
                      }}
                      autoFocus
                    />
                  </div>
                </div>

                <div className="ts-field-group">
                  <label className="ts-field-label" htmlFor="ts-admin-pass">
                    {t("login.passLabel")}
                  </label>
                  <div className="ts-input-box">
                    <Lock size={18} className="ts-input-icon" />
                    <input
                      id="ts-admin-pass"
                      type={showPassword ? "text" : "password"}
                      className="ts-modal-input"
                      placeholder={t("login.passPh")}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError("");
                      }}
                    />
                    <button
                      type="button"
                      className="ts-eye-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label="Parolni ko'rsatish"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="ts-modal-error" role="alert">
                    <AlertCircle size={17} style={{ flexShrink: 0 }} />
                    <span>{error}</span>
                  </div>
                )}

                <motion.button
                  type="submit"
                  className="ts-modal-submit"
                  whileTap={{ scale: 0.98 }}
                >
                  {t("login.submit")}
                </motion.button>
              </form>

              <div className="ts-modal-hint">{t("login.hint")}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LoginModal;