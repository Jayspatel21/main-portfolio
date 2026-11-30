# Cloudyy 2.0 — Next.js redesign

A separate static-export Next.js application, preserving the previous root website until review. Uses TypeScript, Tailwind v4, locally authored shadcn-compatible UI components (Radix primitives, CVA, clsx, tailwind-merge), Lucide, cmdk, next-themes. No backend required for the portfolio; NestJS remains a separate future API option.

## Local development
Node 22.x, npm install, npm run dev. Run npm run typecheck and npm run build. Commit the generated package-lock.json after resolving and reviewing dependencies. Run npm audit and review current Next.js security advisories before deployment. No lockfile or build validation is claimed yet.

## Vercel
Create a separate preview project or use a preview-only branch. Set root directory to web-v2, framework Next.js, build npm run build, leave Output Directory override disabled (native Next.js integration; do not set out). Confirm preview is not indexed. Do not change existing production project root or DNS without approval.

## Cloudflare Pages
Use root directory web-v2, Next.js (Static HTML Export) preset, build command npm run build, output directory out. Set Node 22.x. Static routes are generated at build time; no server actions, SSR or NestJS runtime required.

## SEO and launch
NEXT_PUBLIC_SITE_URL defaults to current portfolio URL. Set only to the verified production origin when cutting over. Verify generated sitemap, robots, 404, social asset, old .html redirects and all routes. Add host-level redirects for previous pages before launch (do not redirect preview traffic). Preview robots/noindex, browser QA, accessibility, performance and actual mail-client behavior need testing. The inquiry form creates a mail draft, not delivery. Configure a separate NestJS API with validation, rate limiting, provider credentials and consent/privacy review only when approved.

## Gameplay
Cloud explorer uses an arrow-key/touch grid with six stations, DevOps quest awards points for correct decisions, terminal executes only predefined simulated commands. Progress is ephemeral; no tracking or infrastructure execution. Command palette Ctrl/Cmd+K; light/dark toggle.
