import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "小さなお店のサイト（microCMSの公開通知のデモ）",
  description: "microCMSで公開したお知らせが、サイトにいつ反映されるかを確かめるデモ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
