import { siteConfig } from "@/config/site";
import { CountUp, Reveal } from "./motion-primitives";

export function ImpactStats() {
  return (
    <section aria-labelledby="impact-heading" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-primary-foreground/70">Impact</p>
          <h2 id="impact-heading" className="display mt-3 text-4xl">
            Measured in <em className="italic">real work.</em>
          </h2>
        </Reveal>
        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-5">
          {siteConfig.impact.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <dt className="display text-4xl lg:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dt>
              <dd className="mt-3 border-t border-primary-foreground/25 pt-3 text-[0.78rem] leading-relaxed text-primary-foreground/85">
                {stat.label}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
