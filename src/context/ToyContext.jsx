import React, { createContext, useContext, useState, useEffect, useMemo } from "react";

const ToyContext = createContext();

export const LANGUAGES = [
  { code: "uz", label: "O‘zbek", short: "UZ", flag: "🇺🇿" },
  { code: "ru", label: "Русский", short: "RU", flag: "🇷🇺" },
  { code: "en", label: "English", short: "EN", flag: "🇬🇧" },
  { code: "tr", label: "Türkçe", short: "TR", flag: "🇹🇷" },
  { code: "ko", label: "한국어", short: "KO", flag: "🇰🇷" },
];

const INITIAL_TOYS = [
  {
    id: 1,
    name: "Skandinaviya Yog'och Kamalak",
    price: 245000,
    image:
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80",
    description:
      "Tabiiy jo'ka daraxtidan tayyorlangan ekologik toza Montessori o'yinchog'i. Bolalarning mantiqiy fikrlashi, ranglarni ajratishi va mayda motorikasini rivojlantiradi.",
    i18n: {
      ru: {
        name: "Скандинавская деревянная радуга",
        description:
          "Экологичная игрушка Монтессори из натуральной липы. Развивает логическое мышление, восприятие цветов и мелкую моторику.",
      },
      en: {
        name: "Scandinavian Wooden Rainbow",
        description:
          "Eco-friendly Montessori toy crafted from natural linden wood. Develops logical thinking, color recognition, and fine motor skills.",
      },
      tr: {
        name: "İskandinav Ahşap Gökkuşağı",
        description:
          "Doğal ıhlamur ağacından üretilmiş çevre dostu Montessori oyuncağı. Mantıksal düşünme, renk algısı ve ince motor becerilerini geliştirir.",
      },
      ko: {
        name: "스칸디나비아 원목 무지개 블록",
        description:
          "천연 피나무로 제작된 친환경 몬테소리 교구입니다. 아이의 논리적 사고력, 색채 감각 및 소근육 발달을 돕습니다.",
      },
    },
  },
  {
    id: 2,
    name: "Yumshoq Teddy Ayiqcha (XL)",
    price: 320000,
    image:
      "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=800&q=80",
    description:
      "Gipoallergen paxta va ultra-yumshoq plyush matodan tikilgan klassik do'st. Har qanday yoshdagi bolalar uchun xavfsiz va eng sevimli sovg'a.",
    i18n: {
      ru: {
        name: "Мягкий мишка Тедди (XL)",
        description:
          "Классический друг из гипоаллергенного хлопка и ультрамягкого плюша. Безопасный и любимый подарок для детей любого возраста.",
      },
      en: {
        name: "Plush Teddy Bear (XL)",
        description:
          "Classic cuddly friend made from hypoallergenic cotton and ultra-soft plush. A safe and beloved gift for children of all ages.",
      },
      tr: {
        name: "Yumuşak Teddy Ayıcık (XL)",
        description:
          "Hipoalerjenik pamuk ve ultra yumuşak peluştan dikilmiş klasik oyun arkadaşı. Her yaştan çocuk için güvenli ve sevilen bir hediye.",
      },
      ko: {
        name: "소프트 테디베어 인형 (XL)",
        description:
          "저자극성 순면과 부드러운 플러시 원단으로 만든 클래식 애착 인형입니다. 모든 연령대의 아이들에게 안전하고 사랑받는 선물입니다.",
      },
    },
  },
  {
    id: 3,
    name: "Kosmik Konstruktor 420 Qism",
    price: 410000,
    image:
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80",
    description:
      "Kosmik kema va astronavtlar stansiyasini yig'ish imkonini beruvchi 420 qismli muhandislik to'plami. Tasavvur va sabr-toqatni oshiradi.",
    i18n: {
      ru: {
        name: "Космический конструктор 420 деталей",
        description:
          "Инженерный набор из 420 деталей для сборки космического корабля и орбитальной станции. Развивает воображение и усидчивость.",
      },
      en: {
        name: "Space Constructor 420 Pieces",
        description:
          "420-piece engineering set to build a spaceship and astronaut station. Enhances imagination, focus, and spatial skills.",
      },
      tr: {
        name: "Uzay Yapı Seti 420 Parça",
        description:
          "Uzay gemisi ve astronot istasyonu kurmayı sağlayan 420 parçalık mühendislik seti. Hayal gücünü ve sabrı geliştirir.",
      },
      ko: {
        name: "우주 탐사 블록 세트 420피스",
        description:
          "우주선과 우주 정거장을 조립할 수 있는 420피스 엔지니어링 블록 세트입니다. 상상력과 집중력을 키워줍니다.",
      },
    },
  },
  {
    id: 4,
    name: "Retro Yog'och Poyezd To'plami",
    price: 290000,
    image:
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80",
    description:
      "Magnitli vagonlar va yog'och relslardan iborat klassik poyezd. Ekologik bo'yoqlar bilan qoplangan, mustahkam va uzoq yillar xizmat qiladi.",
    i18n: {
      ru: {
        name: "Ретро деревянный поезд",
        description:
          "Классический поезд с магнитными вагонами и деревянными рельсами. Покрыт безопасными красками, прочный и долговечный.",
      },
      en: {
        name: "Retro Wooden Train Set",
        description:
          "Classic train with magnetic cars and wooden tracks. Finished with non-toxic paints, sturdy and built to last for years.",
      },
      tr: {
        name: "Retro Ahşap Tren Seti",
        description:
          "Mıknatıslı vagonlar ve ahşap raylardan oluşan klasik tren. Zararsız boyalarla kaplanmıştır, sağlam ve uzun ömürlüdür.",
      },
      ko: {
        name: "레트로 원목 기차 놀이 세트",
        description:
          "자석 연결 객차와 원목 레일로 구성된 클래식 기차 세트입니다. 친환경 무독성 페인트로 마감되어 튼튼하고 오래 사용할 수 있습니다.",
      },
    },
  },
  {
    id: 5,
    name: "Aqlli Interaktiv Robot",
    price: 560000,
    image:
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=800&q=80",
    description:
      "Ovozli buyruqlarga javob beruvchi, raqsga tushuvchi va boshlang'ich dasturlash ko'nikmalarini o'rgatuvchi zamonaviy STEM robot.",
    i18n: {
      ru: {
        name: "Умный интерактивный робот",
        description:
          "Современный STEM-робот, реагирующий на голосовые команды, танцующий и обучающий основам программирования.",
      },
      en: {
        name: "Smart Interactive Robot",
        description:
          "Modern STEM robot that responds to voice commands, dances, and introduces children to beginner coding concepts.",
      },
      tr: {
        name: "Akıllı İnteraktif Robot",
        description:
          "Sesli komutlara yanıt veren, dans eden ve temel kodlama becerilerini öğreten modern STEM robotu.",
      },
      ko: {
        name: "스마트 인터랙티브 STEM 로봇",
        description:
          "음성 명령에 반응하고 춤을 추며 기초 코딩 원리를 재미있게 알려주는 최신형 교육용 스마트 로봇입니다.",
      },
    },
  },
  {
    id: 6,
    name: "Pastel Quyoncha Qo'g'irchoq",
    price: 185000,
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80",
    description:
      "Qo'l mehnati asosida yaratilgan nafis yumshoq quyoncha. Bolalar xonasi interyeriga iliqlik bag'ishlaydi va uxlashda tinchlantiradi.",
    i18n: {
      ru: {
        name: "Пастельный плюшевый зайчик",
        description:
          "Нежный зайчик ручной работы. Создает уют в детской комнате и помогает малышу спокойно засыпать.",
      },
      en: {
        name: "Pastel Bunny Plush Doll",
        description:
          "Delicate handcrafted plush bunny. Adds warmth to nursery decor and comforts little ones at bedtime.",
      },
      tr: {
        name: "Pastel Tavşan Peluş Bebek",
        description:
          "El emeğiyle üretilmiş zarif yumuşak tavşan. Çocuk odasına sıcaklık katar ve uyku vaktinde rahatlatır.",
      },
      ko: {
        name: "파스텔 핸드메이드 토끼 인형",
        description:
          "정성스럽게 수작업으로 만든 부드러운 토끼 인형입니다. 아이 방 인테리어에 따뜻함을 더하고 수면 시 안정감을 줍니다.",
      },
    },
  },
];

