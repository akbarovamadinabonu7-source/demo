import React, { useState, useRef, useMemo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  ShieldAlert,
  Plus,
  Pencil,
  Trash2,
  Image as ImageIcon,
  Upload,
  Search,
  LogOut,
  X,
  Check,
  Package,
  DollarSign,
  FileText,
  AlertCircle,
  ArrowLeft,
  Sparkles,
  ShoppingBag,
  User,
  Phone,
  CreditCard,
  Gift,
  Clock,
  CheckCircle2,
  Truck,
  Store,
} from "lucide-react";
import { useToys } from "../context/ToyContext";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80";

const ORDER_STATUS_STORAGE_KEY = "toyshop_order_statuses_v1";

const EMPTY_FORM = {
  name: "",
  price: "",
  image: "",
  description: "",
};

const AdminPanel = () => {
  const {
    toys,
    orders = [],
    isAdmin,
    openLoginModal,
    logoutAdmin,
    addToy,
    updateToy,
    deleteToy,
    showToast,
    t,
    lang,
    getLocalizedToy,
    formatPrice,
  } = useToys();

  const [activeTab, setActiveTab] = useState("products"); // "products" | "orders"
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all"); // "all" | "new" | "delivered"
  const [orderStatuses, setOrderStatuses] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDER_STATUS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const formRef = useRef(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      localStorage.setItem(
        ORDER_STATUS_STORAGE_KEY,
        JSON.stringify(orderStatuses)
      );
    } catch (err) {
      console.error("Status save error:", err);
    }
  }, [orderStatuses]);

  const getDeliveryLabel = (method) => {
    if (method === "region") return t("cart.delRegion");
    if (method === "pickup") return t("cart.delPickup");
    return t("cart.delTashkent");
  };

  const localizedToys = useMemo(
    () => toys.map((toy) => getLocalizedToy(toy)),
    [toys, lang]
  );

  const filteredToys = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return localizedToys;
    return localizedToys.filter(
      (toy) =>
        toy.name.toLowerCase().includes(q) ||
        toy.description.toLowerCase().includes(q)
    );
  }, [localizedToys, searchQuery]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();

    return orders.filter((order) => {
      const status = orderStatuses[order.id] || "new";
      const matchesStatus =
        orderStatusFilter === "all" || status === orderStatusFilter;

      if (!matchesStatus) return false;
      if (!q) return true;

      const matchesMeta =
        order.orderNumber?.toLowerCase().includes(q) ||
        order.customer?.fullName?.toLowerCase().includes(q) ||
        order.customer?.phone?.toLowerCase().includes(q) ||
        order.customer?.address?.toLowerCase().includes(q);

      const matchesItem = order.items?.some((item) =>
        item.name.toLowerCase().includes(q)
      );

      return matchesMeta || matchesItem;
    });
  }, [orders, orderSearch, orderStatusFilter, orderStatuses]);

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce(
      (acc, ord) => acc + Number(ord.total || 0),
      0
    );
    const newOrdersCount = orders.filter(
      (ord) => (orderStatuses[ord.id] || "new") === "new"
    ).length;

    if (toys.length === 0) {
      return {
        count: 0,
        avgPrice: 0,
        ordersCount: orders.length,
        newOrdersCount,
        totalRevenue,
      };
    }

    const totalToyPrice = toys.reduce(
      (acc, item) => acc + Number(item.price || 0),
      0
    );

    return {
      count: toys.length,
      avgPrice: Math.round(totalToyPrice / toys.length),
      ordersCount: orders.length,
      newOrdersCount,
      totalRevenue,
    };
  }, [toys, orders, orderStatuses]);

  const toggleOrderStatus = (order) => {
    const current = orderStatuses[order.id] || "new";
    const next = current === "new" ? "delivered" : "new";
    setOrderStatuses((prev) => ({ ...prev, [order.id]: next }));
    if (showToast) {
      showToast(
        `#${order.orderNumber} — ${
          next === "delivered" ? t("admin.statusDone") : t("admin.statusNew")
        }`,
        next === "delivered" ? "success" : "info"
      );
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError("");
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFormError("JPG, PNG, WEBP");
      return;
    }

    if (file.size > 1.5 * 1024 * 1024) {
      setFormError("Max 1.5 MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: String(reader.result) }));
      setFormError("");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setFormError(t("admin.nameLabel"));
      return;
    }

    const numericPrice = Number(form.price);
    if (!form.price || Number.isNaN(numericPrice) || numericPrice <= 0) {
      setFormError(t("admin.priceLabel"));
      return;
    }

    if (!form.description.trim()) {
      setFormError(t("admin.descLabel"));
      return;
    }

    if (editingId !== null) {
      updateToy(editingId, form);
      setEditingId(null);
    } else {
      addToy(form);
    }

    setForm(EMPTY_FORM);
    setFormError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleStartEdit = (toy) => {
    const rawToy = toys.find((item) => item.id === toy.id) || toy;
    setEditingId(rawToy.id);
    setForm({
      name: rawToy.name,
      price: String(rawToy.price),
      image: rawToy.image,
      description: rawToy.description,
    });
    setFormError("");
    setDeleteConfirmId(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate("/");
  };

  if (!isAdmin) {
    return (
      <>
        <style>{`
          .ts-guard-wrap {
            max-width: 520px;
            margin: 80px auto;
            padding: 0 20px;
          }
          .ts-guard-card {
            background: #ffffff;
            border-radius: 30px;
            padding: 42px 32px;
            text-align: center;
            border: 1px solid rgba(239, 68, 68, 0.18);
            box-shadow: 0 22px 50px rgba(30, 27, 75, 0.08);
            transition: background 0.3s ease, border-color 0.3s ease;
          }
          body.ts-dark .ts-guard-card {
            background: #1e293b;
            border-color: rgba(239, 68, 68, 0.32);
            box-shadow: 0 24px 55px rgba(2, 6, 23, 0.55);
          }
          .ts-guard-icon {
            width: 68px;
            height: 68px;
            border-radius: 22px;
            background: #fef2f2;
            color: #ef4444;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 18px;
          }
          body.ts-dark .ts-guard-icon {
            background: rgba(239, 68, 68, 0.16);
          }
          .ts-guard-card h1 {
            margin: 0 0 10px;
            font-size: 1.6rem;
            font-weight: 800;
            color: #1e1b4b;
          }
          body.ts-dark .ts-guard-card h1 {
            color: #f8fafc;
          }
          .ts-guard-card p {
            margin: 0 0 26px;
            color: #6b7280;
            font-size: 0.96rem;
            line-height: 1.6;
          }
          body.ts-dark .ts-guard-card p {
            color: #94a3b8;
          }
          .ts-guard-actions {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            flex-wrap: wrap;
          }
          .ts-guard-login-btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 13px 24px;
            border-radius: 14px;
            border: none;
            background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
            color: #ffffff;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            box-shadow: 0 10px 22px rgba(255, 111, 97, 0.3);
          }
          .ts-guard-home-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 13px 20px;
            border-radius: 14px;
            border: 1.5px solid #e5e7eb;
            background: #ffffff;
            color: #374151;
            text-decoration: none;
            font-weight: 700;
            font-size: 0.95rem;
          }
          body.ts-dark .ts-guard-home-btn {
            background: #0f172a;
            border-color: rgba(148, 163, 184, 0.22);
            color: #e2e8f0;
          }
        `}</style>

        <div className="ts-guard-wrap">
          <motion.div
            className="ts-guard-card"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="ts-guard-icon">
              <ShieldAlert size={34} />
            </div>
            <h1>{t("admin.guardTitle")}</h1>
            <p>{t("admin.guardDesc")}</p>
            <div className="ts-guard-actions">
              <button
                type="button"
                className="ts-guard-login-btn"
                onClick={openLoginModal}
              >
                <ShieldCheck size={18} />
                <span>{t("nav.adminLogin")}</span>
              </button>
              <Link to="/" className="ts-guard-home-btn">
                <ArrowLeft size={17} />
                <span>{t("admin.backHome")}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        .ts-admin-page {
          max-width: 1240px;
          margin: 0 auto;
          padding: 36px 24px 72px;
        }

        /* HEADER */
        .ts-admin-header {
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
          border-radius: 28px;
          padding: 32px 34px;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 26px;
          box-shadow: 0 20px 44px rgba(30, 27, 75, 0.18);
        }

        body.ts-dark .ts-admin-header {
          background: linear-gradient(135deg, #1e293b 0%, #312e81 100%);
          border: 1px solid rgba(129, 140, 248, 0.24);
        }

        .ts-admin-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(16, 185, 129, 0.2);
          border: 1px solid rgba(52, 211, 153, 0.4);
          color: #6ee7b7;
          font-size: 0.82rem;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .ts-admin-header h1 {
          margin: 0 0 6px;
          font-size: clamp(1.65rem, 3vw, 2.2rem);
          font-weight: 900;
          letter-spacing: -0.02em;
        }

        .ts-admin-header p {
          margin: 0;
          color: #c7d2fe;
          font-size: 0.95rem;
        }

        .ts-admin-logout-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-admin-logout-btn:hover {
          background: #ef4444;
          border-color: #ef4444;
        }

        /* STATS BAR */
        .ts-admin-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 26px;
        }

        .ts-admin-stat {
          background: #ffffff;
          border-radius: 22px;
          padding: 20px 22px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 8px 24px rgba(30, 27, 75, 0.04);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-admin-stat {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 10px 28px rgba(2, 6, 23, 0.35);
        }

        .ts-admin-stat span {
          display: block;
          font-size: 0.82rem;
          font-weight: 600;
          color: #6b7280;
          margin-bottom: 4px;
        }

        body.ts-dark .ts-admin-stat span {
          color: #94a3b8;
        }

        .ts-admin-stat strong {
          font-size: 1.22rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-admin-stat strong {
          color: #f8fafc;
        }

        /* SECTION TABS */
        .ts-admin-tabs {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          padding: 7px;
          border-radius: 18px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 8px 22px rgba(30, 27, 75, 0.04);
          margin-bottom: 26px;
          flex-wrap: wrap;
        }

        body.ts-dark .ts-admin-tabs {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
        }

        .ts-admin-tab-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 11px 20px;
          border-radius: 13px;
          border: none;
          background: transparent;
          color: #4b5563;
          font-size: 0.93rem;
          font-weight: 700;
          cursor: pointer;
          transition: color 0.2s ease;
          z-index: 1;
        }

        body.ts-dark .ts-admin-tab-btn {
          color: #cbd5e1;
        }

        .ts-admin-tab-btn.active {
          color: #ffffff;
        }

        .ts-admin-tab-pill {
          position: absolute;
          inset: 0;
          border-radius: 13px;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          box-shadow: 0 8px 18px rgba(255, 111, 97, 0.3);
          z-index: -1;
        }

        .ts-tab-count {
          padding: 2px 8px;
          border-radius: 999px;
          font-size: 0.76rem;
          font-weight: 800;
          background: rgba(30, 27, 75, 0.08);
          color: #1e1b4b;
        }

        body.ts-dark .ts-tab-count {
          background: rgba(148, 163, 184, 0.18);
          color: #f8fafc;
        }

        .ts-admin-tab-btn.active .ts-tab-count {
          background: rgba(255, 255, 255, 0.25);
          color: #ffffff;
        }

        /* MAIN WORKSPACE (PRODUCTS) */
        .ts-admin-workspace {
          display: grid;
          grid-template-columns: 410px 1fr;
          gap: 28px;
          align-items: start;
        }

        /* FORM CARD */
        .ts-admin-form-card {
          background: #ffffff;
          border-radius: 28px;
          padding: 28px 26px;
          border: 1.5px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 14px 36px rgba(30, 27, 75, 0.05);
          position: sticky;
          top: 88px;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-admin-form-card {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 16px 38px rgba(2, 6, 23, 0.4);
        }

        .ts-admin-form-card.is-editing {
          border-color: #6366f1;
          box-shadow: 0 16px 40px rgba(99, 102, 241, 0.14);
        }

        .ts-af-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 20px;
        }

        .ts-af-head h2 {
          margin: 0;
          font-size: 1.22rem;
          font-weight: 800;
          color: #1e1b4b;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        body.ts-dark .ts-af-head h2 {
          color: #f8fafc;
        }

        .ts-af-cancel-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          border-radius: 999px;
          border: none;
          background: #fee2e2;
          color: #dc2626;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
        }

        body.ts-dark .ts-af-cancel-pill {
          background: rgba(239, 68, 68, 0.2);
          color: #fca5a5;
        }

        .ts-af-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .ts-af-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ts-af-label {
          font-size: 0.84rem;
          font-weight: 700;
          color: #374151;
        }

        body.ts-dark .ts-af-label {
          color: #e2e8f0;
        }

        .ts-af-input-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .ts-af-icon {
          position: absolute;
          left: 13px;
          color: #9ca3af;
          pointer-events: none;
        }

        body.ts-dark .ts-af-icon {
          color: #64748b;
        }

        .ts-af-input,
        .ts-af-textarea {
          width: 100%;
          padding: 12px 14px 12px 40px;
          border-radius: 13px;
          border: 1.5px solid #e5e7eb;
          background: #f9fafb;
          font-size: 0.93rem;
          color: #111827;
          outline: none;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        body.ts-dark .ts-af-input,
        body.ts-dark .ts-af-textarea {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #f8fafc;
        }

        body.ts-dark .ts-af-input::placeholder,
        body.ts-dark .ts-af-textarea::placeholder {
          color: #64748b;
        }

        .ts-af-textarea {
          min-height: 92px;
          resize: vertical;
        }

        .ts-af-input:focus,
        .ts-af-textarea:focus {
          background: #ffffff;
          border-color: #ff6f61;
          box-shadow: 0 0 0 4px rgba(255, 111, 97, 0.12);
        }

        body.ts-dark .ts-af-input:focus,
        body.ts-dark .ts-af-textarea:focus {
          background: #0f172a;
        }

        .ts-af-upload-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 4px;
        }

        .ts-af-file-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 14px;
          border-radius: 11px;
          border: 1.5px dashed #cbd5e1;
          background: #f8fafc;
          color: #334155;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        body.ts-dark .ts-af-file-btn {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.3);
          color: #cbd5e1;
        }

        .ts-af-file-btn:hover {
          border-color: #6366f1;
          color: #4f46e5;
          background: #eef2ff;
        }

        body.ts-dark .ts-af-file-btn:hover {
          border-color: #818cf8;
          color: #a5b4fc;
          background: rgba(99, 102, 241, 0.18);
        }

        .ts-af-preview {
          position: relative;
          height: 140px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #e5e7eb;
          background: #f3f4f6;
        }

        body.ts-dark .ts-af-preview {
          border-color: rgba(148, 163, 184, 0.22);
          background: #0f172a;
        }

        .ts-af-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .ts-af-preview-clear {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 28px;
          height: 28px;
          border-radius: 8px;
          border: none;
          background: rgba(15, 23, 42, 0.72);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .ts-af-error {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 13px;
          border-radius: 12px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          font-size: 0.84rem;
          font-weight: 600;
        }

        body.ts-dark .ts-af-error {
          background: rgba(239, 68, 68, 0.16);
          border-color: rgba(239, 68, 68, 0.35);
          color: #fca5a5;
        }

        .ts-af-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          font-size: 0.96rem;
          font-weight: 700;
          color: #ffffff;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          box-shadow: 0 10px 22px rgba(255, 111, 97, 0.3);
          transition: transform 0.2s ease;
        }

        .ts-af-submit.is-edit-submit {
          background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
          box-shadow: 0 10px 22px rgba(99, 102, 241, 0.3);
        }

        .ts-af-submit:hover {
          transform: translateY(-2px);
        }

        /* LIST PANEL */
        .ts-admin-list-panel {
          background: #ffffff;
          border-radius: 28px;
          padding: 28px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 14px 36px rgba(30, 27, 75, 0.04);
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-admin-list-panel {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 16px 38px rgba(2, 6, 23, 0.4);
        }

        .ts-al-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 22px;
        }

        .ts-al-top h2 {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-al-top h2 {
          color: #f8fafc;
        }

        .ts-al-search {
          position: relative;
          min-width: 250px;
          flex: 1;
          max-width: 340px;
        }

        .ts-al-search svg {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
        }

        body.ts-dark .ts-al-search svg {
          color: #64748b;
        }

        .ts-al-search input {
          width: 100%;
          padding: 10px 14px 10px 38px;
          border-radius: 12px;
          border: 1.5px solid #e5e7eb;
          background: #f9fafb;
          font-size: 0.9rem;
          color: #111827;
          outline: none;
        }

        body.ts-dark .ts-al-search input {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #f8fafc;
        }

        body.ts-dark .ts-al-search input::placeholder {
          color: #64748b;
        }

        .ts-al-search input:focus {
          background: #ffffff;
          border-color: #6366f1;
        }

        body.ts-dark .ts-al-search input:focus {
          background: #0f172a;
        }

        .ts-al-items {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .ts-al-item {
          display: grid;
          grid-template-columns: 88px 1fr auto;
          align-items: center;
          gap: 16px;
          padding: 14px;
          border-radius: 20px;
          border: 1.5px solid #f1f5f9;
          background: #fafafa;
          transition: all 0.2s ease;
        }

        body.ts-dark .ts-al-item {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.14);
        }

        .ts-al-item:hover {
          background: #ffffff;
          border-color: rgba(99, 102, 241, 0.25);
          box-shadow: 0 8px 22px rgba(30, 27, 75, 0.05);
        }

        body.ts-dark .ts-al-item:hover {
          background: #162033;
          border-color: rgba(129, 140, 248, 0.35);
        }

        .ts-al-item.is-active-edit {
          background: #eef2ff;
          border-color: #6366f1;
        }

        body.ts-dark .ts-al-item.is-active-edit {
          background: rgba(99, 102, 241, 0.18);
          border-color: #818cf8;
        }

        .ts-al-thumb {
          width: 88px;
          height: 88px;
          border-radius: 15px;
          object-fit: cover;
          background: #e5e7eb;
        }

        .ts-al-info h3 {
          margin: 0 0 4px;
          font-size: 1.04rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-al-info h3 {
          color: #f8fafc;
        }

        .ts-al-price {
          display: inline-block;
          font-size: 0.92rem;
          font-weight: 800;
          color: #ff6f61;
          margin-bottom: 5px;
        }

        .ts-al-desc {
          margin: 0;
          font-size: 0.85rem;
          color: #6b7280;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          line-height: 1.45;
        }

        body.ts-dark .ts-al-desc {
          color: #94a3b8;
        }

        .ts-al-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ts-al-btn-edit,
        .ts-al-btn-del,
        .ts-al-btn-confirm,
        .ts-al-btn-cancel {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          height: 38px;
          padding: 0 13px;
          border-radius: 11px;
          border: none;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-al-btn-edit {
          background: #eef2ff;
          color: #4f46e5;
        }

        body.ts-dark .ts-al-btn-edit {
          background: rgba(99, 102, 241, 0.2);
          color: #a5b4fc;
        }

        .ts-al-btn-edit:hover {
          background: #4f46e5;
          color: #ffffff;
        }

        .ts-al-btn-del {
          background: #fef2f2;
          color: #ef4444;
        }

        body.ts-dark .ts-al-btn-del {
          background: rgba(239, 68, 68, 0.18);
          color: #fca5a5;
        }

        .ts-al-btn-del:hover {
          background: #ef4444;
          color: #ffffff;
        }

        .ts-al-btn-confirm {
          background: #ef4444;
          color: #ffffff;
        }

        .ts-al-btn-cancel {
          background: #e5e7eb;
          color: #374151;
        }

        body.ts-dark .ts-al-btn-cancel {
          background: #334155;
          color: #e2e8f0;
        }

        .ts-al-empty {
          text-align: center;
          padding: 44px 20px;
          color: #6b7280;
          font-size: 0.95rem;
        }

        body.ts-dark .ts-al-empty {
          color: #94a3b8;
        }

        /* ORDERS SECTION */
        .ts-orders-panel {
          background: #ffffff;
          border-radius: 28px;
          padding: 28px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 14px 36px rgba(30, 27, 75, 0.04);
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        body.ts-dark .ts-orders-panel {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 16px 38px rgba(2, 6, 23, 0.4);
        }

        .ts-ord-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 24px;
        }

        .ts-ord-filters {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .ts-ord-filter-pill {
          padding: 8px 15px;
          border-radius: 999px;
          border: 1.5px solid #e5e7eb;
          background: #ffffff;
          color: #4b5563;
          font-size: 0.84rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        body.ts-dark .ts-ord-filter-pill {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #cbd5e1;
        }

        .ts-ord-filter-pill.active {
          background: #1e1b4b;
          border-color: #1e1b4b;
          color: #ffffff;
        }

        body.ts-dark .ts-ord-filter-pill.active {
          background: #6366f1;
          border-color: #6366f1;
          color: #ffffff;
        }

        .ts-ord-list {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .ts-ord-card {
          border-radius: 22px;
          border: 1.5px solid #eef2ff;
          background: #fcfcff;
          padding: 22px;
          transition: box-shadow 0.2s ease, border-color 0.2s ease, background 0.25s ease;
        }

        body.ts-dark .ts-ord-card {
          background: #0f172a;
          border-color: rgba(129, 140, 248, 0.22);
        }

        .ts-ord-card:hover {
          border-color: rgba(99, 102, 241, 0.35);
          box-shadow: 0 10px 28px rgba(30, 27, 75, 0.06);
        }

        .ts-ord-card.is-delivered {
          background: #f8fafc;
          border-color: #e2e8f0;
        }

        body.ts-dark .ts-ord-card.is-delivered {
          background: #0b1120;
          border-color: rgba(148, 163, 184, 0.14);
        }

        .ts-ord-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding-bottom: 14px;
          border-bottom: 1px solid #e5e7eb;
          margin-bottom: 16px;
        }

        body.ts-dark .ts-ord-card-head {
          border-bottom-color: rgba(148, 163, 184, 0.14);
        }

        .ts-ord-id-group {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .ts-ord-number {
          font-size: 1.05rem;
          font-weight: 900;
          color: #1e1b4b;
          background: #eef2ff;
          padding: 5px 12px;
          border-radius: 10px;
        }

        body.ts-dark .ts-ord-number {
          background: rgba(99, 102, 241, 0.22);
          color: #a5b4fc;
        }

        .ts-ord-date {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.83rem;
          color: #6b7280;
          font-weight: 600;
        }

        body.ts-dark .ts-ord-date {
          color: #94a3b8;
        }

        .ts-ord-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 0.78rem;
          font-weight: 800;
        }

        .ts-ord-status-badge.is-new {
          background: #fff1f0;
          color: #e11d48;
          border: 1px solid #fecdd3;
        }

        body.ts-dark .ts-ord-status-badge.is-new {
          background: rgba(244, 63, 94, 0.16);
          color: #fda4af;
          border-color: rgba(244, 63, 94, 0.35);
        }

        .ts-ord-status-badge.is-done {
          background: #ecfdf5;
          color: #059669;
          border: 1px solid #a7f3d0;
        }

        body.ts-dark .ts-ord-status-badge.is-done {
          background: rgba(16, 185, 129, 0.16);
          color: #6ee7b7;
          border-color: rgba(16, 185, 129, 0.35);
        }

        .ts-ord-status-toggle {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 11px;
          border: none;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-ord-status-toggle.to-done {
          background: #10b981;
          color: #ffffff;
        }

        .ts-ord-status-toggle.to-done:hover {
          background: #059669;
        }

        .ts-ord-status-toggle.to-new {
          background: #e5e7eb;
          color: #374151;
        }

        body.ts-dark .ts-ord-status-toggle.to-new {
          background: #334155;
          color: #e2e8f0;
        }

        .ts-ord-body-grid {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 20px;
          align-items: start;
        }

        .ts-ord-customer-box {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 15px 16px;
          display: flex;
          flex-direction: column;
          gap: 9px;
          font-size: 0.88rem;
        }

        body.ts-dark .ts-ord-customer-box {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.16);
        }

        .ts-ord-c-row {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          color: #374151;
          line-height: 1.45;
        }

        body.ts-dark .ts-ord-c-row {
          color: #cbd5e1;
        }

        .ts-ord-c-row svg {
          color: #6366f1;
          flex-shrink: 0;
          margin-top: 2px;
        }

        body.ts-dark .ts-ord-c-row svg {
          color: #818cf8;
        }

        .ts-ord-items-box {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 15px 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        body.ts-dark .ts-ord-items-box {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.16);
        }

        .ts-ord-item-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding-bottom: 8px;
          border-bottom: 1px dashed #f1f5f9;
        }

        body.ts-dark .ts-ord-item-line {
          border-bottom-color: rgba(148, 163, 184, 0.14);
        }

        .ts-ord-item-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ts-ord-item-left img {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          object-fit: cover;
        }

        .ts-ord-item-left strong {
          display: block;
          font-size: 0.88rem;
          color: #1e1b4b;
        }

        body.ts-dark .ts-ord-item-left strong {
          color: #f8fafc;
        }

        .ts-ord-item-left span {
          font-size: 0.78rem;
          color: #6b7280;
        }

        body.ts-dark .ts-ord-item-left span {
          color: #94a3b8;
        }

        .ts-ord-item-sum {
          font-size: 0.88rem;
          font-weight: 800;
          color: #1e1b4b;
          white-space: nowrap;
        }

        body.ts-dark .ts-ord-item-sum {
          color: #f8fafc;
        }

        .ts-ord-totals {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding-top: 4px;
          font-size: 0.84rem;
          color: #4b5563;
        }

        body.ts-dark .ts-ord-totals {
          color: #94a3b8;
        }

        .ts-ord-total-row {
          display: flex;
          justify-content: space-between;
        }

        .ts-ord-total-row.is-grand {
          margin-top: 4px;
          padding-top: 8px;
          border-top: 1px solid #e5e7eb;
          font-size: 0.98rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-ord-total-row.is-grand {
          border-top-color: rgba(148, 163, 184, 0.2);
          color: #f8fafc;
        }

        .ts-ord-total-row.is-grand strong {
          color: #ff6f61;
          font-size: 1.06rem;
        }

        @media (max-width: 1024px) {
          .ts-admin-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          .ts-admin-workspace,
          .ts-ord-body-grid {
            grid-template-columns: 1fr;
          }
          .ts-admin-form-card {
            position: static;
          }
        }

        @media (max-width: 600px) {
          .ts-admin-stats {
            grid-template-columns: 1fr;
          }
          .ts-al-item {
            grid-template-columns: 72px 1fr;
          }
          .ts-al-actions {
            grid-column: 1 / -1;
            justify-content: flex-end;
            padding-top: 8px;
            border-top: 1px solid rgba(148, 163, 184, 0.2);
          }
        }
      `}</style>

      <div className="ts-admin-page">
        {/* HEADER */}
        <motion.div
          className="ts-admin-header"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <div className="ts-admin-badge">
              <Sparkles size={14} />
              <span>{t("admin.sessionActive")}</span>
            </div>
            <h1>{t("admin.title")}</h1>
            <p>{t("admin.subtitle")}</p>
          </div>

          <button
            type="button"
            className="ts-admin-logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            <span>{t("admin.logoutBtn")}</span>
          </button>
        </motion.div>

        {/* STATS */}
        <div className="ts-admin-stats">
          <div className="ts-admin-stat">
            <div>
              <span>{t("admin.statProducts")}</span>
              <strong>{stats.count}</strong>
            </div>
            <Package size={25} color="#ff6f61" />
          </div>

          <div className="ts-admin-stat">
            <div>
              <span>{t("admin.statAvg")}</span>
              <strong>{formatPrice(stats.avgPrice)}</strong>
            </div>
            <DollarSign size={25} color="#6366f1" />
          </div>

          <div className="ts-admin-stat">
            <div>
              <span>{t("admin.statOrders")}</span>
              <strong>
                {stats.ordersCount}{" "}
                {stats.newOrdersCount > 0 &&
                  `(${stats.newOrdersCount} ${t("admin.statNew")})`}
              </strong>
            </div>
            <ShoppingBag size={25} color="#f59e0b" />
          </div>

          <div className="ts-admin-stat">
            <div>
              <span>{t("admin.statRevenue")}</span>
              <strong>{formatPrice(stats.totalRevenue)}</strong>
            </div>
            <ShieldCheck size={25} color="#10b981" />
          </div>
        </div>

        {/* SECTION TABS */}
        <div className="ts-admin-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "products"}
            className={`ts-admin-tab-btn ${
              activeTab === "products" ? "active" : ""
            }`}
            onClick={() => setActiveTab("products")}
          >
            {activeTab === "products" && (
              <motion.span
                layoutId="ts-admin-active-tab"
                className="ts-admin-tab-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <Package size={17} />
            <span>{t("admin.tabProducts")}</span>
            <span className="ts-tab-count">{toys.length}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "orders"}
            className={`ts-admin-tab-btn ${
              activeTab === "orders" ? "active" : ""
            }`}
            onClick={() => setActiveTab("orders")}
          >
            {activeTab === "orders" && (
              <motion.span
                layoutId="ts-admin-active-tab"
                className="ts-admin-tab-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <ShoppingBag size={17} />
            <span>{t("admin.tabOrders")}</span>
            <span className="ts-tab-count">{orders.length}</span>
          </button>
        </div>

        {/* TAB 1: PRODUCTS MANAGEMENT */}
        {activeTab === "products" ? (
          <div className="ts-admin-workspace">
            {/* LEFT: ADD / EDIT FORM */}
            <div
              ref={formRef}
              className={`ts-admin-form-card ${
                editingId !== null ? "is-editing" : ""
              }`}
            >
              <div className="ts-af-head">
                <h2>
                  {editingId !== null ? (
                    <>
                      <Pencil size={19} color="#6366f1" />
                      <span>{t("admin.editTitle")}</span>
                    </>
                  ) : (
                    <>
                      <Plus size={20} color="#ff6f61" />
                      <span>{t("admin.addTitle")}</span>
                    </>
                  )}
                </h2>

                {editingId !== null && (
                  <button
                    type="button"
                    className="ts-af-cancel-pill"
                    onClick={handleCancelEdit}
                  >
                    <X size={13} />
                    <span>{t("admin.cancelEdit")}</span>
                  </button>
                )}
              </div>

              <form className="ts-af-form" onSubmit={handleSubmit}>
                <div className="ts-af-group">
                  <label className="ts-af-label" htmlFor="ts-af-name">
                    {t("admin.nameLabel")}
                  </label>
                  <div className="ts-af-input-box">
                    <Package size={17} className="ts-af-icon" />
                    <input
                      id="ts-af-name"
                      name="name"
                      type="text"
                      className="ts-af-input"
                      placeholder={t("admin.namePh")}
                      value={form.name}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="ts-af-group">
                  <label className="ts-af-label" htmlFor="ts-af-price">
                    {t("admin.priceLabel")}
                  </label>
                  <div className="ts-af-input-box">
                    <DollarSign size={17} className="ts-af-icon" />
                    <input
                      id="ts-af-price"
                      name="price"
                      type="number"
                      min="1000"
                      step="1000"
                      className="ts-af-input"
                      placeholder="250000"
                      value={form.price}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="ts-af-group">
                  <label className="ts-af-label" htmlFor="ts-af-image">
                    {t("admin.imageLabel")}
                  </label>
                  <div className="ts-af-input-box">
                    <ImageIcon size={17} className="ts-af-icon" />
                    <input
                      id="ts-af-image"
                      name="image"
                      type="text"
                      className="ts-af-input"
                      placeholder="https://..."
                      value={form.image}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="ts-af-upload-row">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      style={{ display: "none" }}
                    />
                    <button
                      type="button"
                      className="ts-af-file-btn"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload size={15} />
                      <span>{t("admin.uploadBtn")}</span>
                    </button>
                  </div>

                  {form.image && (
                    <div className="ts-af-preview">
                      <img
                        src={form.image}
                        alt="Preview"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                      <button
                        type="button"
                        className="ts-af-preview-clear"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, image: "" }));
                          if (fileInputRef.current)
                            fileInputRef.current.value = "";
                        }}
                        title="Remove"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="ts-af-group">
                  <label className="ts-af-label" htmlFor="ts-af-desc">
                    {t("admin.descLabel")}
                  </label>
                  <div
                    className="ts-af-input-box"
                    style={{ alignItems: "flex-start" }}
                  >
                    <FileText
                      size={17}
                      className="ts-af-icon"
                      style={{ top: "14px" }}
                    />
                    <textarea
                      id="ts-af-desc"
                      name="description"
                      className="ts-af-textarea"
                      placeholder={t("admin.descPh")}
                      value={form.description}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {formError && (
                  <div className="ts-af-error" role="alert">
                    <AlertCircle size={16} style={{ flexShrink: 0 }} />
                    <span>{formError}</span>
                  </div>
                )}

                <motion.button
                  type="submit"
                  className={`ts-af-submit ${
                    editingId !== null ? "is-edit-submit" : ""
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  {editingId !== null ? (
                    <>
                      <Check size={18} />
                      <span>{t("admin.saveBtn")}</span>
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      <span>{t("admin.addBtn")}</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>

            {/* RIGHT: PRODUCT LIST */}
            <div className="ts-admin-list-panel">
              <div className="ts-al-top">
                <h2>
                  {t("admin.existingTitle")} ({filteredToys.length})
                </h2>
                <div className="ts-al-search">
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder={t("admin.searchListPh")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {filteredToys.length > 0 ? (
                <div className="ts-al-items">
                  <AnimatePresence initial={false}>
                    {filteredToys.map((toy) => {
                      const isBeingEdited = editingId === toy.id;
                      const isConfirmingDelete = deleteConfirmId === toy.id;

                      return (
                        <motion.div
                          layout
                          key={toy.id}
                          className={`ts-al-item ${
                            isBeingEdited ? "is-active-edit" : ""
                          }`}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -24 }}
                          transition={{ duration: 0.25 }}
                        >
                          <img
                            src={toy.image}
                            alt={toy.name}
                            className="ts-al-thumb"
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                          />

                          <div className="ts-al-info">
                            <h3>{toy.name}</h3>
                            <span className="ts-al-price">
                              {formatPrice(toy.price)}
                            </span>
                            <p className="ts-al-desc">{toy.description}</p>
                          </div>

                          <div className="ts-al-actions">
                            {isConfirmingDelete ? (
                              <>
                                <button
                                  type="button"
                                  className="ts-al-btn-confirm"
                                  onClick={() => {
                                    deleteToy(toy.id);
                                    setDeleteConfirmId(null);
                                    if (editingId === toy.id) {
                                      handleCancelEdit();
                                    }
                                  }}
                                >
                                  <Check size={15} />
                                  <span>{t("admin.deleteBtn")}</span>
                                </button>
                                <button
                                  type="button"
                                  className="ts-al-btn-cancel"
                                  onClick={() => setDeleteConfirmId(null)}
                                >
                                  <X size={15} />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  className="ts-al-btn-edit"
                                  onClick={() => handleStartEdit(toy)}
                                  title={t("admin.editBtn")}
                                >
                                  <Pencil size={15} />
                                  <span>{t("admin.editBtn")}</span>
                                </button>
                                <button
                                  type="button"
                                  className="ts-al-btn-del"
                                  onClick={() => setDeleteConfirmId(toy.id)}
                                  title={t("admin.deleteBtn")}
                                >
                                  <Trash2 size={15} />
                                </button>
                              </>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="ts-al-empty">{t("admin.emptyProducts")}</div>
              )}
            </div>
          </div>
        ) : (
          /* TAB 2: CUSTOMER ORDERS */
          <div className="ts-orders-panel">
            <div className="ts-ord-toolbar">
              <div className="ts-ord-filters">
                <button
                  type="button"
                  className={`ts-ord-filter-pill ${
                    orderStatusFilter === "all" ? "active" : ""
                  }`}
                  onClick={() => setOrderStatusFilter("all")}
                >
                  {t("admin.filterAll")} ({orders.length})
                </button>
                <button
                  type="button"
                  className={`ts-ord-filter-pill ${
                    orderStatusFilter === "new" ? "active" : ""
                  }`}
                  onClick={() => setOrderStatusFilter("new")}
                >
                  {t("admin.filterNew")} ({stats.newOrdersCount})
                </button>
                <button
                  type="button"
                  className={`ts-ord-filter-pill ${
                    orderStatusFilter === "delivered" ? "active" : ""
                  }`}
                  onClick={() => setOrderStatusFilter("delivered")}
                >
                  {t("admin.filterDelivered")} (
                  {orders.length - stats.newOrdersCount})
                </button>
              </div>

              <div className="ts-al-search">
                <Search size={16} />
                <input
                  type="text"
                  placeholder={t("admin.searchOrdersPh")}
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                />
              </div>
            </div>

            {filteredOrders.length > 0 ? (
              <div className="ts-ord-list">
                <AnimatePresence initial={false}>
                  {filteredOrders.map((order) => {
                    const status = orderStatuses[order.id] || "new";
                    const isDelivered = status === "delivered";

                    return (
                      <motion.article
                        layout
                        key={order.id}
                        className={`ts-ord-card ${
                          isDelivered ? "is-delivered" : ""
                        }`}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="ts-ord-card-head">
                          <div className="ts-ord-id-group">
                            <span className="ts-ord-number">
                              #{order.orderNumber}
                            </span>
                            <span
                              className={`ts-ord-status-badge ${
                                isDelivered ? "is-done" : "is-new"
                              }`}
                            >
                              {isDelivered ? (
                                <>
                                  <CheckCircle2 size={14} />{" "}
                                  {t("admin.statusDone")}
                                </>
                              ) : (
                                <>
                                  <Sparkles size={14} />{" "}
                                  {t("admin.statusNew")}
                                </>
                              )}
                            </span>
                            <span className="ts-ord-date">
                              <Clock size={14} /> {order.createdAt}
                            </span>
                          </div>

                          <button
                            type="button"
                            className={`ts-ord-status-toggle ${
                              isDelivered ? "to-new" : "to-done"
                            }`}
                            onClick={() => toggleOrderStatus(order)}
                          >
                            {isDelivered ? (
                              <span>{t("admin.markNew")}</span>
                            ) : (
                              <>
                                <Check size={15} />
                                <span>{t("admin.markDone")}</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="ts-ord-body-grid">
                          {/* CUSTOMER DETAILS */}
                          <div className="ts-ord-customer-box">
                            <div className="ts-ord-c-row">
                              <User size={16} />
                              <div>
                                <strong>{order.customer?.fullName}</strong>
                              </div>
                            </div>

                            <div className="ts-ord-c-row">
                              <Phone size={16} />
                              <a
                                href={`tel:${order.customer?.phone}`}
                                style={{
                                  color: "#6366f1",
                                  fontWeight: 700,
                                  textDecoration: "none",
                                }}
                              >
                                {order.customer?.phone}
                              </a>
                            </div>

                            <div className="ts-ord-c-row">
                              {order.deliveryMethod === "pickup" ? (
                                <Store size={16} />
                              ) : (
                                <Truck size={16} />
                              )}
                              <span>
                                <strong>
                                  {getDeliveryLabel(order.deliveryMethod)}
                                </strong>{" "}
                                — {order.customer?.address}
                              </span>
                            </div>

                            <div className="ts-ord-c-row">
                              <CreditCard size={16} />
                              <span>{order.customer?.paymentMethod}</span>
                            </div>

                            {order.giftWrap && (
                              <div
                                className="ts-ord-c-row"
                                style={{ color: "#f59e0b", fontWeight: 700 }}
                              >
                                <Gift size={16} color="#f59e0b" />
                                <span>{t("cart.giftWrapTitle")}</span>
                              </div>
                            )}
                          </div>

                          {/* ORDERED ITEMS & TOTAL */}
                          <div className="ts-ord-items-box">
                            {order.items?.map((item) => (
                              <div
                                key={`${order.id}-${item.id}`}
                                className="ts-ord-item-line"
                              >
                                <div className="ts-ord-item-left">
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    onError={(e) => {
                                      e.currentTarget.src = FALLBACK_IMAGE;
                                    }}
                                  />
                                  <div>
                                    <strong>{item.name}</strong>
                                    <span>
                                      {formatPrice(item.price)} × {item.quantity}
                                    </span>
                                  </div>
                                </div>
                                <span className="ts-ord-item-sum">
                                  {formatPrice(item.price * item.quantity)}
                                </span>
                              </div>
                            ))}

                            <div className="ts-ord-totals">
                              <div className="ts-ord-total-row">
                                <span>{t("cart.productsLabel")}:</span>
                                <span>{formatPrice(order.subtotal)}</span>
                              </div>
                              <div className="ts-ord-total-row">
                                <span>{t("cart.deliveryLabel")}</span>
                                <span>
                                  {order.deliveryFee === 0
                                    ? t("cart.freeWord")
                                    : formatPrice(order.deliveryFee)}
                                </span>
                              </div>
                              <div className="ts-ord-total-row is-grand">
                                <span>{t("cart.totalLabel")}</span>
                                <strong>{formatPrice(order.total)}</strong>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>
            ) : (
              <div className="ts-al-empty">
                {orders.length === 0
                  ? t("admin.emptyOrders")
                  : t("admin.emptyFilteredOrders")}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default AdminPanel;