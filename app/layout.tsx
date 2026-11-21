import type { ReactNode } from "react";
import { BRAND } from "@/lib/agent-config";

export const metadata = {
  title: `${BRAND.name} — pay-per-call tools for AI agents`,
  description: BRAND.tagline,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
          background: "#0b0e14",
          color: "#e6e9ef",
        }}
      >
        {children}
      </body>
    </html>
  );
}
