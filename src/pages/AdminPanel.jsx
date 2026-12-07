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
  BarChart3,
  TrendingUp,
  Tag,
  Download,
  Printer,
  Copy,
  Star,
  AlertTriangle,
  Sliders,
  Percent,
  Layers,
} from "lucide-react";
import { useToys } from "../context/ToyContext";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80";

const STORAGE = {
  ORDER_STATUSES: "toyshop_order_statuses_v2",
  ORDER_NOTES: "toyshop_order_notes_v1",
  HIDDEN_ORDERS: "toyshop_hidden_orders_v1",
  PRODUCT_META: "toyshop_product_meta_v1",
  PROMOS: "toyshop_promos_v1",
  STORE_SETTINGS: "toyshop_store_settings_v1",
};

const CATEGORIES = [
  "Montessori",
  "Yumshoq o‘yinchoqlar",
  "Konstruktor",
  "STEM & Robotlar",
  "Yog‘och o‘yinchoqlar",
];

const AGE_GROUPS = ["0–2 yosh", "3–5 yosh", "6–9 yosh", "10+ yosh"];

const DEFAULT_PROMOS = [
  { id: 1, code: "TOY2026", discount: 15, minOrder: 200000, active: true },
  { id: 2, code: "BOLALIK10", discount: 10, minOrder: 100000, active: true },
];

const DEFAULT_SETTINGS = {
  storePhone: "+998 (90) 123-45-67",
  telegramAdmin: "@toyshop_uz",
  workHours: "09:00 – 21:00",
  freeDeliveryLimit: 300000,
  acceptingOrders: true,
};

const EMPTY_FORM = {
  name: "",
  price: "",
  discount: "0",
  category: CATEGORIES[0],
  ageGroup: AGE_GROUPS[1],
  stock: "15",
  featured: false,
  image: "",
  description: "",
};

