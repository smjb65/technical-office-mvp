export interface StaticUser {
  username: string;
  password: string;
  fullName: string;
  role: string;
  department: string;
  badgeColor: string;
}

export const STATIC_USERS: StaticUser[] = [
  {
    username: "ceo",
    password: "123",
    fullName: "مهندس مدیرعامل",
    role: "مدیریت ارشد",
    department: "هیئت مدیره",
    badgeColor: "from-sky-500 to-indigo-600",
  },
  {
    username: "tech",
    password: "123",
    fullName: "سرپرست دفتر فنی",
    role: "مدیر دفتر فنی و مهندسی",
    department: "دفتر فنی معدن و کارخانه",
    badgeColor: "from-emerald-500 to-teal-600",
  },
  {
    username: "qc",
    password: "123",
    fullName: "ناظر کنترل کیفیت",
    role: "مسئول آزمایشگاه و باسکول",
    department: "آژند همت توس",
    badgeColor: "from-amber-500 to-orange-600",
  },
  {
    username: "guest",
    password: "123",
    fullName: "کاربر نمایشی (MVP)",
    role: "مشاهده‌گر مهمان",
    department: "دسترسی نمایشی",
    badgeColor: "from-violet-500 to-purple-600",
  },
];

export const REPORT_META = {
  brandName: "سامانه پایش دفتر فنی",
  brandEn: "TECHNICAL OFFICE MES",
  subtitle: "پایش یکپارچه معدن، خطوط فرآوری و کارخانه کنسانتره",
  reportDate: "۱۴۰۵/۰۹/۰۵",
  periodLabel: "فروردین تا ۵ آذر ۱۴۰۵",
  annualConcentratePlan: 2311000,
  monthlyConcentratePlan: 290000,
  totalWeighbridgeTickets: 2184,
  totalWeighbridgeTons: 48220.4,
  totalContractors: 95,
  totalActiveDevices: 132,
};

// ساختار منوی استاتیک (الهام‌گرفته از گروه‌بندی منوی دنا صنعت)
export interface StaticMenuGroup {
  id: string;
  title: string;
  items: {
    id: string;
    href: string;
    label: string;
    badge?: string;
    iconName: "wallboard" | "factory" | "processing" | "weighbridge" | "lab";
  }[];
}

export const STATIC_MENU_GROUPS: StaticMenuGroup[] = [
  {
    id: "executive",
    title: "اتاق فرمان و پایش کلان",
    items: [
      {
        id: "ceo-wallboard",
        href: "/dashboard",
        label: "اتاق فرمان مدیرعامل",
        badge: "زنده",
        iconName: "wallboard",
      },
    ],
  },
  {
    id: "production",
    title: "تولید و فرآوری کارخانه",
    items: [
      {
        id: "concentrate-factory",
        href: "/dashboard/factory",
        label: "کارخانه کنسانتره (فاز ۱ تا ۴)",
        badge: "۴ فاز",
        iconName: "factory",
      },
      {
        id: "processing-lines",
        href: "/dashboard/processing",
        label: "خطوط فرآوری و دانه‌بندی",
        badge: "۵ خط",
        iconName: "processing",
      },
    ],
  },
  {
    id: "logistics-qc",
    title: "لجستیک، باسکول و کیفیت",
    items: [
      {
        id: "weighbridge-fleet",
        href: "/dashboard/weighbridge",
        label: "باسکول، فروش و پیمانکاران",
        badge: "۸ باسکول",
        iconName: "weighbridge",
      },
      {
        id: "lab-qc",
        href: "/dashboard/lab",
        label: "آزمایشگاه و عیار (آژند همت توس)",
        badge: "Fe / FeO",
        iconName: "lab",
      },
    ],
  },
];

