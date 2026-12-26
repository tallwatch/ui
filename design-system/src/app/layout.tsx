import { cn } from "@tallwatch/ui/lib/cn";
import { Toaster } from "@tallwatch/ui/primitives/sonner";
import { TooltipProvider } from "@tallwatch/ui/primitives/tooltip";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "next-themes";
import NextTopLoader from "nextjs-toploader";
import type { ReactNode } from "react";
import { CatalogFooter } from "@/components/catalog/catalog-footer";
import { CatalogShell } from "@/components/catalog/catalog-shell";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/components/seo/page-metadata";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning lang="en" className={cn(GeistSans.variable, "font-sans")}>
      <body suppressHydrationWarning>
        <NextTopLoader color="var(--chart-1)" height={2} showSpinner={false} shadow={false} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <TooltipProvider>
            <CatalogShell>{children}</CatalogShell>
            <CatalogFooter />
          </TooltipProvider>
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
