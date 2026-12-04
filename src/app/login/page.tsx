"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, ChevronLeft, Eye, EyeOff } from "lucide-react";
import { CEO_USER, REPORT_META } from "@/data/reportData";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      username.trim().toLowerCase() !== CEO_USER.username ||
      password.trim() !== CEO_USER.password
    ) {
      setError("نام کاربری یا رمز عبور نادرست است.");
      return;
    }

    setLoading(true);
    localStorage.setItem("tech_office_mvp_user", JSON.stringify(CEO_USER));
    setTimeout(() => router.push("/dashboard"), 250);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 overflow-hidden bg-slate-950">
      {/* تصویر تمام‌صفحه پس‌زمینه معدن (public/images/mine-login.jpg) */}
      {/* تصویر تمام‌صفحه با کیفیت اصلی پینترست (originals به جای 1200x) */}
      <img
        src="images/mine-login.png"
        alt={REPORT_META.fullName}
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
      {/* لایه خیلی ملایم (به‌جای 50% تیره، فقط 15% برای خوانایی کارت) */}
      <div className="absolute inset-0" />

      {/* کارت شیشه‌ای مرکزی مشابه دنا صنعت */}
      <div className="relative z-10 w-full max-w-[400px] rounded-3xl bg-slate-900/55 backdrop-blur-xl border border-white/15 shadow-2xl px-7 py-9 text-white">
        {/* لوگو و عنوان */}
        <div className="flex flex-col items-center text-center mb-7">
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <img
              src="/images/logo.png"
              alt={REPORT_META.brandName}
              className="w-10 h-10 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="text-lg font-black tracking-tight text-white">
              {REPORT_META.brandName}
            </span>
          </div>
          <h1 className="text-base font-bold text-white">
            به سامانه {REPORT_META.fullName} خوش آمدید
          </h1>
          <p className="text-xs text-slate-300 mt-1.5">
            لطفاً اطلاعات حساب کاربری خود را وارد نمایید
          </p>
        </div>

        {/* فرم ورود کپسولی */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className="w-4 h-4 text-slate-300 absolute right-4 top-3.5" />
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError("");
              }}
              placeholder="نام کاربری"
              autoComplete="username"
              className="w-full rounded-full bg-slate-950/60 border border-emerald-400/45 focus:border-emerald-400 pr-11 pl-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/25 transition"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-slate-300 absolute right-4 top-3.5" />
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="رمز عبور"
              autoComplete="current-password"
              className="w-full rounded-full bg-slate-950/60 border border-emerald-400/45 focus:border-emerald-400 pr-11 pl-11 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/25 transition"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              className="absolute left-4 top-3.5 text-slate-300 hover:text-white cursor-pointer"
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <div className="text-xs text-rose-200 bg-rose-500/20 border border-rose-400/40 rounded-2xl px-4 py-2.5 text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 px-4 rounded-full bg-gradient-to-l from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-between shadow-lg shadow-emerald-500/25 transition cursor-pointer"
          >
            <span className="pr-2">{loading ? "در حال ورود..." : "ورود"}</span>
            <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
              <ChevronLeft className="w-4 h-4" />
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}