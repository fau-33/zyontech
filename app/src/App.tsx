import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Target,
  Zap,
  Palette,
  Package,
  Check,
  ArrowRight,
  Phone,
  Menu,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ─── helpers ─── */
const waLink =
  "https://wa.me/5571992068034?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20serviços%20da%20ZyonTech.";

const openWA = () => window.open(waLink, "_blank", "noopener,noreferrer");

/* ─── Navigation ─── */
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Diferenciais", href: "#diferenciais" },
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
    { label: "Portfólio", href: "#portfolio" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(10,10,10,0.85)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.05)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto w-full px-6 flex items-center justify-between">
        <a
          href="#hero"
          className="font-mono text-xl font-bold text-[#F0F0F0] tracking-wide"
        >
          ZyonTech
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#5A5A5A] hover:text-[#F0F0F0] transition-colors duration-200 text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={openWA}
            className="bg-gold text-[#0A0A0A] px-5 py-2 rounded-md text-sm font-semibold hover:bg-gold-hover transition-colors"
          >
            WhatsApp
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#F0F0F0]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute top-[72px] left-0 right-0 bg-[rgba(10,10,10,0.95)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.05)] md:hidden">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[#8A8A8A] hover:text-[#F0F0F0] transition-colors text-base"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                openWA();
              }}
              className="bg-gold text-[#0A0A0A] px-5 py-3 rounded-md text-sm font-semibold hover:bg-gold-hover transition-colors w-full"
            >
              WhatsApp
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ─── WhatsApp Float Button ─── */
function WhatsAppFloat() {
  return (
    <button
      onClick={openWA}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-whatsapp rounded-full flex items-center justify-center shadow-whatsapp hover:scale-110 transition-transform duration-200 animate-pulse-gold"
      aria-label="Fale pelo WhatsApp"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </button>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Split headline animation
      if (headlineRef.current) {
        const text = headlineRef.current.innerText;
        headlineRef.current.innerHTML = "";
        const chars = text.split("");
        chars.forEach((char) => {
          const span = document.createElement("span");
          span.innerText = char === " " ? "\u00A0" : char;
          span.style.display = "inline-block";
          span.style.opacity = "0";
          headlineRef.current!.appendChild(span);
        });

        tl.to(
          headlineRef.current.children,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.03,
            ease: "power3.out",
          },
          0.2,
        );
      }

      tl.fromTo(
        subRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        0.8,
      );

      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
        1.0,
      );

      tl.fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        1.5,
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Video background (Arquivo Local) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-dark-texture.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,10,10,0.3)] to-[rgba(10,10,10,0.85)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-[900px] mx-auto">
        <h1
          ref={headlineRef}
          className="font-display text-[56px] md:text-[96px] font-extrabold text-[#F0F0F0] uppercase tracking-[-0.03em] leading-[1.0] mb-8"
        >
          Sites que Convertem.
        </h1>

        <p
          ref={subRef}
          className="text-lg md:text-2xl text-[#8A8A8A] font-normal leading-relaxed mb-10 max-w-[700px] mx-auto opacity-0"
        >
          Landing pages e sistemas desenvolvidos para transformar visitantes em
          clientes. Performance, design e resultados em um só lugar.
        </p>

        <button
          ref={ctaRef}
          onClick={openWA}
          className="opacity-0 bg-gold text-[#0A0A0A] px-10 py-5 rounded-md text-lg font-semibold hover:bg-gold-hover transition-all duration-300 inline-flex items-center gap-3 hover:shadow-gold-lg"
        >
          Fale no WhatsApp
          <ArrowRight size={20} />
        </button>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
      >
        <span className="text-xs text-[#5A5A5A] font-mono uppercase tracking-widest">
          Scroll
        </span>
        <div className="w-[1px] h-[20px] bg-gold animate-pulse-line" />
      </div>
    </section>
  );
}

