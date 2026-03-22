import type { ReactNode } from "react";

// Minimal root layout required by Next.js.
// The [locale]/layout.tsx provides the actual <html> and <body> elements.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
