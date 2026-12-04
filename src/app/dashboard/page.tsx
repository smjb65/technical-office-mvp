"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Factory,
  Layers,
  TrendingUp,
  Truck,
  ArrowUpLeft,
  Activity,
  ShieldCheck,
  MapPin,
  Gauge,
} from "lucide-react";
import Ambient3DScene from "@/components/Ambient3DScene";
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

const ZONE_COLORS = ["#38bdf8", "#34d399", "#818cf8", "#f59e0b"];

interface GaugeCardProps {
  label: string;
  value: number;
  suffix?: string;
  sublabel: string;
  color: string;
}

function CircularGauge({ label, value, suffix = "٪", sublabel, color }: GaugeCardProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="glass-panel card-3d rounded-2xl p-4 flex items-center gap-4">
      <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="rgba(148,163,184,0.14)"
            strokeWidth="8"
          />
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-base font-black text-white">
            {value.toFixed(1)}
            <span className="text-[10px] text-slate-400 mr-0.5">{suffix}</span>
          </span>
        </div>
      </div>
      <div className="min-w-0">
        <div className="text-xs font-extrabold text-white">{label}</div>
        <div className="text-[11px] text-slate-400 mt-1 leading-5">{sublabel}</div>
      </div>
    </div>
  );
}

interface CustomTooltipPayload {
  name?: string;
  value?: number;
  color?: string;
}

function GlassChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: CustomTooltipPayload[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="glass-panel rounded-xl px-3.5 py-2.5 border border-sky-500/30 text-right shadow-2xl">
      <div className="text-xs font-bold text-sky-300 mb-1.5">{label}</div>
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 text-[11px]">
            <span className="text-slate-300">{entry.name}:</span>
            <span className="font-extrabold text-white" style={{ color: entry.color }}>
              {typeof entry.value === "number" ? `${fmt(entry.value)} تن` : entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CeoWallboardPage() {
  const [period, setPeriod] = useState<PeriodMode>("year");

  const stats = useMemo(() => {
    if (period === "aban") {
      const aban = FACTORY_MONTHLY.find((m) => m.month === "آبان")!;
      return {
        label: "آبان ۱۴۰۵",
        feed: aban.feed,
        product: aban.product,
        tailings: aban.tailings,
        recovery: (aban.product / aban.feed) * 100,
        planTarget: REPORT_META.monthlyConcentratePlan,
        planPct: (aban.product / REPORT_META.monthlyConcentratePlan) * 100,
      };
    }
    if (period === "recent14") {
      const feed = FACTORY_DAILY_RECENT.reduce((s, d) => s + d.feed, 0);
      const product = FACTORY_DAILY_RECENT.reduce((s, d) => s + d.product, 0);
      const tailings = FACTORY_DAILY_RECENT.reduce((s, d) => s + d.tailings, 0);
      const target14 = Math.round((REPORT_META.monthlyConcentratePlan / 30) * 14);
      return {
        label: "۱۴ روز اخیر (۲۲ آبان تا ۵ آذر)",
        feed,
        product,
        tailings,
        recovery: (product / feed) * 100,
        planTarget: target14,
        planPct: (product / target14) * 100,
      };
    }
    const feed = FACTORY_PHASES.reduce((s, p) => s + p.feed, 0);
    const product = FACTORY_PHASES.reduce((s, p) => s + p.product, 0);
    const tailings = FACTORY_PHASES.reduce((s, p) => s + p.tailings, 0);
    return {
      label: REPORT_META.periodLabel,
      feed,
      product,
      tailings,
      recovery: (product / feed) * 100,
      planTarget: REPORT_META.annualConcentratePlan,
      planPct: (product / REPORT_META.annualConcentratePlan) * 100,
    };
  }, [period]);

  const totalLinesCharged = PROCESSING_LINES.reduce((s, l) => s + l.charged, 0);
  const totalLinesHighGrade = PROCESSING_LINES.reduce((s, l) => s + l.highGrade, 0);
  const linesHighGradePct = (totalLinesHighGrade / totalLinesCharged) * 100;
  const avgOutFe =
    FACTORY_PHASES.reduce((s, p) => s + p.outFe, 0) / FACTORY_PHASES.length;

  const chartData =
    period === "recent14"
      ? FACTORY_DAILY_RECENT.map((d) => ({
          name: d.date,
          feed: d.feed,
          product: d.product,
        }))
      : FACTORY_MONTHLY.map((m) => ({
          name: m.month,
          feed: m.feed,
          product: m.product,
        }));

  return (
    <div className="space-y-6">
      {/* بنر اتاق فرمان با پس‌زمینه سه‌بعدی و کنترل بازه (سبک دنا صنعت) */}
      <section className="glass-panel rounded-3xl p-5 sm:p-7 relative overflow-hidden border border-sky-500/20">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-72 sm:w-96 opacity-45">
          <Ambient3DScene />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-[11px] font-bold text-sky-300">
              <Activity className="w-3.5 h-3.5" />
              <span>اتاق فرمان هوشمند دفتر فنی • بازه: {stats.label}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-3">
              وضعیت لحظه‌ای تولید، فرآوری و لجستیک
            </h2>
            <p className="text-xs text-slate-300 mt-1.5 max-w-2xl leading-6">
              تمامی شاخص‌ها، نمودارها و جداول مستقیم از گزارش تجمیعی دفتر فنی تا تاریخ{" "}
              <span className="text-emerald-300 font-bold">{REPORT_META.reportDate}</span> استخراج شده‌اند.
            </p>
          </div>

          {/* چیپ‌های انتخاب بازه زمانی */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-950/70 p-1.5 rounded-2xl border border-slate-800 self-start">
            {[
              { key: "year" as PeriodMode, label: "تجمیعی سال ۱۴۰۵" },
              { key: "aban" as PeriodMode, label: "ماه آبان ۱۴۰۵" },
              { key: "recent14" as PeriodMode, label: "۱۴ روز اخیر" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setPeriod(tab.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  period === tab.key
                    ? "bg-gradient-to-l from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ۴ کارت KPI سه‌بعدی اصلی */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-emerald-400/60">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">تولید کنسانتره</span>
            <span className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </span>
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(stats.product)} <span className="text-xs font-medium text-slate-400">تن</span>
          </div>
          <div className="text-[11px] text-emerald-300 mt-2">
            تحقق {stats.planPct.toFixed(1)}٪ از برنامه ({fmt(stats.planTarget)} تن)
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-sky-400/60">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">خوراک ورودی کارخانه</span>
            <span className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
              <Factory className="w-5 h-5" />
            </span>
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(stats.feed)} <span className="text-xs font-medium text-slate-400">تن</span>
          </div>
          <div className="text-[11px] text-sky-300 mt-2">
            باطله خروجی: {fmt(stats.tailings)} تن
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-indigo-400/60">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">شارژ خطوط فرآوری (سال)</span>
            <span className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </span>
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(totalLinesCharged)} <span className="text-xs font-medium text-slate-400">تن</span>
          </div>
          <div className="text-[11px] text-indigo-300 mt-2">
            محصول پرعیار: {fmt(totalLinesHighGrade)} تن (۵ خط فعال)
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-amber-400/60">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">فروش کنسانتره و ناوگان</span>
            <span className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </span>
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(OPERATIONS_SUMMARY.totalSales)}{" "}
            <span className="text-xs font-medium text-slate-400">تن</span>
          </div>
          <div className="text-[11px] text-amber-300 mt-2">
            {fmt(REPORT_META.totalContractors)} پیمانکار • {fmt(REPORT_META.totalActiveDevices)} دستگاه فعال
          </div>
        </div>
      </section>

      {/* گیج‌های شاخص کلان (مشابه Global Gauges دنا صنعت) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <CircularGauge
          label="تحقق برنامه کنسانتره"
          value={Math.min(100, stats.planPct)}
          sublabel={`نسبت به هدف ${fmt(stats.planTarget)} تن`}
          color="#34d399"
        />
        <CircularGauge
          label="میانگین بازیابی وزنی"
          value={stats.recovery}
          sublabel="نسبت محصول کنسانتره به خوراک"
          color="#38bdf8"
        />
        <CircularGauge
          label="عیار میانگین کنسانتره"
          value={avgOutFe}
          suffix="٪ Fe"
          sublabel="محدوده استاندارد کیفی ۶۶ تا ۶۸٪"
          color="#818cf8"
        />
        <CircularGauge
          label="نسبت پرعیار خطوط"
          value={linesHighGradePct}
          sublabel="خروجی پرعیار خطوط دانه‌بندی ۱ تا ۶"
          color="#f59e0b"
        />
      </section>

      {/* ردیف میانی: نمودار اصلی + توزیع محدوده‌های معدنی */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 glass-panel rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="text-sm font-extrabold text-white">
                {period === "recent14"
                  ? "روند روزانه خوراک و تولید کنسانتره (۱۴ روز اخیر)"
                  : "روند ماهانه خوراک و تولید کنسانتره (سال ۱۴۰۵)"}
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                مقایسه تناژ خوراک ورودی با کنسانتره تولیدی کل کارخانه
              </p>
            </div>
            <Link
              href="/dashboard/factory"
              className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300"
            >
              <span>جزئیات کامل کارخانه</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="h-80" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="feedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="prodGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip content={<GlassChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="feed"
                  name="خوراک ورودی"
                  stroke="#38bdf8"
                  strokeWidth={2.5}
                  fill="url(#feedGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="product"
                  name="محصول کنسانتره"
                  stroke="#34d399"
                  strokeWidth={2.5}
                  fill="url(#prodGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* سهم محدوده‌های معدنی (خواف، مرغزار، سنگان، کلاته قنبر) */}
        <div className="xl:col-span-4 glass-panel rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-extrabold text-white">پراکندگی محدوده‌های معدنی</h3>
              <MapPin className="w-4 h-4 text-sky-400" />
            </div>
            <p className="text-[11px] text-slate-400 mb-4">
              سهم حمل سپراتوری و ناوگان فعال به تفکیک زون
            </p>

            <div className="h-44" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MINING_ZONES}
                    dataKey="separatorTons"
                    nameKey="zone"
                    innerRadius={45}
                    outerRadius={72}
                    paddingAngle={4}
                  >
                    {MINING_ZONES.map((z, idx) => (
                      <Cell key={z.code} fill={ZONE_COLORS[idx % ZONE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<GlassChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-2.5 mt-3">
            {MINING_ZONES.map((z, idx) => (
              <div
                key={z.code}
                className="flex items-center justify-between text-xs bg-slate-900/60 rounded-xl px-3 py-2 border border-slate-800/80"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: ZONE_COLORS[idx] }}
                  />
                  <span className="font-bold text-white">
                    {z.zone} <span className="text-[10px] text-slate-400">({z.code})</span>
                  </span>
                </div>
                <div className="text-left">
                  <span className="font-bold text-sky-300">{z.share}٪</span>
                  <span className="text-[10px] text-slate-400 mr-2">
                    ({z.devices} دستگاه)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* نبض زنده ۴ فاز کنسانتره (Active Phases Pulse) */}
      <section className="glass-panel rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2">
            <Gauge className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-extrabold text-white">
              نبض عملکرد فازهای ۴گانه کنسانتره (تجمیعی ۱۴۰۵)
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/processing"
              className="text-xs font-bold text-indigo-300 hover:text-indigo-200"
            >
              خطوط فرآوری ←
            </Link>
            <Link
              href="/dashboard/weighbridge"
              className="text-xs font-bold text-amber-300 hover:text-amber-200"
            >
              باسکول و پیمانکاران ←
            </Link>
            <Link
              href="/dashboard/lab"
              className="text-xs font-bold text-emerald-300 hover:text-emerald-200"
            >
              آزمایشگاه عیار ←
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {FACTORY_PHASES.map((phase) => (
            <div
              key={phase.id}
              className="rounded-2xl p-4 bg-slate-900/75 border border-slate-800 hover:border-sky-500/40 card-3d"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-extrabold text-sm text-white">{phase.phase}</span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                  {phase.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                <div className="bg-slate-950/60 rounded-xl p-2.5">
                  <div className="text-[10px] text-slate-400">محصول تولیدی</div>
                  <div className="font-black text-emerald-400 mt-0.5">{fmt(phase.product)} تن</div>
                </div>
                <div className="bg-slate-950/60 rounded-xl p-2.5">
                  <div className="text-[10px] text-slate-400">عیار خروجی</div>
                  <div className="font-black text-sky-300 mt-0.5">{phase.outFe}٪ Fe</div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">بازیابی وزنی</span>
                  <span className="font-bold text-white">{phase.weightRecovery}٪</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-sky-500"
                    style={{ width: `${phase.weightRecovery}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-sky-400" />
                    عیار ورودی: {phase.inFe}٪
                  </span>
                  <span>خوراک: {fmt(phase.feed)} تن</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}