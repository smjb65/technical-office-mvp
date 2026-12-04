"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Factory,
  Cpu,
  Scale,
  FlaskConical,
  LogOut,
  Layers,
  Menu,
  X,
  Search,
  ChevronDown,
  Calendar,
  Radio,
} from "lucide-react";
import {
  REPORT_META,
  STATIC_MENU_GROUPS,
  StaticUser,
} from "@/data/reportData";

const ICON_MAP = {
  wallboard: LayoutDashboard,
  factory: Factory,
  processing: Cpu,
  weighbridge: Scale,
  lab: FlaskConical,
};

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "اتاق فرمان مدیرعامل",
    subtitle: "پایش یکپارچه تولید، فرآوری، فروش و شاخص‌های کلیدی",
  },
  "/dashboard/factory": {
    title: "کارخانه کنسانتره (فاز ۱ تا ۴)",
    subtitle: "خوراک، محصول، باطله، عیار و تحلیل توقفات عملیاتی و مکانیکی",
  },
  "/dashboard/processing": {
    title: "خطوط فرآوری و دانه‌بندی",
    subtitle: "عملکرد خطوط ۱، ۲، ۳، ۴ و ۶ به تفکیک محصول پرعیار و کم‌عیار",
  },
  "/dashboard/weighbridge": {
    title: "باسکول، حمل‌ونقل و پیمانکاران",
    subtitle: "گزارش ۸ باسکول، فروش به فولادسازان و رتبه‌بندی پیمانکاران",
  },
  "/dashboard/lab": {
    title: "آزمایشگاه و کنترل کیفیت عیار",
    subtitle: "آنالیز روزانه Fe% و FeO% خوراک، محصول و باطله (آژند همت توس)",
  },
};

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [user, setUser] = useState<StaticUser | null>(null);
  const [checkedAuth, setCheckedAuth] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const raw = localStorage.getItem("tech_office_mvp_user");
    if (!raw) {
      router.replace("/login");
      return;
    }
    try {
      const parsed = JSON.parse(raw) as StaticUser;
      Promise.resolve().then(() => {
        setUser(parsed);
        setCheckedAuth(true);
      });
    } catch {
      localStorage.removeItem("tech_office_mvp_user");
      router.replace("/login");
    }
  }, [router]);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return STATIC_MENU_GROUPS;
    return STATIC_MENU_GROUPS.map((g) => ({
      ...g,
      items: g.items.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          (item.badge && item.badge.toLowerCase().includes(q)) ||
          g.title.toLowerCase().includes(q)
      ),
    })).filter((g) => g.items.length > 0);
  }, [searchQuery]);

  const toggleGroup = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLogout = () => {
    localStorage.removeItem("tech_office_mvp_user");
    router.push("/login");
  };

  if (!checkedAuth || !user) {
    return (
      <div className="min-h-screen bg-[#050814] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-sky-400/30 border-t-sky-400 animate-spin" />
          <span className="text-xs text-slate-400">در حال بارگذاری اتاق فرمان...</span>
        </div>
      </div>
    );
  }

  const pageMeta = PAGE_TITLES[pathname] ?? {
    title: REPORT_META.brandName,
    subtitle: REPORT_META.subtitle,
  };

  const renderMenuContent = (isMobile = false) => (
    <div className="flex flex-col h-full justify-between">
      <div>
        {/* لوگو و برند */}
        <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-sky-500/25">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-black text-sm text-white leading-tight">
                {REPORT_META.brandName}
              </div>
              <div className="text-[10px] font-bold tracking-wider text-sky-400 mt-0.5">
                {REPORT_META.brandEn}
              </div>
            </div>
          </div>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* جستجوی سریع منو (سبک دنا صنعت) */}
        <div className="relative mb-5">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو در منوها..."
            className="w-full rounded-xl bg-slate-900/80 border border-slate-800 pr-9 pl-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500/50 transition"
          />
        </div>

        {/* گروه‌های منوی استاتیک */}
        <nav className="space-y-4">
          {filteredGroups.map((group) => {
            const isCollapsed = Boolean(collapsedGroups[group.id]);
            return (
              <div key={group.id}>
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  className="w-full flex items-center justify-between px-2 mb-2 text-[11px] font-bold text-slate-400 hover:text-slate-200 transition cursor-pointer"
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isCollapsed ? "rotate-90" : ""
                    }`}
                  />
                </button>

                {!isCollapsed && (
                  <div className="space-y-1.5">
                    {group.items.map((item) => {
                      const Icon = ICON_MAP[item.iconName];
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.id}
                          href={item.href}
                          onClick={() => isMobile && setMobileOpen(false)}
                          className={`group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                            active
                              ? "bg-gradient-to-l from-sky-500/20 via-blue-600/15 to-transparent text-sky-200 border border-sky-400/35 shadow-lg shadow-sky-500/10"
                              : "text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition ${
                                active
                                  ? "bg-sky-500/25 text-sky-300"
                                  : "bg-slate-800/70 text-slate-400 group-hover:text-sky-300"
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <span className="truncate">{item.label}</span>
                          </div>
                          {item.badge && (
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-md font-bold shrink-0 ${
                                active
                                  ? "bg-sky-500/25 text-sky-300"
                                  : "bg-slate-800/80 text-slate-400"
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {filteredGroups.length === 0 && (
            <div className="text-center py-6 text-xs text-slate-500">
              موردی با این عبارت پیدا نشد.
            </div>
          )}
        </nav>
      </div>

      {/* کارت پروفایل کاربر و خروج */}
      <div className="mt-6 glass-panel rounded-2xl p-4 border border-slate-800/90">
        <div className="flex items-center gap-3 mb-3">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${user.badgeColor} flex items-center justify-center text-white font-black text-sm shadow-md`}
          >
            {user.fullName.charAt(0)}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-white truncate">{user.fullName}</div>
            <div className="text-[10px] text-slate-400 truncate">{user.role}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-rose-300 text-xs font-bold transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>خروج از سامانه</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#050814] tech-grid text-slate-100">
      {/* سایدبار دسکتاپ */}
      <aside className="hidden lg:block w-72 shrink-0 p-5 border-l border-slate-800/80 bg-[#070c1a]/90 backdrop-blur-2xl sticky top-0 h-screen overflow-y-auto">
        {renderMenuContent(false)}
      </aside>

      {/* منوی کشویی موبایل */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full p-5 bg-[#070c1a] border-l border-slate-800 overflow-y-auto">
            {renderMenuContent(true)}
          </aside>
        </div>
      )}

      {/* بدنه اصلی */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* نوار بالای صفحه (سبک Wallboard دنا صنعت) */}
        <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#070c1a]/85 backdrop-blur-xl px-4 lg:px-8 py-3.5">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-slate-800/80 border border-slate-700/80 text-slate-200"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-black text-white truncate">
                  {pageMeta.title}
                </h1>
                <p className="text-[11px] text-slate-400 truncate hidden sm:block">
                  {pageMeta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300">
                <Calendar className="w-3.5 h-3.5 text-sky-400" />
                <span>گزارش: {REPORT_META.reportDate}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-bold text-emerald-300">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span className="hidden sm:inline">پایش آنلاین (MVP)</span>
                <span className="sm:hidden">آنلاین</span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}