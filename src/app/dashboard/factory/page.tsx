"use client";

import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  Factory,
  TrendingUp,
  Clock,
  Flame,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Layers,
} from "lucide-react";
import {
  FACTORY_DAILY_RECENT,
  FACTORY_MONTHLY,
  FACTORY_PHASES,
  REPORT_META,
} from "@/data/reportData";

const fmt = (n: number) => Math.round(n).toLocaleString("fa-IR");
const toHours = (min: number) => Number((min / 60).toFixed(1));

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
}

function FactoryTooltip({
  active,
  payload,
  label,
  unit = "تن",
}: {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
  unit?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="glass-panel rounded-xl px-3.5 py-2.5 border border-sky-500/30 text-right shadow-2xl">
      <div className="text-xs font-bold text-sky-300 mb-1.5">{label}</div>
      <div className="space-y-1">
        {payload.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 text-[11px]">
            <span className="text-slate-300">{item.name}:</span>
            <span className="font-extrabold" style={{ color: item.color ?? "#fff" }}>
              {typeof item.value === "number"
                ? `${item.value.toLocaleString("fa-IR")} ${unit}`
                : item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FactoryMonitoringPage() {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>("all");
  const [dailyMode, setDailyMode] = useState<"tonnage" | "grade">("tonnage");

  const activePhases = useMemo(() => {
    if (selectedPhaseId === "all") return FACTORY_PHASES;
    return FACTORY_PHASES.filter((p) => p.id === selectedPhaseId);
  }, [selectedPhaseId]);

  const summary = useMemo(() => {
    const feed = activePhases.reduce((s, p) => s + p.feed, 0);
    const product = activePhases.reduce((s, p) => s + p.product, 0);
    const tailings = activePhases.reduce((s, p) => s + p.tailings, 0);
    const opStopMin = activePhases.reduce((s, p) => s + p.opStopMin, 0);
    const mechStopMin = activePhases.reduce((s, p) => s + p.mechStopMin, 0);
    const avgInFe =
      activePhases.reduce((s, p) => s + p.inFe, 0) / activePhases.length;
    const avgOutFe =
      activePhases.reduce((s, p) => s + p.outFe, 0) / activePhases.length;

    return {
      feed,
      product,
      tailings,
      recovery: feed > 0 ? (product / feed) * 100 : 0,
      opStopHrs: toHours(opStopMin),
      mechStopHrs: toHours(mechStopMin),
      totalStopHrs: toHours(opStopMin + mechStopMin),
      avgInFe,
      avgOutFe,
    };
  }, [activePhases]);

  const downtimeChartData = useMemo(
    () =>
      FACTORY_PHASES.map((p) => ({
        name: p.shortName,
        opHours: toHours(p.opStopMin),
        mechHours: toHours(p.mechStopMin),
      })),
    []
  );

  return (
    <div className="space-y-6">
      {/* نوار فیلتر فازها */}
      <section className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-sky-500/20">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-sky-400">
            <Factory className="w-4 h-4" />
            <span>پایش تفصیلی کارخانه کنسانتره • {REPORT_META.periodLabel}</span>
          </div>
          <h2 className="text-xl font-black text-white mt-1">
            تحلیل عملکرد فازهای ۱ تا ۴، عیار و توقفات
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/70 p-1.5 rounded-2xl border border-slate-800">
          <button
            type="button"
            onClick={() => setSelectedPhaseId("all")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              selectedPhaseId === "all"
                ? "bg-gradient-to-l from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25"
                : "text-slate-400 hover:text-white"
            }`}
          >
            همه فازها
          </button>
          {FACTORY_PHASES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPhaseId(p.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedPhaseId === p.id
                  ? "bg-gradient-to-l from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/25"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {p.shortName}
            </button>
          ))}
        </div>
      </section>

      {/* ۴ کارت KPI سه‌بعدی بر اساس فیلتر انتخاب‌شده */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-sky-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">مجموع خوراک ورودی</span>
            <Layers className="w-5 h-5 text-sky-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(summary.feed)} <span className="text-xs text-slate-400 font-normal">تن</span>
          </div>
          <div className="text-[11px] text-sky-300 mt-1.5">
            میانگین عیار ورودی: {summary.avgInFe.toFixed(2)}٪ Fe
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-emerald-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">محصول کنسانتره تولیدی</span>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(summary.product)} <span className="text-xs text-slate-400 font-normal">تن</span>
          </div>
          <div className="text-[11px] text-emerald-300 mt-1.5">
            بازیابی وزنی: {summary.recovery.toFixed(2)}٪
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-indigo-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">میانگین عیار کنسانتره</span>
            <Flame className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {summary.avgOutFe.toFixed(2)}
            <span className="text-sm text-indigo-300 mr-1">٪ Fe</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1.5">
            باطله خروجی: {fmt(summary.tailings)} تن
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-rose-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">مجموع توقفات ثبت‌شده</span>
            <Clock className="w-5 h-5 text-rose-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {summary.totalStopHrs.toLocaleString("fa-IR")}{" "}
            <span className="text-xs text-slate-400 font-normal">ساعت</span>
          </div>
          <div className="text-[11px] text-amber-300 mt-1.5">
            عملیاتی: {summary.opStopHrs} س • مکانیکی: {summary.mechStopHrs} س
          </div>
        </div>
      </section>

      {/* کارت‌های انتخاب‌پذیر ۴ فاز */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {FACTORY_PHASES.map((p) => {
          const isSelected = selectedPhaseId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPhaseId(isSelected ? "all" : p.id)}
              className={`text-right glass-panel card-3d rounded-2xl p-4 border transition cursor-pointer ${
                isSelected
                  ? "border-emerald-400/70 ring-2 ring-emerald-500/20"
                  : "border-slate-800/90 hover:border-sky-500/40"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-black text-white">{p.phase}</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-300">
                  <CheckCircle2 className="w-3 h-3" />
                  {p.status}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">خوراک / محصول:</span>
                  <span className="font-bold text-white">
                    {fmt(p.feed)} / <span className="text-emerald-400">{fmt(p.product)}</span>
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">عیار ورودی ← خروجی:</span>
                  <span className="font-bold text-sky-300">
                    {p.inFe}٪ ← {p.outFe}٪
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">برنامه خوراک ماهانه:</span>
                  <span className="font-bold text-slate-200">{fmt(p.monthlyPlan)} تن</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1 text-amber-300">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  عملیاتی: {toHours(p.opStopMin)} س
                </span>
                <span className="inline-flex items-center gap-1 text-rose-300">
                  <Wrench className="w-3.5 h-3.5" />
                  مکانیکی: {toHours(p.mechStopMin)} س
                </span>
              </div>
            </button>
          );
        })}
      </section>

      {/* ردیف نمودارهای مقایسه‌ای */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* مقایسه خوراک، محصول و باطله هر فاز */}
        <div className="xl:col-span-7 glass-panel rounded-3xl p-6">
          <h3 className="text-sm font-extrabold text-white mb-1">
            مقایسه خوراک، کنسانتره و باطله به تفکیک فاز
          </h3>
          <p className="text-[11px] text-slate-400 mb-5">تناژ تجمیعی سال ۱۴۰۵ (تن)</p>
          <div className="h-72" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FACTORY_PHASES}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="shortName" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip content={<FactoryTooltip unit="تن" />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="feed" name="خوراک" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                <Bar dataKey="product" name="کنسانتره" fill="#34d399" radius={[6, 6, 0, 0]} />
                <Bar dataKey="tailings" name="باطله" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* تحلیل توقفات عملیاتی و مکانیکی */}
        <div className="xl:col-span-5 glass-panel rounded-3xl p-6">
          <h3 className="text-sm font-extrabold text-white mb-1">
            تحلیل توقفات عملیاتی در برابر مکانیکی
          </h3>
          <p className="text-[11px] text-slate-400 mb-5">مجموع ساعات توقف ثبت‌شده در گزارش آبان و آذر</p>
          <div className="h-72" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={downtimeChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip content={<FactoryTooltip unit="ساعت" />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="opHours" name="توقف عملیاتی (ساعت)" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                <Bar dataKey="mechHours" name="توقف مکانیکی (ساعت)" fill="#f43f5e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* پایش روزانه ۱۴ روز اخیر + روند ماهانه */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 glass-panel rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="text-sm font-extrabold text-white">
                پایش روزانه کارخانه (۲۲ آبان تا ۵ آذر ۱۴۰۵)
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {dailyMode === "tonnage"
                  ? "تناژ روزانه خوراک، محصول و باطله کل ۴ فاز"
                  : "روند روزانه عیار آهن ورودی و عیار کنسانتره خروجی (Fe%)"}
              </p>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-950/70 p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setDailyMode("tonnage")}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                  dailyMode === "tonnage"
                    ? "bg-sky-500 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                تناژ روزانه
              </button>
              <button
                type="button"
                onClick={() => setDailyMode("grade")}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                  dailyMode === "grade"
                    ? "bg-indigo-500 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                عیار Fe%
              </button>
            </div>
          </div>

          <div className="h-72" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              {dailyMode === "tonnage" ? (
                <AreaChart data={FACTORY_DAILY_RECENT}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip content={<FactoryTooltip unit="تن" />} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Area
                    type="monotone"
                    dataKey="feed"
                    name="خوراک روزانه"
                    stroke="#38bdf8"
                    fill="#38bdf8"
                    fillOpacity={0.18}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="product"
                    name="کنسانتره روزانه"
                    stroke="#34d399"
                    fill="#34d399"
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                </AreaChart>
              ) : (
                <LineChart data={FACTORY_DAILY_RECENT}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                  <YAxis domain={[48, 70]} stroke="#94a3b8" fontSize={11} />
                  <Tooltip content={<FactoryTooltip unit="٪ Fe" />} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line
                    type="monotone"
                    dataKey="outFe"
                    name="عیار کنسانتره خروجی"
                    stroke="#34d399"
                    strokeWidth={3}
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="inFe"
                    name="عیار خوراک ورودی"
                    stroke="#38bdf8"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* جدول عملکرد ماهانه کارخانه */}
        <div className="xl:col-span-5 glass-panel rounded-3xl p-6 flex flex-col">
          <h3 className="text-sm font-extrabold text-white mb-1">خلاصه ماهانه کارخانه (۱۴۰۵)</h3>
          <p className="text-[11px] text-slate-400 mb-4">تفکیک خوراک، محصول و بازیابی وزنی هر ماه</p>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-xs text-right">
              <thead className="bg-slate-900/90 text-slate-400">
                <tr>
                  <th className="p-2.5 rounded-tr-xl">ماه</th>
                  <th className="p-2.5">خوراک (تن)</th>
                  <th className="p-2.5">محصول (تن)</th>
                  <th className="p-2.5 rounded-tl-xl">بازیابی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {FACTORY_MONTHLY.map((m) => {
                  const rec = ((m.product / m.feed) * 100).toFixed(1);
                  return (
                    <tr key={m.month} className="hover:bg-slate-800/35 transition">
                      <td className="p-2.5 font-bold text-white">{m.month}</td>
                      <td className="p-2.5 text-sky-300">{fmt(m.feed)}</td>
                      <td className="p-2.5 font-bold text-emerald-400">{fmt(m.product)}</td>
                      <td className="p-2.5">
                        <span className="px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 font-bold">
                          {rec}٪
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}