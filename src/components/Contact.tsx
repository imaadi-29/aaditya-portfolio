import { siteConfig } from "@/config/site";
import { Reveal } from "./motion-primitives";
import { ActionLink } from "./ui-bits";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-t border-rule bg-[radial-gradient(110%_80%_at_50%_0%,oklch(0.96_0.035_66),var(--cream))] py-24"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:px-12">
        <div>
          <Reveal>
            <p className="eyebrow text-primary">Contact</p>
            <h2 id="contact-heading" className="display mt-5 max-w-3xl text-[3.4rem] leading-[0.95] sm:text-6xl lg:text-[5rem]">
              Let's build something{" "}
              <em className="italic text-primary">great.</em>
            </h2>
            <p className="mt-7 max-w-lg text-[1.05rem] leading-[1.75] text-muted-foreground">
              Open to Product, AI Product and Product Strategy opportunities.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ActionLink href={`mailto:${siteConfig.personal.email}`} variant="solid" external={false}>
                Email me
              </ActionLink>
              <ActionLink href={siteConfig.social.linkedin}>LinkedIn</ActionLink>
              {siteConfig.social.resume ? (
                <ActionLink href={siteConfig.social.resume}>View resume</ActionLink>
              ) : null}
              <ActionLink href={siteConfig.personal.phoneHref} variant="ghost" external={false}>
                {siteConfig.personal.phone}
              </ActionLink>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-10 text-[0.95rem] text-muted-foreground">
              <a
                className="transition-colors hover:text-primary"
                href={`mailto:${siteConfig.personal.email}`}
              >
                {siteConfig.personal.email}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="hidden lg:block">
          <div className="relative mx-auto w-full max-w-[330px]">
            <div
              aria-hidden="true"
              className="absolute inset-x-2 top-8 bottom-2 rounded-t-full bg-[radial-gradient(65%_60%_at_50%_40%,var(--peach),transparent_72%)] opacity-60 blur-2xl"
            />
            <img
              src={siteConfig.personal.photo}
              alt={`Portrait of ${siteConfig.personal.name}`}
              loading="lazy"
              decoding="async"
              className="relative w-full object-contain opacity-95 mix-blend-multiply [mask-composite:intersect] [-webkit-mask-composite:source-in] [mask-image:radial-gradient(78%_74%_at_50%_44%,black_52%,transparent_100%),linear-gradient(to_bottom,black_70%,transparent_97%)]"
            />
          </div>
        </Reveal>
      </div>

    </section>
  );
}
