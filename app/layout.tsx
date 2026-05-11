import type { Metadata } from "next";
import "./globals.css";
import AuthProvider, { ThemeProvider } from "./providers";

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
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased transition-colors duration-300">
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