// شیت 05-کارخانه: عملکرد تجمیعی فازهای ۱ تا ۴ کنسانتره (سال ۱۴۰۵)
export const FACTORY_PHASES = [
  {
    id: "phase-1",
    phase: "فاز ۱ کنسانتره",
    shortName: "فاز ۱",
    feed: 581440,
    product: 403823,
    tailings: 177617,
    weightRecovery: 69.45,
    inFe: 55.42,
    outFe: 66.36,
    opStopMin: 12445,
    mechStopMin: 1049,
    monthlyPlan: 80000,
    status: "پایدار",
  },
  {
    id: "phase-2",
    phase: "فاز ۲ کنسانتره",
    shortName: "فاز ۲",
    feed: 822919,
    product: 523756,
    tailings: 299163,
    weightRecovery: 63.65,
    inFe: 52.54,
    outFe: 66.78,
    opStopMin: 8898,
    mechStopMin: 4077,
    monthlyPlan: 90000,
    status: "ظرفیت بالا",
  },
  {
    id: "phase-3",
    phase: "فاز ۳ کنسانتره",
    shortName: "فاز ۳",
    feed: 691231,
    product: 471506,
    tailings: 219724,
    weightRecovery: 68.21,
    inFe: 54.97,
    outFe: 66.31,
    opStopMin: 9661,
    mechStopMin: 468,
    monthlyPlan: 90000,
    status: "پایدار",
  },
  {
    id: "phase-4",
    phase: "فاز ۴ کنسانتره",
    shortName: "فاز ۴",
    feed: 217754,
    product: 140066,
    tailings: 77688,
    weightRecovery: 64.32,
    inFe: 51.74,
    outFe: 67.1,
    opStopMin: 2813,
    mechStopMin: 259,
    monthlyPlan: 30000,
    status: "عیار برتر",
  },
];

// شیت 05-کارخانه: روند ماهانه (فروردین تا ۵ آذر ۱۴۰۵)
export const FACTORY_MONTHLY = [
  { month: "فروردین", feed: 277933, product: 180210, tailings: 97723 },
  { month: "اردیبهشت", feed: 273778, product: 190021, tailings: 83757 },
  { month: "خرداد", feed: 300948, product: 201516, tailings: 99432 },
  { month: "تیر", feed: 266548, product: 183987, tailings: 82561 },
  { month: "مرداد", feed: 292092, product: 194037, tailings: 98055 },
  { month: "شهریور", feed: 279014, product: 182083, tailings: 96932 },
  { month: "مهر", feed: 280262, product: 186015, tailings: 94247 },
  { month: "آبان", feed: 302020, product: 194643, tailings: 107377 },
  { month: "آذر (تا ۵ام)", feed: 40748, product: 26640, tailings: 14108 },
];

// شیت 05-کارخانه: روند روزانه ۱۵ روز اخیر (۲۲ آبان تا ۶ آذر ۱۴۰۵)
export const FACTORY_DAILY_RECENT = [
  { date: "08/22", feed: 11293, product: 7254, tailings: 4039, inFe: 52.69, outFe: 66.28, stopMin: 10 },
  { date: "08/23", feed: 9996, product: 6453, tailings: 3543, inFe: 53.17, outFe: 66.39, stopMin: 564 },
  { date: "08/24", feed: 9996, product: 6049, tailings: 3947, inFe: 52.74, outFe: 66.5, stopMin: 564 },
  { date: "08/25", feed: 8689, product: 5784, tailings: 2905, inFe: 53.74, outFe: 66.21, stopMin: 1452 },
  { date: "08/26", feed: 9928, product: 6205, tailings: 3723, inFe: 51.81, outFe: 66.52, stopMin: 410 },
  { date: "08/27", feed: 9341, product: 6125, tailings: 3216, inFe: 54.12, outFe: 67.0, stopMin: 550 },
  { date: "08/28", feed: 6792, product: 4358, tailings: 2434, inFe: 53.65, outFe: 66.74, stopMin: 2486 },
  { date: "08/29", feed: 7997, product: 4602, tailings: 3395, inFe: 51.35, outFe: 66.75, stopMin: 2337 },
  { date: "08/30", feed: 7614, product: 5201, tailings: 2413, inFe: 56.11, outFe: 67.34, stopMin: 2830 },
  { date: "09/01", feed: 9220, product: 5905, tailings: 3315, inFe: 53.88, outFe: 66.5, stopMin: 1530 },
  { date: "09/02", feed: 5546, product: 3480, tailings: 2066, inFe: 54.33, outFe: 66.9, stopMin: 4332 },
  { date: "09/03", feed: 6204, product: 4116, tailings: 2088, inFe: 55.03, outFe: 66.24, stopMin: 4333 },
  { date: "09/04", feed: 5852, product: 3665, tailings: 2187, inFe: 51.89, outFe: 66.8, stopMin: 5057 },
  { date: "09/05", feed: 7149, product: 4616, tailings: 2533, inFe: 54.21, outFe: 66.88, stopMin: 4327 },
];

