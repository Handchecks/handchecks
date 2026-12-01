import { Reveal } from "./Reveal";
import { useLang } from "@/lib/i18n";
import { useCountUp, useInViewOnce } from "@/lib/motion";

function Counter({ value, suffix }: { value: number | string; suffix: string }) {
  const { ref, inView } = useInViewOnce<HTMLSpanElement>("-60px");
  const display = useCountUp(typeof value === "number" ? value : 0, inView);

  return (
    <span ref={ref} className="tabular-nums">
      {typeof value === "number" ? `${display}${suffix}` : value}
    </span>
  );
}

export function Stats() {
  const { t } = useLang();

  return (
    <section className="dark bg-background py-28 text-foreground sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-white/45">{t.stats.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            {t.stats.title}
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {t.stats.items.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="border-t border-white/15 pt-6">
                <div className="text-4xl font-semibold sm:text-6xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-3 text-sm text-white/55">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {t.stats.note ? (
          <Reveal delay={0.2}>
            <p className="mt-14 text-xs text-white/35">{t.stats.note}</p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
