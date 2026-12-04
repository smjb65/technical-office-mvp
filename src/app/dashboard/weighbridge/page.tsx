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
import {
  Scale,
  Truck,
  ShoppingCart,
  BadgeDollarSign,
  Users,
  Search,
  MapPin,
  FileSpreadsheet,
} from "lucide-react";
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

const SCALE_COLORS = [
  "#38bdf8",
  "#34d399",
  "#818cf8",
  "#f59e0b",
  "#22d3ee",
  "#a78bfa",
  "#fb7185",
  "#94a3b8",
];

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
}

function LogisticsTooltip({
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

export default function WeighbridgePage() {
  const [selectedZone, setSelectedZone] = useState<string>("همه");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedScale, setSelectedScale] = useState<string>("all");

  const filteredContractors = useMemo(() => {
    if (selectedZone === "همه") return TOP_CONTRACTORS;
    return TOP_CONTRACTORS.filter((c) => c.zone === selectedZone);
  }, [selectedZone]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WEIGHBRIDGE_RECORDS.filter((r) => {
      const matchScale = selectedScale === "all" || r.scale === selectedScale;
      const matchQuery =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.plate.toLowerCase().includes(q) ||
        r.material.toLowerCase().includes(q) ||
        r.loader.toLowerCase().includes(q);
      return matchScale && matchQuery;
    });
  }, [searchQuery, selectedScale]);

  const totalSalesBuyers = SALES_BY_BUYER.reduce((s, b) => s + b.tons, 0);
  const totalPurchasesSellers = PURCHASES_BY_SELLER.reduce((s, p) => s + p.tons, 0);

  return (
    <div className="space-y-6">
      {/* هدر بخش */}
      <section className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-amber-500/20">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
            <Scale className="w-4 h-4" />
            <span>باسکول، حمل‌ونقل، فروش و پیمانکاران • تا {REPORT_META.reportDate}</span>
          </div>
          <h2 className="text-xl font-black text-white mt-1">
            پایش لجستیک، عملکرد ۸ باسکول و ناوگان استخراج
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300">
            قبوض باسکول ثبت‌شده:{" "}
            <strong className="text-sky-300">{fmt(REPORT_META.totalWeighbridgeTickets)}</strong>
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300">
            مجموع تناژ باسکول:{" "}
            <strong className="text-emerald-300">
              {REPORT_META.totalWeighbridgeTons.toLocaleString("fa-IR")} تن
            </strong>
          </span>
        </div>
      </section>

      {/* ۴ کارت KPI لجستیک و بازرگانی */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-emerald-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">مجموع فروش کنسانتره</span>
            <BadgeDollarSign className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(OPERATIONS_SUMMARY.totalSales)}{" "}
            <span className="text-xs text-slate-400 font-normal">تن</span>
          </div>
          <div className="text-[11px] text-emerald-300 mt-1.5">
            بزرگ‌ترین خریدار: فولاد سنگان
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-sky-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">مجموع خرید سنگ آهن</span>
            <ShoppingCart className="w-5 h-5 text-sky-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(OPERATIONS_SUMMARY.totalPurchases)}{" "}
            <span className="text-xs text-slate-400 font-normal">تن</span>
          </div>
          <div className="text-[11px] text-sky-300 mt-1.5">
            تأمین‌کنندگان اصلی: آسیا و میهن آلومینیوم
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-indigo-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">حمل کل سپراتوری</span>
            <Truck className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(OPERATIONS_SUMMARY.totalSeparatorTransport)}{" "}
            <span className="text-xs text-slate-400 font-normal">تن</span>
          </div>
          <div className="text-[11px] text-indigo-300 mt-1.5">
            خردایش مجدد: {fmt(OPERATIONS_SUMMARY.totalReCrushing)} تن
          </div>
        </div>

        <div className="glass-panel card-3d rounded-2xl p-5 border-t-2 border-t-amber-400/60">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs text-slate-400">ناوگان و پیمانکاران فعال</span>
            <Users className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {fmt(REPORT_META.totalContractors)}{" "}
            <span className="text-xs text-slate-400 font-normal">پیمانکار</span>
          </div>
          <div className="text-[11px] text-amber-300 mt-1.5">
            {fmt(REPORT_META.totalActiveDevices)} دستگاه فعال در ۴ محدوده
          </div>
        </div>
      </section>

      {/* نمودار ۸ باسکول + فروش به فولادسازان و خریدها */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 glass-panel rounded-3xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-extrabold text-white">
                عملکرد ۸ باسکول سایت (کد c تا j)
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                مجموع تناژ خالص توزین‌شده بر حسب تن (مرتب‌شده از بیشترین تردد)
              </p>
            </div>
            <span className="text-[11px] font-bold text-sky-400">پرترددترین: باسکول i</span>
          </div>

          <div className="h-72" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEIGHBRIDGE_SCALES}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="scale" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip content={<LogisticsTooltip unit="تن" />} />
                <Bar dataKey="tons" name="تناژ خالص" radius={[8, 8, 0, 0]}>
                  {WEIGHBRIDGE_SCALES.map((entry, idx) => (
                    <Cell key={entry.code} fill={SCALE_COLORS[idx % SCALE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* فروش به مشتریان و خرید از تأمین‌کنندگان */}
        <div className="xl:col-span-5 space-y-6">
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="text-sm font-extrabold text-white mb-1">
              فروش کنسانتره به تفکیک خریداران (جزئیات آبان)
            </h3>
            <p className="text-[11px] text-slate-400 mb-4">
              مجموع تناژ تفکیک‌شده: {fmt(totalSalesBuyers)} تن
            </p>
            <div className="space-y-3">
              {SALES_BY_BUYER.map((item) => {
                const pct = (item.tons / totalSalesBuyers) * 100;
                return (
                  <div key={item.buyer}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-slate-200">{item.buyer}</span>
                      <span className="text-emerald-400 font-extrabold">
                        {fmt(item.tons)} تن ({pct.toFixed(1)}٪)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-teal-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <h3 className="text-sm font-extrabold text-white mb-1">
              خرید سنگ آهن دانه‌بندی از تأمین‌کنندگان
            </h3>
            <p className="text-[11px] text-slate-400 mb-4">
              مجموع خرید ثبت‌شده: {fmt(totalPurchasesSellers)} تن
            </p>
            <div className="space-y-3">
              {PURCHASES_BY_SELLER.map((item) => {
                const pct = (item.tons / totalPurchasesSellers) * 100;
                return (
                  <div key={item.seller}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-slate-200">{item.seller}</span>
                      <span className="text-sky-400 font-extrabold">
                        {fmt(item.tons)} تن ({pct.toFixed(1)}٪)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-l from-sky-400 to-indigo-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* پیمانکاران برتر با فیلتر محدوده */}
      <section className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-extrabold text-white">
              رتبه‌بندی پیمانکاران برتر استخراج و حمل (آبان ۱۴۰۵)
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              تفکیک سپراتوری و کلوخه دستچین بر اساس کد باکس پیمانکار
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/70 p-1.5 rounded-2xl border border-slate-800">
            {["همه", ...MINING_ZONES.map((z) => z.zone)].map((zone) => (
              <button
                key={zone}
                type="button"
                onClick={() => setSelectedZone(zone)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedZone === zone
                    ? "bg-sky-500 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {zone}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3.5">
          {filteredContractors.map((c, idx) => (
            <div
              key={c.code}
              className="rounded-2xl p-4 bg-slate-900/75 border border-slate-800 hover:border-sky-500/40 card-3d"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-sky-500/15 text-sky-300">
                  {c.code}
                </span>
                <span className="text-[10px] font-bold text-slate-400">#{idx + 1}</span>
              </div>
              <div className="font-extrabold text-sm text-white truncate">{c.name}</div>
              <div className="inline-flex items-center gap-1 text-[11px] text-slate-400 mt-1">
                <MapPin className="w-3 h-3 text-amber-400" />
                <span>محدوده {c.zone}</span>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-end justify-between">
                <div className="text-[10px] text-slate-400">
                  <div>سپراتوری: {fmt(c.separatorTon)}</div>
                  {c.lumpTon > 0 && <div className="text-amber-300">کلوخه: {fmt(c.lumpTon)}</div>}
                </div>
                <div className="text-left">
                  <div className="text-base font-black text-emerald-400">{fmt(c.total)}</div>
                  <div className="text-[10px] text-slate-500">تن کل</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* جدول سوابق توزین باسکول با فیلتر و جستجو */}
      <section className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-sky-400" />
            <div>
              <h3 className="text-sm font-extrabold text-white">
                ریز قبوض ثبت‌شده باسکول (نمونه داده واقعی)
              </h3>
              <p className="text-[11px] text-slate-400">
                جستجو بر اساس شماره قبض، پلاک خودرو، نوع کالا یا دستگاه بارکننده
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedScale}
              onChange={(e) => setSelectedScale(e.target.value)}
              className="rounded-xl bg-slate-900/90 border border-slate-700/70 px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
            >
              <option value="all">همه باسکول‌ها</option>
              {WEIGHBRIDGE_SCALES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.scale} ({fmt(s.count)} قبض)
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو با پلاک، قبض یا کالا..."
                className="w-full rounded-xl bg-slate-900/90 border border-slate-700/70 pr-9 pl-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-right">
            <thead className="bg-slate-900/90 text-slate-400">
              <tr>
                <th className="p-3 rounded-tr-xl">شماره توزین</th>
                <th className="p-3">باسکول</th>
                <th className="p-3">تاریخ و ساعت</th>
                <th className="p-3">پلاک خودرو</th>
                <th className="p-3">نام کالا</th>
                <th className="p-3">دستگاه بارکننده</th>
                <th className="p-3">وزن پر (Kg)</th>
                <th className="p-3 rounded-tl-xl">وزن خالص (Kg)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filteredRecords.map((r) => (
                <tr key={r.id} className="hover:bg-slate-800/35 transition">
                  <td className="p-3 font-mono font-bold text-sky-300">{r.id}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 font-mono uppercase">
                      {r.scale}
                    </span>
                  </td>
                  <td className="p-3 text-slate-300">
                    {r.date} • {r.time}
                  </td>
                  <td className="p-3 font-semibold text-white">{r.plate}</td>
                  <td className="p-3 text-slate-200">{r.material}</td>
                  <td className="p-3 text-slate-400">{r.loader}</td>
                  <td className="p-3 text-slate-300">{fmt(r.grossKg)}</td>
                  <td className="p-3 font-black text-emerald-400">{fmt(r.netKg)}</td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-6 text-center text-slate-500">
                    هیچ قبض توزین منطبق با جستجوی شما یافت نشد.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}