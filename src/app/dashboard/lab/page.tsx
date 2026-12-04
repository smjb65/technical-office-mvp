"use client";

import { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  FlaskConical,
  Sparkles,
  Activity,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { LAB_ANALYSIS, REPORT_META } from "@/data/reportData";

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
}

function LabTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="glass-panel rounded-xl px-3.5 py-2.5 border border-emerald-500/30 text-right shadow-2xl">
      <div className="text-xs font-bold text-emerald-300 mb-1.5">تاریخ {label}</div>
      <div className="space-y-1">
        {payload.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 text-[11px]">
            <span className="text-slate-300">{item.name}:</span>
            <span className="font-extrabold" style={{ color: item.color ?? "#fff" }}>
              {typeof item.value === "number" ? `${item.value.toFixed(2)}٪` : item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LabAnalysisPage() {
  const [metric, setMetric] = useState<"fe" | "feo">("fe");

  const stats = useMemo(() => {
    const n = LAB_ANALYSIS.length;
    const avgFeedFe = LAB_ANALYSIS.reduce((s, r) => s + r.feedFe, 0) / n;
    const avgHighFe = LAB_ANALYSIS.reduce((s, r) => s + r.highFe, 0) / n;
    const avgLowFe = LAB_ANALYSIS.reduce((s, r) => s + r.lowFe, 0) / n;
    const avgTail03 = LAB_ANALYSIS.reduce((s, r) => s + r.tail03Fe, 0) / n;
    const avgTail010 = LAB_ANALYSIS.reduce((s, r) => s + r.tail010Fe, 0) / n;
    const avgHighFeO = LAB_ANALYSIS.reduce((s, r) => s + r.highFeO, 0) / n;
    const avgRatio = avgHighFe / avgHighFeO;
    const maxHighFe = Math.max(...LAB_ANALYSIS.map((r) => r.highFe));

    return {
      avgFeedFe,
      avgHighFe,
      avgLowFe,
      avgTail03,
      avgTail010,
      avgHighFeO,
      avgRatio,
      maxHighFe,
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* هدر آزمایشگاه */}
      <section className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-emerald-500/20">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
            <FlaskConical className="w-4 h-4" />
            <span>کنترل کیفیت و آزمایشگاه آژند همت توس • گزارش {REPORT_META.reportDate}</span>
          </div>
          <h2 className="text-xl font-black text-white mt-1">
            پایش روند عیار آهن کل (Fe%)، اکسید آهن (FeO%) و اتلاف باطله
          </h2>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950/70 p-1.5 rounded-2xl border border-slate-800 self-start">
          <button
            type="button"
            onClick={() => setMetric("fe")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              metric === "fe"
                ? "bg-gradient-to-l from-emerald-500 to-teal-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            نمودار عیار Fe%
          </button>
          <button
            type="button"
            onClick={() => setMetric("feo")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              metric === "feo"
                ? "bg-gradient-to-l from-indigo-500 to-sky-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            نمودار عیار FeO%
          </button>
        </div>
      </section>

      {/* ۴ کارت KPI آزمایشگاه */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-emerald-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">میانگین عیار محصول پرعیار</span>
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {stats.avgHighFe.toFixed(2)}
            <span className="text-sm text-emerald-400 mr-1">٪ Fe</span>
          </div>
          <div className="text-[11px] text-emerald-300 mt-1.5">
            بیشینه ثبت‌شده: {stats.maxHighFe.toFixed(2)}٪ (۲۸ آبان)
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-sky-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">میانگین عیار خوراک ورودی</span>
            <Activity className="w-5 h-5 text-sky-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {stats.avgFeedFe.toFixed(2)}
            <span className="text-sm text-sky-400 mr-1">٪ Fe</span>
          </div>
          <div className="text-[11px] text-sky-300 mt-1.5">
            میانگین محصول کم‌عیار: {stats.avgLowFe.toFixed(2)}٪
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-indigo-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">میانگین FeO و نسبت Fe/FeO</span>
            <CheckCircle2 className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {stats.avgHighFeO.toFixed(2)}
            <span className="text-sm text-indigo-300 mr-1">٪ FeO</span>
          </div>
          <div className="text-[11px] text-indigo-300 mt-1.5">
            نسبت میانگین Fe / FeO محصول: {stats.avgRatio.toFixed(2)}
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-rose-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">میانگین اتلاف آهن در باطله</span>
            <AlertCircle className="w-5 h-5 text-rose-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {stats.avgTail03.toFixed(2)}٪
            <span className="text-xs text-slate-400 font-normal mr-1">(0-3)</span>
          </div>
          <div className="text-[11px] text-amber-300 mt-1.5">
            باطله 0-10 میانگین: {stats.avgTail010.toFixed(2)}٪ Fe
          </div>
        </div>
      </section>

      {/* نمودارهای اصلی آزمایشگاه */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 glass-panel rounded-3xl p-6">
          <h3 className="text-sm font-extrabold text-white mb-1">
            {metric === "fe"
              ? "روند روزانه عیار آهن کل (Fe%) — خوراک، محصول پرعیار و کم‌عیار"
              : "روند روزانه اکسید آهن (FeO%) — خوراک در برابر محصول پرعیار"}
          </h3>
          <p className="text-[11px] text-slate-400 mb-5">
            نمونه‌های روزانه ثبت‌شده در بازه ۱۸ تا ۲۹ آبان ۱۴۰۵
          </p>

          <div className="h-80" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              {metric === "fe" ? (
                <LineChart data={LAB_ANALYSIS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip content={<LabTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line
                    type="monotone"
                    dataKey="highFe"
                    name="محصول پرعیار (Fe%)"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="feedFe"
                    name="خوراک ورودی (Fe%)"
                    stroke="#38bdf8"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="lowFe"
                    name="محصول کم‌عیار (Fe%)"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              ) : (
                <AreaChart data={LAB_ANALYSIS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip content={<LabTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Area
                    type="monotone"
                    dataKey="highFeO"
                    name="محصول پرعیار (FeO%)"
                    stroke="#818cf8"
                    fill="#818cf8"
                    fillOpacity={0.25}
                    strokeWidth={2.5}
                  />
                  <Area
                    type="monotone"
                    dataKey="feedFeO"
                    name="خوراک (FeO%)"
                    stroke="#38bdf8"
                    fill="#38bdf8"
                    fillOpacity={0.18}
                    strokeWidth={2}
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* نمودار اتلاف عیار در باطله 0-3 و 0-10 */}
        <div className="xl:col-span-4 glass-panel rounded-3xl p-6">
          <h3 className="text-sm font-extrabold text-white mb-1">
            پایش اتلاف آهن در باطله (0-3 و 0-10)
          </h3>
          <p className="text-[11px] text-slate-400 mb-5">
            کنترل هدررفت عیار Fe% در دو دانه‌بندی باطله
          </p>

          <div className="h-80" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={LAB_ANALYSIS}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip content={<LabTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area
                  type="monotone"
                  dataKey="tail010Fe"
                  name="باطله 0-10 (Fe%)"
                  stroke="#f43f5e"
                  fill="#f43f5e"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="tail03Fe"
                  name="باطله 0-3 (Fe%)"
                  stroke="#fb923c"
                  fill="#fb923c"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* جدول کامل نتایج آزمایشگاه */}
      <section className="glass-panel rounded-3xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800/80 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-white">
            جدول آنالیز روزانه آزمایشگاه (آژند همت توس)
          </h3>
          <span className="text-[11px] text-slate-400">مقادیر بر حسب درصد وزنی (%)</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-right">
            <thead className="bg-slate-900/90 text-slate-400">
              <tr>
                <th className="p-3.5">تاریخ</th>
                <th className="p-3.5">خوراک Fe%</th>
                <th className="p-3.5">کم‌عیار Fe%</th>
                <th className="p-3.5">پرعیار Fe%</th>
                <th className="p-3.5">پرعیار FeO%</th>
                <th className="p-3.5">نسبت Fe/FeO</th>
                <th className="p-3.5">باطله 0-3</th>
                <th className="p-3.5">باطله 0-10</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {LAB_ANALYSIS.map((row) => {
                const ratio = row.highFe / row.highFeO;
                return (
                  <tr key={row.date} className="hover:bg-slate-800/35 transition">
                    <td className="p-3.5 font-mono font-bold text-white">1405/{row.date}</td>
                    <td className="p-3.5 text-sky-300 font-bold">{row.feedFe.toFixed(2)}٪</td>
                    <td className="p-3.5 text-amber-300">{row.lowFe.toFixed(2)}٪</td>
                    <td className="p-3.5 text-emerald-400 font-black">{row.highFe.toFixed(2)}٪</td>
                    <td className="p-3.5 text-indigo-300">{row.highFeO.toFixed(2)}٪</td>
                    <td className="p-3.5 font-mono text-slate-200">{ratio.toFixed(2)}</td>
                    <td className="p-3.5 text-orange-300">{row.tail03Fe.toFixed(2)}٪</td>
                    <td className="p-3.5 text-rose-400 font-bold">{row.tail010Fe.toFixed(2)}٪</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}