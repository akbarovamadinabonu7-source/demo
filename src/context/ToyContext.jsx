import React, { createContext, useContext, useState, useEffect, useMemo } from "react";

const ToyContext = createContext();

const INITIAL_TOYS = [
  {
    id: 1,
    name: "Skandinaviya Yog'och Kamalak",
    price: 245000,
    image:
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80",
    description:
      "Tabiiy jo'ka daraxtidan tayyorlangan ekologik toza Montessori o'yinchog'i. Bolalarning mantiqiy fikrlashi, ranglarni ajratishi va mayda motorikasini rivojlantiradi.",
  },
  {
    id: 2,
    name: "Yumshoq Teddy Ayiqcha (XL)",
    price: 320000,
    image:
      "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=800&q=80",
    description:
      "Gipoallergen paxta va ultra-yumshoq plyush matodan tikilgan klassik do'st. Har qanday yoshdagi bolalar uchun xavfsiz va eng sevimli sovg'a.",
  },
  {
    id: 3,
    name: "Kosmik Konstruktor 420 Qism",
    price: 410000,
    image:
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80",
    description:
      "Kosmik kema va astronavtlar stansiyasini yig'ish imkonini beruvchi 420 qismli muhandislik to'plami. Tasavvur va sabr-toqatni oshiradi.",
  },
  {
    id: 4,
    name: "Retro Yog'och Poyezd To'plami",
    price: 290000,
    image:
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80",
    description:
      "Magnitli vagonlar va yog'och relslardan iborat klassik poyezd. Ekologik bo'yoqlar bilan qoplangan, mustahkam va uzoq yillar xizmat qiladi.",
  },
  {
    id: 5,
    name: "Aqlli Interaktiv Robot",
    price: 560000,
    image:
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=800&q=80",
    description:
      "Ovozli buyruqlarga javob beruvchi, raqsga tushuvchi va boshlang'ich dasturlash ko'nikmalarini o'rgatuvchi zamonaviy STEM robot.",
  },
  {
    id: 6,
    name: "Pastel Quyoncha Qo'g'irchoq",
    price: 185000,
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80",
    description:
      "Qo'l mehnati asosida yaratilgan nafis yumshoq quyoncha. Bolalar xonasi interyeriga iliqlik bag'ishlaydi va uxlashda tinchlantiradi.",
  },
];

const STORAGE_KEYS = {
  TOYS: "toyshop_products_v1",
  ADMIN: "toyshop_is_admin_v1",
  CART: "toyshop_cart_v1",
  ORDERS: "toyshop_orders_v1",
};

export const FREE_DELIVERY_THRESHOLD = 300000;

