import { motion } from "motion/react";
import { GraduationCap, MapPin, Target } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ActionLink } from "./ui-bits";
import { Link } from "@tanstack/react-router";
import { Arrow } from "./ui-bits";

const meta = [
  {
    icon: GraduationCap,
    label: "Education",
    lines: [siteConfig.education.shortDegree, siteConfig.education.shortInstitute],
  },
  {
    icon: Target,
    label: "Focus",
    lines: ["Product + AI", "Strategy & Building"],
  },
  {
    icon: MapPin,
    label: "Based in",
    lines: [siteConfig.personal.location],
  },
];

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(120%_90%_at_70%_10%,oklch(0.965_0.03_70),var(--cream))] pt-28 pb-10 lg:pt-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr_0.35fr] lg:gap-8 lg:px-12">
        <div className="order-2 lg:order-1">
          <motion.p {...fade(0.05)} className="eyebrow text-primary text-[0.78rem]">
            {siteConfig.personal.name}
          </motion.p>
          <motion.p
            {...fade(0.1)}
            className="mt-3 text-[1.05rem] leading-snug text-foreground/80"
          >
            {siteConfig.personal.role}
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 h-[2px] w-10 origin-left bg-primary"
          />

          <h1 className="display mt-7 text-[3.4rem] leading-[0.92] sm:text-[4.6rem] lg:text-[5.2rem]">
            {["Ideas.", "Products."].map((word, i) => (
              <motion.span key={word} {...fade(0.28 + i * 0.08)} className="block">
                {word}
              </motion.span>
            ))}
            <motion.span {...fade(0.44)} className="block italic text-primary">
              Impact.
            </motion.span>
          </h1>

          <motion.p
            {...fade(0.55)}
            className="mt-7 max-w-sm text-[1.02rem] leading-relaxed text-foreground/75"
          >
            {siteConfig.personal.intro}
          </motion.p>
          <motion.p {...fade(0.6)} className="eyebrow mt-4 text-muted-foreground">
            {siteConfig.personal.positioning}
          </motion.p>

          <motion.div {...fade(0.68)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/"
              hash="work"
              className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-primary-foreground transition-all duration-300 hover:brightness-110"
            >
              Explore my work
              <Arrow />
            </Link>
            <Link
              to="/"
              hash="contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-rule px-7 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-all duration-300 hover:border-primary hover:text-primary"
            >
              Let's connect
              <Arrow />
            </Link>
          </motion.div>
          {siteConfig.social.resume ? (
            <motion.div {...fade(0.74)} className="mt-6">
              <ActionLink href={siteConfig.social.resume} variant="ghost">
                View resume
              </ActionLink>
            </motion.div>
          ) : null}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2"
        >
          <div className="relative mx-auto w-full max-w-[460px]">
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-6 bottom-0 rounded-t-full bg-[radial-gradient(70%_60%_at_50%_35%,var(--peach),transparent_70%)] opacity-70 blur-2xl"
            />
            <img
              src={siteConfig.personal.photo}
              alt={`Portrait of ${siteConfig.personal.name}`}
              fetchPriority="high"
              decoding="async"
              className="relative mx-auto w-full object-contain opacity-[0.97] mix-blend-multiply [filter:saturate(0.96)_contrast(0.96)_brightness(1.03)_sepia(0.06)] [mask-image:radial-gradient(84%_74%_at_50%_44%,black_46%,transparent_100%),linear-gradient(to_bottom,black_68%,transparent_98%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_65%_at_50%_40%,transparent_45%,var(--cream)_100%)] mix-blend-screen opacity-70"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,var(--cream),transparent)]"
            />
          </div>

        </motion.div>

        <motion.dl {...fade(0.4)} className="order-3 grid grid-cols-3 gap-6 lg:block">
          {meta.map((m, i) => (
            <div
              key={m.label}
              className={i > 0 ? "lg:mt-7 lg:border-t lg:border-rule lg:pt-7" : ""}
            >
              <m.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <dt className="eyebrow mt-3 text-foreground">{m.label}</dt>
              {m.lines.map((l) => (
                <dd key={l} className="text-sm text-muted-foreground">
                  {l}
                </dd>
              ))}
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
