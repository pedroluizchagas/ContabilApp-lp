import Reveal from "./Reveal";
import { IconArrowRight } from "./icons";

const WHATS = "https://wa.me/55XXXXXXXXXXX";

const COLS = [
  {
    title: "Navegação",
    links: [
      { label: "Solução", href: "#solucao" },
      { label: "Processo", href: "#processo" },
      { label: "Recursos", href: "#recursos" },
      { label: "Segurança", href: "#seguranca" },
      { label: "Planos", href: "#planos" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Perguntas frequentes", href: "#faq" },
      { label: "Falar com a gente", href: "#contato" },
      { label: "Política de Privacidade", href: "#" },
      { label: "Termos de Uso", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer>
      {/* faixa CTA escura */}
      <div className="wrap pb-20 md:pb-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-[var(--color-ink)] px-8 py-16 text-center text-white md:px-16 md:py-24">
            {/* brilho ciano ambiente */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-[var(--color-cyan)] opacity-[0.14] blur-[100px]"
            />
            <span className="chip mx-auto !border-white/20 !bg-transparent !text-white/70">
              <span className="dot pulse" />
              Comece hoje
            </span>
            <h2 className="display mx-auto mt-8 max-w-2xl text-balance text-4xl md:text-[3.2rem]">
              A folha do mês inteira entregue{" "}
              <span className="text-[var(--color-cyan)]">em minutos</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-white/60">
              Teste grátis por 30 dias, sem fidelidade. Ajudamos você na
              configuração inicial.
            </p>
            <a
              href={WHATS}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cyan mt-9"
            >
              Chamar no WhatsApp
              <IconArrowRight width={16} height={16} />
            </a>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-[var(--color-line)]">
        <div className="wrap py-16 md:py-20">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow">ContabilApp</p>
              <a
                href={WHATS}
                target="_blank"
                rel="noopener noreferrer"
                className="ulink mt-5 inline-flex items-center gap-3 text-2xl font-semibold tracking-tight md:text-3xl"
              >
                Falar com a gente
                <IconArrowRight width={22} height={22} />
              </a>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-[var(--color-dim)]">
                Automação de holerites e recibos de férias para contabilidades — do
                upload à assinatura, com rastreabilidade em tempo real.
              </p>
            </div>

            {COLS.map((col) => (
              <div key={col.title} className="md:col-span-3 md:col-start-auto">
                <p className="eyebrow">{col.title}</p>
                <ul className="mt-5 space-y-3.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-sm text-[var(--color-dim)] transition-colors duration-300 hover:text-[var(--color-blue)]"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* wordmark gigante */}
        <div className="wrap overflow-hidden border-t border-[var(--color-line)] pt-10">
          <p className="display select-none text-[20vw] leading-none tracking-tight text-[var(--color-surface-2)] md:text-[15vw]">
            ContabilApp
          </p>
        </div>

        <div className="wrap flex flex-col items-start justify-between gap-3 border-t border-[var(--color-line)] py-7 text-xs text-[var(--color-faint)] sm:flex-row sm:items-center">
          <p>© 2026 ContabilApp. Todos os direitos reservados.</p>
          <p className="index">Brasil — Plataforma para contabilidades</p>
        </div>
      </div>
    </footer>
  );
}
