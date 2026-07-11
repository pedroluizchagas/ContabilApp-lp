"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#solucao", label: "Solução", n: "01" },
  { href: "#processo", label: "Processo", n: "02" },
  { href: "#recursos", label: "Recursos", n: "03" },
  { href: "#seguranca", label: "Segurança", n: "04" },
  { href: "#planos", label: "Planos", n: "05" },
];

const WHATS = "https://wa.me/55XXXXXXXXXXX";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav-drop fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
      <div className="wrap">
        {/* pill flutuante */}
        <nav
          className={`flex h-14 items-center justify-between rounded-full border px-3 pl-5 transition-all duration-500 ${
            scrolled
              ? "border-[var(--color-line)] bg-white/85 shadow-[0_12px_40px_-18px_rgba(23,23,23,0.18)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5" aria-label="ContabilApp">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--color-ink)] font-mono text-[0.8rem] text-[var(--color-cyan)]">
              C
            </span>
            <span className="text-[0.95rem] font-semibold tracking-tight">
              ContabilApp
            </span>
          </a>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[0.85rem] font-medium text-[var(--color-dim)] transition-colors duration-300 hover:text-[var(--color-ink)]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center md:flex">
            <a
              href={WHATS}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid !px-5 !py-2.5 text-[0.85rem]"
            >
              Falar com a gente
            </a>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center md:hidden"
            aria-label="Abrir menu"
            aria-expanded={open}
          >
            <div className="flex flex-col gap-[5px]">
              <span
                className={`h-px w-6 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-6 bg-current transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-px w-6 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </nav>

        {/* menu mobile */}
        <div
          className={`mt-2 overflow-hidden rounded-[22px] border bg-white/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 md:hidden ${
            open
              ? "max-h-[440px] border-[var(--color-line)] opacity-100"
              : "max-h-0 border-transparent opacity-0"
          }`}
        >
          <ul className="flex flex-col px-5 py-3">
            {LINKS.map((l) => (
              <li key={l.href} className="border-t border-[var(--color-line)] first:border-t-0">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4"
                >
                  <span className="text-base font-medium">{l.label}</span>
                  <span className="index">({l.n})</span>
                </a>
              </li>
            ))}
            <li className="py-4">
              <a
                href={WHATS}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn btn-cyan w-full"
              >
                Falar com a gente
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
