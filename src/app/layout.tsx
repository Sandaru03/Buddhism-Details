import type { Metadata } from "next";
import { Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";

const notoSansSinhala = Noto_Sans_Sinhala({ 
  subsets: ["latin", "sinhala"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-sinhala',
});

export const metadata: Metadata = {
  title: "බෞද්ධ කටයුතු තොරතුරු පද්ධතිය",
  description: "Buddhist Affairs & Dhamma School Information System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="si">
      <body className={`${notoSansSinhala.variable} ${notoSansSinhala.className} antialiased min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