// شیت 04-خطوط فراوری: خطوط ۱، ۲، ۳، ۴، ۶
export const PROCESSING_LINES = [
  { line: "خط ۱ دانه‌بندی", short: "خط ۱", charged: 595248, highGrade: 335731, lowGrade: 103494, tailings: 150812, recovery: 56.4, sizes: "0-8 / 0-10" },
  { line: "خط ۲ دانه‌بندی", short: "خط ۲", charged: 377140, highGrade: 283490, lowGrade: 93650, tailings: 0, recovery: 75.2, sizes: "0-8 / 0-10" },
  { line: "خط ۳ دانه‌بندی", short: "خط ۳", charged: 959651, highGrade: 626912, lowGrade: 118622, tailings: 214117, recovery: 65.3, sizes: "0-8 / 0-10" },
  { line: "خط ۴ دانه‌بندی", short: "خط ۴", charged: 573172, highGrade: 361737, lowGrade: 88813, tailings: 122621, recovery: 63.1, sizes: "0-8 / 0-10" },
  { line: "خط ۶ دانه‌بندی", short: "خط ۶", charged: 1505707, highGrade: 839445, lowGrade: 241524, tailings: 424739, recovery: 55.8, sizes: "0-10 / 10-30" },
];

// شیت 00-اطلاعات پایه و 02-حمل و باربری: محدوده‌های معدنی
export const MINING_ZONES = [
  { zone: "خواف", code: "KH", contractors: 40, devices: 79, separatorTons: 219368, share: 61.3 },
  { zone: "مرغزار", code: "MG", contractors: 10, devices: 23, separatorTons: 60608, share: 16.9 },
  { zone: "سنگان", code: "SG", contractors: 12, devices: 19, separatorTons: 44292, share: 12.4 },
  { zone: "کلاته قنبر", code: "GH", contractors: 6, devices: 11, separatorTons: 33667, share: 9.4 },
];

// شیت 02-حمل و باربری: فروش کنسانتره به خریداران و خرید سنگ آهن
export const SALES_BY_BUYER = [
  { buyer: "فولاد سنگان", tons: 132762 },
  { buyer: "فولاد مبارکه (سنگان)", tons: 15987 },
  { buyer: "فولاد غدیر ایرانیان", tons: 14443 },
  { buyer: "اپال پارسیان", tons: 13032 },
  { buyer: "مجتمع فولاد خراسان", tons: 4180 },
];

export const PURCHASES_BY_SELLER = [
  { seller: "آسیا", tons: 403000 },
  { seller: "میهن آلومینیوم سهند", tons: 78102 },
];

export const OPERATIONS_SUMMARY = {
  totalSales: 1475492,
  totalPurchases: 495439,
  totalReCrushing: 165944,
  totalSeparatorTransport: 2939207,
};

