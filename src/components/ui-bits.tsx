import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

const base =
  "group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-all duration-300";

const variants = {
  solid: "bg-primary text-primary-foreground hover:brightness-110 hover:shadow-[0_10px_30px_-12px_oklch(0.58_0.176_40/0.6)]",
  outline: "border border-rule text-foreground hover:border-primary hover:text-primary",
  ghost: "text-primary hover:opacity-80 px-0 py-1",
} as const;

type Variant = keyof typeof variants;

export function Arrow() {
  return (
    <ArrowRight
      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
      aria-hidden="true"
    />
  );
}

export function ActionLink({
  href,
  children,
  variant = "outline",
  external = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${variants[variant]}`}
    >
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

export function ActionRoute({
  to,
  params,
  children,
  variant = "outline",
}: {
  to: string;
  params?: Record<string, string>;
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Link to={to as any} params={params as any} className={`${base} ${variants[variant]}`}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  italic,
  children,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-xl">
      <p className="eyebrow text-primary">{eyebrow}</p>
      <h2 className="display mt-4 text-4xl sm:text-5xl">
        {title}{" "}
        {italic ? <em className="italic text-primary">{italic}</em> : null}
      </h2>
      {children ? (
        <div className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/8 px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-primary">
      {status}
    </span>
  );
}

export function TypographicVisual({
  title,
  category,
  className = "",
}: {
  title: string;
  category: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(150deg,oklch(0.955_0.025_72),oklch(0.9_0.06_62))] p-7 ${className}`}
      aria-hidden="true"
    >
      <span className="eyebrow text-primary/80">{category}</span>
      <span className="display text-3xl leading-none text-ink/85 sm:text-4xl">{title}</span>
      <span className="pointer-events-none absolute -right-8 -bottom-14 display text-[10rem] leading-none text-primary/10">
        AD
      </span>
    </div>
  );
}