/* ─── Diferenciais Section ─── */
function DiferenciaisSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".diferencial-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const diferenciais = [
    {
      icon: Target,
      title: "Conversão Focada",
      desc: "Cada elemento é pensado para guiar o visitante até a ação. Design estratégico, não decorativo.",
    },
    {
      icon: Zap,
      title: "Performance Extrema",
      desc: "Sites que carregam em menos de 2 segundos. Otimização técnica que o Google ama e seus clientes agradecem.",
    },
    {
      icon: Palette,
      title: "Design Premium",
      desc: "Interface moderna, responsiva e memorável. Seu site como cartão de visitas digital de alto nível.",
    },
    {
      icon: Package,
      title: "Entrega Completa",
      desc: "Do conceito ao ar. Hospedagem, domínio, SSL e suporte. Você foca no negócio, a gente cuida do resto.",
    },
  ];

  return (
    <section
      id="diferenciais"
      ref={sectionRef}
      className="py-[120px] bg-[#0A0A0A]"
    >
      <div className="max-w-[900px] mx-auto px-6">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F0F0F0] text-center mb-16 tracking-[-0.02em]">
          Diferenciais que Geram Resultados
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {diferenciais.map((d, i) => (
            <div
              key={i}
              className="diferencial-card group border border-[rgba(255,255,255,0.08)] rounded-lg p-8 hover:-translate-y-1 hover:border-gold hover:shadow-card-hover transition-all duration-300 bg-[#141414]"
            >
              <d.icon className="w-12 h-12 text-gold mb-5" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold text-[#F0F0F0] mb-3">
                {d.title}
              </h3>
              <p className="text-base text-[#8A8A8A] leading-relaxed">
                {d.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Serviços Section ─── */
function ServicosSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".servico-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const servicos = [
    {
      image: "/images/servico-sites.jpg",
      title: "Sites Institucionais",
      desc: "Presença digital profissional que transmite autoridade e confiança.",
      features: [
        "Design exclusivo",
        "Responsivo",
        "SEO otimizado",
        "Painel administrativo",
      ],
    },
    {
      image: "/images/servico-landing.jpg",
      title: "Landing Pages",
      desc: "Páginas de alta conversão para campanhas, lançamentos e captura de leads.",
      features: [
        "Copy persuasiva",
        "A/B testing",
        "Integração com ads",
        "Analytics completo",
      ],
    },
    {
      image: "/images/servico-sistemas.jpg",
      title: "Sistemas Web",
      desc: "Aplicações sob medida para automatizar processos e escalar seu negócio.",
      features: [
        "Interface intuitiva",
        "Banco de dados",
        "API integrada",
        "Escalável",
      ],
    },
  ];

  return (
    <section id="servicos" ref={sectionRef} className="py-[120px] bg-[#111111]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F0F0F0] mb-6 tracking-[-0.02em]">
            Nossos Serviços
          </h2>
          <p className="text-xl text-[#8A8A8A] max-w-[600px] mx-auto">
            Soluções digitais completas para empresas que querem crescer online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {servicos.map((s, i) => (
            <div
              key={i}
              className="servico-card group bg-[#141414] rounded-lg overflow-hidden border border-[rgba(255,255,255,0.08)] hover:border-gold hover:shadow-card-hover transition-all duration-300"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-[#F0F0F0] mb-3">
                  {s.title}
                </h3>
                <p className="text-[#8A8A8A] mb-5">{s.desc}</p>
                <ul className="space-y-2 mb-6">
                  {s.features.map((f, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-3 text-sm text-[#8A8A8A]"
                    >
                      <Check className="w-4 h-4 text-gold flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={openWA}
                  className="text-gold text-sm font-medium hover:text-gold-hover transition-colors inline-flex items-center gap-2"
                >
                  Saiba Mais <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Processo Section ─── */
function ProcessoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".processo-step",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    {
      num: "01",
      title: "Descoberta",
      desc: "Entendemos seu negócio, público e objetivos. Pesquisa de mercado e análise de concorrência.",
    },
    {
      num: "02",
      title: "Estratégia",
      desc: "Definimos arquitetura de informação, jornada do usuário e pontos de conversão.",
    },
    {
      num: "03",
      title: "Design",
      desc: "Criamos interfaces visuais únicas, protótipos interativos e validação com você.",
    },
    {
      num: "04",
      title: "Desenvolvimento",
      desc: "Código limpo, tecnologia moderna, testes rigorosos e otimização de performance.",
    },
    {
      num: "05",
      title: "Lançamento",
      desc: "Deploy, monitoramento, treinamento e suporte contínuo pós-entrega.",
    },
  ];

  return (
    <section id="processo" ref={sectionRef} className="py-[120px] bg-[#0A0A0A]">
      <div className="max-w-[800px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F0F0F0] mb-6 tracking-[-0.02em]">
            Nosso Processo
          </h2>
          <p className="text-xl text-[#8A8A8A]">
            Metodologia refinada em mais de 100 projetos entregues.
          </p>
        </div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-[0.5px] top-0 bottom-0 w-[1px] bg-[rgba(255,255,255,0.08)]" />

          <div className="space-y-12">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`processo-step relative flex items-start gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Number circle */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gold text-[#0A0A0A] flex items-center justify-center font-mono font-bold text-sm z-10">
                  {step.num}
                </div>

                {/* Content */}
                <div
                  className={`ml-20 md:ml-0 md:w-[45%] ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}
                >
                  <h3 className="text-2xl font-semibold text-[#F0F0F0] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-base text-[#8A8A8A] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-[45%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Portfolio Section ─── */
function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".portfolio-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const projetos = [
    {
      image: "/images/portfolio-ecommerce.jpg",
      title: "E-commerce Moda Premium",
      result: "+180% em conversões",
    },
    {
      image: "/images/portfolio-imobiliaria.jpg",
      title: "Landing Page Imobiliária",
      result: "+250 leads/mês",
    },
    {
      image: "/images/portfolio-sistema.jpg",
      title: "Sistema de Gestão",
      result: "40h economizadas/semana",
    },
    {
      image: "/images/portfolio-advocacia.jpg",
      title: "Site Advocacia",
      result: "+120% de contatos",
    },
    {
      image: "/images/portfolio-fitness.jpg",
      title: "Landing Page Fitness",
      result: "+300% em vendas",
    },
    {
      image: "/images/portfolio-restaurante.jpg",
      title: "Site Restaurante",
      result: "+90% de reservas",
    },
  ];

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-[120px] bg-[#111111]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F0F0F0] mb-6 tracking-[-0.02em]">
            Portfólio
          </h2>
          <p className="text-xl text-[#8A8A8A]">
            Alguns dos projetos que ajudaram nossos clientes a crescer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projetos.map((p, i) => (
            <div
              key={i}
              className="portfolio-card group relative overflow-hidden rounded-lg border border-[rgba(255,255,255,0.08)] cursor-pointer"
              onClick={openWA}
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-[rgba(10,10,10,0.7)] opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center justify-center text-center p-6">
                <h3 className="text-xl font-semibold text-[#F0F0F0] mb-2 translate-y-5 group-hover:translate-y-0 transition-transform duration-400">
                  {p.title}
                </h3>
                <p className="text-gold font-medium translate-y-5 group-hover:translate-y-0 transition-transform duration-400 delay-75">
                  {p.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Resultados Section ─── */
function ResultadosSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const hasAnimated = useRef(false);

  const stats = [
    { value: 100, suffix: "+", label: "Projetos Entregues" },
    { value: 98, suffix: "%", label: "Clientes Satisfeitos" },
    { value: 2, suffix: "x", label: "Média de Aumento em Conversão" },
    { value: 2, suffix: "s", label: "Tempo de Carregamento", prefix: "<" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        onEnter: () => {
          if (hasAnimated.current) return;
          hasAnimated.current = true;

          stats.forEach((stat, i) => {
            const obj = { val: 0 };
            gsap.to(obj, {
              val: stat.value,
              duration: 2,
              ease: "power2.out",
              onUpdate: () => {
                setCounts((prev) => {
                  const next = [...prev];
                  next[i] = Math.round(obj.val);
                  return next;
                });
              },
            });
          });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-[120px] bg-gold">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0A0A0A] text-center mb-16 tracking-[-0.02em]">
          Resultados Reais
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-5xl md:text-7xl font-extrabold text-[#0A0A0A] tracking-[-0.02em]">
                {s.prefix || ""}
                {counts[i]}
                {s.suffix}
              </div>
              <p className="text-sm md:text-base text-[#0A0A0A]/70 mt-3 font-medium">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Final Section ─── */
function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-content",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
    >
      {/* Video background (Arquivo Local) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-dark-texture.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,10,10,0.5)] to-[rgba(10,10,10,0.9)]" />

      {/* Content */}
      <div className="cta-content relative z-10 text-center px-6 max-w-[800px] mx-auto">
        <h2 className="font-display text-4xl md:text-6xl font-extrabold text-[#F0F0F0] mb-6 tracking-[-0.02em]">
          Pronto para Transformar sua Presença Digital?
        </h2>

        <p className="text-lg md:text-xl text-[#8A8A8A] mb-10 max-w-[600px] mx-auto">
          Fale com a ZyonTech agora mesmo pelo WhatsApp e receba uma proposta
          sob medida para seu projeto.
        </p>

        <button
          onClick={openWA}
          className="bg-gold text-[#0A0A0A] px-14 py-6 rounded-lg text-xl font-semibold hover:bg-gold-hover transition-all duration-300 shadow-gold-lg animate-pulse-gold inline-flex items-center gap-3 mb-6"
        >
          <Phone size={22} />
          Fale no WhatsApp
        </button>

        <p className="text-[#5A5A5A] font-mono text-sm">
          Ou ligue: <span className="text-[#8A8A8A]">(71) 99206-8034</span>
        </p>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="py-10 bg-[#0A0A0A] border-t border-[rgba(255,255,255,0.08)]">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-lg font-bold text-[#F0F0F0]">
          ZyonTech
        </span>
        <span className="text-sm text-[#5A5A5A]">
          © 2025 ZyonTech. Todos os direitos reservados.
        </span>
        <span className="text-sm text-[#5A5A5A]">
          Feito com ♥ para resultados.
        </span>
      </div>
    </footer>
  );
}

/* ─── App ─── */
export default function App() {
  return (
    <div className="bg-[#0A0A0A] min-h-[100dvh]">
      <Navigation />
      <HeroSection />
      <DiferenciaisSection />
      <ServicosSection />
      <ProcessoSection />
      <PortfolioSection />
      <ResultadosSection />
      <CTASection />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
