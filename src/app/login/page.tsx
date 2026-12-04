"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Lock,
  User,
  ShieldCheck,
  ArrowLeft,
  Layers,
  Factory,
  Scale,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react";
import Ambient3DScene from "@/components/Ambient3DScene";
import {
  STATIC_USERS,
  REPORT_META,
  FACTORY_PHASES,
  PROCESSING_LINES,
} from "@/data/reportData";

const fmt = (n: number) => n.toLocaleString("fa-IR");

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("ceo");
  const [password, setPassword] = useState("123");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const totalConcentrate = FACTORY_PHASES.reduce((s, p) => s + p.product, 0);
  const totalCharged = PROCESSING_LINES.reduce((s, l) => s + l.charged, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const user = STATIC_USERS.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password.trim()
    );

    if (!user) {
      setError("نام کاربری یا رمز عبور معتبر نیست. از حساب‌های آماده پایین صفحه استفاده کنید.");
      return;
    }

    setLoading(true);
    localStorage.setItem("tech_office_mvp_user", JSON.stringify(user));
    setTimeout(() => {
      router.push("/dashboard");
    }, 350);
  };

  return (
    <div className="relative min-h-screen bg-[#050814] tech-grid flex items-center justify-center p-4 lg:p-8 overflow-hidden">
      {/* نورهای پس‌زمینه */}
      <div className="pointer-events-none absolute -top-36 -right-36 w-[440px] h-[440px] rounded-full bg-sky-500/20 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-36 -left-36 w-[440px] h-[440px] rounded-full bg-emerald-500/15 blur-[130px]" />

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* ستون راست: فرم ورود (سبک دنا صنعت) */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-7 sm:p-9 flex flex-col justify-between border border-sky-500/20">
          <div>
            <div className="flex items-center gap-3.5 mb-7">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 flex items-center justify-center shadow-xl shadow-sky-500/30">
                <Layers className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-widest text-sky-400 uppercase">
                  <Sparkles className="w-3 h-3" />
                  {REPORT_META.brandEn}
                </span>
                <h1 className="text-xl font-black text-white mt-0.5">{REPORT_META.brandName}</h1>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-6 mb-6">
              خوش آمدید. برای ورود به اتاق فرمان و داشبوردهای مانیتورینگ گزارش{" "}
              <span className="text-sky-300 font-bold">{REPORT_META.reportDate}</span>، مشخصات کاربری خود را وارد کنید.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">نام کاربری</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                    className="w-full rounded-xl bg-slate-950/70 border border-slate-700/70 pr-10 pl-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition"
                    placeholder="مثلاً ceo یا tech"
                    autoComplete="username"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">رمز عبور</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    className="w-full rounded-xl bg-slate-950/70 border border-slate-700/70 pr-10 pl-10 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 transition"
                    placeholder="•••"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute left-3 top-3 text-slate-400 hover:text-slate-200 cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3.5 py-2.5 leading-5">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-l from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition cursor-pointer"
              >
                <span>{loading ? "در حال ورود به اتاق فرمان..." : "ورود به سامانه مانیتورینگ"}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* حساب‌های استاتیک آماده برای پرزنت MVP */}
          <div className="mt-7 pt-5 border-t border-slate-800/80">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>انتخاب سریع حساب کاربری (رمز: 123)</span>
              </div>
              <span className="text-[10px] text-slate-500">Static Auth</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {STATIC_USERS.map((u) => {
                const selected = username === u.username;
                return (
                  <button
                    key={u.username}
                    type="button"
                    onClick={() => {
                      setUsername(u.username);
                      setPassword(u.password);
                      setError("");
                    }}
                    className={`text-right p-2.5 rounded-xl border transition cursor-pointer ${
                      selected
                        ? "bg-sky-500/15 border-sky-400/50 text-white"
                        : "bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{u.fullName}</span>
                      <span className="text-[10px] font-mono text-sky-400">{u.username}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{u.role}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ستون چپ: نمایش سه‌بعدی زنده + کارت‌های شاخص کلیدی */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[420px]">
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                ● نسخه MVP آماده ارائه • دیتای واقعی {REPORT_META.reportDate}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-3 leading-snug">
                پایش ۳۶۰ درجه عملیات معدن،
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-sky-400 to-emerald-400">
                  {" "}
                  فرآوری و کارخانه کنسانتره
                </span>
              </h2>
            </div>
          </div>

          {/* بوم سه‌بعدی تعاملی در مرکز کارت */}
          <div className="relative h-64 sm:h-72 my-2">
            <Ambient3DScene />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="px-4 py-2 rounded-2xl bg-slate-950/75 border border-sky-500/30 backdrop-blur-md text-center shadow-2xl">
                <div className="text-[10px] text-sky-400 font-bold tracking-wider">LIVE TELEMETRY SNAPSHOT</div>
                <div className="text-sm font-extrabold text-white mt-0.5">۴ فاز کنسانتره • ۵ خط فرآوری • ۸ باسکول</div>
              </div>
            </div>
          </div>

          {/* کارت‌های سه‌بعدی خلاصه داده‌های اکسل */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="glass-panel card-3d rounded-2xl p-4">
              <div className="flex items-center justify-between text-sky-400 mb-1.5">
                <span className="text-[11px] text-slate-400">تولید کل کنسانتره</span>
                <Factory className="w-4 h-4" />
              </div>
              <div className="text-lg font-black text-white">{fmt(totalConcentrate)}</div>
              <div className="text-[10px] text-emerald-400 mt-0.5">تن تجمیعی ۱۴۰۵</div>
            </div>

            <div className="glass-panel card-3d rounded-2xl p-4">
              <div className="flex items-center justify-between text-indigo-400 mb-1.5">
                <span className="text-[11px] text-slate-400">شارژ خطوط فرآوری</span>
                <Layers className="w-4 h-4" />
              </div>
              <div className="text-lg font-black text-white">{fmt(totalCharged)}</div>
              <div className="text-[10px] text-sky-300 mt-0.5">تن در خطوط ۱ تا ۶</div>
            </div>

            <div className="glass-panel card-3d rounded-2xl p-4">
              <div className="flex items-center justify-between text-amber-400 mb-1.5">
                <span className="text-[11px] text-slate-400">ناوگان و پیمانکاران</span>
                <Scale className="w-4 h-4" />
              </div>
              <div className="text-lg font-black text-white">
                {fmt(REPORT_META.totalContractors)} پیمانکار
              </div>
              <div className="text-[10px] text-amber-300 mt-0.5">
                {fmt(REPORT_META.totalActiveDevices)} دستگاه فعال در ۴ محدوده
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}