// شیت Sheet1: پیمانکاران برتر
export const TOP_CONTRACTORS = [
  { code: "A1.2.5", name: "امیران صنعت اسپاد", zone: "خواف", separatorTon: 14963, lumpTon: 387, total: 15350 },
  { code: "S24.25.81", name: "محمد جلالی", zone: "خواف", separatorTon: 11285, lumpTon: 1421, total: 12706 },
  { code: "R3.5.7", name: "اران صنعت", zone: "خواف", separatorTon: 12456, lumpTon: 0, total: 12456 },
  { code: "S3.58.79", name: "محمد مجددی", zone: "خواف", separatorTon: 12229, lumpTon: 0, total: 12229 },
  { code: "S17.70.107", name: "مهدی محمودی", zone: "مرغزار", separatorTon: 11975, lumpTon: 0, total: 11975 },
  { code: "A3.4", name: "امیران صنعت اسپاد", zone: "خواف", separatorTon: 10855, lumpTon: 0, total: 10855 },
  { code: "F502.3.4", name: "فاروق مرادیان", zone: "کلاته قنبر", separatorTon: 6399, lumpTon: 2438, total: 8837 },
  { code: "R1.6.10.12", name: "اران صنعت", zone: "خواف", separatorTon: 7886, lumpTon: 0, total: 7886 },
  { code: "R21/2R41/2", name: "اران صنعت", zone: "سنگان", separatorTon: 7674, lumpTon: 0, total: 7674 },
  { code: "KY3.4", name: "پی جویان سپهر", zone: "خواف", separatorTon: 6203, lumpTon: 0, total: 6203 },
];

// شیت 01-باسکول: آمار ۸ باسکول (c تا j)
export const WEIGHBRIDGE_SCALES = [
  { scale: "باسکول i", code: "i", count: 569, tons: 11129.2 },
  { scale: "باسکول e", code: "e", count: 392, tons: 8621.2 },
  { scale: "باسکول c", code: "c", count: 390, tons: 8523.0 },
  { scale: "باسکول h", code: "h", count: 239, tons: 6204.4 },
  { scale: "باسکول f", code: "f", count: 253, tons: 5935.2 },
  { scale: "باسکول j", code: "j", count: 163, tons: 3715.9 },
  { scale: "باسکول d", code: "d", count: 145, tons: 3276.7 },
  { scale: "باسکول g", code: "g", count: 33, tons: 814.8 },
];

// نمونه توزین‌های ثبت‌شده در شیت 01-باسکول
export const WEIGHBRIDGE_RECORDS = [
  { id: "23618", scale: "c", date: "1405/07/30", time: "00:00", plate: "834ع32 ایران 42", truck: "بنز جفت", driver: "کولهام", material: "0-10 کم عیار (خط 2)", loader: "لودر کولهام 2030", netKg: 27480, grossKg: 40020 },
  { id: "23619", scale: "c", date: "1405/07/30", time: "00:03", plate: "692ع42 ایران 36", truck: "بنز جفت", driver: "کولهام", material: "0-10 کم عیار (خط 2)", loader: "لودر کولهام 2030", netKg: 25960, grossKg: 39640 },
  { id: "23620", scale: "c", date: "1405/07/30", time: "00:07", plate: "493ع83 ایران 11", truck: "بنز جفت", driver: "کولهام", material: "0-10 کم عیار (خط 1)", loader: "لودر کولهام 2022", netKg: 18760, grossKg: 32580 },
  { id: "23621", scale: "c", date: "1405/07/30", time: "00:10", plate: "592ع56 ایران 22", truck: "بنز جفت", driver: "کولهام", material: "0-10 کم عیار (خط 1)", loader: "لودر کولهام 2022", netKg: 22000, grossKg: 35380 },
  { id: "23622", scale: "c", date: "1405/07/30", time: "00:13", plate: "333ع53 ایران 36", truck: "بنز جفت", driver: "کولهام", material: "0-10 کم عیار (خط 2)", loader: "لودر کولهام 2030", netKg: 26540, grossKg: 40160 },
  { id: "23623", scale: "c", date: "1405/07/30", time: "00:13", plate: "272ع44 ایران 11", truck: "بنز جفت", driver: "کولهام", material: "0-10 کم عیار (خط 6)", loader: "لودر کولهام 2016", netKg: 22740, grossKg: 37280 },
  { id: "23633", scale: "c", date: "1405/07/30", time: "00:33", plate: "692ع42 ایران 36", truck: "بنز جفت", driver: "کولهام", material: "0-10 کم عیار (خط 2)", loader: "لودر کولهام 2030", netKg: 27600, grossKg: 41280 },
  { id: "23640", scale: "c", date: "1405/07/30", time: "00:48", plate: "493ع83 ایران 11", truck: "بنز جفت", driver: "کولهام", material: "0-10 کم عیار (خط 1)", loader: "لودر کولهام 2022", netKg: 23700, grossKg: 37520 },
  { id: "23652", scale: "c", date: "1405/07/30", time: "01:14", plate: "481ع83 ایران 11", truck: "بنز جفت", driver: "کولهام", material: "0-10 کم عیار (خط 1)", loader: "لودر کولهام 2022", netKg: 22820, grossKg: 36540 },
  { id: "23654", scale: "c", date: "1405/07/30", time: "01:17", plate: "272ع44 ایران 11", truck: "بنز جفت", driver: "کولهام", material: "0-10 کم عیار (خط 6)", loader: "لودر کولهام 2016", netKg: 23860, grossKg: 38400 },
];

