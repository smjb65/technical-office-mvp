import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "سامانه هوشمند پایش دفتر فنی | گزارش ۱۴۰۵/۰۹/۰۵",
  description: "داشبورد مانیتورینگ معدن، خطوط فرآوری، کارخانه کنسانتره، باسکول و آزمایشگاه",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="dark">
      <body className={`${vazir.className} antialiased selection:bg-sky-500/30`}>
        {children}
      </body>
    </html>
  );
}