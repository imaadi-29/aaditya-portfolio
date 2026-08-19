import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { Arrow } from "./ui-bits";

const items = [
  { label: "Work", hash: "work" },
  { label: "Thinking", hash: "thinking" },
  { label: "Experience", hash: "experience" },
  { label: "About", hash: "about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const resume = siteConfig.social.resume;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-rule/70 bg-cream/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Link
          to="/"
          className="display text-2xl tracking-tight text-primary"
          aria-label={`${siteConfig.personal.name} — home`}
        >
          {siteConfig.personal.initials}
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {items.map((i) => (
            <li key={i.hash}>
              <Link
                to="/"
                hash={i.hash}
                className="eyebrow text-foreground/70 transition-colors hover:text-primary"
              >
                {i.label}
              </Link>
            </li>
          ))}
          {resume ? (
            <li>
              <a
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow text-foreground/70 transition-colors hover:text-primary"
              >
                Resume
              </a>
            </li>
          ) : null}
        </ul>

        <Link
          to="/"
          hash="contact"
          className="group hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-primary-foreground transition-all duration-300 hover:brightness-110 md:inline-flex"
        >
          Let's connect
          <Arrow />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block h-px w-6 bg-foreground"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block h-px w-6 bg-foreground"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            className="block h-px w-6 bg-foreground"
          />
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-cream px-6 md:hidden"
          >
            <ul className="space-y-2">
              {items.map((i, idx) => (
                <motion.li
                  key={i.hash}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * idx + 0.1, duration: 0.45 }}
                >
                  <Link
                    to="/"
                    hash={i.hash}
                    onClick={() => setOpen(false)}
                    className="display block py-2 text-5xl"
                  >
                    {i.label}
                  </Link>
                </motion.li>
              ))}
              {resume ? (
                <li>
                  <a
                    href={resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="display block py-2 text-5xl"
                  >
                    Resume
                  </a>
                </li>
              ) : null}
            </ul>
            <Link
              to="/"
              hash="contact"
              onClick={() => setOpen(false)}
              className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-[0.7rem] uppercase tracking-[0.16em] text-primary-foreground"
            >
              Let's connect
              <Arrow />
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
