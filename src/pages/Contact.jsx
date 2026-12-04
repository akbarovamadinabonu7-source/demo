import React, { useState } from "react";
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

const CONTACT_CARDS = [
  {
    icon: MapPin,
    title: "Do‘kon manzili",
    line1: "Toshkent sh., Shayxontohur tumani",
    line2: "Navoiy ko‘chasi, 24-uy (Mo‘ljal: Xadra maydoni)",
    accent: "#ff6f61",
    bg: "#fff1f0",
  },
  {
    icon: Phone,
    title: "Telefon va Telegram",
    line1: "+998 (90) 123-45-67",
    line2: "Telegram: @toyshop_uz • Tezkor javob",
    accent: "#6366f1",
    bg: "#eef2ff",
  },
  {
    icon: Clock,
    title: "Ish vaqti",
    line1: "Dushanba – Yakshanba: 09:00 – 21:00",
    line2: "Dam olish kunlarisiz xizmat ko‘rsatamiz",
    accent: "#10b981",
    bg: "#ecfdf5",
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("uz-UZ").format(price) + " so‘m";

const Contact = () => {
  const { toys, showToast } = useToys();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    toyId: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setError("Iltimos, ismingizni kiriting.");
      return;
    }

    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      setError("Iltimos, bog‘lanish uchun telefon raqamingizni to‘liq kiriting.");
      return;
    }

    const chosenToy = toys.find((t) => String(t.id) === String(formData.toyId));

    setSubmittedData({
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      toyName: chosenToy ? chosenToy.name : "Umumiy maslahat",
      message: formData.message.trim(),
    });

    showToast("Murojaatingiz qabul qilindi! Tez orada bog‘lanamiz.", "success");
    setFormData({
      fullName: "",
      phone: "",
      toyId: "",
      message: "",
    });
  };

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

        .ts-contact-title {
          margin: 0 0 12px;
          font-size: clamp(1.95rem, 3.5vw, 2.8rem);
          font-weight: 900;
          color: #1e1b4b;
          letter-spacing: -0.03em;
        }

        .ts-contact-subtitle {
          margin: 0;
          font-size: 1.02rem;
          line-height: 1.65;
          color: #4b5563;
          max-width: 580px;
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

        .ts-contact-card p {
          margin: 0 0 4px;
          font-size: 0.94rem;
          font-weight: 700;
          color: #374151;
        }

        .ts-contact-card span {
          font-size: 0.86rem;
          color: #6b7280;
          line-height: 1.5;
          display: block;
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
        }

        .ts-contact-form-title {
          margin: 0 0 8px;
          font-size: 1.45rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-contact-form-desc {
          margin: 0 0 26px;
          font-size: 0.94rem;
          color: #6b7280;
          line-height: 1.55;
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

        .ts-c-success p {
          margin: 0 0 18px;
          font-size: 0.93rem;
          color: #047857;
          line-height: 1.55;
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
              <span>Aloqa va buyurtma</span>
            </div>
            <h1 className="ts-contact-title">Biz bilan bog‘laning</h1>
            <p className="ts-contact-subtitle">
              O‘yinchoq tanlashda maslahat kerakmi yoki tayyor buyurtma
              qoldirmoqchimisiz? Formani to‘ldiring — menejerimiz 10 daqiqa
              ichida sizga qo‘ng‘iroq qiladi.
            </p>
          </div>
        </motion.section>

        {/* INFO CARDS */}
        <section className="ts-contact-cards" aria-label="Aloqa ma'lumotlari">
          {CONTACT_CARDS.map((card, idx) => {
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
            <h2 className="ts-contact-form-title">Buyurtma yoki savol yuborish</h2>
            <p className="ts-contact-form-desc">
              Qaysi o‘yinchoq qiziqtirayotganini belgilang — mutaxassislarimiz
              mavjudligi va yetkazib berish vaqtini tasdiqlab berishadi.
            </p>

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
                  <h3>Rahmat, {submittedData.fullName}!</h3>
                  <p>
                    <strong>{submittedData.toyName}</strong> bo‘yicha
                    murojaatingiz qabul qilindi. Tez orada{" "}
                    <strong>{submittedData.phone}</strong> raqamiga
                    bog‘lanamiz.
                  </p>
                  <button
                    type="button"
                    className="ts-c-again-btn"
                    onClick={() => setSubmittedData(null)}
                  >
                    Yana xabar yuborish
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
                        Ismingiz *
                      </label>
                      <div className="ts-c-input-wrap">
                        <User size={18} className="ts-c-icon" />
                        <input
                          id="ts-c-name"
                          name="fullName"
                          type="text"
                          className="ts-c-input"
                          placeholder="Masalan: Dilnoza"
                          value={formData.fullName}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="ts-c-group">
                      <label className="ts-c-label" htmlFor="ts-c-phone">
                        Telefon raqamingiz *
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
                      Qaysi o‘yinchoqni tanladingiz? (ixtiyoriy)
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
                        <option value="">
                          — Katalogdan o‘yinchoq tanlang yoki maslahat so‘rang —
                        </option>
                        {toys.map((toy) => (
                          <option key={toy.id} value={toy.id}>
                            {toy.name} ({formatPrice(toy.price)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="ts-c-group">
                    <label className="ts-c-label" htmlFor="ts-c-msg">
                      Qo‘shimcha izoh yoki manzil
                    </label>
                    <div className="ts-c-input-wrap" style={{ alignItems: "flex-start" }}>
                      <MessageSquare
                        size={18}
                        className="ts-c-icon"
                        style={{ top: "15px" }}
                      />
                      <textarea
                        id="ts-c-msg"
                        name="message"
                        className="ts-c-textarea"
                        placeholder="Bolaning yoshi, sovg‘a o‘rami yoki yetkazib berish manzilini yozishingiz mumkin..."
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
                    <span>Buyurtma / Xabar yuborish</span>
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
                alt="ToyShop showroom Toshkent"
              />
              <div className="ts-showroom-pin">
                <Navigation size={17} color="#ff8a5b" style={{ flexShrink: 0 }} />
                <span>Navoiy ko‘chasi 24, Shayxontohur, Toshkent</span>
              </div>
            </div>

            <h3>ToyShop Show-roomga tashrif buyuring</h3>
            <p>
              Do‘konimizda barcha yog‘och va yumshoq o‘yinchoqlarni farzandingiz
              bilan birga ko‘rib, sifatini o‘z qo‘lingiz bilan tekshirib
              tanlashingiz mumkin.
            </p>

            <div className="ts-showroom-perks">
              <div>
                <CheckCircle2 size={17} color="#34d399" />
                <span>Bolalar uchun kichik o‘yin burchagi mavjud</span>
              </div>
              <div>
                <CheckCircle2 size={17} color="#34d399" />
                <span>Bepul avtoturargoh do‘kon oldida</span>
              </div>
              <div>
                <CheckCircle2 size={17} color="#34d399" />
                <span>Sovg‘a uchun bepul bayramona qadoqlash</span>
              </div>
            </div>
          </motion.aside>
        </section>
      </div>
    </>
  );
};

export default Contact;