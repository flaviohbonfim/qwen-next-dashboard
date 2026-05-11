import type { Metadata } from "next";
import "./globals.css";
import AuthProvider from "./providers";

export const metadata: Metadata = {
  title: "Finance Dashboard",
  description: "Dashboard Financeiro com Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-slate-950 text-slate-100">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
