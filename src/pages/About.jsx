import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart,
  ShieldCheck,
  Sparkles,
  Award,
  Users,
  Smile,
  CheckCircle2,
  ArrowRight,
  Leaf,
  Brain,
} from "lucide-react";

const STATS = [
  { icon: Smile, value: "5 000+", label: "Mamnun oilalar", color: "#ff6f61", bg: "#fff1f0" },
  { icon: Award, value: "6 yil", label: "Bozordagi tajriba", color: "#6366f1", bg: "#eef2ff" },
  { icon: ShieldCheck, value: "EN-71", label: "Xalqaro xavfsizlik standarti", color: "#10b981", bg: "#ecfdf5" },
  { icon: Users, value: "98%", label: "Qayta xarid ko‘rsatkichi", color: "#f59e0b", bg: "#fffbeb" },
];

const VALUES = [
  {
    icon: Leaf,
    title: "Tabiiy va ekologik xomashyo",
    desc: "Har bir yog‘och va yumshoq o‘yinchoq zaharli bo‘yoqlarsiz, suv asosidagi xavfsiz qoplamalar hamda gipoallergen matolardan ishlab chiqariladi.",
    accent: "#10b981",
    bg: "#ecfdf5",
  },
  {
    icon: Brain,
    title: "O‘yin orqali rivojlanish",
    desc: "Pedagog va bolalar psixologlari tavsiyasiga ko‘ra tanlangan Montessori va muhandislik to‘plamlari bolaning diqqati hamda ijodkorligini kuchaytiradi.",
    accent: "#6366f1",
    bg: "#eef2ff",
  },
  {
    icon: Heart,
    title: "Mehr bilan saralangan kolleksiya",
    desc: "Biz shunchaki o‘yinchoq sotmaymiz — farzandingiz uzoq yillar davomida eslab yuradigan iliq bolalik xotiralarini yaratishga ko‘maklashamiz.",
    accent: "#ff6f61",
    bg: "#fff1f0",
  },
];

const QUALITY_STEPS = [
  "Ishlab chiqaruvchi zavodlarning xalqaro sifat sertifikatlarini tekshirish",
  "Har bir partiyani o‘tkir qirralar va mayda detallar xavfsizligi bo‘yicha ko‘rikdan o‘tkazish",
  "Bolaning yosh toifasiga mosligini aniq belgilash va ota-onalarga tavsiya berish",
  "Buyurtmani ekologik quti va bayramona sovg‘a o‘ramida tayyorlash",
];

