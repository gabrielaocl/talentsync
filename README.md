# TalentSync

TalentSync is a production-style enterprise SaaS starter for recruiting integration workflows. This Phase 1 foundation is built with Next.js, TypeScript, Tailwind CSS, PostgreSQL, and Prisma.

## Phase 1 Goals

- Initialize a modern Next.js application with App Router and TypeScript.
- Configure Tailwind CSS for enterprise UI styling.
- Add PostgreSQL + Prisma for schema-driven persistence.
- Create a clean repo structure that separates UI, data, and integration concepts.
- Prepare the project for Vercel deployment and real SaaS expansion.

## Features

- App shell with professional landing page copy.
- Prisma schema with `Organization`, `User`, and `Candidate` models.
- Singleton Prisma client initialization for safe server usage.
- `DATABASE_URL` environment variable support.
- Scripts for developer workflows and schema generation.

## Local Setup

1. Copy the example environment file:

```bash
cp .env.example .env
```

2. Update `.env` with your local PostgreSQL connection string.

3. Install dependencies:

```bash
npm install
```

4. Generate Prisma client artifacts:

```bash
npm run prisma:generate
```

5. Push schema to your database:

```bash
npm run prisma:push
```

6. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

- `src/app/` – Next.js App Router pages and layouts.
- `src/components/marketing/` – Reusable landing page components.
- `src/lib/prisma.ts` – Prisma client singleton for server-side use.
- `prisma/schema.prisma` – PostgreSQL data model definitions.
- `.env.example` – Local development environment variables.

## Next Steps

For Phase 2, we will add authentication and role-based access control, including an enterprise-style user management dashboard and mock SSO support.
