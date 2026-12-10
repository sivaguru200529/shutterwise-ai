"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

/**
 * Provides full-viewport locked flex framing specifically for the /chat workspace
 * while keeping normal document scrolling and the shared Footer intact on all other routes.
 */
export function AppViewportShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isChatRoute = pathname === "/chat" || pathname.startsWith("/chat/");

  if (isChatRoute) {
    return (
      <div className="flex h-dvh flex-col overflow-hidden bg-[#121212]">
        <Navbar />
        <main className="flex-1 min-h-0 flex flex-col overflow-hidden">{children}</main>
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-col bg-[#121212]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
