import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuddyUs OKR管理ツール",
  description: "組織図・OKR管理ツール - BuddyUs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
