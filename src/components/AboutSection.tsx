import { siteConfig } from "@/config/site";
import { Reveal } from "./motion-primitives";

const groups = [
  { label: "Product Management", items: siteConfig.skills.product },
  { label: "Analytics", items: siteConfig.skills.analytics },
  { label: "Tools", items: siteConfig.skills.tools },
  { label: "AI", items: siteConfig.skills.ai },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-y border-rule bg-cream-deep/40 py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:px-12">
        <Reveal>
          <p className="eyebrow text-primary">About me</p>
          <h2 id="about-heading" className="display mt-4 text-5xl sm:text-6xl">
            Product thinking with a{" "}
            <em className="italic text-primary">technical edge.</em>
          </h2>
          <p className="mt-7 max-w-lg text-[1.05rem] leading-[1.75] text-foreground/80">
            I'm a final-year Electronics &amp; Communication Engineering student at{" "}
            {siteConfig.education.shortInstitute}, focused on product management, AI products
            and product strategy.
          </p>
          <p className="mt-4 max-w-lg text-[1.02rem] leading-[1.75] text-muted-foreground">
            I enjoy breaking down complex user problems, validating ideas through research and
            product testing, and using data to drive decisions.
          </p>
          <ul className="mt-8 flex max-w-lg flex-wrap gap-2.5">
            {siteConfig.skills.strengths.map((s) => (
              <li
                key={s}
                className="rounded-full border border-rule px-4 py-2 text-[0.9rem] text-foreground/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
              >
                {s}
              </li>
            ))}
          </ul>
          <dl className="mt-9 grid grid-cols-2 gap-6 border-t border-rule pt-7 text-sm">
            <div>
              <dt className="eyebrow text-muted-foreground">Degree</dt>
              <dd className="mt-1.5 text-[0.98rem]">{siteConfig.education.degree}</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted-foreground">Institute</dt>
              <dd className="mt-1.5 text-[0.98rem]">{siteConfig.education.institute}</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted-foreground">Duration</dt>
              <dd className="mt-1.5 text-[0.98rem]">{siteConfig.education.duration}</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted-foreground">CGPA</dt>
              <dd className="mt-1.5 text-[0.98rem]">{siteConfig.education.cgpa}</dd>
            </div>
          </dl>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow text-primary">Product toolkit</p>
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {groups.map((g, gi) => (
              <Reveal key={g.label} delay={gi * 0.06}>
                <div className="h-full rounded-2xl border border-rule p-6 transition-colors duration-300 hover:border-primary/40">
                  <p className="eyebrow text-primary">{g.label}</p>
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {g.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-accent/60 px-4 py-2 text-[0.9rem] text-foreground/85 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
