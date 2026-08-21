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
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-primary">Contact</p>
          <h2 id="contact-heading" className="display mt-5 max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
            Let's build something{" "}
            <em className="italic text-primary">great.</em>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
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
          <div className="mt-10 text-sm text-muted-foreground">
            <a
              className="transition-colors hover:text-primary"
              href={`mailto:${siteConfig.personal.email}`}
            >
              {siteConfig.personal.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
