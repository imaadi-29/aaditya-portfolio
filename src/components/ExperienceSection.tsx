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
                className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-[0.9fr_0.5fr_1.4fr]"
              >
                <div>
                  <h3 className="display text-2xl">{exp.org}</h3>
                  <p className="mt-1 text-sm text-primary">{exp.role}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{exp.meta}</p>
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
