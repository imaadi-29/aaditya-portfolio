import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal, RuleReveal } from "@/components/motion-primitives";
import { ActionLink, StatusPill, TypographicVisual } from "@/components/ui-bits";
import { getProject, projects } from "@/config/site";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ params }) => {
    const project = getProject(params.slug);
    const title = project
      ? `${project.shortTitle} — Aaditya Dabhadkar`
      : "Project — Aaditya Dabhadkar";
    const description = project ? project.brief : "Project by Aaditya Dabhadkar.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectDetail,
});

function ProjectDetail() {
  const { slug } = Route.useParams();
  const project = getProject(slug)!;
  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length]!;
  const next = projects[(index + 1) % projects.length]!;
  const hero = project.assets.heroImage || project.assets.thumbnails[0] || "";

  return (
    <>
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pt-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/"
              hash="work"
              className="group inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              Back to work
            </Link>
            <span className="eyebrow text-muted-foreground">
              {project.number} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <header className="mt-10">
            <div className="flex flex-wrap items-center gap-4">
              <span className="display text-2xl text-primary">{project.number}</span>
              <p className="eyebrow text-muted-foreground">{project.category}</p>
              <StatusPill status={project.status} />
            </div>
            <h1 className="display mt-5 max-w-4xl text-4xl leading-[1.02] sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-3 text-primary">{project.subtitle}</p>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
            {project.links.length > 0 ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((l, i) => (
                  <ActionLink key={l.href} href={l.href} variant={i === 0 ? "solid" : "outline"}>
                    {l.label}
                  </ActionLink>
                ))}
              </div>
            ) : (
              <p className="eyebrow mt-8 inline-flex rounded-full border border-rule px-5 py-3 text-muted-foreground">
                Prototype in progress
              </p>
            )}
          </header>

          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 aspect-[16/8] overflow-hidden rounded-2xl border border-rule"
          >
            {hero ? (
              <img
                src={hero}
                alt={`${project.title} hero visual`}
                className="h-full w-full object-cover"
              />
            ) : (
              <TypographicVisual title={project.shortTitle} category={project.category} />
            )}
          </motion.div>

          {project.stack ? (
            <Reveal delay={0.05}>
              <ul className="mt-8 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-rule px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.1em] text-muted-foreground"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}

          <div className="mt-16 mb-20 space-y-14">
            {project.story.map((s, i) => (
              <Reveal key={s.label} delay={0.03 * (i % 4)}>
                <RuleReveal />
                <div className="grid grid-cols-1 gap-6 pt-8 lg:grid-cols-[0.55fr_1.45fr]">
                  <p className="eyebrow text-primary">{s.label}</p>
                  <div>
                    <h2 className="display text-[1.9rem] leading-tight">{s.title}</h2>
                    {s.body ? (
                      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                        {s.body}
                      </p>
                    ) : null}
                    {s.points ? (
                      <ul className="mt-4 space-y-2.5">
                        {s.points.map((p) => (
                          <li
                            key={p}
                            className="flex gap-3 leading-relaxed text-muted-foreground"
                          >
                            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {s.note ? (
                      <p className="eyebrow mt-5 inline-flex rounded-full bg-accent px-3 py-1.5 text-accent-foreground">
                        {s.note}
                      </p>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {project.assets.gallery.length > 0 ? (
            <section aria-labelledby="gallery-heading" className="mb-20">
              <RuleReveal />
              <Reveal>
                <p className="eyebrow mt-8 text-primary">Visuals</p>
                <h2 id="gallery-heading" className="display mt-3 text-[1.9rem] leading-tight">
                  Screens &amp; artefacts
                </h2>
                <ul
                  className={
                    project.galleryLayout === "mobile"
                      ? "mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4"
                      : "mt-8 grid grid-cols-1 gap-6"
                  }
                >
                  {project.assets.gallery.map((src, i) => (
                    <li
                      key={src}
                      className="overflow-hidden rounded-2xl border border-rule bg-card"
                    >
                      <img
                        src={src}
                        alt={`${project.shortTitle} visual ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          ) : null}

          <nav
            aria-label="Project navigation"
            className="mb-20 flex flex-wrap items-center justify-between gap-6 border-t border-rule pt-8"
          >
            <Link
              to="/work/$slug"
              params={{ slug: prev.slug }}
              className="group max-w-[45%]"
            >
              <span className="eyebrow flex items-center gap-2 text-muted-foreground">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                Previous project
              </span>
              <span className="display mt-2 block text-xl group-hover:text-primary">
                {prev.shortTitle}
              </span>
            </Link>
            <Link
              to="/work/$slug"
              params={{ slug: next.slug }}
              className="group max-w-[45%] text-right"
            >
              <span className="eyebrow flex items-center justify-end gap-2 text-muted-foreground">
                Next project
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="display mt-2 block text-xl group-hover:text-primary">
                {next.shortTitle}
              </span>
            </Link>
          </nav>
        </div>
      </motion.main>
      <Footer />
    </>
  );
}
