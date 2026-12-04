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
import { PROCESSING_LINES } from "@/data/reportData";

const fmt = (n: number) => Math.round(n).toLocaleString("fa-IR");
const RECOVERY_COLORS = ["#0284c7", "#059669", "#4f46e5", "#d97706", "#7c3aed"];

export default function ProcessingPage() {
  const [selectedLine, setSelectedLine] = useState<string>("all");

  const activeLines = useMemo(
    () => (selectedLine === "all" ? PROCESSING_LINES : PROCESSING_LINES.filter((l) => l.short === selectedLine)),
    [selectedLine]
  );

  const totals = useMemo(() => {
    const charged = activeLines.reduce((s, l) => s + l.charged, 0);
    const highGrade = activeLines.reduce((s, l) => s + l.highGrade, 0);
    const lowGrade = activeLines.reduce((s, l) => s + l.lowGrade, 0);
    const tailings = activeLines.reduce((s, l) => s + l.tailings, 0);
    return { charged, highGrade, lowGrade, tailings };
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
      {/* فیلتر خطوط */}
      <section className="clean-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-black text-slate-900">خطوط فرآوری و دانه‌بندی</h2>
        <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setSelectedLine("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              selectedLine === "all" ? "bg-slate-900 text-white" : "text-slate-600"
            }`}
          >
            همه
          </button>
          {PROCESSING_LINES.map((l) => (
            <button
              key={l.short}
              type="button"
              onClick={() => setSelectedLine(l.short)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                selectedLine === l.short ? "bg-slate-900 text-white" : "text-slate-600"
              }`}
            >
              {l.short}
            </button>
          ))}
        </div>
      </section>

      {/* ۴ شاخص */}
      <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">شارژ شده</div>
          <div className="text-xl font-black text-slate-900 mt-1">{fmt(totals.charged)} تن</div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">محصول پرعیار</div>
          <div className="text-xl font-black text-emerald-600 mt-1">{fmt(totals.highGrade)} تن</div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">محصول کم‌عیار</div>
          <div className="text-xl font-black text-amber-600 mt-1">{fmt(totals.lowGrade)} تن</div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">باطله</div>
          <div className="text-xl font-black text-rose-600 mt-1">{fmt(totals.tailings)} تن</div>
        </div>
      </section>

      {/* کارت‌های ۵ خط با نوار تفکیک خروجی */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {PROCESSING_LINES.map((l) => {
          const totalOut = l.highGrade + l.lowGrade + l.tailings || 1;
          const active = selectedLine === l.short;
          return (
            <button
              key={l.line}
              type="button"
              onClick={() => setSelectedLine(active ? "all" : l.short)}
              className={`text-right clean-card card-3d rounded-2xl p-4 cursor-pointer ${
                active ? "ring-2 ring-sky-500 border-sky-400" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-black text-slate-900">{l.short}</span>
                <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                  {l.sizes}
                </span>
              </div>
              <div className="text-xs text-slate-500 mb-3">شارژ: {fmt(l.charged)} تن</div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden flex mb-3">
                <div className="bg-emerald-500 h-full" style={{ width: `${(l.highGrade / totalOut) * 100}%` }} />
                <div className="bg-amber-400 h-full" style={{ width: `${(l.lowGrade / totalOut) * 100}%` }} />
                <div className="bg-rose-500 h-full" style={{ width: `${(l.tailings / totalOut) * 100}%` }} />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">بازیابی پرعیار</span>
                <span className="font-black text-sky-600">{l.recovery}٪</span>
              </div>
            </button>
          );
        })}
      </section>

      {/* نمودار ۱: مقایسه تناژ خطوط + نمودار ۲: رتبه‌بندی بازیابی پرعیار */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 clean-card rounded-2xl p-6">
          <h3 className="text-sm font-extrabold text-slate-900 mb-4">مقایسه تناژ خطوط ۱ تا ۶ (تن)</h3>
          <div className="h-80" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PROCESSING_LINES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="short" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="charged" name="شارژ" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="highGrade" name="پرعیار" fill="#059669" radius={[6, 6, 0, 0]} />
                <Bar dataKey="lowGrade" name="کم‌عیار" fill="#d97706" radius={[6, 6, 0, 0]} />
                <Bar dataKey="tailings" name="باطله" fill="#e11d48" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-4 clean-card rounded-2xl p-6">
          <h3 className="text-sm font-extrabold text-slate-900 mb-4">بازیابی پرعیار هر خط (%)</h3>
          <div className="h-80" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PROCESSING_LINES} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" domain={[0, 100]} stroke="#64748b" fontSize={11} />
                <YAxis dataKey="short" type="category" stroke="#334155" fontSize={12} width={48} />
                <Tooltip />
                <Bar dataKey="recovery" name="بازیابی (%)" radius={[0, 8, 8, 0]}>
                  {PROCESSING_LINES.map((entry, idx) => (
                    <Cell key={entry.short} fill={RECOVERY_COLORS[idx % RECOVERY_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* جدول کامل با جمع کل */}
      <section className="clean-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-right">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-4">خط</th>
                <th className="p-4">دانه‌بندی</th>
                <th className="p-4">شارژ (تن)</th>
                <th className="p-4">پرعیار (تن)</th>
                <th className="p-4">کم‌عیار (تن)</th>
                <th className="p-4">باطله (تن)</th>
                <th className="p-4">بازیابی</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PROCESSING_LINES.map((row) => (
                <tr key={row.line} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">{row.line}</td>
                  <td className="p-4 font-mono text-xs text-slate-500">{row.sizes}</td>
                  <td className="p-4 font-semibold text-slate-800">{fmt(row.charged)}</td>
                  <td className="p-4 font-bold text-emerald-600">{fmt(row.highGrade)}</td>
                  <td className="p-4 text-amber-600">{fmt(row.lowGrade)}</td>
                  <td className="p-4 text-rose-600">{fmt(row.tailings)}</td>
                  <td className="p-4 font-bold text-sky-600">{row.recovery}٪</td>
                </tr>
              ))}
              <tr className="bg-slate-100/80 font-black text-slate-900">
                <td className="p-4">جمع کل</td>
                <td className="p-4">—</td>
                <td className="p-4">{fmt(allTotals.charged)}</td>
                <td className="p-4 text-emerald-700">{fmt(allTotals.highGrade)}</td>
                <td className="p-4 text-amber-700">{fmt(allTotals.lowGrade)}</td>
                <td className="p-4 text-rose-700">{fmt(allTotals.tailings)}</td>
                <td className="p-4 text-sky-700">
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