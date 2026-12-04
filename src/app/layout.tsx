import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "معادن سنگ آهن احیاء سپاهان | سامانه پایش دفتر فنی",
  description: "داشبورد مانیتورینگ معادن سنگ آهن احیاء سپاهان",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazir.className} antialiased bg-[#f4f7fb] text-slate-900`}>
        {children}
      </body>
    </html>
  );
}