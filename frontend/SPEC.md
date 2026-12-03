# ZyonTech — Especificação Visual e Técnica do Frontend

Este documento define as regras obrigatórias de arquitetura, design system, identidade visual e estrutura de seções para o desenvolvimento do frontend da **ZyonTech** (evitando layouts genéricos).

---

## 1. Stack Obrigatória

- **Framework**: Next.js (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Ícones**: Lucide Icons (`lucide-react`)
- **Responsividade**: Mobile-first e totalmente responsivo em todos os breakpoints

---

## 2. Paleta de Cores Obrigatória (Design System Framer)

| Token / Uso | Cor (Hex) |
| --- | --- |
| Fundo principal | `#080B12` |
| Superfície de cartões | `#101622` |
| Fundo de interface ilustrativa | `#0A101D` |
| Bordas dos cartões | `#253047` |
| Azul elétrico (botões / CTAs) | `#386BFF` |
| Azul elétrico (hover) | `#507FFF` |
| Destaques em azul claro | `#7D9EFF` |
| Texto principal | `#F5F7FF` |
| Texto secundário | `#99A5BC` |

---

## 3. Diretrizes Visuais (Anti-Genérico)

- **Estética**: Dark navy minimalista e corporativa — **proibido** usar gradientes roxos/neon exagerados ou clichés visuais genéricos de IA.
- **Tipografia e Espaçamento**: Tipografia limpa com alto contraste (`#F5F7FF` sobre `#080B12` / `#101622`), espaçamento generoso entre seções e elementos, e bordas sutis de `1px` (`#253047`).
- **Navegação Superior**: Barra fixa no topo com `backdrop-blur`, contendo:
  - Marca: `zyontech.`
  - Links de navegação: `Soluções`, `Processo`, `Portfólio`, `Acompanhar`
  - CTA principal: `Vamos conversar`

---

## 4. Estrutura de Seções

### Hero
- **Tag**: `ESTRATÉGIA. DESIGN. TECNOLOGIA.`
- **Título**: `Seu próximo nível começa no digital.`
- **Subtítulo**: `Criamos landing pages, sites e sistemas que conectam sua marca às oportunidades certas. Do primeiro clique à próxima grande ideia.`
- **CTA**: `Vamos criar seu projeto`
- **Visual**: Preview visual de interface dark (`ZYON / DIGITAL EXPERIENCE`) sobre fundo `#0A101D` com bordas `#253047`.

### `01 / O QUE FAZEMOS` (Soluções)
Cards dedicados com superfície `#101622` e borda `1px` `#253047`:
- `01 / CONVERSÃO — Landing pages`
- `02 / PRESENÇA — Sites profissionais`
- `03 / EVOLUÇÃO — Sistemas sob medida`

### `02 / DO PLANO À ENTREGA` (Processo)
Fluxo em 3 passos claros:
1. `01. Entendemos seu negócio`
2. `02. Damos forma à sua ideia`
3. `03. Colocamos no ar`

### Portfólio & Prova Social
- Vitrine com projetos reais integrados ao:
  - **Portfólio**: `https://portfolio-flavio-phi.vercel.app/`
  - **GitHub**: `https://github.com/fau-33`
- Seção de depoimentos de clientes.

### Área do Cliente (Tracker)
- Campo de busca/input integrado em tempo real ao endpoint `GET /projects/:code` do backend para consulta do status do projeto (ex: `ZYON01`).

### `03 / VAMOS CONSTRUIR JUNTOS` (Captação de Leads)
- Formulário integrado ao endpoint `POST /leads` do backend.
- Botão direto para contato via WhatsApp.

### Footer
- Texto institucional: `© 2026 ZyonTech. Tecnologia com propósito.`
