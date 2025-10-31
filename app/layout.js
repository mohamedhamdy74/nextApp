import { Cairo } from "next/font/google";
import "./globals.css";
import HideFooterAndNav from "@/Component/HideNav_Footer";
const cairoFont = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "تطبيق Next الجديد",
  description: "تم إنشاؤه بواسطة create next app",
};

export default function LayoutRa2isi({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairoFont.variable} antialiased`}>
        <HideFooterAndNav>{children}</HideFooterAndNav>
      </body>
    </html>
  );
}
