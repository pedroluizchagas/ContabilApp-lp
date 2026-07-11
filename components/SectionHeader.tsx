import Reveal from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: React.ReactNode;
};

/**
 * Cabeçalho de seção: hairline, meta row com chip pill
 * ( (01) — CHIP ), depois heading assimétrico + descrição.
 */
export default function SectionHeader({
  index,
  label,
  title,
  description,
}: Props) {
  return (
    <div className="rule pt-6">
      <Reveal className="flex items-center justify-between">
        <span className="index">({index})</span>
        <span className="chip">
          <span className="dot" />
          {label}
        </span>
      </Reveal>

      <div className="mt-10 grid gap-x-10 gap-y-6 md:mt-14 md:grid-cols-12">
        <Reveal className="md:col-span-8">
          <h2 className="display h2 text-balance">{title}</h2>
        </Reveal>
        {description && (
          <Reveal delay={200} className="md:col-span-4 md:self-end">
            <p className="leading-relaxed text-[var(--color-dim)]">{description}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
