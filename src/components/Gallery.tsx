import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "./motion-primitives";

export function Gallery() {
  const items = siteConfig.gallery;
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (items.length === 0) return null;

  return (
    <section aria-labelledby="gallery-heading" className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-primary">Behind the build</p>
          <h2 id="gallery-heading" className="display mt-4 text-4xl italic">
            Process artefacts.
          </h2>
        </Reveal>
        <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {items.map((item, i) => (
            <li key={item.src} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden rounded-xl border border-rule"
                aria-label={`Open ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 flex items-end bg-ink/0 p-4 text-left opacity-0 transition-all duration-300 group-hover:bg-ink/45 group-hover:opacity-100">
                  <span className="eyebrow text-cream">{item.label ?? "Explore"}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={items[open]?.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-6"
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute top-6 right-6 text-cream"
            >
              <X className="h-6 w-6" />
            </button>
            <figure className="max-h-full max-w-4xl">
              <img
                src={items[open]!.src}
                alt={items[open]!.caption}
                className="max-h-[80vh] w-auto rounded-lg"
              />
              <figcaption className="eyebrow mt-4 text-cream/80">
                {items[open]!.label ? `${items[open]!.label} — ` : ""}
                {items[open]!.caption}
              </figcaption>
            </figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
