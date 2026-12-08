import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ján Kučera — Full-stack developer",
  description:
    "Ján Kučera tvorí digitálne produkty od prvého návrhu až po spoľahlivý backend. Next.js, PHP a MySQL.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sk">
      <body>{children}</body>
    </html>
  );
}
