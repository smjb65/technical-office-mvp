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
  Cell,
} from "recharts";
import { Search } from "lucide-react";
import {
  MINING_ZONES,
  OPERATIONS_SUMMARY,
  PURCHASES_BY_SELLER,
  REPORT_META,
  SALES_BY_BUYER,
  TOP_CONTRACTORS,
  WEIGHBRIDGE_RECORDS,
  WEIGHBRIDGE_SCALES,
} from "@/data/reportData";

const fmt = (n: number) => Math.round(n).toLocaleString("fa-IR");
const SCALE_COLORS = ["#0284c7", "#059669", "#4f46e5", "#d97706", "#0891b2", "#7c3aed", "#e11d48", "#64748b"];

export default function WeighbridgePage() {
  const [zone, setZone] = useState("همه");
  const [query, setQuery] = useState("");
  const [selectedScale, setSelectedScale] = useState("all");

  const contractors = useMemo(
    () => (zone === "همه" ? TOP_CONTRACTORS : TOP_CONTRACTORS.filter((c) => c.zone === zone)),
    [zone]
  );

  const records = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WEIGHBRIDGE_RECORDS.filter((r) => {
      const okScale = selectedScale === "all" || r.scale === selectedScale;
      const okQuery = !q || r.id.includes(q) || r.plate.includes(q) || r.material.includes(q);
      return okScale && okQuery;
    });
  }, [query, selectedScale]);

  return (
    <div className="space-y-6">
      {/* ۴ شاخص */}
      <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">فروش کنسانتره</div>
          <div className="text-xl font-black text-emerald-600 mt-1">{fmt(OPERATIONS_SUMMARY.totalSales)} تن</div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">خرید سنگ آهن</div>
          <div className="text-xl font-black text-sky-600 mt-1">{fmt(OPERATIONS_SUMMARY.totalPurchases)} تن</div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">قبوض باسکول</div>
          <div className="text-xl font-black text-slate-900 mt-1">{fmt(REPORT_META.totalWeighbridgeTickets)}</div>
        </div>
        <div className="clean-card card-3d rounded-2xl p-5">
          <div className="text-xs text-slate-500">پیمانکاران / دستگاه‌ها</div>
          <div className="text-xl font-black text-amber-600 mt-1">
            {REPORT_META.totalContractors} / {REPORT_META.totalActiveDevices}
          </div>
        </div>
      </section>

      {/* نمودار ۱: ۸ باسکول + نمودار ۲: فروش به خریداران */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 clean-card rounded-2xl p-6">
          <h3 className="text-sm font-extrabold text-slate-900 mb-4">تناژ خالص ۸ باسکول (تن)</h3>
          <div className="h-72" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEIGHBRIDGE_SCALES}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="scale" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip />
                <Bar dataKey="tons" name="تناژ خالص" radius={[6, 6, 0, 0]}>
                  {WEIGHBRIDGE_SCALES.map((s, i) => (
                    <Cell key={s.code} fill={SCALE_COLORS[i % SCALE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-5 clean-card rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 mb-3">فروش به خریداران (آبان)</h3>
            <div className="h-44" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SALES_BY_BUYER} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#64748b" fontSize={10} />
                  <YAxis dataKey="buyer" type="category" stroke="#334155" fontSize={10} width={92} />
                  <Tooltip />
                  <Bar dataKey="tons" name="تناژ" fill="#059669" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <h4 className="text-xs font-extrabold text-slate-900 mb-2">خرید سنگ آهن</h4>
            <div className="space-y-1.5">
              {PURCHASES_BY_SELLER.map((s) => (
                <div key={s.seller} className="flex justify-between text-xs">
                  <span className="text-slate-600">{s.seller}</span>
                  <span className="font-bold text-sky-600">{fmt(s.tons)} تن</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* پیمانکاران برتر */}
      <section className="clean-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-extrabold text-slate-900">پیمانکاران برتر</h3>
          <div className="flex flex-wrap gap-1.5">
            {["همه", ...MINING_ZONES.map((z) => z.zone)].map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZone(z)}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  zone === z ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                {z}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3">
          {contractors.map((c) => (
            <div key={c.code} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 card-3d">
              <div className="text-[10px] font-mono text-sky-600 font-bold">{c.code}</div>
              <div className="text-xs font-extrabold text-slate-900 mt-0.5 truncate">{c.name}</div>
              <div className="flex items-center justify-between mt-2 text-xs">
                <span className="text-slate-500">{c.zone}</span>
                <span className="font-black text-emerald-600">{fmt(c.total)} تن</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ریز قبوض */}
      <section className="clean-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-extrabold text-slate-900">سوابق توزین باسکول</h3>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedScale}
              onChange={(e) => setSelectedScale(e.target.value)}
              className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-700"
            >
              <option value="all">همه باسکول‌ها</option>
              {WEIGHBRIDGE_SCALES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.scale}
                </option>
              ))}
            </select>
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجو با پلاک یا قبض..."
                className="w-full rounded-xl bg-slate-50 border border-slate-200 pr-9 pl-3 py-2 text-xs focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-right">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-3">شماره قبض</th>
                <th className="p-3">باسکول</th>
                <th className="p-3">تاریخ</th>
                <th className="p-3">پلاک</th>
                <th className="p-3">کالا</th>
                <th className="p-3">وزن خالص (Kg)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="p-3 font-mono font-bold text-sky-600">{r.id}</td>
                  <td className="p-3 font-mono uppercase text-slate-600">{r.scale}</td>
                  <td className="p-3 text-slate-600">{r.date} - {r.time}</td>
                  <td className="p-3 font-semibold text-slate-900">{r.plate}</td>
                  <td className="p-3 text-slate-700">{r.material}</td>
                  <td className="p-3 font-black text-emerald-600">{fmt(r.netKg)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}