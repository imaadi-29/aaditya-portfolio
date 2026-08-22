import { Compass, Crosshair, Boxes, LineChart, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "./motion-primitives";

const icons = [Compass, Crosshair, Boxes, LineChart] as const;

export function ThinkingProcess() {
  return (
    <section
      id="thinking"
      aria-labelledby="thinking-heading"
      className="scroll-mt-16 border-y border-rule bg-cream-deep/50"
    >
      <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <p className="eyebrow text-primary">Process</p>
        <h2 id="thinking-heading" className="display mt-4 text-4xl sm:text-5xl">
          Product <em className="italic text-primary">thinking.</em>
        </h2>
      </div>
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex snap-x snap-mandatory gap-0 overflow-x-auto py-10 lg:grid lg:grid-cols-[repeat(4,1fr)_0.9fr] lg:overflow-visible">
          {siteConfig.thinking.map((step, i) => {
            const Icon = icons[i]!;
            return (
              <Reveal
                key={step.number}
                delay={i * 0.08}
                className="group relative min-w-[74%] shrink-0 snap-start border-rule px-4 sm:min-w-[42%] lg:min-w-0 lg:border-r lg:px-7 first:lg:pl-0"
              >
                <div className="flex items-baseline gap-3">
                  <span className="display text-[1.75rem] text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
                    {step.number}
                  </span>
                  <span className="eyebrow">{step.title}</span>
                </div>
                <Icon
                  className="mt-4 h-5 w-5 text-foreground/60 transition-colors duration-300 group-hover:text-primary"
                  aria-hidden="true"
                />
                <p className="mt-3.5 max-w-[16rem] text-[0.95rem] leading-[1.7] text-muted-foreground">
                  {step.body}
                </p>
                {i < 3 ? (
                  <ArrowRight
                    className="absolute top-1/2 -right-2 hidden h-4 w-4 -translate-y-1/2 text-foreground/40 transition-transform duration-300 group-hover:translate-x-1 lg:block"
                    aria-hidden="true"
                  />
                ) : null}
              </Reveal>
            );
          })}
          <Reveal delay={0.32} className="min-w-[74%] shrink-0 px-4 sm:min-w-[42%] lg:min-w-0 lg:px-7">
            <span className="display text-6xl leading-none text-primary/25">“</span>
            <p className="display -mt-4 text-[1.7rem] leading-snug">
              A repeatable approach to build products that users love.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
