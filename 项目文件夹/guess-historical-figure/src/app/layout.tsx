import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "猜历史人物",
  description: "古风多人实时问答游戏，通过是非问题协作猜测中国古代人物",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col hydrangea-bg">
        {children}
      </body>
    </html>
  );
}
