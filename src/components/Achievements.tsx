import { siteConfig } from "@/config/site";
import { Reveal, RuleReveal } from "./motion-primitives";

export function Achievements() {
  return (
    <section
      aria-labelledby="achievements-heading"
      className="border-t border-rule py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.7fr_2fr] lg:px-12">
        <Reveal>
          <p className="eyebrow text-primary">Achievements</p>
          <h2 id="achievements-heading" className="display mt-4 text-4xl italic">
            Recognition.
          </h2>
        </Reveal>
        <ul>
          {siteConfig.achievements.map((a, i) => (
            <Reveal as="li" key={a.title + a.detail} delay={i * 0.05}>
              <RuleReveal />
              <div className="group flex flex-wrap items-baseline justify-between gap-3 py-6">
                <div>
                  <p className="display text-2xl transition-colors duration-300 group-hover:text-primary">
                    {a.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{a.detail}</p>
                </div>
                {a.org ? <p className="eyebrow text-muted-foreground">{a.org}</p> : null}
              </div>
            </Reveal>
          ))}
          <RuleReveal />
        </ul>
      </div>
    </section>
  );
}
