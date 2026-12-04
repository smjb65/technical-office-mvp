"use client";

import { useState } from "react";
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
import { LAB_ANALYSIS } from "@/data/reportData";

export default function LabPage() {
  const [metric, setMetric] = useState<"fe" | "feo">("fe");
  const n = LAB_ANALYSIS.length;
  const avgHighFe = LAB_ANALYSIS.reduce((s, r) => s + r.highFe, 0) / n;
  const avgFeedFe = LAB_ANALYSIS.reduce((s, r) => s + r.feedFe, 0) / n;
  const avgHighFeO = LAB_ANALYSIS.reduce((s, r) => s + r.highFeO, 0) / n;
  const avgTail = LAB_ANALYSIS.reduce((s, r) => s + r.tail03Fe, 0) / n;
  const avgRatio = avgHighFe / avgHighFeO;

  return (
    <div className="space-y-6">
      {/* ۴ شاخص */}
      <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">میانگین پرعیار</div>
          <div className="text-xl font-black text-emerald-600 mt-1">{avgHighFe.toFixed(2)}٪ Fe</div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">میانگین خوراک</div>
          <div className="text-xl font-black text-sky-600 mt-1">{avgFeedFe.toFixed(2)}٪ Fe</div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">میانگین FeO / نسبت Fe/FeO</div>
          <div className="text-xl font-black text-indigo-600 mt-1">
            {avgHighFeO.toFixed(2)}٪ / {avgRatio.toFixed(1)}
          </div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">میانگین باطله 0-3</div>
          <div className="text-xl font-black text-rose-600 mt-1">{avgTail.toFixed(2)}٪ Fe</div>
        </div>
      </section>

      {/* نمودار ۱: روند Fe% یا FeO% + نمودار ۲: اتلاف باطله 0-3 و 0-10 */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 clean-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-slate-900">آنالیز روزانه آزمایشگاه</h3>
            <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setMetric("fe")}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  metric === "fe" ? "bg-slate-900 text-white" : "text-slate-600"
                }`}
              >
                Fe%
              </button>
              <button
                type="button"
                onClick={() => setMetric("feo")}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  metric === "feo" ? "bg-slate-900 text-white" : "text-slate-600"
                }`}
              >
                FeO%
              </button>
            </div>
          </div>

          <div className="h-80" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              {metric === "fe" ? (
                <LineChart data={LAB_ANALYSIS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="highFe" name="پرعیار" stroke="#059669" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="feedFe" name="خوراک" stroke="#0284c7" strokeWidth={2} />
                  <Line type="monotone" dataKey="lowFe" name="کم‌عیار" stroke="#d97706" strokeWidth={2} />
                </LineChart>
              ) : (
                <AreaChart data={LAB_ANALYSIS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Area type="monotone" dataKey="highFeO" name="FeO پرعیار" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.18} strokeWidth={2.5} />
                  <Area type="monotone" dataKey="feedFeO" name="FeO خوراک" stroke="#0284c7" fill="#0284c7" fillOpacity={0.12} strokeWidth={2} />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-4 clean-card rounded-2xl p-6">
          <h3 className="text-sm font-extrabold text-slate-900 mb-4">اتلاف عیار در باطله (0-3 و 0-10)</h3>
          <div className="h-80" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={LAB_ANALYSIS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="tail010Fe" name="باطله 0-10" stroke="#e11d48" fill="#e11d48" fillOpacity={0.16} strokeWidth={2} />
                <Area type="monotone" dataKey="tail03Fe" name="باطله 0-3" stroke="#f97316" fill="#f97316" fillOpacity={0.16} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* جدول کامل */}
      <section className="clean-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-right">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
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
            <tbody className="divide-y divide-slate-100">
              {LAB_ANALYSIS.map((r) => (
                <tr key={r.date} className="hover:bg-slate-50">
                  <td className="p-3.5 font-mono font-bold text-slate-900">1405/{r.date}</td>
                  <td className="p-3.5 text-sky-600 font-semibold">{r.feedFe.toFixed(2)}٪</td>
                  <td className="p-3.5 text-amber-600">{r.lowFe.toFixed(2)}٪</td>
                  <td className="p-3.5 text-emerald-600 font-black">{r.highFe.toFixed(2)}٪</td>
                  <td className="p-3.5 text-indigo-600">{r.highFeO.toFixed(2)}٪</td>
                  <td className="p-3.5 font-mono text-slate-700">{(r.highFe / r.highFeO).toFixed(2)}</td>
                  <td className="p-3.5 text-slate-600">{r.tail03Fe.toFixed(2)}٪</td>
                  <td className="p-3.5 text-rose-600 font-bold">{r.tail010Fe.toFixed(2)}٪</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}