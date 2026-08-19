import { Link } from "@tanstack/react-router";
import { projects, type Project } from "@/config/site";
import { Reveal } from "./motion-primitives";
import { Arrow, StatusPill, TypographicVisual } from "./ui-bits";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hero = project.assets.heroImage || project.assets.thumbnails[0] || "";

  return (
    <Reveal delay={index * 0.08} as="li">
      <Link
        to="/work/$slug"
        params={{ slug: project.slug }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rule bg-card transition-all duration-400 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_60px_-40px_oklch(0.4_0.08_50/0.6)]"
        aria-label={`${project.cta}: ${project.title}`}
      >
        <div className="aspect-[16/10] w-full overflow-hidden">
          {hero ? (
            <img
              src={hero}
              alt={`${project.title} project visual`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
              <TypographicVisual title={project.shortTitle} category={project.category} />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-7">
          <div className="flex items-center justify-between gap-4">
            <span className="display text-lg text-primary">{project.number}</span>
            <StatusPill status={project.status} />
          </div>
          <p className="eyebrow mt-5 text-muted-foreground">{project.category}</p>
          <h3 className="display mt-2 text-[1.75rem] leading-tight">{project.shortTitle}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.brief}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-primary">
            {project.cta}
            <Arrow />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-16 bg-[linear-gradient(180deg,var(--cream),oklch(0.968_0.024_70))] py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.72fr_2fr] lg:gap-14 lg:px-12">
        <Reveal>
          <p className="eyebrow text-primary">Selected work</p>
          <h2 id="work-heading" className="display mt-4 text-5xl italic">
            Case studies.
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Product case studies, AI infrastructure and product-strategy work — a brief first,
            with depth on demand.
          </p>
        </Reveal>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
