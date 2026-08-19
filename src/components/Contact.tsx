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
      <div className="mx-auto max-w-[1400px] px-5 text-center sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-primary">Contact</p>
          <h2 id="contact-heading" className="display mx-auto mt-5 max-w-3xl text-5xl sm:text-6xl">
            Let's build something with{" "}
            <em className="italic text-primary">real impact.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-muted-foreground">
            Open to product management internships, product roles and collaborations on AI
            products.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ActionLink href={`mailto:${siteConfig.personal.email}`} variant="solid" external={false}>
              Email me
            </ActionLink>
            <ActionLink href={siteConfig.social.linkedin}>LinkedIn</ActionLink>
            <ActionLink href={siteConfig.social.github}>GitHub</ActionLink>
            {siteConfig.social.resume ? (
              <ActionLink href={siteConfig.social.resume}>Resume</ActionLink>
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-3 border-t border-rule pt-8 text-sm">
            <a
              className="transition-colors hover:text-primary"
              href={`mailto:${siteConfig.personal.email}`}
            >
              {siteConfig.personal.email}
            </a>
            <a
              className="transition-colors hover:text-primary"
              href={siteConfig.personal.phoneHref}
            >
              {siteConfig.personal.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
