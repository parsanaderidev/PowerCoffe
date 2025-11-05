import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-vazirmatn",
  display: "swap"
});

export const metadata: Metadata = {
  title: "منوی کافه ورزشی | PowerCafe",
  description: "منوی غذاها و نوشیدنی‌های سالم برای ورزشکاران در کافه PowerCafe."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${vazirmatn.variable} font-sans bg-black text-white min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