const PANEL_I18N = {
  uz: {
    tabDashboard: "Analitika",
    tabProducts: "O‘yinchoqlar & Ombor",
    tabOrders: "Buyurtmalar CRM",
    tabPromos: "Promo-kod & Sozlamalar",
    avgOrderVal: "O‘rtacha chek",
    lowStockCount: "kam qolgan",
    weeklyChartTitle: "Haftalik savdo dinamikasi",
    weeklyChartSub: "Kunlar bo‘yicha tushum va buyurtmalar faolligi",
    topToysTitle: "Top va bestseller o‘yinchoqlar",
    quickActionsTitle: "Tezkor boshqaruv",
    exportProductsCsv: "Mahsulotlarni CSV yuklash",
    exportOrdersCsv: "Buyurtmalarni CSV yuklash",
    backupJson: "To‘liq zaxira nusxa (JSON)",
    categoryLabel: "Kategoriya",
    ageLabel: "Yosh toifasi",
    stockLabel: "Ombordagi soni (dona)",
    discountLabel: "Chegirma (%)",
    featuredLabel: "Bestseller / Hit sifatida belgilash",
    allCategories: "Barcha kategoriyalar",
    lowStockOnly: "Kam qolganlar (≤5)",
    stockWord: "Ombor",
    duplicateBtn: "Nusxa",
    statusNew: "Yangi",
    statusProcessing: "Tayyorlanmoqda",
    statusDelivered: "Yetkazildi",
    statusCancelled: "Bekor qilindi",
    printReceipt: "Chek",
    notePlaceholder: "Kuryer yoki menejer uchun ichki izoh...",
    saveNote: "Saqlash",
    promoTitle: "Chegirma promo-kodlari",
    promoCodePh: "KOD (masalan: YANGIYIL20)",
    promoDiscPh: "Chegirma %",
    promoMinPh: "Min. buyurtma (so‘m)",
    addPromoBtn: "Promo-kod qo‘shish",
    activeWord: "Faol",
    pausedWord: "Nofaol",
    settingsTitle: "Do‘kon umumiy sozlamalari",
    acceptOrdersLabel: "Sayt orqali yangi buyurtmalarni qabul qilish",
    saveSettingsBtn: "Sozlamalarni saqlash",
    receiptModalTitle: "Rasmiy savdo cheki",
    printNowBtn: "Chop etish (Print)",
  },
  ru: {
    tabDashboard: "Аналитика",
    tabProducts: "Игрушки и Склад",
    tabOrders: "Заказы CRM",
    tabPromos: "Промокоды и Настройки",
    avgOrderVal: "Средний чек",
    lowStockCount: "мало на складе",
    weeklyChartTitle: "Недельная динамика продаж",
    weeklyChartSub: "Выручка и активность заказов по дням",
    topToysTitle: "Топ и бестселлеры",
    quickActionsTitle: "Быстрые действия",
    exportProductsCsv: "Скачать товары (CSV)",
    exportOrdersCsv: "Скачать заказы (CSV)",
    backupJson: "Полный бэкап (JSON)",
    categoryLabel: "Категория",
    ageLabel: "Возраст",
    stockLabel: "Остаток на складе (шт.)",
    discountLabel: "Скидка (%)",
    featuredLabel: "Отметить как Хит / Бестселлер",
    allCategories: "Все категории",
    lowStockOnly: "Мало на складе (≤5)",
    stockWord: "Склад",
    duplicateBtn: "Копия",
    statusNew: "Новый",
    statusProcessing: "Готовится",
    statusDelivered: "Доставлен",
    statusCancelled: "Отменён",
    printReceipt: "Чек",
    notePlaceholder: "Внутренняя заметка для курьера или менеджера...",
    saveNote: "Сохранить",
    promoTitle: "Промокоды на скидку",
    promoCodePh: "КОД (напр: SALE20)",
    promoDiscPh: "Скидка %",
    promoMinPh: "Мин. заказ (сум)",
    addPromoBtn: "Добавить промокод",
    activeWord: "Активен",
    pausedWord: "Отключён",
    settingsTitle: "Общие настройки магазина",
    acceptOrdersLabel: "Принимать новые заказы через сайт",
    saveSettingsBtn: "Сохранить настройки",
    receiptModalTitle: "Товарный чек",
    printNowBtn: "Печать (Print)",
  },
  en: {
    tabDashboard: "Analytics",
    tabProducts: "Toys & Inventory",
    tabOrders: "Orders CRM",
    tabPromos: "Promos & Settings",
    avgOrderVal: "Avg Order Value",
    lowStockCount: "low stock",
    weeklyChartTitle: "Weekly Sales Performance",
    weeklyChartSub: "Daily revenue and order activity breakdown",
    topToysTitle: "Top & Bestseller Toys",
    quickActionsTitle: "Quick Actions",
    exportProductsCsv: "Export Products CSV",
    exportOrdersCsv: "Export Orders CSV",
    backupJson: "Full Backup (JSON)",
    categoryLabel: "Category",
    ageLabel: "Age Group",
    stockLabel: "Stock Quantity (pcs)",
    discountLabel: "Discount (%)",
    featuredLabel: "Mark as Bestseller / Featured",
    allCategories: "All Categories",
    lowStockOnly: "Low Stock (≤5)",
    stockWord: "Stock",
    duplicateBtn: "Clone",
    statusNew: "New",
    statusProcessing: "Processing",
    statusDelivered: "Delivered",
    statusCancelled: "Cancelled",
    printReceipt: "Receipt",
    notePlaceholder: "Internal note for courier or manager...",
    saveNote: "Save",
    promoTitle: "Discount Promo Codes",
    promoCodePh: "CODE (e.g. SAVE20)",
    promoDiscPh: "Discount %",
    promoMinPh: "Min. order (UZS)",
    addPromoBtn: "Add Promo Code",
    activeWord: "Active",
    pausedWord: "Paused",
    settingsTitle: "Store Settings",
    acceptOrdersLabel: "Accept new orders from storefront",
    saveSettingsBtn: "Save Settings",
    receiptModalTitle: "Official Order Receipt",
    printNowBtn: "Print Receipt",
  },
  tr: {
    tabDashboard: "Analitik",
    tabProducts: "Oyuncak & Stok",
    tabOrders: "Sipariş CRM",
    tabPromos: "Promosyon & Ayarlar",
    avgOrderVal: "Ortalama Sepet",
    lowStockCount: "az stok",
    weeklyChartTitle: "Haftalık Satış Performansı",
    weeklyChartSub: "Günlük gelir ve sipariş hareketliliği",
    topToysTitle: "En Popüler Oyuncaklar",
    quickActionsTitle: "Hızlı İşlemler",
    exportProductsCsv: "Ürünleri CSV İndir",
    exportOrdersCsv: "Siparişleri CSV İndir",
    backupJson: "Tam Yedekleme (JSON)",
    categoryLabel: "Kategori",
    ageLabel: "Yaş Grubu",
    stockLabel: "Stok Adedi",
    discountLabel: "İndirim (%)",
    featuredLabel: "Çok Satan / Öne Çıkan olarak işaretle",
    allCategories: "Tüm Kategoriler",
    lowStockOnly: "Az Stok (≤5)",
    stockWord: "Stok",
    duplicateBtn: "Kopyala",
    statusNew: "Yeni",
    statusProcessing: "Hazırlanıyor",
    statusDelivered: "Teslim Edildi",
    statusCancelled: "İptal Edildi",
    printReceipt: "Fiş",
    notePlaceholder: "Kurye veya yönetici için iç not...",
    saveNote: "Kaydet",
    promoTitle: "İndirim Promosyon Kodları",
    promoCodePh: "KOD (örn: INDIRIM20)",
    promoDiscPh: "İndirim %",
    promoMinPh: "Min. sipariş (UZS)",
    addPromoBtn: "Promosyon Ekle",
    activeWord: "Aktif",
    pausedWord: "Pasif",
    settingsTitle: "Mağaza Genel Ayarları",
    acceptOrdersLabel: "Site üzerinden yeni sipariş kabul et",
    saveSettingsBtn: "Ayarları Kaydet",
    receiptModalTitle: "Resmi Sipariş Fişi",
    printNowBtn: "Yazdır (Print)",
  },
  ko: {
    tabDashboard: "통계 대시보드",
    tabProducts: "장난감 & 재고",
    tabOrders: "주문 CRM",
    tabPromos: "프로모션 & 설정",
    avgOrderVal: "평균 주문액",
    lowStockCount: "재고 부족",
    weeklyChartTitle: "주간 매출 추이",
    weeklyChartSub: "요일별 매출 및 주문 현황",
    topToysTitle: "인기 베스트셀러 장난감",
    quickActionsTitle: "빠른 작업",
    exportProductsCsv: "상품 목록 CSV 다운로드",
    exportOrdersCsv: "주문 내역 CSV 다운로드",
    backupJson: "전체 백업 (JSON)",
    categoryLabel: "카테고리",
    ageLabel: "권장 연령",
    stockLabel: "재고 수량 (개)",
    discountLabel: "할인율 (%)",
    featuredLabel: "베스트셀러 / 추천 상품으로 표시",
    allCategories: "전체 카테고리",
    lowStockOnly: "재고 부족 (≤5)",
    stockWord: "재고",
    duplicateBtn: "복제",
    statusNew: "신규",
    statusProcessing: "준비 중",
    statusDelivered: "배송 완료",
    statusCancelled: "취소됨",
    printReceipt: "영수증",
    notePlaceholder: "배송 기사 또는 관리자 메모...",
    saveNote: "저장",
    promoTitle: "할인 프로모션 코드",
    promoCodePh: "코드 (예: TOY20)",
    promoDiscPh: "할인율 %",
    promoMinPh: "최소 주문액 (UZS)",
    addPromoBtn: "프로모션 추가",
    activeWord: "활성",
    pausedWord: "비활성",
    settingsTitle: "스토어 기본 설정",
    acceptOrdersLabel: "온라인 스토어 신규 주문 접수 허용",
    saveSettingsBtn: "설정 저장",
    receiptModalTitle: "공식 주문 영수증",
    printNowBtn: "인쇄하기 (Print)",
  },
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

  const pt = PANEL_I18N[lang] || PANEL_I18N.uz;

  const [activeTab, setActiveTab] = useState("dashboard"); // "dashboard" | "products" | "orders" | "promos"
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [lowStockFilter, setLowStockFilter] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Qo'shimcha mahsulot metama'lumotlari (kategoriya, yosh, ombor, chegirma, bestseller)
  const [productMeta, setProductMeta] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE.PRODUCT_META);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Buyurtma holatlari, ichki izohlar va chek modali
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [orderStatuses, setOrderStatuses] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE.ORDER_STATUSES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [orderNotes, setOrderNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE.ORDER_NOTES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [noteDrafts, setNoteDrafts] = useState({});

  const [hiddenOrderIds, setHiddenOrderIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE.HIDDEN_ORDERS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [receiptOrder, setReceiptOrder] = useState(null);

  // Promo-kodlar
  const [promos, setPromos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE.PROMOS);
      return saved ? JSON.parse(saved) : DEFAULT_PROMOS;
    } catch {
      return DEFAULT_PROMOS;
    }
  });
  const [newPromo, setNewPromo] = useState({
    code: "",
    discount: "15",
    minOrder: "150000",
  });

  // Do'kon sozlamalari
  const [storeSettings, setStoreSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE.STORE_SETTINGS);
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const formRef = useRef(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  // LocalStorage sinxronizatsiyasi
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE.PRODUCT_META, JSON.stringify(productMeta));
    } catch {}
  }, [productMeta]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE.ORDER_STATUSES,
        JSON.stringify(orderStatuses)
      );
    } catch {}
  }, [orderStatuses]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE.ORDER_NOTES, JSON.stringify(orderNotes));
    } catch {}
  }, [orderNotes]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE.HIDDEN_ORDERS,
        JSON.stringify(hiddenOrderIds)
      );
    } catch {}
  }, [hiddenOrderIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE.PROMOS, JSON.stringify(promos));
    } catch {}
  }, [promos]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE.STORE_SETTINGS,
        JSON.stringify(storeSettings)
      );
    } catch {}
  }, [storeSettings]);

  const getToyMeta = (toyId, idx = 0) => {
    if (productMeta[toyId]) return productMeta[toyId];
    return {
      category: CATEGORIES[idx % CATEGORIES.length],
      ageGroup: AGE_GROUPS[idx % AGE_GROUPS.length],
      stock: 12 + (idx % 7) * 3,
      discount: idx === 0 ? 10 : 0,
      featured: idx < 2,
    };
  };

  const enrichedToys = useMemo(() => {
    return toys.map((toy, idx) => {
      const localized = getLocalizedToy(toy);
      const meta = getToyMeta(toy.id, idx);
      return {
        ...localized,
        meta,
      };
    });
  }, [toys, lang, productMeta]);

  const visibleOrders = useMemo(
    () => orders.filter((ord) => !hiddenOrderIds.includes(ord.id)),
    [orders, hiddenOrderIds]
  );

  const filteredToys = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedToys.filter((toy) => {
      const matchesSearch =
        !q ||
        toy.name.toLowerCase().includes(q) ||
        toy.description.toLowerCase().includes(q) ||
        toy.meta.category.toLowerCase().includes(q);

      const matchesCat =
        categoryFilter === "all" || toy.meta.category === categoryFilter;

      const matchesLowStock = !lowStockFilter || Number(toy.meta.stock) <= 5;

      return matchesSearch && matchesCat && matchesLowStock;
    });
  }, [enrichedToys, searchQuery, categoryFilter, lowStockFilter]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return visibleOrders.filter((order) => {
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
  }, [visibleOrders, orderSearch, orderStatusFilter, orderStatuses]);

  const stats = useMemo(() => {
    const validOrders = visibleOrders.filter(
      (ord) => (orderStatuses[ord.id] || "new") !== "cancelled"
    );
    const totalRevenue = validOrders.reduce(
      (acc, ord) => acc + Number(ord.total || 0),
      0
    );
    const avgOrderValue =
      validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;

    const newOrdersCount = visibleOrders.filter(
      (ord) => (orderStatuses[ord.id] || "new") === "new"
    ).length;

    const lowStockToys = enrichedToys.filter(
      (item) => Number(item.meta.stock) <= 5
    ).length;

    const totalStockUnits = enrichedToys.reduce(
      (acc, item) => acc + Number(item.meta.stock || 0),
      0
    );

    return {
      productCount: toys.length,
      totalStockUnits,
      lowStockToys,
      ordersCount: visibleOrders.length,
      newOrdersCount,
      totalRevenue,
      avgOrderValue,
    };
  }, [toys, enrichedToys, visibleOrders, orderStatuses]);

  // Haftalik savdo grafigi ma'lumotlari
  const weeklyChartData = useMemo(() => {
    const days = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
    const baseValues = [420000, 680000, 540000, 890000, 1120000, 1450000, 960000];
    const todayRevenue = stats.totalRevenue;

    const series = days.map((day, idx) => {
      const val =
        idx === 6 && todayRevenue > 0 ? baseValues[idx] + todayRevenue : baseValues[idx];
      return { day, value: val };
    });

    const maxVal = Math.max(...series.map((s) => s.value), 1);
    return series.map((item) => ({
      ...item,
      percent: Math.max(14, Math.round((item.value / maxVal) * 100)),
    }));
  }, [stats.totalRevenue]);

  const getDeliveryLabel = (method) => {
    if (method === "region") return t("cart.delRegion");
    if (method === "pickup") return t("cart.delPickup");
    return t("cart.delTashkent");
  };

  // Mahsulot formasi boshqaruvi
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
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

    const metaPayload = {
      category: form.category,
      ageGroup: form.ageGroup,
      stock: Math.max(0, Number(form.stock || 0)),
      discount: Math.min(90, Math.max(0, Number(form.discount || 0))),
      featured: Boolean(form.featured),
    };

    if (editingId !== null) {
      updateToy(editingId, form);
      setProductMeta((prev) => ({
        ...prev,
        [editingId]: metaPayload,
      }));
      setEditingId(null);
    } else {
      addToy(form);
      // Yangi qo'shilgan mahsulot uchun metama'lumotni saqlash
      setTimeout(() => {
        try {
          const rawSaved = JSON.parse(
            localStorage.getItem("toyshop_products_v1") || "[]"
          );
          if (rawSaved[0]?.id) {
            setProductMeta((prev) => ({
              ...prev,
              [rawSaved[0].id]: metaPayload,
            }));
          }
        } catch {}
      }, 60);
    }

    setForm(EMPTY_FORM);
    setFormError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleStartEdit = (toy) => {
    const rawToy = toys.find((item) => item.id === toy.id) || toy;
    const meta = getToyMeta(rawToy.id);
    setEditingId(rawToy.id);
    setForm({
      name: rawToy.name,
      price: String(rawToy.price),
      discount: String(meta.discount ?? 0),
      category: meta.category || CATEGORIES[0],
      ageGroup: meta.ageGroup || AGE_GROUPS[1],
      stock: String(meta.stock ?? 10),
      featured: Boolean(meta.featured),
      image: rawToy.image,
      description: rawToy.description,
    });
    setFormError("");
    setDeleteConfirmId(null);
    setActiveTab("products");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleDuplicateToy = (toy) => {
    const rawToy = toys.find((item) => item.id === toy.id) || toy;
    const meta = getToyMeta(rawToy.id);
    addToy({
      name: `${rawToy.name} (Copy)`,
      price: rawToy.price,
      image: rawToy.image,
      description: rawToy.description,
    });
    setTimeout(() => {
      try {
        const rawSaved = JSON.parse(
          localStorage.getItem("toyshop_products_v1") || "[]"
        );
        if (rawSaved[0]?.id) {
          setProductMeta((prev) => ({
            ...prev,
            [rawSaved[0].id]: { ...meta },
          }));
        }
      } catch {}
    }, 60);
  };

  const handleQuickStock = (toyId, idx, delta) => {
    const current = getToyMeta(toyId, idx);
    const nextStock = Math.max(0, Number(current.stock || 0) + delta);
    setProductMeta((prev) => ({
      ...prev,
      [toyId]: { ...current, stock: nextStock },
    }));
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Buyurtma holati va izohlar
  const handleStatusChange = (order, newStatus) => {
    setOrderStatuses((prev) => ({ ...prev, [order.id]: newStatus }));
    if (showToast) {
      showToast(`#${order.orderNumber} → ${newStatus.toUpperCase()}`, "success");
    }
  };

  const handleSaveOrderNote = (orderId) => {
    const text = (noteDrafts[orderId] ?? orderNotes[orderId] ?? "").trim();
    setOrderNotes((prev) => ({ ...prev, [orderId]: text }));
    if (showToast) showToast("OK!", "success");
  };

  const handleHideOrder = (orderId) => {
    setHiddenOrderIds((prev) => [...prev, orderId]);
    if (showToast) showToast("OK", "info");
  };

  // Promo-kodlar
  const handleAddPromo = (e) => {
    e.preventDefault();
    const cleanCode = newPromo.code.trim().toUpperCase();
    if (!cleanCode) return;
    const item = {
      id: Date.now(),
      code: cleanCode,
      discount: Math.min(90, Math.max(1, Number(newPromo.discount || 10))),
      minOrder: Math.max(0, Number(newPromo.minOrder || 0)),
      active: true,
    };
    setPromos((prev) => [item, ...prev]);
    setNewPromo({ code: "", discount: "15", minOrder: "150000" });
    if (showToast) showToast(`Promo: ${cleanCode} +`, "success");
  };

  const togglePromoActive = (id) => {
    setPromos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  const deletePromo = (id) => {
    setPromos((prev) => prev.filter((p) => p.id !== id));
  };

  // CSV / JSON Eksport funksiyalari
  const downloadFile = (filename, content, mimeType) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportProductsCSV = () => {
    const headers = ["ID,Name,Category,AgeGroup,Price,Discount%,Stock"];
    const rows = enrichedToys.map(
      (tItem) =>
        `${tItem.id},"${tItem.name.replace(/"/g, '""')}","${
          tItem.meta.category
        }","${tItem.meta.ageGroup}",${tItem.price},${tItem.meta.discount},${
          tItem.meta.stock
        }`
    );
    downloadFile(
      "toyshop-products.csv",
      "\uFEFF" + [headers, ...rows].join("\n"),
      "text/csv;charset=utf-8;"
    );
    if (showToast) showToast("CSV!", "success");
  };

  const exportOrdersCSV = () => {
    const headers = ["OrderNumber,Date,Customer,Phone,Delivery,Total,Status"];
    const rows = visibleOrders.map(
      (ord) =>
        `"${ord.orderNumber}","${ord.createdAt}","${ord.customer?.fullName}","${
          ord.customer?.phone
        }","${ord.deliveryMethod}",${ord.total},"${
          orderStatuses[ord.id] || "new"
        }"`
    );
    downloadFile(
      "toyshop-orders.csv",
      "\uFEFF" + [headers, ...rows].join("\n"),
      "text/csv;charset=utf-8;"
    );
    if (showToast) showToast("CSV!", "success");
  };

  const exportFullBackupJSON = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      toys,
      productMeta,
      orders: visibleOrders,
      orderStatuses,
      orderNotes,
      promos,
      storeSettings,
    };
    downloadFile(
      `toyshop-backup-${Date.now()}.json`,
      JSON.stringify(backup, null, 2),
      "application/json"
    );
    if (showToast) showToast("JSON Backup!", "success");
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
          max-width: 1260px;
          margin: 0 auto;
          padding: 36px 24px 76px;
        }

        /* HEADER */
        .ts-admin-header {
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
          border-radius: 28px;
          padding: 30px 34px;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 24px;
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
          font-size: 0.94rem;
        }

        .ts-admin-header-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .ts-admin-backup-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 11px 16px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.86rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-admin-backup-btn:hover {
          background: rgba(255, 255, 255, 0.22);
        }

        .ts-admin-logout-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 11px 18px;
          border-radius: 14px;
          border: 1px solid rgba(239, 68, 68, 0.45);
          background: rgba(239, 68, 68, 0.18);
          color: #fecaca;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ts-admin-logout-btn:hover {
          background: #ef4444;
          color: #ffffff;
        }

        /* KPI STATS BAR */
        .ts-admin-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 24px;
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
          font-size: 1.2rem;
          font-weight: 800;
          color: #1e1b4b;
          display: block;
        }

        body.ts-dark .ts-admin-stat strong {
          color: #f8fafc;
        }

        .ts-stat-sub {
          font-size: 0.76rem;
          font-weight: 700;
          color: #10b981;
          margin-top: 3px;
        }

        .ts-stat-sub.is-warn {
          color: #f59e0b;
        }

        /* TABS */
        .ts-admin-tabs {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          padding: 7px;
          border-radius: 18px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 8px 22px rgba(30, 27, 75, 0.04);
          margin-bottom: 26px;
          flex-wrap: wrap;
          width: fit-content;
        }

        body.ts-dark .ts-admin-tabs {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
        }

        .ts-admin-tab-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 18px;
          border-radius: 13px;
          border: none;
          background: transparent;
          color: #4b5563;
          font-size: 0.9rem;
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
          font-size: 0.74rem;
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

        /* DASHBOARD TAB */
        .ts-dash-grid {
          display: grid;
          grid-template-columns: 1.35fr 0.65fr;
          gap: 24px;
        }

        .ts-panel-card {
          background: #ffffff;
          border-radius: 26px;
          padding: 26px;
          border: 1px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 12px 32px rgba(30, 27, 75, 0.04);
        }

        body.ts-dark .ts-panel-card {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
          box-shadow: 0 14px 34px rgba(2, 6, 23, 0.4);
        }

        .ts-panel-card h2 {
          margin: 0 0 6px;
          font-size: 1.2rem;
          font-weight: 800;
          color: #1e1b4b;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        body.ts-dark .ts-panel-card h2 {
          color: #f8fafc;
        }

        .ts-panel-sub {
          margin: 0 0 22px;
          font-size: 0.87rem;
          color: #6b7280;
        }

        body.ts-dark .ts-panel-sub {
          color: #94a3b8;
        }

        .ts-chart-bars {
          height: 220px;
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          align-items: end;
          gap: 14px;
          padding: 18px 12px 10px;
          border-radius: 20px;
          background: #f8fafc;
          border: 1px solid #eef2ff;
        }

        body.ts-dark .ts-chart-bars {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.14);
        }

        .ts-chart-col {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .ts-chart-val {
          font-size: 0.7rem;
          font-weight: 700;
          color: #6b7280;
        }

        body.ts-dark .ts-chart-val {
          color: #94a3b8;
        }

        .ts-chart-bar {
          width: 100%;
          max-width: 42px;
          border-radius: 12px 12px 6px 6px;
          background: linear-gradient(180deg, #ff6f61 0%, #6366f1 100%);
          min-height: 18px;
        }

        .ts-chart-day {
          font-size: 0.8rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-chart-day {
          color: #e2e8f0;
        }

        .ts-top-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 20px;
        }

        .ts-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 14px;
          background: #f9fafb;
          border: 1px solid #f1f5f9;
        }

        body.ts-dark .ts-top-row {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.14);
        }

        .ts-top-row-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ts-top-row-left img {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          object-fit: cover;
        }

        .ts-top-row-left strong {
          display: block;
          font-size: 0.86rem;
          color: #1e1b4b;
        }

        body.ts-dark .ts-top-row-left strong {
          color: #f8fafc;
        }

        .ts-top-row-left span {
          font-size: 0.76rem;
          color: #6b7280;
        }

        .ts-quick-export-col {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ts-export-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 11px 14px;
          border-radius: 13px;
          border: 1.5px solid #e5e7eb;
          background: #ffffff;
          color: #1e1b4b;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        body.ts-dark .ts-export-btn {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #f1f5f9;
        }

        .ts-export-btn:hover {
          border-color: #6366f1;
          color: #6366f1;
        }

        /* PRODUCTS WORKSPACE */
        .ts-admin-workspace {
          display: grid;
          grid-template-columns: 420px 1fr;
          gap: 26px;
          align-items: start;
        }

        .ts-admin-form-card {
          background: #ffffff;
          border-radius: 28px;
          padding: 26px 24px;
          border: 1.5px solid rgba(30, 27, 75, 0.08);
          box-shadow: 0 14px 36px rgba(30, 27, 75, 0.05);
          position: sticky;
          top: 84px;
        }

        body.ts-dark .ts-admin-form-card {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.15);
        }

        .ts-admin-form-card.is-editing {
          border-color: #6366f1;
        }

        .ts-af-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 18px;
        }

        .ts-af-head h2 {
          margin: 0;
          font-size: 1.18rem;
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
          padding: 6px 11px;
          border-radius: 999px;
          border: none;
          background: #fee2e2;
          color: #dc2626;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
        }

        .ts-af-form {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .ts-af-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .ts-af-group {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .ts-af-label {
          font-size: 0.81rem;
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
          left: 12px;
          color: #9ca3af;
          pointer-events: none;
        }

        .ts-af-input,
        .ts-af-select,
        .ts-af-textarea {
          width: 100%;
          padding: 11px 12px 11px 38px;
          border-radius: 12px;
          border: 1.5px solid #e5e7eb;
          background: #f9fafb;
          font-size: 0.9rem;
          color: #111827;
          outline: none;
          font-family: inherit;
        }

        .ts-af-select {
          padding-left: 12px;
        }

        body.ts-dark .ts-af-input,
        body.ts-dark .ts-af-select,
        body.ts-dark .ts-af-textarea {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #f8fafc;
        }

        .ts-af-textarea {
          min-height: 82px;
          resize: vertical;
        }

        .ts-af-input:focus,
        .ts-af-select:focus,
        .ts-af-textarea:focus {
          border-color: #ff6f61;
        }

        .ts-af-check-row {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 12px;
          border-radius: 12px;
          background: #fffbeb;
          border: 1px solid #fde68a;
          font-size: 0.84rem;
          font-weight: 700;
          color: #92400e;
          cursor: pointer;
        }

        body.ts-dark .ts-af-check-row {
          background: rgba(245, 158, 11, 0.14);
          border-color: rgba(251, 191, 36, 0.28);
          color: #fde68a;
        }

        .ts-af-file-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 13px;
          border-radius: 11px;
          border: 1.5px dashed #cbd5e1;
          background: #f8fafc;
          color: #334155;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          margin-top: 4px;
        }

        body.ts-dark .ts-af-file-btn {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.3);
          color: #cbd5e1;
        }

        .ts-af-preview {
          position: relative;
          height: 120px;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid #e5e7eb;
          margin-top: 6px;
        }

        .ts-af-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .ts-af-preview-clear {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 26px;
          height: 26px;
          border-radius: 8px;
          border: none;
          background: rgba(15, 23, 42, 0.75);
          color: #ffffff;
          cursor: pointer;
        }

        .ts-af-error {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 12px;
          border-radius: 12px;
          background: #fef2f2;
          color: #dc2626;
          font-size: 0.83rem;
          font-weight: 600;
        }

        .ts-af-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          font-size: 0.94rem;
          font-weight: 700;
          color: #ffffff;
          background: linear-gradient(135deg, #ff6f61 0%, #ff8a5b 100%);
          box-shadow: 0 10px 22px rgba(255, 111, 97, 0.3);
        }

        .ts-af-submit.is-edit-submit {
          background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
        }

        /* PRODUCT LIST */
        .ts-al-filters {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 18px;
        }

        .ts-al-chip {
          padding: 7px 13px;
          border-radius: 999px;
          border: 1.5px solid #e5e7eb;
          background: #ffffff;
          color: #4b5563;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
        }

        body.ts-dark .ts-al-chip {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.22);
          color: #cbd5e1;
        }

        .ts-al-chip.active {
          background: #1e1b4b;
          border-color: #1e1b4b;
          color: #ffffff;
        }

        body.ts-dark .ts-al-chip.active {
          background: #6366f1;
          border-color: #6366f1;
        }

        .ts-al-item {
          display: grid;
          grid-template-columns: 84px 1fr auto;
          align-items: center;
          gap: 15px;
          padding: 14px;
          border-radius: 20px;
          border: 1.5px solid #f1f5f9;
          background: #fafafa;
          margin-bottom: 12px;
        }

        body.ts-dark .ts-al-item {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.14);
        }

        .ts-al-thumb {
          width: 84px;
          height: 84px;
          border-radius: 14px;
          object-fit: cover;
        }

        .ts-al-badges {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
          margin-bottom: 5px;
        }

        .ts-mini-badge {
          padding: 3px 8px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 700;
          background: #eef2ff;
          color: #4f46e5;
        }

        body.ts-dark .ts-mini-badge {
          background: rgba(99, 102, 241, 0.2);
          color: #a5b4fc;
        }

        .ts-mini-badge.is-hit {
          background: #fef3c7;
          color: #b45309;
        }

        .ts-mini-badge.is-disc {
          background: #fee2e2;
          color: #dc2626;
        }

        .ts-al-info h3 {
          margin: 0 0 4px;
          font-size: 1rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        body.ts-dark .ts-al-info h3 {
          color: #f8fafc;
        }

        .ts-stock-ctrl {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 6px;
          padding: 3px 8px;
          border-radius: 10px;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          font-size: 0.78rem;
          font-weight: 700;
        }

        body.ts-dark .ts-stock-ctrl {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.2);
          color: #e2e8f0;
        }

        .ts-stock-btn {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          border: none;
          background: #f1f5f9;
          color: #1e1b4b;
          font-weight: 800;
          cursor: pointer;
        }

        body.ts-dark .ts-stock-btn {
          background: #0f172a;
          color: #f8fafc;
        }

        .ts-al-actions {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .ts-icon-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          height: 36px;
          padding: 0 11px;
          border-radius: 10px;
          border: none;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
        }

        /* ORDERS CRM */
        .ts-ord-card {
          border-radius: 22px;
          border: 1.5px solid #eef2ff;
          background: #fcfcff;
          padding: 20px;
          margin-bottom: 16px;
        }

        body.ts-dark .ts-ord-card {
          background: #0f172a;
          border-color: rgba(129, 140, 248, 0.2);
        }

        .ts-ord-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding-bottom: 12px;
          border-bottom: 1px solid #e5e7eb;
          margin-bottom: 14px;
        }

        body.ts-dark .ts-ord-head {
          border-bottom-color: rgba(148, 163, 184, 0.14);
        }

        .ts-ord-status-select {
          padding: 7px 12px;
          border-radius: 10px;
          border: 1.5px solid #cbd5e1;
          background: #ffffff;
          color: #1e1b4b;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
        }

        body.ts-dark .ts-ord-status-select {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.25);
          color: #f8fafc;
        }

        .ts-ord-grid {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 18px;
        }

        .ts-ord-box {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 14px;
          font-size: 0.87rem;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        body.ts-dark .ts-ord-box {
          background: #1e293b;
          border-color: rgba(148, 163, 184, 0.16);
          color: #cbd5e1;
        }

        .ts-note-row {
          display: flex;
          gap: 8px;
          margin-top: 8px;
        }

        .ts-note-input {
          flex: 1;
          padding: 8px 12px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #f8fafc;
          font-size: 0.83rem;
          color: #111827;
        }

        body.ts-dark .ts-note-input {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.24);
          color: #f8fafc;
        }

        /* PROMOS & SETTINGS */
        .ts-promo-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .ts-promo-card-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 13px 15px;
          border-radius: 15px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          margin-bottom: 10px;
        }

        body.ts-dark .ts-promo-card-row {
          background: #0f172a;
          border-color: rgba(148, 163, 184, 0.16);
        }

        /* PRINT RECEIPT MODAL */
        .ts-receipt-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1300;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .ts-receipt-sheet {
          width: 100%;
          max-width: 440px;
          background: #ffffff;
          color: #111827;
          border-radius: 24px;
          padding: 28px 24px;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.35);
        }

        @media (max-width: 1024px) {
          .ts-admin-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          .ts-dash-grid,
          .ts-admin-workspace,
          .ts-ord-grid,
          .ts-promo-grid {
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
            grid-template-columns: 70px 1fr;
          }
          .ts-al-actions {
            grid-column: 1 / -1;
            justify-content: flex-end;
          }
        }
      `}</style>

      <div className="ts-admin-page">
        {/* TOP HEADER */}
        <motion.div
          className="ts-admin-header"
          initial={{ opacity: 0, y: 16 }}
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

          <div className="ts-admin-header-actions">
            <button
              type="button"
              className="ts-admin-backup-btn"
              onClick={exportFullBackupJSON}
            >
              <Download size={16} />
              <span>JSON Backup</span>
            </button>

            <button
              type="button"
              className="ts-admin-logout-btn"
              onClick={handleLogout}
            >
              <LogOut size={16} />
              <span>{t("admin.logoutBtn")}</span>
            </button>
          </div>
        </motion.div>

        {/* KPI CARDS */}
        <div className="ts-admin-stats">
          <div className="ts-admin-stat">
            <div>
              <span>{t("admin.statRevenue")}</span>
              <strong>{formatPrice(stats.totalRevenue)}</strong>
              <div className="ts-stat-sub">
                {pt.avgOrderVal}: {formatPrice(stats.avgOrderValue)}
              </div>
            </div>
            <TrendingUp size={26} color="#10b981" />
          </div>

          <div className="ts-admin-stat">
            <div>
              <span>{t("admin.statOrders")}</span>
              <strong>{stats.ordersCount}</strong>
              <div className="ts-stat-sub">
                {stats.newOrdersCount} {t("admin.statNew")}
              </div>
            </div>
            <ShoppingBag size={26} color="#f59e0b" />
          </div>

          <div className="ts-admin-stat">
            <div>
              <span>{t("admin.statProducts")}</span>
              <strong>
                {stats.productCount} ({stats.totalStockUnits} {t("home.pcs")})
              </strong>
              <div
                className={`ts-stat-sub ${
                  stats.lowStockToys > 0 ? "is-warn" : ""
                }`}
              >
                {stats.lowStockToys} {pt.lowStockCount}
              </div>
            </div>
            <Package size={26} color="#ff6f61" />
          </div>

          <div className="ts-admin-stat">
            <div>
              <span>{pt.promoTitle}</span>
              <strong>
                {promos.filter((p) => p.active).length} / {promos.length}
              </strong>
              <div className="ts-stat-sub">{pt.activeWord}</div>
            </div>
            <Tag size={26} color="#6366f1" />
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="ts-admin-tabs" role="tablist">
          {[
            { id: "dashboard", label: pt.tabDashboard, icon: BarChart3 },
            {
              id: "products",
              label: pt.tabProducts,
              icon: Package,
              count: toys.length,
            },
            {
              id: "orders",
              label: pt.tabOrders,
              icon: ShoppingBag,
              count: visibleOrders.length,
            },
            { id: "promos", label: pt.tabPromos, icon: Sliders },
          ].map((tabItem) => {
            const Icon = tabItem.icon;
            const isActive = activeTab === tabItem.id;
            return (
              <button
                key={tabItem.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ts-admin-tab-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveTab(tabItem.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="ts-admin-pro-tab"
                    className="ts-admin-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon size={16} />
                <span>{tabItem.label}</span>
                {typeof tabItem.count === "number" && (
                  <span className="ts-tab-count">{tabItem.count}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: ANALYTICS DASHBOARD */}
        {activeTab === "dashboard" && (
          <div className="ts-dash-grid">
            <div className="ts-panel-card">
              <h2>
                <BarChart3 size={20} color="#ff6f61" />
                <span>{pt.weeklyChartTitle}</span>
              </h2>
              <p className="ts-panel-sub">{pt.weeklyChartSub}</p>

              <div className="ts-chart-bars">
                {weeklyChartData.map((bar) => (
                  <div key={bar.day} className="ts-chart-col">
                    <span className="ts-chart-val">
                      {Math.round(bar.value / 1000)}k
                    </span>
                    <motion.div
                      className="ts-chart-bar"
                      initial={{ height: 0 }}
                      animate={{ height: `${bar.percent}%` }}
                      transition={{ duration: 0.45 }}
                    />
                    <span className="ts-chart-day">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ts-panel-card">
              <h2>
                <Star size={20} color="#f59e0b" />
                <span>{pt.topToysTitle}</span>
              </h2>
              <p className="ts-panel-sub">{pt.quickActionsTitle}</p>

              <div className="ts-top-list">
                {enrichedToys.slice(0, 3).map((item) => (
                  <div key={item.id} className="ts-top-row">
                    <div className="ts-top-row-left">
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
                          {formatPrice(item.price)} • {pt.stockWord}:{" "}
                          {item.meta.stock}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="ts-quick-export-col">
                <button
                  type="button"
                  className="ts-export-btn"
                  onClick={exportProductsCSV}
                >
                  <Download size={15} />
                  <span>{pt.exportProductsCsv}</span>
                </button>
                <button
                  type="button"
                  className="ts-export-btn"
                  onClick={exportOrdersCSV}
                >
                  <Download size={15} />
                  <span>{pt.exportOrdersCsv}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS & INVENTORY */}
        {activeTab === "products" && (
          <div className="ts-admin-workspace">
            {/* ADD / EDIT FORM */}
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
                      <Pencil size={18} color="#6366f1" />
                      <span>{t("admin.editTitle")}</span>
                    </>
                  ) : (
                    <>
                      <Plus size={19} color="#ff6f61" />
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
                  <label className="ts-af-label">{t("admin.nameLabel")}</label>
                  <div className="ts-af-input-box">
                    <Package size={16} className="ts-af-icon" />
                    <input
                      name="name"
                      type="text"
                      className="ts-af-input"
                      placeholder={t("admin.namePh")}
                      value={form.name}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="ts-af-row-2">
                  <div className="ts-af-group">
                    <label className="ts-af-label">{t("admin.priceLabel")}</label>
                    <div className="ts-af-input-box">
                      <DollarSign size={16} className="ts-af-icon" />
                      <input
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
                    <label className="ts-af-label">{pt.discountLabel}</label>
                    <div className="ts-af-input-box">
                      <Percent size={16} className="ts-af-icon" />
                      <input
                        name="discount"
                        type="number"
                        min="0"
                        max="90"
                        className="ts-af-input"
                        value={form.discount}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>

                <div className="ts-af-row-2">
                  <div className="ts-af-group">
                    <label className="ts-af-label">{pt.categoryLabel}</label>
                    <select
                      name="category"
                      className="ts-af-select"
                      value={form.category}
                      onChange={handleInputChange}
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="ts-af-group">
                    <label className="ts-af-label">{pt.ageLabel}</label>
                    <select
                      name="ageGroup"
                      className="ts-af-select"
                      value={form.ageGroup}
                      onChange={handleInputChange}
                    >
                      {AGE_GROUPS.map((age) => (
                        <option key={age} value={age}>
                          {age}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="ts-af-group">
                  <label className="ts-af-label">{pt.stockLabel}</label>
                  <div className="ts-af-input-box">
                    <Layers size={16} className="ts-af-icon" />
                    <input
                      name="stock"
                      type="number"
                      min="0"
                      className="ts-af-input"
                      value={form.stock}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <label className="ts-af-check-row">
                  <input
                    name="featured"
                    type="checkbox"
                    checked={form.featured}
                    onChange={handleInputChange}
                  />
                  <span>{pt.featuredLabel}</span>
                </label>

                <div className="ts-af-group">
                  <label className="ts-af-label">{t("admin.imageLabel")}</label>
                  <div className="ts-af-input-box">
                    <ImageIcon size={16} className="ts-af-icon" />
                    <input
                      name="image"
                      type="text"
                      className="ts-af-input"
                      placeholder="https://..."
                      value={form.image}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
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
                      <Upload size={14} />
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
                      >
                        <X size={13} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="ts-af-group">
                  <label className="ts-af-label">{t("admin.descLabel")}</label>
                  <div
                    className="ts-af-input-box"
                    style={{ alignItems: "flex-start" }}
                  >
                    <FileText
                      size={16}
                      className="ts-af-icon"
                      style={{ top: "13px" }}
                    />
                    <textarea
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
                    <AlertCircle size={15} />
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
                      <Check size={17} />
                      <span>{t("admin.saveBtn")}</span>
                    </>
                  ) : (
                    <>
                      <Plus size={17} />
                      <span>{t("admin.addBtn")}</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>

            {/* PRODUCT LIST */}
            <div className="ts-panel-card">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                  marginBottom: "16px",
                }}
              >
                <h2 style={{ margin: 0 }}>
                  {t("admin.existingTitle")} ({filteredToys.length})
                </h2>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ position: "relative" }}>
                    <Search
                      size={15}
                      style={{
                        position: "absolute",
                        left: "11px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#9ca3af",
                      }}
                    />
                    <input
                      type="text"
                      className="ts-af-input"
                      style={{ paddingLeft: "34px", width: "210px" }}
                      placeholder={t("admin.searchListPh")}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <button
                    type="button"
                    className="ts-export-btn"
                    style={{ width: "auto", padding: "10px 14px" }}
                    onClick={exportProductsCSV}
                  >
                    <Download size={14} />
                    <span>CSV</span>
                  </button>
                </div>
              </div>

              {/* CATEGORY & LOW STOCK CHIPS */}
              <div className="ts-al-filters">
                <button
                  type="button"
                  className={`ts-al-chip ${
                    categoryFilter === "all" ? "active" : ""
                  }`}
                  onClick={() => setCategoryFilter("all")}
                >
                  {pt.allCategories}
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`ts-al-chip ${
                      categoryFilter === cat ? "active" : ""
                    }`}
                    onClick={() => setCategoryFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
                <button
                  type="button"
                  className={`ts-al-chip ${lowStockFilter ? "active" : ""}`}
                  onClick={() => setLowStockFilter((p) => !p)}
                >
                  <AlertTriangle
                    size={12}
                    style={{ marginRight: "4px", verticalAlign: "middle" }}
                  />
                  {pt.lowStockOnly}
                </button>
              </div>

              {filteredToys.length > 0 ? (
                <div>
                  {filteredToys.map((toy, idx) => {
                    const isConfirmingDelete = deleteConfirmId === toy.id;
                    const isLowStock = Number(toy.meta.stock) <= 5;

                    return (
                      <div key={toy.id} className="ts-al-item">
                        <img
                          src={toy.image}
                          alt={toy.name}
                          className="ts-al-thumb"
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />

                        <div className="ts-al-info">
                          <div className="ts-al-badges">
                            <span className="ts-mini-badge">
                              {toy.meta.category}
                            </span>
                            <span className="ts-mini-badge">
                              {toy.meta.ageGroup}
                            </span>
                            {toy.meta.featured && (
                              <span className="ts-mini-badge is-hit">
                                ★ HIT
                              </span>
                            )}
                            {Number(toy.meta.discount) > 0 && (
                              <span className="ts-mini-badge is-disc">
                                -{toy.meta.discount}%
                              </span>
                            )}
                          </div>

                          <h3>{toy.name}</h3>
                          <div
                            style={{
                              fontWeight: 800,
                              color: "#ff6f61",
                              fontSize: "0.92rem",
                            }}
                          >
                            {formatPrice(toy.price)}
                          </div>

                          <div className="ts-stock-ctrl">
                            <span>
                              {pt.stockWord}:{" "}
                              <strong
                                style={{
                                  color: isLowStock ? "#ef4444" : "#10b981",
                                }}
                              >
                                {toy.meta.stock}
                              </strong>
                            </span>
                            <button
                              type="button"
                              className="ts-stock-btn"
                              onClick={() => handleQuickStock(toy.id, idx, -1)}
                            >
                              -
                            </button>
                            <button
                              type="button"
                              className="ts-stock-btn"
                              onClick={() => handleQuickStock(toy.id, idx, 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="ts-al-actions">
                          {isConfirmingDelete ? (
                            <>
                              <button
                                type="button"
                                className="ts-icon-action"
                                style={{
                                  background: "#ef4444",
                                  color: "#ffffff",
                                }}
                                onClick={() => {
                                  deleteToy(toy.id);
                                  setDeleteConfirmId(null);
                                  if (editingId === toy.id) handleCancelEdit();
                                }}
                              >
                                <Check size={14} />
                                <span>{t("admin.deleteBtn")}</span>
                              </button>
                              <button
                                type="button"
                                className="ts-icon-action"
                                style={{
                                  background: "#e5e7eb",
                                  color: "#374151",
                                }}
                                onClick={() => setDeleteConfirmId(null)}
                              >
                                <X size={14} />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                className="ts-icon-action"
                                style={{
                                  background: "#f3f4f6",
                                  color: "#374151",
                                }}
                                onClick={() => handleDuplicateToy(toy)}
                                title={pt.duplicateBtn}
                              >
                                <Copy size={14} />
                              </button>
                              <button
                                type="button"
                                className="ts-icon-action"
                                style={{
                                  background: "#eef2ff",
                                  color: "#4f46e5",
                                }}
                                onClick={() => handleStartEdit(toy)}
                              >
                                <Pencil size={14} />
                                <span>{t("admin.editBtn")}</span>
                              </button>
                              <button
                                type="button"
                                className="ts-icon-action"
                                style={{
                                  background: "#fef2f2",
                                  color: "#ef4444",
                                }}
                                onClick={() => setDeleteConfirmId(toy.id)}
                              >
                                <Trash2 size={14} />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "36px" }}>
                  {t("admin.emptyProducts")}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS CRM */}
        {activeTab === "orders" && (
          <div className="ts-panel-card">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                flexWrap: "wrap",
                marginBottom: "20px",
              }}
            >
              <div className="ts-al-filters" style={{ marginBottom: 0 }}>
                {[
                  { id: "all", label: t("admin.filterAll") },
                  { id: "new", label: pt.statusNew },
                  { id: "processing", label: pt.statusProcessing },
                  { id: "delivered", label: pt.statusDelivered },
                  { id: "cancelled", label: pt.statusCancelled },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`ts-al-chip ${
                      orderStatusFilter === f.id ? "active" : ""
                    }`}
                    onClick={() => setOrderStatusFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                <div style={{ position: "relative" }}>
                  <Search
                    size={15}
                    style={{
                      position: "absolute",
                      left: "11px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#9ca3af",
                    }}
                  />
                  <input
                    type="text"
                    className="ts-af-input"
                    style={{ paddingLeft: "34px", width: "230px" }}
                    placeholder={t("admin.searchOrdersPh")}
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                  />
                </div>

                <button
                  type="button"
                  className="ts-export-btn"
                  style={{ width: "auto", padding: "10px 14px" }}
                  onClick={exportOrdersCSV}
                >
                  <Download size={14} />
                  <span>CSV</span>
                </button>
              </div>
            </div>

            {filteredOrders.length > 0 ? (
              <div>
                {filteredOrders.map((order) => {
                  const status = orderStatuses[order.id] || "new";
                  const currentDraft =
                    noteDrafts[order.id] !== undefined
                      ? noteDrafts[order.id]
                      : orderNotes[order.id] || "";

                  return (
                    <article key={order.id} className="ts-ord-card">
                      <div className="ts-ord-head">
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            flexWrap: "wrap",
                          }}
                        >
                          <strong
                            style={{
                              padding: "4px 11px",
                              borderRadius: "9px",
                              background: "#eef2ff",
                              color: "#4f46e5",
                            }}
                          >
                            #{order.orderNumber}
                          </strong>
                          <span style={{ fontSize: "0.82rem", opacity: 0.75 }}>
                            <Clock
                              size={13}
                              style={{ verticalAlign: "middle" }}
                            />{" "}
                            {order.createdAt}
                          </span>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            flexWrap: "wrap",
                          }}
                        >
                          <select
                            className="ts-ord-status-select"
                            value={status}
                            onChange={(e) =>
                              handleStatusChange(order, e.target.value)
                            }
                          >
                            <option value="new">{pt.statusNew}</option>
                            <option value="processing">
                              {pt.statusProcessing}
                            </option>
                            <option value="delivered">
                              {pt.statusDelivered}
                            </option>
                            <option value="cancelled">
                              {pt.statusCancelled}
                            </option>
                          </select>

                          <button
                            type="button"
                            className="ts-icon-action"
                            style={{
                              background: "#eef2ff",
                              color: "#4f46e5",
                            }}
                            onClick={() => setReceiptOrder(order)}
                          >
                            <Printer size={14} />
                            <span>{pt.printReceipt}</span>
                          </button>

                          <button
                            type="button"
                            className="ts-icon-action"
                            style={{
                              background: "#fef2f2",
                              color: "#ef4444",
                            }}
                            onClick={() => handleHideOrder(order.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="ts-ord-grid">
                        <div className="ts-ord-box">
                          <div>
                            <User
                              size={15}
                              style={{
                                marginRight: "6px",
                                verticalAlign: "middle",
                                color: "#6366f1",
                              }}
                            />
                            <strong>{order.customer?.fullName}</strong>
                          </div>
                          <div>
                            <Phone
                              size={15}
                              style={{
                                marginRight: "6px",
                                verticalAlign: "middle",
                                color: "#6366f1",
                              }}
                            />
                            <a
                              href={`tel:${order.customer?.phone}`}
                              style={{ color: "#6366f1", fontWeight: 700 }}
                            >
                              {order.customer?.phone}
                            </a>
                          </div>
                          <div>
                            {order.deliveryMethod === "pickup" ? (
                              <Store
                                size={15}
                                style={{
                                  marginRight: "6px",
                                  verticalAlign: "middle",
                                  color: "#6366f1",
                                }}
                              />
                            ) : (
                              <Truck
                                size={15}
                                style={{
                                  marginRight: "6px",
                                  verticalAlign: "middle",
                                  color: "#6366f1",
                                }}
                              />
                            )}
                            <span>
                              <strong>
                                {getDeliveryLabel(order.deliveryMethod)}
                              </strong>{" "}
                              — {order.customer?.address}
                            </span>
                          </div>
                          <div>
                            <CreditCard
                              size={15}
                              style={{
                                marginRight: "6px",
                                verticalAlign: "middle",
                                color: "#6366f1",
                              }}
                            />
                            <span>{order.customer?.paymentMethod}</span>
                          </div>
                          {order.giftWrap && (
                            <div style={{ color: "#f59e0b", fontWeight: 700 }}>
                              <Gift
                                size={15}
                                style={{
                                  marginRight: "6px",
                                  verticalAlign: "middle",
                                }}
                              />
                              <span>{t("cart.giftWrapTitle")}</span>
                            </div>
                          )}

                          {/* ADMIN ICHKI IZOH */}
                          <div className="ts-note-row">
                            <input
                              type="text"
                              className="ts-note-input"
                              placeholder={pt.notePlaceholder}
                              value={currentDraft}
                              onChange={(e) =>
                                setNoteDrafts((prev) => ({
                                  ...prev,
                                  [order.id]: e.target.value,
                                }))
                              }
                            />
                            <button
                              type="button"
                              className="ts-icon-action"
                              style={{
                                background: "#10b981",
                                color: "#ffffff",
                              }}
                              onClick={() => handleSaveOrderNote(order.id)}
                            >
                              {pt.saveNote}
                            </button>
                          </div>
                        </div>

                        <div className="ts-ord-box">
                          {order.items?.map((item) => (
                            <div
                              key={`${order.id}-${item.id}`}
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "8px",
                                paddingBottom: "6px",
                                borderBottom:
                                  "1px dashed rgba(148,163,184,0.25)",
                              }}
                            >
                              <span>
                                <strong>{item.name}</strong> × {item.quantity}
                              </span>
                              <strong>
                                {formatPrice(item.price * item.quantity)}
                              </strong>
                            </div>
                          ))}
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              paddingTop: "6px",
                              fontSize: "0.98rem",
                              fontWeight: 800,
                            }}
                          >
                            <span>{t("cart.totalLabel")}</span>
                            <span style={{ color: "#ff6f61" }}>
                              {formatPrice(order.total)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "36px" }}>
                {visibleOrders.length === 0
                  ? t("admin.emptyOrders")
                  : t("admin.emptyFilteredOrders")}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PROMOS & STORE SETTINGS */}
        {activeTab === "promos" && (
          <div className="ts-promo-grid">
            {/* PROMO CODES */}
            <div className="ts-panel-card">
              <h2>
                <Tag size={20} color="#ff6f61" />
                <span>{pt.promoTitle}</span>
              </h2>
              <p className="ts-panel-sub">
                TOY2026, BOLALIK10
              </p>

              <form
                onSubmit={handleAddPromo}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.2fr 0.8fr 1fr auto",
                  gap: "8px",
                  marginBottom: "18px",
                }}
              >
                <input
                  type="text"
                  className="ts-af-select"
                  placeholder={pt.promoCodePh}
                  value={newPromo.code}
                  onChange={(e) =>
                    setNewPromo((p) => ({ ...p, code: e.target.value }))
                  }
                />
                <input
                  type="number"
                  min="1"
                  max="90"
                  className="ts-af-select"
                  placeholder={pt.promoDiscPh}
                  value={newPromo.discount}
                  onChange={(e) =>
                    setNewPromo((p) => ({ ...p, discount: e.target.value }))
                  }
                />
                <input
                  type="number"
                  min="0"
                  step="10000"
                  className="ts-af-select"
                  placeholder={pt.promoMinPh}
                  value={newPromo.minOrder}
                  onChange={(e) =>
                    setNewPromo((p) => ({ ...p, minOrder: e.target.value }))
                  }
                />
                <button
                  type="submit"
                  className="ts-af-submit"
                  style={{ padding: "10px 14px" }}
                >
                  <Plus size={16} />
                </button>
              </form>

              <div>
                {promos.map((promo) => (
                  <div key={promo.id} className="ts-promo-card-row">
                    <div>
                      <strong
                        style={{
                          fontSize: "0.96rem",
                          letterSpacing: "0.04em",
                          color: "#ff6f61",
                        }}
                      >
                        {promo.code}
                      </strong>{" "}
                      <span
                        style={{
                          fontSize: "0.84rem",
                          fontWeight: 700,
                        }}
                      >
                        (-{promo.discount}%)
                      </span>
                      <div style={{ fontSize: "0.78rem", opacity: 0.75 }}>
                        Min: {formatPrice(promo.minOrder)}
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "6px" }}>
                      <button
                        type="button"
                        className="ts-icon-action"
                        style={{
                          background: promo.active ? "#ecfdf5" : "#f3f4f6",
                          color: promo.active ? "#059669" : "#6b7280",
                        }}
                        onClick={() => togglePromoActive(promo.id)}
                      >
                        {promo.active ? pt.activeWord : pt.pausedWord}
                      </button>
                      <button
                        type="button"
                        className="ts-icon-action"
                        style={{ background: "#fef2f2", color: "#ef4444" }}
                        onClick={() => deletePromo(promo.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* STORE SETTINGS */}
            <div className="ts-panel-card">
              <h2>
                <Sliders size={20} color="#6366f1" />
                <span>{pt.settingsTitle}</span>
              </h2>
              <p className="ts-panel-sub">ToyShop</p>

              <div className="ts-af-form">
                <div className="ts-af-group">
                  <label className="ts-af-label">{t("contact.c2Title")}</label>
                  <input
                    type="text"
                    className="ts-af-select"
                    value={storeSettings.storePhone}
                    onChange={(e) =>
                      setStoreSettings((s) => ({
                        ...s,
                        storePhone: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="ts-af-group">
                  <label className="ts-af-label">Telegram</label>
                  <input
                    type="text"
                    className="ts-af-select"
                    value={storeSettings.telegramAdmin}
                    onChange={(e) =>
                      setStoreSettings((s) => ({
                        ...s,
                        telegramAdmin: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="ts-af-group">
                  <label className="ts-af-label">{t("contact.c3Title")}</label>
                  <input
                    type="text"
                    className="ts-af-select"
                    value={storeSettings.workHours}
                    onChange={(e) =>
                      setStoreSettings((s) => ({
                        ...s,
                        workHours: e.target.value,
                      }))
                    }
                  />
                </div>

                <label className="ts-af-check-row">
                  <input
                    type="checkbox"
                    checked={storeSettings.acceptingOrders}
                    onChange={(e) =>
                      setStoreSettings((s) => ({
                        ...s,
                        acceptingOrders: e.target.checked,
                      }))
                    }
                  />
                  <span>{pt.acceptOrdersLabel}</span>
                </label>

                <button
                  type="button"
                  className="ts-af-submit is-edit-submit"
                  onClick={() => showToast && showToast("OK!", "success")}
                >
                  <CheckCircle2 size={17} />
                  <span>{pt.saveSettingsBtn}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* RECEIPT MODAL */}
        <AnimatePresence>
          {receiptOrder && (
            <motion.div
              className="ts-receipt-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReceiptOrder(null)}
            >
              <motion.div
                className="ts-receipt-sheet"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1.5px dashed #cbd5e1",
                    paddingBottom: "12px",
                    marginBottom: "14px",
                  }}
                >
                  <div>
                    <strong style={{ fontSize: "1.15rem", color: "#1e1b4b" }}>
                      ToyShop — {pt.receiptModalTitle}
                    </strong>
                    <div style={{ fontSize: "0.82rem", color: "#6b7280" }}>
                      #{receiptOrder.orderNumber} • {receiptOrder.createdAt}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceiptOrder(null)}
                    style={{
                      border: "none",
                      background: "#f3f4f6",
                      borderRadius: "8px",
                      padding: "6px",
                      cursor: "pointer",
                    }}
                  >
                    <X size={16} />
                  </button>
                </div>

                <div
                  style={{
                    fontSize: "0.88rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    marginBottom: "14px",
                  }}
                >
                  <div>
                    <strong>{t("cart.customerLabel")}</strong>{" "}
                    {receiptOrder.customer?.fullName}
                  </div>
                  <div>
                    <strong>{t("cart.telLabel")}</strong>{" "}
                    {receiptOrder.customer?.phone}
                  </div>
                  <div>
                    <strong>{t("cart.addrLabel")}</strong>{" "}
                    {receiptOrder.customer?.address}
                  </div>
                </div>

                <div
                  style={{
                    borderTop: "1px dashed #cbd5e1",
                    borderBottom: "1px dashed #cbd5e1",
                    padding: "12px 0",
                    marginBottom: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    fontSize: "0.88rem",
                  }}
                >
                  {receiptOrder.items?.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <strong>
                        {formatPrice(item.price * item.quantity)}
                      </strong>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "1.1rem",
                    fontWeight: 900,
                    color: "#ff6f61",
                    marginBottom: "18px",
                  }}
                >
                  <span>{t("cart.totalLabel")}</span>
                  <span>{formatPrice(receiptOrder.total)}</span>
                </div>

                <button
                  type="button"
                  className="ts-af-submit"
                  style={{ width: "100%" }}
                  onClick={() => window.print()}
                >
                  <Printer size={17} />
                  <span>{pt.printNowBtn}</span>
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default AdminPanel;