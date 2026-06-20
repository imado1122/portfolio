import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Imade Boukrim | Cybersecurity Analyst & Network Technician",
  description: "Portfolio of Imade Boukrim — Digital Infrastructure Technician and Cybersecurity Analyst based in Casablanca, Morocco.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased" style={{ background: '#0a0f1e', color: '#e2e8f0' }}>
        {children}
      </body>
    </html>
  );
}
