"use client";

import { usePathname } from "next/navigation";
import NavigationBar from "@/Component/Nav";
import SiteFooter from "@/Component/Footer";

export default function HideFooterAndNav({ children }) {
  const path = usePathname();

  const hideLayout = path === "/login";

  return (
    <>
      {!hideLayout && <NavigationBar />}
      <main>{children}</main>
      {!hideLayout && <SiteFooter />}
    </>
  );
}
