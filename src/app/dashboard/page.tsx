"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Factory, Layers, TrendingUp, Truck, ArrowUpLeft } from "lucide-react";
import {
  FACTORY_DAILY_RECENT,
  FACTORY_MONTHLY,
  FACTORY_PHASES,
  MINING_ZONES,
  OPERATIONS_SUMMARY,
  PROCESSING_LINES,
  REPORT_META,
} from "@/data/reportData";

type PeriodMode = "year" | "aban" | "recent14";
const fmt = (n: number) => Math.round(n).toLocaleString("fa-IR");
const ZONE_COLORS = ["#0284c7", "#059669", "#4f46e5", "#d97706"];

function CircularGauge({
  label,
  value,
  suffix = "٪",
  color,
}: {
  label: string;
  value: number;
  suffix?: string;
  color: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;

  return (
    <div className="clean-card card-3d rounded-2xl p-4 flex items-center gap-3.5">
      <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 84 84">
          <circle cx="42" cy="42" r={r} fill="none" stroke="#e2e8f0" strokeWidth="7" />
          <circle
            cx="42"
            cy="42"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            className="transition-all duration-700"
          />
        </svg>
        <span className="absolute text-sm font-black text-slate-900">
          {value.toFixed(1)}
          <span className="text-[10px] font-semibold text-slate-500">{suffix}</span>
        </span>
      </div>
      <div className="text-xs font-extrabold text-slate-800 leading-5">{label}</div>
    </div>
  );
}

function LightTooltip({
  active,
  payload,
  label,
  unit = "تن",
}: {
  active?: boolean;
  payload?: { name?: string; value?: number; color?: string }[];
  label?: string;
  unit?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white rounded-xl px-3 py-2 border border-slate-200 shadow-lg text-right">
      <div className="text-xs font-bold text-slate-900 mb-1">{label}</div>
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 text-[11px]">
          <span className="text-slate-500">{entry.name}:</span>
          <span className="font-bold" style={{ color: entry.color }}>
            {typeof entry.value === "number" ? `${fmt(entry.value)} ${unit}` : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function CeoDashboardPage() {
  const [period, setPeriod] = useState<PeriodMode>("year");

  const stats = useMemo(() => {
    if (period === "aban") {
      const aban = FACTORY_MONTHLY.find((m) => m.month === "آبان")!;
      return {
        feed: aban.feed,
        product: aban.product,
        tailings: aban.tailings,
        recovery: (aban.product / aban.feed) * 100,
        planPct: (aban.product / REPORT_META.monthlyConcentratePlan) * 100,
      };
    }
    if (period === "recent14") {
      const feed = FACTORY_DAILY_RECENT.reduce((s, d) => s + d.feed, 0);
      const product = FACTORY_DAILY_RECENT.reduce((s, d) => s + d.product, 0);
      const tailings = FACTORY_DAILY_RECENT.reduce((s, d) => s + d.tailings, 0);
      const target14 = (REPORT_META.monthlyConcentratePlan / 30) * 14;
      return {
        feed,
        product,
        tailings,
        recovery: (product / feed) * 100,
        planPct: (product / target14) * 100,
      };
    }
    const feed = FACTORY_PHASES.reduce((s, p) => s + p.feed, 0);
    const product = FACTORY_PHASES.reduce((s, p) => s + p.product, 0);
    const tailings = FACTORY_PHASES.reduce((s, p) => s + p.tailings, 0);
    return {
      feed,
      product,
      tailings,
      recovery: (product / feed) * 100,
      planPct: (product / REPORT_META.annualConcentratePlan) * 100,
    };
  }, [period]);

  const totalLinesCharged = PROCESSING_LINES.reduce((s, l) => s + l.charged, 0);
  const totalLinesHigh = PROCESSING_LINES.reduce((s, l) => s + l.highGrade, 0);
  const linesHighPct = (totalLinesHigh / totalLinesCharged) * 100;
  const avgOutFe = FACTORY_PHASES.reduce((s, p) => s + p.outFe, 0) / FACTORY_PHASES.length;

  const trendData =
    period === "recent14"
      ? FACTORY_DAILY_RECENT.map((d) => ({
          name: d.date,
          feed: d.feed,
          product: d.product,
          tailings: d.tailings,
        }))
      : FACTORY_MONTHLY.map((m) => ({
          name: m.month,
          feed: m.feed,
          product: m.product,
          tailings: m.tailings,
        }));

  return (
    <div className="space-y-6">
      {/* بنر تصویری معدن (public/images/mine-banner.jpg) */}
      <section className="relative rounded-3xl overflow-hidden bg-slate-900 min-h-[155px] flex items-end p-6 border border-slate-200">
        <img
          src="/images/mine-login.png"
          alt={REPORT_META.fullName}
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-slate-900/80 via-slate-900/40 to-transparent" />
        <div className="relative z-10 w-full flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="text-white">
            <h2 className="text-xl sm:text-2xl font-black">{REPORT_META.fullName}</h2>
            <p className="text-xs text-slate-200 mt-1">{REPORT_META.periodLabel}</p>
          </div>
          <div className="flex items-center gap-1.5 bg-white/95 p-1 rounded-xl shadow-sm self-start">
            {[
              { key: "year" as PeriodMode, label: "سال ۱۴۰۵" },
              { key: "aban" as PeriodMode, label: "آبان" },
              { key: "recent14" as PeriodMode, label: "۱۴ روز اخیر" },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setPeriod(t.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  period === t.key ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ۴ کارت KPI */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="clean-card card-3d rounded-2xl p-5 border-t-2 border-t-emerald-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-500">تولید کنسانتره</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            {fmt(stats.product)} <span className="text-xs font-normal text-slate-400">تن</span>
          </div>
        </div>

        <div className="clean-card card-3d rounded-2xl p-5 border-t-2 border-t-sky-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-500">خوراک کارخانه</span>
            <Factory className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            {fmt(stats.feed)} <span className="text-xs font-normal text-slate-400">تن</span>
          </div>
        </div>

        <div className="clean-card card-3d rounded-2xl p-5 border-t-2 border-t-indigo-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-500">شارژ خطوط فرآوری</span>
            <Layers className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            {fmt(totalLinesCharged)} <span className="text-xs font-normal text-slate-400">تن</span>
          </div>
        </div>

        <div className="clean-card card-3d rounded-2xl p-5 border-t-2 border-t-amber-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-500">فروش کنسانتره</span>
            <Truck className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">
            {fmt(OPERATIONS_SUMMARY.totalSales)}{" "}
            <span className="text-xs font-normal text-slate-400">تن</span>
          </div>
        </div>
      </section>

      {/* ۴ گیج دایره‌ای شاخص‌های کلان */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <CircularGauge label="تحقق برنامه کنسانتره" value={Math.min(100, stats.planPct)} color="#059669" />
        <CircularGauge label="بازیابی وزنی کارخانه" value={stats.recovery} color="#0284c7" />
        <CircularGauge label="میانگین عیار کنسانتره" value={avgOutFe} suffix="٪ Fe" color="#4f46e5" />
        <CircularGauge label="نسبت پرعیار خطوط" value={linesHighPct} color="#d97706" />
      </section>

      {/* نمودار ۱: روند خوراک، محصول و باطله + نمودار ۲: دونات محدوده‌های معدنی */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 clean-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-slate-900">روند خوراک، کنسانتره و باطله</h3>
            <Link
              href="/dashboard/factory"
              className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700"
            >
              <span>کارخانه</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="h-72" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip content={<LightTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="feed" name="خوراک" stroke="#0284c7" fill="#0284c7" fillOpacity={0.12} strokeWidth={2.5} />
                <Area type="monotone" dataKey="product" name="کنسانتره" stroke="#059669" fill="#059669" fillOpacity={0.18} strokeWidth={2.5} />
                <Area type="monotone" dataKey="tailings" name="باطله" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-4 clean-card rounded-2xl p-6 flex flex-col justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 mb-2">سهم محدوده‌های معدنی</h3>
          <div className="h-44" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={MINING_ZONES} dataKey="separatorTons" nameKey="zone" innerRadius={44} outerRadius={70} paddingAngle={4}>
                  {MINING_ZONES.map((z, idx) => (
                    <Cell key={z.code} fill={ZONE_COLORS[idx % ZONE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<LightTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {MINING_ZONES.map((z, idx) => (
              <div key={z.code} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ZONE_COLORS[idx] }} />
                  <span className="font-bold text-slate-800">{z.zone}</span>
                </div>
                <span className="font-bold text-slate-600">{z.share}٪ ({z.devices} دستگاه)</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* نمودار ۳: مقایسه فازهای کنسانتره + نمودار ۴: مقایسه خطوط فرآوری */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="clean-card rounded-2xl p-6">
          <h3 className="text-sm font-extrabold text-slate-900 mb-4">مقایسه فازهای کنسانتره (تن)</h3>
          <div className="h-64" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FACTORY_PHASES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="shortName" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip content={<LightTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="feed" name="خوراک" fill="#0284c7" radius={[6, 6, 0, 0]} />
                <Bar dataKey="product" name="کنسانتره" fill="#059669" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="clean-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-slate-900">عملکرد خطوط فرآوری (تن)</h3>
            <Link
              href="/dashboard/processing"
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
            >
              <span>خطوط</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="h-64" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PROCESSING_LINES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="short" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip content={<LightTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="charged" name="شارژ" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="highGrade" name="پرعیار" fill="#059669" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}