import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./theme-dark.css";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { PRODUCT_NAME, TAGLINE } from "@/lib/format";

export const metadata: Metadata = {
  title: { default: `${PRODUCT_NAME} — ${TAGLINE}`, template: `%s · ${PRODUCT_NAME}` },
  description: `${PRODUCT_NAME} for ${TAGLINE}: section-wise, half-length and full-length mock tests for UPSC CSE Prelims with analytics, rankings and a syllabus-based study plan.`,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The inline script sets the "dark" class before first paint, so the server HTML and the client differ there.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