const About = () => {
  return (
    <>
      <style>{`
        .ts-about-page {
          max-width: 1240px;
          margin: 0 auto;
          padding: 44px 24px 64px;
        }

        /* HERO */
        .ts-about-hero {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          align-items: center;
          gap: 44px;
          background: linear-gradient(135deg, #fff8f6 0%, #f5f3ff 100%);
          border-radius: 32px;
          padding: 46px 42px;
          border: 1px solid rgba(255, 111, 97, 0.14);
          margin-bottom: 48px;
        }

        .ts-about-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 999px;
          background: #ffffff;
          color: #ff6f61;
          font-size: 0.85rem;
          font-weight: 700;
          margin-bottom: 16px;
          box-shadow: 0 6px 16px rgba(30, 27, 75, 0.05);
        }

        .ts-about-title {
          margin: 0 0 18px;
          font-size: clamp(2rem, 3.6vw, 2.9rem);
          font-weight: 900;
          line-height: 1.15;
          color: #1e1b4b;
          letter-spacing: -0.03em;
        }

        .ts-about-title span {
          color: #ff6f61;
        }

        .ts-about-lead {
          margin: 0 0 28px;
          font-size: 1.03rem;
          line-height: 1.72;
          color: #4b5563;
        }

        .ts-about-cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .ts-about-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 26px;
          border-radius: 15px;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.96rem;
          box-shadow: 0 12px 24px rgba(255, 111, 97, 0.3);
          transition: transform 0.2s ease;
        }

        .ts-about-btn-primary:hover {
          transform: translateY(-2px);
        }

        .ts-about-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          border-radius: 15px;
          background: #ffffff;
          color: #1e1b4b;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.96rem;
          border: 1.5px solid rgba(30, 27, 75, 0.14);
        }

        .ts-about-visual {
          position: relative;
        }

        .ts-about-img-frame {
          border-radius: 26px;
          overflow: hidden;
          box-shadow: 0 24px 50px rgba(30, 27, 75, 0.14);
          border: 6px solid #ffffff;
        }

        .ts-about-img-frame img {
          width: 100%;
          height: 380px;
          object-fit: cover;
          display: block;
        }

        .ts-about-quote-card {
          position: absolute;
          bottom: -18px;
          left: 20px;
          right: 20px;
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(10px);
          padding: 16px 20px;
          border-radius: 18px;
          box-shadow: 0 14px 32px rgba(15, 23, 42, 0.12);
          border: 1px solid rgba(99, 102, 241, 0.12);
          font-size: 0.9rem;
          font-weight: 600;
          color: #1e1b4b;
          line-height: 1.5;
        }

        /* STATS */
        .ts-about-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin: 56px 0;
        }

        .ts-about-stat-card {
          background: #ffffff;
          border-radius: 24px;
          padding: 26px 22px;
          text-align: center;
          border: 1px solid rgba(30, 27, 75, 0.07);
          box-shadow: 0 10px 26px rgba(30, 27, 75, 0.04);
        }

        .ts-about-stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 14px;
        }

        .ts-about-stat-card strong {
          display: block;
          font-size: 1.75rem;
          font-weight: 900;
          color: #1e1b4b;
          margin-bottom: 4px;
        }

        .ts-about-stat-card span {
          font-size: 0.88rem;
          color: #6b7280;
          font-weight: 600;
        }

        /* VALUES */
        .ts-about-section-head {
          text-align: center;
          max-width: 640px;
          margin: 0 auto 36px;
        }

        .ts-about-tag {
          display: inline-block;
          font-size: 0.82rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #6366f1;
          margin-bottom: 8px;
        }

        .ts-about-h2 {
          margin: 0 0 12px;
          font-size: clamp(1.7rem, 3vw, 2.25rem);
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-about-sub {
          margin: 0;
          color: #6b7280;
          font-size: 0.98rem;
          line-height: 1.6;
        }

        .ts-about-values {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 60px;
        }

        .ts-about-value-card {
          background: #ffffff;
          border-radius: 26px;
          padding: 30px 26px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 12px 30px rgba(30, 27, 75, 0.05);
        }

        .ts-about-value-icon {
          width: 54px;
          height: 54px;
          border-radius: 17px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
        }

        .ts-about-value-card h3 {
          margin: 0 0 10px;
          font-size: 1.15rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-about-value-card p {
          margin: 0;
          font-size: 0.93rem;
          line-height: 1.65;
          color: #6b7280;
        }

        /* QUALITY GUARANTEE BOX */
        .ts-about-quality {
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
          border-radius: 30px;
          padding: 44px 40px;
          color: #ffffff;
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          align-items: center;
          gap: 36px;
        }

        .ts-about-quality h2 {
          margin: 0 0 14px;
          font-size: clamp(1.6rem, 2.8vw, 2.1rem);
          font-weight: 800;
        }

        .ts-about-quality p {
          margin: 0;
          color: #c7d2fe;
          font-size: 0.98rem;
          line-height: 1.65;
        }

        .ts-about-checklist {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .ts-about-checklist li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 14px 18px;
          border-radius: 16px;
          font-size: 0.93rem;
          line-height: 1.5;
          color: #f8fafc;
        }

        @media (max-width: 980px) {
          .ts-about-hero,
          .ts-about-quality {
            grid-template-columns: 1fr;
          }
          .ts-about-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          .ts-about-values {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 580px) {
          .ts-about-hero {
            padding: 28px 22px;
          }
          .ts-about-stats {
            grid-template-columns: 1fr;
          }
          .ts-about-quality {
            padding: 30px 22px;
          }
        }
      `}</style>

      <div className="ts-about-page">
        {/* HERO */}
        <motion.section
          className="ts-about-hero"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <div className="ts-about-pill">
              <Sparkles size={15} />
              <span>ToyShop hikoyasi</span>
            </div>
            <h1 className="ts-about-title">
              Bolalikni <span>mehr va sifat</span> bilan boyitamiz
            </h1>
            <p className="ts-about-lead">
              ToyShop 2020-yilda Toshkentda ota-onalarga farzandlari uchun
              xavfsiz, ekologik toza va rivojlantiruvchi o‘yinchoqlarni bir
              joyda topish imkonini yaratish maqsadida tashkil etilgan.
            </p>
            <div className="ts-about-cta-row">
              <Link to="/catalog" className="ts-about-btn-primary">
                <span>Katalogni ko‘rish</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/delivery" className="ts-about-btn-outline">
                <span>Yetkazib berish shartlari</span>
              </Link>
            </div>
          </div>

          <div className="ts-about-visual">
            <div className="ts-about-img-frame">
              <img
                src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=950&q=85"
                alt="ToyShop yog'och o'yinchoqlar ustaxonasi"
              />
            </div>
            <div className="ts-about-quote-card">
              “Yaxshi o‘yinchoq bolaga tayyor javob bermaydi — u bolani o‘ylashga,
              kashf qilishga va yaratishga undaydi.”
            </div>
          </div>
        </motion.section>

        {/* STATS */}
        <section className="ts-about-stats" aria-label="ToyShop natijalari">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="ts-about-stat-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <div
                  className="ts-about-stat-icon"
                  style={{ background: stat.bg, color: stat.color }}
                >
                  <Icon size={23} />
                </div>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </motion.div>
            );
          })}
        </section>

        {/* VALUES */}
        <section>
          <div className="ts-about-section-head">
            <span className="ts-about-tag">Bizning tamoyillar</span>
            <h2 className="ts-about-h2">ToyShop nimasi bilan ajralib turadi?</h2>
            <p className="ts-about-sub">
              Do‘konimiz peshtaxtasiga chiqadigan har bir mahsulot uch bosqichli
              sifat va foydalilik mezonidan o‘tadi.
            </p>
          </div>

          <div className="ts-about-values">
            {VALUES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="ts-about-value-card"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                >
                  <div
                    className="ts-about-value-icon"
                    style={{ background: item.bg, color: item.accent }}
                  >
                    <Icon size={25} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* QUALITY GUARANTEE */}
        <motion.section
          className="ts-about-quality"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h2>Sifat va xavfsizlik nazorati</h2>
            <p>
              Ota-onalar xotirjamligi biz uchun birinchi o‘rinda. Shu bois barcha
              mahsulotlarimiz bolalar yoshiga mos ravishda tekshirilib, kafolat
              bilan taqdim etiladi.
            </p>
          </div>

          <ul className="ts-about-checklist">
            {QUALITY_STEPS.map((step) => (
              <li key={step}>
                <CheckCircle2
                  size={20}
                  color="#34d399"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </>
  );
};

export default About;