const TRANSLATIONS = {
  uz: {
    nav: {
      home: "Bosh sahifa",
      catalog: "Katalog",
      about: "Biz haqimizda",
      delivery: "Yetkazib berish",
      contact: "Aloqa",
      cart: "Savatcha",
      adminLogin: "Admin Kirish",
      adminPanel: "Admin Panel",
      logout: "Chiqish",
      darkMode: "Tungi rejim",
      lightMode: "Kunduzgi rejim",
    },
    home: {
      pill: "Yangi 2026 Montessori & STEM kolleksiyasi",
      titleStart: "Har bir o‘yinchoqda",
      titleHighlight: "sehrli bolalik",
      titleEnd: "quvonchi",
      desc: "ToyShop — farzandingizning tasavvuri, ijodkorligi va mantiqiy fikrlashini rivojlantiruvchi ekologik toza hamda sifatli o‘yinchoqlar do‘koni.",
      ctaCatalog: "Katalogni ko‘rish",
      ctaAbout: "Biz haqimizda",
      statToys: "Saralangan o‘yinchoqlar",
      statRating: "Ota-onalar bahosi",
      statDelivery: "Tezkor yetkazish",
      badgeCertTitle: "Sertifikatlangan sifat",
      badgeCertSub: "Tabiiy yog‘och va paxta",
      badgeFamilyTitle: "5 000+ mamnun oila",
      badgeFamilySub: "Butun O‘zbekiston bo‘ylab",
      whyTag: "Nega aynan ToyShop?",
      whyTitle: "Bolalar uchun eng yaxshisini tanlaymiz",
      f1Title: "Ekologik va xavfsiz",
      f1Desc: "Tabiiy yog‘och, gipoallergen paxta va bolalar salomatligi uchun bezarar bo‘yoqlardan tayyorlangan.",
      f2Title: "Rivojlantiruvchi dizayn",
      f2Desc: "Montessori va STEM metodikasi asosida bolaning mantiqiy fikrlashi hamda motorikasini oshiradi.",
      f3Title: "Tezkor yetkazib berish",
      f3Desc: "Toshkent bo‘ylab kun davomida, viloyatlarga esa 1–2 ish kuni ichida ehtiyotkorlik bilan yetkaziladi.",
      f4Title: "Bepul sovg‘a qadoqlash",
      f4Desc: "Har bir buyurtma bayramona lentalar va tabrik otkritkasi bilan bepul bezatib beriladi.",
      topTag: "Top kolleksiya",
      topTitle: "Mashhur o‘yinchoqlar",
      viewAll: "Barchasini ko‘rish",
      inCart: "Savatchada",
      addToCart: "Savatchaga",
      details: "Batafsil",
      ctaBannerTitle: "Farzandingiz yoshiga mos sovg‘a tanlashga qiynalyapsizmi?",
      ctaBannerDesc: "Mutaxassislarimiz bolaning yoshi va qiziqishlariga qarab eng foydali o‘yinchoqni tanlashda bepul yordam berishadi.",
      ctaBannerBtn: "Bepul maslahat olish",
      inStock: "Sotuvda mavjud",
      addAndOpenCart: "Savatchaga qo‘shish",
      openCartBtn: "Savatchani ochish",
      pcs: "dona",
    },
    catalog: {
      badge: "ToyShop Katalogi",
      title: "Barcha o‘yinchoqlar to‘plami",
      subtitle: "Farzandingiz yoshi va qiziqishiga mos rivojlantiruvchi, yumshoq hamda ekologik toza o‘yinchoqlarni savatchaga qo‘shing.",
      foundLabel: "ta mahsulot topildi",
      searchPlaceholder: "O‘yinchoq nomi yoki izoh bo‘yicha qidirish...",
      sortNewest: "Saralash: Yangi qo‘shilganlar",
      sortAsc: "Narx: Arzonidan qimmatiga",
      sortDesc: "Narx: Qimmatidan arzoniga",
      filterAll: "Barchasi",
      filterUnder250: "250 000 so‘mgacha",
      filter250to400: "250 000 – 400 000",
      filterOver400: "400 000 dan yuqori",
      resetFilters: "Filtrlarni tozalash",
      emptyTitle: "Mos o‘yinchoq topilmadi",
      emptyDesc: "Qidiruv so‘zini o‘zgartirib ko‘ring yoki barcha filtrlarni bekor qiling.",
      showAllBtn: "Barcha o‘yinchoqlarni ko‘rsatish",
    },
    about: {
      pill: "ToyShop hikoyasi",
      titleStart: "Bolalikni",
      titleAccent: "mehr va sifat",
      titleEnd: "bilan boyitamiz",
      lead: "ToyShop 2020-yilda Toshkentda ota-onalarga farzandlari uchun xavfsiz, ekologik toza va rivojlantiruvchi o‘yinchoqlarni bir joyda topish imkonini yaratish maqsadida tashkil etilgan.",
      deliveryBtn: "Yetkazib berish shartlari",
      quote: "“Yaxshi o‘yinchoq bolaga tayyor javob bermaydi — u bolani o‘ylashga, kashf qilishga va yaratishga undaydi.”",
      stat1: "Mamnun oilalar",
      stat2: "Bozordagi tajriba",
      stat3: "Xalqaro xavfsizlik standarti",
      stat4: "Qayta xarid ko‘rsatkichi",
      principlesTag: "Bizning tamoyillar",
      principlesTitle: "ToyShop nimasi bilan ajralib turadi?",
      principlesSub: "Do‘konimiz peshtaxtasiga chiqadigan har bir mahsulot uch bosqichli sifat va foydalilik mezonidan o‘tadi.",
      v1Title: "Tabiiy va ekologik xomashyo",
      v1Desc: "Har bir yog‘och va yumshoq o‘yinchoq zaharli bo‘yoqlarsiz, suv asosidagi xavfsiz qoplamalar hamda gipoallergen matolardan ishlab chiqariladi.",
      v2Title: "O‘yin orqali rivojlanish",
      v2Desc: "Pedagog va bolalar psixologlari tavsiyasiga ko‘ra tanlangan Montessori va muhandislik to‘plamlari bolaning diqqati hamda ijodkorligini kuchaytiradi.",
      v3Title: "Mehr bilan saralangan kolleksiya",
      v3Desc: "Biz shunchaki o‘yinchoq sotmaymiz — farzandingiz uzoq yillar davomida eslab yuradigan iliq bolalik xotiralarini yaratishga ko‘maklashamiz.",
      qualityTitle: "Sifat va xavfsizlik nazorati",
      qualityDesc: "Ota-onalar xotirjamligi biz uchun birinchi o‘rinda. Shu bois barcha mahsulotlarimiz bolalar yoshiga mos ravishda tekshirilib, kafolat bilan taqdim etiladi.",
      q1: "Ishlab chiqaruvchi zavodlarning xalqaro sifat sertifikatlarini tekshirish",
      q2: "Har bir partiyani o‘tkir qirralar va mayda detallar xavfsizligi bo‘yicha ko‘rikdan o‘tkazish",
      q3: "Bolaning yosh toifasiga mosligini aniq belgilash va ota-onalarga tavsiya berish",
      q4: "Buyurtmani ekologik quti va bayramona sovg‘a o‘ramida tayyorlash",
    },
    delivery: {
      pill: "Yetkazib berish va to‘lov",
      title: "Buyurtmangizni tez va ehtiyotkorlik bilan yetkazamiz",
      subtitle: "Farzandingiz sovg‘ani uzoq kutmasligi uchun Toshkent shahri va barcha viloyatlarga qulay yetkazib berish tizimini yo‘lga qo‘yganmiz.",
      giftTitle: "Bepul sovg‘a qadoqlash",
      giftSub: "Har bir buyurtma bayramona lenta va tabrik kartochkasi bilan bezatiladi.",
      z1Badge: "Eng mashhur",
      z1Title: "Toshkent shahri bo‘ylab",
      z1Time: "2 – 4 soat ichida",
      z1Price: "25 000 so‘m",
      z1Note: "300 000 so‘mdan yuqori buyurtmalarga — BEPUL",
      z2Badge: "Butun respublika",
      z2Title: "Viloyatlar markazlariga",
      z2Time: "1 – 2 ish kuni",
      z2Price: "35 000 so‘m",
      z2Note: "Pochta va ishonchli kuryerlik xizmati orqali",
      z3Badge: "Tezkor",
      z3Title: "Do‘kondan olib ketish",
      z3Time: "Buyurtmadan 30 daqiqa o‘tib",
      z3Price: "Bepul",
      z3Note: "Shayxontohur tumani, Navoiy ko‘chasi 24-uy",
      timeLabel: "Muddati:",
      priceLabel: "Narxi:",
      howTag: "Jarayon qanday ishlaydi?",
      howTitle: "3 oddiy qadamda xarid",
      s1Title: "O‘yinchoq tanlash",
      s1Desc: "Katalogdan farzandingiz yoshiga mos o‘yinchoqni tanlaysiz va savatcha yoki aloqa sahifasi orqali buyurtma qoldirasiz.",
      s2Title: "Tekshiruv va sovg‘a o‘rami",
      s2Desc: "Mutaxassislarimiz mahsulot butunligini tekshirib, xohishingizga ko‘ra bepul bayramona qutiga qadoqlaydi.",
      s3Title: "Eshikgacha yetkazish",
      s3Desc: "Kuryerimiz buyurtmani kelishilgan vaqtda ehtiyotkorlik bilan qo‘lingizga topshiradi.",
      faqTitle: "Ko‘p beriladigan savollar",
      faqDesc: "Yetkazib berish vaqti, to‘lov turlari yoki maxsus buyurtmalar bo‘yicha qo‘shimcha savolingiz bo‘lsa, biz bilan bog‘laning.",
      faqBtn: "Savol yo‘llash",
      q1: "To‘lovni qanday usullarda amalga oshirish mumkin?",
      a1: "Buyurtmani qabul qilib olganingizdan so‘ng naqd pul, Uzcard, Humo bank kartalari hamda Click yoki Payme ilovalari orqali to‘lashingiz mumkin.",
      q2: "Sovg‘a uchun chiroyli qadoqlab berasizlarmi?",
      a2: "Ha, albatta! Buyurtma berish vaqtida sovg‘a uchun ekanini aytsangiz, o‘yinchoqni rangli qog‘oz, lenta va tabrik otkritkasi bilan mutlaqo bepul bezatib beramiz.",
      q3: "O‘yinchoq yoqmasa yoki o‘lchami to‘g‘ri kelmasa almashtirish mumkinmi?",
      a3: "Qadog‘i ochilmagan va zarar yetmagan mahsulotlarni xarid qilingan kundan boshlab 7 kun ichida boshqa o‘yinchoqqa almashtirishingiz yoki qaytarishingiz mumkin.",
      q4: "Dam olish kunlari ham yetkazib berish ishlaydimi?",
      a4: "Ha, ToyShop yetkazib berish xizmati haftaning barcha kunlari, jumladan shanba va yakshanba kunlari ham soat 09:00 dan 21:00 gacha faoliyat yuritadi.",
    },
    contact: {
      pill: "Aloqa va buyurtma",
      title: "Biz bilan bog‘laning",
      subtitle: "O‘yinchoq tanlashda maslahat kerakmi yoki tayyor buyurtma qoldirmoqchimisiz? Formani to‘ldiring — menejerimiz 10 daqiqa ichida sizga qo‘ng‘iroq qiladi.",
      c1Title: "Do‘kon manzili",
      c1L1: "Toshkent sh., Shayxontohur tumani",
      c1L2: "Navoiy ko‘chasi, 24-uy (Mo‘ljal: Xadra maydoni)",
      c2Title: "Telefon va Telegram",
      c2L1: "+998 (90) 123-45-67",
      c2L2: "Telegram: @toyshop_uz • Tezkor javob",
      c3Title: "Ish vaqti",
      c3L1: "Dushanba – Yakshanba: 09:00 – 21:00",
      c3L2: "Dam olish kunlarisiz xizmat ko‘rsatamiz",
      formTitle: "Buyurtma yoki savol yuborish",
      formDesc: "Qaysi o‘yinchoq qiziqtirayotganini belgilang — mutaxassislarimiz mavjudligi va yetkazib berish vaqtini tasdiqlab berishadi.",
      nameLabel: "Ismingiz *",
      namePh: "Masalan: Dilnoza",
      phoneLabel: "Telefon raqamingiz *",
      toyLabel: "Qaysi o‘yinchoqni tanladingiz? (ixtiyoriy)",
      toyDefault: "— Katalogdan o‘yinchoq tanlang yoki maslahat so‘rang —",
      msgLabel: "Qo‘shimcha izoh yoki manzil",
      msgPh: "Bolaning yoshi, sovg‘a o‘rami yoki yetkazib berish manzilini yozishingiz mumkin...",
      submitBtn: "Buyurtma / Xabar yuborish",
      errName: "Iltimos, ismingizni kiriting.",
      errPhone: "Iltimos, bog‘lanish uchun telefon raqamingizni to‘liq kiriting.",
      thanks: "Rahmat",
      generalConsult: "Umumiy maslahat",
      acceptedText: "bo‘yicha murojaatingiz qabul qilindi. Tez orada bog‘lanamiz:",
      againBtn: "Yana xabar yuborish",
      showroomTitle: "ToyShop Show-roomga tashrif buyuring",
      showroomDesc: "Do‘konimizda barcha yog‘och va yumshoq o‘yinchoqlarni farzandingiz bilan birga ko‘rib, sifatini o‘z qo‘lingiz bilan tekshirib tanlashingiz mumkin.",
      perk1: "Bolalar uchun kichik o‘yin burchagi mavjud",
      perk2: "Bepul avtoturargoh do‘kon oldida",
      perk3: "Sovg‘a uchun bepul bayramona qadoqlash",
    },
    login: {
      title: "Admin Kirish",
      subtitle: "ToyShop boshqaruv paneliga kirish uchun login va parolingizni kiriting",
      loginLabel: "Login",
      loginPh: "Loginni kiriting...",
      passLabel: "Parol",
      passPh: "Parolni kiriting...",
      submit: "Tizimga kirish",
      errEmpty: "Iltimos, login va parolni kiriting.",
      errWrong: "Login yoki parol noto'g'ri! (Login: salom, Parol: 0000)",
      hint: "Kirish ma'lumotlari: Login salom • Parol 0000",
    },
    cart: {
      title: "Xarid savatchasi",
      checkoutTitle: "Buyurtma ma’lumotlari",
      receiptTitle: "Buyurtma cheki",
      receiptSub: "Muvaffaqiyatli qabul qilindi",
      itemsCount: "dona mahsulot",
      clear: "Tozalash",
      pickupFree: "Do‘kondan olib ketish mutlaqo BEPUL!",
      regionFee: "Viloyatlarga yetkazib berish: 35 000 so‘m",
      tashkentFree: "Tabriklaymiz! Toshkent bo‘yicha yetkazib berish BEPUL!",
      freeRemainStart: "Bepul yetkazib berishgacha yana",
      freeRemainEnd: "qoldi",
      emptyTitle: "Savatchangiz hozircha bo‘sh",
      emptyDesc: "Katalogimizdagi ekologik va rivojlantiruvchi o‘yinchoqlardan o‘zingizga yoqqanini tanlang.",
      goCatalog: "Katalogga o‘tish",
      delMethodLabel: "Yetkazib berish usulini tanlang:",
      delTashkent: "Toshkent shahri",
      delTashkentSub: "300 000 so‘mdan bepul",
      delRegion: "Viloyatlar",
      delRegionSub: "35 000 so‘m",
      delPickup: "Olib ketish",
      delPickupSub: "Bepul (Navoiy 24)",
      giftWrapTitle: "Bepul sovg‘a qadoqlash",
      giftWrapSub: "Bayramona lenta va tabrik otkritkasi",
      productsLabel: "Mahsulotlar",
      deliveryLabel: "Yetkazib berish:",
      freeWord: "Bepul",
      giftLabel: "Sovg‘a qadoqlash:",
      totalLabel: "Jami to‘lov:",
      proceedBtn: "Buyurtmani rasmiylashtirish",
      backToCart: "Savatchaga qaytish",
      fullNameLabel: "Ism va familiya *",
      fullNamePh: "Masalan: Malika Karimova",
      phoneLabel: "Telefon raqam *",
      addressLabel: "Yetkazib berish manzili *",
      addressPh: "Tuman, ko‘cha, uy va xonadon raqami",
      paymentLabel: "To‘lov usuli",
      payCash: "Naqd pul (qabul qilishda)",
      payCard: "Uzcard / Humo karta orqali",
      payApp: "Click / Payme ilovasi",
      confirmOrderBtn: "Buyurtmani tasdiqlash",
      orderAccepted: "Buyurtmangiz qabul qilindi!",
      orderNumLabel: "Buyurtma raqami:",
      customerLabel: "Mijoz:",
      telLabel: "Telefon:",
      addrLabel: "Manzil:",
      payTypeLabel: "To‘lov turi:",
      giftTypeLabel: "Sovg‘a o‘rami:",
      yesFree: "Ha (Bepul)",
      noWord: "Yo‘q",
      continueShopping: "Xaridni davom ettirish",
      errName: "Iltimos, ism va familiyangizni kiriting.",
      errPhone: "Iltimos, telefon raqamingizni to‘liq kiriting.",
      errAddr: "Iltimos, yetkazib berish manzilini kiriting.",
    },
    admin: {
      guardTitle: "Admin ruxsati talab etiladi",
      guardDesc: "Ushbu sahifada o‘yinchoqlarni boshqarish va mijozlar buyurtmalarini ko‘rish uchun avval admin login va paroli bilan tizimga kiring.",
      backHome: "Bosh sahifaga",
      sessionActive: "Admin sessiya faol (salom)",
      title: "ToyShop Boshqaruv Paneli",
      subtitle: "O‘yinchoqlar katalogini tahrirlang va mijozlar rasmiylashtirgan buyurtmalarni kuzatib boring.",
      logoutBtn: "Tizimdan chiqish",
      statProducts: "Jami mahsulotlar",
      statAvg: "O‘rtacha narx",
      statOrders: "Jami buyurtmalar",
      statNew: "yangi",
      statRevenue: "Umumiy tushum",
      tabProducts: "O‘yinchoqlar",
      tabOrders: "Mijozlar buyurtmalari",
      editTitle: "Mahsulotni tahrirlash",
      addTitle: "Yangi o‘yinchoq qo‘shish",
      cancelEdit: "Bekor qilish",
      nameLabel: "Mahsulot nomi *",
      namePh: "Masalan: Yog‘och Konstruktor",
      priceLabel: "Narxi (so‘mda) *",
      imageLabel: "Mahsulot rasmi (URL yoki fayl yuklash)",
      uploadBtn: "Kompyuterdan rasm yuklash",
      descLabel: "Mahsulot izohi *",
      descPh: "O‘yinchoq materiali, yosh toifasi va xususiyatlari haqida yozing...",
      saveBtn: "O‘zgarishlarni saqlash",
      addBtn: "Do‘konga qo‘shish",
      existingTitle: "Mavjud o‘yinchoqlar",
      searchListPh: "Ro‘yxatdan qidirish...",
      editBtn: "Tahrirlash",
      deleteBtn: "O‘chirish",
      emptyProducts: "Hech qanday o‘yinchoq topilmadi. Chap tarafdagi forma orqali yangi mahsulot qo‘shing.",
      filterAll: "Barchasi",
      filterNew: "Yangi",
      filterDelivered: "Yetkazildi",
      searchOrdersPh: "Buyurtma #, mijoz ismi yoki telefon...",
      statusNew: "Yangi buyurtma",
      statusDone: "Yetkazildi",
      markDone: "Yetkazildi deb belgilash",
      markNew: "Yangiga qaytarish",
      emptyOrders: "Hozircha mijozlar tomonidan buyurtmalar rasmiylashtirilmagan.",
      emptyFilteredOrders: "Qidiruv yoki filtr bo‘yicha mos buyurtma topilmadi.",
    },
    footer: {
      desc: "Bolalarning tasavvurini, mantiqiy fikrlashini va quvonchini oshiruvchi ekologik toza hamda zamonaviy o‘yinchoqlar olami.",
      b1: "100% Xavfsiz material",
      b2: "Montessori",
      b3: "Sertifikatlangan",
      pagesCol: "Sahifalar",
      custCol: "Mijozlar uchun",
      newCol: "Yangi kolleksiya",
      freeGift: "Bepul sovg‘a qadoqlash",
      qualityGuarantee: "Sifat kafolati",
      getAdvice: "Maslahat olish",
      contactCol: "Aloqa ma’lumotlari",
      goAdmin: "Admin Panelga o‘tish",
      controlPanel: "Boshqaruv paneli",
      rights: "ToyShop. Barcha huquqlar himoyalangan.",
      madeWith: "Bolalar quvonchi uchun mehr bilan yaratilgan",
    },
  },
  ru: {
    nav: {
      home: "Главная",
      catalog: "Каталог",
      about: "О нас",
      delivery: "Доставка",
      contact: "Контакты",
      cart: "Корзина",
      adminLogin: "Вход Админа",
      adminPanel: "Админ Панель",
      logout: "Выйти",
      darkMode: "Тёмная тема",
      lightMode: "Светлая тема",
    },
    home: {
      pill: "Новая коллекция Montessori & STEM 2026",
      titleStart: "В каждой игрушке —",
      titleHighlight: "волшебная радость",
      titleEnd: "детства",
      desc: "ToyShop — магазин экологичных и развивающих игрушек, раскрывающих воображение, творчество и логику вашего ребёнка.",
      ctaCatalog: "Смотреть каталог",
      ctaAbout: "О нас",
      statToys: "Отобранных игрушек",
      statRating: "Оценка родителей",
      statDelivery: "Быстрая доставка",
      badgeCertTitle: "Сертифицировано",
      badgeCertSub: "Натуральное дерево и хлопок",
      badgeFamilyTitle: "5 000+ довольных семей",
      badgeFamilySub: "По всему Узбекистану",
      whyTag: "Почему ToyShop?",
      whyTitle: "Выбираем лучшее для детей",
      f1Title: "Экологично и безопасно",
      f1Desc: "Натуральное дерево, гипоаллергенный хлопок и безопасные краски на водной основе.",
      f2Title: "Развивающий дизайн",
      f2Desc: "Методики Монтессори и STEM помогают развивать логику и мелкую моторику.",
      f3Title: "Быстрая доставка",
      f3Desc: "По Ташкенту в день заказа, по областям — за 1–2 рабочих дня.",
      f4Title: "Подарочная упаковка",
      f4Desc: "Каждый заказ бесплатно украшаем праздничной лентой и открыткой.",
      topTag: "Топ коллекция",
      topTitle: "Популярные игрушки",
      viewAll: "Смотреть все",
      inCart: "В корзине",
      addToCart: "В корзину",
      details: "Подробнее",
      ctaBannerTitle: "Сложно выбрать подарок по возрасту ребёнка?",
      ctaBannerDesc: "Наши специалисты бесплатно помогут подобрать идеальную игрушку с учётом возраста и интересов.",
      ctaBannerBtn: "Бесплатная консультация",
      inStock: "В наличии",
      addAndOpenCart: "Добавить в корзину",
      openCartBtn: "Открыть корзину",
      pcs: "шт.",
    },
    catalog: {
      badge: "Каталог ToyShop",
      title: "Полная коллекция игрушек",
      subtitle: "Выбирайте развивающие, мягкие и экологичные игрушки для вашего ребёнка и добавляйте в корзину.",
      foundLabel: "товаров найдено",
      searchPlaceholder: "Поиск по названию или описанию...",
      sortNewest: "Сортировка: Новинки",
      sortAsc: "Цена: По возрастанию",
      sortDesc: "Цена: По убыванию",
      filterAll: "Все",
      filterUnder250: "До 250 000 сум",
      filter250to400: "250 000 – 400 000",
      filterOver400: "Свыше 400 000",
      resetFilters: "Сбросить фильтры",
      emptyTitle: "Игрушки не найдены",
      emptyDesc: "Попробуйте изменить запрос или сбросить активные фильтры.",
      showAllBtn: "Показать все игрушки",
    },
    about: {
      pill: "История ToyShop",
      titleStart: "Наполняем детство",
      titleAccent: "заботой и качеством",
      titleEnd: "",
      lead: "ToyShop основан в 2020 году в Ташкенте, чтобы родители могли в одном месте находить безопасные и развивающие игрушки для своих детей.",
      deliveryBtn: "Условия доставки",
      quote: "«Хорошая игрушка не даёт готового ответа — она побуждает ребёнка думать, исследовать и создавать».",
      stat1: "Довольных семей",
      stat2: "Опыта на рынке",
      stat3: "Международный стандарт",
      stat4: "Повторных покупок",
      principlesTag: "Наши принципы",
      principlesTitle: "Чем выделяется ToyShop?",
      principlesSub: "Каждая игрушка проходит трёхэтапный контроль безопасности и пользы для развития.",
      v1Title: "Натуральные материалы",
      v1Desc: "Деревянные и мягкие игрушки без токсичных красителей, из гипоаллергенных тканей.",
      v2Title: "Развитие через игру",
      v2Desc: "Наборы Монтессори и конструкторы, рекомендованные детскими педагогами.",
      v3Title: "С любовью к детям",
      v3Desc: "Мы помогаем создавать тёплые воспоминания детства на долгие годы.",
      qualityTitle: "Контроль качества и безопасности",
      qualityDesc: "Спокойствие родителей — наш главный приоритет. Все товары сертифицированы и проверены.",
      q1: "Проверка международных сертификатов качества производителей",
      q2: "Осмотр каждой партии на отсутствие острых краёв и мелких дефектов",
      q3: "Точная маркировка возрастных категорий для удобства родителей",
      q4: "Бережная упаковка заказов в праздничную коробку",
    },
    delivery: {
      pill: "Доставка и оплата",
      title: "Быстро и бережно доставим ваш заказ",
      subtitle: "Мы организовали удобную доставку по Ташкенту и всем регионам Узбекистана.",
      giftTitle: "Бесплатная подарочная упаковка",
      giftSub: "Каждый заказ оформляется с праздничной лентой и открыткой.",
      z1Badge: "Популярно",
      z1Title: "По городу Ташкент",
      z1Time: "В течение 2 – 4 часов",
      z1Price: "25 000 сум",
      z1Note: "При заказе от 300 000 сум — БЕСПЛАТНО",
      z2Badge: "Весь Узбекистан",
      z2Title: "В областные центры",
      z2Time: "1 – 2 рабочих дня",
      z2Price: "35 000 сум",
      z2Note: "Надёжной курьерской и почтовой службой",
      z3Badge: "Быстро",
      z3Title: "Самовывоз из магазина",
      z3Time: "Через 30 минут после заказа",
      z3Price: "Бесплатно",
      z3Note: "Шайхантахурский р-н, ул. Навои 24",
      timeLabel: "Срок:",
      priceLabel: "Стоимость:",
      howTag: "Как это работает?",
      howTitle: "Покупка в 3 простых шага",
      s1Title: "Выбор игрушки",
      s1Desc: "Выберите подходящую игрушку в каталоге и оформите заказ через корзину или форму.",
      s2Title: "Проверка и упаковка",
      s2Desc: "Мы проверим комплект и бесплатно упакуем его как подарок.",
      s3Title: "Доставка до двери",
      s3Desc: "Курьер аккуратно передаст заказ в удобное для вас время.",
      faqTitle: "Часто задаваемые вопросы",
      faqDesc: "Если у вас остались вопросы по доставке или оплате, свяжитесь с нами.",
      faqBtn: "Задать вопрос",
      q1: "Какими способами можно оплатить заказ?",
      a1: "Оплата доступна наличными при получении, картами Uzcard / Humo, а также через Click и Payme.",
      q2: "Вы делаете подарочную упаковку?",
      a2: "Да! Укажите при заказе, что это подарок — мы бесплатно оформим коробку с лентой и открыткой.",
      q3: "Можно ли обменять или вернуть игрушку?",
      a3: "В течение 7 дней при сохранении упаковки и товарного вида мы без проблем обменяем товар.",
      q4: "Работает ли доставка в выходные дни?",
      a4: "Да, служба доставки ToyShop работает ежедневно с 09:00 до 21:00 без выходных.",
    },
    contact: {
      pill: "Контакты и заказ",
      title: "Свяжитесь с нами",
      subtitle: "Нужна помощь с выбором игрушки или хотите оформить заказ? Заполните форму — менеджер перезвонит за 10 минут.",
      c1Title: "Адрес магазина",
      c1L1: "г. Ташкент, Шайхантахурский район",
      c1L2: "ул. Навои, дом 24 (Ориентир: площадь Хадра)",
      c2Title: "Телефон и Telegram",
      c2L1: "+998 (90) 123-45-67",
      c2L2: "Telegram: @toyshop_uz • Быстрый ответ",
      c3Title: "Режим работы",
      c3L1: "Понедельник – Воскресенье: 09:00 – 21:00",
      c3L2: "Работаем без выходных",
      formTitle: "Оставить заказ или вопрос",
      formDesc: "Укажите интересующую игрушку — мы подтвердим наличие и время доставки.",
      nameLabel: "Ваше имя *",
      namePh: "Например: Дильноза",
      phoneLabel: "Номер телефона *",
      toyLabel: "Какую игрушку выбрали? (необязательно)",
      toyDefault: "— Выберите игрушку из каталога или запросите совет —",
      msgLabel: "Комментарий или адрес доставки",
      msgPh: "Укажите возраст ребёнка, пожелания по упаковке или адрес...",
      submitBtn: "Отправить заявку",
      errName: "Пожалуйста, введите ваше имя.",
      errPhone: "Пожалуйста, введите корректный номер телефона.",
      thanks: "Спасибо",
      generalConsult: "Общая консультация",
      acceptedText: "— ваша заявка принята. Скоро свяжемся по номеру:",
      againBtn: "Отправить ещё сообщение",
      showroomTitle: "Посетите шоу-рум ToyShop",
      showroomDesc: "В нашем магазине вы можете вместе с ребёнком посмотреть и проверить качество всех игрушек лично.",
      perk1: "Уютный игровой уголок для детей",
      perk2: "Бесплатная парковка у входа",
      perk3: "Бесплатная праздничная упаковка",
    },
    login: {
      title: "Вход для Админа",
      subtitle: "Введите логин и пароль для доступа к панели управления ToyShop",
      loginLabel: "Логин",
      loginPh: "Введите логин...",
      passLabel: "Пароль",
      passPh: "Введите пароль...",
      submit: "Войти в систему",
      errEmpty: "Пожалуйста, введите логин и пароль.",
      errWrong: "Неверный логин или пароль! (Логин: salom, Пароль: 0000)",
      hint: "Данные для входа: Логин salom • Пароль 0000",
    },
    cart: {
      title: "Корзина покупок",
      checkoutTitle: "Оформление заказа",
      receiptTitle: "Чек заказа",
      receiptSub: "Успешно оформлен",
      itemsCount: "шт. товаров",
      clear: "Очистить",
      pickupFree: "Самовывоз из магазина абсолютно БЕСПЛАТНО!",
      regionFee: "Доставка по областям: 35 000 сум",
      tashkentFree: "Поздравляем! Доставка по Ташкенту БЕСПЛАТНО!",
      freeRemainStart: "До бесплатной доставки осталось",
      freeRemainEnd: "",
      emptyTitle: "Ваша корзина пока пуста",
      emptyDesc: "Выберите развивающие и экологичные игрушки из нашего каталога.",
      goCatalog: "Перейти в каталог",
      delMethodLabel: "Способ доставки:",
      delTashkent: "г. Ташкент",
      delTashkentSub: "От 300 000 бесплатно",
      delRegion: "Области",
      delRegionSub: "35 000 сум",
      delPickup: "Самовывоз",
      delPickupSub: "Бесплатно (Навои 24)",
      giftWrapTitle: "Бесплатная подарочная упаковка",
      giftWrapSub: "Праздничная лента и открытка",
      productsLabel: "Товары",
      deliveryLabel: "Доставка:",
      freeWord: "Бесплатно",
      giftLabel: "Подарочная упаковка:",
      totalLabel: "Итого к оплате:",
      proceedBtn: "Оформить заказ",
      backToCart: "Назад в корзину",
      fullNameLabel: "Имя и фамилия *",
      fullNamePh: "Например: Малика Каримова",
      phoneLabel: "Номер телефона *",
      addressLabel: "Адрес доставки *",
      addressPh: "Район, улица, дом и квартира",
      paymentLabel: "Способ оплаты",
      payCash: "Наличными при получении",
      payCard: "Картой Uzcard / Humo",
      payApp: "Через Click / Payme",
      confirmOrderBtn: "Подтвердить заказ",
      orderAccepted: "Ваш заказ принят!",
      orderNumLabel: "Номер заказа:",
      customerLabel: "Клиент:",
      telLabel: "Телефон:",
      addrLabel: "Адрес:",
      payTypeLabel: "Оплата:",
      giftTypeLabel: "Подарочная упаковка:",
      yesFree: "Да (Бесплатно)",
      noWord: "Нет",
      continueShopping: "Продолжить покупки",
      errName: "Пожалуйста, введите имя и фамилию.",
      errPhone: "Пожалуйста, введите номер телефона.",
      errAddr: "Пожалуйста, введите адрес доставки.",
    },
    admin: {
      guardTitle: "Требуется доступ администратора",
      guardDesc: "Для управления товарами и просмотра заказов войдите с логином и паролем администратора.",
      backHome: "На главную",
      sessionActive: "Сессия админа активна (salom)",
      title: "Панель управления ToyShop",
      subtitle: "Добавляйте и редактируйте игрушки, а также отслеживайте заказы клиентов.",
      logoutBtn: "Выйти",
      statProducts: "Всего товаров",
      statAvg: "Средняя цена",
      statOrders: "Всего заказов",
      statNew: "новых",
      statRevenue: "Общая выручка",
      tabProducts: "Игрушки",
      tabOrders: "Заказы клиентов",
      editTitle: "Редактировать товар",
      addTitle: "Добавить игрушку",
      cancelEdit: "Отмена",
      nameLabel: "Название товара *",
      namePh: "Например: Деревянный конструктор",
      priceLabel: "Цена (в сумах) *",
      imageLabel: "Фото товара (URL или загрузка файла)",
      uploadBtn: "Загрузить фото с компьютера",
      descLabel: "Описание товара *",
      descPh: "Укажите материал, возраст и особенности игрушки...",
      saveBtn: "Сохранить изменения",
      addBtn: "Добавить в магазин",
      existingTitle: "Список игрушек",
      searchListPh: "Поиск по списку...",
      editBtn: "Изменить",
      deleteBtn: "Удалить",
      emptyProducts: "Игрушки не найдены. Добавьте новый товар через форму слева.",
      filterAll: "Все",
      filterNew: "Новые",
      filterDelivered: "Доставлено",
      searchOrdersPh: "Заказ #, имя клиента или телефон...",
      statusNew: "Новый заказ",
      statusDone: "Доставлено",
      markDone: "Отметить доставленным",
      markNew: "Вернуть в новые",
      emptyOrders: "Клиенты ещё не оформили ни одного заказа.",
      emptyFilteredOrders: "По вашему запросу заказы не найдены.",
    },
    footer: {
      desc: "Мир экологичных и современных игрушек, развивающих воображение, логику и радость детей.",
      b1: "100% Безопасно",
      b2: "Монтессори",
      b3: "Сертифицировано",
      pagesCol: "Страницы",
      custCol: "Покупателям",
      newCol: "Новая коллекция",
      freeGift: "Подарочная упаковка",
      qualityGuarantee: "Гарантия качества",
      getAdvice: "Консультация",
      contactCol: "Контакты",
      goAdmin: "Перейти в Админ Панель",
      controlPanel: "Панель управления",
      rights: "ToyShop. Все права защищены.",
      madeWith: "Создано с любовью для детской радости",
    },
  },
  en: {
    nav: {
      home: "Home",
      catalog: "Catalog",
      about: "About Us",
      delivery: "Delivery",
      contact: "Contact",
      cart: "Cart",
      adminLogin: "Admin Login",
      adminPanel: "Admin Panel",
      logout: "Logout",
      darkMode: "Dark mode",
      lightMode: "Light mode",
    },
    home: {
      pill: "New 2026 Montessori & STEM Collection",
      titleStart: "Every toy brings",
      titleHighlight: "magical childhood",
      titleEnd: "joy",
      desc: "ToyShop is an eco-friendly toy store dedicated to nurturing your child's imagination, creativity, and logical thinking.",
      ctaCatalog: "Explore Catalog",
      ctaAbout: "About Us",
      statToys: "Curated Toys",
      statRating: "Parent Rating",
      statDelivery: "Fast Delivery",
      badgeCertTitle: "Certified Quality",
      badgeCertSub: "Natural wood & cotton",
      badgeFamilyTitle: "5,000+ Happy Families",
      badgeFamilySub: "Across Uzbekistan",
      whyTag: "Why Choose ToyShop?",
      whyTitle: "We select only the best for children",
      f1Title: "Eco-Friendly & Safe",
      f1Desc: "Crafted from natural wood, hypoallergenic cotton, and non-toxic water-based paints.",
      f2Title: "Developmental Design",
      f2Desc: "Montessori and STEM toys designed to boost logic and fine motor skills.",
      f3Title: "Express Delivery",
      f3Desc: "Same-day delivery across Tashkent and 1–2 business days to all regions.",
      f4Title: "Free Gift Wrapping",
      f4Desc: "Every order comes wrapped with festive ribbons and a greeting card for free.",
      topTag: "Top Collection",
      topTitle: "Popular Toys",
      viewAll: "View All",
      inCart: "In Cart",
      addToCart: "Add to Cart",
      details: "Details",
      ctaBannerTitle: "Need help choosing the right gift for your child's age?",
      ctaBannerDesc: "Our specialists offer free guidance based on your child's age and interests.",
      ctaBannerBtn: "Get Free Advice",
      inStock: "In Stock",
      addAndOpenCart: "Add to Cart",
      openCartBtn: "Open Cart",
      pcs: "pcs",
    },
    catalog: {
      badge: "ToyShop Catalog",
      title: "Complete Toy Collection",
      subtitle: "Pick developmental, plush, and eco-friendly toys suited to your child's age and add them to your cart.",
      foundLabel: "products found",
      searchPlaceholder: "Search by toy name or description...",
      sortNewest: "Sort: Newest First",
      sortAsc: "Price: Low to High",
      sortDesc: "Price: High to Low",
      filterAll: "All",
      filterUnder250: "Up to 250,000 UZS",
      filter250to400: "250,000 – 400,000",
      filterOver400: "Over 400,000 UZS",
      resetFilters: "Reset Filters",
      emptyTitle: "No matching toys found",
      emptyDesc: "Try changing your search query or clearing the active filters.",
      showAllBtn: "Show All Toys",
    },
    about: {
      pill: "Our Story",
      titleStart: "Enriching childhood with",
      titleAccent: "care & quality",
      titleEnd: "",
      lead: "Founded in Tashkent in 2020, ToyShop helps parents discover safe, sustainable, and educational toys all in one place.",
      deliveryBtn: "Delivery Terms",
      quote: "“A great toy doesn't give ready-made answers — it inspires children to think, explore, and create.”",
      stat1: "Happy Families",
      stat2: "Years of Experience",
      stat3: "Safety Standard",
      stat4: "Repeat Customers",
      principlesTag: "Our Principles",
      principlesTitle: "What makes ToyShop special?",
      principlesSub: "Every product goes through a three-step safety and developmental quality check.",
      v1Title: "Natural Materials",
      v1Desc: "Sustainably sourced wood and hypoallergenic fabrics with zero harmful chemicals.",
      v2Title: "Learning Through Play",
      v2Desc: "Montessori and engineering kits curated with child educators.",
      v3Title: "Curated With Love",
      v3Desc: "We help build warm childhood memories that last for years.",
      qualityTitle: "Quality & Safety Control",
      qualityDesc: "Parents' peace of mind comes first. All items are certified and inspected before shipping.",
      q1: "Verifying international safety certifications from manufacturers",
      q2: "Inspecting every batch for smooth edges and secure components",
      q3: "Clear age-group labeling and personalized guidance for parents",
      q4: "Eco-friendly packaging and complimentary gift wrapping",
    },
    delivery: {
      pill: "Delivery & Payment",
      title: "Fast and careful delivery to your door",
      subtitle: "We offer convenient delivery across Tashkent and all regions of Uzbekistan so gifts arrive right on time.",
      giftTitle: "Free Gift Wrapping",
      giftSub: "Every order is decorated with a festive ribbon and greeting card.",
      z1Badge: "Most Popular",
      z1Title: "Tashkent City",
      z1Time: "Within 2 – 4 hours",
      z1Price: "25,000 UZS",
      z1Note: "FREE for orders over 300,000 UZS",
      z2Badge: "Nationwide",
      z2Title: "Regional Centers",
      z2Time: "1 – 2 business days",
      z2Price: "35,000 UZS",
      z2Note: "Via trusted courier and postal partners",
      z3Badge: "Instant",
      z3Title: "Store Pickup",
      z3Time: "30 mins after order",
      z3Price: "Free",
      z3Note: "24 Navoi Street, Shaykhontohur, Tashkent",
      timeLabel: "Time:",
      priceLabel: "Fee:",
      howTag: "How It Works",
      howTitle: "Order in 3 easy steps",
      s1Title: "Choose a Toy",
      s1Desc: "Pick an age-appropriate toy from our catalog and place your order via cart or contact form.",
      s2Title: "Inspection & Gift Wrap",
      s2Desc: "Our team inspects the item and wraps it in a festive gift box for free.",
      s3Title: "Doorstep Delivery",
      s3Desc: "Our courier delivers your package carefully at your preferred time.",
      faqTitle: "Frequently Asked Questions",
      faqDesc: "Have questions about delivery schedules, payment methods, or custom orders? Reach out to us.",
      faqBtn: "Ask a Question",
      q1: "What payment methods do you accept?",
      a1: "You can pay upon delivery with cash, Uzcard, Humo bank cards, or via Click and Payme apps.",
      q2: "Do you provide gift wrapping?",
      a2: "Yes! Just let us know it's a gift and we will wrap it with festive paper, ribbon, and a card for free.",
      q3: "Can I exchange or return a toy?",
      a3: "Unopened items in original packaging can be exchanged or returned within 7 days of purchase.",
      q4: "Do you deliver on weekends?",
      a4: "Yes, ToyShop delivers 7 days a week, including Saturdays and Sundays, from 09:00 to 21:00.",
    },
    contact: {
      pill: "Contact & Orders",
      title: "Get in touch with us",
      subtitle: "Need advice picking a toy or ready to place an order? Fill out the form and our manager will call within 10 minutes.",
      c1Title: "Store Address",
      c1L1: "Tashkent, Shaykhontohur District",
      c1L2: "24 Navoi Street (Landmark: Khadra Square)",
      c2Title: "Phone & Telegram",
      c2L1: "+998 (90) 123-45-67",
      c2L2: "Telegram: @toyshop_uz • Fast response",
      c3Title: "Working Hours",
      c3L1: "Monday – Sunday: 09:00 – 21:00",
      c3L2: "Open 7 days a week",
      formTitle: "Send an Order or Inquiry",
      formDesc: "Select a toy you're interested in and we'll confirm availability and delivery time.",
      nameLabel: "Your Name *",
      namePh: "e.g. Dilnoza",
      phoneLabel: "Phone Number *",
      toyLabel: "Which toy did you choose? (optional)",
      toyDefault: "— Select a toy from catalog or ask for advice —",
      msgLabel: "Additional Note or Address",
      msgPh: "Share child's age, gift wrap preference, or delivery address...",
      submitBtn: "Submit Order / Message",
      errName: "Please enter your name.",
      errPhone: "Please enter a valid phone number.",
      thanks: "Thank you",
      generalConsult: "General consultation",
      acceptedText: "— your request has been received. We will contact you shortly at:",
      againBtn: "Send Another Message",
      showroomTitle: "Visit the ToyShop Showroom",
      showroomDesc: "Drop by our store with your child to see and feel the quality of our wooden and plush toys in person.",
      perk1: "Cozy play corner for kids",
      perk2: "Free parking right outside",
      perk3: "Complimentary festive gift wrapping",
    },
    login: {
      title: "Admin Login",
      subtitle: "Enter your username and password to access the ToyShop dashboard",
      loginLabel: "Username",
      loginPh: "Enter username...",
      passLabel: "Password",
      passPh: "Enter password...",
      submit: "Sign In",
      errEmpty: "Please enter both username and password.",
      errWrong: "Invalid username or password! (Login: salom, Password: 0000)",
      hint: "Credentials: Login salom • Password 0000",
    },
    cart: {
      title: "Shopping Cart",
      checkoutTitle: "Checkout Details",
      receiptTitle: "Order Receipt",
      receiptSub: "Successfully placed",
      itemsCount: "items",
      clear: "Clear",
      pickupFree: "Store pickup is completely FREE!",
      regionFee: "Regional delivery: 35,000 UZS",
      tashkentFree: "Congrats! Tashkent delivery is FREE!",
      freeRemainStart: "Add",
      freeRemainEnd: "more for free delivery",
      emptyTitle: "Your cart is currently empty",
      emptyDesc: "Browse our catalog to add eco-friendly and educational toys.",
      goCatalog: "Go to Catalog",
      delMethodLabel: "Choose delivery method:",
      delTashkent: "Tashkent City",
      delTashkentSub: "Free over 300k",
      delRegion: "Regions",
      delRegionSub: "35,000 UZS",
      delPickup: "Pickup",
      delPickupSub: "Free (24 Navoi)",
      giftWrapTitle: "Free Gift Wrapping",
      giftWrapSub: "Festive ribbon & greeting card",
      productsLabel: "Subtotal",
      deliveryLabel: "Delivery:",
      freeWord: "Free",
      giftLabel: "Gift wrapping:",
      totalLabel: "Total:",
      proceedBtn: "Proceed to Checkout",
      backToCart: "Back to Cart",
      fullNameLabel: "Full Name *",
      fullNamePh: "e.g. Malika Karimova",
      phoneLabel: "Phone Number *",
      addressLabel: "Delivery Address *",
      addressPh: "District, street, house & apartment",
      paymentLabel: "Payment Method",
      payCash: "Cash on delivery",
      payCard: "Uzcard / Humo card",
      payApp: "Click / Payme app",
      confirmOrderBtn: "Confirm Order",
      orderAccepted: "Your order has been placed!",
      orderNumLabel: "Order ID:",
      customerLabel: "Customer:",
      telLabel: "Phone:",
      addrLabel: "Address:",
      payTypeLabel: "Payment:",
      giftTypeLabel: "Gift wrap:",
      yesFree: "Yes (Free)",
      noWord: "No",
      continueShopping: "Continue Shopping",
      errName: "Please enter your full name.",
      errPhone: "Please enter a valid phone number.",
      errAddr: "Please enter your delivery address.",
    },
    admin: {
      guardTitle: "Admin Access Required",
      guardDesc: "Please sign in with admin credentials to manage toys and view customer orders.",
      backHome: "Back to Home",
      sessionActive: "Admin session active (salom)",
      title: "ToyShop Management Dashboard",
      subtitle: "Add or edit toys in the catalog and track incoming customer orders.",
      logoutBtn: "Sign Out",
      statProducts: "Total Products",
      statAvg: "Average Price",
      statOrders: "Total Orders",
      statNew: "new",
      statRevenue: "Total Revenue",
      tabProducts: "Toys",
      tabOrders: "Customer Orders",
      editTitle: "Edit Product",
      addTitle: "Add New Toy",
      cancelEdit: "Cancel",
      nameLabel: "Product Name *",
      namePh: "e.g. Wooden Constructor",
      priceLabel: "Price (UZS) *",
      imageLabel: "Product Image (URL or file upload)",
      uploadBtn: "Upload image from device",
      descLabel: "Description *",
      descPh: "Describe material, age group, and key features...",
      saveBtn: "Save Changes",
      addBtn: "Add to Store",
      existingTitle: "Existing Toys",
      searchListPh: "Search toys...",
      editBtn: "Edit",
      deleteBtn: "Delete",
      emptyProducts: "No toys found. Add a new product using the form on the left.",
      filterAll: "All",
      filterNew: "New",
      filterDelivered: "Delivered",
      searchOrdersPh: "Order #, customer name or phone...",
      statusNew: "New Order",
      statusDone: "Delivered",
      markDone: "Mark as Delivered",
      markNew: "Move to New",
      emptyOrders: "No customer orders yet.",
      emptyFilteredOrders: "No orders match your search or filter.",
    },
    footer: {
      desc: "A world of eco-friendly and modern toys designed to spark children's imagination, logic, and joy.",
      b1: "100% Safe Materials",
      b2: "Montessori",
      b3: "Certified",
      pagesCol: "Pages",
      custCol: "Customer Care",
      newCol: "New Collection",
      freeGift: "Free Gift Wrapping",
      qualityGuarantee: "Quality Guarantee",
      getAdvice: "Get Advice",
      contactCol: "Contact Info",
      goAdmin: "Go to Admin Panel",
      controlPanel: "Admin Dashboard",
      rights: "ToyShop. All rights reserved.",
      madeWith: "Crafted with love for children's joy",
    },
  },
  tr: {
    nav: {
      home: "Ana Sayfa",
      catalog: "Katalog",
      about: "Hakkımızda",
      delivery: "Teslimat",
      contact: "İletişim",
      cart: "Sepet",
      adminLogin: "Admin Girişi",
      adminPanel: "Admin Paneli",
      logout: "Çıkış",
      darkMode: "Karanlık mod",
      lightMode: "Aydınlık mod",
    },
    home: {
      pill: "Yeni 2026 Montessori & STEM Koleksiyonu",
      titleStart: "Her oyuncakta",
      titleHighlight: "sihirli çocukluk",
      titleEnd: "sevinci",
      desc: "ToyShop — çocuğunuzun hayal gücünü, yaratıcılığını ve mantıksal düşünme becerilerini geliştiren çevre dostu oyuncak mağazası.",
      ctaCatalog: "Kataloğu İncele",
      ctaAbout: "Hakkımızda",
      statToys: "Seçkin Oyuncak",
      statRating: "Ebeveyn Puanı",
      statDelivery: "Hızlı Teslimat",
      badgeCertTitle: "Sertifikalı Kalite",
      badgeCertSub: "Doğal ahşap ve pamuk",
      badgeFamilyTitle: "5.000+ Mutlu Aile",
      badgeFamilySub: "Tüm Özbekistan genelinde",
      whyTag: "Neden ToyShop?",
      whyTitle: "Çocuklar için en iyisini seçiyoruz",
      f1Title: "Ekolojik ve Güvenli",
      f1Desc: "Doğal ahşap, hipoalerjenik pamuk ve su bazlı zararsız boyalarla üretilmiştir.",
      f2Title: "Geliştirici Tasarım",
      f2Desc: "Montessori ve STEM yaklaşımıyla mantık ve ince motor becerilerini destekler.",
      f3Title: "Hızlı Teslimat",
      f3Desc: "Taşkent içi aynı gün, diğer şehirlere 1–2 iş günü içinde özenle teslim edilir.",
      f4Title: "Ücretsiz Hediye Paketi",
      f4Desc: "Her sipariş şık kurdele ve tebrik kartıyla ücretsiz hazırlanır.",
      topTag: "Popüler Koleksiyon",
      topTitle: "Öne Çıkan Oyuncaklar",
      viewAll: "Tümünü Gör",
      inCart: "Sepette",
      addToCart: "Sepete Ekle",
      details: "Detaylar",
      ctaBannerTitle: "Çocuğunuzun yaşına uygun hediye seçmekte zorlanıyor musunuz?",
      ctaBannerDesc: "Uzmanlarımız çocuğunuzun yaşına ve ilgi alanlarına göre ücretsiz rehberlik sunar.",
      ctaBannerBtn: "Ücretsiz Danışmanlık",
      inStock: "Stokta mevcut",
      addAndOpenCart: "Sepete Ekle",
      openCartBtn: "Sepeti Aç",
      pcs: "adet",
    },
    catalog: {
      badge: "ToyShop Kataloğu",
      title: "Tüm Oyuncak Koleksiyonu",
      subtitle: "Çocuğunuzun yaşına uygun geliştirici, yumuşak ve doğal oyuncakları seçip sepetinize ekleyin.",
      foundLabel: "ürün bulundu",
      searchPlaceholder: "Oyuncak adı veya açıklamaya göre ara...",
      sortNewest: "Sırala: En Yeniler",
      sortAsc: "Fiyat: Düşükten Yükseğe",
      sortDesc: "Fiyat: Yüksekten Düşüğe",
      filterAll: "Tümü",
      filterUnder250: "250.000 UZS'ye kadar",
      filter250to400: "250.000 – 400.000",
      filterOver400: "400.000 üzeri",
      resetFilters: "Filtreleri Temizle",
      emptyTitle: "Uygun oyuncak bulunamadı",
      emptyDesc: "Arama kelimesini değiştirmeyi veya filtreleri temizlemeyi deneyin.",
      showAllBtn: "Tüm Oyuncakları Göster",
    },
    about: {
      pill: "ToyShop Hikayesi",
      titleStart: "Çocukluğu",
      titleAccent: "sevgi ve kaliteyle",
      titleEnd: "zenginleştiriyoruz",
      lead: "ToyShop, ebeveynlerin çocukları için güvenli, ekolojik ve eğitici oyuncakları tek çatı altında bulabilmesi amacıyla 2020 yılında Taşkent'te kuruldu.",
      deliveryBtn: "Teslimat Koşulları",
      quote: "“İyi bir oyuncak hazır cevap vermez — çocuğu düşünmeye, keşfetmeye ve üretmeye teşvik eder.”",
      stat1: "Mutlu Aile",
      stat2: "Sektör Deneyimi",
      stat3: "Güvenlik Standardı",
      stat4: "Tekrar Alışveriş Oranı",
      principlesTag: "İlkelerimiz",
      principlesTitle: "ToyShop'u farklı kılan nedir?",
      principlesSub: "Mağazamızdaki her ürün üç aşamalı güvenlik ve gelişim kontrolünden geçer.",
      v1Title: "Doğal Hammaddeler",
      v1Desc: "Zararlı kimyasallar içermeyen ahşap ve hipoalerjenik kumaşlardan üretilir.",
      v2Title: "Oyunla Gelişim",
      v2Desc: "Eğitimciler tarafından önerilen Montessori ve mühendislik setleri.",
      v3Title: "Sevgiyle Seçilmiş",
      v3Desc: "Yıllarca hatırlanacak sıcak çocukluk anıları oluşturmanıza yardımcı oluyoruz.",
      qualityTitle: "Kalite ve Güvenlik Kontrolü",
      qualityDesc: "Ebeveynlerin iç huzuru bizim için ilk sıradadır. Tüm ürünlerimiz sertifikalıdır.",
      q1: "Üretici firmaların uluslararası kalite sertifikalarının kontrolü",
      q2: "Her partinin keskin kenar ve parça güvenliği açısından incelenmesi",
      q3: "Yaş gruplarının net belirtilmesi ve ebeveyn danışmanlığı",
      q4: "Ekolojik kutu ve ücretsiz hediye paketi hazırlığı",
    },
    delivery: {
      pill: "Teslimat ve Ödeme",
      title: "Siparişinizi hızlı ve özenle teslim ediyoruz",
      subtitle: "Taşkent ve tüm Özbekistan şehirlerine hızlı ve güvenli teslimat sunuyoruz.",
      giftTitle: "Ücretsiz Hediye Paketi",
      giftSub: "Her sipariş şık kurdele ve tebrik kartıyla süslenir.",
      z1Badge: "En Popüler",
      z1Title: "Taşkent Şehir İçi",
      z1Time: "2 – 4 saat içinde",
      z1Price: "25.000 UZS",
      z1Note: "300.000 UZS üzeri siparişlerde ÜCRETSİZ",
      z2Badge: "Tüm Ülke",
      z2Title: "İl Merkezlerine",
      z2Time: "1 – 2 iş günü",
      z2Price: "35.000 UZS",
      z2Note: "Güvenilir kurye ve kargo hizmetiyle",
      z3Badge: "Hızlı",
      z3Title: "Mağazadan Teslim",
      z3Time: "Siparişten 30 dk sonra",
      z3Price: "Ücretsiz",
      z3Note: "Şayhantahur ilçesi, Navoi Caddesi No:24",
      timeLabel: "Süre:",
      priceLabel: "Ücret:",
      howTag: "Nasıl Çalışır?",
      howTitle: "3 kolay adımda alışveriş",
      s1Title: "Oyuncak Seçimi",
      s1Desc: "Katalogdan uygun oyuncağı seçin ve sepet veya iletişim formuyla sipariş verin.",
      s2Title: "Kontrol ve Paketleme",
      s2Desc: "Ekibimiz ürünü kontrol eder ve ücretsiz hediye kutusunda hazırlar.",
      s3Title: "Kapıya Teslimat",
      s3Desc: "Kuryemiz paketinizi belirlenen saatte özenle teslim eder.",
      faqTitle: "Sıkça Sorulan Sorular",
      faqDesc: "Teslimat veya ödeme yöntemleri hakkında sorularınız varsa bize ulaşın.",
      faqBtn: "Soru Sor",
      q1: "Ödemeyi hangi yöntemlerle yapabilirim?",
      a1: "Teslimatta nakit, Uzcard, Humo kartları veya Click ve Payme uygulamalarıyla ödeyebilirsiniz.",
      q2: "Hediye paketi yapıyor musunuz?",
      a2: "Evet! Sipariş sırasında hediye olduğunu belirtmeniz yeterli; ücretsiz paketliyoruz.",
      q3: "Oyuncağı değiştirebilir veya iade edebilir miyim?",
      a3: "Ambalajı açılmamış ürünleri 7 gün içinde değiştirebilir veya iade edebilirsiniz.",
      q4: "Hafta sonları teslimat yapılıyor mu?",
      a4: "Evet, ToyShop haftanın 7 günü 09:00 – 21:00 saatleri arasında hizmet verir.",
    },
    contact: {
      pill: "İletişim ve Sipariş",
      title: "Bizimle iletişime geçin",
      subtitle: "Oyuncak seçimi için danışmanlık mı lazım? Formu doldurun, yöneticimiz 10 dakika içinde sizi arasın.",
      c1Title: "Mağaza Adresi",
      c1L1: "Taşkent, Şayhantahur İlçesi",
      c1L2: "Navoi Caddesi No: 24 (Hadra Meydanı yakını)",
      c2Title: "Telefon ve Telegram",
      c2L1: "+998 (90) 123-45-67",
      c2L2: "Telegram: @toyshop_uz • Hızlı yanıt",
      c3Title: "Çalışma Saatleri",
      c3L1: "Pazartesi – Pazar: 09:00 – 21:00",
      c3L2: "Haftanın her günü açığız",
      formTitle: "Sipariş veya Mesaj Gönder",
      formDesc: "İlgilendiğiniz oyuncağı seçin, stok ve teslimat bilgisini hemen paylaşalım.",
      nameLabel: "Adınız *",
      namePh: "Örn: Dilnoza",
      phoneLabel: "Telefon Numaranız *",
      toyLabel: "Hangi oyuncağı seçtiniz? (isteğe bağlı)",
      toyDefault: "— Katalogdan oyuncak seçin veya danışın —",
      msgLabel: "Notunuz veya Teslimat Adresi",
      msgPh: "Çocuğun yaşı, hediye paketi veya adres bilgisi yazabilirsiniz...",
      submitBtn: "Sipariş / Mesaj Gönder",
      errName: "Lütfen adınızı girin.",
      errPhone: "Lütfen geçerli bir telefon numarası girin.",
      thanks: "Teşekkürler",
      generalConsult: "Genel danışmanlık",
      acceptedText: "talebiniz alındı. En kısa sürede şu numaradan ulaşacağız:",
      againBtn: "Yeni Mesaj Gönder",
      showroomTitle: "ToyShop Showroom'u Ziyaret Edin",
      showroomDesc: "Mağazamızda çocuğunuzla birlikte tüm ahşap ve peluş oyuncakların kalitesini yakından inceleyebilirsiniz.",
      perk1: "Çocuklar için oyun köşesi mevcuttur",
      perk2: "Mağaza önünde ücretsiz otopark",
      perk3: "Ücretsiz hediye paketleme hizmeti",
    },
    login: {
      title: "Admin Girişi",
      subtitle: "ToyShop yönetim paneline erişmek için kullanıcı adı ve şifrenizi girin",
      loginLabel: "Kullanıcı Adı",
      loginPh: "Kullanıcı adını girin...",
      passLabel: "Şifre",
      passPh: "Şifreyi girin...",
      submit: "Giriş Yap",
      errEmpty: "Lütfen kullanıcı adı ve şifreyi girin.",
      errWrong: "Hatalı kullanıcı adı veya şifre! (Giriş: salom, Şifre: 0000)",
      hint: "Giriş bilgileri: Kullanıcı salom • Şifre 0000",
    },
    cart: {
      title: "Alışveriş Sepeti",
      checkoutTitle: "Sipariş Bilgileri",
      receiptTitle: "Sipariş Fişi",
      receiptSub: "Başarıyla oluşturuldu",
      itemsCount: "adet ürün",
      clear: "Temizle",
      pickupFree: "Mağazadan teslim alma tamamen ÜCRETSİZ!",
      regionFee: "İl merkezlerine teslimat: 35.000 UZS",
      tashkentFree: "Tebrikler! Taşkent içi teslimat ÜCRETSİZ!",
      freeRemainStart: "Ücretsiz teslimat için",
      freeRemainEnd: "kaldı",
      emptyTitle: "Sepetiniz şu an boş",
      emptyDesc: "Kataloğumuzdaki eğitici ve ekolojik oyuncakları inceleyin.",
      goCatalog: "Kataloğa Git",
      delMethodLabel: "Teslimat yöntemini seçin:",
      delTashkent: "Taşkent İçi",
      delTashkentSub: "300 bin üzeri ücretsiz",
      delRegion: "Diğer İller",
      delRegionSub: "35.000 UZS",
      delPickup: "Mağazadan Al",
      delPickupSub: "Ücretsiz (Navoi 24)",
      giftWrapTitle: "Ücretsiz Hediye Paketi",
      giftWrapSub: "Şık kurdele ve tebrik kartı",
      productsLabel: "Ürünler",
      deliveryLabel: "Teslimat:",
      freeWord: "Ücretsiz",
      giftLabel: "Hediye paketi:",
      totalLabel: "Toplam Tutar:",
      proceedBtn: "Siparişi Tamamla",
      backToCart: "Sepete Dön",
      fullNameLabel: "Ad ve Soyad *",
      fullNamePh: "Örn: Malika Karimova",
      phoneLabel: "Telefon Numarası *",
      addressLabel: "Teslimat Adresi *",
      addressPh: "İlçe, sokak, bina ve daire no",
      paymentLabel: "Ödeme Yöntemi",
      payCash: "Kapıda nakit ödeme",
      payCard: "Uzcard / Humo kart ile",
      payApp: "Click / Payme uygulaması",
      confirmOrderBtn: "Siparişi Onayla",
      orderAccepted: "Siparişiniz alındı!",
      orderNumLabel: "Sipariş No:",
      customerLabel: "Müşteri:",
      telLabel: "Telefon:",
      addrLabel: "Adres:",
      payTypeLabel: "Ödeme:",
      giftTypeLabel: "Hediye paketi:",
      yesFree: "Evet (Ücretsiz)",
      noWord: "Hayır",
      continueShopping: "Alışverişe Devam Et",
      errName: "Lütfen ad ve soyadınızı girin.",
      errPhone: "Lütfen telefon numaranızı girin.",
      errAddr: "Lütfen teslimat adresini girin.",
    },
    admin: {
      guardTitle: "Admin Yetkisi Gerekli",
      guardDesc: "Ürünleri yönetmek ve müşteri siparişlerini görmek için lütfen admin girişi yapın.",
      backHome: "Ana Sayfaya Dön",
      sessionActive: "Admin oturumu aktif (salom)",
      title: "ToyShop Yönetim Paneli",
      subtitle: "Katalogdaki oyuncakları düzenleyin ve müşteri siparişlerini takip edin.",
      logoutBtn: "Çıkış Yap",
      statProducts: "Toplam Ürün",
      statAvg: "Ortalama Fiyat",
      statOrders: "Toplam Sipariş",
      statNew: "yeni",
      statRevenue: "Toplam Gelir",
      tabProducts: "Oyuncaklar",
      tabOrders: "Müşteri Siparişleri",
      editTitle: "Ürünü Düzenle",
      addTitle: "Yeni Oyuncak Ekle",
      cancelEdit: "İptal",
      nameLabel: "Ürün Adı *",
      namePh: "Örn: Ahşap Yapı Seti",
      priceLabel: "Fiyat (UZS) *",
      imageLabel: "Ürün Görseli (URL veya dosya yükle)",
      uploadBtn: "Bilgisayardan görsel yükle",
      descLabel: "Ürün Açıklaması *",
      descPh: "Malzeme, yaş grubu ve özellikleri yazın...",
      saveBtn: "Değişiklikleri Kaydet",
      addBtn: "Mağazaya Ekle",
      existingTitle: "Mevcut Oyuncaklar",
      searchListPh: "Listede ara...",
      editBtn: "Düzenle",
      deleteBtn: "Sil",
      emptyProducts: "Oyuncak bulunamadı. Soldaki formu kullanarak yeni ürün ekleyin.",
      filterAll: "Tümü",
      filterNew: "Yeni",
      filterDelivered: "Teslim Edildi",
      searchOrdersPh: "Sipariş #, müşteri adı veya telefon...",
      statusNew: "Yeni Sipariş",
      statusDone: "Teslim Edildi",
      markDone: "Teslim Edildi İşaretle",
      markNew: "Yeniye Döndür",
      emptyOrders: "Henüz müşteri siparişi bulunmuyor.",
      emptyFilteredOrders: "Aramanıza uygun sipariş bulunamadı.",
    },
    footer: {
      desc: "Çocukların hayal gücünü, mantığını ve neşesini geliştiren çevre dostu modern oyuncaklar dünyası.",
      b1: "%100 Güvenli Malzeme",
      b2: "Montessori",
      b3: "Sertifikalı",
      pagesCol: "Sayfalar",
      custCol: "Müşteri Hizmetleri",
      newCol: "Yeni Koleksiyon",
      freeGift: "Ücretsiz Hediye Paketi",
      qualityGuarantee: "Kalite Garantisi",
      getAdvice: "Danışmanlık Al",
      contactCol: "İletişim Bilgileri",
      goAdmin: "Admin Paneline Git",
      controlPanel: "Yönetim Paneli",
      rights: "ToyShop. Tüm hakları saklıdır.",
      madeWith: "Çocukların mutluluğu için sevgiyle tasarlandı",
    },
  },
  ko: {
    nav: {
      home: "홈",
      catalog: "카탈로그",
      about: "브랜드 소개",
      delivery: "배송 안내",
      contact: "문의하기",
      cart: "장바구니",
      adminLogin: "관리자 로그인",
      adminPanel: "관리자 패널",
      logout: "로그아웃",
      darkMode: "다크 모드",
      lightMode: "라이트 모드",
    },
    home: {
      pill: "2026 신규 몬테소리 & STEM 컬렉션",
      titleStart: "모든 장난감에 담긴",
      titleHighlight: "마법 같은 어린 시절",
      titleEnd: "의 기쁨",
      desc: "ToyShop은 아이의 상상력, 창의성, 논리적 사고력을 키워주는 친환경 프리미엄 장난감 스토어입니다.",
      ctaCatalog: "카탈로그 보기",
      ctaAbout: "브랜드 소개",
      statToys: "엄선된 장난감",
      statRating: "부모님 평점",
      statDelivery: "빠른 배송",
      badgeCertTitle: "인증된 안전 품질",
      badgeCertSub: "천연 원목 & 순면 소재",
      badgeFamilyTitle: "5,000+ 행복한 가족",
      badgeFamilySub: "우즈베키스탄 전역 배송",
      whyTag: "왜 ToyShop인가요?",
      whyTitle: "아이들을 위한 최고의 선택",
      f1Title: "친환경 안전 소재",
      f1Desc: "천연 원목과 저자극성 순면, 무독성 수성 페인트로 안전하게 제작되었습니다.",
      f2Title: "발달 중심 디자인",
      f2Desc: "몬테소리 및 STEM 교육 원리를 반영해 논리력과 소근육 발달을 돕습니다.",
      f3Title: "신속한 배송",
      f3Desc: "타슈켄트 당일 배송, 지방 주요 도시는 영업일 기준 1~2일 내 안전하게 도착합니다.",
      f4Title: "무료 선물 포장",
      f4Desc: "모든 주문 상품은 고급 리본과 축하 카드로 무료 포장해 드립니다.",
      topTag: "인기 컬렉션",
      topTitle: "베스트 장난감",
      viewAll: "전체 보기",
      inCart: "장바구니 담김",
      addToCart: "장바구니",
      details: "상세보기",
      ctaBannerTitle: "아이 연령에 맞는 선물 선택이 고민되시나요?",
      ctaBannerDesc: "전문 상담원이 아이의 연령과 흥미에 딱 맞는 교구를 무료로 추천해 드립니다.",
      ctaBannerBtn: "무료 상담 받기",
      inStock: "재고 있음",
      addAndOpenCart: "장바구니에 담기",
      openCartBtn: "장바구니 열기",
      pcs: "개",
    },
    catalog: {
      badge: "ToyShop 카탈로그",
      title: "전체 장난감 컬렉션",
      subtitle: "아이의 연령과 취향에 맞는 친환경 원목·애착 인형 및 교구를 장바구니에 담아보세요.",
      foundLabel: "개 상품 검색됨",
      searchPlaceholder: "장난감 이름 또는 설명 검색...",
      sortNewest: "정렬: 최신순",
      sortAsc: "가격: 낮은순",
      sortDesc: "가격: 높은순",
      filterAll: "전체",
      filterUnder250: "250,000 UZS 이하",
      filter250to400: "250,000 – 400,000",
      filterOver400: "400,000 UZS 초과",
      resetFilters: "필터 초기화",
      emptyTitle: "일치하는 장난감이 없습니다",
      emptyDesc: "검색어를 변경하거나 적용된 필터를 초기화해 보세요.",
      showAllBtn: "전체 장난감 보기",
    },
    about: {
      pill: "ToyShop 스토리",
      titleStart: "사랑과 품질로",
      titleAccent: "어린 시절을",
      titleEnd: "더 풍요롭게",
      lead: "ToyShop은 2020년 타슈켄트에서 부모님들이 안전하고 교육적인 친환경 장난감을 한곳에서 만날 수 있도록 설립되었습니다.",
      deliveryBtn: "배송 안내 보기",
      quote: "“좋은 장난감은 정해진 답을 주지 않습니다. 아이가 스스로 생각하고 탐구하며 창조하도록 이끕니다.”",
      stat1: "만족한 가족",
      stat2: "시장 경험",
      stat3: "국제 안전 기준",
      stat4: "재구매율",
      principlesTag: "핵심 원칙",
      principlesTitle: "ToyShop만의 특별함",
      principlesSub: "모든 제품은 3단계 안전성 및 교육적 가치 검증을 거쳐 선보입니다.",
      v1Title: "천연 친환경 원료",
      v1Desc: "유해 화학물질 없는 천연 원목과 저자극성 패브릭만을 사용합니다.",
      v2Title: "놀이를 통한 성장",
      v2Desc: "아동 교육 전문가가 추천하는 몬테소리 및 엔지니어링 교구 세트.",
      v3Title: "정성으로 엄선한 컬렉션",
      v3Desc: "오랫동안 기억될 따뜻한 어린 시절의 추억을 함께 만들어 갑니다.",
      qualityTitle: "품질 및 안전 관리 시스템",
      qualityDesc: "부모님의 안심이 최우선입니다. 모든 상품은 인증 및 검수 후 출고됩니다.",
      q1: "제조사의 국제 안전 품질 인증서 철저 검증",
      q2: "모서리 마감 및 부품 안전성 전수 검수",
      q3: "연령별 권장 기준 명확 표기 및 맞춤 상담",
      q4: "친환경 박스와 무료 선물 포장 서비스",
    },
    delivery: {
      pill: "배송 및 결제 안내",
      title: "주문하신 상품을 빠르고 안전하게 배송해 드립니다",
      subtitle: "타슈켄트 시내 및 우즈베키스탄 전 지역으로 신속하고 편리한 배송 서비스를 운영합니다.",
      giftTitle: "무료 선물 포장 서비스",
      giftSub: "모든 주문 건에 리본과 축하 카드를 무료로 동봉해 드립니다.",
      z1Badge: "가장 인기",
      z1Title: "타슈켄트 시내 배송",
      z1Time: "2 – 4시간 이내",
      z1Price: "25,000 UZS",
      z1Note: "300,000 UZS 이상 주문 시 무료 배송",
      z2Badge: "전국 배송",
      z2Title: "지방 주요 도시",
      z2Time: "영업일 기준 1 – 2일",
      z2Price: "35,000 UZS",
      z2Note: "안전한 전문 택배 및 우편 배송",
      z3Badge: "즉시 수령",
      z3Title: "매장 직접 픽업",
      z3Time: "주문 후 30분 뒤 가능",
      z3Price: "무료",
      z3Note: "타슈켄트 샤이혼토후르구 나보이로 24",
      timeLabel: "소요 시간:",
      priceLabel: "배송비:",
      howTag: "이용 방법",
      howTitle: "간편한 3단계 주문",
      s1Title: "장난감 선택",
      s1Desc: "카탈로그에서 연령에 맞는 장난감을 고르고 장바구니 또는 문의 폼으로 주문합니다.",
      s2Title: "검수 및 선물 포장",
      s2Desc: "전문가가 제품 상태를 확인한 후 무료 선물 상자에 정성껏 포장합니다.",
      s3Title: "문 앞까지 안전 배송",
      s3Desc: "원하시는 시간에 맞춰 기사가 안전하게 전달해 드립니다.",
      faqTitle: "자주 묻는 질문",
      faqDesc: "배송 일정이나 결제 수단에 대해 궁금한 점이 있으시면 언제든 문의해 주세요.",
      faqBtn: "질문 남기기",
      q1: "어떤 결제 수단을 이용할 수 있나요?",
      a1: "수령 시 현금 결제, Uzcard/Humo 카드 결제, Click 및 Payme 앱 결제를 모두 지원합니다.",
      q2: "선물 포장이 가능한가요?",
      a2: "네! 주문 시 선물용임을 표시해 주시면 포장지와 리본, 카드를 무료로 준비해 드립니다.",
      q3: "교환이나 반품이 가능한가요?",
      a3: "포장이 훼손되지 않은 상품은 구매일로부터 7일 이내에 교환 및 반품이 가능합니다.",
      q4: "주말에도 배송이 운영되나요?",
      a4: "네, ToyShop 배송팀은 주말 포함 매일 09:00부터 21:00까지 정상 운영됩니다.",
    },
    contact: {
      pill: "문의 및 주문",
      title: "언제든 문의해 주세요",
      subtitle: "장난감 선택 상담이나 빠른 주문을 원하시면 아래 양식을 작성해 주세요. 담당자가 10분 이내에 연락드립니다.",
      c1Title: "매장 위치",
      c1L1: "타슈켄트 샤이혼토후르구",
      c1L2: "나보이로 24 (하드라 광장 인근)",
      c2Title: "전화 및 텔레그램",
      c2L1: "+998 (90) 123-45-67",
      c2L2: "Telegram: @toyshop_uz • 빠른 응답",
      c3Title: "영업 시간",
      c3L1: "월요일 – 일요일: 09:00 – 21:00",
      c3L2: "연중무휴 운영",
      formTitle: "주문 및 상담 신청",
      formDesc: "관심 있는 장난감을 선택하시면 재고 여부와 배송 시간을 안내해 드립니다.",
      nameLabel: "성함 *",
      namePh: "예: 딜노자",
      phoneLabel: "연락처 *",
      toyLabel: "선택하신 장난감 (선택 사항)",
      toyDefault: "— 카탈로그에서 장난감을 선택하거나 상담 요청 —",
      msgLabel: "추가 메모 또는 배송지",
      msgPh: "아이 연령, 선물 포장 요청 또는 배송 주소를 입력해 주세요...",
      submitBtn: "주문 / 문의 보내기",
      errName: "성함을 입력해 주세요.",
      errPhone: "올바른 전화번호를 입력해 주세요.",
      thanks: "감사합니다",
      generalConsult: "일반 상담",
      acceptedText: "문의가 정상 접수되었습니다. 곧 다음 번호로 연락드리겠습니다:",
      againBtn: "새 메시지 보내기",
      showroomTitle: "ToyShop 쇼룸 방문 안내",
      showroomDesc: "매장에 아이와 함께 방문하시면 모든 원목 교구와 애착 인형의 품질을 직접 확인하실 수 있습니다.",
      perk1: "아이들을 위한 아늑한 놀이 공간",
      perk2: "매장 앞 무료 주차 가능",
      perk3: "무료 선물 포장 서비스 제공",
    },
    login: {
      title: "관리자 로그인",
      subtitle: "ToyShop 관리 패널에 접속하려면 아이디와 비밀번호를 입력하세요",
      loginLabel: "아이디",
      loginPh: "아이디 입력...",
      passLabel: "비밀번호",
      passPh: "비밀번호 입력...",
      submit: "로그인",
      errEmpty: "아이디와 비밀번호를 모두 입력해 주세요.",
      errWrong: "아이디 또는 비밀번호가 올바르지 않습니다! (아이디: salom, 비밀번호: 0000)",
      hint: "로그인 정보: 아이디 salom • 비밀번호 0000",
    },
    cart: {
      title: "장바구니",
      checkoutTitle: "주문서 작성",
      receiptTitle: "주문 영수증",
      receiptSub: "주문이 완료되었습니다",
      itemsCount: "개 상품",
      clear: "비우기",
      pickupFree: "매장 직접 픽업은 전액 무료입니다!",
      regionFee: "지방 배송비: 35,000 UZS",
      tashkentFree: "축하합니다! 타슈켄트 무료 배송 대상입니다!",
      freeRemainStart: "무료 배송까지",
      freeRemainEnd: "남았습니다",
      emptyTitle: "장바구니가 비어 있습니다",
      emptyDesc: "카탈로그에서 아이를 위한 친환경 교육용 장난감을 담아보세요.",
      goCatalog: "카탈로그로 이동",
      delMethodLabel: "배송 방법 선택:",
      delTashkent: "타슈켄트 시내",
      delTashkentSub: "30만 이상 무료",
      delRegion: "지방 도시",
      delRegionSub: "35,000 UZS",
      delPickup: "매장 픽업",
      delPickupSub: "무료 (나보이로 24)",
      giftWrapTitle: "무료 선물 포장",
      giftWrapSub: "리본 및 축하 카드 포함",
      productsLabel: "상품 금액",
      deliveryLabel: "배송비:",
      freeWord: "무료",
      giftLabel: "선물 포장:",
      totalLabel: "총 결제 금액:",
      proceedBtn: "주문하기",
      backToCart: "장바구니로 돌아가기",
      fullNameLabel: "수령인 성함 *",
      fullNamePh: "예: 말리카 카리모바",
      phoneLabel: "전화번호 *",
      addressLabel: "배송 주소 *",
      addressPh: "구, 도로명, 건물 및 호수 입력",
      paymentLabel: "결제 수단",
      payCash: "수령 시 현금 결제",
      payCard: "Uzcard / Humo 카드",
      payApp: "Click / Payme 앱 결제",
      confirmOrderBtn: "주문 확정하기",
      orderAccepted: "주문이 접수되었습니다!",
      orderNumLabel: "주문 번호:",
      customerLabel: "주문자:",
      telLabel: "연락처:",
      addrLabel: "주소:",
      payTypeLabel: "결제 수단:",
      giftTypeLabel: "선물 포장:",
      yesFree: "예 (무료)",
      noWord: "아니요",
      continueShopping: "쇼핑 계속하기",
      errName: "성함을 입력해 주세요.",
      errPhone: "전화번호를 입력해 주세요.",
      errAddr: "배송 주소를 입력해 주세요.",
    },
    admin: {
      guardTitle: "관리자 권한이 필요합니다",
      guardDesc: "상품 관리 및 고객 주문 내역을 확인하려면 관리자 계정으로 로그인해 주세요.",
      backHome: "홈으로 이동",
      sessionActive: "관리자 세션 활성 (salom)",
      title: "ToyShop 관리자 대시보드",
      subtitle: "카탈로그 장난감을 등록·수정하고 고객 주문 현황을 관리하세요.",
      logoutBtn: "로그아웃",
      statProducts: "전체 상품",
      statAvg: "평균 가격",
      statOrders: "전체 주문",
      statNew: "신규",
      statRevenue: "총 매출액",
      tabProducts: "장난감 관리",
      tabOrders: "고객 주문 내역",
      editTitle: "상품 수정",
      addTitle: "새 장난감 등록",
      cancelEdit: "취소",
      nameLabel: "상품명 *",
      namePh: "예: 원목 블록 세트",
      priceLabel: "가격 (UZS) *",
      imageLabel: "상품 이미지 (URL 또는 파일 업로드)",
      uploadBtn: "기기에서 이미지 업로드",
      descLabel: "상품 설명 *",
      descPh: "소재, 권장 연령 및 특징을 입력하세요...",
      saveBtn: "변경사항 저장",
      addBtn: "스토어에 추가",
      existingTitle: "등록된 장난감",
      searchListPh: "목록에서 검색...",
      editBtn: "수정",
      deleteBtn: "삭제",
      emptyProducts: "등록된 장난감이 없습니다. 왼쪽 양식에서 새 상품을 추가하세요.",
      filterAll: "전체",
      filterNew: "신규",
      filterDelivered: "배송 완료",
      searchOrdersPh: "주문번호, 고객명 또는 연락처...",
      statusNew: "신규 주문",
      statusDone: "배송 완료",
      markDone: "배송 완료로 표시",
      markNew: "신규로 되돌리기",
      emptyOrders: "아직 접수된 고객 주문이 없습니다.",
      emptyFilteredOrders: "검색 조건에 일치하는 주문이 없습니다.",
    },
    footer: {
      desc: "아이들의 상상력과 논리력, 기쁨을 키워주는 친환경 모던 장난감의 세계.",
      b1: "100% 안전 소재",
      b2: "몬테소리",
      b3: "품질 인증",
      pagesCol: "페이지",
      custCol: "고객 지원",
      newCol: "신규 컬렉션",
      freeGift: "무료 선물 포장",
      qualityGuarantee: "품질 보증",
      getAdvice: "맞춤 상담",
      contactCol: "연락처 정보",
      goAdmin: "관리자 패널로 이동",
      controlPanel: "관리자 대시보드",
      rights: "ToyShop. All rights reserved.",
      madeWith: "아이들의 행복을 위해 정성껏 제작되었습니다",
    },
  },
};

