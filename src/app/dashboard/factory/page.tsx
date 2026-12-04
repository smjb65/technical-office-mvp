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
import { FACTORY_DAILY_RECENT, FACTORY_MONTHLY, FACTORY_PHASES } from "@/data/reportData";

const fmt = (n: number) => Math.round(n).toLocaleString("fa-IR");
const toHours = (min: number) => Number((min / 60).toFixed(1));

export default function FactoryPage() {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>("all");
  const [dailyMode, setDailyMode] = useState<"tonnage" | "grade">("tonnage");

  const activePhases = useMemo(
    () => (selectedPhaseId === "all" ? FACTORY_PHASES : FACTORY_PHASES.filter((p) => p.id === selectedPhaseId)),
    [selectedPhaseId]
  );

  const summary = useMemo(() => {
    const feed = activePhases.reduce((s, p) => s + p.feed, 0);
    const product = activePhases.reduce((s, p) => s + p.product, 0);
    const tailings = activePhases.reduce((s, p) => s + p.tailings, 0);
    const opHrs = toHours(activePhases.reduce((s, p) => s + p.opStopMin, 0));
    const mechHrs = toHours(activePhases.reduce((s, p) => s + p.mechStopMin, 0));
    const outFe = activePhases.reduce((s, p) => s + p.outFe, 0) / activePhases.length;
    return { feed, product, tailings, opHrs, mechHrs, outFe, recovery: (product / feed) * 100 };
  }, [activePhases]);

  const downtimeData = useMemo(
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
      {/* بنر کارخانه (public/images/factory.jpg) */}
      <section className="relative rounded-3xl overflow-hidden bg-slate-900 min-h-[140px] flex items-end p-6 border border-slate-200">
        <img
          src="/images/mine-login.png"
          alt="کارخانه کنسانتره"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-slate-900/80 via-slate-900/40 to-transparent" />
        <div className="relative z-10 w-full flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-xl font-black text-white">کارخانه کنسانتره (فاز ۱ تا ۴)</h2>
          <div className="flex flex-wrap gap-1.5 bg-white/95 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setSelectedPhaseId("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                selectedPhaseId === "all" ? "bg-slate-900 text-white" : "text-slate-600"
              }`}
            >
              همه
            </button>
            {FACTORY_PHASES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPhaseId(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  selectedPhaseId === p.id ? "bg-slate-900 text-white" : "text-slate-600"
                }`}
              >
                {p.shortName}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ۴ شاخص */}
      <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">خوراک</div>
          <div className="text-xl font-black text-slate-900 mt-1">{fmt(summary.feed)} تن</div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">کنسانتره</div>
          <div className="text-xl font-black text-emerald-600 mt-1">{fmt(summary.product)} تن</div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">عیار / بازیابی</div>
          <div className="text-xl font-black text-sky-600 mt-1">
            {summary.outFe.toFixed(1)}٪ / {summary.recovery.toFixed(1)}٪
          </div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">توقفات (عملیاتی / مکانیکی)</div>
          <div className="text-xl font-black text-rose-600 mt-1">
            {summary.opHrs} / {summary.mechHrs} س
          </div>
        </div>
      </section>

      {/* نمودار ۱: مقایسه فازها + نمودار ۲: تحلیل توقفات عملیاتی و مکانیکی */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 clean-card rounded-2xl p-6">
          <h3 className="text-sm font-extrabold text-slate-900 mb-4">مقایسه خوراک، محصول و باطله فازها (تن)</h3>
          <div className="h-72" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FACTORY_PHASES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="shortName" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="feed" name="خوراک" fill="#0284c7" radius={[6, 6, 0, 0]} />
                <Bar dataKey="product" name="کنسانتره" fill="#059669" radius={[6, 6, 0, 0]} />
                <Bar dataKey="tailings" name="باطله" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-5 clean-card rounded-2xl p-6">
          <h3 className="text-sm font-extrabold text-slate-900 mb-4">توقفات عملیاتی در برابر مکانیکی (ساعت)</h3>
          <div className="h-72" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={downtimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="opHours" name="عملیاتی" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                <Bar dataKey="mechHours" name="مکانیکی" fill="#e11d48" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* نمودار ۳: پایش ۱۴ روز اخیر (سوییچ تناژ / عیار) + جدول ماهانه */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 clean-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-slate-900">پایش روزانه (۲۲ آبان تا ۵ آذر)</h3>
            <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setDailyMode("tonnage")}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  dailyMode === "tonnage" ? "bg-slate-900 text-white" : "text-slate-600"
                }`}
              >
                تناژ
              </button>
              <button
                type="button"
                onClick={() => setDailyMode("grade")}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  dailyMode === "grade" ? "bg-slate-900 text-white" : "text-slate-600"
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
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Area type="monotone" dataKey="feed" name="خوراک" stroke="#0284c7" fill="#0284c7" fillOpacity={0.14} strokeWidth={2} />
                  <Area type="monotone" dataKey="product" name="کنسانتره" stroke="#059669" fill="#059669" fillOpacity={0.2} strokeWidth={2} />
                </AreaChart>
              ) : (
                <LineChart data={FACTORY_DAILY_RECENT}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis domain={[48, 70]} stroke="#64748b" fontSize={11} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="outFe" name="عیار کنسانتره" stroke="#059669" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="inFe" name="عیار خوراک" stroke="#0284c7" strokeWidth={2} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-5 clean-card rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-extrabold text-slate-900">عملکرد ماهانه (۱۴۰۵)</h3>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-xs text-right">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="p-3">ماه</th>
                  <th className="p-3">خوراک</th>
                  <th className="p-3">محصول</th>
                  <th className="p-3">بازیابی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {FACTORY_MONTHLY.map((m) => (
                  <tr key={m.month} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">{m.month}</td>
                    <td className="p-3 text-slate-600">{fmt(m.feed)}</td>
                    <td className="p-3 font-bold text-emerald-600">{fmt(m.product)}</td>
                    <td className="p-3 font-bold text-sky-600">{((m.product / m.feed) * 100).toFixed(1)}٪</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}