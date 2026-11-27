"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import { Footer } from "./footer";

/** Public navigation and footer are hidden on the standalone admin interface. */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <>
      {!isAdmin ? <Navbar /> : null}
      {children}
      {!isAdmin ? <Footer /> : null}
    </>
  );
}
