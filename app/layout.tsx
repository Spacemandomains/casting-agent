import type { ReactNode } from "react";
import { BRAND } from "@/lib/agent-config";

export const metadata = {
  title: `${BRAND.name} — AI casting for independent filmmakers`,
  description: BRAND.tagline,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Georgia, 'Times New Roman', serif",
          background:
            "radial-gradient(900px 500px at 85% -10%, #ffe3b3 0%, transparent 60%), radial-gradient(700px 500px at -10% 20%, #ffd9d2 0%, transparent 55%), #fff8ec",
          color: "#2b2118",
        }}
      >
        {children}
      </body>
    </html>
  );
}