// شیت آژند همت توس: آنالیز آزمایشگاهی Fe% و FeO%
export const LAB_ANALYSIS = [
  { date: "08/18", feedFe: 27.05, lowFe: 22.13, highFe: 44.26, tail03Fe: 7.02, tail010Fe: 8.08, feedFeO: 4.06, highFeO: 7.0 },
  { date: "08/19", feedFe: 29.95, lowFe: 18.88, highFe: 42.68, tail03Fe: 6.76, tail010Fe: 11.59, feedFeO: 4.69, highFeO: 8.36 },
  { date: "08/20", feedFe: 25.82, lowFe: 21.07, highFe: 39.52, tail03Fe: 5.62, tail010Fe: 6.41, feedFeO: 3.61, highFeO: 7.06 },
  { date: "08/21", feedFe: 24.35, lowFe: 15.45, highFe: 41.75, tail03Fe: 5.97, tail010Fe: 6.5, feedFeO: 3.61, highFeO: 6.66 },
  { date: "08/22", feedFe: 25.32, lowFe: 15.38, highFe: 41.32, tail03Fe: 6.33, tail010Fe: 6.59, feedFeO: 3.84, highFeO: 6.5 },
  { date: "08/23", feedFe: 28.91, lowFe: 18.86, highFe: 41.42, tail03Fe: 6.34, tail010Fe: 9.87, feedFeO: 4.4, highFeO: 7.0 },
  { date: "08/24", feedFe: 25.56, lowFe: 21.85, highFe: 44.24, tail03Fe: 6.52, tail010Fe: 10.75, feedFeO: 3.72, highFeO: 7.6 },
  { date: "08/25", feedFe: 22.47, lowFe: 23.53, highFe: 44.33, tail03Fe: 10.22, tail010Fe: 5.6, feedFeO: 4.01, highFeO: 7.91 },
  { date: "08/27", feedFe: 24.24, lowFe: 18.93, highFe: 45.31, tail03Fe: 8.31, tail010Fe: 8.05, feedFeO: 3.84, highFeO: 6.94 },
  { date: "08/28", feedFe: 29.11, lowFe: 21.24, highFe: 46.1, tail03Fe: 7.43, tail010Fe: 9.29, feedFeO: 4.52, highFeO: 8.07 },
  { date: "08/29", feedFe: 24.6, lowFe: 22.12, highFe: 45.84, tail03Fe: 7.25, tail010Fe: 11.5, feedFeO: 3.72, highFeO: 7.23 },
];