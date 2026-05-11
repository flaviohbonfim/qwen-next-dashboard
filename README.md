# Finance Dashboard

Dashboard financeiro interativo construído com Next.js, React e TypeScript.

## Tecnologias

- **[Next.js 14](https://nextjs.org/)** — Framework React com App Router
- **[React 18](https://react.dev/)** — Biblioteca de UI
- **[TypeScript](https://www.typescriptlang.org/)** — Tipagem estática
- **[Next-Auth](https://next-auth.js.org/)** — Autenticação (JWT + Credentials)
- **[Recharts](https://recharts.org/)** — Gráficos e visualizações
- **[Tailwind CSS](https://tailwindcss.com/)** — Estilização utility-first
- **[Lucide React](https://lucide.dev/)** — Ícones

## Estrutura do Projeto

```
├── app/
│   ├── layout.tsx          # Layout raiz com AuthProvider
│   ├── page.tsx            # Página raiz (redireciona para login/dashboard)
│   ├── globals.css         # Estilos globais (Tailwind + variáveis CSS)
│   ├── providers.tsx       # SessionProvider do Next-Auth
│   ├── login/
│   │   └── page.tsx        # Página de autenticação
│   └── dashboard/
│       ├── layout.tsx      # Layout da área logada
│       └── page.tsx        # Página principal do dashboard
├── components/
│   ├── Sidebar.tsx         # Navegação lateral
│   ├── Header.tsx          # Barra superior com perfil e logout
│   ├── SummaryCards.tsx    # Cards de resumo (saldo, receitas, despesas)
│   └── RevenueChart.tsx    # Gráfico de barras (receitas vs despesas)
├── lib/
│   └── auth.ts             # Configuração do Next-Auth (prover credenciais)
├── middleware.ts            # Proteção de rotas via middleware
└── .env.local               # Variáveis de ambiente (NEXTAUTH_SECRET)
```

## Funcionalidades

- **Autenticação** — Login com credenciais (username/senha) via Next-Auth com estratégia JWT
- **Proteção de rotas** — Middleware redireciona usuários não autenticados para `/login`
- **Dashboard** — Visão geral com cards de resumo e gráfico de receitas vs despesas
- **Tema escuro** — Interface dark com paleta slate/blue

## Como Rodar Localmente

### 1. Instale as dependências

```bash
npm install
```

### 2. Configure as variáveis de ambiente

O arquivo `.env.local` já vem configurado com:

```env
NEXTAUTH_SECRET="sua-chave-secreta"
NEXTAUTH_URL="http://localhost:3000"
```

> **Importante:** Em produção, gere um `NEXTAUTH_SECRET` seguro com:
> ```bash
> openssl rand -base64 32
> ```

### 3. Rode o servidor de desenvolvimento

```bash
npm run dev
```

### 4. Acesse o application

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Credenciais de acesso (demo)

| Campo    | Valor       |
| -------- | ----------- |
| Usuário  | `admin`     |
| Senha    | `admin123`  |

## Scripts Disponíveis

| Comando           | Descrição                        |
| ----------------- | -------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento |
| `npm run build`   | Gera a build de produção         |
| `npm run start`   | Inicia o servidor de produção    |
| `npm run lint`    | Executa o ESLint                 |

## Build de Produção

```bash
npm run build
npm run start
```

## Notas

- A autenticação é feita com usuários hard-coded em `lib/auth.ts`. Em produção, substitua por um banco de dados real.
- Os dados do dashboard (cards e gráfico) são estáticos/mockados. Conecte a uma API ou banco de dados para dados reais.
- O projeto utiliza o App Router do Next.js (pastas `app/`) com Server Components por padrão e Client Components marcados com `"use client"`.