export const ToyProvider = ({ children }) => {
  const [toys, setToys] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TOYS);
      return saved ? JSON.parse(saved) : INITIAL_TOYS;
    } catch {
      return INITIAL_TOYS;
    }
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.ADMIN) === "true";
    } catch {
      return false;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState("tashkent");
  const [giftWrap, setGiftWrap] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TOYS, JSON.stringify(toys));
    } catch (error) {
      console.error("Mahsulotlarni saqlashda xatolik:", error);
    }
  }, [toys]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN, String(isAdmin));
    } catch (error) {
      console.error("Admin holatini saqlashda xatolik:", error);
    }
  }, [isAdmin]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (error) {
      console.error("Savatchani saqlashda xatolik:", error);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (error) {
      console.error("Buyurtmalarni saqlashda xatolik:", error);
    }
  }, [orders]);

  const showToast = (message, type = "success") => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  // Admin Login (login: salom, parol: 0000)
  const loginAdmin = (username, password) => {
    if (username.trim().toLowerCase() === "salom" && password === "0000") {
      setIsAdmin(true);
      setIsLoginModalOpen(false);
      showToast("Admin panelga muvaffaqiyatli kirdingiz!", "success");
      return { success: true };
    }
    return {
      success: false,
      message: "Login yoki parol noto'g'ri! (Login: salom, Parol: 0000)",
    };
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    showToast("Admin tizimidan chiqildi", "info");
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  // CRUD: Mahsulot qo'shish
  const addToy = (newToy) => {
    const toyItem = {
      id: Date.now(),
      name: newToy.name.trim(),
      price: Number(newToy.price),
      image:
        newToy.image.trim() ||
        "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80",
      description: newToy.description.trim(),
    };
    setToys((prev) => [toyItem, ...prev]);
    showToast(`"${toyItem.name}" do'konga qo'shildi!`, "success");
  };

  // CRUD: Mahsulotni tahrirlash (savatchani ham sinxronlaydi)
  const updateToy = (id, updatedFields) => {
    const cleanName = updatedFields.name.trim();
    const cleanPrice = Number(updatedFields.price);

    setToys((prev) =>
      prev.map((toy) =>
        toy.id === id
          ? {
              ...toy,
              name: cleanName,
              price: cleanPrice,
              image: updatedFields.image.trim() || toy.image,
              description: updatedFields.description.trim(),
            }
          : toy
      )
    );

    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              name: cleanName,
              price: cleanPrice,
              image: updatedFields.image.trim() || item.image,
            }
          : item
      )
    );

    showToast("Mahsulot ma'lumotlari yangilandi!", "success");
  };

  // CRUD: Mahsulotni o'chirish (savatchadan ham olib tashlaydi)
  const deleteToy = (id) => {
    const target = toys.find((t) => t.id === id);
    setToys((prev) => prev.filter((toy) => toy.id !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast(
      target ? `"${target.name}" o'chirildi` : "Mahsulot o'chirildi",
      "info"
    );
  };

  // CART: Savatchaga qo'shish
  const addToCart = (toy, quantity = 1) => {
    if (!toy) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === toy.id);
      if (existing) {
        return prev.map((item) =>
          item.id === toy.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: toy.id,
          name: toy.name,
          price: Number(toy.price),
          image: toy.image,
          quantity,
        },
      ];
    });
    showToast(`"${toy.name}" savatchaga qo'shildi!`, "success");
  };

  // CART: Miqdorni o'zgartirish (+1 / -1)
  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // CART: Savatchadan o'chirish
  const removeFromCart = (id) => {
    const target = cart.find((item) => item.id === id);
    setCart((prev) => prev.filter((item) => item.id !== id));
    if (target) {
      showToast(`"${target.name}" savatchadan olib tashlandi`, "info");
    }
  };

  // CART: Savatchani tozalash
  const clearCart = () => {
    setCart([]);
  };

  // BUYURTMA HISOB-KITOBI
  const cartSummary = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0
    );

    let deliveryFee = 0;
    if (totalItems > 0) {
      if (deliveryMethod === "pickup") {
        deliveryFee = 0;
      } else if (deliveryMethod === "region") {
        deliveryFee = 35000;
      } else {
        deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 25000;
      }
    }

    const total = subtotal + deliveryFee;
    const remainingForFreeDelivery = Math.max(
      0,
      FREE_DELIVERY_THRESHOLD - subtotal
    );

    return {
      totalItems,
      subtotal,
      deliveryFee,
      total,
      remainingForFreeDelivery,
      isFreeDelivery:
        deliveryMethod === "pickup" ||
        (deliveryMethod === "tashkent" && subtotal >= FREE_DELIVERY_THRESHOLD),
    };
  }, [cart, deliveryMethod]);

  // BUYURTMANI RASMIYLASHTIRISH
  const placeOrder = (customerInfo) => {
    const newOrder = {
      id: Date.now(),
      orderNumber: `TS-${String(Date.now()).slice(-6)}`,
      items: [...cart],
      subtotal: cartSummary.subtotal,
      deliveryFee: cartSummary.deliveryFee,
      total: cartSummary.total,
      deliveryMethod,
      giftWrap,
      customer: {
        fullName: customerInfo.fullName.trim(),
        phone: customerInfo.phone.trim(),
        address: customerInfo.address?.trim() || "Do'kondan olib ketish",
        paymentMethod: customerInfo.paymentMethod || "Naqd / Karta",
      },
      createdAt: new Date().toLocaleString("uz-UZ"),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    showToast(
      `Buyurtma #${newOrder.orderNumber} muvaffaqiyatli rasmiylashtirildi!`,
      "success"
    );
    return newOrder;
  };

  return (
    <ToyContext.Provider
      value={{
        toys,
        isAdmin,
        isLoginModalOpen,
        toast,
        showToast,
        loginAdmin,
        logoutAdmin,
        openLoginModal,
        closeLoginModal,
        addToy,
        updateToy,
        deleteToy,
        cart,
        orders,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        deliveryMethod,
        setDeliveryMethod,
        giftWrap,
        setGiftWrap,
        cartSummary,
        placeOrder,
      }}
    >
      {children}
    </ToyContext.Provider>
  );
};

export const useToys = () => {
  const context = useContext(ToyContext);
  if (!context) {
    throw new Error("useToys faqat ToyProvider ichida ishlatilishi kerak");
  }
  return context;
};