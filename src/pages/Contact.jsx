import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  User,
  Gift,
  Navigation,
  AlertCircle,
} from "lucide-react";
import { useToys } from "../context/ToyContext";

const Contact = () => {
  const { toys, showToast, t, lang, getLocalizedToy, formatPrice } = useToys();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    toyId: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const contactCards = [
    {
      icon: MapPin,
      title: t("contact.c1Title"),
      line1: t("contact.c1L1"),
      line2: t("contact.c1L2"),
      accent: "#ff6f61",
      bg: "rgba(255, 111, 97, 0.14)",
    },
    {
      icon: Phone,
      title: t("contact.c2Title"),
      line1: t("contact.c2L1"),
      line2: t("contact.c2L2"),
      accent: "#6366f1",
      bg: "rgba(99, 102, 241, 0.14)",
    },
    {
      icon: Clock,
      title: t("contact.c3Title"),
      line1: t("contact.c3L1"),
      line2: t("contact.c3L2"),
      accent: "#10b981",
      bg: "rgba(16, 185, 129, 0.14)",
    },
  ];

  const localizedToys = useMemo(
    () => toys.map((toy) => getLocalizedToy(toy)),
    [toys, lang]
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setError(t("contact.errName"));
      return;
    }

    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      setError(t("contact.errPhone"));
      return;
    }

    setSubmittedData({
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      toyId: formData.toyId,
      message: formData.message.trim(),
    });

    showToast(`${t("contact.thanks")}, ${formData.fullName.trim()}!`, "success");
    setFormData({
      fullName: "",
      phone: "",
      toyId: "",
      message: "",
    });
  };

  const submittedToyLabel = useMemo(() => {
    if (!submittedData) return "";
    if (!submittedData.toyId) return t("contact.generalConsult");
    const found = localizedToys.find(
      (item) => String(item.id) === String(submittedData.toyId)
    );
    return found ? found.name : t("contact.generalConsult");
  }, [submittedData, localizedToys, lang]);

  return (
    <>
      <style>{`
        .ts-contact-page {
          max-width: 1240px;
          margin: 0 auto;
          padding: 44px 24px 64px;
        }

        /* HERO */
        .ts-contact-hero {
          background: linear-gradient(135deg, #fff5f2 0%, #eef2ff 100%);
          border-radius: 32px;
          padding: 44px 40px;
          border: 1px solid rgba(255, 111, 97, 0.14);
          margin-bottom: 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          flex-wrap: wrap;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-contact-hero {
          background: linear-gradient(
            135deg,
            rgba(30, 41, 59, 0.96) 0%,
            rgba(30, 27, 75, 0.78) 100%
          );
          border-color: rgba(148, 163, 184, 0.16);
        }

        .ts-contact-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 16px;
          border-radius: 999px;
          background: #ffffff;
          color: #ff6f61;
          font-size: 0.85rem;
          font-weight: 700;
          margin-bottom: 14px;
          box-shadow: 0 6px 16px rgba(30, 27, 75, 0.05);
        }

        body.ts-dark .ts-contact-pill {
          background: rgba(255, 111, 97, 0.16);
          color: #ff8a7a;
          box-shadow: none;
        }

        .ts-contact-title {
          margin: 0 0 12px;
          font-size: clamp(1.95rem, 3.5vw, 2.8rem);
          font-weight: 900;
          color: #1e1b4b;
          letter-spacing: -0.03em;
        }

        body.ts-dark .ts-contact-title {
          color: #f8fafc;
        }

        .ts-contact-subtitle {
          margin: 0;
          font-size: 1.02rem;
          line-height: 1.65;
          color: #4b5563;
          max-width: 580px;
        }

        body.ts-dark .ts-contact-subtitle {
          color: #94a3b8;
        }

        /* INFO CARDS */
        .ts-contact-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          margin-bottom: 44px;
        }

        .ts-contact-card {
          background: #ffffff;
          border-radius: 24px;
          padding: 26px 24px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 10px 28px rgba(30, 27, 75, 0.04);
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-contact-card {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 12px 30px rgba(2, 6, 23, 0.35);
        }

        .ts-contact-card-icon {
          width: 50px;
          height: 50px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }

        .ts-contact-card h3 {
          margin: 0 0 8px;
          font-size: 1.1rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-contact-card h3 {
          color: #f8fafc;
        }

        .ts-contact-card p {
          margin: 0 0 4px;
          font-size: 0.94rem;
          font-weight: 700;
          color: #374151;
        }

        body.ts-dark .ts-contact-card p {
          color: #e2e8f0;
        }

        .ts-contact-card span {
          font-size: 0.86rem;
          color: #6b7280;
          line-height: 1.5;
          display: block;
        }

        body.ts-dark .ts-contact-card span {
          color: #94a3b8;
        }

        /* MAIN GRID: FORM + LOCATION CARD */
        .ts-contact-main {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 32px;
          align-items: start;
        }

        .ts-contact-form-box {
          background: #ffffff;
          border-radius: 28px;
          padding: 36px 32px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 14px 36px rgba(30, 27, 75, 0.05);
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-contact-form-box {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 16px 38px rgba(2, 6, 23, 0.4);
        }

        .ts-contact-form-title {
          margin: 0 0 8px;
          font-size: 1.45rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-contact-form-title {
          color: #f8fafc;
        }

        .ts-contact-form-desc {
          margin: 0 0 26px;
          font-size: 0.94rem;
          color: #6b7280;
          line-height: 1.55;
        }

        body.ts-dark .ts-contact-form-desc {
          color: #94a3b8;
        }

        .ts-c-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .ts-c-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .ts-c-group {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .ts-c-label {
          font-size: 0.86rem;
          font-weight: 700;
          color: #374151;
        }

        body.ts-dark .ts-c-label {
          color: #e2e8f0;
        }

        .ts-c-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .ts-c-icon {
          position: absolute;
          left: 14px;
          color: #9ca3af;
          pointer-events: none;
        }

        body.ts-dark .ts-c-icon {
          color: #64748b;
        }

        .ts-c-input,
        .ts-c-select,
        .ts-c-textarea {
          width: 100%;
          padding: 13px 14px 13px 42px;
          border-radius: 14px;
          border: 1.5px solid #e5e7eb;
          background: #f9fafb;
          font-size: 0.95rem;
          color: #111827;
          outline: none;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        body.ts-dark .ts-c-input,
        body.ts-dark .ts-c-select,
        body.ts-dark .ts-c-textarea {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #f8fafc;
        }

        body.ts-dark .ts-c-input::placeholder,
        body.ts-dark .ts-c-textarea::placeholder {
          color: #64748b;
        }

        .ts-c-textarea {
          padding-top: 13px;
          min-height: 112px;
          resize: vertical;
        }

        .ts-c-input:focus,
        .ts-c-select:focus,
        .ts-c-textarea:focus {
          background: #ffffff;
          border-color: #ff6f61;
          box-shadow: 0 0 0 4px rgba(255, 111, 97, 0.12);
        }

        body.ts-dark .ts-c-input:focus,
        body.ts-dark .ts-c-select:focus,
        body.ts-dark .ts-c-textarea:focus {
          background: #0f172a;
        }

        .ts-c-error {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 14px;
          border-radius: 13px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          font-size: 0.86rem;
          font-weight: 600;
        }

        body.ts-dark .ts-c-error {
          background: rgba(239, 68, 68, 0.16);
          border-color: rgba(239, 68, 68, 0.35);
          color: #fca5a5;
        }

        .ts-c-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 15px 26px;
          border-radius: 15px;
          border: none;
          cursor: pointer;
          font-size: 0.98rem;
          font-weight: 700;
          color: #ffffff;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          box-shadow: 0 12px 24px rgba(255, 111, 97, 0.32);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .ts-c-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 30px rgba(255, 111, 97, 0.4);
        }

        /* SUCCESS STATE */
        .ts-c-success {
          text-align: center;
          padding: 28px 18px;
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 22px;
        }

        body.ts-dark .ts-c-success {
          background: rgba(16, 185, 129, 0.12);
          border-color: rgba(52, 211, 153, 0.3);
        }

        .ts-c-success-icon {
          width: 60px;
          height: 60px;
          border-radius: 18px;
          background: #10b981;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 14px;
          box-shadow: 0 10px 22px rgba(16, 185, 129, 0.28);
        }

        .ts-c-success h3 {
          margin: 0 0 8px;
          font-size: 1.3rem;
          font-weight: 800;
          color: #065f46;
        }

        body.ts-dark .ts-c-success h3 {
          color: #6ee7b7;
        }

        .ts-c-success p {
          margin: 0 0 18px;
          font-size: 0.93rem;
          color: #047857;
          line-height: 1.55;
        }

        body.ts-dark .ts-c-success p {
          color: #a7f3d0;
        }

        .ts-c-again-btn {
          padding: 11px 20px;
          border-radius: 12px;
          border: none;
          background: #065f46;
          color: #ffffff;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
        }

        body.ts-dark .ts-c-again-btn {
          background: #10b981;
          color: #064e3b;
        }

        /* RIGHT SIDE MAP / SHOWROOM CARD */
        .ts-showroom-card {
          background: linear-gradient(145deg, #1e1b4b 0%, #312e81 100%);
          border-radius: 28px;
          padding: 32px 28px;
          color: #ffffff;
          box-shadow: 0 20px 44px rgba(30, 27, 75, 0.2);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        body.ts-dark .ts-showroom-card {
          background: linear-gradient(145deg, #1e293b 0%, #312e81 100%);
          border: 1px solid rgba(129, 140, 248, 0.24);
        }

        .ts-showroom-visual {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          height: 210px;
          border: 2px solid rgba(255, 255, 255, 0.14);
        }

        .ts-showroom-visual img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .ts-showroom-pin {
          position: absolute;
          bottom: 12px;
          left: 12px;
          right: 12px;
          background: rgba(15, 23, 42, 0.82);
          backdrop-filter: blur(8px);
          padding: 10px 14px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.84rem;
          font-weight: 600;
        }

        .ts-showroom-card h3 {
          margin: 0;
          font-size: 1.35rem;
          font-weight: 800;
        }

        .ts-showroom-card p {
          margin: 0;
          font-size: 0.93rem;
          line-height: 1.6;
          color: #c7d2fe;
        }

        .ts-showroom-perks {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          font-size: 0.88rem;
          color: #e2e8f0;
        }

        .ts-showroom-perks div {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        @media (max-width: 980px) {
          .ts-contact-cards,
          .ts-contact-main {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 580px) {
          .ts-contact-hero,
          .ts-contact-form-box {
            padding: 28px 20px;
          }
          .ts-c-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="ts-contact-page">
        {/* HERO */}
        <motion.section
          className="ts-contact-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="ts-contact-pill">
              <Sparkles size={15} />
              <span>{t("contact.pill")}</span>
            </div>
            <h1 className="ts-contact-title">{t("contact.title")}</h1>
            <p className="ts-contact-subtitle">{t("contact.subtitle")}</p>
          </div>
        </motion.section>

        {/* INFO CARDS */}
        <section className="ts-contact-cards" aria-label={t("contact.pill")}>
          {contactCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                className="ts-contact-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div
                  className="ts-contact-card-icon"
                  style={{ background: card.bg, color: card.accent }}
                >
                  <Icon size={23} />
                </div>
                <h3>{card.title}</h3>
                <p>{card.line1}</p>
                <span>{card.line2}</span>
              </motion.div>
            );
          })}
        </section>

        {/* MAIN FORM + SHOWROOM */}
        <section className="ts-contact-main">
          <motion.div
            className="ts-contact-form-box"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <h2 className="ts-contact-form-title">{t("contact.formTitle")}</h2>
            <p className="ts-contact-form-desc">{t("contact.formDesc")}</p>

            <AnimatePresence mode="wait">
              {submittedData ? (
                <motion.div
                  key="success-box"
                  className="ts-c-success"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                >
                  <div className="ts-c-success-icon">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3>
                    {t("contact.thanks")}, {submittedData.fullName}!
                  </h3>
                  <p>
                    <strong>{submittedToyLabel}</strong>{" "}
                    {t("contact.acceptedText")}{" "}
                    <strong>{submittedData.phone}</strong>
                  </p>
                  <button
                    type="button"
                    className="ts-c-again-btn"
                    onClick={() => setSubmittedData(null)}
                  >
                    {t("contact.againBtn")}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  className="ts-c-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="ts-c-row">
                    <div className="ts-c-group">
                      <label className="ts-c-label" htmlFor="ts-c-name">
                        {t("contact.nameLabel")}
                      </label>
                      <div className="ts-c-input-wrap">
                        <User size={18} className="ts-c-icon" />
                        <input
                          id="ts-c-name"
                          name="fullName"
                          type="text"
                          className="ts-c-input"
                          placeholder={t("contact.namePh")}
                          value={formData.fullName}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="ts-c-group">
                      <label className="ts-c-label" htmlFor="ts-c-phone">
                        {t("contact.phoneLabel")}
                      </label>
                      <div className="ts-c-input-wrap">
                        <Phone size={18} className="ts-c-icon" />
                        <input
                          id="ts-c-phone"
                          name="phone"
                          type="tel"
                          className="ts-c-input"
                          placeholder="+998 90 123 45 67"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="ts-c-group">
                    <label className="ts-c-label" htmlFor="ts-c-toy">
                      {t("contact.toyLabel")}
                    </label>
                    <div className="ts-c-input-wrap">
                      <Gift size={18} className="ts-c-icon" />
                      <select
                        id="ts-c-toy"
                        name="toyId"
                        className="ts-c-select"
                        value={formData.toyId}
                        onChange={handleChange}
                      >
                        <option value="">{t("contact.toyDefault")}</option>
                        {localizedToys.map((toy) => (
                          <option key={toy.id} value={toy.id}>
                            {toy.name} ({formatPrice(toy.price)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="ts-c-group">
                    <label className="ts-c-label" htmlFor="ts-c-msg">
                      {t("contact.msgLabel")}
                    </label>
                    <div
                      className="ts-c-input-wrap"
                      style={{ alignItems: "flex-start" }}
                    >
                      <MessageSquare
                        size={18}
                        className="ts-c-icon"
                        style={{ top: "15px" }}
                      />
                      <textarea
                        id="ts-c-msg"
                        name="message"
                        className="ts-c-textarea"
                        placeholder={t("contact.msgPh")}
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="ts-c-error" role="alert">
                      <AlertCircle size={17} style={{ flexShrink: 0 }} />
                      <span>{error}</span>
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    className="ts-c-submit"
                    whileTap={{ scale: 0.98 }}
                  >
                    <Send size={18} />
                    <span>{t("contact.submitBtn")}</span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* SHOWROOM SIDE CARD */}
          <motion.aside
            className="ts-showroom-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <div className="ts-showroom-visual">
              <img
                src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=85"
                alt="ToyShop Showroom"
              />
              <div className="ts-showroom-pin">
                <Navigation
                  size={17}
                  color="#ff8a5b"
                  style={{ flexShrink: 0 }}
                />
                <span>
                  {t("contact.c1L1")}, {t("contact.c1L2")}
                </span>
              </div>
            </div>

            <h3>{t("contact.showroomTitle")}</h3>
            <p>{t("contact.showroomDesc")}</p>

            <div className="ts-showroom-perks">
              <div>
                <CheckCircle2 size={17} color="#34d399" />
                <span>{t("contact.perk1")}</span>
              </div>
              <div>
                <CheckCircle2 size={17} color="#34d399" />
                <span>{t("contact.perk2")}</span>
              </div>
              <div>
                <CheckCircle2 size={17} color="#34d399" />
                <span>{t("contact.perk3")}</span>
              </div>
            </div>
          </motion.aside>
        </section>
      </div>
    </>
  );
};

export default Contact;