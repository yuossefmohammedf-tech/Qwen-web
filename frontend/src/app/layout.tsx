import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "منظومة إنجاز | Order Enjaz",
  description: "نظام إدارة وتسوية طلبات الوكلاء المالية",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-gray-50 dark:bg-dark-bg min-h-screen">
        <div className="max-w-[98%] mx-auto">{children}</div>
      </body>
    </html>
  );
}
