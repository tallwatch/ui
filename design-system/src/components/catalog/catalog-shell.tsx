"use client";

import { useThemeShortcut } from "@tallwatch/ui/hooks/use-theme-shortcut";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@tallwatch/ui/primitives/sidebar";
import { useTheme } from "next-themes";
import type { ReactNode } from "react";
import { CatalogBrand, CatalogSidebar } from "./catalog-sidebar";

// The app shell's frame: sidebar on the canvas, the page in a raised inset panel.
export function CatalogShell({ children }: { children: ReactNode }) {
  const { setTheme } = useTheme();
  useThemeShortcut(setTheme);

  return (
    <SidebarProvider>
      <CatalogSidebar />
      <SidebarInset>
        <div className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border px-3 md:hidden bg-background">
          <SidebarTrigger />
          <CatalogBrand />
        </div>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
