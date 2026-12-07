import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Truck,
  MapPin,
  Gift,
  Clock,
  CreditCard,
  PackageCheck,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Store,
} from "lucide-react";
import { useToys } from "../context/ToyContext";

const Delivery = () => {
  const { t } = useToys();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const deliveryZones = [
    {
      icon: Truck,
      badge: t("delivery.z1Badge"),
      title: t("delivery.z1Title"),
      time: t("delivery.z1Time"),
      price: t("delivery.z1Price"),
      note: t("delivery.z1Note"),
      accent: "#ff6f61",
      bg: "rgba(255, 111, 97, 0.14)",
    },
    {
      icon: MapPin,
      badge: t("delivery.z2Badge"),
      title: t("delivery.z2Title"),
      time: t("delivery.z2Time"),
      price: t("delivery.z2Price"),
      note: t("delivery.z2Note"),
      accent: "#6366f1",
      bg: "rgba(99, 102, 241, 0.14)",
    },
    {
      icon: Store,
      badge: t("delivery.z3Badge"),
      title: t("delivery.z3Title"),
      time: t("delivery.z3Time"),
      price: t("delivery.z3Price"),
      note: t("delivery.z3Note"),
      accent: "#10b981",
      bg: "rgba(16, 185, 129, 0.14)",
    },
  ];

  const steps = [
    {
      num: "01",
      title: t("delivery.s1Title"),
      desc: t("delivery.s1Desc"),
    },
    {
      num: "02",
      title: t("delivery.s2Title"),
      desc: t("delivery.s2Desc"),
    },
    {
      num: "03",
      title: t("delivery.s3Title"),
      desc: t("delivery.s3Desc"),
    },
  ];

  const faqs = [
    {
      question: t("delivery.q1"),
      answer: t("delivery.a1"),
    },
    {
      question: t("delivery.q2"),
      answer: t("delivery.a2"),
    },
    {
      question: t("delivery.q3"),
      answer: t("delivery.a3"),
    },
    {
      question: t("delivery.q4"),
      answer: t("delivery.a4"),
    },
  ];

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <>
      <style>{`
        .ts-del-page {
          max-width: 1240px;
          margin: 0 auto;
          padding: 44px 24px 64px;
        }

        /* HERO */
        .ts-del-hero {
          background: linear-gradient(135deg, #eef2ff 0%, #fff5f2 100%);
          border-radius: 32px;
          padding: 46px 40px;
          border: 1px solid rgba(99, 102, 241, 0.14);
          margin-bottom: 44px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-del-hero {
          background: linear-gradient(
            135deg,
            rgba(30, 27, 75, 0.78) 0%,
            rgba(30, 41, 59, 0.96) 100%
          );
          border-color: rgba(148, 163, 184, 0.16);
        }

        .ts-del-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 16px;
          border-radius: 999px;
          background: #ffffff;
          color: #6366f1;
          font-size: 0.85rem;
          font-weight: 700;
          margin-bottom: 14px;
          box-shadow: 0 6px 16px rgba(30, 27, 75, 0.05);
        }

        body.ts-dark .ts-del-pill {
          background: rgba(99, 102, 241, 0.18);
          color: #a5b4fc;
          box-shadow: none;
        }

        .ts-del-title {
          margin: 0 0 14px;
          font-size: clamp(1.95rem, 3.5vw, 2.8rem);
          font-weight: 900;
          color: #1e1b4b;
          letter-spacing: -0.03em;
          max-width: 620px;
        }

        body.ts-dark .ts-del-title {
          color: #f8fafc;
        }

        .ts-del-subtitle {
          margin: 0;
          font-size: 1.02rem;
          line-height: 1.65;
          color: #4b5563;
          max-width: 580px;
        }

        body.ts-dark .ts-del-subtitle {
          color: #94a3b8;
        }

        .ts-del-gift-badge {
          background: #ffffff;
          padding: 22px 26px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 14px 32px rgba(30, 27, 75, 0.07);
          border: 1px solid rgba(255, 111, 97, 0.16);
          max-width: 340px;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-del-gift-badge {
          background: #0f172a;
          border-color: rgba(255, 111, 97, 0.25);
          box-shadow: 0 16px 36px rgba(2, 6, 23, 0.5);
        }

        .ts-del-gift-icon {
          width: 52px;
          height: 52px;
          border-radius: 16px;
          background: rgba(255, 111, 97, 0.14);
          color: #ff6f61;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ts-del-gift-badge strong {
          display: block;
          font-size: 1rem;
          color: #1e1b4b;
          margin-bottom: 4px;
        }

        body.ts-dark .ts-del-gift-badge strong {
          color: #f8fafc;
        }

        .ts-del-gift-badge span {
          font-size: 0.85rem;
          color: #6b7280;
          line-height: 1.45;
          display: block;
        }

        body.ts-dark .ts-del-gift-badge span {
          color: #94a3b8;
        }

        /* ZONES GRID */
        .ts-del-zones {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 56px;
        }

        .ts-del-zone-card {
          background: #ffffff;
          border-radius: 26px;
          padding: 30px 26px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 12px 30px rgba(30, 27, 75, 0.05);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-del-zone-card {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 14px 34px rgba(2, 6, 23, 0.4);
        }

        .ts-del-zone-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .ts-del-zone-icon {
          width: 52px;
          height: 52px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ts-del-zone-tag {
          font-size: 0.78rem;
          font-weight: 700;
          padding: 6px 12px;
          border-radius: 999px;
          background: #f8fafc;
          color: #475569;
          border: 1px solid #e2e8f0;
        }

        body.ts-dark .ts-del-zone-tag {
          background: #0f172a;
          color: #cbd5e1;
          border-color: rgba(148, 163, 184, 0.2);
        }

        .ts-del-zone-card h2 {
          margin: 0 0 14px;
          font-size: 1.22rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-del-zone-card h2 {
          color: #f8fafc;
        }

        .ts-del-zone-meta {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 16px 0;
          border-top: 1px solid #f1f5f9;
          border-bottom: 1px solid #f1f5f9;
          margin-bottom: 14px;
        }

        body.ts-dark .ts-del-zone-meta {
          border-top-color: rgba(148, 163, 184, 0.14);
          border-bottom-color: rgba(148, 163, 184, 0.14);
        }

        .ts-del-zone-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.92rem;
          color: #4b5563;
        }

        body.ts-dark .ts-del-zone-row {
          color: #94a3b8;
        }

        .ts-del-zone-row strong {
          color: #1e1b4b;
          font-weight: 800;
        }

        body.ts-dark .ts-del-zone-row strong {
          color: #f8fafc;
        }

        .ts-del-zone-note {
          margin: 0;
          font-size: 0.86rem;
          font-weight: 600;
          color: #10b981;
        }

        /* HOW IT WORKS */
        .ts-del-steps-box {
          background: #ffffff;
          border-radius: 30px;
          padding: 40px 36px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 12px 32px rgba(30, 27, 75, 0.04);
          margin-bottom: 56px;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-del-steps-box {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 14px 34px rgba(2, 6, 23, 0.4);
        }

        .ts-del-sec-head {
          margin-bottom: 30px;
        }

        .ts-del-sec-tag {
          display: inline-block;
          font-size: 0.82rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #ff6f61;
          margin-bottom: 6px;
        }

        .ts-del-sec-title {
          margin: 0;
          font-size: clamp(1.55rem, 2.8vw, 2.1rem);
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-del-sec-title {
          color: #f8fafc;
        }

        .ts-del-steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .ts-del-step {
          background: #f8fafc;
          border-radius: 22px;
          padding: 26px 24px;
          border: 1px solid #e2e8f0;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-del-step {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.16);
        }

        .ts-del-step-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 13px;
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
          color: #ffffff;
          font-weight: 800;
          font-size: 0.95rem;
          margin-bottom: 16px;
        }

        body.ts-dark .ts-del-step-num {
          background: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%);
        }

        .ts-del-step h3 {
          margin: 0 0 8px;
          font-size: 1.08rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-del-step h3 {
          color: #f8fafc;
        }

        .ts-del-step p {
          margin: 0;
          font-size: 0.91rem;
          line-height: 1.6;
          color: #6b7280;
        }

        body.ts-dark .ts-del-step p {
          color: #94a3b8;
        }

        /* FAQ ACCORDION */
        .ts-del-faq-layout {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 36px;
          align-items: start;
        }

        .ts-del-faq-side {
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
          border-radius: 28px;
          padding: 34px 30px;
          color: #ffffff;
        }

        body.ts-dark .ts-del-faq-side {
          background: linear-gradient(135deg, #1e293b 0%, #312e81 100%);
          border: 1px solid rgba(129, 140, 248, 0.24);
        }

        .ts-del-faq-side h3 {
          margin: 0 0 12px;
          font-size: 1.45rem;
          font-weight: 800;
        }

        .ts-del-faq-side p {
          margin: 0 0 24px;
          color: #c7d2fe;
          font-size: 0.94rem;
          line-height: 1.6;
        }

        .ts-del-faq-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 22px;
          border-radius: 14px;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.94rem;
          box-shadow: 0 10px 22px rgba(255, 111, 97, 0.32);
        }

        .ts-del-faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .ts-del-faq-item {
          background: #ffffff;
          border-radius: 20px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 8px 22px rgba(30, 27, 75, 0.04);
          overflow: hidden;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-del-faq-item {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 10px 26px rgba(2, 6, 23, 0.35);
        }

        .ts-del-faq-trigger {
          width: 100%;
          padding: 20px 22px;
          background: none;
          border: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          text-align: left;
          font-size: 1rem;
          font-weight: 700;
          color: #1e1b4b;
          cursor: pointer;
        }

        body.ts-dark .ts-del-faq-trigger {
          color: #f8fafc;
        }

        .ts-del-faq-chevron {
          color: #ff6f61;
          flex-shrink: 0;
          transition: transform 0.25s ease;
        }

        .ts-del-faq-chevron.is-open {
          transform: rotate(180deg);
        }

        .ts-del-faq-answer {
          padding: 0 22px 20px;
          font-size: 0.93rem;
          line-height: 1.65;
          color: #4b5563;
          margin: 0;
        }

        body.ts-dark .ts-del-faq-answer {
          color: #94a3b8;
        }

        @media (max-width: 980px) {
          .ts-del-zones,
          .ts-del-steps-grid,
          .ts-del-faq-layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 580px) {
          .ts-del-hero,
          .ts-del-steps-box {
            padding: 28px 22px;
          }
        }
      `}</style>

      <div className="ts-del-page">
        {/* HERO */}
        <motion.section
          className="ts-del-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="ts-del-pill">
              <Sparkles size={15} />
              <span>{t("delivery.pill")}</span>
            </div>
            <h1 className="ts-del-title">{t("delivery.title")}</h1>
            <p className="ts-del-subtitle">{t("delivery.subtitle")}</p>
          </div>

          <div className="ts-del-gift-badge">
            <div className="ts-del-gift-icon">
              <Gift size={26} />
            </div>
            <div>
              <strong>{t("delivery.giftTitle")}</strong>
              <span>{t("delivery.giftSub")}</span>
            </div>
          </div>
        </motion.section>

        {/* DELIVERY ZONES */}
        <section className="ts-del-zones" aria-label={t("delivery.pill")}>
          {deliveryZones.map((zone, idx) => {
            const Icon = zone.icon;
            return (
              <motion.div
                key={zone.title}
                className="ts-del-zone-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div>
                  <div className="ts-del-zone-top">
                    <div
                      className="ts-del-zone-icon"
                      style={{ background: zone.bg, color: zone.accent }}
                    >
                      <Icon size={25} />
                    </div>
                    <span className="ts-del-zone-tag">{zone.badge}</span>
                  </div>

                  <h2>{zone.title}</h2>

                  <div className="ts-del-zone-meta">
                    <div className="ts-del-zone-row">
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <Clock size={15} color="#6366f1" />{" "}
                        {t("delivery.timeLabel")}
                      </span>
                      <strong>{zone.time}</strong>
                    </div>
                    <div className="ts-del-zone-row">
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <CreditCard size={15} color="#ff6f61" />{" "}
                        {t("delivery.priceLabel")}
                      </span>
                      <strong>{zone.price}</strong>
                    </div>
                  </div>
                </div>

                <p className="ts-del-zone-note">{zone.note}</p>
              </motion.div>
            );
          })}
        </section>

        {/* HOW IT WORKS */}
        <section className="ts-del-steps-box">
          <div className="ts-del-sec-head">
            <span className="ts-del-sec-tag">{t("delivery.howTag")}</span>
            <h2 className="ts-del-sec-title">{t("delivery.howTitle")}</h2>
          </div>

          <div className="ts-del-steps-grid">
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                className="ts-del-step"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <div className="ts-del-step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ SECTION */}
        <section
          className="ts-del-faq-layout"
          aria-label={t("delivery.faqTitle")}
        >
          <div className="ts-del-faq-side">
            <PackageCheck
              size={34}
              color="#ff8a5b"
              style={{ marginBottom: "14px" }}
            />
            <h3>{t("delivery.faqTitle")}</h3>
            <p>{t("delivery.faqDesc")}</p>
            <Link to="/contact" className="ts-del-faq-btn">
              <span>{t("delivery.faqBtn")}</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="ts-del-faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="ts-del-faq-item">
                  <button
                    type="button"
                    className="ts-del-faq-trigger"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={20}
                      className={`ts-del-faq-chevron ${
                        isOpen ? "is-open" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className="ts-del-faq-answer">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
};

export default Delivery;