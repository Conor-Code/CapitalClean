"use client";

import { usePathname } from "next/navigation";

export function HideOnResidential({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/residential")) return null;
  return <>{children}</>;
}