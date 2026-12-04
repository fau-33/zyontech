# ZyonTech — Engenharia de Software & Produtos Digitais

<p align="left">
  <img src="https://img.shields.io/badge/Next.js-16-080B12?style=flat-square&logo=nextdotjs&logoColor=F5F7FF" alt="Next.js" />
  <img src="https://img.shields.io/badge/NestJS-12-080B12?style=flat-square&logo=nestjs&logoColor=386BFF" alt="NestJS" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-080B12?style=flat-square&logo=typescript&logoColor=7D9EFF" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-080B12?style=flat-square&logo=tailwindcss&logoColor=7D9EFF" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-Animations-080B12?style=flat-square&logo=framer&logoColor=F5F7FF" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Drizzle_ORM-PostgreSQL-080B12?style=flat-square&logo=drizzle&logoColor=386BFF" alt="Drizzle ORM" />
  <img src="https://img.shields.io/badge/Neon-Serverless_Postgres-080B12?style=flat-square&logo=postgresql&logoColor=7D9EFF" alt="Neon PostgreSQL" />
</p>

Plataforma institucional e portal do cliente da **ZyonTech**, construída em arquitetura monorepo full-stack. Combina uma **landing page corporativa de alta conversão**, uma **área de acompanhamento de projetos em tempo real** (Tracker via código do cliente) e um **fluxo integrado de captação de leads** com validação tipada e direcionamento para WhatsApp.

---

## Links de Produção