const STORAGE_KEYS = {
  TOYS: "toyshop_products_v1",
  ADMIN: "toyshop_is_admin_v1",
  CART: "toyshop_cart_v1",
  ORDERS: "toyshop_orders_v1",
  THEME: "toyshop_theme_v1",
  LANG: "toyshop_lang_v1",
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

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANG);
      return ["uz", "ru", "en", "tr", "ko"].includes(saved) ? saved : "uz";
    } catch {
      return "uz";
    }
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState("tashkent");
  const [giftWrap, setGiftWrap] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {}
    document.documentElement.setAttribute("data-theme", theme);
    document.body.classList.toggle("ts-dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
    } catch {}
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TOYS, JSON.stringify(toys));
    } catch {}
  }, [toys]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN, String(isAdmin));
    } catch {}
  }, [isAdmin]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Tarjima funksiyasi: t("nav.home")
  const t = (path) => {
    const keys = path.split(".");
    let current = TRANSLATIONS[lang] || TRANSLATIONS.uz;
    for (const k of keys) {
      if (current && Object.prototype.hasOwnProperty.call(current, k)) {
        current = current[k];
      } else {
        let fallback = TRANSLATIONS.uz;
        for (const fk of keys) {
          fallback = fallback?.[fk];
        }
        return fallback ?? path;
      }
    }
    return current;
  };

  // Boshlang'ich o'yinchoqlarni tanlangan tilga mos ko'rsatish
  const getLocalizedToy = (toy) => {
    if (!toy) return toy;
    if (lang !== "uz" && toy.i18n && toy.i18n[lang]) {
      return {
        ...toy,
        name: toy.i18n[lang].name || toy.name,
        description: toy.i18n[lang].description || toy.description,
      };
    }
    return toy;
  };

  // Narxni tanlangan tilga mos formatlash
  const formatPrice = (price) => {
    const num = Number(price || 0);
    if (lang === "uz") {
      return new Intl.NumberFormat("uz-UZ").format(num) + " so‘m";
    }
    if (lang === "ru") {
      return new Intl.NumberFormat("ru-RU").format(num) + " сум";
    }
    return new Intl.NumberFormat("en-US").format(num) + " UZS";
  };

  const showToast = (message, type = "success") => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  const loginAdmin = (username, password) => {
    if (username.trim().toLowerCase() === "salom" && password === "0000") {
      setIsAdmin(true);
      setIsLoginModalOpen(false);
      showToast("Admin panelga muvaffaqiyatli kirdingiz!", "success");
      return { success: true };
    }
    return {
      success: false,
      message: t("login.errWrong"),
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
    showToast(`"${toyItem.name}" +`, "success");
  };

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
              i18n: undefined,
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

    showToast("OK!", "success");
  };

  const deleteToy = (id) => {
    const target = toys.find((tItem) => tItem.id === id);
    setToys((prev) => prev.filter((toy) => toy.id !== id));
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast(target ? `"${target.name}"` : "OK", "info");
  };

  const addToCart = (toy, quantity = 1) => {
    if (!toy) return;
    const localized = getLocalizedToy(toy);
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
          name: localized.name,
          price: Number(toy.price),
          image: toy.image,
          quantity,
        },
      ];
    });
    showToast(`"${localized.name}" +`, "success");
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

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
    };
  }, [cart, deliveryMethod]);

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
        address: customerInfo.address?.trim() || t("cart.delPickup"),
        paymentMethod: customerInfo.paymentMethod || t("cart.payCash"),
      },
      createdAt: new Date().toLocaleString("uz-UZ"),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    showToast(`#${newOrder.orderNumber}`, "success");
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
        theme,
        toggleTheme,
        lang,
        setLang,
        t,
        getLocalizedToy,
        formatPrice,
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