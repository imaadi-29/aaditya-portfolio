import { technicalProject } from "@/config/site";
import { Reveal } from "./motion-primitives";
import { ActionLink, TypographicVisual } from "./ui-bits";

export function TechnicalEdge() {
  const hero = technicalProject.assets.heroImage;

  return (
    <section aria-labelledby="technical-heading" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-primary">Technical edge</p>
          <h2 id="technical-heading" className="display mt-4 text-4xl sm:text-5xl">
            Engineering <em className="italic text-primary">depth.</em>
          </h2>
          <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground">
            Product thinking backed by a strong technical foundation — system architecture,
            implementation constraints, technical trade-offs and engineering workflows.
          </p>

        </Reveal>

        <Reveal delay={0.08}>
          <article className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-rule bg-card p-7 lg:grid-cols-[1fr_1.3fr] lg:p-9">
            <div className="min-h-[190px] overflow-hidden rounded-xl">
              {hero ? (
                <img
                  src={hero}
                  alt="RISC-V single-cycle processor project visual"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <TypographicVisual title="RISC-V" category="RTL · Verilog" />
              )}
            </div>
            <div>
              <p className="eyebrow text-muted-foreground">{technicalProject.category}</p>
              <h3 className="display mt-2 text-3xl sm:text-[2.1rem]">
                {technicalProject.title}
              </h3>
              <p className="mt-1 text-sm text-primary">{technicalProject.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {technicalProject.description}
              </p>
              <ul className="mt-5 space-y-2">
                {technicalProject.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {p}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2">
                {technicalProject.stack.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-rule px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.1em] text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              {technicalProject.projectUrl ? (
                <div className="mt-6">
                  <ActionLink href={technicalProject.projectUrl} variant="ghost">
                    View project
                  </ActionLink>
                </div>
              ) : null}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
