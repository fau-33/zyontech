const quickLinks = [
  { label: "Soluções", href: "#solucoes" },
  { label: "Processo", href: "#processo" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Acompanhar", href: "#acompanhar" },
  { label: "Contato", href: "#contato" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#253047] bg-[#080B12] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#"
              className="text-lg font-semibold tracking-tight text-[#F5F7FF]"
            >
              zyontech<span className="text-[#386BFF]">.</span>
            </a>
            <p className="mt-2 text-sm text-[#99A5BC]">
              © 2026 ZyonTech. Tecnologia com propósito.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#99A5BC] transition-colors hover:text-[#F5F7FF]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://portfolio-flavio-phi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#7D9EFF] transition-colors hover:text-[#F5F7FF]"
            >
              Portfólio externo
            </a>
            <a
              href="https://github.com/fau-33"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#7D9EFF] transition-colors hover:text-[#F5F7FF]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
