"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Soluções", href: "#solucoes" },
  { label: "Processo", href: "#processo" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Acompanhar", href: "#acompanhar" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#253047] bg-[#080B12]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="text-lg font-semibold tracking-tight text-[#F5F7FF] transition-opacity hover:opacity-90"
        >
          zyontech<span className="text-[#386BFF]">.</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#99A5BC] transition-colors hover:text-[#F5F7FF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex">
          <a
            href="#contato"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-[#386BFF] px-4 text-sm font-medium text-[#F5F7FF] transition-colors hover:bg-[#507FFF]"
          >
            Vamos conversar
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#253047] bg-[#101622] text-[#F5F7FF] transition-colors hover:border-[#7D9EFF] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#253047] bg-[#080B12] px-4 py-4 md:hidden">
          <nav
            aria-label="Navegação móvel"
            className="flex flex-col space-y-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-[#99A5BC] transition-colors hover:bg-[#101622] hover:text-[#F5F7FF]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#contato"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-[#386BFF] px-4 text-sm font-medium text-[#F5F7FF] transition-colors hover:bg-[#507FFF]"
              >
                Vamos conversar
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
