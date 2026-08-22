import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Reveal, RuleReveal } from "./motion-primitives";

export function ExperienceSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-primary">Experience</p>
          <h2 id="experience-heading" className="display mt-4 text-5xl">
            Where I've <em className="italic text-primary">worked.</em>
          </h2>
        </Reveal>

        <ul className="mt-14" onMouseLeave={() => setActive(null)}>
          {siteConfig.experience.map((exp, i) => (
            <Reveal
              as="li"
              key={exp.org}
              delay={i * 0.05}
              className={`transition-opacity duration-300 ${
                active !== null && active !== i ? "opacity-45" : "opacity-100"
              }`}
            >
              <RuleReveal />
              <div
                onMouseEnter={() => setActive(i)}
                className="group relative grid grid-cols-1 gap-6 py-9 transition-all duration-500 ease-out hover:bg-[linear-gradient(90deg,var(--cream-deep),transparent_75%)] lg:grid-cols-[0.9fr_0.5fr_1.4fr] lg:px-4 lg:hover:translate-x-2"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-y-100"
                />
                <div className="flex items-start gap-4">
                  {exp.logo && (
                    <span className="mt-1 flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/15 bg-background/80 p-2 shadow-[0_1px_0_var(--cream-deep)]">
                      <img
                        src={exp.logo}
                        alt={`${exp.org} logo`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </span>
                  )}
                  <div>
                    <span className="eyebrow text-primary/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="display mt-2 text-2xl transition-colors duration-300 group-hover:text-primary">
                      {exp.org}
                    </h3>
                    <p className="mt-1 text-sm text-primary">{exp.role}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{exp.meta}</p>
                  </div>
                </div>
                <div>
                  <p className="eyebrow text-muted-foreground">{exp.period}</p>
                  <p className="mt-3 text-xs leading-relaxed text-foreground/70">
                    {exp.framing}
                  </p>
                </div>
                <ul className="space-y-2.5">
                  {exp.points.map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <RuleReveal />
        </ul>
      </div>
    </section>
  );
}
