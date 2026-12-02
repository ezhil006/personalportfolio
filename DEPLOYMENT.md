# Deployment Guide (GitHub → Vercel)

This project is a **Next.js 16 (App Router)** application configured for zero-config deployment on Vercel via native GitHub integration.

## 1. Repository & Vercel Linkage

- **GitHub Repository:** `https://github.com/ezhil006/personalportfolio.git`
- **Production Branch:** `main`
- **Linked Vercel Project:** `personalportfolio` (`prj_rZov2JZsGXpgXlBo0e0CpOUOM0ho`)

> `.vercel/` is excluded from Git via `.gitignore`. Do not commit `.vercel/project.json` or any local tokens.

## 2. Automatic Deployment Workflow

Once the GitHub repository is connected in the Vercel Dashboard, every push triggers an automatic build and deployment:

```bash
git add .
git commit -m "Update portfolio"
git push
```

- **Production deployments:** Triggered automatically on pushes to `main`.
- **Preview deployments:** Triggered automatically for feature branches and pull requests (`PR` checks report build status directly on GitHub).
- **Build failure reporting:** Enabled via Vercel GitHub commit checks and configurable in **Project Settings → Notifications** (email, Slack, or Discord alerts on failed builds).

## 3. Recommended Vercel Project Settings

Vercel automatically detects Next.js from `package.json`. Keep these defaults in **Vercel Dashboard → Project Settings → Build & Deployment**:

| Setting | Value |
| --- | --- |
| Framework Preset | `Next.js` |
| Root Directory | `./` |
| Install Command | `npm install` (default) |
| Build Command | `next build` (default) |
| Output Directory | `.next` (default) |
| Node.js Version | `22.x` LTS (Next.js 16 requires `>=20.9.0`) |

> No `vercel.json` is required because `next.config.ts` already defines security headers, image `remotePatterns`, and Three.js `transpilePackages`, and Vercel natively handles Next.js App Router routing.

## 4. Environment Variables & Security

- **Current requirements:** None. The application renders static routes (`/`, `/_not-found`, `/lookbook`) from `src/data/portfolio.ts` and has no API routes or database connections.
- **Local secrets:** Keep any future secrets in `.env.local` (ignored by `.gitignore`). Use `.env.example` as a safe, secret-free template.
- **Production secrets:** Add secrets in **Vercel Dashboard → Project Settings → Environment Variables** scoped separately to **Production**, **Preview**, and **Development**.
- **Server-only vs. Client-exposed:** Never prefix private API keys or credentials with `NEXT_PUBLIC_`.

## 5. Vercel CLI Setup & Verification

If `vercel` CLI is not installed globally:

```bash
npm install -g vercel
vercel login
```

Verify project linkage and inspect deployment status (without modifying `.vercel/project.json`):

```bash
vercel whoami
vercel project inspect
vercel ls
vercel env ls
```
