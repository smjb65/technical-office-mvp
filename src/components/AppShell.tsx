"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Factory,
  Cpu,
  Scale,
  FlaskConical,
  LogOut,
  Menu,
  X,
  Calendar,
} from "lucide-react";
import { REPORT_META, STATIC_MENU_GROUPS, StaticUser } from "@/data/reportData";

const ICON_MAP = {
  wallboard: LayoutDashboard,
  factory: Factory,
  processing: Cpu,
  weighbridge: Scale,
  lab: FlaskConical,
};

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "داشبورد مدیرعامل",
  "/dashboard/factory": "کارخانه کنسانتره",
  "/dashboard/processing": "خطوط فرآوری",
  "/dashboard/weighbridge": "باسکول و پیمانکاران",
  "/dashboard/lab": "آزمایشگاه عیار",
};

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<StaticUser | null>(null);
  const [ready, setReady] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
        setReady(true);
      });
    } catch {
      localStorage.removeItem("tech_office_mvp_user");
      router.replace("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("tech_office_mvp_user");
    router.push("/login");
  };

  if (!ready || !user) return null;

  const title = PAGE_TITLES[pathname] ?? REPORT_META.brandName;

  const renderSidebar = (isMobile = false) => (
    <div className="flex flex-col h-full justify-between">
      <div>
        {/* لوگو */}
        <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-200/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src="/images/logo.png"
                alt={REPORT_META.brandName}
                className="w-8 h-8 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
            <div>
              <div className="font-extrabold text-sm text-slate-900">
                {REPORT_META.brandName}
              </div>
              <div className="text-[10px] text-slate-500">{REPORT_META.subtitle}</div>
            </div>
          </div>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-1.5 rounded-lg bg-slate-100 text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* منو */}
        <nav className="space-y-5">
          {STATIC_MENU_GROUPS.map((group) => (
            <div key={group.id}>
              <div className="px-2 mb-2 text-[11px] font-bold text-slate-400">
                {group.title}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = ICON_MAP[item.iconName];
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => isMobile && setMobileOpen(false)}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                        active
                          ? "bg-slate-900 text-white shadow-sm"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* پروفایل مدیرعامل با عکس آواتار */}
      <div className="pt-4 mt-6 border-t border-slate-200/80">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-slate-200 border border-slate-300 overflow-hidden shrink-0 flex items-center justify-center text-xs font-bold text-slate-600">
            <img
              src={user.avatar}
              alt={user.fullName}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 truncate">{user.fullName}</div>
            <div className="text-[10px] text-slate-500 truncate">{user.role}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-600 text-xs font-semibold transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>خروج</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#f4f7fb] text-slate-900">
      <aside className="hidden lg:block w-64 shrink-0 p-5 border-l border-slate-200/80 bg-white sticky top-0 h-screen overflow-y-auto">
        {renderSidebar(false)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[80vw] h-full p-5 bg-white border-l border-slate-200 overflow-y-auto">
            {renderSidebar(true)}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 lg:px-8 py-3.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900">{title}</h1>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl">
              <Calendar className="w-3.5 h-3.5 text-sky-600" />
              <span>{REPORT_META.reportDate}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}