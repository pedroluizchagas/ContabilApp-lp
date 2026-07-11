# Napkin — ContabilApp-lp

## Design system (prioridade alta)
1. Estética atual: "electric light" (jul/2026) — fundo branco, tinta `#171717`, ciano `#29FFFF`, azul `#2A29FF`, lima `#9EF34A`, superfície `#F6F6F6`. Tokens em `app/globals.css` via `@theme` (Tailwind v4).
2. Fontes: Geist (principal) + Fragment Mono (labels `.eyebrow`/`.index`/`.chip`) via `next/font/google` em `app/layout.tsx`.
3. Motion assinatura: reveals `translateY(26px)` + fade, 1.4s, `cubic-bezier(0.68, 0, 0.31, 0.91)` (`--ease-praxis`); headline com máscara de linha (`.line-mask`); staggers 100–300ms via prop `delay` do `<Reveal>`.
4. Classes canônicas: `.btn-cyan` (CTA primário), `.btn-solid` (preto→ciano no hover), `.hl` (marca-texto ciano), `.chip` (label pill mono), `.matrix` (grid com hairlines).
5. Raios generosos: painéis 28–36px, botões pill. Card de plano em destaque é escuro (`--color-ink`) com acentos ciano.

## Build / run
1. `npm run build` — sempre rodar via script npm; `npx next build` baixa Next 16 global e quebra (projeto usa Next 15 + Turbopack não configurado).
2. Screenshots: playwright-core no scratchpad + Chromium do cache `~/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome`; esperar ~2s pelos reveals antes de capturar.

## Conteúdo
1. Placeholders pendentes: número do WhatsApp (`wa.me/55XXXXXXXXXXX` em 4 arquivos) e preços dos planos (`R$ XX`).
2. Copy é pt-BR, negócio: automação de holerites para contabilidades (split de PDF, assinatura digital, LGPD).
