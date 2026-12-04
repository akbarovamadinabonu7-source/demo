import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  Truck,
  Gift,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  MapPin,
  Phone,
  User,
  CreditCard,
  AlertCircle,
  Store,
  Receipt,
} from "lucide-react";
import { useToys, FREE_DELIVERY_THRESHOLD } from "../context/ToyContext";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80";

const DELIVERY_OPTIONS = [
  {
    id: "tashkent",
    label: "Toshkent shahri",
    sub: "300 000 so‘mdan bepul",
    icon: Truck,
  },
  {
    id: "region",
    label: "Viloyatlar",
    sub: "35 000 so‘m",
    icon: MapPin,
  },
  {
    id: "pickup",
    label: "Olib ketish",
    sub: "Bepul (Navoiy 24)",
    icon: Store,
  },
];

const PAYMENT_METHODS = [
  "Naqd pul (qabul qilishda)",
  "Uzcard / Humo karta orqali",
  "Click / Payme ilovasi",
];

const formatPrice = (price) =>
  new Intl.NumberFormat("uz-UZ").format(price) + " so‘m";

const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    deliveryMethod,
    setDeliveryMethod,
    giftWrap,
    setGiftWrap,
    cartSummary,
    placeOrder,
  } = useToys();

  const [step, setStep] = useState("cart"); // "cart" | "checkout" | "receipt"
  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "",
    address: "",
    paymentMethod: PAYMENT_METHODS[0],
  });
  const [formError, setFormError] = useState("");
  const [completedOrder, setCompletedOrder] = useState(null);

  useEffect(() => {
    if (isCartOpen && step === "receipt" && cart.length > 0) {
      setStep("cart");
      setCompletedOrder(null);
    }
  }, [isCartOpen, step, cart.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isCartOpen) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen]);

  const handleClose = () => {
    closeCart();
    setTimeout(() => {
      if (step === "receipt") {
        setStep("cart");
        setCompletedOrder(null);
      }
      setFormError("");
    }, 250);
  };

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError("");
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();

    if (!customer.fullName.trim()) {
      setFormError("Iltimos, ism va familiyangizni kiriting.");
      return;
    }

    if (!customer.phone.trim() || customer.phone.trim().length < 7) {
      setFormError("Iltimos, telefon raqamingizni to‘liq kiriting.");
      return;
    }

    if (deliveryMethod !== "pickup" && !customer.address.trim()) {
      setFormError("Iltimos, yetkazib berish manzilini kiriting.");
      return;
    }

    const order = placeOrder(customer);
    setCompletedOrder(order);
    setStep("receipt");
    setCustomer({
      fullName: "",
      phone: "",
      address: "",
      paymentMethod: PAYMENT_METHODS[0],
    });
    setFormError("");
  };

  const progressPercent = Math.min(
    100,
    Math.round((cartSummary.subtotal / FREE_DELIVERY_THRESHOLD) * 100)
  );

  return (
    <>
      <style>{`
        .ts-cart-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1250;
          background: rgba(15, 23, 42, 0.56);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          display: flex;
          justify-content: flex-end;
        }

        .ts-cart-panel {
          width: 100%;
          max-width: 470px;
          height: 100%;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          box-shadow: -20px 0 55px rgba(15, 23, 42, 0.24);
          overflow: hidden;
        }

        /* HEADER */
        .ts-cd-header {
          padding: 20px 24px;
          border-bottom: 1px solid #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #fffcf8;
        }

        .ts-cd-title-wrap {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .ts-cd-icon-badge {
          width: 40px;
          height: 40px;
          border-radius: 13px;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 18px rgba(255, 111, 97, 0.28);
        }

        .ts-cd-title-wrap h2 {
          margin: 0;
          font-size: 1.18rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-cd-title-wrap span {
          font-size: 0.8rem;
          color: #6b7280;
          font-weight: 600;
        }

        .ts-cd-header-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ts-cd-clear-btn {
          padding: 7px 11px;
          border-radius: 10px;
          border: 1px solid #fee2e2;
          background: #fff5f5;
          color: #ef4444;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-cd-clear-btn:hover {
          background: #ef4444;
          color: #ffffff;
        }

        .ts-cd-close {
          width: 36px;
          height: 36px;
          border-radius: 11px;
          border: 1px solid #e5e7eb;
          background: #ffffff;
          color: #4b5563;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-cd-close:hover {
          background: #fee2e2;
          color: #ef4444;
          border-color: #fecaca;
        }

        /* FREE DELIVERY PROGRESS */
        .ts-cd-progress-box {
          padding: 12px 24px;
          background: linear-gradient(90deg, #fff5f2 0%, #eef2ff 100%);
          border-bottom: 1px solid rgba(99, 102, 241, 0.1);
        }

        .ts-cd-progress-text {
          font-size: 0.82rem;
          font-weight: 700;
          color: #1e1b4b;
          margin-bottom: 7px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .ts-cd-progress-track {
          height: 7px;
          border-radius: 999px;
          background: rgba(30, 27, 75, 0.1);
          overflow: hidden;
        }

        .ts-cd-progress-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #ff6f61 0%, #10b981 100%);
        }

        /* BODY */
        .ts-cd-body {
          flex: 1;
          overflow-y: auto;
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        /* EMPTY STATE */
        .ts-cd-empty {
          margin: auto 0;
          text-align: center;
          padding: 32px 16px;
        }

        .ts-cd-empty-icon {
          width: 72px;
          height: 72px;
          border-radius: 22px;
          background: #fff1f0;
          color: #ff6f61;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }

        .ts-cd-empty h3 {
          margin: 0 0 8px;
          font-size: 1.25rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-cd-empty p {
          margin: 0 0 22px;
          font-size: 0.92rem;
          color: #6b7280;
          line-height: 1.55;
        }

        .ts-cd-browse-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 24px;
          border-radius: 14px;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          color: #ffffff;
          text-decoration: none;
          font-weight: 700;
          font-size: 0.94rem;
          box-shadow: 0 10px 22px rgba(255, 111, 97, 0.3);
        }

        /* CART ITEM */
        .ts-cd-items {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ts-cd-item {
          display: grid;
          grid-template-columns: 74px 1fr;
          gap: 13px;
          padding: 12px;
          border-radius: 18px;
          background: #f9fafb;
          border: 1px solid #f1f5f9;
        }

        .ts-cd-item-img {
          width: 74px;
          height: 74px;
          border-radius: 13px;
          object-fit: cover;
          background: #e5e7eb;
        }

        .ts-cd-item-info {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 6px;
        }

        .ts-cd-item-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 8px;
        }

        .ts-cd-item-top h4 {
          margin: 0;
          font-size: 0.94rem;
          font-weight: 800;
          color: #1e1b4b;
          line-height: 1.35;
        }

        .ts-cd-remove {
          border: none;
          background: none;
          color: #9ca3af;
          cursor: pointer;
          padding: 2px;
          transition: color 0.2s ease;
        }

        .ts-cd-remove:hover {
          color: #ef4444;
        }

        .ts-cd-item-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .ts-cd-qty-box {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 3px 6px;
        }

        .ts-cd-qty-btn {
          width: 24px;
          height: 24px;
          border-radius: 7px;
          border: none;
          background: #f3f4f6;
          color: #1e1b4b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .ts-cd-qty-btn:hover {
          background: #ff6f61;
          color: #ffffff;
        }

        .ts-cd-qty-val {
          font-size: 0.86rem;
          font-weight: 800;
          color: #1e1b4b;
          min-width: 18px;
          text-align: center;
        }

        .ts-cd-item-total {
          font-size: 0.92rem;
          font-weight: 800;
          color: #ff6f61;
        }

        /* DELIVERY OPTIONS */
        .ts-cd-section-label {
          font-size: 0.82rem;
          font-weight: 800;
          color: #374151;
          margin-bottom: 8px;
          display: block;
        }

        .ts-cd-delivery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }

        .ts-cd-del-option {
          padding: 10px 8px;
          border-radius: 14px;
          border: 1.5px solid #e5e7eb;
          background: #ffffff;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-cd-del-option.active {
          border-color: #6366f1;
          background: #eef2ff;
        }

        .ts-cd-del-option strong {
          display: block;
          font-size: 0.78rem;
          color: #1e1b4b;
          margin: 5px 0 2px;
        }

        .ts-cd-del-option span {
          display: block;
          font-size: 0.71rem;
          color: #6b7280;
          line-height: 1.25;
        }

        /* GIFT WRAP TOGGLE */
        .ts-cd-gift-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 12px 14px;
          border-radius: 15px;
          background: #fffbeb;
          border: 1px solid #fde68a;
          cursor: pointer;
        }

        .ts-cd-gift-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ts-cd-gift-left strong {
          display: block;
          font-size: 0.86rem;
          color: #92400e;
        }

        .ts-cd-gift-left span {
          font-size: 0.77rem;
          color: #b45309;
        }

        .ts-cd-checkbox {
          width: 20px;
          height: 20px;
          accent-color: #ff6f61;
          cursor: pointer;
        }

        /* FOOTER SUMMARY */
        .ts-cd-footer {
          padding: 18px 24px 22px;
          border-top: 1px solid #f1f5f9;
          background: #fffcf8;
        }

        .ts-cd-calc-rows {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 14px;
        }

        .ts-cd-calc-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.88rem;
          color: #4b5563;
        }

        .ts-cd-calc-row.is-total {
          padding-top: 10px;
          border-top: 1px dashed #cbd5e1;
          font-size: 1.08rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-cd-calc-row.is-total strong {
          color: #ff6f61;
          font-size: 1.18rem;
        }

        .ts-cd-primary-btn {
          width: 100%;
          padding: 14px 20px;
          border-radius: 15px;
          border: none;
          cursor: pointer;
          font-size: 0.96rem;
          font-weight: 700;
          color: #ffffff;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          box-shadow: 0 12px 24px rgba(255, 111, 97, 0.32);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: transform 0.2s ease;
        }

        .ts-cd-primary-btn:hover {
          transform: translateY(-2px);
        }

        /* CHECKOUT FORM */
        .ts-cd-back-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          color: #6366f1;
          font-weight: 700;
          font-size: 0.86rem;
          cursor: pointer;
          padding: 0;
          width: fit-content;
        }

        .ts-cd-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .ts-cd-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ts-cd-field label {
          font-size: 0.83rem;
          font-weight: 700;
          color: #374151;
        }

        .ts-cd-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .ts-cd-input-wrap svg {
          position: absolute;
          left: 13px;
          color: #9ca3af;
          pointer-events: none;
        }

        .ts-cd-input,
        .ts-cd-select {
          width: 100%;
          padding: 12px 14px 12px 40px;
          border-radius: 13px;
          border: 1.5px solid #e5e7eb;
          background: #f9fafb;
          font-size: 0.92rem;
          color: #111827;
          outline: none;
          font-family: inherit;
        }

        .ts-cd-input:focus,
        .ts-cd-select:focus {
          background: #ffffff;
          border-color: #ff6f61;
          box-shadow: 0 0 0 4px rgba(255, 111, 97, 0.12);
        }

        .ts-cd-error {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 13px;
          border-radius: 12px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          font-size: 0.83rem;
          font-weight: 600;
        }

        /* RECEIPT CARD */
        .ts-cd-receipt {
          background: #f8fafc;
          border: 1.5px dashed #cbd5e1;
          border-radius: 22px;
          padding: 24px 20px;
          text-align: center;
        }

        .ts-cd-receipt-icon {
          width: 58px;
          height: 58px;
          border-radius: 18px;
          background: #10b981;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 14px;
          box-shadow: 0 10px 22px rgba(16, 185, 129, 0.28);
        }

        .ts-cd-receipt h3 {
          margin: 0 0 6px;
          font-size: 1.25rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .ts-cd-order-num {
          display: inline-block;
          padding: 5px 12px;
          border-radius: 999px;
          background: #eef2ff;
          color: #4f46e5;
          font-size: 0.82rem;
          font-weight: 800;
          margin-bottom: 14px;
        }

        .ts-cd-receipt-details {
          text-align: left;
          background: #ffffff;
          border-radius: 16px;
          padding: 14px;
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 0.84rem;
          color: #475569;
          margin-bottom: 18px;
        }

        .ts-cd-receipt-row {
          display: flex;
          justify-content: space-between;
          gap: 10px;
        }

        .ts-cd-receipt-row strong {
          color: #1e1b4b;
        }
      `}</style>

      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            className="ts-cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          >
            <motion.aside
              className="ts-cart-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Xarid savatchasi"
            >
              {/* TOP HEADER */}
              <div className="ts-cd-header">
                <div className="ts-cd-title-wrap">
                  <div className="ts-cd-icon-badge">
                    {step === "receipt" ? (
                      <Receipt size={20} />
                    ) : (
                      <ShoppingBag size={20} />
                    )}
                  </div>
                  <div>
                    <h2>
                      {step === "cart" && "Xarid savatchasi"}
                      {step === "checkout" && "Buyurtma ma’lumotlari"}
                      {step === "receipt" && "Buyurtma cheki"}
                    </h2>
                    <span>
                      {step === "receipt"
                        ? "Muvaffaqiyatli qabul qilindi"
                        : `${cartSummary.totalItems} dona mahsulot`}
                    </span>
                  </div>
                </div>

                <div className="ts-cd-header-actions">
                  {step === "cart" && cart.length > 0 && (
                    <button
                      type="button"
                      className="ts-cd-clear-btn"
                      onClick={clearCart}
                    >
                      Tozalash
                    </button>
                  )}
                  <button
                    type="button"
                    className="ts-cd-close"
                    onClick={handleClose}
                    aria-label="Savatchani yopish"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* FREE DELIVERY PROGRESS BAR */}
              {cart.length > 0 && step !== "receipt" && (
                <div className="ts-cd-progress-box">
                  <div className="ts-cd-progress-text">
                    <Sparkles size={15} color="#ff6f61" />
                    {deliveryMethod === "pickup" ? (
                      <span>Do‘kondan olib ketish mutlaqo BEPUL!</span>
                    ) : deliveryMethod === "region" ? (
                      <span>Viloyatlarga yetkazib berish: 35 000 so‘m</span>
                    ) : cartSummary.remainingForFreeDelivery === 0 ? (
                      <span style={{ color: "#059669" }}>
                        Tabriklaymiz! Toshkent bo‘yicha yetkazib berish BEPUL!
                      </span>
                    ) : (
                      <span>
                        Bepul yetkazib berishgacha yana{" "}
                        <strong>
                          {formatPrice(cartSummary.remainingForFreeDelivery)}
                        </strong>{" "}
                        qoldi
                      </span>
                    )}
                  </div>
                  {deliveryMethod === "tashkent" && (
                    <div className="ts-cd-progress-track">
                      <motion.div
                        className="ts-cd-progress-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercent}%` }}
                        transition={{ duration: 0.35 }}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* MAIN SCROLLABLE BODY */}
              <div className="ts-cd-body">
                {step === "receipt" && completedOrder ? (
                  <motion.div
                    className="ts-cd-receipt"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="ts-cd-receipt-icon">
                      <CheckCircle2 size={30} />
                    </div>
                    <h3>Buyurtmangiz qabul qilindi!</h3>
                    <span className="ts-cd-order-num">
                      Buyurtma raqami: #{completedOrder.orderNumber}
                    </span>

                    <div className="ts-cd-receipt-details">
                      <div className="ts-cd-receipt-row">
                        <span>Mijoz:</span>
                        <strong>{completedOrder.customer.fullName}</strong>
                      </div>
                      <div className="ts-cd-receipt-row">
                        <span>Telefon:</span>
                        <strong>{completedOrder.customer.phone}</strong>
                      </div>
                      <div className="ts-cd-receipt-row">
                        <span>Manzil:</span>
                        <strong>{completedOrder.customer.address}</strong>
                      </div>
                      <div className="ts-cd-receipt-row">
                        <span>To‘lov turi:</span>
                        <strong>{completedOrder.customer.paymentMethod}</strong>
                      </div>
                      <div className="ts-cd-receipt-row">
                        <span>Sovg‘a o‘rami:</span>
                        <strong>
                          {completedOrder.giftWrap ? "Ha (Bepul)" : "Yo‘q"}
                        </strong>
                      </div>
                      <div
                        className="ts-cd-receipt-row"
                        style={{
                          paddingTop: "8px",
                          borderTop: "1px dashed #cbd5e1",
                        }}
                      >
                        <span>Jami to‘lov:</span>
                        <strong style={{ color: "#ff6f61", fontSize: "1rem" }}>
                          {formatPrice(completedOrder.total)}
                        </strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="ts-cd-primary-btn"
                      onClick={handleClose}
                    >
                      <span>Xaridni davom ettirish</span>
                      <ArrowRight size={17} />
                    </button>
                  </motion.div>
                ) : cart.length === 0 ? (
                  <div className="ts-cd-empty">
                    <div className="ts-cd-empty-icon">
                      <ShoppingBag size={34} />
                    </div>
                    <h3>Savatchangiz hozircha bo‘sh</h3>
                    <p>
                      Katalogimizdagi ekologik va rivojlantiruvchi
                      o‘yinchoqlardan o‘zingizga yoqqanini tanlang.
                    </p>
                    <Link
                      to="/catalog"
                      className="ts-cd-browse-btn"
                      onClick={handleClose}
                    >
                      <span>Katalogga o‘tish</span>
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                ) : step === "cart" ? (
                  <>
                    {/* ITEMS LIST */}
                    <div className="ts-cd-items">
                      <AnimatePresence initial={false}>
                        {cart.map((item) => (
                          <motion.div
                            layout
                            key={item.id}
                            className="ts-cd-item"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 30 }}
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="ts-cd-item-img"
                              onError={(e) => {
                                e.currentTarget.src = FALLBACK_IMAGE;
                              }}
                            />

                            <div className="ts-cd-item-info">
                              <div className="ts-cd-item-top">
                                <h4>{item.name}</h4>
                                <button
                                  type="button"
                                  className="ts-cd-remove"
                                  onClick={() => removeFromCart(item.id)}
                                  title="O‘chirish"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>

                              <div className="ts-cd-item-bottom">
                                <div className="ts-cd-qty-box">
                                  <button
                                    type="button"
                                    className="ts-cd-qty-btn"
                                    onClick={() => updateCartQty(item.id, -1)}
                                    aria-label="Kamaytirish"
                                  >
                                    <Minus size={13} />
                                  </button>
                                  <span className="ts-cd-qty-val">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    className="ts-cd-qty-btn"
                                    onClick={() => updateCartQty(item.id, 1)}
                                    aria-label="Oshirish"
                                  >
                                    <Plus size={13} />
                                  </button>
                                </div>

                                <span className="ts-cd-item-total">
                                  {formatPrice(item.price * item.quantity)}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>

                    {/* DELIVERY METHOD */}
                    <div>
                      <span className="ts-cd-section-label">
                        Yetkazib berish usulini tanlang:
                      </span>
                      <div className="ts-cd-delivery-grid">
                        {DELIVERY_OPTIONS.map((opt) => {
                          const Icon = opt.icon;
                          const isSelected = deliveryMethod === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              className={`ts-cd-del-option ${
                                isSelected ? "active" : ""
                              }`}
                              onClick={() => setDeliveryMethod(opt.id)}
                            >
                              <Icon
                                size={18}
                                color={isSelected ? "#6366f1" : "#6b7280"}
                                style={{ margin: "0 auto" }}
                              />
                              <strong>{opt.label}</strong>
                              <span>{opt.sub}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* GIFT WRAP */}
                    <label className="ts-cd-gift-row">
                      <div className="ts-cd-gift-left">
                        <Gift size={20} color="#d97706" />
                        <div>
                          <strong>Bepul sovg‘a qadoqlash</strong>
                          <span>Bayramona lenta va tabrik otkritkasi</span>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        className="ts-cd-checkbox"
                        checked={giftWrap}
                        onChange={(e) => setGiftWrap(e.target.checked)}
                      />
                    </label>
                  </>
                ) : (
                  /* CHECKOUT STEP */
                  <>
                    <button
                      type="button"
                      className="ts-cd-back-link"
                      onClick={() => {
                        setStep("cart");
                        setFormError("");
                      }}
                    >
                      <ArrowLeft size={16} />
                      <span>Savatchaga qaytish</span>
                    </button>

                    <form
                      id="ts-checkout-form"
                      className="ts-cd-form"
                      onSubmit={handleOrderSubmit}
                    >
                      <div className="ts-cd-field">
                        <label htmlFor="ts-co-name">Ism va familiya *</label>
                        <div className="ts-cd-input-wrap">
                          <User size={17} />
                          <input
                            id="ts-co-name"
                            name="fullName"
                            type="text"
                            className="ts-cd-input"
                            placeholder="Masalan: Malika Karimova"
                            value={customer.fullName}
                            onChange={handleCustomerChange}
                          />
                        </div>
                      </div>

                      <div className="ts-cd-field">
                        <label htmlFor="ts-co-phone">Telefon raqam *</label>
                        <div className="ts-cd-input-wrap">
                          <Phone size={17} />
                          <input
                            id="ts-co-phone"
                            name="phone"
                            type="tel"
                            className="ts-cd-input"
                            placeholder="+998 90 123 45 67"
                            value={customer.phone}
                            onChange={handleCustomerChange}
                          />
                        </div>
                      </div>

                      {deliveryMethod !== "pickup" && (
                        <div className="ts-cd-field">
                          <label htmlFor="ts-co-addr">
                            Yetkazib berish manzili *
                          </label>
                          <div className="ts-cd-input-wrap">
                            <MapPin size={17} />
                            <input
                              id="ts-co-addr"
                              name="address"
                              type="text"
                              className="ts-cd-input"
                              placeholder="Tuman, ko‘cha, uy va xonadon raqami"
                              value={customer.address}
                              onChange={handleCustomerChange}
                            />
                          </div>
                        </div>
                      )}

                      <div className="ts-cd-field">
                        <label htmlFor="ts-co-pay">To‘lov usuli</label>
                        <div className="ts-cd-input-wrap">
                          <CreditCard size={17} />
                          <select
                            id="ts-co-pay"
                            name="paymentMethod"
                            className="ts-cd-select"
                            value={customer.paymentMethod}
                            onChange={handleCustomerChange}
                          >
                            {PAYMENT_METHODS.map((pm) => (
                              <option key={pm} value={pm}>
                                {pm}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {formError && (
                        <div className="ts-cd-error" role="alert">
                          <AlertCircle size={16} style={{ flexShrink: 0 }} />
                          <span>{formError}</span>
                        </div>
                      )}
                    </form>
                  </>
                )}
              </div>

              {/* BOTTOM CALCULATION & ACTION */}
              {cart.length > 0 && step !== "receipt" && (
                <div className="ts-cd-footer">
                  <div className="ts-cd-calc-rows">
                    <div className="ts-cd-calc-row">
                      <span>Mahsulotlar ({cartSummary.totalItems} ta):</span>
                      <span>{formatPrice(cartSummary.subtotal)}</span>
                    </div>
                    <div className="ts-cd-calc-row">
                      <span>Yetkazib berish:</span>
                      <span
                        style={{
                          color: cartSummary.deliveryFee === 0 ? "#059669" : undefined,
                          fontWeight: cartSummary.deliveryFee === 0 ? 700 : undefined,
                        }}
                      >
                        {cartSummary.deliveryFee === 0
                          ? "Bepul"
                          : formatPrice(cartSummary.deliveryFee)}
                      </span>
                    </div>
                    {giftWrap && (
                      <div className="ts-cd-calc-row">
                        <span>Sovg‘a qadoqlash:</span>
                        <span style={{ color: "#059669", fontWeight: 700 }}>
                          Bepul
                        </span>
                      </div>
                    )}
                    <div className="ts-cd-calc-row is-total">
                      <span>Jami to‘lov:</span>
                      <strong>{formatPrice(cartSummary.total)}</strong>
                    </div>
                  </div>

                  {step === "cart" ? (
                    <motion.button
                      type="button"
                      className="ts-cd-primary-btn"
                      onClick={() => setStep("checkout")}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Buyurtmani rasmiylashtirish</span>
                      <ArrowRight size={18} />
                    </motion.button>
                  ) : (
                    <motion.button
                      type="submit"
                      form="ts-checkout-form"
                      className="ts-cd-primary-btn"
                      whileTap={{ scale: 0.98 }}
                    >
                      <CheckCircle2 size={18} />
                      <span>Buyurtmani tasdiqlash</span>
                    </motion.button>
                  )}
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CartDrawer;