| Ambiente | Serviço | URL |
| --- | --- | --- |
| **Frontend (Web App)** | Vercel | [https://zyontech-pink.vercel.app](https://zyontech-pink.vercel.app) |
| **Backend (API REST)** | Render | [https://zyontech-api.onrender.com](https://zyontech-api.onrender.com) |

> **Dica de teste rápido:** na seção **Área do Cliente** do site em produção, pesquise pelo código **`ZYON01`** para visualizar o acompanhamento em tempo real conectado ao Neon PostgreSQL.

---

## Arquitetura do Monorepo

```text
zyontech/
├── backend/                          # API REST em NestJS + Drizzle ORM + Neon
│   ├── drizzle/                      # Migrações SQL geradas pelo Drizzle Kit
│   ├── src/
│   │   ├── common/pipes/
│   │   │   └── zod-validation.pipe.ts # Pipe global de validação de payloads com Zod
│   │   ├── db/
│   │   │   ├── schema.ts             # Tabelas PostgreSQL (budget_leads, projects)
│   │   │   ├── index.ts              # Instância Drizzle/Neon + DatabaseModule (@nestjs/config)
│   │   │   └── seed.ts               # Seed idempotente do projeto ZYON01
│   │   ├── leads/                    # Módulo POST /leads (controller, service, schema Zod)
│   │   ├── projects/                 # Módulo GET /projects/:code (controller, service)
│   │   ├── app.module.ts
│   │   └── main.ts                   # Bootstrap com CORS habilitado e bind 0.0.0.0
│   ├── drizzle.config.ts
│   ├── .env.example
│   └── package.json
│
├── frontend/                         # Aplicação Next.js (App Router) + Tailwind + Framer Motion
│   ├── src/
│   │   ├── app/
│   │   │   ├── globals.css           # Tokens CSS/Tailwind v4 da paleta Framer
│   │   │   ├── icon.svg              # Favicon geométrico customizado ZyonTech
│   │   │   ├── layout.tsx            # Layout raiz, fontes Geist e metadados OpenGraph
│   │   │   └── page.tsx              # Composição da Landing Page & Portal do Cliente
│   │   └── components/
│   │       ├── Navbar.tsx            # Navegação superior fixa com backdrop-blur
│   │       ├── Hero.tsx              # Hero escalonado + preview dark "SISTEMA ATIVO"
│   │       ├── Solutions.tsx         # 01 / O QUE FAZEMOS (Landing pages, Sites, Sistemas)
│   │       ├── Process.tsx           # 02 / DO PLANO À ENTREGA (3 etapas)
│   │       ├── Portfolio.tsx         # Vitrine integrada (Portfólio + GitHub) e depoimentos
│   │       ├── ClientTracker.tsx     # Área do Cliente (GET /projects/:code)
│   │       ├── LeadForm.tsx          # 03 / VAMOS CONSTRUIR JUNTOS (POST /leads + WhatsApp)
│   │       ├── MotionReveal.tsx      # Wrapper reutilizável de reveal no scroll (Framer Motion)
│   │       └── Footer.tsx            # Rodapé institucional e links rápidos
│   ├── SPEC.md                       # Especificação visual e técnica obrigatória
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Design System & Identidade Visual

A interface segue uma estética **dark navy minimalista e corporativa inspirada no Framer** — tipografia limpa (`Geist` e `Geist Mono`), alto contraste, espaçamento generoso, bordas sutis de `1px` e micro-interações fluidas com `framer-motion` (respeitando `prefers-reduced-motion`).

| Papel Visual | Hex | Aplicação |
| --- | --- | --- |
| **Fundo Principal** | `#080B12` | Canvas base da aplicação e campos de formulário |
| **Superfície de Cartões** | `#101622` | Cards de soluções, processo, portfólio, tracker e formulário |
| **Interface Ilustrativa** | `#0A101D` | Preview do Hero, resultado do Tracker e badges internos |
| **Bordas (1px)** | `#253047` | Divisórias sutis e contornos estruturais |
| **Azul Elétrico (CTA)** | `#386BFF` | Botões primários, barras de progresso e ponto da marca |
| **Azul Elétrico (Hover)** | `#507FFF` | Estado de interação em CTAs |
| **Azul Claro (Destaque)** | `#7D9EFF` | Eyebrows, badges ativos, links e ícones |
| **Texto Principal** | `#F5F7FF` | Títulos e leitura primária |
| **Texto Secundário** | `#99A5BC` | Subtítulos, descrições e metadados |

---

## Contratos da API REST

Base URL de produção: `https://zyontech-api.onrender.com`

### 1. Captação de Leads — `POST /leads`

Valida o corpo da requisição via **Zod** e persiste o lead na tabela `budget_leads`.

**Regras de validação:**
- `name`: obrigatório, mínimo 2 caracteres
- `email`: obrigatório, formato de e-mail válido
- `phone`: opcional (string)
- `serviceType`: obrigatório (`Landing Page`, `Site Profissional`, `Sistema Sob Medida`, etc.)
- `notes`: opcional (string)

**Exemplo de Request (`application/json`):**

```json
{
  "name": "Maria Silva",
  "email": "maria@empresa.com",
  "phone": "(71) 99999-9999",
  "serviceType": "Landing Page",
  "notes": "Precisamos de uma página focada em captação de leads B2B."
}
```

**Resposta de Sucesso (`201 Created`):**

```json
{
  "id": 1,
  "name": "Maria Silva",
  "email": "maria@empresa.com",
  "phone": "(71) 99999-9999",
  "serviceType": "Landing Page",
  "notes": "Precisamos de uma página focada em captação de leads B2B.",
  "createdAt": "2026-12-03T22:45:00.000Z"
}
```

> Em caso de dados inválidos, a API retorna `400 Bad Request` com o mapa `errors` detalhado por campo.

---

### 2. Acompanhamento de Projetos — `GET /projects/:code`

Consulta um projeto na tabela `projects` de forma **case-insensitive** (normalizada em maiúsculas).

**Exemplo de Request:**

```http
GET /projects/ZYON01
```

**Resposta de Sucesso (`200 OK` — registro seed `ZYON01`):**

```json
{
  "id": 1,
  "code": "ZYON01",
  "clientName": "Cliente Demonstração",
  "title": "Landing Page ZyonTech",
  "stage": "Desenvolvimento",
  "updatedAt": "2026-12-03T22:48:56.160Z"
}
```

> Caso o código não exista, a API retorna `404 Not Found`. As etapas acompanhadas no Tracker do frontend são: `Briefing` → `Design` → `Desenvolvimento` → `Testes` → `Deploy`.

---

## Guia de Instalação e Execução Local

### Pré-requisitos

- **Node.js** `20+` e **npm**
- Banco de dados **PostgreSQL** (recomendado: [Neon](https://neon.tech))

### 1. Clonar o repositório

```bash
git clone https://github.com/fau-33/zyontech.git
cd zyontech
```

### 2. Configurar e executar o Backend (`backend/`)

```bash
cd backend
npm install
```

Crie o arquivo `backend/.env` a partir de `backend/.env.example`:

```env
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
```

Aplique o schema no PostgreSQL, compile e execute o seed inicial (`ZYON01`):

```bash
npx drizzle-kit push
npm run build
node dist/db/seed.js
```

Inicie a API localmente:

```bash
# Modo desenvolvimento (hot-reload)
npm run start:dev

# Modo produção
npm run build && npm run start:prod
```

A API estará disponível em `http://localhost:3333`.

### 3. Configurar e executar o Frontend (`frontend/`)

Em outro terminal:

```bash
cd frontend
npm install
```

Crie o arquivo `frontend/.env.local` a partir de `frontend/.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3333
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

---

## Infraestrutura de Deploy

- **Frontend (Vercel):** deploy contínuo a partir da branch `main` com `Root Directory = frontend` e variável `NEXT_PUBLIC_API_URL=https://zyontech-api.onrender.com` (com fallback automático configurado no código).
- **Backend (Render):** Web Service Node.js com `Root Directory = backend`, `Build Command = npm install && npm run build`, `Start Command = npm run start:prod`, escuta em `process.env.PORT || 3333` (`0.0.0.0`) e variável `DATABASE_URL`.
- **Banco de Dados (Neon):** PostgreSQL Serverless conectado via `@neondatabase/serverless` (`drizzle-orm/neon-http`) com migrações versionadas em `backend/drizzle/`.

---

## Contato

- **Site:** [https://zyontech-pink.vercel.app](https://zyontech-pink.vercel.app)
- **WhatsApp:** [+55 71 9206-8034](https://wa.me/557192068034)
- **Portfólio:** [https://portfolio-flavio-phi.vercel.app/](https://portfolio-flavio-phi.vercel.app/)
- **GitHub:** [https://github.com/fau-33](https://github.com/fau-33)

---

© 2026 ZyonTech. Tecnologia com propósito.
