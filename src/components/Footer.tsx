import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-rule bg-cream-deep/50">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8 lg:px-12">
        <span className="display text-xl text-primary">{siteConfig.personal.initials}</span>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.personal.name}. All rights reserved.
        </p>
        <p className="eyebrow text-muted-foreground">{siteConfig.personal.tagline}</p>
      </div>
    </footer>
  );
}
