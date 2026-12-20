
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UNIV TALK | 대학 커뮤니티",
  description: "수험생, 재학생, 졸업생이 함께하는 대학 정보 커뮤니티",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
