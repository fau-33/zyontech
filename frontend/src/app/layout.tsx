import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZyonTech — Estratégia. Design. Tecnologia.",
  description:
    "Criamos landing pages, sites e sistemas que conectam sua marca às oportunidades certas. Do primeiro clique à próxima grande ideia.",
  applicationName: "ZyonTech",
  openGraph: {
    title: "ZyonTech — Estratégia. Design. Tecnologia.",
    description:
      "Criamos landing pages, sites e sistemas que conectam sua marca às oportunidades certas. Do primeiro clique à próxima grande ideia.",
    siteName: "ZyonTech",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#080B12] text-[#F5F7FF] font-sans selection:bg-[#386BFF]/30 selection:text-[#F5F7FF]">
        {children}
      </body>
    </html>
  );
}
