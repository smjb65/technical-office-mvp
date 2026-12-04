"use client";

import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  Cell,
} from "recharts";
import {
  Cpu,
  Layers,
  Sparkles,
  Filter,
  Trash2,
  Gauge,
} from "lucide-react";
import { PROCESSING_LINES, REPORT_META } from "@/data/reportData";

const fmt = (n: number) => Math.round(n).toLocaleString("fa-IR");

const RECOVERY_COLORS = ["#38bdf8", "#34d399", "#818cf8", "#f59e0b", "#a78bfa"];

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
}

function ProcessingTooltip({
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

export default function ProcessingLinesPage() {
  const [selectedLine, setSelectedLine] = useState<string>("all");

  const activeLines = useMemo(() => {
    if (selectedLine === "all") return PROCESSING_LINES;
    return PROCESSING_LINES.filter((l) => l.short === selectedLine);
  }, [selectedLine]);

  const totals = useMemo(() => {
    const charged = activeLines.reduce((s, l) => s + l.charged, 0);
    const highGrade = activeLines.reduce((s, l) => s + l.highGrade, 0);
    const lowGrade = activeLines.reduce((s, l) => s + l.lowGrade, 0);
    const tailings = activeLines.reduce((s, l) => s + l.tailings, 0);
    const highPct = charged > 0 ? (highGrade / charged) * 100 : 0;
    const totalProductPct = charged > 0 ? ((highGrade + lowGrade) / charged) * 100 : 0;
    return { charged, highGrade, lowGrade, tailings, highPct, totalProductPct };
  }, [activeLines]);

  const allTotals = useMemo(() => {
    const charged = PROCESSING_LINES.reduce((s, l) => s + l.charged, 0);
    const highGrade = PROCESSING_LINES.reduce((s, l) => s + l.highGrade, 0);
    const lowGrade = PROCESSING_LINES.reduce((s, l) => s + l.lowGrade, 0);
    const tailings = PROCESSING_LINES.reduce((s, l) => s + l.tailings, 0);
    return { charged, highGrade, lowGrade, tailings };
  }, []);

  return (
    <div className="space-y-6">
      {/* هدر و فیلتر خطوط */}
      <section className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-indigo-500/20">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-300">
            <Cpu className="w-4 h-4" />
            <span>خطوط فرآوری و دانه‌بندی سنگ آهن • تا {REPORT_META.reportDate}</span>
          </div>
          <h2 className="text-xl font-black text-white mt-1">
            پایش شارژ، محصول پرعیار، کم‌عیار و باطله (خطوط ۱، ۲، ۳، ۴ و ۶)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/70 p-1.5 rounded-2xl border border-slate-800">
          <button
            type="button"
            onClick={() => setSelectedLine("all")}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              selectedLine === "all"
                ? "bg-gradient-to-l from-indigo-500 to-sky-600 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            همه خطوط
          </button>
          {PROCESSING_LINES.map((l) => (
            <button
              key={l.short}
              type="button"
              onClick={() => setSelectedLine(l.short)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedLine === l.short
                  ? "bg-gradient-to-l from-emerald-500 to-teal-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {l.short}
            </button>
          ))}
        </div>
      </section>

      {/* ۴ کارت KPI سه‌بعدی */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-indigo-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">تناژ شارژ شده</span>
            <Layers className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(totals.charged)} <span className="text-xs text-slate-400 font-normal">تن</span>
          </div>
          <div className="text-[11px] text-indigo-300 mt-1.5">
            بیشترین ظرفیت: خط ۶ ({fmt(1505707)} تن)
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-emerald-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">محصول پرعیار خروجی</span>
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(totals.highGrade)} <span className="text-xs text-slate-400 font-normal">تن</span>
          </div>
          <div className="text-[11px] text-emerald-300 mt-1.5">
            نسبت به شارژ: {totals.highPct.toFixed(1)}٪
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-amber-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">محصول کم‌عیار میانی</span>
            <Filter className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(totals.lowGrade)} <span className="text-xs text-slate-400 font-normal">تن</span>
          </div>
          <div className="text-[11px] text-amber-300 mt-1.5">
            کل محصول (پرعیار + کم‌عیار): {totals.totalProductPct.toFixed(1)}٪
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-rose-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">مجموع باطله دانه‌بندی</span>
            <Trash2 className="w-5 h-5 text-rose-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(totals.tailings)} <span className="text-xs text-slate-400 font-normal">تن</span>
          </div>
          <div className="text-[11px] text-rose-300 mt-1.5">
            سهم باطله: {totals.charged > 0 ? ((totals.tailings / totals.charged) * 100).toFixed(1) : "0"}٪
          </div>
        </div>
      </section>

      {/* کارت‌های وضعیت هر خط با نوار تفکیک خروجی‌ها */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {PROCESSING_LINES.map((l) => {
          const totalOut = l.highGrade + l.lowGrade + l.tailings || 1;
          const highW = (l.highGrade / totalOut) * 100;
          const lowW = (l.lowGrade / totalOut) * 100;
          const tailW = (l.tailings / totalOut) * 100;
          const active = selectedLine === l.short;

          return (
            <button
              key={l.line}
              type="button"
              onClick={() => setSelectedLine(active ? "all" : l.short)}
              className={`text-right glass-panel card-3d rounded-2xl p-4 border transition cursor-pointer ${
                active
                  ? "border-sky-400/80 ring-2 ring-sky-500/25"
                  : "border-slate-800/90 hover:border-indigo-400/40"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-black text-white">{l.line}</span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-sky-500/15 text-sky-300">
                  {l.sizes}
                </span>
              </div>

              <div className="text-xs text-slate-400 mb-3">
                شارژ: <span className="font-bold text-white">{fmt(l.charged)} تن</span>
              </div>

              {/* نوار ترکیبی سهم خروجی‌ها */}
              <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden flex mb-3">
                <div className="bg-emerald-400 h-full" style={{ width: `${highW}%` }} />
                <div className="bg-amber-400 h-full" style={{ width: `${lowW}%` }} />
                <div className="bg-rose-500 h-full" style={{ width: `${tailW}%` }} />
              </div>

              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-emerald-400">● پرعیار</span>
                  <span className="font-bold text-white">{fmt(l.highGrade)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-300">● کم‌عیار</span>
                  <span className="font-bold text-slate-200">{fmt(l.lowGrade)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-rose-400">● باطله</span>
                  <span className="font-bold text-slate-300">{fmt(l.tailings)}</span>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <Gauge className="w-3.5 h-3.5 text-sky-400" />
                  بازیابی پرعیار
                </span>
                <span className="font-black text-sky-300">{l.recovery}٪</span>
              </div>
            </button>
          );
        })}
      </section>

      {/* نمودارهای مقایسه خطوط */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 glass-panel rounded-3xl p-6">
          <h3 className="text-sm font-extrabold text-white mb-1">
            مقایسه تناژ شارژ و خروجی‌های خطوط فرآوری
          </h3>
          <p className="text-[11px] text-slate-400 mb-5">مقایسه مستقیم ۵ خط دانه‌بندی (تن)</p>
          <div className="h-80" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PROCESSING_LINES}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="short" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip content={<ProcessingTooltip unit="تن" />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="charged" name="شارژ شده" fill="#6366f1" radius={[6, 6, 0, 0]} />
                <Bar dataKey="highGrade" name="محصول پرعیار" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="lowGrade" name="محصول کم‌عیار" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                <Bar dataKey="tailings" name="باطله" fill="#f43f5e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-4 glass-panel rounded-3xl p-6">
          <h3 className="text-sm font-extrabold text-white mb-1">
            درصد بازیابی پرعیار هر خط
          </h3>
          <p className="text-[11px] text-slate-400 mb-5">رتبه‌بندی راندمان تولید محصول پرعیار</p>
          <div className="h-80" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PROCESSING_LINES} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" fontSize={11} />
                <YAxis dataKey="short" type="category" stroke="#cbd5e1" fontSize={12} width={52} />
                <Tooltip content={<ProcessingTooltip unit="٪" />} />
                <Bar dataKey="recovery" name="بازیابی پرعیار" radius={[0, 8, 8, 0]}>
                  {PROCESSING_LINES.map((entry, index) => (
                    <Cell
                      key={entry.short}
                      fill={RECOVERY_COLORS[index % RECOVERY_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* جدول کامل خطوط فرآوری */}
      <section className="glass-panel rounded-3xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800/80 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-white">جدول تجمیعی خطوط فرآوری و دانه‌بندی</h3>
          <span className="text-[11px] text-slate-400">واحد ارقام: تن متریک</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-right">
            <thead className="bg-slate-900/90 text-slate-400 text-xs">
              <tr>
                <th className="p-4">نام خط</th>
                <th className="p-4">دانه‌بندی محصول</th>
                <th className="p-4">تناژ شارژ شده</th>
                <th className="p-4">محصول پرعیار</th>
                <th className="p-4">محصول کم‌عیار</th>
                <th className="p-4">باطله</th>
                <th className="p-4">بازیابی پرعیار</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {PROCESSING_LINES.map((row) => (
                <tr key={row.line} className="hover:bg-slate-800/35 transition">
                  <td className="p-4 font-extrabold text-white">{row.line}</td>
                  <td className="p-4 font-mono text-xs text-sky-300">{row.sizes}</td>
                  <td className="p-4 font-bold text-indigo-300">{fmt(row.charged)}</td>
                  <td className="p-4 font-bold text-emerald-400">{fmt(row.highGrade)}</td>
                  <td className="p-4 font-bold text-amber-300">{fmt(row.lowGrade)}</td>
                  <td className="p-4 font-bold text-rose-400">{fmt(row.tailings)}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/15 text-emerald-300">
                      {row.recovery}٪
                    </span>
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-900/95 font-black text-white">
                <td className="p-4">جمع کل ۵ خط</td>
                <td className="p-4 text-slate-400">—</td>
                <td className="p-4 text-indigo-300">{fmt(allTotals.charged)}</td>
                <td className="p-4 text-emerald-400">{fmt(allTotals.highGrade)}</td>
                <td className="p-4 text-amber-300">{fmt(allTotals.lowGrade)}</td>
                <td className="p-4 text-rose-400">{fmt(allTotals.tailings)}</td>
                <td className="p-4 text-sky-300">
                  {((allTotals.highGrade / allTotals.charged) * 100).toFixed(1)}٪
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}